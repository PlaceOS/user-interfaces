import { DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    debounced,
    inject,
    resource,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StaffUser } from '@placeos/common';
import { users } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

@Component({
    selector: `select-user-modal`,
    template: ` <div class="w-md">
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{ 'COMMON.SELECT_USER_TITLE' | translate }}
            </h2>
            <button
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                icon
                ripple
                appDialogClose
            >
                <icon>close</icon>
            </button>
        </header>
        <main class="h-[60vh] overflow-auto px-2 pb-2">
            <app-form-field
                class="no-subscript bg-base-100 sticky top-0 z-10 mb-2 w-full"
            >
                <icon class="relative -left-2 text-2xl" prefix>search</icon>
                <input
                    [placeholder]="'COMMON.SELECT_USER_SEARCH' | translate"
                    [(ngModel)]="search"
                />
            </app-form-field>
            <div class="relative z-0 w-full space-y-2">
                @for (user of users(); track user) {
                    <button
                        class="border-base-300 hover:bg-base-200 w-full rounded-sm border p-2 text-left"
                        ripple
                        (click)="select(user)"
                    >
                        <div>{{ user.name }}</div>
                        <div class="text-xs opacity-30">{{ user.email }}</div>
                    </button>
                }
                @if (!users().length) {
                    <div
                        class="flex h-32 w-full items-center justify-center p-8 opacity-30"
                    >
                        {{
                            (search()
                                ? 'COMMON.SELECT_USER_EMPTY_MATCHES'
                                : 'COMMON.SELECT_USER_EMPTY'
                            ) | translate
                        }}
                    </div>
                }
            </div>
        </main>
    </div>`,
    styles: [``],
    imports: [
        CommonModule,
        TranslatePipe,
        FormFieldComponent,
        DialogCloseDirective,
        FormsModule,
        IconComponent,
    ],
})
export class SelectUserModalComponent {
    private _dialog_ref =
        inject<DialogRef<unknown, SelectUserModalComponent>>(DialogRef);

    public readonly search = signal('');

    private readonly _debounced_search = debounced(this.search, 300);
    private readonly _users = resource({
        params: () => ({ q: this._debounced_search.value() }),
        loader: ({ params: { q }, abortSignal }) =>
            users
                .query({ q }, { signal: abortSignal })
                .then(orThrowPage)
                .then((o) => o.data.map((u) => new StaffUser(u)))
                .catch(() => [] as StaffUser[]),
    });
    public readonly users = computed(() => this._users.value() ?? []);

    public select(user: StaffUser) {
        this._dialog_ref.close(user);
    }
}
