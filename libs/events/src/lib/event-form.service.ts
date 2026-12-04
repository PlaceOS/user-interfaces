import {
    computed,
    debounced,
    effect,
    inject,
    Injectable,
    Injector,
    resource,
    signal,
    type Signal,
} from '@angular/core';
import { Event, NavigationEnd, Router } from '@angular/router';
import {
    AsyncHandler,
    BookingRuleset,
    CalendarEvent,
    CateringOrder,
    currentUser,
    currentUserCanApprove,
    currentUserIsLoaded,
    currentUserLoaded,
    errorMessage,
    ExternalCateringService,
    filterResourcesFromRules,
    firstValueWhere,
    flatten,
    getAllDayTimeRange,
    getInvalidSignalFields,
    i18n,
    isEmptyUser,
    jsonEqual,
    notifyError,
    notifyWarn,
    onFieldChange,
    sameDayInTimezone,
    setDefaultCreator,
    SETTING_KEYS,
    SettingsService,
    Space,
    unique,
    User,
    user_group_names,
} from '@placeos/common';
import { metadata, users } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import { AssetRequest, OrganisationService } from '@placeos/common';
import { AssetStateService } from 'libs/assets/src/lib/asset-state.service';
import { validateAssetRequestsForResource } from 'libs/assets/src/lib/assets.fn';
import { newBookingFromCalendarEvent } from 'libs/bookings/src/lib/booking.utilities';
import {
    createBookingsForEvent,
    queryResourceAvailability,
    removeBooking,
    saveBooking,
} from 'libs/bookings/src/lib/bookings.fn';
import { SpacePipe } from 'libs/events/src/lib/space.pipe';
import { requestSpacesForZone } from 'libs/events/src/lib/space.utilities';
import {
    bookingLineItems,
    cateringLineItems,
} from 'libs/payments/src/lib/payment-line-items';
import type { Payment } from 'libs/payments/src/lib/payment.types';
import { PaymentsService } from 'libs/payments/src/lib/payments.service';
import { CalendarService } from './calendar.service';
import {
    attendeeFlagsFrom,
    eventFormValue,
    generateEventForm,
    type EventFormValue,
} from './event-form';
import { attendeeEmails, eventDetailsKey } from './event-form-changes';
import { EventLinkModalComponent } from './event-link-modal.component';
import {
    bookingRulesets,
    checkBuildingBookableHours,
    checkRecurringClashes,
    checkSpaceRules,
    checkSpacesAvailable,
    eventSaveQuery,
    isPermissionError,
    spaceNames,
} from './event-save.fn';
import {
    eventSpaceIds,
    querySpaceAvailability,
    removeEvent,
    saveEvent,
    type CalendarEventShowParams,
} from './events.fn';
import {
    multipleSpacesEnabled,
    newCalendarEventFromBooking,
} from './utilities';

const BOOKING_URLS = ['book/rooms', 'book/spaces', 'book/meeting'];

enum Tags {
    Availability = 'AVAILABILITY',
    BookingRules = 'BOOKING_RULES',
    ListingRooms = 'LIST_ROOMS',
    PostBooking = 'MAKING_BOOKING',
}

type EventFlowView = 'form' | 'find' | 'catering' | 'confirm' | 'success';

export interface EventFormOptions {
    zones?: string[];
    date?: number;
    duration?: number;
    all_day?: boolean;
}

export interface EventFormFilters {
    /** Minimum room capacity. Values below 1 mean no limit */
    capacity?: number;
    /** Maximum room capacity. Empty means no upper limit */
    capacity_max?: number;
    /** Whether to only show favourite rooms */
    show_fav?: boolean;
    features?: string[];
}

