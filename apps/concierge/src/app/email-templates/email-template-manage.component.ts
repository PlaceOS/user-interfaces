import { Clipboard } from '@angular/cdk/clipboard';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { form, FormField, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
    AsyncHandler,
    extractTextFromHTML,
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
} from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { RichTextInputComponent } from '@placeos/form-fields';
import { HasUnsavedChanges } from '../ui/unsaved-changes.guard';
import {
    EmailTemplate,
    EmailTemplatesStateService,
} from './email-templates-state.service';

@Component({
    selector: 'email-template-manage',
    host: {
        '(window:beforeunload)':
            'hasUnsavedChanges() && $event.preventDefault()',
    },
    template: `
        <!-- Inert while the loading overlay covers it -->
        <div
            class="bg-base-200 absolute inset-0 overflow-auto"
            [inert]="!!loading()"
        >
            <div
                class="bg-base-100 border-base-300 mx-auto min-h-full w-164 max-w-full border-x"
            >
                <header
                    class="bg-base-200 sticky top-2 z-20 mx-auto mb-2 flex w-full max-w-160 items-center justify-between rounded-sm border-none px-4 py-2"
                >
                    <h2 class="text-xl font-medium">
                        {{
                            (template()?.id
                                ? 'APP.CONCIERGE.EMAIL_TEMPLATES_EDIT'
                                : 'APP.CONCIERGE.EMAIL_TEMPLATES_NEW'
                            ) | translate
                        }}
                    </h2>
                    @if (!loading()) {
                        <a
                            icon
                            ripple
                            [routerLink]="['/email-templates']"
                            [attr.aria-label]="'COMMON.CLOSE' | translate"
                        >
                            <icon>close</icon>
                        </a>
                    }
                </header>
                <form
                    (submit)="$event.preventDefault()"
                    class="relative z-10 mx-auto min-h-[calc(100vh-8.5rem)] w-full max-w-160 overflow-visible p-2"
                >
                    <div class="mb-2 flex items-center gap-2">
                        <div class="w-1/4 flex-1 gap-2">
                            <label
                                for="email-template-manage-zone"
                                id="email-template-manage-zone-label"
                            >
                                {{ 'RESOURCE.BUILDING' | translate }}
                            </label>
                            <app-form-field class="no-subscript w-full">
                                <app-select
                                    aria-labelledby="email-template-manage-zone-label"
                                    [placeholder]="
                                        'COMMON.BUILDING_SELECT' | translate
                                    "
                                    [formField]="form.zone_id"
                                >
                                    @for (bld of buildings(); track bld.id) {
                                        <app-option [value]="bld.id">
                                            {{ bld.display_name || bld.name }}
                                        </app-option>
                                    }
                                </app-select>
                                <div error>
                                    {{ 'COMMON.BUILDING_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                        <div class="w-1/4 flex-1 gap-2">
                            <label
                                for="email-template-manage-trigger"
                                id="email-template-manage-trigger-label"
                            >
                                {{ 'COMMON.TRIGGER' | translate }}
                            </label>
                            <!-- Name is the label, then the selected trigger -->
                            <button
                                id="email-template-manage-trigger"
                                aria-labelledby="email-template-manage-trigger-label email-template-manage-trigger"
                                type="button"
                                class="inverse border-base-300 flex h-12 w-full items-center justify-between rounded-sm border px-2"
                                btn
                                ripple
                                [cdkMenuTriggerFor]="trigger_menu"
                                (click)="form.trigger().markAsTouched()"
                            >
                                <div
                                    class="flex w-1/2 flex-1 flex-col px-2 text-left leading-tight"
                                >
                                    <div class="truncate">
                                        {{
                                            active_trigger()?.name ||
                                                active_trigger()?.module_name
                                        }}
                                    </div>
                                    @if (!active_trigger()) {
                                        <div class="truncate opacity-70">
                                            {{
                                                'COMMON.TRIGGER_SELECT'
                                                    | translate
                                            }}
                                        </div>
                                    }
                                </div>
                                <icon class="text-2xl"> arrow_drop_down </icon>
                            </button>
                            <ng-template #trigger_menu
                                ><div cdkMenu class="max-h-96">
                                    <button
                                        type="button"
                                        cdkMenuItem
                                        (click)="
                                            model.update((m) => ({
                                                ...m,
                                                trigger: '',
                                            }))
                                        "
                                    >
                                        {{ 'COMMON.NONE' | translate }}
                                    </button>
                                    @for (
                                        group of definitions();
                                        track group.name
                                    ) {
                                        <label class="p-4">{{
                                            group.name
                                        }}</label>
                                        @for (
                                            tmpl of group.items;
                                            track tmpl.id
                                        ) {
                                            <button
                                                type="button"
                                                cdkMenuItem
                                                (click)="
                                                    model.update((m) => ({
                                                        ...m,
                                                        trigger: tmpl.id,
                                                    }))
                                                "
                                            >
                                                <div
                                                    class="flex items-center space-x-2 pl-2"
                                                >
                                                    <div
                                                        class="my-2 flex flex-1 flex-col-reverse leading-tight"
                                                    >
                                                        <div
                                                            class="text-xs opacity-70"
                                                        >
                                                            {{
                                                                tmpl.description
                                                            }}
                                                        </div>
                                                        <div class="text-sm">
                                                            {{
                                                                tmpl.name ||
                                                                    tmpl.module_name
                                                            }}
                                                            <span
                                                                class="opacity-0"
                                                                >:</span
                                                            >
                                                        </div>
                                                    </div>
                                                    @if (
                                                        model().trigger ===
                                                        tmpl.id
                                                    ) {
                                                        <icon class="text-2xl"
                                                            >done</icon
                                                        >
                                                    }
                                                </div>
                                            </button>
                                        }
                                    }
                                </div></ng-template
                            >
                        </div>
                        <button
                            btn
                            type="button"
                            ripple
                            class="mt-5.5 flex-1"
                            appTooltip="Values that get replaced in the email template when sent"
                            [disabled]="!model().trigger"
                            [cdkMenuTriggerFor]="tracking_menu"
                        >
                            {{
                                'APP.CONCIERGE.EMAIL_TEMPLATES_PLACEHOLDERS'
                                    | translate
                            }}
                        </button>
                        <ng-template #tracking_menu
                            ><div cdkMenu class="max-h-96">
                                @for (
                                    field of active_trigger()?.fields || [];
                                    track field
                                ) {
                                    <button
                                        type="button"
                                        cdkMenuItem
                                        (click)="copyField(field.name)"
                                    >
                                        <div
                                            class="flex flex-col leading-tight"
                                        >
                                            <div class="font-mono text-sm">
                                                {{ field.name }}
                                            </div>
                                            <div class="text-xs opacity-70">
                                                {{ field.description }}
                                            </div>
                                        </div>
                                    </button>
                                }
                                @if (!(active_trigger()?.fields || []).length) {
                                    <button
                                        type="button"
                                        cdkMenuItem
                                        [disabled]="true"
                                    >
                                        {{
                                            'APP.CONCIERGE.EMAIL_TEMPLATES_PLACEHOLDERS_EMPTY'
                                                | translate
                                        }}
                                    </button>
                                }
                            </div></ng-template
                        >
                    </div>
                    <div class="flex items-center space-x-2">
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_REPLY_TO'
                                        | translate
                                "
                                [formField]="form.reply_to"
                            />
                            <div error>
                                {{
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_REPLY_TO_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_FROM'
                                        | translate
                                "
                                [formField]="form.from"
                            />
                            <div error>
                                {{
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_FROM_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex items-center space-x-2">
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_TO'
                                        | translate
                                "
                                [formField]="form.to"
                            />
                        </app-form-field>
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_CC'
                                        | translate
                                "
                                [formField]="form.cc"
                            />
                        </app-form-field>
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_BCC'
                                        | translate
                                "
                                [formField]="form.bcc"
                            />
                        </app-form-field>
                    </div>
                    <p class="-mt-2 mb-2 text-xs opacity-70">
                        {{
                            'APP.CONCIERGE.EMAIL_TEMPLATES_RECIPIENTS_HINT'
                                | translate
                        }}
                    </p>
                    <app-form-field class="w-full">
                        <icon prefix class="relative -left-1 text-2xl">
                            description
                        </icon>
                        <input
                            placeholder="Template Subject"
                            [formField]="form.subject"
                        />
                        <div error>
                            {{
                                'APP.CONCIERGE.EMAIL_TEMPLATES_SUBJECT_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                    <rich-text-input
                        [formField]="form.html"
                        [placeholder]="
                            'APP.CONCIERGE.EMAIL_TEMPLATES_BODY' | translate
                        "
                        [images_allowed]="true"
                        class="block min-h-[calc(100vh-32rem)]"
                    ></rich-text-input>
                </form>
                @if (!loading()) {
                    <footer
                        class="bg-base-200 sticky bottom-2 z-20 mx-auto mt-2 flex w-full max-w-160 items-center justify-end rounded-sm border-none px-4 py-2"
                    >
                        <button
                            btn
                            type="button"
                            ripple
                            class="w-40"
                            (click)="save()"
                        >
                            {{
                                'APP.CONCIERGE.EMAIL_TEMPLATES_SAVE' | translate
                            }}
                        </button>
                    </footer>
                }
            </div>
        </div>
        @if (loading()) {
            <!-- Above the sticky header (z-20) -->
            <div
                class="bg-base-100 absolute inset-0 z-30"
                animate.enter="motion-fade-in"
            >
                <div
                    class="flex h-full w-full flex-col items-center justify-center space-y-2"
                >
                    <app-spinner [diameter]="32"></app-spinner>
                    <p>{{ loading() }}</p>
                </div>
            </div>
        }
    `,
    styles: [``],
    imports: [
        RouterModule,
        SpinnerComponent,
        TranslatePipe,
        FormField,
        RichTextInputComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TooltipDirective,
        IconComponent,
    ],
})
export class EmailTemplateManageComponent
    extends AsyncHandler
    implements HasUnsavedChanges
{
    private _org = inject(OrganisationService);
    private _state = inject(EmailTemplatesStateService);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _clipboard = inject(Clipboard);

    private readonly _params = toSignal(this._route.paramMap, {
        initialValue: this._route.snapshot.paramMap,
    });

    public readonly loading = signal('');
    public readonly template = signal<EmailTemplate | null>(null);
    public readonly definitions = this._state.template_groups;
    public readonly buildings = this._org.building_list;
    public readonly model = signal({
        id: '',
        reply_to: '',
        from: '',
        to: '',
        cc: '',
        bcc: '',
        subject: '',
        category: 'internal',
        trigger: '',
        html: '',
        zone_id: '',
    });
    public readonly form = form(this.model, (p) => {
        required(p.subject);
        required(p.html);
    });
    public readonly active_trigger = computed(() => {
        const trigger_id = this.model().trigger;
        return this.definitions()
            .flatMap((group) => group.items)
            .find((_) => _.id === trigger_id);
    });

    constructor() {
        super();
        effect(() => {
            const id = this._params().get('id');
            if (id) this._loadTemplate(id);
        });
    }

    public hasUnsavedChanges() {
        return this.form().dirty();
    }

    public copyField(field: string) {
        this._clipboard.copy(`%{${field}}`);
        notifySuccess(
            i18n('APP.CONCIERGE.EMAIL_TEMPLATES_COPIED_FIELD', { field }),
        );
    }

    public async save() {
        const value = this.model();
        if (!value.zone_id)
            return notifyError(i18n('COMMON.BUILDING_REQUIRED'));
        this.loading.set(i18n('APP.CONCIERGE.EMAIL_TEMPLATES_SAVING'));
        const zone =
            this.template()?.zone_id !== value.zone_id
                ? this.template()?.zone_id
                : '';
        try {
            await this._state.saveTemplate(
                {
                    ...(this.template() || {}),
                    ...value,
                    text: extractTextFromHTML(value.html || ''),
                } as any,
                zone,
            );
        } catch {
            // The state service shows the error.
            return;
        } finally {
            this.loading.set('');
        }
        this.form().reset();
        this._router.navigate(['/email-templates']);
    }

    private async _loadTemplate(id: string) {
        this.loading.set(i18n('APP.CONCIERGE.EMAIL_TEMPLATES_LOADING'));
        const template = await this._state.loadTemplate(id);
        this.template.set(template || null);
        this.loading.set('');
        if (!template) {
            this._router.navigate(['/email-templates', 'manage']);
            return;
        }
        const tmpl = template;
        const body = document.createElement('div');
        body.textContent = tmpl.text || '';
        this.model.update((m) => ({
            ...m,
            id: tmpl.id ?? m.id,
            reply_to: tmpl.reply_to ?? m.reply_to,
            from: tmpl.from ?? m.from,
            to: tmpl.to ?? m.to,
            cc: tmpl.cc ?? m.cc,
            bcc: tmpl.bcc ?? m.bcc,
            subject: tmpl.subject ?? m.subject,
            category: tmpl.category ?? m.category,
            trigger: tmpl.trigger ?? m.trigger,
            html: tmpl.html || body.innerHTML.replace(/\r\n?|\n/g, '<br>\n'),
            zone_id: tmpl.zone_id ?? m.zone_id,
        }));
    }
}
