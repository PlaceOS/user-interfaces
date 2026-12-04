import { Dialog } from '@angular/cdk/dialog';
import {
    computed,
    debounced,
    effect,
    inject,
    Injectable,
    linkedSignal,
    signal,
    untracked,
} from '@angular/core';
import {
    i18n,
    notifyError,
    notifySuccess,
    notifyWarn,
    OrganisationService,
    type RequestOptions,
} from '@placeos/common';
import {
    type PlaylistSchedule,
    signage_template_mappings,
    signage_templates,
    type SignageTemplateInput,
    type SignageTemplateLayout,
    type SignageTemplate as SignageTemplateV7,
} from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { confirmThenRun } from '../shared/confirm-then-run';
import { decodeEntityNames } from '../shared/decode-entity-names.util';
import { PagedList } from '../shared/paged-list';
import { byName } from '../shared/paged-search';
import type { TemplateRequestApprovalModalResult } from '../shared/template-request-approval-modal.component';
import { SignageContextService } from '../signage-context.service';
import { signageTemplate } from '../signage-models';
import { dialogClosed, PAGE_SIZE, searchParam } from '../signage-service.util';
import {
    type HydratedSignageTemplateMapping,
    hydratedTemplateMapping,
    type SignageTemplateMappingQuery,
    type SignageTemplateMappingTarget,
} from '../signage-template-mapping';
import { applyLayoutPositionDefaults } from './template-layout.util';

/** Whether two records are approved and draft versions of one template. */
export function isSameSignageTemplate(
    first: SignageTemplateV7,
    second: SignageTemplateV7,
) {
    return (
        (first.live_template_id || first.id) ===
        (second.live_template_id || second.id)
    );
}

/**
 * The template under its live ID. The API returns a template with pending
 * changes as a draft record with its own ID, but routes and every template
 * call (update, approve, draft discard) use the live ID.
 */
export function liveSignageTemplate(template: SignageTemplateV7) {
    return template.live_template_id &&
        template.live_template_id !== template.id
        ? { ...template, id: template.live_template_id }
        : template;
}

/** Signage templates, the selected template and its layout draft, and template mappings */
@Injectable({
    providedIn: 'root',
})
export class SignageTemplateService {
    private readonly _org = inject(OrganisationService);
    private readonly _dialog = inject(Dialog);
    private readonly _context = inject(SignageContextService);

    // --- Templates (paged incrementally as the user scrolls) ---
    // Searching is done by the backend so results are paged like the full
    // list, like the other signage lists.
    public readonly template_search_term = signal('');
    private readonly _template_search_debounced = debounced(
        this.template_search_term,
        400,
    );
    private readonly _template_list = new PagedList<SignageTemplateV7>({
        sort: byName,
    });

    // Drafts this session made or fetched, by live ID. The template index
    // returns only the live (approved) record, so a page or reload would
    // replace a held draft and hide its pending changes. A held draft stays
    // until it is approved, undone or deleted, or the group changes. A draft
    // made outside this session still shows as approved in the list, as the
    // index gives no sign of it.
    private readonly _held_drafts = signal<Record<string, SignageTemplateV7>>(
        {},
    );

    /** Loaded templates, with the drafts this session holds in place of their live records */
    public readonly templates = computed(() => {
        const held = this._held_drafts();
        return this._template_list.items().map((item) => held[item.id] ?? item);
    });
    public readonly templates_loading = this._template_list.loading;
    public readonly templates_has_more = this._template_list.has_more;
    /** Whether the last page of templates failed to load */
    public readonly templates_error = this._template_list.error;
    /** Number of templates that match the query, loaded or not */
    public readonly templates_total = this._template_list.total;
    private readonly _templates_retry = signal(0);
    private readonly _user_retries = signal(0);
    /** Counts the user's list retries, so a view can try its own failed load again */
    public readonly templates_retries = this._user_retries.asReadonly();
    private readonly _templates_queried = signal(false);
    /** Whether the list was queried and no page of it is loading */
    public readonly templates_ready = computed(
        () => this._templates_queried() && !this._template_list.loading(),
    );
    // Query of the loaded list, so a data change can keep its rows on screen
    private _template_query: { group_id: string; search: string } | null = null;

