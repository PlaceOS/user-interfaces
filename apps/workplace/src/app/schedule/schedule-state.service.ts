import { Dialog } from '@angular/cdk/dialog';
import {
    computed,
    debounced,
    effect,
    inject,
    Injectable,
    Injector,
    signal,
    untracked,
    WritableSignal,
} from '@angular/core';
import { Router } from '@angular/router';
import {
    BookingFormService,
    isParkingBlockout,
    loadLockerResources,
    ParkingService,
    queryAllBookings,
    queryBookings,
    removeBooking,
    setBookingCheckedIn,
} from '@placeos/bookings';
import {
    AsyncHandler,
    Booking,
    BookingType,
    CalendarEvent,
    currentUser,
    flatten,
    getModule,
    i18n,
    jsonEqual,
    MINUTES,
    notifyError,
    notifySuccess,
    OrganisationService,
    responseErrorMessage,
    SettingsService,
    unique,
} from '@placeos/common';
import { openConfirmModal } from '@placeos/components';
import {
    EventFormService,
    newCalendarEventFromBooking,
    queryEvents,
    queryEventsOrThrow,
    removeEvent,
    requestSpacesForZone,
    SpacesService,
} from '@placeos/events';
import {
    addMinutes,
    addWeeks,
    differenceInMilliseconds,
    differenceInMinutes,
    endOfDay,
    endOfWeek,
    format,
    getUnixTime,
    isAfter,
    isBefore,
    isSameDay,
    setHours,
    startOfDay,
    startOfMinute,
    startOfWeek,
} from 'date-fns';

export type EventSource = 'api' | 'driver' | 'ws';

/** Work locations where the user has said that they are not in the office */
const AWAY_LOCATIONS = ['wfh', 'aol', 'sick'];

export interface ScheduleOptions {
    period: 'day' | 'week' | 'month' | 'range';
}

export interface ScheduleFilters {
    shown_types: string[];
    show_bookings_for_others: boolean;
}

export function isBookingForOtherUser(
    item: Booking | CalendarEvent,
    current_email = currentUser()?.email,
) {
    if (!(item instanceof Booking)) return false;
    const current_user_email = current_email?.toLowerCase();
    const booked_by_email = item.booked_by_email?.toLowerCase();
    const user_email = item.user_email?.toLowerCase();
    return (
        !!current_user_email &&
        booked_by_email === current_user_email &&
        !!user_email &&
        user_email !== current_user_email
    );
}

/**
 * Booking types that the schedule filters list, in display order. `feat`
 * lists the app features that enable the type. Pass it to
 * `ScheduleStateService.hasFeature`.
 */
export const SCHEDULE_FILTER_TYPES = [
    { type: 'desk', feat: ['desks'], icon: 'desk', name: 'RESOURCE.DESKS' },
    {
        type: 'event',
        feat: ['spaces'],
        icon: 'meeting_room',
        name: 'RESOURCE.MEETINGS',
    },
    {
        type: 'parking',
        feat: ['parking', 'parking-requests'],
        icon: 'drive_eta',
        name: 'RESOURCE.PARKING',
    },
    {
        type: 'visitor',
        feat: ['visitor-invite'],
        icon: 'people',
        name: 'RESOURCE.VISITORS',
    },
    {
        type: 'locker',
        feat: ['lockers'],
        icon: 'lock',
        name: 'RESOURCE.LOCKERS',
    },
    {
        type: 'group-event',
        feat: ['group-events'],
        icon: 'event_available',
        name: 'RESOURCE.EVENTS',
    },
];

/**
 * Number of items in `bookings` for each filter type. Events count as
 * `group-event` when shared, else `event`. The `bookings-for-others` key
 * counts bookings that the user made for another person.
 */
export function bookingTypeCounts(bookings: (Booking | CalendarEvent)[]) {
    const mapping: Record<string, number> = {};
    for (const bkn of bookings || []) {
        if (bkn instanceof CalendarEvent) {
            const type = bkn.extension_data?.shared_event
                ? 'group-event'
                : 'event';
            mapping[type] = (mapping[type] || 0) + 1;
        } else {
            const type = bkn.booking_type;
            mapping[type] = (mapping[type] || 0) + 1;
            if (isBookingForOtherUser(bkn)) {
                mapping['bookings-for-others'] =
                    (mapping['bookings-for-others'] || 0) + 1;
            }
        }
    }
    return mapping;
}

/** Locale keys of the status labels in the day and week views */
export const SCHEDULE_STATUS_LABELS = {
    approved: 'COMMON.APPROVED',
    tentative: 'COMMON.STATUS_PENDING',
    declined: 'COMMON.DECLINED',
    waitlisted: 'APP.WORKPLACE.SCHEDULE_STATUS_WAITLISTED',
} as const;

export type ScheduleStatus = keyof typeof SCHEDULE_STATUS_LABELS;

export function bookedForLabel(item: Booking | CalendarEvent) {
    if (!(item instanceof Booking)) return '';
    return (
        `${item.user_name || ''}`.trim() || `${item.user_email || ''}`.trim()
    );
}

/**
 * End time of the item, from its start and duration.
 * `date_end` is not used: for an all-day item of two or more days, the
 * Booking and CalendarEvent classes set it to the end of the first day.
 */
export function itemEnd(item: Booking | CalendarEvent) {
    return item.date + item.duration * 60 * 1000;
}

