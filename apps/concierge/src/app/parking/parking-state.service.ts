import { Dialog } from '@angular/cdk/dialog';
import {
    computed,
    debounced,
    effect,
    inject,
    Injectable,
    resource,
    signal,
    untracked,
} from '@angular/core';
import type { ParkingFleetVehicle, ParkingUser } from '@placeos/assets';
import {
    deleteParkingFleetVehicle,
    deleteParkingSpace,
    deleteParkingUser,
    queryParkingFleetVehicles,
    queryParkingSpaces,
    queryParkingSpacesForZones,
    queryParkingUsers,
    saveParkingFleetVehicle,
    saveParkingSpace,
    saveParkingUser,
    toParkingFleetVehicle,
    toParkingUser,
} from '@placeos/assets';
import {
    approveBooking,
    approveBookingInstance,
    bookedResourceList,
    isParkingBlockout,
    parkingRequestStatus,
    queryPagedBookings,
    rejectBooking,
    rejectBookingInstance,
    removeBooking as removeBookingApi,
    saveBooking,
    updateBooking,
    updateBookingInstance,
} from '@placeos/bookings';
import {
    assetZones,
    AsyncHandler,
    Booking,
    csvToJson,
    currentUser,
    downloadFile,
    flatten,
    i18n,
    jsonEqual,
    jsonToCsv,
    loadTextFileFromInputEvent,
    notifyError,
    notifySuccess,
    OrganisationService,
    RecurrenceDays,
    setTimeInTimezone,
    SettingsService,
    unique,
    User,
} from '@placeos/common';
import { openConfirmModal, runBulkAction } from '@placeos/components';
import { type Asset } from '@placeos/ts-client';
import { type QueryResponse } from '@placeos/ts-client/compat';
import { UserPipe } from '@placeos/users';
import {
    addHours,
    endOfDay,
    endOfWeek,
    getUnixTime,
    startOfDay,
    startOfWeek,
} from 'date-fns';
import { lastValueFrom } from 'rxjs';
import { clearAssignedBooking } from '../ui/assigned-booking';
import { BookingHistoryModalComponent } from '../ui/booking-history-modal.component';
import { buildingDayEnd, buildingDayStart } from '../ui/building-time';
import { bulkRejectOptions } from '../ui/bulk-booking-actions';
import { confirmAction, errorText, saveFromModal } from '../ui/modal-actions';
import { ParkingAssignSpaceModalComponent } from './parking-assign-space-modal.component';
import {
    ParkingBlockoutModalComponent,
    ParkingBlockoutModalData,
} from './parking-blockout-modal.component';
import { ParkingBookingModalComponent } from './parking-booking-modal.component';
import { ParkingFleetModalComponent } from './parking-fleet-modal.component';
import { ParkingRequestModalComponent } from './parking-request-modal.component';
import { ParkingSpaceModalComponent } from './parking-space-modal.component';
import { ParkingUserModalComponent } from './parking-user-modal.component';

export type ParkingRequestFilter =
    | 'all'
    | 'bookings'
    | 'manual'
    | 'pending'
    | 'requests'
    | 'waitlist';

export interface ParkingOptions {
    date: number;
    period: 'day' | 'week';
    all_day?: boolean;
    duration?: number;
    search: string;
    zones: string[];
    request_filter: ParkingRequestFilter;
}

export type ParkingSpace = Asset;

export type { ParkingFleetVehicle, ParkingUser } from '@placeos/assets';

const USER_PIPE = new UserPipe();
const MAX_BOOKING_PAGES = 50;
/** Time in ms that a level space request stays usable by the spaces load */
const RECENT_SPACES_MAX_AGE = 30 * 1000;

function csvList(value: unknown): string[] {
    const list = Array.isArray(value)
        ? value
        : String(value || '').split(/[|,]/);
    return list.map((_) => String(_).trim()).filter(Boolean);
}

function csvString(value: unknown): string {
    return value === null || value === undefined ? '' : String(value).trim();
}

function csvBoolean(value: unknown): boolean {
    return value === true || csvString(value).toLowerCase() === 'true';
}

function stripParkingZones(space: Partial<ParkingSpace>) {
    const metadata = { ...space };
    Reflect.deleteProperty(metadata, 'zone_id');
    Reflect.deleteProperty(metadata, 'zones');
    return metadata;
}

