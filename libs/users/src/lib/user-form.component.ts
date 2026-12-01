import { Component, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';

import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { UserForm, UserFormValue } from './user.utilities';

@Component({
    selector: 'user-form',
    template: `
        @if (form()) {
            <form user-form class="w-full">
                @if (form().name) {
                    <div class="flex w-full flex-col">
                        <label for="name" [class.error]="hasError('name')">
                            Name<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                id="name"
                                placeholder="Name"
                                [formField]="form().name"
                            />
                            <div error>Name is required</div>
                        </app-form-field>
                    </div>
                }
                @if (form().email) {
                    <div class="flex w-full flex-col">
                        <label for="email" [class.error]="hasError('email')">
                            Email<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                id="email"
                                placeholder="Email Address"
                                [formField]="form().email"
                            />
                            <div error>A valid email is required</div>
                        </app-form-field>
                    </div>
                }
                @if (form().organisation) {
                    <div class="flex w-full flex-col">
                        <label
                            for="org"
                            [class.error]="hasError('organisation')"
                        >
                            {{ 'COMMON.ORGANISATION' | translate
                            }}<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                id="org"
                                placeholder="e.g. Conteso"
                                [formField]="form().organisation"
                            />
                            <div error>
                                {{ 'COMMON.ORGANISATION' | translate }} is
                                required
                            </div>
                        </app-form-field>
                    </div>
                }
                @if (form().phone) {
                    <div class="flex w-full flex-col">
                        <label for="phone" [class.error]="hasError('phone')">
                            Phone:
                        </label>
                        <app-form-field>
                            <input
                                id="phone"
                                type="tel"
                                placeholder="Phone"
                                [formField]="form().phone"
                            />
                            <div error>Phone format is invalid</div>
                        </app-form-field>
                    </div>
                }
                @if (form().assistance_required) {
                    <label class="flex w-full items-center gap-2 py-2">
                        <input
                            type="checkbox"
                            [formField]="form().assistance_required"
                        />
                        Assistance required
                    </label>
                }
                @if (form().visit_expected) {
                    <label class="flex w-full items-center gap-2 py-2">
                        <input
                            type="checkbox"
                            [formField]="form().visit_expected"
                        />
                        Visit expected
                    </label>
                }
            </form>
        }
    `,
    styles: [
        `
            :host,
            app-form-field {
                width: 100%;
            }
        `,
    ],
    imports: [FormFieldComponent, FormField, TranslatePipe],
})
export class UserFormComponent {
    /** Signal-forms field tree used for editing the user */
    public readonly form = input<UserForm>(undefined);

    public hasError(name: keyof UserFormValue) {
        const field = this.form()?.[name];
        return !!field && field().invalid() && field().touched();
    }
}
