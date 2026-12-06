import { Dialog, DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    ElementRef,
    inject,
    resource,
    signal,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { queryParkingSpacesForZones } from '@placeos/assets';
import {
    approveBooking,
    PARKING_BLOCKOUT_TYPE,
    queryAllBookingsOrThrow,
    removeBooking,
    saveBooking,
    updateBooking,
} from '@placeos/bookings';
import {
    AsyncHandler,
    Booking,
    currentUser,
    getModule,
    i18n,
    LOCAL_TIMEZONE,
    notifyError,
    notifySuccess,
    OrganisationService,
    settingSignal,
    SettingsService,
    unique,
} from '@placeos/common';
import {
    DialogCloseDirective,
    DialogTitleDirective,
    FormFieldComponent,
    IconComponent,
    InlineNoteComponent,
    OptionComponent,
    SelectComponent,
    SelectTriggerDirective,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import { DateRangeFieldComponent } from '@placeos/form-fields';
import { type Asset } from '@placeos/ts-client';
import { addDays, startOfDay } from 'date-fns';
import { formatInTimeZone, toZonedTime } from 'date-fns-tz';
import { lastValueFrom } from 'rxjs';
import { bookingZonesForLevel } from './parking-assign-space-modal.component';
import {
    ParkingBlockoutMapData,
    ParkingBlockoutMapModalComponent,
} from './parking-blockout-map-modal.component';
import {
    bayLabel,
    blockoutChanges,
    blockoutClashes,
    BlockoutRange,
    blockoutRange,
    blockoutTimeFields,
    existingBlockouts,
    isBlockoutClash,
    matchesWordStart,
    rangeOfBlockout,
    sortBaysByClashes,
} from './parking-blockout.utilities';

/** Title and description of blockout bookings */
const BLOCKOUT_TITLE = 'Parking Blocked Out';
/** Days from today of the default blockout date */
const DEFAULT_START_DAYS = 21;

export interface ParkingBlockoutModalData {
    /** Blockout to edit. Leave empty to make a new blockout. */
    booking?: Booking;
}

/**
 * Block out a parking bay for a period of whole days. When the bay has
 * bookings in the period, the user must agree to move them to the wait list
 * first. Closes with `true` after a save.
 */
@Component({
    selector: 'parking-blockout-modal',
    template: `
        <div class="w-xl max-w-[calc(100vw-2rem)]">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 flex min-h-12 w-[calc(100%-1rem)] items-center justify-between rounded-sm p-2"
            >
                <h2 appDialogTitle class="px-2 text-xl font-medium">
                    {{
                        (editing
                            ? 'APP.CONCIERGE.PARKING_BLOCKOUT_EDIT'
                            : 'APP.CONCIERGE.PARKING_BLOCKOUT_ADD'
                        ) | translate
                    }}
                </h2>
                @if (!saving()) {
                    <button
                        icon
                        ripple
                        appDialogClose
                        [attr.aria-label]="'COMMON.CLOSE' | translate"
                    >
                        <icon>close</icon>
                    </button>
                }
            </header>
            @if (saving()) {
                <main
                    class="flex h-64 flex-col items-center justify-center gap-4 p-4"
                >
                    <app-spinner diameter="32" />
                    <p>{{ 'COMMON.SAVING' | translate }}</p>
                </main>
            } @else if (step() === 'confirm') {
                <main
                    class="flex max-h-[65vh] flex-col gap-4 overflow-auto p-4"
                    data-testid="blockout-clash-warning"
                >
                    <app-inline-note type="warning">
                        {{
                            'APP.CONCIERGE.PARKING_BLOCKOUT_CLASH_WARNING'
                                | translate
                                    : { count: clash_rows().length }
                                    : clash_rows().length
                        }}
                    </app-inline-note>
                    <ul
                        class="divide-base-300 border-base-300 divide-y rounded-lg border"
                    >
                        @for (row of clash_rows(); track row.key) {
                            <li class="flex gap-4 px-4 py-2">
                                <span class="flex-1">{{ row.when }}</span>
                                <span class="font-medium">{{ row.name }}</span>
                            </li>
                        }
                    </ul>
                </main>
                <footer class="flex justify-end gap-2 p-2">
                    <button
                        btn
                        ripple
                        class="inverse w-32"
                        (click)="step.set('form')"
                    >
                        {{ 'COMMON.BACK' | translate }}
                    </button>
                    <button
                        btn
                        ripple
                        class="w-32"
                        [disabled]="loading() || load_failed()"
                        (click)="save()"
                    >
                        {{ 'COMMON.CONTINUE' | translate }}
                    </button>
                </footer>
            } @else {
                <main class="flex max-h-[65vh] flex-col overflow-auto p-4">
                    <label>
                        {{ 'APP.CONCIERGE.PARKING_BLOCKOUT_DATES' | translate }}
                    </label>
                    <date-range-field
                        class="mb-4"
                        [from]="today"
                        [to]="max_date()"
                        [week_start]="week_start"
                    >
                        <input
                            #startDate
                            [ngModel]="start_day()"
                            (ngModelChange)="$event && start_day.set($event)"
                        />
                        <input
                            #endDate
                            [ngModel]="end_day()"
                            (ngModelChange)="$event && end_day.set($event)"
                        />
                    </date-range-field>
                    <label for="parking-blockout-bay">
                        {{ 'APP.CONCIERGE.PARKING_BLOCKOUT_BAY' | translate }}
                    </label>
                    <div class="flex items-start gap-2">
                        <app-form-field class="flex-1">
                            <app-select
                                id="parking-blockout-bay"
                                [ngModel]="space_id()"
                                (ngModelChange)="space_id.set($event)"
                                (openedChange)="$event && focusSearch()"
                                [placeholder]="
                                    (loading()
                                        ? 'COMMON.LOADING'
                                        : 'APP.CONCIERGE.PARKING_BLOCKOUT_BAY_SELECT'
                                    ) | translate
                                "
                            >
                                <app-select-trigger>
                                    @if (selected_space(); as space) {
                                        {{ space_label(space) }}
                                        @if (counts()[space.id]) {
                                            <span class="blockout-clash">
                                                ({{
                                                    'APP.CONCIERGE.PARKING_BLOCKOUT_BOOKING_COUNT'
                                                        | translate
                                                            : {
                                                                  count: counts()[
                                                                      space.id
                                                                  ],
                                                              }
                                                            : counts()[
                                                                  space.id
                                                              ]
                                                }})
                                            </span>
                                        }
                                    }
                                </app-select-trigger>
                                <input
                                    #search_input
                                    select-search
                                    class="border-base-200 bg-base-100 sticky top-0 z-50 w-full rounded-none border-x-0 border-t-0 border-b px-4 py-3 text-base"
                                    [ngModel]="search()"
                                    (ngModelChange)="search.set($event)"
                                    [ngModelOptions]="{ standalone: true }"
                                    [placeholder]="'COMMON.SEARCH' | translate"
                                    [attr.aria-label]="
                                        'COMMON.SEARCH' | translate
                                    "
                                />
                                @for (space of bay_options(); track space.id) {
                                    <app-option [value]="space.id">
                                        <span
                                            [class.blockout-clash]="
                                                counts()[space.id]
                                            "
                                        >
                                            {{ space_label(space) }}
                                            @if (counts()[space.id]) {
                                                ({{
                                                    'APP.CONCIERGE.PARKING_BLOCKOUT_BOOKING_COUNT'
                                                        | translate
                                                            : {
                                                                  count: counts()[
                                                                      space.id
                                                                  ],
                                                              }
                                                            : counts()[
                                                                  space.id
                                                              ]
                                                }})
                                            }
                                        </span>
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                        <button
                            btn
                            ripple
                            class="inverse h-12 gap-2"
                            [disabled]="
                                loading() || load_failed() || !spaces().length
                            "
                            (click)="selectFromMap()"
                        >
                            <icon>map</icon>
                            {{
                                'APP.CONCIERGE.PARKING_BLOCKOUT_FROM_MAP'
                                    | translate
                            }}
                        </button>
                    </div>
                    <label for="parking-blockout-reason">
                        {{
                            'APP.CONCIERGE.PARKING_BLOCKOUT_REASON' | translate
                        }}
                    </label>
                    <app-form-field>
                        <input
                            id="parking-blockout-reason"
                            [ngModel]="reason()"
                            (ngModelChange)="reason.set($event)"
                            [placeholder]="
                                'APP.CONCIERGE.PARKING_BLOCKOUT_REASON'
                                    | translate
                            "
                        />
                    </app-form-field>
                </main>
                @if (load_failed()) {
                    <app-inline-note type="error" class="mx-4">
                        {{ 'COMMON.LOAD_ERROR' | translate }}
                    </app-inline-note>
                }
                <footer class="flex justify-end gap-2 p-2">
                    <button btn ripple class="inverse w-32" appDialogClose>
                        {{ 'COMMON.CANCEL' | translate }}
                    </button>
                    <button
                        btn
                        ripple
                        class="w-32"
                        [disabled]="!valid() || loading() || load_failed()"
                        (click)="confirm()"
                    >
                        {{ 'COMMON.CONFIRM' | translate }}
                    </button>
                </footer>
            }
        </div>
    `,
    styles: [
        `
            /* Red that stays readable on the light and the dark theme */
            .blockout-clash {
                color: color-mix(
                    in oklab,
                    var(--error) 70%,
                    var(--base-content)
                );
            }
        `,
    ],
    imports: [
        FormsModule,
        DateRangeFieldComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        IconComponent,
        InlineNoteComponent,
        OptionComponent,
        SelectComponent,
        SelectTriggerDirective,
        SpinnerComponent,
        TranslatePipe,
    ],
})
export class ParkingBlockoutModalComponent extends AsyncHandler {
    private _data = inject<ParkingBlockoutModalData>(DIALOG_DATA);
    private _dialog_ref = inject<DialogRef<boolean>>(DialogRef);
    private _dialog = inject(Dialog);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _search_input =
        viewChild<ElementRef<HTMLInputElement>>('search_input');

    /** Blockout that the user edits, if any */
    private readonly _editing = this._data?.booking;
    public readonly editing = !!this._editing;
    public readonly today = startOfDay(Date.now()).valueOf();
    public readonly week_start = this._settings.get('app.week_start') || 0;
    public readonly space_label = bayLabel;

    /** Days from today that a blockout can end on. `0` has no limit. */
    private readonly _max_days = settingSignal(
        'parking.blockout_range_max_days',
        0,
    );
    /** Last day the user can pick, if there is a limit */
    public readonly max_date = computed(() => {
        const days = Math.max(0, Number(this._max_days()) || 0);
        return days ? addDays(this.today, days).valueOf() : undefined;
    });

    public readonly start_day = signal(this._initialDay('start'));
    public readonly end_day = signal(this._initialDay('end'));
    public readonly space_id = signal(this._editing?.asset_id || '');
    public readonly reason = signal<string>(
        this._editing?.extension_data?.reason || '',
    );
    public readonly search = signal('');
    public readonly step = signal<'form' | 'confirm'>('form');
    public readonly saving = signal(false);

    /** Parking levels of the active region, or of the building without a region */
    private readonly _level_ids = computed(() => {
        const buildings = this._org.active_region()?.id
            ? this._org.active_buildings()
            : [this._org.active_building()];
        const building_ids = new Set(buildings.map((bld) => bld?.id));
        return this._org.levels
            .filter(
                (lvl) =>
                    lvl.tags.includes('parking') &&
                    building_ids.has(lvl.parent_id),
            )
            .map((lvl) => lvl.id);
    });

    private readonly _spaces = resource({
        params: () => this._level_ids(),
        loader: ({ params, abortSignal }) =>
            params.length
                ? queryParkingSpacesForZones(params, { signal: abortSignal })
                : Promise.resolve([] as Asset[]),
    });
    public readonly spaces = computed(
        () => (this._spaces.hasValue() && this._spaces.value()) || [],
    );

    /**
     * Parking bookings of the region in the picked days. The query adds a
     * day on each side, because bays in other timezones start their days at
     * other times. The clash checks then use the timezone of each bay.
     */
    private readonly _bookings = resource({
        params: () => ({
            start: this.start_day(),
            end: this.end_day(),
            zone: this._org.region?.id || this._org.building?.id || '',
        }),
        loader: ({ params, abortSignal }) => {
            if (!params.zone) return Promise.resolve([] as Booking[]);
            const local = blockoutRange(params.start, params.end, '');
            return queryAllBookingsOrThrow(
                {
                    period_start: local.start - 24 * 60 * 60,
                    period_end: local.end + 24 * 60 * 60,
                    type: 'parking',
                    zones: params.zone,
                    limit: 200,
                },
                { signal: abortSignal },
            );
        },
    });
    private readonly _booking_list = computed(
        () => (this._bookings.hasValue() && this._bookings.value()) || [],
    );

    public readonly loading = computed(
        () => this._spaces.isLoading() || this._bookings.isLoading(),
    );
    /** Clashes are not known when a load fails, so the user cannot confirm */
    public readonly load_failed = computed(
        () => !!this._spaces.error() || !!this._bookings.error(),
    );

    /** Number of clashing bookings of each bay, by bay ID */
    public readonly counts = computed(() => {
        const counts: Record<string, number> = {};
        const by_bay = new Map<string, Booking[]>();
        for (const booking of this._booking_list()) {
            const list = by_bay.get(booking.asset_id) || [];
            list.push(booking);
            by_bay.set(booking.asset_id, list);
        }
        for (const space of this.spaces()) {
            const range = this._rangeFor(space);
            const list = (by_bay.get(space.id) || []).filter(
                (booking) =>
                    booking.id !== this._editing?.id &&
                    isBlockoutClash(booking, range),
            );
            if (list.length) {
                counts[space.id] = unique(
                    list.map((b) => `${b.id}:${b.instance || ''}`),
                ).length;
            }
        }
        return counts;
    });

    /** Bays that match the search, free bays first */
    public readonly bay_options = computed(() =>
        sortBaysByClashes(this.spaces(), this.counts()).filter((space) =>
            matchesWordStart(bayLabel(space), this.search()),
        ),
    );

    public readonly selected_space = computed(() =>
        this.spaces().find((space) => space.id === this.space_id()),
    );

    public readonly valid = computed(
        () =>
            !!this.start_day() &&
            !!this.end_day() &&
            this.end_day() >= this.start_day() &&
            // The limit can load after the default dates are set
            this.end_day() <= (this.max_date() ?? Infinity) &&
            !!this.selected_space() &&
            !!this.reason().trim(),
    );

    /** Bookings of the selected bay that the blockout moves to the wait list */
    private readonly _clashes = computed(() => {
        const space = this.selected_space();
        if (!space) return [];
        return blockoutClashes(
            this._booking_list(),
            space.id,
            this._rangeFor(space),
        );
    });

    public readonly clash_rows = computed(() => {
        const timezone = this._timezoneFor(this.selected_space());
        return this._clashes().map((booking) => ({
            key: `${booking.id}:${booking.instance || ''}`,
            when: formatInTimeZone(
                booking.booking_start * 1000,
                timezone,
                `EEE, d MMM yyyy, ${this._settings.time_format}`,
            ),
            name: booking.user_name || booking.user_email,
        }));
    });

    public focusSearch() {
        this.timeout(
            'focus_search',
            () => this._search_input()?.nativeElement.focus(),
            50,
        );
    }

    public async selectFromMap() {
        const ref = this._dialog.open<
            string,
            ParkingBlockoutMapData,
            ParkingBlockoutMapModalComponent
        >(ParkingBlockoutMapModalComponent, {
            data: {
                spaces: this.spaces(),
                counts: this.counts(),
                selected: this.space_id(),
            },
        });
        const id = await lastValueFrom(ref.closed);
        if (id) this.space_id.set(id);
    }

    /** Ask about clashes before saving, if there are any */
    public confirm() {
        if (!this.valid() || this.loading() || this.load_failed()) return;
        if (this._clashes().length) {
            this.step.set('confirm');
            return;
        }
        this.save();
    }

    /**
     * Move the clashing bookings to the wait list, change the blockouts that
     * share days with the new period, then save the blockout.
     */
    public async save() {
        const space = this.selected_space();
        if (!space || !this.valid() || this.loading() || this.load_failed()) {
            return;
        }
        const timezone = this._timezoneFor(space);
        const range = this._rangeFor(space);
        const clash_ids = unique(this._clashes().map((b) => b.id));
        const system_id: string =
            this._settings.get('app.parking.approval_system_id') || '';
        if (clash_ids.length && !system_id) {
            notifyError(i18n('APP.CONCIERGE.PARKING_BLOCKOUT_NO_SYSTEM'));
            return;
        }
        this.saving.set(true);
        this._dialog_ref.disableClose = true;
        try {
            const approvals = getModule(system_id, 'ParkingApproval');
            for (const id of clash_ids) {
                await approvals.execute('move_to_waitlist', [id]);
            }
            const changes = blockoutChanges(
                existingBlockouts(
                    this._booking_list(),
                    space.id,
                    this._editing?.id,
                ),
                range,
            );
            for (const { booking, keep } of changes) {
                await this._keepParts(booking, keep, space, timezone);
            }
            await this._save(
                this._blockout(space, range, timezone),
                this._editing?.id,
            );
            notifySuccess(i18n('APP.CONCIERGE.PARKING_BLOCKOUT_SAVED'));
            this._dialog_ref.close(true);
        } catch (e) {
            notifyError(
                i18n('APP.CONCIERGE.PARKING_BLOCKOUT_ERROR', {
                    error: e?.message || e?.error || e,
                }),
            );
            this.saving.set(false);
            this._dialog_ref.disableClose = false;
            // Some writes can be done. A retry must start from the new state.
            this._bookings.reload();
        }
    }

    /**
     * Shrink an old blockout to the parts that stay. Removes it when no part
     * stays. The second part of a split becomes a new blockout.
     */
    private async _keepParts(
        booking: Booking,
        keep: BlockoutRange[],
        space: Asset,
        timezone: string,
    ) {
        const [first, second] = keep;
        if (!first) {
            await removeBooking(booking.id);
            return;
        }
        const setRange = (range: BlockoutRange) => {
            const time = blockoutTimeFields(range, timezone);
            return updateBooking(booking.id, {
                ...time,
                extension_data: {
                    ...booking.extension_data,
                    ...time.extension_data,
                },
            });
        };
        await setRange(first);
        if (!second) return;
        const part = this._blockout(
            space,
            second,
            timezone,
            booking.extension_data?.reason || '',
        );
        // The old blockout must shrink first, as the bay cannot have two
        // bookings at one time. If the second part fails, give back its days.
        const saved = await saveBooking(part).catch(async (e) => {
            await setRange(rangeOfBlockout(booking));
            throw e;
        });
        // A part that is not approved still holds the bay. Edit approves it.
        await this._approve(saved);
    }

    /**
     * Create a blockout, or update the blockout with `id`, then approve it,
     * so that the bay shows as taken
     */
    private async _save(blockout: Booking, id?: string) {
        const saved = id
            ? await updateBooking(id, blockout)
            : await saveBooking(blockout);
        await this._approve(saved);
    }

    /** Approve a saved blockout, so that the bay shows as taken */
    private async _approve(saved: Booking) {
        if (saved?.id && saved.status !== 'approved') {
            await approveBooking(saved.id);
        }
    }

    /** Blockout booking of the bay, in the name of the current user */
    private _blockout(
        space: Asset,
        range: BlockoutRange,
        timezone: string,
        reason = this.reason().trim(),
    ) {
        const user = currentUser();
        const level = this._org.levelWithID([space.zone_id]);
        const time = blockoutTimeFields(range, timezone);
        const name = bayLabel(space);
        return new Booking({
            ...time,
            type: 'parking',
            booking_type: 'parking',
            asset_id: space.id,
            asset_name: name,
            user_id: user.id,
            user_email: user.email,
            user_name: user.name,
            booked_by_id: user.id,
            booked_by_email: user.email,
            booked_by_name: user.name,
            zones: bookingZonesForLevel(this._org, level),
            title: BLOCKOUT_TITLE,
            description: BLOCKOUT_TITLE,
            checked_in: false,
            extension_data: {
                ...time.extension_data,
                request_type: PARKING_BLOCKOUT_TYPE,
                location: name,
                asset_name: name,
                reason,
                user_groups: [],
                parking_notified: [],
                secondary_resource: {},
                extra_space_restrictions: [],
                requires_manual_approval: false,
            },
        });
    }

    /** Period of the picked days in the timezone of the bay */
    private _rangeFor(space: Asset) {
        return blockoutRange(
            this.start_day(),
            this.end_day(),
            this._timezoneFor(space),
        );
    }

    /** Timezone of the building of the bay */
    private _timezoneFor(space?: Asset) {
        const level = space ? this._org.levelWithID([space.zone_id]) : null;
        const building = this._org.buildings.find(
            (bld) => bld.id === level?.parent_id,
        );
        return building?.timezone || LOCAL_TIMEZONE;
    }

    /** First or last day of the blockout that the user edits, else the default day */
    private _initialDay(side: 'start' | 'end') {
        if (this._editing) {
            const range = rangeOfBlockout(this._editing);
            const time = side === 'start' ? range.start : range.end;
            return startOfDay(
                toZonedTime(time * 1000, this._editing.timezone),
            ).valueOf();
        }
        const days = Math.max(0, Number(this._max_days()) || 0);
        const offset = days
            ? Math.min(days, DEFAULT_START_DAYS)
            : DEFAULT_START_DAYS;
        return addDays(startOfDay(Date.now()), offset).valueOf();
    }
}
