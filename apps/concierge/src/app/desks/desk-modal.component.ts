import { Dialog, DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    effect,
    inject,
    OnInit,
    output,
    signal,
    untracked,
} from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { queryBookings } from '@placeos/bookings';
import {
    Booking,
    BuildingLevel,
    Desk,
    DialogEvent,
    notifyInfo,
    randomString,
    User,
} from '@placeos/common';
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
import { SelectMapItemModalComponent } from '../ui/select-map-item-modal.component';

const CHARS = '0123456789ABCDEF';

type LevelOption = Pick<BuildingLevel, 'id' | 'name' | 'display_name'>;
type DeskModalDesk = Partial<Desk> & {
    assigned_name?: string;
    notes?: string;
};

export interface DeskModalData {
    desk?: DeskModalDesk;
    levels?: readonly LevelOption[];
    zone_id?: string;
}

@Component({
    selector: 'desk-modal',
    template: `
        <div class="w-lg">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
            >
                <h2 class="px-2 text-xl font-medium">
                    {{
                        (id
                            ? 'APP.CONCIERGE.DESKS_EDIT'
                            : 'APP.CONCIERGE.DESKS_NEW'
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
                            for="desk-modal-level"
                            id="desk-modal-level-label"
                        >
                            {{ 'RESOURCE.LEVEL' | translate }}<span>*</span>
                        </label>
                        <app-form-field>
                            <app-select
                                aria-labelledby="desk-modal-level-label"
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
                    <div class="w-full">
                        <label for="desk-modal-id">
                            {{ 'APP.CONCIERGE.DESKS_ID' | translate }}
                            <span>*</span>
                        </label>
                        <app-form-field class="w-full">
                            <input
                                id="desk-modal-id"
                                [formField]="form.id"
                                placeholder="desk-10.123"
                            />
                            <div error>
                                {{ 'FORM.ID_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex space-x-2">
                        <div class="w-1/3 flex-1">
                            <label for="desk-modal-name">
                                {{ 'APP.CONCIERGE.DESKS_NAME' | translate }}
                                <span>*</span>
                            </label>
                            <app-form-field class="w-full">
                                <input
                                    id="desk-modal-name"
                                    [formField]="form.name"
                                    placeholder="e.g. Office Desk"
                                />
                                <div error>
                                    {{ 'FORM.NAME_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                        <div class="w-1/3 flex-1">
                            <label for="desk-modal-map-id">
                                {{ 'EXPLORE.MAP_ID' | translate }}<span>*</span>
                            </label>
                            <div class="flex space-x-2">
                                <app-form-field class="w-full">
                                    <input
                                        id="desk-modal-map-id"
                                        [formField]="form.map_id"
                                        [placeholder]="
                                            'APP.CONCIERGE.DESKS_MAP_ID_PLACEHOLDER'
                                                | translate
                                        "
                                    />
                                    <div error>
                                        {{
                                            'EXPLORE.MAP_ID_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                                <button
                                    icon
                                    default
                                    ripple
                                    class="text-xl"
                                    [appTooltip]="
                                        'APP.CONCIERGE.POI_MAP_SELECT'
                                            | translate
                                    "
                                    (click)="selectItemfromMap()"
                                    [attr.aria-label]="
                                        'APP.CONCIERGE.POI_MAP_SELECT'
                                            | translate
                                    "
                                >
                                    <icon>place</icon>
                                </button>
                            </div>
                        </div>
                    </div>
                    <label for="desk-modal-user" id="desk-modal-user-label">{{
                        'APP.CONCIERGE.USER_ASSIGNED' | translate
                    }}</label>
                    <div class="mb-4 flex space-x-2">
                        <a-user-search-field
                            role="group"
                            aria-labelledby="desk-modal-user-label"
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
                            animate.enter="motion-drop-in"
                        >
                            <icon class="text-warning">warning</icon>
                            <p class="flex-1">
                                {{
                                    'APP.CONCIERGE.ASSIGNED_FUTURE_DESK_BOOKINGS'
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
                    <label for="desk-modal-notes" id="desk-modal-notes-label">{{
                        'COMMON.GROUPS' | translate
                    }}</label>
                    <item-list-field
                        role="group"
                        aria-labelledby="desk-modal-notes-label"
                        class="w-full"
                        [placeholder]="'BOOKINGS.GROUPS' | translate"
                        [formField]="form.groups"
                    ></item-list-field>
                    <label
                        for="desk-modal-notes-2"
                        id="desk-modal-notes-2-label"
                        >{{ 'COMMON.FEATURES' | translate }}</label
                    >
                    <item-list-field
                        role="group"
                        aria-labelledby="desk-modal-notes-2-label"
                        class="w-full"
                        [placeholder]="'COMMON.FEATURES' | translate"
                        [formField]="form.features"
                    ></item-list-field>
                    <label for="desk-modal-tags" id="desk-modal-tags-label">{{
                        'COMMON.TAGS' | translate
                    }}</label>
                    <item-list-field
                        role="group"
                        aria-labelledby="desk-modal-tags-label"
                        class="w-full"
                        [placeholder]="'COMMON.TAGS' | translate"
                        [formField]="form.tags"
                    ></item-list-field>
                    <label for="desk-modal-notes-3">{{
                        'FORM.NOTES' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="desk-modal-notes-3"
                            [placeholder]="'FORM.NOTES' | translate"
                            [formField]="form.notes"
                        ></textarea>
                    </app-form-field>
                    <label for="desk-modal-homebase">
                        {{ 'APP.CONCIERGE.DESKS_HOMEBASE' | translate }}
                    </label>
                    <app-form-field class="w-full">
                        <input
                            id="desk-modal-homebase"
                            [placeholder]="
                                'APP.CONCIERGE.DESKS_HOMEBASE' | translate
                            "
                            [formField]="form.homebase"
                        />
                    </app-form-field>
                    <label for="desk-modal-security">
                        {{ 'APP.CONCIERGE.DESKS_SECURITY' | translate }}
                    </label>
                    <app-form-field class="w-full">
                        <input
                            id="desk-modal-security"
                            [placeholder]="
                                'APP.CONCIERGE.DESKS_SECURITY' | translate
                            "
                            [formField]="form.security"
                        />
                    </app-form-field>
                </main>
            } @else {
                <main
                    class="flex flex-col items-center justify-center space-y-2 p-8"
                >
                    <app-spinner diameter="32"></app-spinner>
                    <p>{{ 'APP.CONCIERGE.DESKS_SAVING' | translate }}</p>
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
        DialogCloseDirective,
        TranslatePipe,
        IconComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormField,
        SpinnerComponent,
        ItemListFieldComponent,
        SettingsToggleComponent,
        UserSearchFieldComponent,
        TooltipDirective,
    ],
})
export class DeskModalComponent implements OnInit {
    private _data = inject<DeskModalData>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, DeskModalComponent>>(DialogRef);
    private _dialog = inject(Dialog);

    public readonly event = output<DialogEvent>();
    public loading = signal(false);

    /** Future desk bookings for the currently assigned user (excluding this desk) */
    public readonly future_bookings = signal<Booking[]>([]);

    private readonly _assigned_email = computed(() => this.model().assigned_to);

    public get id(): string {
        return this._data?.desk?.id || '';
    }

    public get desk(): DeskModalDesk {
        return this._data?.desk;
    }

    public readonly is_new = !this._data?.desk?.id;
    public readonly levels = this._data?.levels || [];

    public readonly model = signal({
        id: ``,
        name: '',
        map_id: '',
        groups: [] as string[],
        features: [] as string[],
        tags: [] as string[],
        bookable: false,
        notes: '',
        assigned_user: null as User | null,
        assigned_to: '',
        assigned_name: '',
        homebase: '',
        security: '',
        zone_id: this._data?.zone_id || '',
    });

    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.map_id);
        if (this.is_new) required(p.zone_id);
    });

    constructor() {
        const desk = this._data?.desk;
        if (desk) {
            this.model.update((m) => ({
                ...m,
                id: desk.id ?? m.id,
                name: desk.name ?? m.name,
                map_id: desk.map_id ?? m.map_id,
                groups: desk.groups ?? m.groups,
                features: desk.features ?? m.features,
                tags: desk.tags ?? m.tags,
                bookable: desk.bookable ?? m.bookable,
                notes: desk.notes ?? m.notes,
                assigned_to: desk.assigned_to ?? m.assigned_to,
                assigned_name: desk.assigned_name ?? m.assigned_name,
                homebase: desk.homebase ?? m.homebase,
                security: desk.security ?? m.security,
            }));
        }
        if (!this.model().id) {
            this.model.update((m) => ({
                ...m,
                id: `desk-${randomString(3, CHARS)}_${randomString(5, CHARS)}`,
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
     * Warn when the assigned user already has upcoming desk bookings. The
     * desk being edited is excluded so its own assignment booking does not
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
                type: 'desk',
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
        if (this.desk?.assigned_to) {
            const user = await showStaff(this.desk.assigned_to).catch(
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
            value.assigned_to = value.assigned_user?.email || value.assigned_to;
            value.assigned_name =
                value.assigned_user?.name || value.assigned_name;
        } else if (this._user_loaded) {
            // The loaded assignee was removed from the search field.
            value.assigned_to = '';
            value.assigned_name = '';
        }
        // Otherwise keep the stored assignee. The staff lookup may have
        // failed or not finished, and that must not clear the assignment.
        delete value.assigned_user;

        this._dialog_ref.disableClose = true;
        const has_changes = Object.keys(this.desk).some(
            (key) => value[key] !== this.desk[key],
        );
        if (has_changes) {
            this.event.emit({ reason: 'done', metadata: value });
        } else {
            this._dialog_ref.disableClose = false;
            notifyInfo('No changes were made.');
            this._dialog_ref.close();
        }
    }

    public selectItemfromMap() {
        let level = this.desk.zone as any;
        const ref = this._dialog.open<
            string,
            unknown,
            SelectMapItemModalComponent
        >(SelectMapItemModalComponent, {
            data: {
                location: this.model().map_id,
                level_id: this.model().zone_id || this.desk?.zone?.id,
            },
        });
        ref.closed.subscribe((d) => {
            if (!d) return;
            level = ref.componentInstance.level || level;
            this.model.update((m) => ({ ...m, map_id: d }));
        });
    }
}