/** Whether the item is in progress at some time on the day of `date` */
export function overlapsDay(item: Booking | CalendarEvent, date: number) {
    // An item with no length still counts on its start day
    const item_end = Math.max(itemEnd(item), item.date + 1);
    return (
        item.date <= endOfDay(date).valueOf() &&
        item_end > startOfDay(date).valueOf()
    );
}

/** Key for the locally deleted list. Only bookings have recurrence instances */
function deletedKey(item: Booking | CalendarEvent) {
    const instance = item instanceof Booking ? item.instance : undefined;
    return instance ? `${item.id}|${instance}` : item.id;
}

function deduplicateEventsByIcalUid(
    events_by_source: CalendarEvent[][],
): CalendarEvent[] {
    const seen_ical_uids = new Set<string>();
    const result: CalendarEvent[] = [];

    for (const events of events_by_source) {
        for (const event of events) {
            const uid = event.ical_uid;
            if (!uid || !seen_ical_uids.has(uid)) {
                if (uid) seen_ical_uids.add(uid);
                result.push(event);
            }
        }
    }

    return result;
}

/** Inputs of the schedule requests. `poll` is the time of the last poll */
interface ScheduleQueryParams {
    date: number;
    end_date: number | null;
    period: ScheduleOptions['period'];
    poll: number;
}

/**
 * Start and end of a schedule request period, in seconds. `poll` is the time
 * of the last poll, so that a poll makes a new query.
 */
interface PeriodQuery {
    period_start: number;
    period_end: number;
    poll: number;
}

/** A locker of the user, from `lockers_allocated_to_me` of `LockerLocations` */
interface LockerAllocation {
    locker_id: string;
    locker_name: string;
    level?: string;
    building?: string;
}

