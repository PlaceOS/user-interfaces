import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    EventEmitter,
    inject,
    OnInit,
    Output,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form, FormField, required, validate } from '@angular/forms/signals';
import { Locker, LockerBank } from '@placeos/bookings';
import { AsyncHandler, DialogEvent, User } from '@placeos/common';
import {
    ChipListComponent,
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    SettingsToggleComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    CounterComponent,
    UserSearchFieldComponent,
} from '@placeos/form-fields';
import { showStaff } from '@placeos/users';

type Box = [number, number, number, number];

function boxesOverlap(
    [a_x, a_y, a_w, a_h]: Box,
    [b_x, b_y, b_w, b_h]: Box,
): boolean {
    return (
        a_x < b_x + b_w && a_x + a_w > b_x && a_y < b_y + b_h && a_y + a_h > b_y
    );
}

function validateNoOverlap(box: Box, check_boxes: Box[]): boolean {
    return !check_boxes.find((check) => boxesOverlap(box, check));
}

@Component({
    selector: 'locker-modal',
    template: `
        <div class="w-lg">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
            >
                <h2 class="px-2 text-xl font-medium">
                    {{
                        (id
                            ? 'APP.CONCIERGE.LOCKERS_EDIT'
                            : 'APP.CONCIERGE.LOCKERS_NEW'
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
                <main class="flex max-h-[65vh] flex-col overflow-auto p-4">
                    <label for="locker-modal-name">{{
                        'FORM.NAME' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="locker-modal-name"
                            [formField]="form.name"
                            [placeholder]="'FORM.NAME' | translate"
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                    <label
                        for="locker-modal-user"
                        id="locker-modal-user-label"
                        >{{ 'APP.CONCIERGE.USER_ASSIGNED' | translate }}</label
                    >
                    <div class="mb-4 flex space-x-2">
                        <a-user-search-field
                            role="group"
                            aria-labelledby="locker-modal-user-label"
                            [formField]="form.assigned_user"
                            class="flex-1"
                        ></a-user-search-field>
                        <button
                            icon
                            ripple
                            class="bg-secondary text-secondary-content h-12 w-12 min-w-12 rounded-sm"
                            [appTooltip]="
                                'APP.CONCIERGE.USER_CLEAR' | translate
                            "
                            (click)="clearUser()"
                            [attr.aria-label]="
                                'APP.CONCIERGE.USER_CLEAR' | translate
                            "
                        >
                            <icon className="material-symbols-outlined">
                                person_cancel
                            </icon>
                        </button>
                    </div>
                    <div class="mb-4 flex space-x-4">
                        <settings-toggle
                            class="flex-1"
                            [label]="
                                'APP.CONCIERGE.LOCKERS_ACCESSIBLE' | translate
                            "
                            [formField]="form.accessible"
                        ></settings-toggle>
                        <settings-toggle
                            class="flex-1"
                            [label]="'COMMON.BOOKABLE' | translate"
                            [formField]="form.bookable"
                        ></settings-toggle>
                    </div>
                    <div class="mb-1 flex space-x-4">
                        <div class="flex-1">
                            <label for="locker-modal-row">Start Column</label>
                            <a-counter
                                input_id="locker-modal-row"
                                [ngModel]="model().position[0] + 1"
                                (ngModelChange)="
                                    model.update((m) => ({
                                        ...m,
                                        position: [$event - 1, m.position[1]],
                                    }))
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [min]="1"
                                [max]="255"
                            ></a-counter>
                        </div>
                        <div class="flex-1">
                            <label for="locker-modal-column">Start Row</label>
                            <a-counter
                                input_id="locker-modal-column"
                                [ngModel]="model().position[1] + 1"
                                (ngModelChange)="
                                    model.update((m) => ({
                                        ...m,
                                        position: [m.position[0], $event - 1],
                                    }))
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [min]="1"
                                [max]="bank?.height"
                            ></a-counter>
                        </div>
                    </div>
                    <div
                        class="text-error mb-4 text-xs"
                        [class.opacity-100]="form.position().invalid()"
                        [class.opacity-0]="!form.position().invalid()"
                    >
                        {{
                            'APP.CONCIERGE.LOCKERS_POSITION_INVALID' | translate
                        }}
                    </div>
                    <div class="mb-1 flex space-x-4">
                        <div class="flex-1">
                            <label for="locker-modal-row-2">{{
                                'COMMON.WIDTH' | translate
                            }}</label>
                            <a-counter
                                input_id="locker-modal-row-2"
                                [ngModel]="model().size[0]"
                                (ngModelChange)="
                                    model.update((m) => ({
                                        ...m,
                                        size: [$event, m.size[1]],
                                    }))
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [min]="1"
                                [max]="10"
                                [render_fn]="render_fn"
                            ></a-counter>
                        </div>
                        <div class="flex-1">
                            <label for="locker-modal-column-2">{{
                                'COMMON.HEIGHT' | translate
                            }}</label>
                            <a-counter
                                input_id="locker-modal-column-2"
                                [ngModel]="model().size[1]"
                                (ngModelChange)="
                                    model.update((m) => ({
                                        ...m,
                                        size: [m.size[0], $event],
                                    }))
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [min]="1"
                                [max]="
                                    (bank?.height || 10) - model().position[1]
                                "
                                [render_fn]="render_fn"
                            ></a-counter>
                        </div>
                    </div>
                    <div
                        class="text-error mb-4 text-xs"
                        [class.opacity-100]="form.size().invalid()"
                        [class.opacity-0]="!form.size().invalid()"
                    >
                        {{ 'APP.CONCIERGE.LOCKERS_SIZE_INVALID' | translate }}
                    </div>
                    <label for="locker-modal-notes">{{
                        'FORM.NOTES' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="locker-modal-notes"
                            [formField]="form.notes"
                            [placeholder]="'FORM.NOTES' | translate"
                        ></textarea>
                    </app-form-field>
                    <label for="locker-modal-features">
                        {{ 'COMMON.FEATURES' | translate }}
                    </label>
                    <app-form-field class="w-full">
                        <app-chip-list
                            inputId="locker-modal-features"
                            [placeholder]="'COMMON.FEATURES' | translate"
                            [separators]="separators"
                            [formField]="form.features"
                        />
                    </app-form-field>
                </main>
            } @else {
                <main
                    class="flex flex-col items-center justify-center space-y-2 p-8"
                >
                    <app-spinner diameter="32"></app-spinner>
                    <p>{{ 'APP.CONCIERGE.LOCKERS_SAVING' | translate }}</p>
                </main>
            }
            <footer
                class="border-base-300 flex items-center justify-end space-x-2 border-t px-4 py-2"
            >
                <button btn ripple class="w-32" (click)="postForm()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        </div>
    `,
    styles: [``],
    imports: [
        TranslatePipe,
        IconComponent,
        SpinnerComponent,
        FormFieldComponent,
        ChipListComponent,
        CounterComponent,
        FormsModule,
        FormField,
        SettingsToggleComponent,
        TooltipDirective,
        UserSearchFieldComponent,
        DialogCloseDirective,
    ],
})
export class LockerModalComponent extends AsyncHandler implements OnInit {
    private _data = inject<{
        locker?: Locker;
        bank: LockerBank;
    }>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, LockerModalComponent>>(DialogRef);

