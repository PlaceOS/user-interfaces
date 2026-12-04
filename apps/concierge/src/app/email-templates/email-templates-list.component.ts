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
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="min-h-0 min-w-0 flex-1 px-8">
            <simple-table
                class="text-sm"
                [fill]="true"
                [data]="templates()"
                [empty_message]="
                    'APP.CONCIERGE.EMAIL_TEMPLATES_EMPTY' | translate
                "
                [columns]="[
                    {
                        key: 'subject',
                        name: 'FORM.TITLE' | translate,
                        size: 'minmax(12rem, 2fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'category',
                        name: 'COMMON.CATEGORY' | translate,
                        size: 'minmax(8rem, 1fr)',
                        priority: 4,
                        show: !filters()?.category && false,
                    },
                    {
                        key: 'trigger',
                        name: 'COMMON.TRIGGER' | translate,
                        content: trigger_template,
                        size: 'minmax(12rem, 2fr)',
                        priority: 1,
                    },
                    {
                        key: 'zone_id',
                        name: 'RESOURCE.BUILDING' | translate,
                        content: bld_template,
                        size: 'minmax(8rem, 1fr)',
                        priority: 2,
                    },
                    {
                        key: 'created_at',
                        name: 'COMMON.CREATED_AT' | translate,
                        content: date_template,
                        size: '8rem',
                        priority: 3,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: actions_template,
                        size: '3rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
            >
            </simple-table>
            <ng-template #date_template let-data="data">
                <span class="min-w-0 truncate px-3 tabular-nums opacity-70">
                    {{ data * 1000 | date: 'mediumDate' }}
                </span>
            </ng-template>
            <ng-template #bld_template let-data="data">
                @let building = data | building;
                @if (building) {
                    <span class="min-w-0 truncate px-3">
                        {{ building.display_name || building.name }}
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <!-- Trigger name, then its description in muted text on the same line -->
            <ng-template #trigger_template let-data="data">
                @if (data) {
                    @let description = triggerDescription(data);
                    <span
                        class="flex min-w-0 items-baseline gap-2 px-3"
                        [attr.title]="description || null"
                    >
                        <span class="truncate">{{ triggerName(data) }}</span>
                        @if (description) {
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60"
                            >
                                {{ description }}
                            </span>
                        }
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <!-- Matches the table's own empty cell -->
            <ng-template #empty_template>
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            </ng-template>
            <ng-template #actions_template let-row="row">
                <div row-actions>
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        [cdkMenuTriggerFor]="menu"
                        [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                    >
                        <icon class="text-[1.5em]">more_vert</icon>
                    </button>
                </div>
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
