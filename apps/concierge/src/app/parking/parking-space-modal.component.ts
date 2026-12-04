import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    effect,
    EventEmitter,
    inject,
    OnInit,
    Output,
    signal,
    untracked,
} from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { queryBookings } from '@placeos/bookings';
import { Booking, BuildingLevel, DialogEvent, User } from '@placeos/common';
import {
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SettingsToggleComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    ItemListFieldComponent,
    UserSearchFieldComponent,
} from '@placeos/form-fields';
import { showStaff } from '@placeos/users';
import { addMonths, getUnixTime } from 'date-fns';
import { jsonRecord } from '../metadata';
import { ParkingSpace } from './parking-state.service';

type LevelOption = Pick<BuildingLevel, 'id' | 'name' | 'display_name'>;
type ParkingSpaceModalSpace = Partial<ParkingSpace> & {
    map_rotation?: number;
};

export interface ParkingSpaceModalData {
    space: ParkingSpaceModalSpace;
    levels: readonly LevelOption[];
    zone_id: string;
}

@Component({
    selector: 'parking-space-modal',
    template: `
        <div class="w-md">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 min-h-12 w-[calc(100%-1rem)] rounded-sm border-none p-2"
            >
                <h2 class="px-2 text-xl font-medium">
                    {{
                        (id
                            ? 'APP.CONCIERGE.PARKING_SPACE_EDIT'
                            : 'APP.CONCIERGE.PARKING_SPACE_NEW'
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
                    @if (is_new) {
                        <label
                            for="parking-space-modal-level"
                            id="parking-space-modal-level-label"
                        >
                            {{ 'RESOURCE.LEVEL' | translate }}<span>*</span>
                        </label>
                        <app-form-field>
                            <app-select
                                aria-labelledby="parking-space-modal-level-label"
                                [formField]="form.zone_id"
                                [placeholder]="
                                    'COMMON.LEVEL_SELECT' | translate
                                "
                            >
                                @for (level of levels; track level.id) {
                                    <app-option [value]="level.id">
                                        {{ level.display_name || level.name }}
                                    </app-option>
                                }
                            </app-select>
                            <div error>
                                {{
                                    'APP.CONCIERGE.ROOMS_LEVEL_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    }
                    <label for="parking-space-modal-identifier">{{
                        'APP.CONCIERGE.PARKING_SPACE_NAME' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="parking-space-modal-identifier"
                            [placeholder]="
                                'APP.CONCIERGE.PARKING_SPACE_NAME' | translate
                            "
                            [formField]="form.identifier"
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                    <label for="parking-space-modal-map-id">{{
                        'EXPLORE.MAP_ID' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="parking-space-modal-map-id"
                            [placeholder]="
                                'EXPLORE.MAP_ID_PLACEHOLDER' | translate
                            "
                            [formField]="form.map_id"
                        />
                        <div error>
                            {{ 'EXPLORE.MAP_ID_REQUIRED' | translate }}
                        </div>
                    </app-form-field>
                    <label
                        for="parking-space-modal-user"
                        id="parking-space-modal-user-label"
                        >{{ 'APP.CONCIERGE.USER_ASSIGNED' | translate }}</label
                    >
                    <div class="mb-4 flex space-x-2">
                        <a-user-search-field
                            role="group"
                            aria-labelledby="parking-space-modal-user-label"
                            [formField]="form.assigned_user"
                            class="flex-1"
                        ></a-user-search-field>
                        <button
                            icon
                            default
                            error
                            ripple
                            class="text-xl"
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
                    @if (future_bookings().length) {
                        <div
                            class="bg-warning/10 border-warning text-warning-content mb-4 flex items-start space-x-2 rounded-sm border p-2 text-sm"
                        >
                            <icon class="text-warning">warning</icon>
                            <p class="flex-1">
                                {{
                                    'APP.CONCIERGE.ASSIGNED_FUTURE_PARKING_BOOKINGS'
                                        | translate
                                            : {
                                                  count: future_bookings()
                                                      .length,
                                              }
                                            : future_bookings().length
                                }}
                            </p>
                        </div>
                    }
                    <div class="flex space-x-4 pb-4">
                        <settings-toggle
                            [formField]="form.bookable"
                            class="w-full"
                            [label]="'COMMON.BOOKABLE' | translate"
                        >
                        </settings-toggle>
                    </div>
                    <label>{{ 'COMMON.GROUPS' | translate }}</label>
                    <item-list-field
                        class="w-full"
                        [placeholder]="'BOOKINGS.GROUPS' | translate"
                        [formField]="form.place_groups"
                    ></item-list-field>
                    <label>{{ 'COMMON.FEATURES' | translate }}</label>
                    <item-list-field
                        class="w-full"
                        [placeholder]="'COMMON.FEATURES' | translate"
                        [formField]="form.features"
                    ></item-list-field>
                    <label for="parking-space-modal-notes">{{
                        'FORM.NOTES' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="parking-space-modal-notes"
                            [placeholder]="'FORM.NOTES' | translate"
                            [formField]="form.notes"
                        ></textarea>
                    </app-form-field>
                </main>
            } @else {
                <main
                    class="flex min-h-48 flex-col items-center justify-center space-y-2 p-12"
                >
                    <app-spinner diameter="32"></app-spinner>
                    <p>{{ 'APP.CONCIERGE.PARKING_SPACE_SAVE' | translate }}</p>
                </main>
            }
            @if (!loading()) {
                <footer
                    class="border-base-300 flex items-center justify-end space-x-2 border-t px-4 py-2"
                >
                    <button btn ripple class="w-32" (click)="postForm()">
                        {{ 'COMMON.SAVE' | translate }}
                    </button>
                </footer>
            }
        </div>
    `,
    styles: [``],
    imports: [
        DialogCloseDirective,
        TranslatePipe,
        SpinnerComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        IconComponent,
        ItemListFieldComponent,
        SettingsToggleComponent,
        UserSearchFieldComponent,
        FormField,
        TooltipDirective,
    ],
})
export class ParkingSpaceModalComponent implements OnInit {
    private _data = inject<ParkingSpaceModalData>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, ParkingSpaceModalComponent>>(DialogRef);

