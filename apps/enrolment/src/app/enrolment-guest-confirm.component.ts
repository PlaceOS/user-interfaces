import { Component, inject } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { SettingsService } from '@placeos/common';
import { FormFieldComponent, TranslatePipe } from '@placeos/components';
import {
    UploadFileFieldComponent,
    UploadListFieldComponent,
} from '@placeos/form-fields';
import { EnrolmentStateService } from './enrolment-state.service';

@Component({
    selector: 'enrolment-guest-confirm',
    template: `
        <div
            class="border-base-200 bg-base-100 mx-auto my-4 w-[480px] max-w-[calc(100vw-2rem)] rounded-sm border p-4 shadow-sm"
        >
            <h3 class="mb-4 text-center text-xl font-medium">
                Confirm your details
            </h3>
            <div class="flex flex-col">
                <label>Name:</label>
                <app-form-field>
                    <input [formField]="form.name" placeholder="Name" />
                    <div error>Name is required</div>
                </app-form-field>
            </div>
            <div class="flex flex-col">
                <label>Email:</label>
                <app-form-field>
                    <input [formField]="form.email" placeholder="Email" />
                    <div error>Email Address is required</div>
                </app-form-field>
            </div>
            <div class="flex flex-col">
                <label>Organisation:</label>
                <app-form-field>
                    <input
                        [formField]="form.organisation"
                        placeholder="Organisation"
                    />
                    <div error>Organisation is required</div>
                </app-form-field>
            </div>
            <div class="flex min-h-12 flex-col">
                <label>Identification:</label>
                <div class="border-base-200 bg-base-200 mb-4 border p-2">
                    <upload-list [formField]="form.attachments"></upload-list>
                </div>
            </div>
            @if (check_vaccine()) {
                <div class="mb-4 flex flex-col">
                    <label>Vaccination Proof:</label>
                    <upload-file
                        [formField]="form.vaccination_proof"
                    ></upload-file>
                </div>
            }
            <label class="mb-4 flex items-center gap-2">
                <input
                    type="checkbox"
                    [formField]="form.accepted_terms_conditions"
                />
                Accept Terms and Conditions
            </label>
            <div class="flex items-center justify-center space-x-4">
                <button
                    btn
                    ripple
                    class="inverse w-32"
                    [disabled]="!form().valid()"
                    (click)="updateGuest()"
                >
                    {{ 'COMMON.UPDATE' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="w-32"
                    [disabled]="!form().valid()"
                    (click)="checkin()"
                >
                    {{ 'COMMON.CHECK_IN' | translate }}
                </button>
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        FormField,
        TranslatePipe,
        UploadFileFieldComponent,
        UploadListFieldComponent,
        FormFieldComponent,
    ],
})
export class EnrolmentGuestConfirmComponent {
    private _state = inject(EnrolmentStateService);
    private _settings = inject(SettingsService);

    public readonly form = this._state.form;
    public readonly check_vaccine = this._settings.signal(
        'guests.vaccine_check',
        false,
    );
    public readonly updateGuest = () => this._state.updateGuest();
    public readonly checkin = () => this._state.checkin();
}
