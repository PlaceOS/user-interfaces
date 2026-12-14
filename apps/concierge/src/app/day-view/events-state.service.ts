import {
    Injectable,
    Injector,
    Signal,
    computed,
    debounced,
    effect,
    inject,
    resource,
    signal,
} from '@angular/core';
import {
    AsyncHandler,
    BuildingLevel,
    CalendarEvent,
    DialogEvent,
    MINUTES,
    OrganisationService,
    SettingsService,
    Space,
    flatten,
    getModule,
    i18n,
    nextValueFrom,
    notifyError,
    notifySuccess,
    timePeriodsIntersect,
} from '@placeos/common';
import {
    CalendarEventList,
    EventDetailsModalComponent,
    SetupBreakdownModalComponent,
    declineEvent,
    queryEventListOrThrow,
    requestSpacesForZone,
} from '@placeos/events';
import {
    endOfDay,
    endOfMonth,
    endOfWeek,
    format,
    getUnixTime,
    startOfDay,
    startOfMonth,
    startOfWeek,
} from 'date-fns';

import { Dialog } from '@angular/cdk/dialog';
import { openConfirmModal } from '@placeos/components';
import {
    bookingStart,
    buildingDayEnd,
    buildingDayStart,
    checkMeetingDate,
} from '../ui/building-time';
import { EventBookModalComponent } from './event-book-modal.component';

export type BookingType =
    | 'internal'
    | 'client'
    | 'external'
    | 'setup'
    | 'training'
    | 'interview'
    | 'declined';

export interface BookingFilters {
    /** List of zone ids to get bookings for */
    zone_ids?: string[];
    space_emails?: string[];
    hide_type?: BookingType[];
}

export interface BookingUIOptions {
    /** Whether to show setup and breakdown times for events */
    show_overflow?: boolean;
}

type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;
interface SpacesParams {
    zones: string[];
    region_id?: string;
    building_id?: string;
}

interface ApiEventsParams {
    period: 'month' | 'week' | 'day';
    zones: string[];
    date: number;
    poll: number;
    spaces: Space[];
}

function periodFor(period, date, timezone = '', week_start: DayOfWeek = 0) {
    const start_result =
        period === 'month'
            ? startOfMonth(date)
            : period === 'week'
              ? startOfWeek(date, { weekStartsOn: week_start })
              : startOfDay(date);
    const end_result =
        period === 'month'
            ? endOfMonth(date)
            : period === 'week'
              ? endOfWeek(date, { weekStartsOn: week_start })
              : endOfDay(date);
    const start = buildingDayStart(start_result, timezone);
    const end = buildingDayEnd(end_result, timezone);
    return { start, end };
}