    @Output() public readonly event = new EventEmitter<DialogEvent>();
    public readonly loading = signal(false);

    /** Future parking bookings for the assigned user (excluding this space) */
    public readonly future_bookings = signal<Booking[]>([]);

    private readonly _assigned_email = computed(() => this.model().assigned_to);

    public get id() {
        return this._data?.space?.id || '';
    }

    public readonly is_new = !this._data?.space?.id;
    public readonly levels = this._data?.levels || [];

    public readonly model = signal({
        id: '',
        identifier: '',
        map_id: '',
        assigned_user: null as User | null,
        assigned_to: '',
        assigned_name: '',
        bookable: false,
        place_groups: [] as string[],
        features: [] as string[],
        notes: '',
        map_rotation: 0,
        zone_id: this._data?.zone_id || '',
    });
    public readonly form = form(this.model, (p) => {
        required(p.identifier);
        required(p.map_id);
        if (this.is_new) required(p.zone_id);
    });

    constructor() {
        const data = this._data?.space;
        if (data) {
            this.model.update((m) => ({
                ...m,
                id: data.id ?? m.id,
                identifier: data.identifier ?? m.identifier,
                map_id:
                    data.map_id ||
                    jsonRecord<{ map_id: string }>(data.other_data).map_id ||
                    m.map_id,
                assigned_to: data.assigned_to ?? m.assigned_to,
                assigned_name: data.assigned_name ?? m.assigned_name,
                bookable: data.bookable ?? m.bookable,
                place_groups: [...(data.place_groups || m.place_groups)],
                features: [...(data.features || m.features)],
                notes: data.notes ?? m.notes,
                map_rotation: data.map_rotation ?? m.map_rotation,
            }));
        }
        effect((on_cleanup) => {
            const email = this._assigned_email();
            const controller = new AbortController();
            on_cleanup(() => controller.abort());
            untracked(() =>
                this._checkFutureBookings(email, controller.signal),
            );
        });
    }

    /**
     * Warn when the assigned user already has upcoming parking bookings. The
     * space being edited is excluded so its own assignment booking does not
     * trigger the warning. `signal` cancels the query when the email changes.
     */
    private async _checkFutureBookings(email: string, signal: AbortSignal) {
        if (!email) {
            this.future_bookings.set([]);
            return;
        }
        const now = Date.now();
        const bookings = await queryBookings(
            {
                period_start: getUnixTime(now),
                period_end: getUnixTime(addMonths(now, 12)),
                type: 'parking',
                email,
                include_checked_out: true,
            },
            { signal },
        );
        // Selection changed while the query was in flight; ignore stale result
        if (signal.aborted || this._assigned_email() !== email) return;
        this.future_bookings.set(
            bookings.filter((booking) => booking.asset_id !== this.id),
        );
    }

    public async ngOnInit() {
        if (this._data.space.assigned_to) {
            const user = await showStaff(this._data.space.assigned_to);
            if (user) {
                this.model.update((m) => ({
                    ...m,
                    assigned_user: user,
                    assigned_to: user.email,
                    assigned_name: user.name,
                }));
            }
        }
    }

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
        }
        delete value.assigned_user;
        this._dialog_ref.disableClose = true;
        this.event.emit({ reason: 'done', metadata: value });
    }
}
