import { Dialog } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    effect,
    inject,
    model,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormField } from '@angular/forms/signals';
import { AssetListFieldComponent } from '@placeos/assets';
import {
    BookingFlowOptions,
    BookingFormService,
    requiresLocker,
} from '@placeos/bookings';
import {
    BookingRecurrence,
    currentUser,
    EMPTY_USER,
    OrganisationService,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SelectTriggerDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    DateFieldComponent,
    DurationFieldComponent,
    RecurrenceFieldComponent,
    TimeFieldComponent,
    UserListFieldComponent,
    UserSearchFieldComponent,
} from '@placeos/form-fields';
import { FindAvailabilityModalComponent } from '@placeos/users';
import { addDays, endOfDay } from 'date-fns';

/** Who the desk booking is for: the current user, a group or one other person */
export type DeskFormType = 'single' | 'group' | 'other';

@Component({
    selector: 'desk-flow-details',
    template: `
        <div class="w-full p-4">
            @if (has_form_types()) {
                <!-- Mobile select dropdown -->
                <div class="mb-4 flex w-full sm:hidden">
                    <app-form-field class="no-subscript w-full">
                        <app-select
                            [ngModel]="active_form()"
                            (ngModelChange)="setActiveForm($event)"
                            [ngModelOptions]="{ standalone: true }"
                        >
                            <app-select-trigger>
                                <div class="flex items-center space-x-2">
                                    <icon class="text-xl">{{
                                        form_type_config()[active_form()].icon
                                    }}</icon>
                                    <span>{{
                                        form_type_config()[active_form()].label
                                            | translate
                                    }}</span>
                                </div>
                            </app-select-trigger>
                            <app-option value="single">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-xl">person</icon>
                                    <span>{{
                                        'BOOKINGS.DESK_LONE' | translate
                                    }}</span>
                                </div>
                            </app-option>
                            @if (allow_groups()) {
                                <app-option value="group">
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-xl">group_add</icon>
                                        <span>{{
                                            'BOOKINGS.DESK_GROUP' | translate
                                        }}</span>
                                    </div>
                                </app-option>
                            }
                            @if (can_book_for_others()) {
                                <app-option value="other">
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-xl">person_add</icon>
                                        <span>{{
                                            'BOOKINGS.DESK_BOOK_FOR_OTHER'
                                                | translate
                                        }}</span>
                                    </div>
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                <!-- Desktop button toggle -->
                <div
                    class="bg-base-200 hidden w-full items-center space-x-1 rounded-lg p-1 sm:flex"
                >
                    <button
                        btn
                        ripple
                        class="border-base-300 hover:bg-base-300 flex-1 space-x-2 border"
                        [class.clear]="active_form() !== 'single'"
                        (click)="setActiveForm('single')"
                    >
                        <icon class="text-xl">person</icon>
                        <div>{{ 'BOOKINGS.DESK_LONE' | translate }}</div>
                    </button>
                    @if (allow_groups()) {
                        <button
                            btn
                            ripple
                            class="border-base-300 hover:bg-base-300 flex-1 space-x-2 border"
                            [class.clear]="active_form() !== 'group'"
                            (click)="setActiveForm('group')"
                        >
                            <icon class="text-xl">group_add</icon>
                            <div>{{ 'BOOKINGS.DESK_GROUP' | translate }}</div>
                        </button>
                    }
                    @if (can_book_for_others()) {
                        <button
                            btn
                            ripple
                            class="border-base-300 hover:bg-base-300 flex-1 space-x-2 border"
                            [class.clear]="active_form() !== 'other'"
                            (click)="setActiveForm('other')"
                        >
                            <icon class="text-xl">person_add</icon>
                            <div>
                                {{ 'BOOKINGS.DESK_BOOK_FOR_OTHER' | translate }}
                            </div>
                        </button>
                    }
                </div>
            }
            <div class="mt-4">
                @if (active_form() === 'other') {
                    <div class="mb-4 w-full">
                        <label for="user"
                            >{{ 'FORM.BOOK_FOR' | translate
                            }}<span required>*</span></label
                        >
                        <a-user-search-field
                            [formField]="form.user"
                        ></a-user-search-field>
                    </div>
                }
                @if (!hide_title()) {
                    <div>
                        <label for="title"
                            >{{ 'FORM.TITLE' | translate }}<span>*</span></label
                        >
                        <app-form-field class="w-full">
                            <input
                                [formField]="form.title"
                                [placeholder]="
                                    'BOOKINGS.DESK_TITLE_PLACEHOLDER'
                                        | translate
                                "
                            />
                            <div error>
                                {{ 'FORM.TITLE_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                }
                <!-- On larger screens the desk select filters hold these fields -->
                <div
                    class="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2"
                    [class.sm:hidden]="!auto_allocation"
                >
                    <div class="relative flex-1">
                        <label for="date">{{ 'FORM.DATE' | translate }}</label>
                        <date-field [formField]="form.date" [to]="end_date()" />
                        @if (allow_all_day()) {
                            <label
                                class="absolute -top-2 right-2 flex items-center gap-2"
                            >
                                <input
                                    type="checkbox"
                                    [formField]="form.all_day"
                                />
                                {{ 'COMMON.ALL_DAY' | translate }}
                            </label>
                        }
                    </div>
                    @if (!form_value().all_day && allow_time_changes()) {
                        <div class="flex-1">
                            <label for="time">{{
                                'COMMON.TIME' | translate
                            }}</label>
                            <time-field
                                name="time"
                                [ngModel]="model().date"
                                (ngModelChange)="
                                    setUserValues({ date: $event })
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [range]="bookable_hours()"
                                [min_duration]="effective_min_duration()"
                                [use_24hr]="use_24hr()"
                                [timezone]="timezone"
                            />
                        </div>
                        <div class="flex-1">
                            <label for="duration">{{
                                'FORM.DURATION' | translate
                            }}</label>
                            <duration-field
                                [time]="model().date"
                                [max]="max_duration()"
                                [min]="min_duration()"
                                [custom_options]="custom_duration_options()"
                                [step]="duration_step()"
                                [end_time]="bookable_hours()?.end"
                                [use_24hr]="use_24hr()"
                                [timezone]="timezone"
                                [formField]="form.duration"
                            />
                        </div>
                    }
                </div>
                @if (can_recurr()) {
                    <div class="flex flex-col">
                        <label for="recurrence">
                            {{ 'FORM.RECURRENCE' | translate }}<span>*</span>
                        </label>
                        <recurrence-field
                            name="recurrence"
                            [date]="model().date"
                            [ngModel]="model()"
                            (ngModelChange)="onRecurrenceChange($event)"
                            (first_instance)="onFirstInstanceChange($event)"
                            [ngModelOptions]="{ standalone: true }"
                            [available_days]="available_days()"
                        ></recurrence-field>
                        @if (model().id) {
                            <label class="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    [formField]="form.update_master"
                                />
                                {{ 'FORM.UPDATE_FUTURE' | translate }}
                            </label>
                        }
                    </div>
                }
                @if (can_book_lockers()) {
                    <div class="flex items-center space-x-2">
                        <label class="flex items-center gap-2">
                            <input
                                type="checkbox"
                                [ngModel]="requires_locker()"
                                (ngModelChange)="
                                    setUserValues({
                                        secondary_resource: $event
                                            ? 'locker'
                                            : '',
                                    })
                                "
                                [ngModelOptions]="{ standalone: true }"
                            />
                            {{ 'BOOKINGS.DESK_REQUIRE_LOCKER' | translate }}
                        </label>
                    </div>
                }
                @if (active_form() === 'group') {
                    <div class="flex flex-col">
                        <label for="members">
                            {{ 'BOOKINGS.DESK_GROUP_MEMBERS' | translate }}
                        </label>
                        <a-user-list-field
                            [ngModel]="options()?.members || []"
                            (ngModelChange)="setOptions({ members: $event })"
                            [ngModelOptions]="{ standalone: true }"
                            [time]="model().date"
                        >
                            <!-- The availability modal changes the booking time -->
                            @if (allow_time_changes()) {
                                <button
                                    btn
                                    ripple
                                    type="button"
                                    name="find-availability"
                                    class="inverse min-w-1/4 flex-1 sm:flex-none"
                                    (click)="findAvailableTime()"
                                >
                                    <div class="hidden sm:flex">
                                        {{
                                            'CALENDAR_EVENT.FIND_AVAILABILITY'
                                                | translate
                                        }}
                                    </div>
                                    <div class="flex sm:hidden">
                                        {{ 'COMMON.AVAILABILITY' | translate }}
                                    </div>
                                </button>
                            }
                        </a-user-list-field>
                        <p
                            class="bg-info text-info-content mt-1 flex items-center space-x-1 rounded p-1 text-sm shadow"
                        >
                            <icon class="text-xl">info</icon>
                            <span>{{
                                'BOOKINGS.DESK_GROUP_MEMBERS_INFO' | translate
                            }}</span>
                        </p>
                    </div>
                }
                @if (has_assets() && active_form() !== 'group') {
                    <div class="flex flex-col">
                        <label for="assets">
                            {{ 'RESOURCE.ASSETS' | translate }}
                        </label>
                        <asset-list-field
                            [options]="{
                                date: model().date,
                                duration: model().duration,
                                all_day: model().all_day,
                            }"
                            [formField]="form.assets"
                        ></asset-list-field>
                    </div>
                }
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        SelectTriggerDirective,
        DateFieldComponent,
        DurationFieldComponent,
        TimeFieldComponent,
        FormsModule,
        FormField,
        TranslatePipe,
        IconComponent,
        RecurrenceFieldComponent,
        UserSearchFieldComponent,
        UserListFieldComponent,
        AssetListFieldComponent,
    ],
})
export class DeskFlowDetailsComponent {
    private _booking_form = inject(BookingFormService);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _dialog = inject(Dialog);

    /** Selected booking type. The parent flow reads it when it confirms */
    public readonly active_form = model<DeskFormType>('single');
    public readonly form_type_config = signal({
        single: { icon: 'person', label: 'BOOKINGS.DESK_LONE' },
        group: { icon: 'group_add', label: 'BOOKINGS.DESK_GROUP' },
        other: { icon: 'person_add', label: 'BOOKINGS.DESK_BOOK_FOR_OTHER' },
    });
    public readonly form_value = this._booking_form.model;
    public readonly requires_locker = computed(() =>
        requiresLocker(this.form_value().secondary_resource),
    );
    public readonly options = this._booking_form.options;

    private _options_sync = effect(() => {
        const options = this.options();
        if (options?.group && this.active_form() !== 'group') {
            this.active_form.set('group');
        }
    });

    public readonly hide_title = settingSignal('desks.hide_title', false);
    public readonly allow_groups = settingSignal<boolean>(
        'desks.allow_groups',
        false,
    );
    /**
     * `desks.can_book_for_others` overrides `bookings.can_book_for_others`
     * when set. Reads through `get()` for the same reason as `has_assets`.
     */
    public readonly can_book_for_others = computed<boolean>(
        () =>
            !!(
                this._settings.get('app.desks.can_book_for_others') ??
                this._settings.get('app.bookings.can_book_for_others')
            ),
    );
    /** Whether the user can select a booking type other than `single` */
    public readonly has_form_types = computed(
        () => this.allow_groups() || this.can_book_for_others(),
    );
    /**
     * `desks.has_assets` overrides `bookings.has_assets` when set.
     * Reads through `get()` because setting signals keep their old value
     * when a building switch unsets a key.
     */
    public readonly has_assets = computed<boolean>(
        () =>
            !!(
                this._settings.get('app.desks.has_assets') ??
                this._settings.get('app.bookings.has_assets')
            ),
    );
    public readonly bookable_hours = computed<
        { start: number; end: number } | undefined
    >(
        () =>
            settingSignal('desks.bookable_hours')() ||
            settingSignal('bookings.bookable_hours')() ||
            undefined,
    );
    public readonly available_days = settingSignal(
        'desks.available_period',
        90,
    );

    public readonly end_date = computed(() => {
        return endOfDay(addDays(Date.now(), this.available_days())).valueOf();
    });

    public get form() {
        return this._booking_form.form;
    }

    public get model() {
        return this._booking_form.model;
    }
    public readonly duration_step = computed(
        () =>
            settingSignal('desks.duration_step')() ||
            settingSignal('bookings.duration_step', 15)(),
    );

    public readonly min_duration = computed(
        () =>
            settingSignal('desks.min_duration')() ||
            settingSignal('bookings.min_duration', 30)(),
    );

    public readonly max_duration = computed(
        () =>
            settingSignal('desks.max_duration')() ||
            settingSignal('bookings.max_duration', 8 * 60)(),
    );
    public readonly custom_duration_options = computed<number[]>(
        () =>
            settingSignal('desks.custom_duration_options')() ||
            settingSignal('bookings.custom_duration_options', [] as number[])(),
    );
    /** Shortest length the duration field offers. The start-time field uses it
     *  so that the last start leaves room for a booking before closing time. */
    public readonly effective_min_duration = computed(() =>
        Math.min(this.min_duration(), ...this.custom_duration_options()),
    );
    public readonly can_book_lockers = settingSignal(
        'desks.can_book_lockers',
        false,
    );
    public readonly can_recurr = settingSignal('desks.allow_recurrence', false);
    public readonly allow_time_changes = computed(
        () => settingSignal('desks.allow_time_changes')() !== false,
    );
    // An explicit desk value wins over the bookings value. Read raw values,
    // as a cached setting signal can keep a default when the key is unset.
    public readonly allow_all_day = computed(
        () =>
            this.allow_time_changes() &&
            !!(
                this._settings.get<boolean>('app.desks.allow_all_day') ??
                this._settings.get<boolean>('app.bookings.allow_all_day')
            ),
    );
    public readonly use_24hr = settingSignal('use_24_hour_time', false);

    /** Whether the desk is allocated on confirm and not selected by the user */
    public get auto_allocation() {
        return this._booking_form.auto_allocation;
    }

    public get timezone() {
        return (this._settings.get('app.desks.use_building_timezone') ??
            this._settings.get('app.bookings.use_building_timezone'))
            ? this._org.building.timezone
            : '';
    }

    public setActiveForm(form: DeskFormType) {
        this.active_form.set(form);
        this._booking_form.setOptions({ group: form === 'group' });
        if (form === 'single') {
            this.model.update((m) => ({
                ...m,
                user: currentUser(),
                attendees: [],
            }));
        } else if (form === 'group') {
            this.model.update((m) => ({ ...m, user: currentUser() }));
        } else {
            // A `null` user goes back to the form default, which can be the
            // current user. The empty user keeps the field clear.
            this.model.update((m) => ({
                ...m,
                user: EMPTY_USER,
                attendees: [],
            }));
        }
    }

    /** Apply a user change from a control that has no `[formField]` binding. */
    public readonly setUserValues: BookingFormService['setUserValues'] = (
        value,
    ) => this._booking_form.setUserValues(value);

    public setOptions(options: Partial<BookingFlowOptions>) {
        this._booking_form.setOptions(options);
    }

    public onRecurrenceChange(recurrence: BookingRecurrence) {
        this.setUserValues(recurrence);
    }

    public onFirstInstanceChange(date: number) {
        this.setUserValues({ date });
    }

    public findAvailableTime() {
        const { date, duration } = this.model();
        const members = this.options()?.members ?? [];
        const ref = this._dialog.open(FindAvailabilityModalComponent, {
            data: {
                users: members,
                host: currentUser(),
                date,
                duration,
            },
        });
        ref.closed.subscribe((result) => {
            if (!result) return;
            this.model.update((m) => ({
                ...m,
                date: ref.componentInstance.date(),
                duration: ref.componentInstance.duration(),
            }));
            this.setOptions({ members: ref.componentInstance.users() });
        });
    }
}
