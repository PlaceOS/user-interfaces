import { Clipboard } from '@angular/cdk/clipboard';

import { Dialog } from '@angular/cdk/dialog';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    notifySuccess,
    OrganisationService,
    userSignal,
} from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    LevelPipe,
    openConfirmModal,
    OptionComponent,
    SelectComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { EmergencyContactModalComponent } from './emergency-contact-modal.component';
import {
    EmergencyContact,
    EmergencyContactsService,
} from './emergency-contacts.service';
import { RoleManagementModalComponent } from './role-management-modal.component';

export type { EmergencyContact } from './emergency-contacts.service';

@Component({
    selector: '[app-emergency-contacts]',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <section topbar class="flex flex-col px-8 py-4">
                    <div class="flex items-center justify-between">
                        <h2 class="text-2xl font-medium">
                            {{ 'APP.CONCIERGE.CONTACTS_HEADER' | translate }}
                        </h2>
                        <div class="flex items-center space-x-2">
                            <app-form-field class="no-subscript">
                                <icon class="text-2xl" prefix> search </icon>
                                <input
                                    data-shortcut="search"
                                    [(ngModel)]="search"
                                    [placeholder]="
                                        'APP.CONCIERGE.CONTACTS_FILTER'
                                            | translate
                                    "
                                />
                            </app-form-field>
                            <button
                                btn
                                ripple
                                class="space-x-2"
                                data-shortcut="new"
                                (click)="editContact()"
                            >
                                <icon class="text-2xl">add</icon>
                                <div class="pr-2">
                                    {{
                                        'APP.CONCIERGE.CONTACTS_ADD' | translate
                                    }}
                                </div>
                            </button>
                        </div>
                    </div>
                    <div class="mt-2 flex items-center justify-between py-2">
                        <app-form-field class="no-subscript">
                            <app-select
                                [(ngModel)]="role_filter"
                                [placeholder]="
                                    'APP.CONCIERGE.CONTACTS_ROLES_ALL'
                                        | translate
                                "
                            >
                                <app-option value="">{{
                                    'APP.CONCIERGE.CONTACTS_ROLES_ALL'
                                        | translate
                                }}</app-option>
                                @for (role of roles(); track role + $index) {
                                    <app-option [value]="role">
                                        {{ role }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                        @if (can_manage_roles()) {
                            <div class="flex items-center space-x-2">
                                <button
                                    icon
                                    default
                                    ripple
                                    [appTooltip]="
                                        'APP.CONCIERGE.CONTACTS_ROLES_MANAGE'
                                            | translate
                                    "
                                    (click)="manageRoles()"
                                    [attr.aria-label]="
                                        'APP.CONCIERGE.CONTACTS_ROLES_MANAGE'
                                            | translate
                                    "
                                >
                                    <icon>list_alt</icon>
                                </button>
                            </div>
                        }
                    </div>
                </section>
                <!-- The table fills the page and scrolls itself. Columns fold
                     into the row details until the rest fit, so it does not
                     scroll sideways. -->
                <section class="min-h-0 min-w-0 flex-1 px-8">
                    <simple-table
                        class="pb-12 text-sm"
                        [fill]="true"
                        [data]="filtered_contacts()"
                        [filter]="search()"
                        [empty_message]="
                            (search()
                                ? 'APP.CONCIERGE.CONTACTS_SEARCH_EMPTY'
                                : 'APP.CONCIERGE.CONTACTS_EMPTY'
                            ) | translate
                        "
                        [columns]="[
                            {
                                key: 'name',
                                name: 'COMMON.PERSON' | translate,
                                content: person_template,
                                size: 'minmax(14rem, 2fr)',
                                sticky: 'start',
                            },
                            {
                                key: 'roles',
                                name:
                                    'APP.CONCIERGE.CONTACTS_ROLES' | translate,
                                content: roles_template,
                                size: 'minmax(10rem, 1.5fr)',
                                priority: 1,
                                sortable: false,
                            },
                            {
                                key: 'zone',
                                name: 'RESOURCE.LEVEL' | translate,
                                content: zone_template,
                                size: 'minmax(8rem, 1fr)',
                                priority: 2,
                                sortable: false,
                            },
                            {
                                key: 'actions',
                                name: ' ',
                                content: actions_template,
                                size: '5.5rem',
                                sortable: false,
                                sticky: 'end',
                            },
                        ]"
                        [sortable]="true"
                    ></simple-table>
                    <!-- Name and email on one line. The email cuts off first. A click copies the email. -->
                    <ng-template #person_template let-row="row">
                        <button
                            type="button"
                            class="flex min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                            [title]="row.email"
                            (click)="copyToClipboard(row.email)"
                        >
                            <span class="truncate">{{ row.name }}</span>
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60"
                            >
                                {{ row.email }}
                            </span>
                        </button>
                    </ng-template>
                    <ng-template #roles_template let-data="data">
                        <span
                            class="flex min-w-0 gap-1 overflow-hidden px-3"
                            [attr.title]="data?.join(', ') || null"
                        >
                            @for (role of data; track role) {
                                <span
                                    status-chip
                                    [style.--chip]="'var(--info)'"
                                >
                                    {{ role }}
                                </span>
                            } @empty {
                                <span class="opacity-50">
                                    <span aria-hidden="true">&mdash;</span>
                                    <span class="sr-only">{{
                                        'COMMON.EMPTY' | translate
                                    }}</span>
                                </span>
                            }
                        </span>
                    </ng-template>
                    <ng-template #zone_template let-data="data">
                        @let level = data | level;
                        @if (!data) {
                            <span class="min-w-0 truncate px-3 opacity-60">
                                {{ 'COMMON.LEVEL_ALL' | translate }}
                            </span>
                        } @else {
                            <span class="min-w-0 truncate px-3">
                                {{ level?.display_name || level?.name }}
                            </span>
                        }
                    </ng-template>
                    <ng-template #actions_template let-row="row">
                        <div row-actions>
                            <button
                                icon
                                default
                                ripple
                                class="text-[0.8rem]"
                                [appTooltip]="
                                    'APP.CONCIERGE.CONTACTS_EDIT' | translate
                                "
                                (click)="editContact(row)"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.CONTACTS_EDIT' | translate
                                "
                            >
                                <icon class="text-[1.5em]">edit</icon>
                            </button>
                            <button
                                icon
                                default
                                ripple
                                error
                                class="text-[0.8rem]"
                                (click)="removeContact(row)"
                                [appTooltip]="
                                    'APP.CONCIERGE.CONTACTS_REMOVE' | translate
                                "
                                [attr.aria-label]="
                                    'APP.CONCIERGE.CONTACTS_REMOVE' | translate
                                "
                            >
                                <icon class="text-[1.5em]">delete</icon>
                            </button>
                        </div>
                    </ng-template>
                </section>
            </main>
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
                background-color: var(--base-100);
            }
        `,
    ],
    imports: [
        IconComponent,
        TooltipDirective,
        SimpleTableComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        ApplicationSidebarComponent,
        FormsModule,
        TranslatePipe,
        LevelPipe,
    ],
})
export class EmergencyContactsComponent implements OnInit {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _clipboard = inject(Clipboard);
    private _contacts_service = inject(EmergencyContactsService);

    public readonly search = signal('');
    public readonly role_filter = signal('');
    private readonly _user = userSignal();
    public readonly can_manage_roles = computed(() => {
        const groups = this._user().groups || [];
        return (
            groups.includes('placeos_admin') ||
            groups.includes('placeos_support')
        );
    });
    public readonly roles = this._contacts_service.roles;
    public readonly contacts = this._contacts_service.contacts;
    public readonly filtered_contacts = computed(() => {
        const role = this.role_filter();
        return this.contacts().filter((_) => !role || _.roles.includes(role));
    });

    public ngOnInit(): void {
        // Check if migration from metadata is needed
        this.checkMigration();
    }

    private async checkMigration(): Promise<void> {
        const needs_migration = await this._contacts_service.needsMigration();
        if (needs_migration) {
            const result = await openConfirmModal(
                {
                    title: 'Migrate Emergency Contacts',
                    content:
                        'Emergency contacts data from the old system was found. Would you like to migrate it to the new system?',
                    icon: { content: 'sync' },
                },
                this._dialog,
            );
            if (result.reason === 'done') {
                result.loading('Migrating contacts...');
                await this._contacts_service.migrateFromMetadata();
                result.close();
            } else {
                result.close();
            }
        }
    }

    public readonly copyToClipboard = (id: string) => {
        const success = this._clipboard.copy(id);
        if (success) notifySuccess("User's email copied to clipboard.");
    };

    public manageRoles(): void {
        if (!this.can_manage_roles()) return;
        const ref = this._dialog.open(RoleManagementModalComponent, {});
        ref.closed.subscribe(() => this._contacts_service.refresh());
    }

    public editContact(contact?: EmergencyContact): void {
        const ref = this._dialog.open(EmergencyContactModalComponent, {
            data: contact,
        });
        ref.closed.subscribe(() => this._contacts_service.refresh());
    }

    public async removeContact(contact: EmergencyContact): Promise<void> {
        const result = await openConfirmModal(
            {
                title: 'Remove Emergency Contact',
                content: `Are you sure you want to remove ${contact.name} from the emergency contacts?`,
                icon: { content: 'delete' },
            },
            this._dialog,
        );
        if (result.reason !== 'done') return;
        result.loading('Removing contact...');
        await this._contacts_service.deleteContact(contact.id);
        result.close();
    }
}
