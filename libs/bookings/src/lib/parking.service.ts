import {
    computed,
    effect,
    inject,
    Injectable,
    signal,
    untracked,
} from '@angular/core';
import {
    AsyncHandler,
    jsonEqual,
    OrganisationService,
    SettingsService,
    userSignal,
} from '@placeos/common';
import { type Asset } from '@placeos/ts-client';
import { endOfDay, getUnixTime, startOfDay } from 'date-fns';
import {
    queryParkingSpacesForZones,
    queryParkingUsers,
} from 'libs/assets/src/lib/parking-assets.fn';
import { assignedDeskBuilding } from './booking-resource.loaders';
import { queryBookings } from './bookings.fn';

export type ParkingSpace = Asset;
export type { ParkingUser } from 'libs/assets/src/lib/parking-assets.fn';

@Injectable({
    providedIn: 'root',
})
export class ParkingService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);

    private _loading = signal<string[]>([]);
    private _spaces = signal<ParkingSpace[]>([]);
    private _users = signal<any[]>([]);
    private _has_booking = signal(false);
    private _booked_space = signal<ParkingSpace>(null);
    private _home_building_id = signal<string>(null);
    private _load_bookings = signal(false);

    public readonly loading = computed(() => this._loading().length > 0);
    /** List of available parking levels for the current building */
    public levels = computed(() => {
        const levels = this._org.level_list();
        // With regions, list the parking levels of every building in the
        // region and name each level with its building
        if (this._settings.get('app.use_region')) {
            const blds = this._org.buildingsForRegion();
            const bld_ids = blds.map((bld) => bld.id);
            return levels
                .filter(
                    (lvl) =>
                        bld_ids.includes(lvl.parent_id) &&
                        lvl.tags.includes('parking'),
                )
                .map((lvl) => ({
                    ...lvl,
                    display_name: `${
                        blds.find((_) => _.id === lvl.parent_id)?.display_name
                    } - ${lvl.display_name}`,
                }));
        }
        return levels.filter(
            (lvl) =>
                lvl.parent_id === this._org.building.id &&
                lvl.tags.includes('parking'),
        );
    });
    /** IDs of the parking levels. Equal lists do not load the spaces again */
    private readonly _level_ids = computed(
        () => this.levels().map((lvl) => lvl.id),
        { equal: jsonEqual },
    );
    /** ID of the active building */
    private readonly _building_id = computed(
        () => this._org.active_building()?.id || '',
    );
    /** IDs of the loaded spaces. Equal lists do not load the bookings again */
    private readonly _space_ids = computed(
        () => this._spaces().map((space) => space.id),
        { equal: jsonEqual },
    );
    /** Inputs of the home location scan */
    private readonly _home_params = computed(
        () => ({
            restrict: !!this._settings.get(
                'app.parking.restrict_home_location',
            ),
            use_assets: !!this._settings.get('app.desks.use_assets'),
            // Read the user here, so the scan runs again when the user loads
            email: userSignal()().email,
            building_ids: this._org.building_list().map((bld) => bld.id),
            building_id: this._building_id(),
        }),
        { equal: jsonEqual },
    );
    /** List of parking spaces for the current building/level */
    public spaces = this._spaces.asReadonly();

    /** List of parking users for the current building */
    public users = this._users.asReadonly();

    public readonly has_booking = this._has_booking.asReadonly();

    /** Read the user from its signal, so these update when the user loads */
    public readonly assigned_space = computed(() => {
        const email = userSignal()()?.email?.toLowerCase();
        if (!email) return undefined;
        return this._spaces().find(
            (_) => _.assigned_to?.toLowerCase() === email,
        );
    });

    public readonly user_details = computed(() => {
        const email = userSignal()()?.email?.toLowerCase();
        if (!email) return undefined;
        return this._users().find((_) => _.email?.toLowerCase() === email);
    });

    public readonly deny_parking_access = computed(
        () => !!this.user_details()?.deny,
    );

    public readonly booked_space = this._booked_space.asReadonly();

    /** Building ID where the user has an assigned desk (home location) */
    public readonly home_building_id = this._home_building_id.asReadonly();

    /** Whether parking is restricted at the user's home location */
    public readonly is_home_location = computed(() => {
        if (!this._settings.get('app.parking.restrict_home_location'))
            return false;
        const home_id = this._home_building_id();
        const bld = this._org.active_building();
        return !!home_id && bld?.id === home_id;
    });

    constructor() {
        super();
        // Each load runs again only when its inputs really change. A new load
        // or the end of the service aborts the request in progress.
        effect((onCleanup) => {
            const level_ids = this._level_ids();
            if (!level_ids.length) return;
            const signal = this._abortOnCleanup(onCleanup);
            untracked(() => this._loadSpaces(level_ids, signal));
        });
        effect((onCleanup) => {
            const building_id = this._building_id();
            if (!building_id) return;
            const signal = this._abortOnCleanup(onCleanup);
            untracked(() => this._loadUsers(building_id, signal));
        });
        // The home location scan reads desks in every building, so it runs
        // only while the restriction is enabled. It runs again on a building
        // change. The scan shares requests with other callers, so it is not
        // aborted.
        effect((onCleanup) => {
            const { restrict, use_assets, email } = this._home_params();
            if (!restrict) return this._home_building_id.set(null);
            let active = true;
            onCleanup(() => (active = false));
            untracked(() =>
                assignedDeskBuilding(this._org, email, use_assets).then(
                    (id) => active && this._home_building_id.set(id),
                ),
            );
        });
        effect((onCleanup) => {
            const space_ids = this._space_ids();
            if (!this._load_bookings() || !space_ids.length) return;
            const signal = this._abortOnCleanup(onCleanup);
            untracked(() => this._loadBookings(this._spaces(), signal));
        });
    }

    public loadBookings() {
        this._load_bookings.set(true);
    }

    /** Signal that aborts when the effect runs again or is destroyed */
    private _abortOnCleanup(onCleanup: (fn: () => void) => void): AbortSignal {
        const controller = new AbortController();
        onCleanup(() => controller.abort());
        return controller.signal;
    }

    private async _loadSpaces(level_ids: string[], signal: AbortSignal) {
        this._loading.set([...this._loading(), 'spaces']);
        const spaces = await queryParkingSpacesForZones(level_ids, {
            signal,
        })
            // A failed or aborted load keeps the list from before
            .catch(() => null)
            .finally(() =>
                this._loading.set(
                    this._loading().filter((_) => _ !== 'spaces'),
                ),
            );
        if (spaces && !signal.aborted) this._spaces.set(spaces);
    }

    private async _loadUsers(building_id: string, signal: AbortSignal) {
        this._loading.set([...this._loading(), 'users']);
        const users = await queryParkingUsers(building_id, {
            signal,
        })
            // A failed or aborted load keeps the list from before
            .catch(() => null)
            .finally(() =>
                this._loading.set(this._loading().filter((_) => _ !== 'users')),
            );
        if (users && !signal.aborted) this._users.set(users);
    }

    private async _loadBookings(spaces: ParkingSpace[], signal: AbortSignal) {
        const bookings = await queryBookings(
            {
                period_start: getUnixTime(startOfDay(Date.now())),
                period_end: getUnixTime(endOfDay(Date.now())),
                type: 'parking',
            },
            { signal },
        );
        if (signal.aborted) return;
        this._has_booking.set(bookings.length > 0);
        const booked_spaces = bookings
            .map((booking) =>
                spaces.find((space) => space.id === booking.asset_id),
            )
            .filter((space) => !!space);
        this._booked_space.set(booked_spaces[0] || null);
    }
}
