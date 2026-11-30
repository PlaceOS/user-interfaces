import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
    currentUser,
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
} from '@placeos/common';
import {
    BuildingPipe,
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { BroadcastEmailModalComponent } from './broadcast-email-modal.component';
import {
    EmailTemplate,
    EmailTemplateDefinition,
    EmailTemplatesFilters,
    EmailTemplatesStateService,
} from './email-templates-state.service';

@Component({
    selector: 'email-templates-list',
    template: ` <div class="absolute inset-0 flex flex-col">
        <div class="flex items-center justify-between space-x-2 p-8">
            <h2 class="text-2xl font-medium">
                {{ 'APP.CONCIERGE.EMAIL_TEMPLATES_HEADER' | translate }}
            </h2>
            <div class="flex-1"></div>
            <!-- <app-form-field class="w-56 no-subscript">
            <app-select
              [ngModel]="(filters | async)?.category"
              [placeholder]="'COMMON.CATEGORY_ALL' | translate"
              (ngModelChange)="setFilters({ category: $event })"
              >
              <app-option value="">{{'COMMON.CATEGORY_ALL' | translate}}</app-option>
              <app-option value="internal">{{'COMMON.TYPE_INTERNAL' | translate}}</app-option>
              <app-option value="external">{{'COMMON.TYPE_EXTERNAL' | translate}}</app-option>
            </app-select>
          </app-form-field> -->
            @if (has_mailing_binding) {
                <button btn ripple (click)="openBroadcastModal()">
                    <div class="ml-2">Broadcast Email</div>
                    <icon class="text-2xl">campaign</icon>
                </button>
            }
            <a
                btn
                ripple
                data-shortcut="new"
                [routerLink]="['/email-templates', 'manage']"
            >
                <div class="ml-2">
                    {{ 'APP.CONCIERGE.EMAIL_TEMPLATES_ADD' | translate }}
                </div>
                <icon class="text-2xl">add</icon>
            </a>
        </div>
        <div class="relative h-1/2 w-full flex-1 overflow-y-auto px-8">
            <div class="min-h-full w-full overflow-x-auto">
                <simple-table
                    class="block w-full min-w-4xl text-sm"
                    [data]="templates()"
                    [empty_message]="
                        'APP.CONCIERGE.EMAIL_TEMPLATES_EMPTY' | translate
                    "
                    [columns]="[
                        { key: 'subject', name: 'FORM.TITLE' | translate },
                        {
                            key: 'category',
                            name: 'COMMON.CATEGORY' | translate,
                            show: !filters()?.category && false,
                        },
                        {
                            key: 'trigger',
                            name: 'COMMON.TRIGGER' | translate,
                            content: trigger_template,
                        },
                        {
                            key: 'zone_id',
                            name: 'RESOURCE.BUILDING' | translate,
                            content: bld_template,
                        },
                        {
                            key: 'created_at',
                            name: 'COMMON.CREATED_AT' | translate,
                            size: '8rem',
                            content: date_template,
                        },
                        {
                            key: 'actions',
                            name: ' ',
                            size: '3.5rem',
                            content: actions_template,
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                >
                </simple-table>
                <ng-template #date_template let-data="data">
                    <div class="p-4 opacity-70">
                        {{ data * 1000 | date: 'mediumDate' }}
                    </div>
                </ng-template>
                <ng-template #bld_template let-data="data">
                    <div class="p-4">
                        {{ (data | building)?.display_name }}
                        @if (!(data | building)) {
                            <span class="opacity-70">
                                {{ 'RESOURCE.BUILDING_EMPTY' | translate }}
                            </span>
                        }
                    </div>
                </ng-template>
                <ng-template #trigger_template let-data="data">
                    <div class="px-4 py-2 text-sm leading-tight">
                        {{ triggerName(data) }}
                        @if (!data) {
                            <span class="opacity-70">
                                {{ 'COMMON.TRIGGER_EMPTY' | translate }}
                            </span>
                        }
                        @if (triggerDescription(data)) {
                            <div class="text-xs opacity-70">
                                {{ triggerDescription(data) }}
                            </div>
                        }
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <button
                        icon
                        default
                        ripple
                        [cdkMenuTriggerFor]="menu"
                        class="mx-auto"
                        [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                    >
                        <icon>more_vert</icon>
                    </button>
                    <ng-template #menu
                        ><div cdkMenu>
                            <button cdkMenuItem (click)="sendTestEmail(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">send</icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.EMAIL_TEMPLATES_SEND_TEST'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                            <a
                                cdkMenuItem
                                [routerLink]="[
                                    '/email-templates',
                                    'manage',
                                    row.id,
                                ]"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">edit</icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.EMAIL_TEMPLATES_EDIT'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </a>
                            <button cdkMenuItem (click)="removeTemplate(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-error text-2xl">
                                        delete
                                    </icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                        </div></ng-template
                    >
                </ng-template>
            </div>
        </div>
    </div>`,
    styles: [``],
    imports: [
        CommonModule,
        TranslatePipe,
        IconComponent,
        SimpleTableComponent,
        RouterModule,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        BuildingPipe,
    ],
})
export class EmailTemplatesListComponent {
    private _state = inject(EmailTemplatesStateService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);

    public sending_email: string;
    public readonly filters = this._state.filters;
    public readonly templates = this._state.filtered_templates;

    private readonly _triggers = computed(() => {
        const map: Record<string, EmailTemplateDefinition> = {};
        for (const def of this._state.template_definitions()) {
            map[def.id] = def;
        }
        return map;
    });

    /** Friendly name for a trigger id, falling back to the raw id */
    public readonly triggerName = (id: string) => {
        const def = this._triggers()[id];
        return def ? def.name || def.module_name : id;
    };
    public readonly triggerDescription = (id: string) =>
        this._triggers()[id]?.description || '';

    public readonly removeTemplate = (t) => this._state.removeTemplate(t);
    public readonly openBroadcastModal = () =>
        this._dialog.open(BroadcastEmailModalComponent, {});

    public get has_mailing_binding() {
        return !!this._org.binding('smtp');
    }

    public setFilters(filters: Partial<EmailTemplatesFilters>) {
        this._state.setFilters(filters);
    }

    public async sendTestEmail(template: EmailTemplate) {
        this.sending_email = template.id;
        const mod = this._org.module('smtp', 'Mailer');
        if (!mod) {
            return notifyError(
                i18n('APP.CONCIERGE.EMAIL_TEMPLATES_CONFIG_ERROR'),
            );
        }
        await mod.execute('send_mail', [
            currentUser()?.email,
            template.subject,
            template.text,
            template.html,
            [], // resource attachments
            [], // attachments
            [], // cc
            [], // bcc
            template.reply_to || null, // reply_to
            template.from || currentUser()?.email, // from
        ]);
        notifySuccess(i18n('APP.CONCIERGE.EMAIL_TEMPLATES_SEND_TEST'));
        this.sending_email = null;
    }
}
