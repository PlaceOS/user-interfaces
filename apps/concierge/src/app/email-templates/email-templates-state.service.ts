import { Dialog } from '@angular/cdk/dialog';
import {
    computed,
    inject,
    Injectable,
    Injector,
    resource,
    signal,
    untracked,
} from '@angular/core';
import {
    AsyncHandler,
    firstValueWhere,
    i18n,
    jsonEqual,
    notifyError,
    notifySuccess,
    OrganisationService,
    randomString,
    type RequestOptions,
    SettingsService,
    unique,
} from '@placeos/common';
import { type Metadata, metadata as metadata_v7 } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { getUnixTime } from 'date-fns';
import { jsonList, jsonRecord, showMetadata, toJsonValue } from '../metadata';
import { confirmAction, errorText } from '../ui/modal-actions';

export interface EmailTemplate {
    id: string;
    subject: string;
    zone_id: string;
    category: 'internal' | 'external';
    reply_to?: string;
    from?: string;
    to?: string;
    cc?: string;
    bcc?: string;
    trigger: string;
    html: string;
    text: string;
    preview_url: string;
    created_at: number;
    updated_at: number;
}

export interface EmailTemplateDefinition {
    id: string;
    module_name: string;
    name: string;
    description: string;
    fields: { name: string; description: string }[];
}

export interface EmailTemplatesFilters {
    category?: 'internal' | 'external';
}

