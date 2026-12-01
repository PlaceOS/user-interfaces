import { Component, inject, output, signal } from '@angular/core';
import { AsyncHandler, DialogEvent, User } from '@placeos/common';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { UserFormComponent } from './user-form.component';
import { generateUserForm } from './user.utilities';

@Component({
    selector: 'new-user-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{
                    (user()?.id ? 'COMMON.USER_EDIT' : 'COMMON.USER_NEW')
                        | translate
                }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main class="flex w-full min-w-[24rem] flex-col items-center px-4">
                <user-form [form]="form()"></user-form>
            </main>
        } @else {
            <main class="flex w-full flex-col items-center space-y-2 p-2">
                <app-spinner diameter="32"></app-spinner>
                <p>{{ 'COMMON.USER_SAVING' | translate }}</p>
            </main>
        }
        @if (!loading()) {
            <footer
                class="border-base-200 flex w-full items-center justify-end space-x-2 border-t p-2"
            >
                <button btn ripple class="inverse" appDialogClose>
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button btn ripple (click)="saveChanges()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `,
    styles: [
        `
            main {
                min-height: 20em !important;
                width: 100%;
            }

            footer button {
                min-width: 8em;
            }
        `,
    ],
    imports: [
        TranslatePipe,
        UserFormComponent,
        DialogCloseDirective,
        IconComponent,
        SpinnerComponent,
    ],
})
export class NewUserModalComponent extends AsyncHandler {
    private _data = inject(DIALOG_DATA);

    /** Emitter for user action on the modal */
    public readonly event = output<DialogEvent>();
    /** New user data store */
    public readonly user = signal<User | undefined>(undefined);
    /** Form fields for the new user */
    public readonly form = signal(generateUserForm(new User()));
    /** Whether user details are being saved */
    public readonly loading = signal(false);

    constructor() {
        super();
        const user = this._data.user || {};
        this.user.set(user);
        this.form.set(generateUserForm(user));
    }

    public saveChanges() {
        const form = this.form();
        if (!form) return;
        form().markAsTouched();
        if (form().valid()) {
            const new_user = new User({
                ...form().value(),
                is_external: true,
            });
            this.event.emit({ reason: 'done', metadata: new_user });
        }
    }
}