@Injectable({
    providedIn: 'root',
})
export class EventsStateService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);
    private _injector = inject(Injector);

    /** Trigger for poll events */
    private _poll = signal<number>(0);
    /** Period to list bookings for */
    private _period = signal<'month' | 'week' | 'day'>('day');
    /** Events optimistically removed from the bookings list */
    private _removed_events = signal<CalendarEvent[]>([]);
    /** Events optimistically added to the bookings list */
    private _added_events = signal<CalendarEvent[]>([]);
    /** Added events taken out by `remove()`, so `restore()` can put them back */
    private _removed_added: CalendarEvent[] = [];
    /** Filter details for bookings */
    private _filters = signal<BookingFilters>({});
    /** UI display options for bookings */
    private _options = signal<BookingUIOptions>({});
    /** Currently active date */
    private _date = signal<number>(new Date().valueOf());
    /** Currently displayed zones */
    private _zones = signal<string[]>([]);
    /** Bookings pushed from spaces with a room booking driver */
    private _driver_events = signal<Record<string, CalendarEvent[]>>({});
    /** Pending room booking approval requests */
    private _pending = signal<CalendarEvent[]>([]);
    /** Approval module that `pending` listens to, as `sys/mod_index` */
    private _pending_module = '';

    /** Signal for active date */
    public readonly date = this._date.asReadonly();
    /** Signal for active zones */
    public readonly zones = this._zones.asReadonly();
    /** Signal for UI display options */
    public readonly options = this._options.asReadonly();
    /** Period of time to show events for */
    public readonly period = this._period.asReadonly();
    /** Pending room booking approval requests */
    public readonly pending = this._pending.asReadonly();

    /**
     * List of levels with bookable room resources.
     * Uses one space query for the building, not one query for each level.
     */
    private readonly _levels = resource({
        params: () => ({
            building_id: this._org.active_building()?.id,
            levels: this._org.active_levels(),
        }),
        defaultValue: [] as BuildingLevel[],
        loader: async ({ params: { building_id, levels } }) => {
            if (!building_id || !levels.length) return [];
            const spaces = await nextValueFrom(
                requestSpacesForZone(building_id),
            ).catch(() => [] as Space[]);
            const level_ids = new Set(
                (spaces || [])
                    .filter((space) => space.bookable)
                    .flatMap((space) => space.zones || []),
            );
            return levels.filter((level) => level_ids.has(level.id));
        },
    });
    public readonly levels: Signal<BuildingLevel[]> = this._levels.value;

    private readonly _spaces_params = computed<SpacesParams | undefined>(() => {
        const building_id = this._org.active_building()?.id;
        if (!building_id) return undefined;
        return {
            zones: this._zones(),
            region_id: this._org.active_region()?.id,
            building_id,
        };
    });
    private readonly _spaces_params_debounced = debounced(
        this._spaces_params,
        300,
        {
            injector: this._injector,
            equal: (a, b) =>
                a?.region_id === b?.region_id &&
                a?.building_id === b?.building_id &&
                (a?.zones || []).join(',') === (b?.zones || []).join(','),
        },
    );

    /** List of bookable spaces for the active zones */
    private readonly _spaces = resource({
        params: () => this._spaces_params_debounced.value(),
        defaultValue: [] as Space[],
        loader: async ({ params }) => {
            if (!params?.building_id) return [];
            const zone_ids = this._active_zone_ids(params.zones);
            if (!zone_ids.length) return [];
            const lists = await Promise.all(
                zone_ids.map((id) =>
                    nextValueFrom(requestSpacesForZone(id)).catch(
                        () => [] as Space[],
                    ),
                ),
            );
            return flatten<Space>(lists)
                .filter((space) => space.bookable)
                .sort((a, b) =>
                    (a.display_name || a.name || '').localeCompare(
                        b.display_name || b.name || '',
                    ),
                );
        },
    });
    public readonly spaces: Signal<Space[]> = this._spaces.value;

    private readonly _api_events_params = computed<ApiEventsParams | undefined>(
        () => {
            const spaces = this.spaces();
            if (!spaces.length) return undefined;
            return {
                period: this._period(),
                zones: this._zones(),
                date: this._date(),
                poll: this._poll(),
                spaces,
            };
        },
    );
    private readonly _api_events_params_debounced = debounced(
        this._api_events_params,
        300,
        {
            injector: this._injector,
            equal: (a, b) =>
                a?.period === b?.period &&
                a?.date === b?.date &&
                a?.poll === b?.poll &&
                a?.spaces === b?.spaces &&
                (a?.zones || []).join(',') === (b?.zones || []).join(','),
        },
    );

    /** Keep the load status with its bookings so switching rooms clears both. */
    private readonly _api_events = resource({
        params: () => this._api_events_params_debounced.value(),
        defaultValue: null,
        loader: async ({ params, abortSignal }) => {
            if (!params) return null;
            const { period, date, spaces } = params;
            const zones = this._active_zone_ids(params.zones);
            if (!period || !zones.length) return null;
            const spaces_without_driver = spaces.filter(
                (space) => !space.room_booking_url,
            );
            if (!spaces_without_driver.length) return null;
            const { start, end } = periodFor(
                period,
                date,
                this.timezone,
                this._week_start,
            );
            let failed = false;
            const { events, failed_calendars } = await queryEventListOrThrow(
                {
                    strict: 'limit',
                    zone_ids: zones.join(','),
                    period_start: getUnixTime(start),
                    period_end: getUnixTime(end),
                },
                { signal: abortSignal },
            ).catch((): CalendarEventList => {
                failed = true;
                return { events: [], failed_calendars: [] };
            });
            return {
                failed,
                failed_calendars,
                events: events.filter((event) =>
                    event.resources?.some((resource) =>
                        spaces_without_driver.some(
                            (space) =>
                                space.id === resource.id ||
                                space.email === resource.email,
                        ),
                    ),
                ),
            };
        },
    });

    public readonly load_error = computed(
        () => !!this._api_events.value()?.failed,
    );

    /**
     * Shown rooms whose bookings did not load from the API.
     * Ignores other calendars in the zones, such as group event calendars.
     */
    public readonly failed_spaces: Signal<Space[]> = computed(() => {
        const failed = this._api_events.value()?.failed_calendars ?? [];
        if (!failed.length) return [];
        return this.spaces().filter(
            (space) =>
                !space.room_booking_url &&
                failed.includes(space.email?.toLowerCase()),
        );
    });

    /** Combined list of bookings from the API and booking drivers */
    public readonly event_list: Signal<CalendarEvent[]> = computed(() => {
        const api = this._api_events.value()?.events ?? [];
        const driver = flatten<CalendarEvent>(
            Object.values(this._driver_events()),
        );
        return [...api, ...driver];
    });

    /** Filtered list of bookings */
    public readonly filtered: Signal<CalendarEvent[]> = computed(() => {
        const removed = this._removed_events();
        const added = this._added_events();
        const filters = this._filters();
        const date = this._date();
        const period = this._period();
        const zones = this._zones();
        const options = this._options();
        let event_list = this.event_list().filter(
            (_) =>
                !removed.find(
                    (e) =>
                        (_.id && e.id && _.id === e.id) ||
                        (_.ical_uid && e.ical_uid && _.ical_uid === e.ical_uid),
                ),
        );
        event_list = event_list.concat(added);
        const { start, end } = periodFor(
            period,
            date,
            this.timezone,
            this._week_start,
        );
        return this.filterEvents(
            event_list,
            start,
            end,
            filters,
            zones,
            options,
        );
    });

    /** Whether booking data is being loaded */
    /** Whether the user asked for the last reload, e.g. with Retry */
    private readonly _manual_reload = signal(false);
    /** Loading new data. A background reload of a poll does not count. */
    public readonly loading: Signal<boolean> = computed(() => {
        const status = this._api_events.status();
        return (
            this._spaces.isLoading() ||
            status === 'loading' ||
            (status === 'reloading' && this._manual_reload())
        );
    });

    /** Active filters */
    public get filters() {
        return this._filters();
    }

    public get time_format() {
        return this._settings.time_format;
    }

    /** Timezone that booking times use, or '' for the browser timezone */
    public get timezone(): string {
        return this._settings.get('app.events.use_building_timezone')
            ? this._org.building?.timezone || ''
            : '';
    }

    private get _week_start() {
        return this._settings.get('app.week_start');
    }

    constructor() {
        super();
        // Manage bookings pushed from spaces with a booking driver. Rebind
        // whenever the list of driver-bound spaces changes.
        effect((on_cleanup) => {
            const driver_spaces = this.spaces().filter(
                (space) => space.room_booking_url,
            );
            const unsubscribes: Record<string, () => void> = {};
            for (const space of driver_spaces) {
                const mod = getModule(space.id, 'Bookings');
                const binding =
                    mod.variable<Partial<CalendarEvent>[]>('bookings');
                unsubscribes[space.id] = binding.subscribe((value) => {
                    const events = (value || []).map(
                        (bkn) => new CalendarEvent(bkn),
                    );
                    this._driver_events.update((map) => ({
                        ...map,
                        [space.id]: events,
                    }));
                });
            }
            on_cleanup(() => {
                for (const id in unsubscribes) unsubscribes[id]();
                this._driver_events.set({});
            });
        });
        // Clear optimistic add/remove changes when fresh event data arrives
        effect(() => {
            this._api_events.value();
            this._driver_events();
            queueMicrotask(() => {
                this._removed_events.set([]);
                this._added_events.set([]);
                this._removed_added = [];
            });
        });
        // Bind to the room booking approval requests of the active building
        effect(() => {
            this._org.active_building();
            // Building bindings name the module, so wait until they load
            const loaded = this._org.active_building_loaded?.() !== false;
            const mod = loaded
                ? this._org.module?.('approvals', 'RoomBookingApproval')
                : null;
            if (!mod) {
                this._pending_module = '';
                this.unsub('pending');
                this._pending.set([]);
                return;
            }
            // Buildings can share one module, and so one binding
            const key = `${mod.sys}/${mod.mod}_${mod.index}`;
            if (key === this._pending_module) return;
            this._pending_module = key;
            // Do not show the requests of the last building until a value
            this._pending.set([]);
            const binding =
                mod.variable<Record<string, Partial<CalendarEvent>[]>>(
                    'approval_required',
                );
            // Gives the value now when it is known, then each new value.
            // Named subscriptions replace the binding of the last building.
            this.subscription(
                'pending',
                binding.subscribe((value) =>
                    this._pending.set(
                        flatten<Partial<CalendarEvent>>(
                            Object.values(value || {}),
                        )?.map((i) => new CalendarEvent(i)) ?? [],
                    ),
                ),
            );
        });
    }

    public getDate() {
        return this._date();
    }

    public readonly setFilters = (details: BookingFilters) =>
        this._filters.set(details);
    public readonly setDate = (date: number) => this._date.set(date);
    public readonly setPeriod = (period: 'day' | 'week' | 'month') =>
        this._period.set(period);
    public readonly setZones = (zones: string[]) =>
        this._zones.set(this._clean_zone_ids(zones));

    public setUIOptions(options: BookingUIOptions) {
        this._options.update((old_options) => ({ ...old_options, ...options }));
    }

    public startPolling(
        period: 'day' | 'week' | 'month' = 'day',
        delay: number = 3 * MINUTES,
    ) {
        this._period.set(period);
        return this.poll(delay);
    }

    public poll(delay: number = 3 * MINUTES) {
        const poll_delay = Math.max(delay, 3 * MINUTES);
        this._poll.set(Date.now());
        // Reload keeps the loaded bookings on screen until the new ones
        // arrive. It refuses while a load runs, so start a new one then.
        this.interval(
            'polling',
            () => {
                this._manual_reload.set(false);
                if (!this._api_events.reload()) this._poll.set(Date.now());
            },
            poll_delay,
        );
        return () => this.stopPolling();
    }

    /** Load the bookings from the API again */
    public reload() {
        this._manual_reload.set(true);
        if (!this._api_events.reload()) this._poll.set(Date.now());
    }

    public stopPolling() {
        this._poll.set(0);
        this.clearInterval('polling');
    }

    public async newBooking(event?: CalendarEvent) {
        if (!event) {
            const timezone = this.timezone;
            const date = bookingStart(
                this.date(),
                'events',
                this._settings,
                timezone,
            );
            if (!checkMeetingDate(date, this._settings, timezone)) return;
            event = new CalendarEvent({ timezone, date });
        }
        const ref = this._dialog.open(EventBookModalComponent, {
            data: { event },
            closeOnNavigation: false,
            closePredicate: (_result, _config, component) =>
                !(component instanceof EventBookModalComponent) ||
                component.canClose(),
        });
        const details = await Promise.race([
            new Promise<DialogEvent>((resolve) => {
                const subscription = ref.componentInstance.event.subscribe(
                    (details) => {
                        if (details?.reason !== 'done') return;
                        subscription.unsubscribe();
                        resolve(details);
                    },
                );
            }),
            // The modal closes without a value
            nextValueFrom(ref.closed).then(() => undefined),
        ]);
        if (details?.reason !== 'done') return;
        this.replace(details.metadata);
    }

    /** Keep the room selected on the timeline for single and series actions. */
    public viewEvent(event: CalendarEvent, space_id?: string) {
        if (event.is_system_event) return;
        const ref = this._dialog.open(EventDetailsModalComponent, {
            data: {
                event,
                edit_fn: (e: CalendarEvent) => this.newBooking(e),
                allow_delete: !!this._settings.get('app.events.allow_deleting'),
                remove_fn: (e: CalendarEvent, series = false) =>
                    this.removeBooking(e, series, space_id),
            },
        });
        ref.componentInstance.hide_edit.set(
            !this._settings.get('app.events.allow_edit'),
        );
        this.subscription(
            'actions',
            ref.componentInstance.action.subscribe(async (action) => {
                if (!action.includes('breakdown')) return;
                const ref = this._dialog.open<CalendarEvent>(
                    SetupBreakdownModalComponent,
                    {
                        data: event,
                    },
                );
                const data = await nextValueFrom(ref.closed);
                if (data) this.replace(data);
            }),
        );
    }

    public async removeBooking(
        event: CalendarEvent,
        series = false,
        space_id?: string,
    ) {
        const time = `${format(event.date, 'dd MMM yyyy ' + this.time_format)}`;
        const space = space_id
            ? (this.spaces().find((room) => room.id === space_id) ??
              event.resources?.find((room) => room.id === space_id))
            : undefined;
        const resource_name =
            space?.display_name ||
            space?.name ||
            event.space?.display_name ||
            event.location;
        const details = await openConfirmModal(
            {
                title: i18n(
                    series
                        ? 'BOOKINGS.REMOVE_SERIES_TITLE'
                        : 'BOOKINGS.ACTION_DELETE',
                ),
                content: i18n(
                    series
                        ? 'APP.CONCIERGE.BOOKING_REMOVE_SERIES_MSG'
                        : 'APP.CONCIERGE.BOOKING_REMOVE_MSG',
                    { name: resource_name, time },
                ),

                icon: { class: 'material-symbols-rounded', content: 'delete' },
            },
            this._dialog,
        );
        if (details.reason !== 'done') return false;
        details.loading(i18n('BOOKINGS.REMOVE_LOADING'));
        this.remove(event);
        await declineEvent(
            series ? event.recurring_event_id || event.id : event.id,
            {
                calendar: event.calendar || event.mailbox || event.host,
                system_id: space_id || event.system?.id,
            },
        ).catch((e) => {
            this.restore(event);
            notifyError(i18n('BOOKINGS.REMOVE_ERROR', { error: e }));
            details.close();
            throw e;
        });
        if (series) this.reload();
        notifySuccess(i18n('BOOKINGS.REMOVE_SUCCESS'));
        this._dialog.closeAll();
        return true;
    }

    /**
     * Update booking in the bookings list
     * @param booking
     */
    public replace(booking: CalendarEvent) {
        this._removed_events.update((list) => [...list, booking]);
        this._added_events.update((list) => [
            ...list.filter(
                (_) =>
                    !(
                        (_.id && booking.id && _.id === booking.id) ||
                        (_.ical_uid &&
                            booking.ical_uid &&
                            _.ical_uid === booking.ical_uid)
                    ),
            ),
            booking,
        ]);
    }

    /**
     * Remove booking in the bookings list
     * @param booking
     */
    public remove(booking: CalendarEvent) {
        this._removed_events.update((list) => [...list, booking]);
        // A created or edited booking is in the added list, which the
        // removed list does not hide
        const added = this._added_events();
        const taken = added.filter((_) => sameEvent(_, booking));
        if (!taken.length) return;
        this._removed_added.push(...taken);
        this._added_events.set(added.filter((_) => !sameEvent(_, booking)));
    }

    /**
     * Restore a booking that was optimistically removed
     * @param booking
     */
    public restore(booking: CalendarEvent) {
        // Take out only the entry `remove()` added. An entry from `replace()`
        // still hides the old copy of an edited booking.
        this._removed_events.update((list) => {
            for (let i = list.length - 1; i >= 0; i--) {
                if (!sameEvent(list[i], booking)) continue;
                return [...list.slice(0, i), ...list.slice(i + 1)];
            }
            return list;
        });
        const back = this._removed_added.filter((_) => sameEvent(_, booking));
        if (!back.length) return;
        this._removed_added = this._removed_added.filter(
            (_) => !sameEvent(_, booking),
        );
        this._added_events.update((list) => [...list, ...back]);
    }

    private filterEvents(
        events: CalendarEvent[],
        start: Date,
        end: Date,
        filters: BookingFilters,
        _zones: string[] = [],
        options: BookingUIOptions = {},
    ) {
        return events.filter((bkn) => {
            const intersects = timePeriodsIntersect(
                start.valueOf(),
                end.valueOf(),
                bkn.date,
                bkn.date + bkn.duration * 60 * 1000,
            );
            const has_space =
                !filters.space_emails?.length ||
                !!bkn.resources.find((space) =>
                    filters.space_emails.includes(space.email),
                );
            const in_zones =
                !filters.zone_ids?.length ||
                !!bkn.resources.find((space) =>
                    space.zones.find((zone) => filters.zone_ids.includes(zone)),
                );
            const type = bkn.guests?.length
                ? 'external'
                : bkn.status === 'declined'
                  ? 'cancelled'
                  : 'internal';
            const show =
                !filters.hide_type?.length ||
                !(filters.hide_type as any).find(
                    (item) => item.id === type || item === type,
                );
            const show_setup_breakdown =
                options.show_overflow || !bkn.is_system_event;
            return (
                intersects &&
                has_space &&
                in_zones &&
                show &&
                show_setup_breakdown
            );
        });
    }

    private _clean_zone_ids(zones: string[] = []) {
        return (zones || []).filter((zone_id) => !!zone_id);
    }

    private _active_zone_ids(zones: string[] = []) {
        const zone_ids = this._clean_zone_ids(zones);
        if (zone_ids.length && zone_ids[0] !== this._org.region?.id) {
            return zone_ids;
        }
        const default_zones = this._settings.get('app.use_region')
            ? this._org.buildingsForRegion(this._org.region).map((_) => _.id)
            : [this._org.building?.id];
        return this._clean_zone_ids(default_zones);
    }
}

/** Whether two events are the same booking, by ID or iCal UID */
function sameEvent(a: CalendarEvent, b: CalendarEvent) {
    return (
        (!!a.id && !!b.id && a.id === b.id) ||
        (!!a.ical_uid && !!b.ical_uid && a.ical_uid === b.ical_uid)
    );
}