@Injectable({
    providedIn: 'root',
})
export class ScheduleStateService extends AsyncHandler {
    private _settings = inject(SettingsService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _event_form = inject(EventFormService);
    private _booking_form = inject(BookingFormService);
    private _router = inject(Router);
    private _spaces = inject(SpacesService);
    private _injector = inject(Injector);

    private _poll = signal(0);
    private _event_sources = signal<EventSource[]>(['api']);
    /** Number of booking requests in progress */
    private _pending = signal(0);
    /** Event sources whose last request failed */
    private _failed_sources = signal<EventSource[]>([]);
    private _options = signal<ScheduleOptions>({ period: 'day' });
    private _filters = signal<ScheduleFilters>({
        shown_types: [
            'event',
            'desk',
            'parking',
            'visitor',
            'locker',
            'group-event',
        ],
        show_bookings_for_others: true,
    });
    private _date = signal(Date.now());
    private _end_date = signal<number | null>(null);
    /** Keys of removed items, a signal so the list hides them at once */
    private _deleted = signal<string[]>([]);
    /** Building that the type filter defaults were last set for */
    private _type_defaults_building = '';
    private _ignore_cancel: string[] = [];
    private _network_requested = false;
    private _network_started = false;
    /** Whether a booking request has settled, so the schedule has data */
    private _has_loaded = false;

    private _space_bookings = signal<CalendarEvent[]>([]);
    private _user_bookings = signal<CalendarEvent[]>([]);
    private _api_events = signal<CalendarEvent[]>([]);
    private _visitors = signal<Booking[]>([]);
    private _desks = signal<Booking[]>([]);
    private _parking_bookings = signal<Booking[]>([]);
    private _locker_bookings = signal<Booking[]>([]);
    private _lockers = signal<Booking[]>([]);

    private readonly _requests_ready = computed(() => {
        const region = this._org.active_region();
        const building = this._org.active_building();
        const overrides = this._settings.overrides();
        const required_overrides = (this._org.settings?.length || 0) + 2;
        return (
            this._org.initialised() &&
            (!this._org.regions.length || !!region?.id) &&
            !!building?.id &&
            overrides.length >= required_overrides
        );
    });

    public readonly options = this._options.asReadonly();
    public readonly filters = this._filters.asReadonly();
    /** Currently selected date (start date for range) */
    public readonly date = this._date.asReadonly();
    /**
     * End date for range selection (list view only).
     * Null when it is not set or when it is before the selected date. This
     * service is shared, so a range end can stay set after the date changes.
     */
    public readonly end_date = computed(() => {
        const end = this._end_date();
        if (end === null) return null;
        return end >= startOfDay(this._date()).valueOf() ? end : null;
    });
    public readonly loading = computed(() => this._pending() > 0);
    /** Whether a request for events failed, so the list can be incomplete */
    public readonly failed = computed(() => this._failed_sources().length > 0);
    public readonly event_sources = this._event_sources.asReadonly();

    /**
     * Inputs of the schedule requests. `poll` is the time of the last poll,
     * so that a poll loads the data again. Undefined until requests can start.
     */
    private readonly _query_params = computed<ScheduleQueryParams | undefined>(
        () => {
            const poll = this._poll();
            if (!this._requests_ready()) return undefined;
            return {
                date: this._date(),
                end_date: this.end_date(),
                period: this._options().period,
                poll,
            };
        },
        { equal: jsonEqual },
    );
    private readonly _query_params_debounced = debounced(
        this._query_params,
        300,
    );
    /**
     * Period of the schedule requests, with the poll time. A change to an
     * unrelated setting or signal does not make a new value, so the
     * requests load again only when the period changes or a poll occurs.
     */
    private readonly _period_query = computed<PeriodQuery | undefined>(
        () => {
            const params = this._query_params_debounced.value();
            if (!params) return undefined;
            const { period, date, end_date, poll } = params;
            return { ...this._periodQuery(period, date, end_date), poll };
        },
        { equal: jsonEqual },
    );

    public readonly week_date = computed(() =>
        startOfWeek(this._date(), {
            weekStartsOn: this.offset_weekday,
        }).valueOf(),
    );

    public readonly week_options = computed(() => {
        if (!this._org.active_building()) return [];
        const options = [];
        const date = startOfDay(Date.now());
        for (let i = -4; i < 48; i++) {
            const day = addWeeks(date, i);
            const week_s_date = startOfWeek(day, {
                weekStartsOn: this.offset_weekday,
            });
            const week_e_date = endOfWeek(day, {
                weekStartsOn: this.offset_weekday,
            });
            const this_week =
                isAfter(Date.now(), week_s_date) &&
                isBefore(Date.now(), week_e_date);
            options.push({
                id: week_s_date.valueOf(),
                name: `${format(week_s_date, 'dd MMM')} - ${format(
                    week_e_date,
                    'dd MMM',
                )}`,
                this_week,
            });
        }
        return options;
    });

    public readonly driver_events = computed(() => {
        if (!this.hasFeature('spaces')) return [];
        this._requestNetwork();
        return this._filterUserEvents(this._user_bookings());
    });
    public readonly ws_events = computed(() => {
        if (!this.hasFeature('spaces')) return [];
        this._requestNetwork();
        return this._filterUserEvents(this._space_bookings());
    });
    public readonly api_events = computed(() => {
        if (!this._canLoadEvents()) return [];
        this._requestNetwork();
        return this._api_events();
    });

    public readonly raw_events = computed(() => {
        const sources = this._event_sources();
        if (!sources?.length) return [];
        const events_by_source = sources.map((source) => {
            switch (source) {
                case 'driver':
                    return this.driver_events();
                case 'ws':
                    return this.ws_events();
                case 'api':
                default:
                    return this.api_events();
            }
        });
        return deduplicateEventsByIcalUid(events_by_source);
    });
    public readonly events = computed(() =>
        this.raw_events().filter((_) => !_.extension_data?.shared_event),
    );
    public readonly visitors = computed(() => {
        if (!this._canLoadBookingType('visitor')) return [];
        this._requestNetwork();
        return this._visitors();
    });
    public readonly desks = computed(() => {
        if (!this._canLoadBookingType('desk')) return [];
        this._requestNetwork();
        return this._desks();
    });
    public readonly parking = computed(() => {
        if (!this._canLoadBookingType('parking')) return [];
        this._requestNetwork();
        return this._parking_bookings();
    });
    public readonly group_events = computed(() =>
        this.hasFeature('group-events')
            ? this.raw_events().filter((_) => _.extension_data?.shared_event)
            : [],
    );
    public readonly locker_bookings = computed(() => {
        if (!this._canLoadBookingType('locker')) return [];
        this._requestNetwork();
        return this._locker_bookings();
    });
    public readonly lockers = computed(() => {
        if (!this._canLoadBookingType('locker')) return [];
        this._requestNetwork();
        return this._lockers();
    });

    public readonly bookings = computed(() => {
        const events = this.events();
        const visitors = this.visitors();
        const desks = this.desks();
        const parking = this.parking();
        const lockers = this.lockers();
        const locker_bookings = this.locker_bookings();
        const group_events = this.group_events();
        const filtered_events = events.filter(
            (ev) =>
                !desks.find((bkn) => `${ev.meeting_id}` === `${bkn.id}`) &&
                ev.linked_bookings[0]?.booking_type !== 'group-event',
        );
        return [
            ...filtered_events,
            ...visitors,
            ...desks,
            ...parking,
            ...lockers,
            ...locker_bookings,
            ...group_events,
        ].sort((a, b) => a.date - b.date);
    });

    public readonly filtered_bookings = computed(() =>
        this.bookings().filter((_) => {
            const filters = this._filters();
            if (this._deleted().includes(deletedKey(_))) return false;
            if (
                this.isBookingForOtherUser(_) &&
                !filters?.show_bookings_for_others
            ) {
                return false;
            }
            if (
                _.extension_data?.shared_event &&
                !filters?.shown_types?.includes('group-event')
            ) {
                return false;
            }
            if (
                _ instanceof CalendarEvent &&
                !_.extension_data?.shared_event &&
                !filters?.shown_types?.includes('event')
            ) {
                return false;
            }
            if (_ instanceof CalendarEvent) return true;
            return filters?.shown_types?.includes(_.booking_type);
        }),
    );

    public get offset_weekday(): 0 | 1 | 2 | 3 | 4 | 5 | 6 {
        return this._settings.get('app.week_start') || 0;
    }

    public get dateValue() {
        return this._date();
    }

    constructor() {
        super();
        this._deleted.set(
            JSON.parse(
                sessionStorage.getItem('PLACEOS.events.deleted') || '[]',
            ),
        );
        effect(() => {
            this._org.active_building();
            this._setConfiguredEventSources();
        });
        // Reload when the chat completes a task. The first run only reads
        // the signal: a poll then would send the first requests again.
        let chat_listening = false;
        effect(() => {
            this._settings.listen('CHAT:task_complete')();
            if (chat_listening) untracked(() => this.triggerPoll());
            chat_listening = true;
        });
    }

    private _requestNetwork() {
        if (this._network_requested || this._network_started) return;
        this._network_requested = true;
        queueMicrotask(() => this._startNetwork());
    }

    private _startNetwork() {
        if (this._network_started) return;
        this._network_started = true;
        this._loadSpaceBookings();
        this._loadUserBookings();
        this._loadApiEvents();
        this._loadBookingType('visitor', this._visitors, (list) =>
            list.filter((_) => !_.linked_event),
        );
        this._loadBookingType('desk', this._desks);
        this._loadBookingType('parking', this._parking_bookings, (list) =>
            this._resolveParkingNames(list),
        );
        this._loadBookingType('locker', this._locker_bookings);
        this._loadLockers();
        this.interval('wfh_checks', () => this._checkCancel(), 60 * 1000);
        this._checkCancel();
    }

    /** True when `app.features` has the feature, or any feature in a list */
    public hasFeature(feature: string | string[]) {
        const features = this._settings.get<string[]>('app.features') || [];
        return Array.isArray(feature)
            ? feature.some((f) => features.includes(f))
            : features.includes(feature);
    }

    /** Whether the selected event sources include `source` */
    private _usesSource(source: EventSource) {
        return this._event_sources().includes(source);
    }

    private _canLoadEvents() {
        return this.hasFeature('spaces') || this.hasFeature('group-events');
    }

    private _canLoadBookingType(type: BookingType) {
        switch (type) {
            case 'desk':
                return this.hasFeature('desks');
            case 'parking':
                return (
                    this.hasFeature('parking') ||
                    this.hasFeature('parking-requests')
                );
            case 'visitor':
                return this.hasFeature('visitor-invite');
            case 'locker':
                return this.hasFeature('lockers');
            default:
                return true;
        }
    }

    public setOptions(options: ScheduleOptions) {
        this._options.set(options);
    }

    public getOptions() {
        return this._options();
    }

    public setEventSources(sources: EventSource[]) {
        if (sources?.length) this._event_sources.set(sources);
    }

    public getEventSources(): EventSource[] {
        return this._event_sources();
    }

    /** Reload bookings. Aborts requests in progress so a change made just now is not masked by a stale response. */
    public triggerPoll() {
        this._poll.set(Date.now());
    }

    /**
     * Reload bookings, for example when a page opens. Does nothing before
     * the first load settles or while bookings load, as those requests are
     * already up to date. Use `triggerPoll` after a change to bookings.
     */
    public refresh() {
        if (!this._has_loaded || untracked(this.loading)) return;
        this.triggerPoll();
    }

    public startPolling(delay = 3 * MINUTES) {
        this._startNetwork();
        this.interval('poll', () => this._poll.set(Date.now()), delay);
        return () => this.stopPolling();
    }

    public stopPolling() {
        this.clearInterval('poll');
    }

    public setDate(date: number) {
        this._date.set(date);
    }

    public setEndDate(date: number | null) {
        this._end_date.set(date);
    }

    public setDateRange(start: number, end: number | null) {
        this._date.set(start);
        this._end_date.set(end);
    }

    public removeItem(item: Booking | CalendarEvent) {
        this._startNetwork();
        this.setAsDeleted(deletedKey(item));
        this._poll.set(Date.now());
    }

    public setAsDeleted(id: string) {
        this._deleted.update((list) => [...list, id]);
        sessionStorage.setItem(
            'PLACEOS.events.deleted',
            JSON.stringify(this._deleted()),
        );
    }

    public setType(name: string, state: boolean) {
        const filters = this._filters();
        const { shown_types } = filters;
        if (shown_types.includes(name) === state) return;
        const new_types = state
            ? unique([...shown_types, name])
            : shown_types.filter((_) => _ !== name);
        this._filters.set({ ...filters, shown_types: new_types });
    }

    /**
     * Show or hide each booking type from the building features. Only the
     * first call for a building changes the filters, so the choices of the
     * user are kept.
     */
    public setTypeDefaults(
        building_id: string,
        types: Record<string, boolean>,
    ) {
        if (this._type_defaults_building === building_id) return;
        this._type_defaults_building = building_id;
        for (const [name, state] of Object.entries(types)) {
            this.setType(name, state);
        }
    }

    public setBookingsForOthers(state: boolean) {
        const filters = this._filters();
        if (filters.show_bookings_for_others === state) return;
        this._filters.set({ ...filters, show_bookings_for_others: state });
    }

    public isBookingForOtherUser(item: Booking | CalendarEvent) {
        return isBookingForOtherUser(item);
    }

    public toggleBookingsForOthers() {
        this.setBookingsForOthers(!this._filters().show_bookings_for_others);
    }

    public async toggleType(name: string, clear = false) {
        const filters = this._filters();
        const { shown_types } = filters;
        if (shown_types && (shown_types.includes(name) || clear)) {
            this._filters.set({
                ...filters,
                shown_types: shown_types.filter((_) => _ !== name),
            });
        } else {
            this._filters.set({
                ...filters,
                shown_types: [...shown_types, name],
            });
        }
    }

    private _loadSpaceBookings() {
        /** Building to bind room bookings for. Undefined when not used */
        const zone_id = computed(() => {
            const bld = this._org.active_building();
            return this._usesSource('ws') &&
                this.hasFeature('spaces') &&
                this._requests_ready() &&
                bld?.id
                ? bld.id
                : undefined;
        });
        effect(
            (onCleanup) => {
                const bld_id = zone_id();
                if (!bld_id) {
                    this._space_bookings.set([]);
                    return;
                }
                let active = true;
                const cleanups: (() => void)[] = [];
                onCleanup(() => {
                    active = false;
                    for (const cleanup of cleanups) cleanup();
                });
                untracked(async () => {
                    // Shared and cached list request, so it is not aborted
                    const spaces = await this._track(
                        requestSpacesForZone(bld_id).toPromise(),
                    ).catch(() => []);
                    // The source or building can change while the list loads
                    if (!active) return;
                    const events_by_space: CalendarEvent[][] = [];
                    for (const [idx, space] of (spaces || []).entries()) {
                        const binding = getModule(
                            space.id,
                            'Bookings',
                        ).variable<Partial<CalendarEvent>[]>('bookings');
                        cleanups.push(
                            binding.subscribe((event_list) => {
                                events_by_space[idx] = (event_list || []).map(
                                    (i) =>
                                        // Without `resources`, the event takes
                                        // the attendees that are resources or
                                        // have the email of the space
                                        new CalendarEvent({
                                            ...i,
                                            resources: undefined,
                                            system: space,
                                        }),
                                );
                                if (active) {
                                    this._space_bookings.set(
                                        flatten<CalendarEvent>(events_by_space),
                                    );
                                }
                            }),
                        );
                    }
                });
            },
            { injector: this._injector },
        );
    }

    private _loadUserBookings() {
        /** Inputs of the driver request. Undefined when not used */
        const params = computed<(PeriodQuery & { bld_id: string }) | undefined>(
            () => {
                const bld = this._org.active_building();
                const period = this._period_query();
                if (
                    !this._usesSource('driver') ||
                    !this.hasFeature('spaces') ||
                    !period ||
                    !bld?.id
                ) {
                    return undefined;
                }
                return { bld_id: bld.id, ...period };
            },
            { equal: jsonEqual },
        );
        effect(
            (onCleanup) => {
                if (!params()) {
                    this._user_bookings.set([]);
                    this._setFailed('driver', false);
                    return;
                }
                // A driver request cannot be aborted, so drop a stale result
                let active = true;
                onCleanup(() => (active = false));
                untracked(async () => {
                    const mod = this._org.module(
                        'location_services',
                        'LocationServices',
                    );
                    let failed = false;
                    const list = mod
                        ? await this._track(
                              mod.execute<Partial<CalendarEvent>[]>(
                                  'my_bookings',
                              ),
                          ).catch(() => {
                              failed = true;
                              return [];
                          })
                        : [];
                    if (!active) return;
                    this._user_bookings.set(
                        (list || []).map((_) => new CalendarEvent(_)),
                    );
                    this._setFailed('driver', failed);
                });
            },
            { injector: this._injector },
        );
    }

    private _loadApiEvents() {
        /** Query of the events request. Undefined when not used */
        const params = computed<
            (PeriodQuery & { use_bookings: boolean }) | undefined
        >(
            () => {
                const period = this._period_query();
                if (
                    !this._usesSource('api') ||
                    !this._canLoadEvents() ||
                    !period
                ) {
                    return undefined;
                }
                return {
                    ...period,
                    use_bookings: !!this._settings.get(
                        'app.events.use_bookings',
                    ),
                };
            },
            { equal: jsonEqual },
        );
        effect(
            (onCleanup) => {
                const query = params();
                if (!query) {
                    this._api_events.set([]);
                    this._setFailed('api', false);
                    return;
                }
                const controller = new AbortController();
                onCleanup(() => controller.abort());
                untracked(async () => {
                    let failed = false;
                    const list = await this._track(
                        this._eventQuery(
                            query,
                            query.use_bookings,
                            controller.signal,
                        ),
                    ).catch(() => {
                        failed = true;
                        return [];
                    });
                    if (controller.signal.aborted) return;
                    this._api_events.set(list);
                    this._setFailed('api', failed);
                });
            },
            { injector: this._injector },
        );
    }

    private _loadBookingType(
        type: BookingType,
        target: WritableSignal<Booking[]>,
        map_list: (list: Booking[]) => Booking[] = (list) => list,
    ) {
        /** Period of the request. Undefined when the type is not used */
        const params = computed<PeriodQuery | undefined>(
            () => {
                const period = this._period_query();
                return this._canLoadBookingType(type) ? period : undefined;
            },
            { equal: jsonEqual },
        );
        effect(
            (onCleanup) => {
                const period = params();
                if (!period) {
                    target.set([]);
                    return;
                }
                const controller = new AbortController();
                onCleanup(() => controller.abort());
                untracked(async () => {
                    const list = await this._track(
                        this._bookingQuery(type, period, controller.signal),
                    );
                    if (controller.signal.aborted) return;
                    target.set(map_list(list));
                });
            },
            { injector: this._injector },
        );
    }

    /**
     * Replace the asset name of parking bookings with the human readable
     * parking space name/identifier. Without this the booking falls back to
     * showing the raw `asset_id` of the space.
     */
    private _resolveParkingNames(list: Booking[]): Booking[] {
        const spaces = this._injector.get(ParkingService).spaces();
        return list.map((booking) => {
            // Already has a proper name, nothing to resolve
            if (booking.asset_name && booking.asset_name !== booking.asset_id) {
                return booking;
            }
            const space = spaces.find((_) => _.id === booking.asset_id);
            const name = space?.name || space?.identifier;
            if (!name) return booking;
            return new Booking({ ...booking.toJSON(), asset_name: name });
        });
    }

    private _loadLockers() {
        /** Zone to list lockers for. Undefined when not used */
        const scope = computed(() => {
            if (
                !this._canLoadBookingType('locker') ||
                !this._requests_ready()
            ) {
                return undefined;
            }
            return this._settings.get('app.use_region')
                ? this._org.active_region()?.id || this._org.region?.id
                : this._org.active_building()?.id;
        });
        effect(
            (onCleanup) => {
                const scope_id = scope();
                if (!scope_id) {
                    this._lockers.set([]);
                    return;
                }
                // `loadLockerResources` has no abort option, so drop a stale result
                let active = true;
                onCleanup(() => (active = false));
                untracked(() => this._loadLockerList(scope_id, () => active));
            },
            { injector: this._injector },
        );
    }

    /** Load the lockers of the user in `scope_id`. Sets the list while `isActive` returns true */
    private async _loadLockerList(scope_id: string, isActive: () => boolean) {
        const lockers = await loadLockerResources(this._org, scope_id);
        const mod = this._org.module('lockers', 'LockerLocations');
        const my_lockers = mod
            ? await mod
                  .execute<LockerAllocation[]>('lockers_allocated_to_me')
                  .catch((): LockerAllocation[] => [])
            : [];
        if (!isActive()) return;
        this._lockers.set(
            my_lockers
                .map((i) => {
                    const locker = lockers.find(
                        (lkr) => lkr.id === i.locker_id,
                    );
                    if (!locker && (!i.level || !i.building)) {
                        return null;
                    }
                    return new Booking({
                        date: startOfDay(Date.now()).valueOf(),
                        duration: 24 * 60 - 1,
                        title: 'Locker Booking',
                        description: i.locker_name,
                        booking_type: 'locker',
                        all_day: true,
                        asset_id: locker.map_id,
                        asset_name: i.locker_name,
                        zones: [...(locker.bank?.zones || [])],
                        extension_data: {},
                    });
                })
                .filter((item) => item),
        );
    }

    /** Count `request` as in progress until it settles */
    private async _track<T>(request: Promise<T>): Promise<T> {
        this._pending.update((count) => count + 1);
        try {
            return await request;
        } finally {
            this._pending.update((count) => Math.max(0, count - 1));
            this._has_loaded = true;
        }
    }

    /** `update` does not track the signal, so effects can call this */
    private _setFailed(source: EventSource, failed: boolean) {
        this._failed_sources.update((list) =>
            list.includes(source) === failed
                ? list
                : failed
                  ? [...list, source]
                  : list.filter((_) => _ !== source),
        );
    }

    private _filterUserEvents(list: CalendarEvent[]) {
        const user = currentUser();
        const date = this._date();
        return list.filter(
            (_) =>
                isSameDay(_.date, date) &&
                (_.host.toLowerCase() === user.email.toLowerCase() ||
                    _.attendees.find(
                        (a) =>
                            a.email.toLowerCase() === user.email.toLowerCase(),
                    )) &&
                !_.linked_bookings?.find(
                    (b) => b.booking_type === 'group-event',
                ),
        );
    }

    private _setConfiguredEventSources() {
        const sources_setting = this._settings.get(
            'app.schedule.event_sources',
        ) as EventSource[] | undefined;
        if (sources_setting?.length) {
            this._event_sources.set(sources_setting);
        } else {
            const legacy_source: EventSource = this._settings.get(
                'app.schedule.use_driver',
            )
                ? 'driver'
                : this._settings.get('app.schedule.use_websocket')
                  ? 'ws'
                  : 'api';
            this._event_sources.set([legacy_source]);
        }
    }

    private _periodQuery(
        period: 'day' | 'week' | 'month' | 'range',
        date: number,
        end_date?: number | null,
    ) {
        return {
            period_start: getUnixTime(
                period === 'range' || period === 'day'
                    ? startOfDay(date)
                    : startOfWeek(date, {
                          weekStartsOn: this.offset_weekday,
                      }),
            ),
            period_end: getUnixTime(
                period === 'range'
                    ? endOfDay(end_date || date)
                    : period === 'day'
                      ? endOfDay(date)
                      : endOfWeek(date, {
                            weekStartsOn: this.offset_weekday,
                        }),
            ),
        };
    }

    /**
     * Events for the period, from the calendar API, or from room bookings
     * when `use_bookings` is set. Rejects only when the calendar API request
     * fails. `signal` aborts the request.
     */
    private _eventQuery(
        { period_start, period_end }: Omit<PeriodQuery, 'poll'>,
        use_bookings: boolean,
        signal?: AbortSignal,
    ) {
        const query = { period_start, period_end };
        return use_bookings
            ? queryAllBookings({ ...query, type: 'room' }, { signal })
                  .then((list) =>
                      list.map((i) => newCalendarEventFromBooking(i)),
                  )
                  .catch(() => [] as CalendarEvent[])
            : queryEventsOrThrow(query, { signal });
    }

    /** Bookings of `type` for the period. `signal` aborts the request */
    private _bookingQuery(
        type: BookingType,
        { period_start, period_end }: Omit<PeriodQuery, 'poll'>,
        signal?: AbortSignal,
    ) {
        const query = {
            period_start,
            period_end,
            type,
            include_checked_out: true,
            include_booked_by: true,
            include_deleted: true,
            // Recurring series only expand cancelled instances when the
            // `deleted` flag is also set. Without it a cancelled day of a
            // multi-day parking booking is dropped from the response.
            deleted: true,
        };
        // Every page: the listing shows a user's whole day, and a hundred
        // cancelled rows must not hide a live one.
        return queryAllBookings(query, { signal })
            .then((list) =>
                type === 'visitor'
                    ? list.filter(
                          (booking) =>
                              booking.status !== 'cancelled' ||
                              !booking.extension_data?.removed_from_group,
                      )
                    : type === 'parking'
                      ? // Staff make bay blockouts in their own name. They are not parking.
                        list.filter((booking) => !isParkingBlockout(booking))
                      : list,
            )
            .catch((): Booking[] => []);
    }

    private async _checkCancel() {
        const user = currentUser();
        if (!user?.id) return;
        // No work preference for the time reads as 'ooo'. Only an explicit
        // choice that is not the office counts as away.
        const is_home = AWAY_LOCATIONS.includes(user.location);
        const auto_release = this._settings.get('app.auto_release');
        if (
            !auto_release ||
            !is_home ||
            !(auto_release.time_after || auto_release.time_before) ||
            !auto_release.resources?.length
        ) {
            return;
        }
        for (const type of auto_release.resources) {
            if (!this._canLoadBookingType(type)) continue;
            const time_after =
                auto_release[`${type}_time_after`] || auto_release.time_after;
            const time_before = Math.min(
                60,
                auto_release[`${type}_time_before`] ||
                    auto_release.time_before ||
                    0,
            );
            const bookings = await queryBookings({
                period_start: getUnixTime(startOfMinute(Date.now())),
                period_end: getUnixTime(
                    addMinutes(Date.now(), (time_after || 5) + time_before),
                ),
                type,
            });
            const check_block = (time_after || 0) + time_before;
            for (const booking of bookings) {
                if (
                    this._ignore_cancel.includes(booking.id) ||
                    booking.checked_in ||
                    booking.rejected ||
                    isParkingBlockout(booking)
                ) {
                    continue;
                }
                const start_time = booking.is_all_day
                    ? setHours(booking.date, auto_release.all_day_start)
                    : booking.date;
                const diff = differenceInMinutes(
                    addMinutes(start_time, time_after || 0),
                    Date.now(),
                );
                if (diff > check_block || diff < 0) continue;
                const time = addMinutes(start_time, time_after || 0);
                const close_after = differenceInMilliseconds(
                    time.getTime() + 60 * 1000,
                    Date.now(),
                );
                const is_parking = type === 'parking';
                this._dialog.closeAll();
                const result = await openConfirmModal(
                    {
                        title: is_parking
                            ? i18n('APP.WORKPLACE.AUTO_RELEASE_PARKING_TITLE')
                            : i18n('APP.WORKPLACE.AUTO_RELEASE_TITLE', {
                                  type,
                              }),
                        content: i18n(
                            is_parking
                                ? 'APP.WORKPLACE.AUTO_RELEASE_PARKING_MSG'
                                : 'APP.WORKPLACE.AUTO_RELEASE_MSG',
                            {
                                name: booking.asset_name || booking.title,
                                start: format(
                                    booking.date,
                                    this._settings.time_format,
                                ),
                                end: format(time, this._settings.time_format),
                            },
                        ),
                        icon: { content: 'event_busy' },
                        confirm_text: i18n('APP.WORKPLACE.AUTO_RELEASE_KEEP'),
                        close_delay: close_after,
                    },
                    this._dialog,
                );
                if (result.reason !== 'done') {
                    this._ignore_cancel.push(booking.id);
                    continue;
                }
                result.loading(i18n('APP.WORKPLACE.CODE_CHECKING_IN'));
                await setBookingCheckedIn(booking, true).catch(() =>
                    notifyError(i18n('BOOKINGS.CHECK_IN_ERROR')),
                );
                result.close();
            }
        }
    }

    ///////////////////////////////////////////////////////////////

    public async edit(event: CalendarEvent) {
        this._router.navigate(['/book', 'meeting', 'form']);
        if (event.creator !== event.mailbox) {
            event =
                (
                    await queryEvents({
                        period_start: event.event_start,
                        period_end: event.event_end,
                        ical_uid: event.ical_uid,
                    })
                ).find((_) => _.ical_uid === event.ical_uid) || event;
        }
        // Load full space details for resources
        const resources = event.resources?.length
            ? event.resources
            : event.system
              ? [event.system]
              : [];
        if (resources.length) {
            const full_resources = await Promise.all(
                resources.map(async (resource) => {
                    // Use email or id as the lookup key
                    const lookup_key = resource.email || resource.id;
                    if (!lookup_key) return resource;

                    // Try to find in cache first (by id or email)
                    let space = this._spaces.find(lookup_key);
                    if (!space) {
                        // If not in cache, load from API
                        try {
                            await this._spaces.loadSpace(lookup_key);
                            space = this._spaces.find(lookup_key);
                        } catch (err) {
                            console.warn(
                                `Failed to load space ${lookup_key}:`,
                                err,
                            );
                        }
                    }
                    // Return full space or fallback to original resource
                    return space || resource;
                }),
            );
            // Create new event with full resources
            event = new CalendarEvent({
                ...event.toJSON(),
                resources: full_resources,
            });
        }
        setTimeout(() => this._event_form.newForm(event), 300);
    }

    public editBooking(event: Booking) {
        const booking_type = `${event.booking_type || ''}`.trim() || event.type;
        this._router.navigate(['/book', `${event.type}`]);
        this._booking_form.newForm(booking_type as BookingType, event);
        if (booking_type === 'visitor') return;
        setTimeout(() => {
            this._booking_form.model.update((m) => ({
                ...m,
                resources: [
                    {
                        id: event.asset_id,
                        name: event.asset_name || event.description,
                    },
                ],
                asset_id: event.asset_id,
            }));
        }, 100);
    }

    public async remove(item: CalendarEvent | Booking, remove_series = false) {
        const time = format(
            item.date,
            `dd MMM yyyy ${this._settings.time_format}`,
        );
        const resource_name =
            item instanceof CalendarEvent
                ? item.title || item.space?.display_name
                : item.title || item.asset_name || item.asset_id;
        const resp = await openConfirmModal(
            {
                title: i18n(
                    remove_series
                        ? 'BOOKINGS.REMOVE_SERIES_TITLE'
                        : 'BOOKINGS.ACTION_DELETE',
                    { name: resource_name, time },
                ),
                content: i18n(
                    remove_series
                        ? 'APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_MSG'
                        : 'APP.WORKPLACE.SCHEDULE_REMOVE_MSG',
                    { name: resource_name, time },
                ),
                icon: { content: 'delete' },
            },
            this._dialog,
        );
        if (resp.reason !== 'done') return;
        if (
            item instanceof CalendarEvent &&
            !item.from_bookings &&
            item.creator !== item.mailbox
        ) {
            item =
                (
                    await queryEvents({
                        period_start: item.event_start,
                        period_end: item.event_end,
                        ical_uid: item.ical_uid,
                    })
                ).find(
                    (_) => _.ical_uid === (item as CalendarEvent).ical_uid,
                ) || item;
        }
        resp.loading(
            i18n(
                remove_series
                    ? 'APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_LOADING'
                    : 'BOOKINGS.REMOVE_LOADING',
            ),
        );
        const event = item instanceof CalendarEvent ? item : undefined;
        const instance = item instanceof Booking ? item.instance : undefined;
        // `instance` and `start_time` select one occurrence of a booking
        const options = {
            calendar: this._settings.get('app.events.use_bookings')
                ? null
                : event?.calendar || currentUser()?.email,
            system_id: event?.system?.id,
            instance: remove_series ? undefined : !!instance,
            start_time: instance || undefined,
        };
        await (event && !event.from_bookings ? removeEvent : removeBooking)(
            remove_series ? event?.recurring_event_id || item.id : item.id,
            options,
        ).catch(async (e) => {
            notifyError(
                i18n(
                    remove_series
                        ? 'APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_ERROR'
                        : 'BOOKINGS.REMOVE_ERROR',
                    { error: await responseErrorMessage(e) },
                ),
            );
            resp.close();
            throw e;
        });
        notifySuccess(
            i18n(
                remove_series
                    ? 'APP.WORKPLACE.SCHEDULE_REMOVE_SERIES_SUCCESS'
                    : 'BOOKINGS.REMOVE_SUCCESS',
            ),
        );
        if (item instanceof CalendarEvent) this.removeItem(item);
        else this.triggerPoll();
        this._dialog.closeAll();
    }

    public async end(item: Booking) {
        const now = Date.now();
        const resource_name = item.asset_name || item.asset_id;

        // Fail if the current time is past the booking end
        if (isAfter(now, item.date_end)) {
            notifyError(i18n('APP.WORKPLACE.SCHEDULE_END_ALREADY_ENDED_ERROR'));
            return;
        }

        // Delete booking if current time is before the start
        if (isBefore(now, item.date)) {
            return this.remove(item);
        }

        // Otherwise, check out the booking to end it now
        const time = format(
            item.date,
            `dd MMM yyyy ${this._settings.time_format}`,
        );
        const resp = await openConfirmModal(
            {
                title: i18n('BOOKINGS.ACTION_END'),
                content: i18n('APP.WORKPLACE.SCHEDULE_END_MSG', {
                    name: resource_name,
                    time,
                }),
                icon: { content: 'event_busy' },
            },
            this._dialog,
        );

        if (resp.reason !== 'done') return;
        resp.loading(i18n('APP.WORKPLACE.SCHEDULE_END_LOADING'));
        const promise = setBookingCheckedIn(item, false).catch(async (e) => {
            notifyError(
                i18n('APP.WORKPLACE.SCHEDULE_END_ERROR', {
                    error: await responseErrorMessage(e),
                }),
            );
            resp.close();
            throw e;
        });
        await promise;
        notifySuccess(i18n('BOOKINGS.CHECK_OUT_SUCCESS'));
        this.triggerPoll();
        this._dialog.closeAll();
    }
}