@Injectable({
    providedIn: 'root',
})
export class ParkingStateService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);

    private readonly _options = signal<ParkingOptions>({
        date: Date.now(),
        period: 'day',
        all_day: true,
        duration: 60,
        search: '',
        zones: [],
        request_filter: 'all',
    });

    public get timezone() {
        return (this._settings.get('app.parking.use_building_timezone') ??
            this._settings.get('app.bookings.use_building_timezone'))
            ? this._org.building?.timezone
            : '';
    }

    /** Whether the organisation data has finished loading */
    public readonly org_initialised = this._org.initialised;
    /** True while cached org data is being replaced with the latest. */
    public readonly org_refreshing = this._org.refreshing;

    /** Currently applied filter/view options for the parking section */
    public readonly options = this._options.asReadonly();
    /** Selected view period for the parking section */
    public readonly period = computed(() => this._options().period);

    /** Reactive `app.use_region` setting, kept in sync on building/region overrides */
    private readonly _use_region = this._settings.signal('use_region', false);
    /** Reactive `app.parking.use_region` setting */
    private readonly _parking_use_region = this._settings.signal(
        'parking.use_region',
        false,
    );
    /**
     * Whether the parking pages list the levels and bookings of the active
     * region instead of the active building. `parking.use_region` turns this
     * on for parking only. `use_region` turns it on for the whole app.
     */
    public readonly use_region = computed(
        () => !!(this._use_region() || this._parking_use_region()),
    );

    /** List of available parking levels for the current building */
    public readonly levels = computed(() => {
        // Read `use_region` as a signal so the computed re-runs when building/region
        // overrides change it. Reading it non-reactively let this singleton computed
        // get stuck on the wrong branch and report no parking levels after load.
        const use_region = this.use_region();
        this._org.active_region();
        const bld = this._org.active_building();
        if (!bld) return [];
        const levels = this._org.levels.filter((_) =>
            _.tags.includes('parking'),
        );
        if (use_region) {
            const blds = this._org.buildingsForRegion();
            const bld_ids = blds.map((building) => building.id);
            return levels.filter((lvl) => bld_ids.includes(lvl.parent_id));
        }
        return levels.filter((lvl) => lvl.parent_id === bld.id);
    });

    /** Ids of the parking levels. Changes only when the ids change. */
    private readonly _level_ids = computed(
        () => this.levels().map((level) => level.id),
        { equal: jsonEqual },
    );
    /** Resource resolving which parking levels have bookable spaces */
    private readonly _bookable_levels_resource = resource({
        params: () => this._level_ids(),
        loader: async ({ params: level_ids, abortSignal }) => {
            this._recent_level_spaces.clear();
            const levels = untracked(this.levels).filter((level) =>
                level_ids.includes(level.id),
            );
            if (!levels.length) return [];
            const checks = await Promise.all(
                levels.map(async (level) => {
                    const request = queryParkingSpacesForZones([level.id], {
                        signal: abortSignal,
                    });
                    this._recent_level_spaces.set(level.id, {
                        at: Date.now(),
                        request,
                        signal: abortSignal,
                    });
                    const spaces = await request.catch(() => []);
                    return { level, has_bookable: spaces.length > 0 };
                }),
            );
            return checks
                .filter((item) => item.has_bookable)
                .map((item) => item.level);
        },
    });
    /**
     * Space requests that the bookable level check made for each level.
     * The spaces load uses each request one time if it is recent, so the
     * first load does not send the same requests again.
     */
    private readonly _recent_level_spaces = new Map<
        string,
        { at: number; request: Promise<Asset[]>; signal: AbortSignal }
    >();

    /** The recent space request of the level, if it is not cancelled */
    private _takeRecentLevelSpaces(zone_id: string) {
        const item = this._recent_level_spaces.get(zone_id);
        this._recent_level_spaces.delete(zone_id);
        return item &&
            !item.signal.aborted &&
            Date.now() - item.at < RECENT_SPACES_MAX_AGE
            ? item.request
            : undefined;
    }

    /** List of parking levels with parking space resources */
    public readonly bookable_levels = computed(
        () => this._bookable_levels_resource.value() ?? [],
    );

    /**
     * Params driving the parking space resource, debounced to coalesce changes.
     *
     * Only the resolved `zone_ids` are compared for equality so unrelated
     * option changes (e.g. `search` on each keystroke) don't trigger a reload.
     */
    private readonly _spaces_params = computed(
        () => {
            const levels = this.levels();
            const options = this._options();
            // No selection means all levels for the building.
            const zone_ids = options.zones.length
                ? options.zones
                : levels.map((lvl) => lvl.id);
            return zone_ids.length ? { zone_ids } : undefined;
        },
        {
            equal: (a, b) =>
                a === b ||
                (!!a && !!b && a.zone_ids.join() === b.zone_ids.join()),
        },
    );
    private readonly _spaces_params_debounced = debounced(
        this._spaces_params,
        300,
    );
    /** Resource resolving the parking spaces for the current selection */
    private readonly _spaces_resource = resource({
        params: () => this._spaces_params_debounced.value(),
        loader: async ({ params: { zone_ids }, abortSignal }) => {
            const lists = await Promise.all(
                zone_ids.map(
                    (id) =>
                        this._takeRecentLevelSpaces(id) ??
                        queryParkingSpacesForZones([id], {
                            signal: abortSignal,
                        }),
                ),
            );
            return flatten(lists).sort((a, b) =>
                (a.name || '').localeCompare(b.name || ''),
            );
        },
    });
    /** List of parking spaces for the current building/level */
    public readonly spaces = computed<ParkingSpace[]>(() =>
        // `value()` throws when the request failed
        this._spaces_resource.hasValue() ? this._spaces_resource.value() : [],
    );

    /**
     * Map of parking space `asset_id` -> bay identifier for booked spaces that
     * are not in `spaces`. Bookings can reference spaces on any level or
     * building, outside the selected zones. An empty value means the space
     * is loading or has no identifier.
     */
    private readonly _bay_identifiers = signal<Record<string, string>>({});

    constructor() {
        super();
        // Rebuild the bookings paging query whenever the options, building or
        // user list change. Debounced to collapse rapid updates.
        effect(() => {
            const params = this._bookings_params_debounced.value();
            if (!params) return;
            this._first_page = this._buildFirstPage(params.options, params.bld);
            this._loadPage(true);
        });
        // Resolve bay identifiers for booked spaces that `spaces` does not
        // have, so the bay column and search can show them. This uses one
        // parking space query for each level of these bookings, not one
        // asset request for each booking.
        effect(() => {
            // Wait for all booking pages and for `spaces`, which has the bays
            // of most bookings
            const pending =
                this._bookings_loading() ||
                this._spaces_resource.isLoading() ||
                (!!this._spaces_params() &&
                    this._spaces_resource.status() === 'idle');
            if (pending) return;
            const space_ids = new Set(this.spaces().map((space) => space.id));
            const known = untracked(this._bay_identifiers);
            const ids_by_level = new Map<string, Set<string>>();
            for (const { asset_id, zones } of this.bookings()) {
                if (
                    !asset_id ||
                    asset_id.startsWith('unallocated') ||
                    space_ids.has(asset_id) ||
                    asset_id in known
                ) {
                    continue;
                }
                const level_id = this._org.locationWithID(zones).level?.id;
                if (!level_id) continue;
                const ids = ids_by_level.get(level_id) || new Set<string>();
                ids_by_level.set(level_id, ids.add(asset_id));
            }
            for (const [level_id, ids] of ids_by_level) {
                // Mark the ids as known so later runs do not query them again
                this._setBayIdentifiers(ids, () => '');
                queryParkingSpacesForZones([level_id]).then(
                    (list) => {
                        const found = new Map(
                            list.map((space) => [
                                space.id,
                                space.identifier || '',
                            ]),
                        );
                        // Forget ids that are not found, so the next bookings
                        // load tries again
                        this._setBayIdentifiers(ids, (id) => found.get(id));
                    },
                    () => this._setBayIdentifiers(ids, () => undefined),
                );
            }
        });
    }

    /** Set or remove (`undefined`) the bay identifier of each id */
    private _setBayIdentifiers(
        ids: Set<string>,
        identifier: (id: string) => string | undefined,
    ) {
        this._bay_identifiers.update((current) => {
            const next = { ...current };
            for (const id of ids) {
                const value = identifier(id);
                if (value === undefined) delete next[id];
                else next[id] = value;
            }
            return next;
        });
    }

    /** Id of the active building. Changes only when the id changes. */
    private readonly _building_id = computed(
        () => this._org.active_building()?.id,
    );
    /** Resource resolving the parking users for the current building */
    private readonly _users_resource = resource({
        params: () => {
            const building = this._building_id();
            return building ? { building } : undefined;
        },
        loader: ({ params: { building }, abortSignal }) =>
            queryParkingUsers(building, { signal: abortSignal }),
    });
    /** List of parking users for the current building */
    public readonly users = computed<ParkingUser[]>(
        () => this._users_resource.value() ?? [],
    );

    /** Resource resolving the fleet vehicles for the current building */
    private readonly _fleet_resource = resource({
        params: () => {
            const building = this._building_id();
            return building ? { building } : undefined;
        },
        loader: ({ params: { building }, abortSignal }) =>
            queryParkingFleetVehicles(building, { signal: abortSignal }),
    });
    /** List of fleet vehicles for the current building */
    public readonly fleet_vehicles = computed<ParkingFleetVehicle[]>(
        () => this._fleet_resource.value() ?? [],
    );

    /**
     * Params driving the bookings resource, debounced to coalesce changes.
     *
     * Only the fields the loader actually queries on are compared for
     * equality, so client-side concerns like `search` don't trigger a server
     * reload (and the table flicker that comes with it).
     */
    private readonly _bookings_params = computed(
        () => {
            const bld = this._org.active_building();
            const users = this._users_resource.value();
            return bld?.id && users
                ? {
                      bld,
                      options: this._options(),
                      users,
                      use_region: this.use_region(),
                  }
                : undefined;
        },
        {
            equal: (a, b) =>
                a === b ||
                (!!a &&
                    !!b &&
                    a.bld.id === b.bld.id &&
                    a.users === b.users &&
                    a.use_region === b.use_region &&
                    a.options.date === b.options.date &&
                    a.options.period === b.options.period &&
                    a.options.zones.join() === b.options.zones.join()),
        },
    );
    private readonly _bookings_params_debounced = debounced(
        this._bookings_params,
        500,
    );
    /** Accumulated paged parking bookings for the current selection */
    private readonly _bookings_state = signal<{
        list: Booking[];
        total: number;
        has_next: boolean;
    }>({ list: [], total: 0, has_next: false });
    /** Query for the first page of bookings for the active options */
    private _first_page:
        | ((signal: AbortSignal) => QueryResponse<Booking>)
        | null = null;
    /** Query for the next page of bookings. Uses the signal of the first page. */
    private _next_page_fn: (() => QueryResponse<Booking> | null) | null = null;
    /** Token used to discard responses from superseded page loads */
    private _load_token = 0;
    /** Cancels the page requests of the last first page load */
    private _page_controller: AbortController | null = null;
    private readonly _bookings_loading = signal(false);
    private readonly _load_error = signal(false);
    /** Whether the latest load of bookings failed */
    public readonly load_error = this._load_error.asReadonly();
    /** Time the booking list last finished loading from the server */
    private readonly _last_updated = signal(0);
    public readonly last_updated = this._last_updated.asReadonly();
    public readonly has_more_pages = computed(
        () => this._bookings_state().has_next,
    );
    /**
     * List of parking bookings for the current building/level. The previously
     * loaded list stays visible while a new first page is loading (polling,
     * filter/date change, etc.) instead of momentarily collapsing to `[]` and
     * flickering the table.
     */
    public readonly bookings = computed(() => this._bookings_state().list);

    /** Append the next page of bookings. Resolves when the page loads. */
    public nextPage() {
        return this._loadPage(false);
    }

    /** Reload the first page of bookings for the active options */
    public refresh() {
        this._loadPage(true);
    }

    /**
     * Reload the bookings of an earlier visit to the page. Does nothing on
     * the first visit, because the filters load the bookings then.
     */
    public refreshLoaded() {
        if (this._last_updated()) this.refresh();
    }

    /** Build the first page query function for the given options */
    private _buildFirstPage(
        options: ParkingOptions,
        bld: { id?: string },
    ): (signal: AbortSignal) => QueryResponse<Booking> {
        const week_start = this._settings.get('app.week_start') || 0;
        const range_start =
            options.period === 'week'
                ? startOfWeek(options.date, { weekStartsOn: week_start })
                : startOfDay(options.date);
        const range_end =
            options.period === 'week'
                ? endOfWeek(options.date, { weekStartsOn: week_start })
                : endOfDay(options.date);
        const period_start = buildingDayStart(range_start, this.timezone);
        const period_end = buildingDayEnd(range_end, this.timezone);
        return (signal) =>
            queryPagedBookings(
                {
                    period_start: getUnixTime(period_start),
                    period_end: getUnixTime(period_end),
                    type: 'parking',
                    zones: this._bookingQueryZone(options, bld),
                    include_checked_out: true,
                    include_deleted: true,
                    limit: 200,
                },
                { signal },
            );
    }

    /**
     * Load pages of parking bookings, either resetting the list or appending
     * to it, until the API has no more pages. Stops if a newer load starts.
     *
     * The list is published after pages 1, 2, 4, 8... and after the last
     * page. The first page shows quickly, and the total work to rebuild the
     * list stays below twice the work for the full list. Publishing after
     * each page of 25 would rebuild the list 25 times.
     *
     * A reset cancels the requests of the last reset and its next pages.
     */
    private async _loadPage(reset: boolean) {
        if (reset) {
            this._page_controller?.abort();
            this._page_controller = new AbortController();
        }
        const controller = this._page_controller;
        const first_page = this._first_page;
        let fetch = reset
            ? first_page && (() => first_page(controller.signal))
            : this._next_page_fn;
        if (!fetch) {
            if (reset) {
                this._bookings_state.set({
                    list: [],
                    total: 0,
                    has_next: false,
                });
            }
            return;
        }
        const token = ++this._load_token;
        this._bookings_loading.set(true);
        const users = new Map<string, ParkingUser>();
        for (const user of this._users_resource.value() || []) {
            const email = user.email?.toLowerCase();
            if (email && !users.has(email)) users.set(email, user);
        }
        let list = reset ? [] : this._bookings_state().list;
        for (
            let page_count = 1;
            page_count <= MAX_BOOKING_PAGES;
            page_count++
        ) {
            let failed = false;
            const resp = await Promise.resolve(fetch()).catch(() => {
                failed = true;
                return { data: [], total: 0, next: null };
            });
            if (token !== this._load_token) return;
            this._load_error.set(failed);
            const { data = [], total = 0, next = null } = resp || {};
            for (const booking of data) {
                const user = users.get(booking.user_email?.toLowerCase());
                if (user) {
                    booking.extension_data.plate_number =
                        booking.extension_data.plate_number ||
                        user.plate_number;
                }
            }
            list = list.concat(data);
            const has_next =
                data.length > 0 &&
                !!next &&
                page_count < MAX_BOOKING_PAGES &&
                (!total || list.length < total);
            this._next_page_fn = has_next ? next : null;
            const is_power_of_two = (page_count & (page_count - 1)) === 0;
            if (!has_next || is_power_of_two) {
                this._bookings_state.set({ list, total, has_next });
            }
            if (!has_next) break;
            fetch = next;
        }
        this._bookings_loading.set(false);
        this._last_updated.set(Date.now());
    }

    /** List of loading state tokens for the active parking resources */
    public readonly loading = computed(() => {
        const list: string[] = [];
        if (this._spaces_resource.isLoading()) list.push('spaces');
        if (this._users_resource.isLoading()) list.push('users');
        if (this._fleet_resource.isLoading()) list.push('fleet');
        if (
            this._bookings_loading() ||
            this._bookings_params_debounced.isLoading()
        )
            list.push('[BOOKINGS]');
        return list;
    });

    public get week_start(): 0 | 1 | 2 | 3 | 4 | 5 | 6 {
        return this._settings.get('app.week_start') || 0;
    }

    public get show_waitlist() {
        return this._settings.get('app.parking.show_waitlist') !== false;
    }

    public setOptions(options: Partial<ParkingOptions>) {
        this._options.update((current) => ({ ...current, ...options }));
    }

    public setPeriod(period: 'day' | 'week') {
        this.setOptions({ period });
    }

    /**
     * Reload all parking data resources after a mutation. The new users list
     * reloads the bookings, so this does not reload them a second time.
     */
    private _reloadResources() {
        this._spaces_resource.reload();
        this._users_resource.reload();
        this._fleet_resource.reload();
    }

    private _bookingQueryZone(options: ParkingOptions, bld?: { id?: string }) {
        const allow_level_filter =
            options.request_filter === 'all' ||
            options.request_filter === 'bookings';
        if (allow_level_filter && options.zones?.length) {
            return options.zones.join(',');
        }
        return (this.use_region() ? this._org.region?.id : '') || bld?.id;
    }

    public isRequest(booking: Booking) {
        return !!booking.asset_id?.startsWith('unallocated');
    }

    public canApproveBooking(
        booking: Booking,
        user_groups = currentUser()?.groups || [],
    ) {
        const approver_group = booking.extension_data?.approver_group;
        return !approver_group || user_groups.includes(approver_group);
    }

    public isManualRequest(booking: Booking) {
        return (
            booking.status === 'tentative' &&
            parkingRequestStatus(booking) === 'approval_required'
        );
    }

    public isWaitlisted(booking: Booking) {
        return (
            booking.status === 'tentative' &&
            parkingRequestStatus(booking) === 'waitlist'
        );
    }

    /**
     * Whether the current user can see parking requests. Needs the
     * `app.parking.show_requests` setting. Admins can always see them. Other
     * users must be in a `parking-requests` feature group, when that list
     * has groups.
     */
    public get can_view_requests(): boolean {
        if (!this._settings.get('app.parking.show_requests')) return false;
        const feature_groups = this._settings.get('app.feature_groups') || {};
        const request_groups: string[] =
            feature_groups['parking-requests'] || [];
        const admin_group = this._settings.get('app.admin_group') || 'admin';
        const groups = currentUser()?.groups || [];
        return (
            groups.includes(admin_group) ||
            groups.includes('placeos_admin') ||
            groups.includes('placeos_support') ||
            !request_groups.length ||
            groups.some((grp) => request_groups.includes(grp))
        );
    }

    public filterEventList(list: Booking[], filter_type: ParkingRequestFilter) {
        const show_requests = !!this._settings.get('app.parking.show_requests');
        const visible_list = show_requests
            ? list
            : list.filter((booking) => !this.isRequest(booking));
        if (filter_type === 'bookings') {
            return visible_list.filter((booking) => !this.isRequest(booking));
        }
        if (filter_type === 'requests') {
            return visible_list.filter((booking) => this.isRequest(booking));
        }
        if (filter_type === 'manual') {
            return visible_list.filter(
                (booking) =>
                    this.isManualRequest(booking) &&
                    booking.status === 'tentative',
            );
        }
        if (filter_type === 'waitlist') {
            return this.show_waitlist
                ? visible_list.filter((booking) => this.isWaitlisted(booking))
                : visible_list.filter((booking) => this.isRequest(booking));
        }
        if (filter_type === 'pending') {
            return visible_list.filter(
                (booking) =>
                    this.isRequest(booking) &&
                    booking.status === 'tentative' &&
                    (!this.show_waitlist || !this.isWaitlisted(booking)),
            );
        }
        return visible_list;
    }

    public filterEventSearch(list: Booking[], search = '') {
        const search_term = search.toLowerCase();
        if (!search_term) return list;
        const spaces = this.spaces();
        const use_region = this.use_region();
        return list.filter(
            (booking) =>
                booking.user_name?.toLowerCase().includes(search_term) ||
                booking.user_email?.toLowerCase().includes(search_term) ||
                booking.booked_by_name?.toLowerCase().includes(search_term) ||
                booking.booked_by_email?.toLowerCase().includes(search_term) ||
                booking.asset_name?.toLowerCase().includes(search_term) ||
                (!this.isRequest(booking) &&
                    booking.asset_id?.toLowerCase().includes(search_term)) ||
                booking.extension_data?.plate_number
                    ?.toLowerCase()
                    .includes(search_term) ||
                this.bayNumber(booking, spaces)
                    ?.toLowerCase()
                    .includes(search_term) ||
                (use_region &&
                    this.bookingLocation(booking)
                        .location.toLowerCase()
                        .includes(search_term)),
        );
    }

    /** Use the space ID if the bay identifier is unavailable. */
    public bayNumber(booking: Booking, spaces = this.spaces()) {
        const asset_id = booking?.asset_id;
        if (!asset_id || asset_id.startsWith('unallocated')) return '';
        const resolved = this._bay_identifiers()[asset_id];
        if (resolved) return resolved;
        const space = spaces.find((_) => _.id === asset_id);
        return space?.identifier || asset_id;
    }

    /**
     * Building and level names of a booking, for the location column of the
     * region booking list. `location` joins the two names so the table can
     * sort and search by it.
     */
    public bookingLocation(booking: Booking) {
        const { building, level } = this._org.locationWithID(booking.zones);
        const building_name = building?.display_name || building?.name || '';
        const level_name = level?.display_name || level?.name || '';
        return {
            building_name,
            level_name,
            location: [building_name, level_name].filter(Boolean).join(' '),
        };
    }

    public activeBookings(list: Booking[]) {
        return list.filter((booking) => !this.isRequest(booking));
    }

    /** Download current parking spaces as a CSV file */
    public async downloadSpacesCSV() {
        const spaces = this.spaces();
        const rows = spaces.map((space) => ({
            id: space.id || '',
            identifier: space.identifier || '',
            map_id: space.map_id || '',
            assigned_to: space.assigned_to || '',
            assigned_name: space.assigned_name || '',
            bookable: space.bookable ?? false,
            place_groups: (space.place_groups || []).join('|'),
            features: (space.features || []).join('|'),
            notes: space.notes || '',
        }));
        if (!rows.length) {
            // Download an empty template with headers
            rows.push({
                id: '',
                identifier: '',
                map_id: '',
                assigned_to: '',
                assigned_name: '',
                bookable: false,
                place_groups: '',
                features: '',
                notes: '',
            });
        }
        const csv = jsonToCsv(rows);
        downloadFile('parking-spaces.csv', csv);
    }

    /** Upload a CSV file to create or update parking spaces */
    public async uploadSpacesCSV(event: InputEvent) {
        const data = await loadTextFileFromInputEvent(event).catch(([m, e]) => {
            notifyError(m);
            throw e;
        });
        try {
            // Skip blank lines, such as a trailing newline.
            const rows = (csvToJson(data) || []).filter((row) =>
                Object.values(row).some((value) => csvString(value)),
            );
            if (!rows.length) {
                notifyError(i18n('APP.CONCIERGE.PARKING_CSV_EMPTY'));
                return;
            }
            const zone_id = this._options().zones[0] || '';
            // New spaces (rows without an id) need a level to be created on,
            // so require a specific level selection for them.
            const has_new_spaces = rows.some((row) => !csvString(row.id));
            if (has_new_spaces && !zone_id) {
                notifyError(i18n('APP.CONCIERGE.PARKING_CSV_NO_ZONE'));
                return;
            }
            // New spaces get the same zones as spaces created in the modal.
            const zones = assetZones(this._org, zone_id);
            let success_count = 0;
            let error_count = 0;
            const saved_spaces: Asset[] = [];
            const loaded_spaces = new Map(
                this.spaces().map((space) => [space.id, space]),
            );
            for (const row of rows) {
                try {
                    // updated spaces keep their level, refresh their zone path
                    const existing = loaded_spaces.get(csvString(row.id));
                    const space_data: Partial<ParkingSpace> = {
                        ...(csvString(row.id) ? { id: csvString(row.id) } : {}),
                        identifier: csvString(row.identifier),
                        map_id: csvString(row.map_id),
                        assigned_to: csvString(row.assigned_to),
                        assigned_name: csvString(row.assigned_name),
                        bookable: csvBoolean(row.bookable),
                        place_groups: csvList(row.place_groups),
                        features: csvList(row.features),
                        notes: csvString(row.notes),
                        ...(!csvString(row.id) ? { zone_id, zones } : {}),
                        ...(existing?.zone_id
                            ? { zones: assetZones(this._org, existing.zone_id) }
                            : {}),
                    };
                    if (space_data.assigned_to) {
                        await this._checkAssignedParkingLimit(
                            space_data.assigned_to,
                            space_data.id,
                        );
                    }
                    saved_spaces.push(await saveParkingSpace(space_data));
                    success_count++;
                } catch (e) {
                    console.error('Failed to save parking space row:', row, e);
                    error_count++;
                }
            }
            if (error_count > 0) {
                notifyError(
                    i18n('APP.CONCIERGE.PARKING_CSV_SAVE_ERROR', {
                        count: error_count,
                    }),
                );
            }
            if (success_count > 0) {
                notifySuccess(
                    i18n('APP.CONCIERGE.PARKING_CSV_SAVE_SUCCESS', {
                        count: success_count,
                    }),
                );
            }
            this._reloadResources();
            this._upsertSpaces(saved_spaces);
        } catch (e) {
            console.error('CSV parsing error:', e);
            notifyError(i18n('APP.CONCIERGE.PARKING_CSV_PARSE_ERROR'));
        }
    }

    /** Add or update a space in the available list */
    public async editSpace(space: ParkingSpace = {} as any) {
        const levels = this.levels();
        const zone_id =
            space.zone_id || this._options().zones[0] || levels[0]?.id || '';
        const ref = this._dialog.open(ParkingSpaceModalComponent, {
            data: { space, levels, zone_id },
        });
        await saveFromModal(ref, async (state) => {
            // Existing spaces stay on their current level. New spaces use the
            // level selected in the modal.
            const selected_zone_id =
                space.zone_id || state.metadata.zone_id || zone_id;
            const asset_data: Partial<ParkingSpace> = {
                ...stripParkingZones(state.metadata),
                id: state.metadata.id || undefined,
            };
            if (
                asset_data.assigned_to &&
                (space.assigned_to !== asset_data.assigned_to ||
                    space.id !== asset_data.id)
            ) {
                try {
                    await this._checkAssignedParkingLimit(
                        asset_data.assigned_to,
                        space.id,
                    );
                } catch (error) {
                    notifyError(
                        error instanceof Error ? error.message : `${error}`,
                    );
                    throw error;
                }
            }
            const original_space_data = stripParkingZones(space);
            let recreate = false;
            if (
                space.assigned_to &&
                (space.assigned_to !== asset_data.assigned_to ||
                    space.id !== asset_data.id)
            ) {
                try {
                    await this._clearAssignedBooking(space);
                } catch (e) {
                    notifyError(
                        i18n('APP.CONCIERGE.PARKING_ASSIGN_SPACE_ERROR', {
                            error: errorText(e),
                        }),
                    );
                    throw e;
                }
                recreate = true;
            }
            const zones = assetZones(this._org, selected_zone_id);
            const saved = await saveParkingSpace(
                space.id
                    ? { ...asset_data, zones }
                    : { ...asset_data, zone_id: selected_zone_id, zones },
            ).catch((e) => {
                notifyError(
                    i18n('APP.CONCIERGE.PARKING_ASSIGN_SPACE_ERROR', {
                        error: errorText(e),
                    }),
                );
                throw e;
            });
            if (
                (space.assigned_to !== asset_data.assigned_to || recreate) &&
                asset_data.assigned_to
            ) {
                await saveBooking(
                    await this._createAssignedParkingBooking(
                        saved,
                        asset_data.assigned_to,
                        zones,
                    ),
                ).catch(async (e) => {
                    if (space.id) {
                        await saveParkingSpace(original_space_data);
                    } else if (saved.id) {
                        await deleteParkingSpace(saved.id);
                    }
                    if (recreate) {
                        await this._restoreAssignedBooking(space).catch(
                            (restore_err) =>
                                console.error(
                                    'Failed to restore assigned parking booking during rollback',
                                    restore_err,
                                ),
                        );
                    }
                    notifyError(
                        i18n('APP.CONCIERGE.PARKING_ASSIGN_SPACE_ERROR', {
                            error: errorText(e),
                        }),
                    );
                    throw e;
                });
            }
            this._reloadResources();
            this._upsertSpaces([saved]);
        });
    }

    /** Remove the given space from the available list */
    public async removeSpace(space: ParkingSpace) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: 'Remove Parking Space',
                content: `Are you sure you wish to remove the parking space "${space.name}"?`,
                icon: { content: 'delete' },
            },
            {
                loading: 'Removing parking space...',
                action: async () => {
                    await this._clearAssignedBooking(space);
                    await deleteParkingSpace(space.id);
                },
                error: (e) => `Failed to remove parking space. ${errorText(e)}`,
            },
        );
        if (removed) this._reloadResources();
    }

    /** Add or update a user in the available list */
    public async editUser(user?: ParkingUser) {
        const ref = this._dialog.open(ParkingUserModalComponent, {
            data: user,
        });
        await saveFromModal(ref, async (state) => {
            const new_user = {
                ...state.metadata,
                id: state.metadata.id || undefined,
            };
            if ('user' in new_user) delete new_user.user;
            const saved = await saveParkingUser(
                new_user,
                this._org.building.id,
            ).catch((e) => {
                notifyError(`Failed to save parking user. ${errorText(e)}`);
                throw e;
            });
            this._reloadResources();
            this._upsertUser(toParkingUser(saved));
        });
    }

    /** Remove the given user from the available list */
    public async removeUser(user: ParkingUser) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: i18n('APP.CONCIERGE.PARKING_USER_REMOVE'),
                content: i18n('APP.CONCIERGE.PARKING_USER_REMOVE_MSG', {
                    name: user.name,
                }),
                icon: { content: 'delete' },
            },
            {
                loading: i18n('APP.CONCIERGE.PARKING_USER_REMOVE_LOADING'),
                action: () => deleteParkingUser(user.id),
                error: (e) =>
                    i18n('APP.CONCIERGE.PARKING_USER_REMOVE_ERROR', {
                        error: errorText(e),
                    }),
            },
        );
        if (!removed) return;
        notifySuccess(i18n('APP.CONCIERGE.PARKING_USER_REMOVE_SUCCESS'));
        this._reloadResources();
    }

    /** Add or update a fleet vehicle in the available list */
    public async editFleetVehicle(vehicle?: ParkingFleetVehicle) {
        const ref = this._dialog.open(ParkingFleetModalComponent, {
            data: vehicle,
        });
        await saveFromModal(ref, async (state) => {
            const new_vehicle = {
                ...state.metadata,
                id: state.metadata.id || undefined,
            };
            const saved = await saveParkingFleetVehicle(
                new_vehicle,
                this._org.building.id,
            ).catch((e) => {
                notifyError(`Failed to save fleet vehicle. ${errorText(e)}`);
                throw e;
            });
            this._upsertFleetVehicle(toParkingFleetVehicle(saved));
        });
    }

    /** Remove the given fleet vehicle from the available list */
    public async removeFleetVehicle(vehicle: ParkingFleetVehicle) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: i18n('APP.CONCIERGE.PARKING_FLEET_REMOVE'),
                content: i18n('APP.CONCIERGE.PARKING_FLEET_REMOVE_MSG', {
                    name: vehicle.name,
                }),
                icon: { content: 'delete' },
            },
            {
                loading: i18n('APP.CONCIERGE.PARKING_FLEET_REMOVE_LOADING'),
                action: () => deleteParkingFleetVehicle(vehicle.id),
                error: (e) =>
                    i18n('APP.CONCIERGE.PARKING_FLEET_REMOVE_ERROR', {
                        error: errorText(e),
                    }),
            },
        );
        if (!removed) return;
        notifySuccess(i18n('APP.CONCIERGE.PARKING_FLEET_REMOVE_SUCCESS'));
        this._removeFleetVehicleFromList(vehicle.id);
    }

    public async editReservation(
        reservation?: Booking,
        {
            parent_id,
            user,
            link_id,
            date,
            space,
            allow_time_changes,
            external_user,
        }: {
            parent_id?: string;
            user?: User;
            link_id?: string;
            date?: number;
            space?: ParkingSpace;
            allow_time_changes?: boolean;
            external_user?: boolean;
        } = {},
    ) {
        if (isParkingBlockout(reservation)) {
            const saved = await this.blockBay(reservation);
            return saved ? reservation.id : '';
        }
        if (reservation?.asset_id?.startsWith('unallocated')) {
            return new Promise<string>((resolve) => {
                const ref = this._dialog.open<string>(
                    ParkingRequestModalComponent,
                    {
                        data: { booking: reservation, date },
                    },
                );
                ref.closed.subscribe((id) => {
                    resolve(id);
                    if (id) this._reloadResources();
                    else this.refresh();
                });
            });
        }
        const levels = this.levels();
        const spaces = this.spaces();
        if (!space && reservation?.asset_id) {
            space = spaces.find((_) => _.id === reservation.asset_id);
        }
        return new Promise<string>((resolve) => {
            const ref = this._dialog.open<string>(
                ParkingBookingModalComponent,
                {
                    data: {
                        parent_id,
                        booking: reservation,
                        user,
                        link_id,
                        date,
                        level: levels[0],
                        space,
                        allow_time_changes,
                        external_user,
                    },
                },
            );
            ref.closed.subscribe((id) => {
                resolve(id);
                this.refresh();
            });
        });
    }

    /**
     * Open the modal that blocks out a bay. Give a blockout booking to edit
     * it. Resolves `true` after a save.
     */
    public async blockBay(blockout?: Booking) {
        const ref = this._dialog.open<
            boolean,
            ParkingBlockoutModalData,
            ParkingBlockoutModalComponent
        >(ParkingBlockoutModalComponent, { data: { booking: blockout } });
        const saved = !!(await lastValueFrom(ref.closed));
        if (saved) this.refresh();
        return saved;
    }

    public viewBookingHistory(booking: Booking) {
        if (!booking) return;
        this._dialog.open(BookingHistoryModalComponent, {
            data: { booking },
            width: '32rem',
            maxWidth: '100vw',
        });
    }

    public requestParking(date?: number) {
        return new Promise<string>((resolve) => {
            const ref = this._dialog.open<string>(
                ParkingRequestModalComponent,
                {
                    data: { date },
                },
            );
            ref.closed.subscribe((id) => {
                resolve(id);
                if (id) this._reloadResources();
            });
        });
    }

    public async approveBooking(booking: Booking, series = false) {
        try {
            await this._approveBooking(booking, series);
        } catch (error) {
            notifyError(
                i18n('APP.CONCIERGE.PARKING_APPROVE_ERROR', {
                    error: error?.message || error?.error || error,
                }),
            );
            return;
        }
        notifySuccess(i18n('APP.CONCIERGE.PARKING_APPROVE_SUCCESS'));
        this._reloadResources();
    }

    public async rejectBooking(booking: Booking, series = false) {
        try {
            await this._rejectBooking(booking, series);
        } catch (error) {
            notifyError(i18n('APP.CONCIERGE.PARKING_DECLINE_ERROR', { error }));
            return;
        }
        notifySuccess(i18n('APP.CONCIERGE.PARKING_DECLINE_SUCCESS'));
        this._reloadResources();
    }

    /**
     * Approve or reject several bookings. Asks before it rejects.
     * @returns `false` if the user cancelled
     */
    public async setBookingsApproval(bookings: Booking[], approve: boolean) {
        const options = approve
            ? {}
            : bulkRejectOptions(bookings.length, this._dialog);
        // Space assignment picks the first free space, so approve one at a
        // time to stop two requests getting the same space
        const assigns_space = this._settings.get(
            'app.parking.assign_space_on_approve',
        );
        const failed = await runBulkAction(
            bookings,
            (booking) =>
                approve
                    ? this._approveBooking(booking)
                    : this._rejectBooking(booking),
            {
                ...options,
                concurrency: approve && assigns_space ? 1 : undefined,
            },
        );
        if (failed === null) return false;
        this._reloadResources();
        return true;
    }

    /** Approve a booking. Assigns a space first when the settings ask for it. */
    private async _approveBooking(booking: Booking, series = false) {
        if (
            !series &&
            this._settings.get('app.parking.assign_space_on_approve') &&
            this.isRequest(booking)
        ) {
            await this._assignSpaceForApproval(booking);
        }
        const booking_id = series
            ? booking.parent_id || booking.id
            : booking.id;
        await (!series && booking.instance
            ? approveBookingInstance(booking_id, booking.instance)
            : approveBooking(booking_id));
    }

    private async _rejectBooking(booking: Booking, series = false) {
        const booking_id = series
            ? booking.parent_id || booking.id
            : booking.id;
        await (!series && booking.instance
            ? rejectBookingInstance(booking_id, booking.instance)
            : rejectBooking(booking_id));
    }

    public async assignSpace(booking: Booking) {
        const ref = this._dialog.open(ParkingAssignSpaceModalComponent, {
            data: { booking },
        });
        const result = await ref.closed.toPromise();
        if (result) this._reloadResources();
    }

    private async _assignSpaceForApproval(booking: Booking) {
        const building = this._org.building;
        const levels = this._org
            .levelsForBuilding(building)
            .filter((level) => level.tags.includes('parking'));
        if (!building?.id || !levels.length) {
            throw i18n('APP.CONCIERGE.PARKING_ASSIGN_SPACE_EMPTY');
        }
        const [booked_ids, level_spaces] = await Promise.all([
            bookedResourceList({
                period_start: getUnixTime(startOfDay(booking.date)),
                period_end: getUnixTime(endOfDay(booking.date)),
                type: 'parking',
                zones: building.id,
            }),
            Promise.all(levels.map((level) => queryParkingSpaces(level.id))),
        ]);
        const booked_resource_ids = new Set(booked_ids);
        const available_space = level_spaces
            .flat()
            .find(
                (space) =>
                    !booked_resource_ids.has(space.id) &&
                    !space.assigned_to &&
                    space.bookable !== false,
            );
        if (!available_space) {
            throw i18n('APP.CONCIERGE.PARKING_ASSIGN_SPACE_EMPTY');
        }
        const level = levels.find(
            (item) => item.id === available_space.zone_id,
        );
        const asset_name = available_space.name || available_space.id;
        const patch = {
            asset_id: available_space.id,
            asset_name,
            zones: level
                ? unique([
                      this._org.organisation.id,
                      this._org.region?.id,
                      level.parent_id,
                      level.id,
                  ]).filter((_) => _)
                : booking.zones,
            extension_data: {
                ...booking.extension_data,
                asset_name,
            },
        } as Partial<Booking>;
        await (booking.instance
            ? updateBookingInstance(
                  booking.id,
                  booking.instance || booking.booking_start,
                  patch,
              )
            : updateBooking(booking.id, patch));
    }

    public async removeBooking(booking: Booking) {
        const details = await openConfirmModal(
            {
                title: i18n('BOOKINGS.ACTION_DELETE'),
                content: i18n('APP.CONCIERGE.BOOKING_REMOVE_MSG', {
                    name:
                        booking.asset_name ||
                        booking.user_name ||
                        booking.user_email ||
                        booking.id,
                    time: new Date(booking.date).toLocaleString(),
                }),
                icon: { class: 'material-symbols-rounded', content: 'delete' },
            },
            this._dialog,
        );
        if (details?.reason !== 'done') return;
        details.loading(i18n('BOOKINGS.REMOVE_LOADING'));
        // A blockout is one period, so removing a day removes all of it
        const query =
            booking.instance && !isParkingBlockout(booking)
                ? { instance: true, start_time: booking.instance }
                : {};
        await removeBookingApi(booking.id, query).catch((e) => {
            notifyError(
                i18n('BOOKINGS.REMOVE_ERROR', {
                    error: errorText(e),
                }),
            );
            details.close();
            throw e;
        });
        details.close();
        notifySuccess(i18n('BOOKINGS.REMOVE_SUCCESS'));
        this._reloadResources();
    }

    private async _checkAssignedParkingLimit(
        user_email: string,
        current_space_id?: string,
    ) {
        const max_assigned_count = Math.max(
            Number(this._settings.get('app.parking.max_assigned_count')) || 0,
            0,
        );
        if (!max_assigned_count || !user_email) return;
        const level_ids = this._org
            .levelsForBuilding(this._org.building)
            .filter((level) => level.tags.includes('parking'))
            .map((level) => level.id);
        if (!level_ids.length) return;
        const email = user_email.toLowerCase();
        const assigned_count = (
            await queryParkingSpacesForZones(level_ids).catch(() => [])
        ).filter(
            (space) =>
                space.id !== current_space_id &&
                space.assigned_to?.toLowerCase() === email,
        ).length;
        if (assigned_count >= max_assigned_count) {
            const key = 'APP.CONCIERGE.PARKING_ASSIGN_LIMIT_ERROR';
            const message = i18n(
                key,
                { count: max_assigned_count },
                max_assigned_count,
            );
            throw !message || message === key
                ? `Users can only have ${max_assigned_count} assigned parking space${max_assigned_count === 1 ? '' : 's'} at a time.`
                : message;
        }
    }

    private _clearAssignedBooking(resource: ParkingSpace) {
        return clearAssignedBooking(
            'parking',
            resource.id,
            resource.assigned_to,
        );
    }

    private async _restoreAssignedBooking(resource: ParkingSpace) {
        if (!resource.assigned_to) return;
        await saveBooking(
            await this._createAssignedParkingBooking(
                resource,
                resource.assigned_to,
                unique([...(resource.zones || [])]).filter((_) => _),
            ),
        );
    }

    private async _createAssignedParkingBooking(
        resource: Partial<ParkingSpace>,
        user_email: string,
        zones: string[],
    ) {
        const users = this.users();
        const user = users.find((_) => _.email === user_email);
        const user_details = await USER_PIPE.transform(user_email);
        const timezone = this.timezone;
        const date = setTimeInTimezone(Date.now(), 1, 0, timezone);
        const asset_name = resource.name || resource.identifier || resource.id;
        return new Booking({
            user_id: user_details.id || user_email,
            user_email,
            user_name: user_details.name,
            booking_start: getUnixTime(date),
            booking_end: getUnixTime(addHours(date, 22)),
            type: 'parking',
            booking_type: 'parking',
            asset_id: resource.id,
            asset_name,
            recurrence_type: 'daily',
            recurrence_days:
                RecurrenceDays.MONDAY |
                RecurrenceDays.TUESDAY |
                RecurrenceDays.WEDNESDAY |
                RecurrenceDays.THURSDAY |
                RecurrenceDays.FRIDAY,
            zones,
            extension_data: {
                asset_name,
                is_assigned: true,
                plate_number: user?.plate_number || '',
            },
        });
    }

    /**
     * Add or replace saved spaces in the displayed list. The asset list query
     * lags new records by about a second, so a reload straight after a create
     * misses them. Setting the value also cancels that stale reload.
     */
    private _upsertSpaces(saved: Asset[]) {
        if (!saved.length) return;
        const zone_ids = this._spaces_params_debounced.value()?.zone_ids || [];
        const by_id = new Map(saved.map((space) => [space.id, space]));
        const list = (this._spaces_resource.value() ?? []).map(
            (space) => by_id.get(space.id) ?? space,
        );
        for (const space of saved) {
            const is_new = !list.some((_) => _.id === space.id);
            if (is_new && zone_ids.includes(space.zone_id)) list.push(space);
        }
        this._spaces_resource.value.set(
            list.sort((a, b) => (a.name || '').localeCompare(b.name || '')),
        );
    }

    /** Add or replace a saved parking user in the displayed list. */
    private _upsertUser(user: ParkingUser) {
        const users = this._users_resource.value() ?? [];
        const index = users.findIndex((_) => _.id === user.id);
        this._users_resource.value.set(
            index >= 0
                ? users.map((item, idx) => (idx === index ? user : item))
                : [...users, user],
        );
    }

    private _upsertFleetVehicle(vehicle: ParkingFleetVehicle) {
        const fleet_list = this._fleet_resource.value() ?? [];
        const index = fleet_list.findIndex((_) => _.id === vehicle.id);
        this._fleet_resource.value.set(
            index >= 0
                ? fleet_list.map((item, idx) =>
                      idx === index ? vehicle : item,
                  )
                : [...fleet_list, vehicle],
        );
    }

    private _removeFleetVehicleFromList(vehicle_id: string) {
        this._fleet_resource.value.set(
            (this._fleet_resource.value() ?? []).filter(
                (_) => _.id !== vehicle_id,
            ),
        );
    }
}
