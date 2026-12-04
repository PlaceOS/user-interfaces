import { Component, inject } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { SettingsService } from '@placeos/common';
import {
    UploadFileFieldComponent,
    UploadListFieldComponent,
} from '@placeos/form-fields';
import { EnrolmentChangeRequestComponent } from './enrolment-change-request.component';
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
                <mat-form-field appearance="outline">
                    <input
                        matInput
                        [formField]="form.name"
                        placeholder="Name"
                    />
                    <mat-error>Name is required</mat-error>
                </mat-form-field>
            </div>
            <div class="flex flex-col">
                <label>Email:</label>
                <mat-form-field appearance="outline">
                    <input
                        matInput
                        [formField]="form.email"
                        placeholder="Email"
                    />
                    <mat-error>Email Address is required</mat-error>
                </mat-form-field>
            </div>
            <div class="flex flex-col">
                <label>Organisation:</label>
                <mat-form-field appearance="outline">
                    <input
                        matInput
                        [formField]="form.organisation"
                        placeholder="Organisation"
                    />
                    <mat-error>Organisation is required</mat-error>
                </mat-form-field>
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
            <mat-checkbox
                [formField]="form.accepted_terms_conditions"
                class="mb-4"
            >
                Accept Terms and Conditions
            </mat-checkbox>
            <div class="flex flex-wrap justify-center gap-2">
                <button
                    btn
                    matRipple
                    type="button"
                    class="max-w-full px-4"
                    [disabled]="!form().valid()"
                    (click)="confirmGuest()"
                >
                    Confirm appointment
                </button>
                <enrolment-change-request />
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        EnrolmentChangeRequestComponent,
        FormField,
        MatCheckboxModule,
        UploadFileFieldComponent,
        UploadListFieldComponent,
        MatFormFieldModule,
        MatInputModule,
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
    public readonly confirmGuest = () => this._state.confirmGuest();
}