    private readonly _reload_templates = effect(() => {
        const enabled = this._context.templates_enabled();
        const initialised = this._org.initialised();
        const can_query = this._context.can_query_group_data();
        const group_id = this._context.api_group_id_debounced.value();
        const search = this._template_search_debounced.value().trim();
        this._context.data_change();
        this._templates_retry();
        untracked(() => {
            const active = enabled && initialised && can_query;
            if (this._template_query?.group_id !== group_id) {
                this._held_drafts.set({});
            }
            // A data change on the same query keeps the loaded rows on screen
            // and reloads as many rows as were loaded, so the list does not
            // empty or drop the pages the user scrolled to.
            const same_query =
                active &&
                this._template_query?.group_id === group_id &&
                this._template_query.search === search;
            const limit = same_query
                ? Math.max(PAGE_SIZE, this._template_list.loaded_rows)
                : PAGE_SIZE;
            this._template_query = active ? { group_id, search } : null;
            this._templates_queried.set(active);
            this._template_list.reset(
                active
                    ? (signal) =>
                          signage_templates
                              .query(
                                  this._context.groupQueryParams(
                                      { limit, ...searchParam(search) },
                                      group_id,
                                  ),
                                  { signal },
                              )
                              .then(orThrowPage)
                    : null,
                { keep_items: same_query },
            );
        });
    });

    public loadMoreTemplates() {
        this._template_list.loadMore();
    }

    /** Load the failed page again, or the whole list when the first page failed */
    public reloadTemplates() {
        this._user_retries.update((count) => count + 1);
        if (!this._template_list.retry()) {
            this._templates_retry.update((count) => count + 1);
        }
    }

    /**
     * Fetch a template that is not in the loaded pages, e.g. for a link to
     * it. It joins the loaded templates only when no search filters them,
     * so search results hold only matches.
     * @returns The template under its live ID, or null when it cannot be loaded
     */
    public async loadTemplate(template_id: string) {
        if (!template_id) return null;
        const group_id = this._context.api_group_id();
        try {
            const template = liveSignageTemplate(
                decodeEntityNames(
                    await signage_templates
                        .show({ id: template_id })
                        .then(orThrow),
                ),
            );
            // The group changed while it loaded, so it may be the old group's
            if (this._context.api_group_id() !== group_id) return null;
            this._holdDraft(template);
            if (!this._template_query?.search) {
                this._template_list.update((items) =>
                    [
                        ...items.filter(
                            (item) => !isSameSignageTemplate(item, template),
                        ),
                        template,
                    ].sort(byName),
                );
            }
            return template;
        } catch {
            return null;
        }
    }

    public async listApprovedTemplates() {
        if (!this._context.canQueryLists()) return [];
        const result = await signage_templates
            .query(
                this._context.groupQueryParams({
                    approved: true,
                    limit: 10_000,
                }),
            )
            .then(orThrowPage);
        return result.data.map(decodeEntityNames);
    }

    /** Refresh assignment counts after template mappings change. */
    public readonly template_mappings_revision = signal(0);
    /** Whether the template mapping modal is loading its templates */
    public readonly template_mapping_opening = signal(false);

    public async listTemplateMappings(
        query_params: SignageTemplateMappingQuery,
        options: RequestOptions = {},
    ) {
        if (!this._context.canQueryLists()) return [];
        const result = await signage_template_mappings
            .query({ ...query_params, limit: 10_000 }, options)
            .then(orThrowPage);
        return result.data.map((data) =>
            hydratedTemplateMapping({
                ...data,
                template_details: decodeEntityNames(data.template_details),
            }),
        );
    }