@Injectable({
    providedIn: 'root',
})
export class EventFormService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _external_catering = inject(ExternalCateringService);
    private _payments = inject(PaymentsService);
    private _router = inject(Router);
    private _assets = inject(AssetStateService);
    private _calendar = inject(CalendarService);
    private _dialog = inject(Dialog);
    private _injector = inject(Injector);

    private get timezone() {
        if (multipleSpacesEnabled(this._settings)) {
            return (
                this._model?.()?.timezone ||
                Intl.DateTimeFormat().resolvedOptions().timeZone
            );
        }
        return this._settings.get('app.events.use_building_timezone')
            ? this._org.building?.timezone || ''
            : '';
    }

    private _view = signal<EventFlowView>('form');
    private _options = signal<EventFormOptions>({
        date: Date.now(),
        zones: [],
    });
    private _filters = signal<EventFormFilters>({
        capacity: -1,
        features: [],
    });
    private _loading = signal('');
    private _event = signal(new CalendarEvent());
    private _network_requested = false;
    /** Whether a form is open. `releaseNetwork` clears it */
    private _network_consumed = signal(false);
    /** Number of list calls that wait for the form's resources */
    private _network_holds = signal(0);
    /** Whether the space, rule and availability loads can run */
    private readonly _network_active = computed(
        () => this._network_consumed() || this._network_holds() > 0,
    );
    private _space_requests = new Map<string, Promise<Space[]>>();
    private readonly _loaded_space_lists = signal<Record<string, Space[]>>({});
    /** Bookable room lists loaded during the current selection session. */
    public readonly loaded_space_lists = this._loaded_space_lists.asReadonly();
    private _form_ref = generateEventForm(
        undefined,
        this._settings,
        this._injector,
    );
    /** FieldTree for the event form (used for template binding + validation). */
    private _form = this._form_ref.form;
    /** Writable signal holding the raw event form value. */
    private _model = this._form_ref.model;
    private _initial_attendees: string[] = [];
    private _initial_event_details = '';
    private _space_pipe = new SpacePipe();

    public readonly notify_new_attendees_only = signal(false);
    public readonly can_notify_new_attendees_only = computed(() => {
        const model = this._model();
        if (!model.id) return false;
        const attendee_emails = attendeeEmails(model);
        return (
            this._initial_attendees.every((_) => attendee_emails.includes(_)) &&
            attendee_emails.some((_) => !this._initial_attendees.includes(_)) &&
            eventDetailsKey(model) === this._initial_event_details
        );
    });

    private removeLoadingTag = (t) =>
        this._loading.set(this._loading().replace(`[${t}]`, '').trim());
    private addLoadingTag = (t) =>
        t
            ? this._loading.set(
                  `${this._loading().replace(`[${t}]`, '')}[${t}]`.trim(),
              )
            : '';
    private _overflow = (id = '') =>
        id
            ? this._settings.get(`app.events.overflow.${id}`) || {}
            : {
                  setup: this._settings.get(`app.events.setup`) || 0,
                  breakdown: this._settings.get(`app.events.breakdown`) || 0,
              };
    private _host = (host, space) =>
        this._settings.get('app.events.force_host') ||
        (this._settings.get('app.events.room_as_host') ? space : '') ||
        host;
    private _startNetwork() {
        this._network_requested = true;
        this._network_consumed.set(true);
    }

    /**
     * Stop the space, rule and availability loads when the user leaves the
     * booking flows. Opening or loading a form starts them again. Calls that
     * wait for the loads keep them active until they resolve.
     */
    public releaseNetwork() {
        this._network_consumed.set(false);
    }

    /** Keep the loads active while `work` runs */
    private async _holdNetwork<T>(work: () => Promise<T>): Promise<T> {
        this._network_holds.update((count) => count + 1);
        try {
            return await work();
        } finally {
            this._network_holds.update((count) => count - 1);
        }
    }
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

    /** Signal emitting the current loading message, empty when idle */
    public readonly loading = this._loading.asReadonly();
    /** Signal for the active event flow view */
    public readonly view = this._view.asReadonly();
    /** Signal for the active event flow options */
    public readonly options = this._options.asReadonly();
    /** Signal for the active space filters */
    public readonly filters = this._filters.asReadonly();
    public readonly last_success = signal<CalendarEvent | null>(null);

    /**
     * IDs of the active buildings. A new building list with the same IDs
     * does not load the rules again.
     */
    private readonly _building_ids = computed<string[]>(
        () => this._org.building_list().map((bld) => bld.id),
        { equal: jsonEqual },
    );
    /** Booking rules for the active buildings, grouped by building id */
    private readonly _booking_rules_resource = resource({
        params: () => {
            if (!this._network_active() || !this._requests_ready()) {
                return undefined;
            }
            const ids = this._building_ids();
            return ids.length ? ids : undefined;
        },
        loader: ({ params: ids, abortSignal }) => {
            this.addLoadingTag(Tags.BookingRules);
            return Promise.all(
                ids.map((id) =>
                    metadata
                        .show(
                            { id, name: 'room_booking_rules' },
                            { signal: abortSignal },
                        )
                        .then(orThrow)
                        .then((data) => data['room_booking_rules'])
                        .then((_) => ({
                            id,
                            details: bookingRulesets(_?.details),
                        }))
                        .catch(() => ({ id, details: [] })),
                ),
            )
                .then((building_rules) => {
                    const mapping: Record<string, BookingRuleset[]> = {};
                    for (const rules of building_rules) {
                        mapping[rules.id] = rules.details;
                    }
                    return mapping;
                })
                .finally(() => this.removeLoadingTag(Tags.BookingRules));
        },
    });
    /** Signal for the booking rules of the active buildings, grouped by id */
    public readonly booking_rules = computed<Record<string, BookingRuleset[]>>(
        () => {
            return this._booking_rules_resource.value() ?? {};
        },
    );

    /** Active zone used to load the bookable space list */
    private readonly _space_zone = computed(() => {
        const zone = this._settings.get('app.use_region')
            ? this._org.active_region()
            : this._org.active_building();
        return zone?.id || '';
    });
    private readonly _space_zone_debounced = debounced(this._space_zone, 300, {
        injector: this._injector,
        equal: Object.is,
    });
    /** Whether the last bookable space list request failed */
    private readonly _spaces_failed = signal(false);
    /** Signal for whether the bookable space list failed to load */
    public readonly spaces_load_failed = this._spaces_failed.asReadonly();
    /** Bookable spaces for the active zone */
    private readonly _spaces_resource = resource({
        params: () =>
            this._network_active() && this._requests_ready()
                ? this._space_zone_debounced.value() || undefined
                : undefined,
        loader: ({ params: zone_id }) => {
            this.addLoadingTag(Tags.ListingRooms);
            return this._requestSpaces(zone_id)
                .then((list) => {
                    const spaces = list.filter(
                        (_) => _.bookable && _.email && !_.room_booking_url,
                    );
                    this._loaded_space_lists.update((loaded) => ({
                        ...loaded,
                        [zone_id]: spaces,
                    }));
                    this._spaces_failed.set(false);
                    return { zone_id, spaces };
                })
                .catch(() => {
                    this._spaces_failed.set(true);
                    return null as { zone_id: string; spaces: Space[] } | null;
                })
                .finally(() => this.removeLoadingTag(Tags.ListingRooms));
        },
    });
    /** Active zone after its bookable space list has loaded successfully */
    public readonly loaded_space_zone = computed(
        () => this._spaces_resource.value()?.zone_id || '',
    );
    /** Signal for the list of bookable spaces in the active zone */
    public readonly spaces = computed<Space[]>(() => {
        return this._spaces_resource.value()?.spaces ?? [];
    });

    /** Signal for the available features across the loaded spaces */
    public readonly features = computed<string[]>(() =>
        unique(flatten(this.spaces().map((_) => _.features))),
    );

    /** Room alert messaging for the active organisation */
    private readonly _room_alerts_resource = resource({
        params: () =>
            this._network_active() && this._requests_ready()
                ? this._org.organisation?.id || undefined
                : undefined,
        loader: ({ params: id, abortSignal }) =>
            metadata
                .show({ id, name: 'room_alerts' }, { signal: abortSignal })
                .then(orThrow)
                .then((data) => data['room_alerts'])
                .then((r) => r.details as Record<string, [string, string]>)
                .catch(() => ({}) as Record<string, [string, string]>),
    });
    /** Signal for the room alert messaging grouped by space */
    public readonly room_alerts = computed<Record<string, [string, string]>>(
        () => {
            return this._room_alerts_resource.value() ?? {};
        },
    );

    /** Signal for the spaces matching the active zone and filters */
    public readonly filtered_spaces = computed<Space[]>(() => {
        if (!this._org.initialised()) return [];
        let list = this.spaces();
        if (!list.length) return list;
        const filters = this._filters();
        let zones = this._options().zones;
        if (!zones?.length) {
            zones = this._settings.get('app.use_region')
                ? [this._org.region.id]
                : [this._org.building.id];
        }
        if (zones.length) {
            list = list.filter((space) =>
                zones.find((id) => space.zones.includes(id)),
            );
        }
        if (filters.show_fav) {
            list = list.filter(({ id }) => this.favorite_spaces.includes(id));
        }
        if (filters.capacity > 0) {
            const max =
                filters.capacity_max > 0 ? filters.capacity_max : Infinity;
            list = list.filter(
                ({ capacity }) =>
                    capacity < 0 ||
                    (capacity >= filters.capacity && capacity <= max),
            );
        }
        if (filters.features) {
            list = list.filter(({ features }) =>
                filters.features.every((f) => features.includes(f)),
            );
        }
        return list.sort((a, b) => {
            const cap_diff = (a.capacity || 0) - (b.capacity || 0);
            if (cap_diff !== 0) return cap_diff;
            return (a.display_name || a.name).localeCompare(
                b.display_name || b.name,
            );
        });
    });

    /**
     * Params driving the available space calculation. The params change only
     * when a value changes, not when a signal gives a new copy of the same
     * value, e.g. the filtered list after a settings change.
     */
    private readonly _available_params = computed(
        () => ({
            spaces: this.filtered_spaces(),
            rules: this.booking_rules(),
            // Booking rules can depend on the current user's groups
            groups: user_group_names(),
            event: this._event(),
            options: this._options(),
        }),
        {
            equal: (a, b) =>
                a.event === b.event &&
                a.spaces.length === b.spaces.length &&
                a.spaces.every((space, i) => space === b.spaces[i]) &&
                jsonEqual(
                    [a.rules, a.groups, a.options],
                    [b.rules, b.groups, b.options],
                ),
        },
    );
    /** Debounced params to coalesce rapid form and filter changes */
    private readonly _available_params_debounced = debounced(
        this._available_params,
        300,
        { injector: this._injector, equal: Object.is },
    );
    /** Spaces available to book for the current event selection */
    private readonly _available_resource = resource({
        params: () => {
            if (!this._network_active() || !this._requests_ready()) {
                return undefined;
            }
            if (
                this._spaces_resource.isLoading() ||
                this._booking_rules_resource.isLoading()
            ) {
                return undefined;
            }
            return this._available_params_debounced.value();
        },
        loader: ({
            params: { spaces, rules, event, options },
            abortSignal,
        }) => {
            if (!spaces.length) return Promise.resolve([] as Space[]);
            this.addLoadingTag(Tags.Availability);
            return this._computeAvailableSpaces(
                spaces,
                rules,
                event,
                options,
                abortSignal,
            )
                .catch(() => [] as Space[])
                .finally(() => this.removeLoadingTag(Tags.Availability));
        },
    });
    /** Signal for the spaces available to book for the current selection */
    public readonly available_spaces = computed<Space[]>(() => {
        return this._available_resource.value() ?? [];
    });

    /**
     * Selected rooms that the current filters show but that are not available
     * for the selected time. Availability is only known for the rooms that
     * the filters show, so hidden rooms are not checked.
     */
    public readonly unavailable_resources = computed(() => {
        if (this.loading() || this._spaces_failed()) return [];
        const filtered = new Set(this.filtered_spaces().map(({ id }) => id));
        const available = new Set(this.available_spaces().map(({ id }) => id));
        return (this._model().resources || []).filter(
            ({ id }) => filtered.has(id) && !available.has(id),
        );
    });

    /** Load the space list again after a failure */
    public reloadSpaces() {
        this._spaces_resource.reload();
    }

    public loadLastSuccess() {
        const event = new CalendarEvent(
            JSON.parse(
                sessionStorage?.getItem('PLACEOS.last_modified_event') || '{}',
            ),
        );
        this.last_success.set(event);
        return event;
    }

    public get form() {
        return this._form;
    }

    public get model() {
        return this._model;
    }

    public get event() {
        return this._event();
    }

    public get is_multiday() {
        return this._event()?.duration > 24 * 60;
    }

    public get favorite_spaces() {
        return this._settings.get<string[]>(SETTING_KEYS.FAVORITE_ROOMS) || [];
    }

    public get book_internal() {
        return this._settings.get('app.events.use_bookings') === true;
    }

    public get lone_space() {
        return this._settings.get('app.events.no_space_resource');
    }

    constructor() {
        super();
        this._space_pipe.org = this._org;
        // Re-apply duration settings when the settings overrides change
        effect(() => {
            const overrides = this._settings.overrides();
            if (overrides?.length) this._applyDurationSettings();
        });
        this.init();
    }

    public async init() {
        await currentUserLoaded();
        setDefaultCreator(currentUser());
        onFieldChange(
            this._model,
            (v) => v.date,
            (date) => this.setOptions({ date }),
            this._injector,
        );
        onFieldChange(
            this._model,
            (v) => v.duration,
            (duration) => this.setOptions({ duration }),
            this._injector,
        );
        onFieldChange(
            this._model,
            (v) => v.all_day,
            (all_day) => this.setOptions({ all_day }),
            this._injector,
        );
        this.subscription(
            'router.events',
            this._router.events.subscribe((event: Event) => {
                if (
                    event instanceof NavigationEnd &&
                    !BOOKING_URLS.some((_) => event.url.includes(_))
                ) {
                    this.clearForm();
                }
            }),
        );
        const previous = {};
        effect(
            () => {
                const { date: raw_date, duration: raw_duration } =
                    this._model();
                if (
                    (raw_date && raw_date !== previous['date']) ||
                    (raw_duration && raw_duration !== previous['duration'])
                ) {
                    this._assets.setOptions({
                        date: raw_date,
                        duration: raw_duration,
                    });
                    previous['date'] = raw_date;
                    previous['duration'] = raw_duration;
                }
                this.storeForm();
            },
            { injector: this._injector },
        );
        this.loadLastSuccess();
    }

    /** Push the current building's duration and bookable-hours settings into the time sync. */
    private _applyDurationSettings() {
        const handle = this._form_ref.time_sync;
        const period = this._settings.get<{ start?: number; end?: number }>(
            'app.events.all_day_period',
        );
        handle?.updateOptions({
            min_duration: this._settings.get('app.events.min_duration') ?? 30,
            max_duration: this._settings.get('app.events.max_duration') ?? 0,
            default_duration:
                this._settings.get('app.events.default_duration') ?? 60,
            custom_duration_options:
                this._settings.get('app.events.custom_duration_options') ?? [],
            bookable_hours:
                this._settings.get('app.events.bookable_hours') ?? null,
            timezone: this.timezone,
            all_day_start: period?.start,
            all_day_end: period?.end,
        });
    }

    private _allDayTimeRange(date: number, timezone = this.timezone) {
        const period = this._settings.get<{ start?: number; end?: number }>(
            'app.events.all_day_period',
        );
        return getAllDayTimeRange(date, timezone, period?.start, period?.end);
    }

    /** Resolve the bookable space list for the given zone */
    private _requestSpaces(zone_id: string): Promise<Space[]> {
        if (!zone_id) return Promise.resolve([]);
        const existing = this._space_requests.get(zone_id);
        if (existing) return existing;
        const request = new Promise<Space[]>((resolve, reject) => {
            requestSpacesForZone(zone_id).subscribe({
                next: (list) => resolve(list || []),
                error: (e) => reject(e),
            });
        }).finally(() => this._space_requests.delete(zone_id));
        this._space_requests.set(zone_id, request);
        return request;
    }

    /** Availability of the spaces `ids`. `signal` aborts the request */
    private _queryAvailability(
        ids: string[],
        date: number,
        duration: number,
        ignore: string[],
        event: CalendarEvent,
        signal?: AbortSignal,
    ) {
        return this.book_internal
            ? queryResourceAvailability(
                  ids,
                  date,
                  duration,
                  ignore[0],
                  undefined,
                  { signal },
              )
            : querySpaceAvailability(
                  ids,
                  date,
                  duration,
                  ignore,
                  undefined,
                  [event?.date, event?.duration],
                  { signal },
              );
    }

    /** Filter the given spaces down to those available for the selection */
    private async _computeAvailableSpaces(
        spaces: Space[],
        rules: Record<string, BookingRuleset[]>,
        event: CalendarEvent,
        { date, duration, all_day }: EventFormOptions,
        signal?: AbortSignal,
    ): Promise<Space[]> {
        const period = all_day
            ? this._allDayTimeRange(date)
            : { date, duration };
        spaces = filterResourcesFromRules(
            spaces,
            {
                date: period.date,
                duration: period.duration,
                resource: null,
                host: currentUser(),
            },
            rules[this._org.building?.id] || [],
        ) as Space[];
        const ignore = eventSpaceIds(event);
        const availability = await this._queryAvailability(
            spaces.map(({ id }) => id),
            period.date || 60,
            period.duration || 60,
            ignore,
            event,
            signal,
        );
        let list = spaces.filter((_, i) => availability[i]);
        list = filterResourcesFromRules(
            list,
            {
                date: period.date,
                duration: period.duration,
                resource: null,
                host: currentUser(),
            },
            rules[this._org.building?.id] || [],
        ) as Space[];
        return list;
    }

    /** Resolve once the given resource has finished loading */
    private _whenSettled(ref: {
        isLoading: Signal<boolean>;
    }): Promise<boolean> {
        return firstValueWhere(
            ref.isLoading,
            (loading) => !loading,
            this._injector,
        );
    }

    /** Resolve with the spaces available to book once the list has loaded */
    public async listAvailableSpaces(): Promise<Space[]> {
        this._startNetwork();
        return this._holdNetwork(async () => {
            await this._whenSettled(this._available_resource);
            return this.available_spaces();
        });
    }

    public setView(value: EventFlowView) {
        this.timeout('set_view', () => this._view.set(value), 50);
    }

    public setFilters(filters: Partial<EventFormFilters>) {
        this._filters.set({ ...this._filters(), ...filters });
    }

    public setOptions(options: Partial<EventFormOptions>) {
        this._options.set({ ...this._options(), ...options });
    }

    public newForm(event = new CalendarEvent()) {
        this._resetForm(event, true);
    }

    /**
     * Reset the form to `event`. Set `start_network` to start the space, rule
     * and availability loads. When the user is not loaded, the reset waits
     * for the user and keeps the same choice.
     */
    private _resetForm(event: CalendarEvent, start_network: boolean) {
        if (!currentUserIsLoaded()) {
            currentUserLoaded().then(() =>
                this._resetForm(event, start_network),
            );
            return;
        }
        if (start_network) this._startNetwork();
        this._calendar.loadCalendars();
        this._loading.set('');
        const lock_start_time =
            !!event.id &&
            (event.state === 'started' || event.state === 'in_progress');
        this._form_ref.lock_start_time.set(lock_start_time);
        const value = eventFormValue(event);
        this.notify_new_attendees_only.set(false);
        value.assets = (event.extension_data.assets || []).map(
            (_) => new AssetRequest({ ..._, event }),
        );
        this._model.set(value);
        this._form().reset();
        this._applyDurationSettings();
        // snapshot after the duration settings are applied, as they clamp the
        // event times to the building's booking rules without any user input
        this._setInitialEvent(this._model());
        // Only an existing event can be excluded from room availability checks.
        this._event.set(event.id ? event : new CalendarEvent());
        if (!event.id) {
            sessionStorage.removeItem('PLACEOS.event');
            return;
        }
        sessionStorage.setItem(
            'PLACEOS.event',
            JSON.stringify(event?.toJSON() || {}),
        );
    }

    /**
     * Start a new form with the given values set. The values are saved at
     * once, so `loadForm` restores them when the form page loads. Use this to
     * open the form from another page with a field already filled in.
     */
    public newFormWith(values: Partial<EventFormValue>) {
        if (!currentUserIsLoaded()) {
            currentUserLoaded().then(() => this.newFormWith(values));
            return;
        }
        this.newForm();
        this._model.update((m) => ({ ...m, ...values }));
        sessionStorage.setItem(
            'PLACEOS.event_form',
            JSON.stringify(this._model()),
        );
    }

    public resetForm() {
        if (!currentUserIsLoaded()) {
            currentUserLoaded().then(() => this.resetForm());
            return;
        }
        this._model.set(eventFormValue(this._event() || new CalendarEvent()));
        this._form().reset();
    }

    public storeForm() {
        this.timeout('store', () => {
            sessionStorage.setItem(
                'PLACEOS.event_form',
                JSON.stringify(this._model() || {}),
            );
        });
    }

    public loadForm() {
        if (!currentUserIsLoaded()) {
            currentUserLoaded().then(() => this.loadForm());
            return;
        }
        this._startNetwork();
        this._calendar.loadCalendars();
        const event_data = JSON.parse(
            sessionStorage.getItem('PLACEOS.event') || '{}',
        );
        const event = new CalendarEvent(event_data);
        this._event.set(event);
        const initial_value = eventFormValue(event);
        initial_value.assets = (event.extension_data.assets || []).map(
            (_) => new AssetRequest({ ..._, event }),
        );
        this._setInitialEvent(initial_value);
        this.notify_new_attendees_only.set(false);
        const form_data = JSON.parse(
            sessionStorage.getItem('PLACEOS.event_form') || '{}',
        );
        this._model.update((m) => ({
            ...m,
            ...initial_value,
            ...form_data,
        }));
    }

    /**
     * Reset the form and its stored state. This does not start the loads: a
     * flow can clear the form while the user leaves it.
     */
    public clearForm() {
        sessionStorage.removeItem('PLACEOS.event');
        sessionStorage.removeItem('PLACEOS.event_form');
        this._resetForm(new CalendarEvent(), false);
    }

    public openEventLinkModal(force = false) {
        this._form().markAsTouched();
        if (!this._form().valid() && !force) return;
        const event = new CalendarEvent({
            ...(this._model() as any),
            assets: [],
        });
        const ref = this._dialog.open(EventLinkModalComponent, { data: event });
        ref.closed.subscribe((d) => (d ? this._router.navigate(['/']) : ''));
    }

    public cancelPostForm() {}

    public async postForm(
        force = false,
        ignore_space_check: string[] = [],
        ignore_owner = false,
        force_calendar = false,
    ) {
        await currentUserLoaded();
        const notify_new_attendees_only =
            this.notify_new_attendees_only() &&
            this.can_notify_new_attendees_only();
        // host/creator may have been seeded with the placeholder EMPTY_USER
        // before the signed-in user loaded. Refresh them from the now-loaded
        // current user so events are never saved against the empty user.
        if (isEmptyUser({ email: this._model().host })) {
            this._model.update((m) => ({ ...m, host: currentUser().email }));
        }
        if (isEmptyUser({ email: this._model().creator })) {
            this._model.update((m) => ({ ...m, creator: currentUser().email }));
        }
        this._form().markAsTouched();
        if (this._form().invalid() && !force) {
            throw i18n('FORM.INVALID_FIELDS', {
                field_list: getInvalidSignalFields(
                    this._form,
                    this._model,
                ).join(', '),
            });
        }
        const on_error = (e) => {
            this.removeLoadingTag(Tags.PostBooking);
            throw e;
        };
        this.addLoadingTag(Tags.PostBooking);
        let payment: Payment | null = null;
        try {
            const event = this._event();
            const space_list = this._model().resources || [];
            let spaces = space_list.filter(
                (_) => !ignore_space_check.includes(_.id),
            );
            const recurr = this._model().recurrence;
            const raw_value = this._model();
            this._model.update((m) => ({
                ...m,
                recurring: recurr?._pattern && recurr?._pattern !== 'none',
            }));
            if (!this._model().recurring) {
                this._model.update((m) => ({ ...m, recurrence: null }));
            }
            const changed_spaces = spaces.filter(
                (_) => !event.resources.find((s) => s.id === _.id),
            );
            const resources_changed =
                !!changed_spaces.length ||
                event.resources.some(
                    (space) => !spaces.some((_) => _.id === space.id),
                );
            // Callers can list a space by email (e.g. a shared events
            // calendar). It is not a room the event is booked in.
            const ignored_emails = ignore_space_check.map((_) =>
                _.toLowerCase(),
            );
            const isIgnored = (space: Space) =>
                ignored_emails.includes(space.email?.toLowerCase());
            const rooms = spaces.filter((_) => !isIgnored(_));
            const organiser_timezone = await this._organiserTimezone(
                rooms.length ? rooms : spaces,
                raw_value.timezone,
            );
            // The form picks dates in its own timezone. Keep a newly picked
            // all-day date on that calendar day in the event timezone.
            const has_date_changed = !event.id || event.date !== raw_value.date;
            const all_day_date = has_date_changed
                ? sameDayInTimezone(
                      raw_value.date,
                      this.timezone,
                      organiser_timezone,
                  )
                : raw_value.date;
            const all_day_period = raw_value.all_day
                ? this._allDayTimeRange(all_day_date, organiser_timezone)
                : {
                      date: raw_value.date,
                      duration: raw_value.duration,
                      date_end: raw_value.date_end,
                  };
            const has_time_changed =
                !event.id ||
                event.date !== raw_value.date ||
                event.duration !== raw_value.duration;
            this._model.update((m) => ({
                ...m,
                timezone: organiser_timezone,
            }));
            await this._checkBuildingBookableHours(
                spaces,
                all_day_period.date,
                all_day_period.date_end ||
                    all_day_period.date + all_day_period.duration * 60 * 1000,
                organiser_timezone,
            );

            // Validate every room's local rules. Availability only needs to be
            // rechecked for a changed time or newly added rooms.
            if (spaces.length && (has_time_changed || resources_changed)) {
                const date = raw_value.all_day
                    ? all_day_period.date
                    : raw_value.date;
                const duration = raw_value.all_day
                    ? all_day_period.duration
                    : raw_value.duration;
                // An ignored calendar's own events must not block the save.
                const availability_candidates = (
                    has_time_changed ? spaces : changed_spaces
                ).filter((_) => !isIgnored(_));
                if (availability_candidates.length) {
                    const availability_spaces = await Promise.all(
                        availability_candidates.map((space) =>
                            this._space_pipe.transform(space.email),
                        ),
                    );
                    await this._checkResourcesAvailable(
                        availability_spaces,
                        date,
                        duration,
                        event.ical_uid || event.id || '',
                    ).catch(on_error);
                }
                await this._checkResourceRules(
                    spaces,
                    date,
                    duration,
                    this._host(this._model().host, spaces[0]?.email),
                ).catch(on_error);
            } else if (!space_list.length && this.lone_space) {
                spaces = [await this._space_pipe.transform(this.lone_space)];
                this._model.update((m) => ({ ...m, resources: spaces }));
            }
            // Check for clashing events in recurring series
            if (this._model().recurring && spaces.length) {
                await this._checkRecurringClashes(
                    new CalendarEvent({
                        ...(this._model() as any),
                        date: all_day_period.date,
                        duration: all_day_period.duration,
                        date_end: all_day_period.date_end,
                        resources: spaces,
                    }),
                ).catch(on_error);
            }
            // Saved forms can contain the user placeholder from before login.
            // Remove it before saving attendees or creating visitor bookings.
            const valid_attendee = (user?: Partial<User>) =>
                !isEmptyUser(user) && !!user.email.split('@')[0].trim();
            this._model.update((m) => {
                const organiser = valid_attendee(m.organiser)
                    ? m.organiser
                    : m.host === currentUser().email
                      ? currentUser()
                      : new User({ email: m.host });
                return {
                    ...m,
                    organiser,
                    attendees: unique(
                        [...m.attendees, organiser].filter(valid_attendee),
                        'email',
                    ),
                };
            });
            // Prevent meeting with external users without a space set
            if (
                !spaces.length &&
                this._model().attendees.find((_) => _.is_external)
            ) {
                this.removeLoadingTag(Tags.PostBooking);
                throw i18n('CALENDAR_EVENT.SPACE_EXTERNALS_ERROR');
            }
            // Handle setup and breakdown times
            const { setup, breakdown } = this._overflowTimes(spaces);
            this._model.update((m) => ({
                ...m,
                setup_time: setup,
                breakdown_time: breakdown,
            }));
            // Apply shared catering fields to all orders
            for (const order of this._model().catering || []) {
                order.notes = this._model().catering_notes;
                order.charge_code = this._model().catering_charge_code;
            }
            // Perform Booking
            const query = eventSaveQuery(event, raw_value, spaces, {
                notify_new_attendees_only,
                ignore_owner,
                force_calendar,
            });
            const processed_assets = (this._model().assets || []).map((_) =>
                new AssetRequest(_).toJSON(),
            );
            const host = this._host(this._model().host, spaces[0]?.email);
            const ext: any = {
                department:
                    this._model().organiser?.department ||
                    currentUser()?.department,
            };
            if (this._model().host !== host)
                ext.host_override = this._model().host;
            // Per-attendee visitor flags are stored on the event so they
            // survive an edit; the attendee objects themselves are stripped
            // of extension data before the event is sent to the calendar.
            const attendee_flags = attendeeFlagsFrom(this._model().attendees);
            if (Object.keys(attendee_flags).length)
                ext.attendee_flags = attendee_flags;
            const value = this._model();
            // Rooms that the payment is for
            const charged_rooms = spaces.filter((_) => !isIgnored(_));
            if (!event.id) {
                payment = await this._takePayment(
                    charged_rooms,
                    all_day_period,
                );
            }
            // Keep the link to the payment, also when the event changes later
            const payment_id = payment?.id || event.extension_data?.payment_id;
            if (payment_id) ext.payment_id = payment_id;
            let created_event = await this._performBooking(
                new CalendarEvent({
                    ...(this._model() as any),
                    date: all_day_period.date,
                    duration: all_day_period.duration,
                    date_end: all_day_period.date_end,
                    old_system: event?.system,
                    system: null,
                    host,
                    title: this._model().title || 'Space Booking',
                    attendees: this._model().attendees.map((_: any) => {
                        const v: any = { ..._ };
                        delete v.visit_expected;
                        delete v.extension_data;
                        return v;
                    }),
                    assets: processed_assets,
                    extension_data: ext,
                }),
                query,
            ).catch(on_error);
            const date_end =
                all_day_period.date_end ||
                all_day_period.date + all_day_period.duration * 60 * 1000;
            const saved_resources = created_event.resources || [];
            const resolved_resources = this._resolveResourceResponses(
                space_list,
                saved_resources,
            );
            const failed_resources = resolved_resources.filter(
                (_) => _.response_status === 'declined',
            );
            const booked_resources = resolved_resources.filter(
                (_) => _.response_status !== 'declined',
            );
            spaces = booked_resources;
            created_event = new CalendarEvent({
                ...created_event,
                event_start: Math.floor(all_day_period.date / 1000),
                event_end: Math.floor(date_end / 1000),
                date: all_day_period.date,
                duration: all_day_period.duration,
                date_end,
                resources: booked_resources,
            });
            // The user does not pay for the rooms that declined. When no
            // room accepted, the payment is released. It also holds the
            // catering, so the catering is not ordered
            const charged_responses = this._resolveResourceResponses(
                charged_rooms,
                saved_resources,
            );
            const declined_ids = charged_responses
                .filter((_) => _.response_status === 'declined')
                .map((_) => _.id);
            const released =
                !!payment &&
                charged_responses.length > 0 &&
                declined_ids.length === charged_responses.length;
            if (payment && released) {
                const id = payment.id;
                await this._payments.cancel(payment).then(
                    () => notifyWarn(i18n('PAYMENTS.ROOMS_DECLINED')),
                    (e) =>
                        notifyError(
                            i18n('PAYMENTS.RELEASE_FAILED', {
                                id,
                                error: errorMessage(e) || e,
                            }),
                        ),
                );
                payment = null;
            }
            if (failed_resources.length) {
                notifyWarn(
                    i18n(
                        failed_resources.length > 1
                            ? 'CALENDAR_EVENT.SPACES_UNAVAILABLE'
                            : 'CALENDAR_EVENT.SPACE_UNAVAILABLE',
                        { spaces: spaceNames(failed_resources) },
                    ),
                );
            }
            // Sync visitor bookings for external attendees. Always sync an
            // existing event so bookings for removed visitors are removed
            const domain = (currentUser()?.email || '@').split('@')[1];
            const visitors = this._model().attendees.filter(
                (user) =>
                    user.is_external &&
                    user.email !== event.host &&
                    !user.email.includes(domain) &&
                    user.visit_expected,
            );
            if (visitors.length || event.id) {
                await createBookingsForEvent(
                    created_event,
                    'visitor',
                    visitors,
                ).catch((e) =>
                    this._removeBookingAfterError(
                        !event.id,
                        created_event,
                        false,
                        e,
                    ),
                );
            }
            // Sync bookings for each catering order in the event. The edit
            // form can hold no orders for an event that has them, so an
            // empty list is not taken as a removal
            const is_new_booking = !event.id;
            if (this._model().catering?.length && !released) {
                let submit_catering: Promise<unknown> | null = null;
                if (this._external_catering.enabled) {
                    // The external catering driver only creates orders (no update/cancel) and
                    // keys them by purchase_order_number = event id, so
                    // re-submitting on an edit would duplicate the order. Only
                    // place orders for brand new bookings; existing external orders
                    // are left untouched on edit.
                    if (is_new_booking) {
                        submit_catering = this._external_catering
                            .placeOrders(created_event, this._model().catering)
                            .then((placed) => {
                                // Create local catering-order bookings that
                                // reference the external order so they show in the
                                // management UI like native orders
                                const orders = placed.map(
                                    ({ order, reference }) => {
                                        const data =
                                            typeof (order as any).toJSON ===
                                            'function'
                                                ? (order as any).toJSON()
                                                : { ...order };
                                        return {
                                            ...data,
                                            external_reference: reference,
                                        };
                                    },
                                );
                                if (!orders.length) return;
                                return createBookingsForEvent(
                                    created_event,
                                    'catering-order',
                                    orders as any,
                                );
                            });
                    }
                } else {
                    submit_catering = createBookingsForEvent(
                        created_event,
                        'catering-order',
                        this._model().catering,
                    );
                }
                await submit_catering?.catch((e) =>
                    this._removeBookingAfterError(
                        is_new_booking,
                        created_event,
                        false,
                        e,
                    ),
                );
            }
            // Create asset bookings for each request in the event
            const assets =
                this._model().assets || event.extension_data.assets || [];
            if (assets.length) {
                try {
                    const requests = await validateAssetRequestsForResource(
                        created_event,
                        {
                            date: all_day_period.date,
                            duration: all_day_period.duration,
                            host: value.host,
                            all_day: value.all_day,
                            location_name:
                                spaces[0]?.display_name ||
                                spaces[0]?.name ||
                                '',
                            location_id: spaces[0]?.id || '',
                            zones: unique([
                                this._org.organisation.id,
                                this._org.region?.id,
                                this._org.building?.id,
                                ...(spaces[0]?.zones || []),
                            ]).filter((_) => !!_),
                            reset_state: has_time_changed,
                        },
                        assets,
                        changed_spaces.length > 0 || has_time_changed,
                    );
                    if (!requests) throw i18n('BOOKINGS.ASSETS_INVALID_ERROR');
                    await requests();
                } catch (e) {
                    await this._removeBookingAfterError(
                        !event.id,
                        created_event,
                        true,
                        e,
                    );
                }
            }
            if (payment) {
                await this._payments
                    .capture(
                        payment,
                        { type: 'event', id: created_event.id },
                        declined_ids,
                    )
                    .catch((e) =>
                        notifyError(
                            i18n('PAYMENTS.CAPTURE_FAILED', {
                                error: errorMessage(e) || e,
                            }),
                        ),
                    );
            }
            this.clearForm();
            sessionStorage.setItem(
                'PLACEOS.last_modified_event',
                JSON.stringify(created_event.toJSON()),
            );
            this.last_success.set(created_event);
            return created_event;
        } catch (e) {
            // Release the payment, as the new event is not saved
            const error = payment
                ? await this._payments.release(payment, e)
                : e;
            this.removeLoadingTag(Tags.PostBooking);
            if (isPermissionError(e)) this._clearSavedHostChange();
            throw error;
        }
    }

    /**
     * Ask the user to pay for the rooms and catering of a new event when
     * payments are enabled. Resolves `null` when the event has no price.
     * Throws when the user cancels. External catering is not charged, as the
     * driver cannot price it.
     */
    private async _takePayment(
        rooms: Space[],
        period: { date: number; duration: number },
    ): Promise<Payment | null> {
        if (!this._payments.can_checkout) return null;
        const catering = this._external_catering.enabled
            ? []
            : (this._model().catering || []).map((_) => new CateringOrder(_));
        const result = await this._payments.checkout({
            description: this._model().title || i18n('PAYMENTS.ROOM_BOOKING'),
            items: [
                ...bookingLineItems({
                    type: 'room',
                    date: period.date,
                    duration: period.duration,
                    resources: rooms.map((room) => ({
                        id: room.id,
                        name: room.display_name || room.name,
                        zone_id: room.level?.id,
                    })),
                }),
                ...cateringLineItems(catering, this._org.building?.id || ''),
            ],
        });
        if (result.status === 'cancelled') {
            throw i18n('PAYMENTS.PAYMENT_CANCELLED');
        }
        return result.status === 'paid' ? result.payment : null;
    }

    private _clearSavedHostChange() {
        const user = currentUser();
        if (!user) return;
        const host_data = {
            host: user.email,
            organiser: user,
            creator: user.email,
            calendar: user.email,
        };
        this._model.update((m) => ({ ...m, ...host_data }));
        const saved_form = JSON.parse(
            sessionStorage.getItem('PLACEOS.event_form') || '{}',
        );
        sessionStorage.setItem(
            'PLACEOS.event_form',
            JSON.stringify({ ...saved_form, ...host_data }),
        );
    }

    /** Throw when any of the spaces is booked for the period. */
    private _checkResourcesAvailable(
        spaces: Space[],
        date: number,
        duration: number,
        ignore?: string,
    ) {
        return checkSpacesAvailable(spaces, date, duration, {
            ignore,
            event: this._event(),
            book_internal: this.book_internal,
        });
    }

    private _resolveResourceResponses(
        requested: Space[],
        saved: Space[],
    ): Space[] {
        const require_saved_resource = requested.length > 1;
        return requested.map((space) => {
            const response = saved.find(
                (_) =>
                    (_.email && _.email === space.email) ||
                    (_.id && _.id === space.id),
            );
            return new Space({
                ...space,
                response_status:
                    response?.response_status ||
                    (response || !require_saved_resource
                        ? space.response_status
                        : 'declined'),
            });
        });
    }

    /**
     * Timezone to save with the event. With building timezones on, the
     * building of the event's rooms decides it before the active building.
     */
    private async _organiserTimezone(spaces: Space[], fallback: string) {
        if (
            spaces.length &&
            !multipleSpacesEnabled(this._settings) &&
            this._settings.get('app.events.use_building_timezone')
        ) {
            const [building] = await this._org.loadBuildingsForZones(
                spaces.map((space) => space.zones || []),
            );
            if (building?.timezone) return building.timezone;
        }
        return this.timezone || fallback;
    }

    /** Check the event instant against every selected building's local hours. */
    private _checkBuildingBookableHours(
        spaces: Space[],
        date: number,
        date_end: number,
        organiser_timezone: string,
    ) {
        return checkBuildingBookableHours(
            this._org,
            this._settings,
            spaces,
            date,
            date_end,
            organiser_timezone,
        );
    }

    /** Throw when the booking rules hide any of the spaces from the host. */
    private async _checkResourceRules(
        spaces: Space[],
        date: number,
        duration: number,
        host: string,
    ) {
        const user = await this._bookingRulesHost(host);
        // `checkSpaceRules` loads the rules of a building that has none here
        await this._whenSettled(this._booking_rules_resource);
        return checkSpaceRules(
            this._org,
            spaces,
            { date, duration, host: new User(user) },
            this.booking_rules(),
        );
    }

    /**
     * The user whose groups the booking rules check. Another host is read
     * from the engine users API, because only the engine user has the
     * PlaceOS groups that the rule conditions name.
     */
    private async _bookingRulesHost(host: string) {
        const current_user = currentUser();
        if (
            this._settings.get(
                'app.events.force_current_user_for_booking_rules',
            ) === true ||
            host === current_user.email
        ) {
            return current_user;
        }
        return users
            .show({ id: host })
            .then(orThrow)
            .catch(() => ({ email: host, name: host }));
    }

    /** Check for clashing events in a recurring event series. */
    private _checkRecurringClashes(event: CalendarEvent) {
        return checkRecurringClashes(event, this._settings, this._dialog);
    }

    /** Largest setup and breakdown times of the form, defaults and spaces. */
    private _overflowTimes(spaces: Space[]) {
        const default_oflow = this._overflow();
        let [setup, breakdown] = [
            this._model().setup_time || default_oflow.setup,
            this._model().breakdown_time || default_oflow.breakdown,
        ];
        for (const space of spaces) {
            const overflow = this._overflow(space.id);
            setup = Math.max(overflow.setup || 0, setup);
            breakdown = Math.max(overflow.breakdown || 0, breakdown);
        }
        return { setup, breakdown };
    }

    private async _performBooking(
        event: CalendarEvent,
        query: CalendarEventShowParams,
    ) {
        this._updateVisitorList(event.attendees);
        const old_system =
            event.old_system?.id ||
            event.old_system?.email ||
            event.resources[0]?.email;
        const system_id =
            event.system?.id ||
            event.system?.email ||
            event.resources[0]?.email;
        if (old_system !== system_id) {
            // A room attendee can carry the system ID or only the room email
            const old_room = [
                old_system,
                event.old_system?.email?.toLowerCase(),
            ];
            (event as any).attendees = event.attendees.filter(
                (_) =>
                    !old_room.includes(_.id) &&
                    !old_room.includes(_.email.toLowerCase()),
            );
        }
        return this.book_internal
            ? saveBooking(
                  newBookingFromCalendarEvent({
                      ...event.toJSON(),
                      // Native recurrence needs weekday indices and millisecond dates.
                      recurrence: event.recurrence,
                      status:
                          this._settings.get('app.bookings.no_approval') ===
                              true && currentUserCanApprove()
                              ? 'approved'
                              : 'tentative',
                  } as any),
              ).then((_) => newCalendarEventFromBooking(_))
            : saveEvent(event, query);
    }

    /** Snapshot the loaded event to detect edits that only add attendees. */
    private _setInitialEvent(value: EventFormValue) {
        this._initial_attendees = attendeeEmails(value);
        this._initial_event_details = eventDetailsKey(value);
    }

    private async _removeBookingAfterError(
        is_new: boolean,
        event: CalendarEvent,
        assets = false,
        e,
    ) {
        if (is_new) {
            // A native room booking is a staff-api booking, not an event
            await (event.from_bookings
                ? removeBooking(event.id)
                : removeEvent(
                      event.id,
                      event.resources.length
                          ? {
                                calendar:
                                    this._model().host || currentUser()?.email,
                                system_id: event.resources[0].id,
                            }
                          : {},
                  ));
            throw e?.status === 409
                ? i18n('BOOKINGS.ASSETS_CLASH_ERROR')
                : i18n('CALENDAR_EVENT.ASSETS_ERROR');
        } else if (assets) {
            throw i18n('CALENDAR_EVENT.ASSETS_PARTIAL_ERROR', {
                error: errorMessage(e) || e,
            });
        }
        this.removeLoadingTag(Tags.PostBooking);
        throw e;
    }

    private _updateVisitorList(attendees: User[]) {
        const visitors = attendees.filter((user) => user.is_external);
        if (!visitors?.length) return;
        const old_visitors: unknown[] =
            this._settings.get('visitor-invitees') || [];
        const emails = visitors.map((_) => _.email.toLowerCase());
        this._settings.saveUserSetting(
            'visitor-invitees',
            unique([
                ...old_visitors.filter(
                    (_) =>
                        typeof _ === 'string' &&
                        !emails.includes(_.split('|')[0].toLowerCase()),
                ),
                ...visitors.map(
                    (_) => `${_.email}|${_.name}|${_.organisation}`,
                ),
            ]),
        );
    }
}