@Injectable({
    providedIn: 'root',
})
export class EmailTemplatesStateService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _dialog = inject(Dialog);
    private _injector = inject(Injector);

    private _filters = signal<EmailTemplatesFilters>({});
    private _change = signal(0);

    /** Zone ids of the templates. Changes only when an id changes. */
    private readonly _zone_ids = computed(
        () => ({
            building: this._org.active_building()?.id,
            region: this._org.active_region()?.id,
        }),
        { equal: jsonEqual },
    );
    /** Whether a building is active. The definitions are for the organisation. */
    private readonly _has_building = computed(
        () => !!this._zone_ids().building,
    );

    private readonly _template_definitions = resource({
        params: () => ({
            has_building: this._has_building(),
            change: this._change(),
        }),
        defaultValue: [] as EmailTemplateDefinition[],
        loader: async ({ params, abortSignal }) => {
            if (!params.has_building) return [];
            const metadata = await showMetadata(
                this._org.organisation.id,
                'email_template_fields',
                { signal: abortSignal },
            ).catch(() => null);
            const definitions = jsonRecord<
                Record<string, EmailTemplateDefinition>
            >(metadata?.details);
            return Object.keys(definitions).map(
                (key) =>
                    ({
                        id: key,
                        name: definitions[key].name,
                        module_name: definitions[key].module_name,
                        name_details: definitions[key].name.split(':'),
                        description: definitions[key].description || '',
                        fields: definitions[key].fields.map((field) => ({
                            name: field.name,
                            description: field.description || '',
                        })),
                    }) as EmailTemplateDefinition,
            );
        },
    });
    public readonly template_definitions = this._template_definitions.value;

    public readonly template_groups = computed(() => {
        const defs = this.template_definitions();
        const groups = unique(defs.map((_) => _.module_name));
        if (!groups.length) return [{ name: '', items: defs }];
        return groups.map((name) => ({
            name,
            items: defs.filter((_) => _.module_name === name),
        }));
    });

    private _processTemplates(metadata: Metadata, zone_id: string) {
        return jsonList<EmailTemplate>(metadata.details).map(
            (template): EmailTemplate => ({ ...template, zone_id }),
        );
    }

    /**
     * Read a zone's stored templates, apply `update` and write the result.
     * Read errors are not caught, so a failed read never becomes an empty
     * list that is written back.
     */
    private async _writeZoneTemplates(
        zone_id: string,
        update: (list: EmailTemplate[]) => EmailTemplate[],
    ) {
        const metadata = await showMetadata(zone_id, 'email_templates');
        const list = jsonList<EmailTemplate>(metadata.details);
        await metadata_v7
            .update({
                id: zone_id,
                body: {
                    name: 'email_templates',
                    details: toJsonValue(update(list)),
                    description:
                        metadata.description || 'Email Templates for Zone',
                },
            })
            .then(orThrow);
    }

    /** Query the merged list of templates for the given building/region */
    private async _queryTemplates(
        building: string,
        region: string,
        options: RequestOptions = {},
    ): Promise<EmailTemplate[]> {
        if (!building) return [];
        const [org_templates, bld_templates, region_templates] =
            await Promise.all([
                showMetadata(
                    this._org.organisation.id,
                    'email_templates',
                    options,
                )
                    .then((_) =>
                        this._processTemplates(_, this._org.organisation.id),
                    )
                    .catch(() => [] as EmailTemplate[]),
                showMetadata(building, 'email_templates', options)
                    .then((_) => this._processTemplates(_, building))
                    .catch(() => [] as EmailTemplate[]),
                region
                    ? showMetadata(region, 'email_templates', options)
                          .then((_) => this._processTemplates(_, region))
                          .catch(() => [] as EmailTemplate[])
                    : Promise.resolve([] as EmailTemplate[]),
            ]);
        return org_templates.concat(bld_templates).concat(region_templates);
    }

    private readonly _templates = resource({
        params: () => ({ ...this._zone_ids(), change: this._change() }),
        defaultValue: [] as EmailTemplate[],
        loader: ({ params, abortSignal }) =>
            this._queryTemplates(params.building, params.region, {
                signal: abortSignal,
            }),
    });
    public readonly templates = this._templates.value;

    public readonly filters = this._filters.asReadonly();

    public readonly filtered_templates = computed(() => {
        const templates = this.templates();
        const category = this.filters().category || '';
        return templates.filter(
            (_) => _.category === category || category === '',
        );
    });

    /**
     * The template with `id`. When the templates list is loading, it waits
     * for that load, so it does not send the same requests again.
     */
    public async loadTemplate(id: string) {
        if (untracked(this._templates.isLoading)) {
            const status = await firstValueWhere(
                this._templates.status,
                (status) => status !== 'loading' && status !== 'reloading',
                this._injector,
            );
            if (status === 'resolved') {
                return this.templates().find((_) => _.id === id);
            }
        }
        const template_list = await this._queryTemplates(
            this._org.active_building()?.id,
            this._org.active_region()?.id,
        );
        return template_list.find((_) => _.id === id);
    }

    public async saveTemplate(template: EmailTemplate, old_zone = '') {
        if (!template.zone_id)
            throw new Error(i18n('COMMON.BUILDING_REQUIRED'));
        const moved =
            !!template.id && !!old_zone && old_zone !== template.zone_id;
        if (!template.id) {
            template.id = `template-${randomString(8)}`;
            template.created_at = getUnixTime(Date.now());
        }
        template.updated_at = getUnixTime(Date.now());
        try {
            // Write the new zone before removing from the old zone, so a
            // failed write never loses the template.
            await this._writeZoneTemplates(template.zone_id, (list) => [
                ...list.filter((_) => _.id !== template.id),
                template,
            ]);
            if (moved) {
                await this._writeZoneTemplates(old_zone, (list) =>
                    list.filter((_) => _.id !== template.id),
                );
            }
        } catch (e) {
            notifyError(
                i18n('APP.CONCIERGE.EMAIL_TEMPLATES_SAVE_ERROR', {
                    error: errorText(e),
                }),
            );
            throw e;
        }
        notifySuccess(i18n('APP.CONCIERGE.EMAIL_TEMPLATES_SAVE_SUCCESS'));
        this.timeout('changed', () => this._change.set(Date.now()));
    }

    public async removeTemplate(template: EmailTemplate) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: i18n('APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_TITLE'),
                content: i18n('APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_MSG', {
                    name: template.subject,
                }),
                icon: { content: 'delete_forever' },
                confirm_text: i18n('COMMON.REMOVE'),
            },
            {
                loading: i18n('APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_LOADING'),
                action: () =>
                    this._writeZoneTemplates(template.zone_id, (list) =>
                        list.filter((_) => _.id !== template.id),
                    ),
                error: (e) =>
                    i18n('APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_ERROR', {
                        error: errorText(e),
                    }),
            },
        );
        if (!removed) return;
        notifySuccess(i18n('APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_SUCCESS'));
        this.timeout('changed', () => this._change.set(Date.now()));
    }

    public setFilters(filters: Partial<EmailTemplatesFilters>) {
        this._filters.set({ ...this._filters(), ...filters });
    }
}