    public readonly selected_template = signal<SignageTemplateV7 | null>(null);
    public readonly selected_template_requires_approval = computed(() => {
        const template = this.selected_template();
        return !!template?.id && !template.approved;
    });
    public readonly template_approval_request_loading = signal(false);
    public readonly selected_template_layout_index = signal<number | null>(
        null,
    );
    // Editable copy of the selected template's layout items, so reorders and
    // plugin changes only hit the API when explicitly saved. Resets whenever
    // the selection (or its saved layouts) change, except that unsaved edits
    // survive a refresh of the same template (details edit, approval).
    public readonly template_layout_draft = linkedSignal<
        SignageTemplateV7 | null,
        SignageTemplateLayout[]
    >({
        source: this.selected_template,
        computation: (template, previous) => {
            const previous_template = previous?.source;
            const keep_draft =
                !!template &&
                !!previous_template &&
                isSameSignageTemplate(previous_template, template) &&
                JSON.stringify(previous.value) !==
                    JSON.stringify(previous_template.layouts ?? []);
            return keep_draft
                ? previous.value
                : structuredClone([...(template?.layouts ?? [])]);
        },
    });
    public readonly template_layout_dirty = computed(
        () =>
            JSON.stringify(this.template_layout_draft()) !==
            JSON.stringify(this.selected_template()?.layouts ?? []),
    );

    public async addTemplate() {
        if (
            !this._context.requirePermission(
                this._context.can_create_templates(),
                'SIGNAGE_MANAGER.SVC_NO_CREATE_TEMPLATES',
            )
        )
            return;
        const { TemplateEditModalComponent } =
            await import('../shared/template-edit-modal.component');
        const ref = this._dialog.open(TemplateEditModalComponent, {
            data: {
                template: signageTemplate(),
                onAdd: (data: SignageTemplateInput) =>
                    this._addSignageTemplate(data),
            },
            panelClass: 'mobile-fullscreen',
        });
        const result = await dialogClosed(ref);
        if (result) {
            this._context.changed();
        }
    }

    public async editTemplate(template: SignageTemplateV7) {
        if (
            !this._context.requirePermission(
                this._context.can_update_templates(),
                'SIGNAGE_MANAGER.SVC_NO_UPDATE_TEMPLATES',
            )
        )
            return;
        const { TemplateEditModalComponent } =
            await import('../shared/template-edit-modal.component');
        const ref = this._dialog.open<SignageTemplateV7>(
            TemplateEditModalComponent,
            {
                data: {
                    template,
                    group_id: this._context.api_group_id(),
                    onEdit: (id: string, data: SignageTemplateInput) =>
                        signage_templates
                            .update({ id, body: data })
                            .then(orThrow),
                },
                panelClass: 'mobile-fullscreen',
            },
        );
        const result = await dialogClosed(ref);
        if (result) {
            this.updateCachedTemplate(result);
            this._context.changed();
        }
    }

    public async editTemplateMapping(
        target: SignageTemplateMappingTarget,
        mapping: HydratedSignageTemplateMapping | null = null,
    ) {
        if (
            !this._context.requirePermission(
                this._context.can_update(),
                'SIGNAGE_MANAGER.SVC_NO_UPDATE_ASSIGNMENTS',
            )
        )
            return false;
        if (this.template_mapping_opening()) return false;
        let templates: readonly SignageTemplateV7[] = [];
        this.template_mapping_opening.set(true);
        try {
            if (!mapping) templates = await this.listApprovedTemplates();
        } catch {
            notifyError(i18n('COMMON.LOAD_ERROR'));
            return false;
        } finally {
            this.template_mapping_opening.set(false);
        }
        const { TemplateMappingModalComponent } =
            await import('../shared/template-mapping-modal.component');
        const ref = this._dialog.open(TemplateMappingModalComponent, {
            data: {
                mapping,
                templates,
                save: (
                    template_id: string,
                    schedule: PlaylistSchedule | null,
                ) =>
                    mapping
                        ? signage_template_mappings
                              .update({ id: mapping.id, body: { schedule } })
                              .then(orThrow)
                        : signage_template_mappings
                              .create({
                                  body: {
                                      ...target,
                                      template_id,
                                      schedule,
                                  },
                              })
                              .then(orThrow),
            },
            panelClass: 'mobile-fullscreen',
        });
        const changed = !!(await dialogClosed(ref));
        if (changed)
            this.template_mappings_revision.update((value) => value + 1);
        return changed;
    }

