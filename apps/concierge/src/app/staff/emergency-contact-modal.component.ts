import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { OrganisationService, userSignal } from '@placeos/common';
import {
    CustomTooltipComponent,
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { UserSearchFieldComponent } from '@placeos/form-fields';
import {
    EmergencyContact,
    EmergencyContactsService,
} from './emergency-contacts.service';

@Component({
    selector: 'emergency-contact-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{
                    (contact
                        ? 'APP.CONCIERGE.CONTACTS_EDIT'
                        : 'APP.CONCIERGE.CONTACTS_NEW'
                    ) | translate
                }}
            </h2>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main class="w-xl p-4">
                <form>
                    <a-user-search-field
                        ngModel
                        (ngModelChange)="setUser($event)"
                        [ngModelOptions]="{ standalone: true }"
                        class="mb-4"
                    ></a-user-search-field>
                    <div class="flex flex-col">
                        <label for="emergency-contact-modal-name">{{
                            'FORM.NAME' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="emergency-contact-modal-name"
                                [formField]="form.name"
                                placeholder="Full name"
                            />
                        </app-form-field>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="flex flex-1 flex-col">
                            <label for="emergency-contact-modal-email">{{
                                'FORM.EMAIL' | translate
                            }}</label>
                            <app-form-field>
                                <input
                                    id="emergency-contact-modal-email"
                                    [formField]="form.email"
                                    type="email"
                                    [placeholder]="'FORM.EMAIL' | translate"
                                />
                            </app-form-field>
                        </div>
                        <div class="flex flex-1 flex-col">
                            <label for="emergency-contact-modal-email-2">{{
                                'FORM.PHONE' | translate
                            }}</label>
                            <app-form-field>
                                <input
                                    id="emergency-contact-modal-email-2"
                                    [formField]="form.phone"
                                    type="tel"
                                    [placeholder]="
                                        'APP.CONCIERGE.CONTACTS_PHONE_PLACEHOLDER'
                                            | translate
                                    "
                                />
                            </app-form-field>
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <label
                            for="emergency-contact-modal-zone"
                            id="emergency-contact-modal-zone-label"
                            >{{ 'RESOURCE.LEVEL' | translate }}</label
                        >
                        <app-form-field>
                            <app-select
                                aria-labelledby="emergency-contact-modal-zone-label"
                                [formField]="form.zone"
                                [placeholder]="
                                    'COMMON.LEVEL_SELECT' | translate
                                "
                            >
                                <app-option value="">{{
                                    'COMMON.LEVEL_ANY' | translate
                                }}</app-option>
                                @for (level of levels(); track level.id) {
                                    <app-option [value]="level.id">
                                        {{ level.display_name || level.name }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="flex flex-col">
                        <label
                            for="emergency-contact-modal-roles"
                            id="emergency-contact-modal-roles-label"
                            >{{
                                'APP.CONCIERGE.CONTACTS_ROLES' | translate
                            }}</label
                        >
                        <div class="flex items-center space-x-4">
                            <app-form-field class="no-subscript flex-1">
                                <app-select
                                    aria-labelledby="emergency-contact-modal-roles-label"
                                    multiple
                                    [formField]="form.roles"
                                    [placeholder]="
                                        'APP.CONCIERGE.CONTACTS_ROLES_SELECT'
                                            | translate
                                    "
                                >
                                    @for (role of roles(); track $index) {
                                        @if (role) {
                                            <app-option [value]="role">
                                                {{ role }}
                                            </app-option>
                                        }
                                    }
                                </app-select>
                            </app-form-field>
                            @if (can_manage_roles()) {
                                <div
                                    [appTooltip]="
                                        'APP.CONCIERGE.CONTACTS_ROLES_ADD'
                                            | translate
                                    "
                                >
                                    <button
                                        icon
                                        default
                                        ripple
                                        customTooltip
                                        [content]="role_form"
                                        [attr.aria-label]="
                                            'APP.CONCIERGE.CONTACTS_ROLES_ADD'
                                                | translate
                                        "
                                    >
                                        <icon>add</icon>
                                    </button>
                                </div>
                            }
                        </div>
                    </div>
                </form>
            </main>
        } @else {
            <main
                loading
                class="flex h-64 flex-col items-center justify-center"
            >
                <app-spinner [diameter]="48" class="mb-4"></app-spinner>
                <p>{{ 'APP.CONCIERGE.CONTACTS_SAVING' | translate }}</p>
            </main>
        }
        @if (!loading()) {
            <footer
                class="border-base-200 flex items-center justify-end border-t px-4 py-2"
            >
                <button btn ripple class="w-48" (click)="save()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
        <ng-template #role_form>
            <div class="bg-base-100 rounded-sm p-4">
                <app-form-field>
                    <input
                        [(ngModel)]="role_name"
                        [placeholder]="
                            'APP.CONCIERGE.CONTACTS_ROLES_NAME' | translate
                        "
                    />
                </app-form-field>
                <button btn ripple class="w-full" (click)="addRole()">
                    {{ 'APP.CONCIERGE.CONTACTS_ROLES_SAVE' | translate }}
                </button>
            </div>
        </ng-template>
    `,
    styles: [``],
    imports: [
        TranslatePipe,
        IconComponent,
        DialogCloseDirective,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        FormField,
        SpinnerComponent,
        CustomTooltipComponent,
        UserSearchFieldComponent,
        TooltipDirective,
    ],
})
export class EmergencyContactModalComponent {
    private _data = inject<EmergencyContact | undefined>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, EmergencyContactModalComponent>>(DialogRef);
    private _org = inject(OrganisationService);
    private _contacts_service = inject(EmergencyContactsService);

    public loading = signal(false);
    public readonly role_name = signal('');
    public readonly contact?: EmergencyContact = this._data;
    private readonly _user = userSignal();
    public readonly can_manage_roles = computed(() => {
        const groups = this._user().groups || [];
        return (
            groups.includes('placeos_admin') ||
            groups.includes('placeos_support')
        );
    });
    public readonly roles = this._contacts_service.roles;
    public readonly model = signal({
        id: this._data?.id || this._contacts_service.generateContactId(),
        name: this._data?.name || '',
        email: this._data?.email || '',
        phone: this._data?.phone || '',
        zone: this._data?.zone || '',
        roles: (this._data?.roles || []) as string[],
    });
    public readonly form = form(this.model);
    /** List of levels for the active building */
    public readonly levels = this._org.active_levels;

    private readonly _tooltip = viewChild(CustomTooltipComponent);

    public async addRole(): Promise<void> {
        if (!this.can_manage_roles()) return;
        const role_name = this.role_name().trim();
        if (!role_name) return;
        this._tooltip().close();
        this.loading.set(true);
        this._dialog_ref.disableClose = true;
        await this._contacts_service.addRole(role_name);
        this.model.update((m) => ({
            ...m,
            roles: [...(m.roles || []), role_name],
        }));
        this.role_name.set('');
        this.loading.set(false);
        this._dialog_ref.disableClose = false;
    }

    public setUser(user: any): void {
        this.model.update((m) => ({
            ...m,
            name: user?.name || '',
            email: user?.email || '',
            phone: user?.phone || '',
        }));
    }

    public async save(): Promise<void> {
        this.loading.set(true);
        this._dialog_ref.disableClose = true;
        const value = this.model();
        const contact: EmergencyContact = {
            id: value.id,
            name: value.name,
            email: value.email,
            phone: value.phone,
            zone: value.zone,
            roles: value.roles || [],
        };
        const success = await this._contacts_service.saveContact(contact);
        this._dialog_ref.disableClose = false;
        this.loading.set(false);
        if (success) {
            this._dialog_ref.close();
        }
    }
}