    @Output() public readonly event = new EventEmitter<DialogEvent>();
    public readonly loading = signal(false);

    /** Keys that add the typed text as a tag */
    public readonly separators = ['Enter', ',', ' '];
    public readonly render_fn = (v) => `${v}u`;

    private _locker_bounds = [];

    public get bank() {
        return this._data.bank;
    }

    public get locker() {
        return this._data.locker;
    }

    public get id() {
        return this.locker?.id || '';
    }

    public readonly model = signal({
        id: '',
        name: '',
        assigned_user: null as User | null,
        assigned_to: '',
        assigned_name: '',
        position: [0, 0] as number[],
        size: [1, 1] as number[],
        notes: '',
        accessible: false,
        bookable: false,
        features: [] as string[],
    });
    public readonly form = form(this.model, (p) => {
        required(p.name);
        validate(p.position, ({ value }) => {
            const [x, y] = value();
            return validateNoOverlap([x, y, 1, 1], this._locker_bounds)
                ? undefined
                : { kind: 'position' };
        });
        // Depends on `position` via valueOf, so size re-validates whenever the
        // position changes — no manual re-trigger needed.
        validate(p.size, ({ value, valueOf }) => {
            const [x, y] = valueOf(p.position) || [0, 0];
            const [w, h] = value();
            return validateNoOverlap([x, y, w, h], this._locker_bounds)
                ? undefined
                : { kind: 'position' };
        });
    });

    constructor() {
        super();
        const data = this._data.locker as any;
        this._locker_bounds = this._lockerBounds();
        if (data) {
            this.model.update((m) => ({
                ...m,
                id: data.id ?? m.id,
                name: data.name ?? m.name,
                assigned_to: data.assigned_to ?? m.assigned_to,
                assigned_name: data.assigned_name ?? m.assigned_name,
                position: data.position ?? m.position,
                size: data.size ?? m.size,
                notes: data.notes ?? m.notes,
                accessible: data.accessible ?? m.accessible,
                bookable: data.bookable ?? m.bookable,
                features: data.features ?? m.features,
            }));
        }
    }

    public async ngOnInit() {
        if (this.locker?.assigned_to) {
            const user = await showStaff(this.locker.assigned_to).catch(
                () => null,
            );
            if (user) {
                this._user_loaded = true;
                this.model.update((m) => ({
                    ...m,
                    assigned_user: user,
                    assigned_to: user.email,
                    assigned_name: user.name,
                }));
            }
        }
    }

    /** True once the stored assignee was loaded into the search field. */
    private _user_loaded = false;

    public clearUser() {
        this.model.update((m) => ({
            ...m,
            assigned_user: null,
            assigned_to: '',
            assigned_name: '',
        }));
    }

    public postForm() {
        this.form().markAsTouched();
        if (!this.form().valid()) return;
        this.loading.set(true);
        const value = { ...this.model() };
        if (value.assigned_user) {
            value.assigned_to = value.assigned_user.email;
            value.assigned_name = value.assigned_user.name;
            delete value.assigned_user;
        } else if (this._user_loaded) {
            // The loaded assignee was removed from the search field.
            value.assigned_to = '';
            value.assigned_name = '';
        }
        // Otherwise keep the stored assignee. The staff lookup may have
        // failed or not finished, and that must not clear the assignment.
        this._dialog_ref.disableClose = true;
        this.event.emit({ reason: 'done', metadata: value });
    }

    private _lockerBounds(): Box[] {
        const list = [];
        for (const locker of this.bank.lockers || []) {
            if (locker.id !== this.locker?.id) {
                list.push([
                    locker.position[0],
                    locker.position[1],
                    locker.size[0],
                    locker.size[1],
                ]);
            }
        }
        return list;
    }
}