    public async removeTemplateMapping(
        mapping: HydratedSignageTemplateMapping,
    ) {
        if (
            !mapping?.id ||
            !this._context.requirePermission(
                this._context.can_update(),
                'SIGNAGE_MANAGER.SVC_NO_UPDATE_ASSIGNMENTS',
            )
        )
            return false;
        const removed = await confirmThenRun(
            this._dialog,
            {
                title: i18n(
                    'SIGNAGE_MANAGER.SVC_REMOVE_TEMPLATE_MAPPING_TITLE',
                ),
                content: i18n(
                    'SIGNAGE_MANAGER.SVC_REMOVE_TEMPLATE_MAPPING_CONTENT',
                    { name: mapping.template_details.name },
                ),
                icon: { content: 'delete' },
            },
            {
                loading_key: 'SIGNAGE_MANAGER.SVC_REMOVING',
                error_key: 'SIGNAGE_MANAGER.SVC_TEMPLATE_MAPPING_REMOVE_ERROR',
                action: () =>
                    signage_template_mappings
                        .destroy({ id: mapping.id })
                        .then(orThrow),
            },
        );
        if (!removed) return false;
        this.template_mappings_revision.update((value) => value + 1);
        notifySuccess(i18n('SIGNAGE_MANAGER.SVC_TEMPLATE_MAPPING_REMOVED'));
        return true;
    }

    public async approveTemplate(template: SignageTemplateV7) {
        if (!template?.id || this._templateLayoutUnsaved(template)) return;
        if (
            !this._context.requirePermission(
                this._context.can_approve(),
                'SIGNAGE_MANAGER.SVC_NO_APPROVE_TEMPLATES',
            )
        )
            return;
        const { TemplateApproveModalComponent } =
            await import('../shared/template-approve-modal.component');
        this._dialog.open(TemplateApproveModalComponent, {
            data: { template },
            panelClass: 'mobile-fullscreen',
        });
    }

    public async requestTemplateApproval(template: SignageTemplateV7) {
        if (!template?.id || this.template_approval_request_loading()) return;
        if (this._templateLayoutUnsaved(template)) return;
        await this._context.requestApproval({
            item_id: template.id,
            loading: this.template_approval_request_loading,
            approve: () => this.approveTemplate(template),
            query: (group_id) =>
                signage_templates
                    .query({ group_id, limit: 500 })
                    .then(orThrowPage),
            list_approvers: (group_id) =>
                signage_templates.approvers({ group_id }).then(orThrow),
            pick: async (approvers) => {
                const { TemplateRequestApprovalModalComponent } =
                    await import('../shared/template-request-approval-modal.component');
                const ref = this._dialog.open(
                    TemplateRequestApprovalModalComponent,
                    {
                        data: { template, approvers },
                        panelClass: 'mobile-fullscreen',
                    },
                );
                return dialogClosed<TemplateRequestApprovalModalResult>(ref);
            },
            request: (group_id, message, approver_id) =>
                signage_templates
                    .requestApproval({
                        id: template.id,
                        group_id,
                        approver_id,
                        body: { message },
                    })
                    .then(orThrow),
            requested: () =>
                this.setTemplateApprovalStatus(template.id, false, true),
            no_groups_key: 'SIGNAGE_MANAGER.SVC_NO_GROUPS_FOR_TEMPLATE',
            no_approvers_key: 'SIGNAGE_MANAGER.SVC_NO_TEMPLATE_APPROVERS',
            error_key: 'SIGNAGE_MANAGER.SVC_TEMPLATE_APPROVAL_REQUEST_ERROR',
            success_key: 'SIGNAGE_MANAGER.SVC_TEMPLATE_APPROVAL_REQUESTED',
        });
    }

    /**
     * Delete a template after confirmation.
     * @returns Whether the template was deleted
     */
    public async removeTemplate(template: SignageTemplateV7) {
        if (!template?.id) return false;
        if (
            !this._context.requirePermission(
                this._context.can_delete_templates(),
                'SIGNAGE_MANAGER.SVC_NO_DELETE_TEMPLATES',
            )
        )
            return false;
        const removed = await confirmThenRun(
            this._dialog,
            {
                title: i18n('SIGNAGE_MANAGER.SVC_REMOVE_TEMPLATE_TITLE'),
                content: i18n('SIGNAGE_MANAGER.SVC_DELETE_NAMED', {
                    name: template.name,
                }),
                icon: { content: 'delete' },
            },
            {
                loading_key: 'SIGNAGE_MANAGER.SVC_REMOVING',
                error_key: 'SIGNAGE_MANAGER.SVC_TEMPLATE_REMOVE_ERROR',
                action: () =>
                    signage_templates
                        .destroy({
                            id: template.id,
                            ...this._context.groupQueryParams({}),
                        })
                        .then(orThrow),
            },
        );
        if (!removed) return false;
        this._releaseDraft(template.id);
        // The reload keeps the loaded rows on screen, so drop this one now
        this._template_list.update((items) =>
            items.filter((item) => !isSameSignageTemplate(item, template)),
        );
        this._template_list.adjustTotal(-1);
        if (this.selected_template()?.id === template.id) {
            this.selected_template.set(null);
            this.selected_template_layout_index.set(null);
        }
        this._context.changed();
        notifySuccess(i18n('SIGNAGE_MANAGER.SVC_TEMPLATE_REMOVED'));
        return true;
    }

    /**
     * Copy a template with its settings and saved layouts. The copy starts
     * unapproved and has no template mappings.
     * @returns The new template, or null when no copy was made
     */
    public async duplicateTemplate(template: SignageTemplateV7) {
        if (!template?.id) return null;
        if (
            !this._context.requirePermission(
                this._context.can_create_templates(),
                'SIGNAGE_MANAGER.SVC_NO_CREATE_TEMPLATES',
            )
        )
            return null;
        try {
            const copy = await this._addSignageTemplate({
                name: i18n('SIGNAGE_MANAGER.COPY_NAME', {
                    name: template.name,
                }),
                description: template.description || undefined,
                tags: template.tags,
                background_item_id: template.background_item_id || undefined,
                full_screen_takeover: template.full_screen_takeover,
                merge: template.merge,
                layouts: (template.layouts || []).map(
                    applyLayoutPositionDefaults,
                ),
            });
            this._context.changed();
            notifySuccess(i18n('SIGNAGE_MANAGER.SVC_TEMPLATE_DUPLICATED'));
            return copy;
        } catch {
            notifyError(i18n('SIGNAGE_MANAGER.SVC_TEMPLATE_DUPLICATE_ERROR'));
            return null;
        }
    }

    public async shareTemplate(template: SignageTemplateV7) {
        if (!template?.id) return;
        await this._context.shareItems('templates', [template.id]);
    }

    /** Persist the layout draft of the selected template */
    public async saveTemplateLayouts() {
        const template = this.selected_template();
        if (!template?.id || !this.template_layout_dirty()) return;
        if (
            !this._context.requirePermission(
                this._context.can_update_templates(),
                'SIGNAGE_MANAGER.SVC_NO_UPDATE_TEMPLATES',
            )
        )
            return;
        try {
            const layouts = this.template_layout_draft().map(
                applyLayoutPositionDefaults,
            );
            const response = await signage_templates
                .update({
                    id: template.id,
                    body: {
                        layouts,
                    },
                })
                .then(orThrow);
            const result = decodeEntityNames({ ...response, layouts });
            this.updateCachedTemplate(result);
            // The draft is kept while dirty, so reset it to the saved layouts
            this.discardTemplateLayoutDraft();
            notifySuccess(i18n('SIGNAGE_MANAGER.SVC_TEMPLATE_LAYOUTS_SAVED'));
        } catch {
            notifyError(i18n('SIGNAGE_MANAGER.SVC_TEMPLATE_SAVE_ERROR'));
        }
    }

    public discardTemplateLayoutDraft() {
        this.template_layout_draft.set(
            structuredClone([...(this.selected_template()?.layouts ?? [])]),
        );
    }

    /**
     * Discard the pending draft of a template and restore its previous
     * version, after the user confirms. Used by the approval modals.
     * @returns Whether the draft was discarded
     */
    public async undoTemplateChanges(
        template_id: string,
        previous_version: SignageTemplateV7,
    ) {
        if (
            !this._context.requirePermission(
                this._context.can_update_templates(),
                'SIGNAGE_MANAGER.SVC_NO_UPDATE_TEMPLATES',
            )
        )
            return false;
        const undone = await confirmThenRun(
            this._dialog,
            {
                title: i18n('SIGNAGE_MANAGER.UNDO_CHANGES'),
                content: i18n('SIGNAGE_MANAGER.REVERT_CONFIRM', {
                    name: previous_version.name,
                }),
                confirm_text: i18n('SIGNAGE_MANAGER.UNDO_CHANGES'),
                icon: { content: 'undo' },
            },
            {
                loading_key: 'SIGNAGE_MANAGER.UNDOING_CHANGES',
                error_key: 'SIGNAGE_MANAGER.TEMPLATE_REVERT_ERROR',
                action: () =>
                    signage_templates
                        .destroyDraft({ id: template_id })
                        .then(orThrow),
            },
        );
        if (!undone) return false;
        this.updateCachedTemplate(previous_version);
        notifySuccess(i18n('SIGNAGE_MANAGER.TEMPLATE_REVERTED'));
        this._context.changed();
        return true;
    }

    public setTemplateApprovalStatus(
        template_id: string,
        approved: boolean,
        approval_requested = false,
    ) {
        const template =
            this.templates().find((item) => item.id === template_id) ||
            this.selected_template();
        if (!template || template.id !== template_id) return;
        this.updateCachedTemplate({
            ...template,
            approved,
            approval_requested,
        });
    }

    /** Replace the loaded copies of a template. Stores it under its live ID. */
    public updateCachedTemplate(changed: SignageTemplateV7) {
        const template = liveSignageTemplate(changed);
        this._holdDraft(template);
        this._template_list.update((items) =>
            items.map((item) =>
                isSameSignageTemplate(item, template) ? template : item,
            ),
        );
        const selected_template = this.selected_template();
        if (
            selected_template &&
            isSameSignageTemplate(selected_template, template)
        ) {
            this.selected_template.set(template);
        }
    }

    /**
     * Keep a draft over its live record in the list. An approved version
     * releases it. An unapproved record without a draft, such as a template
     * that was never approved, is held only when it replaces a held draft.
     * @param template A template under its live ID
     */
    private _holdDraft(template: SignageTemplateV7) {
        if (template.approved) {
            this._releaseDraft(template.id);
            return;
        }
        if (!template.live_template_id && !this._held_drafts()[template.id]) {
            return;
        }
        this._held_drafts.update((held) => ({
            ...held,
            [template.id]: template,
        }));
    }

    private _releaseDraft(template_id: string) {
        if (!this._held_drafts()[template_id]) return;
        this._held_drafts.update((held) => {
            const next = { ...held };
            delete next[template_id];
            return next;
        });
    }

    /** Warn and return true when `template` has unsaved layout edits */
    private _templateLayoutUnsaved(template: SignageTemplateV7) {
        const selected_template = this.selected_template();
        if (
            !selected_template ||
            !isSameSignageTemplate(selected_template, template) ||
            !this.template_layout_dirty()
        )
            return false;
        notifyWarn(i18n('SIGNAGE_MANAGER.SVC_TEMPLATE_LAYOUTS_UNSAVED'));
        return true;
    }

    private _addSignageTemplate(form_data: SignageTemplateInput) {
        return signage_templates
            .create({
                ...this._context.groupQueryParams({}),
                body: form_data,
            })
            .then(orThrow);
    }
}
