import {
    Injectable,
    Injector,
    computed,
    debounced,
    inject,
    resource,
    signal,
    untracked,
} from '@angular/core';
import {
    Asset,
    AssetCategory,
    AssetGroup,
    Booking,
    CalendarEvent,
    Desk,
    MapsPeopleService,
    OrganisationService,
    SettingsService,
    Space,
    StaffUser,
    User,
    authority,
    firstValueWhere,
    flatten,
    jsonRecord,
    jsonRecords,
    jsonStrings,
    jsonText,
    type RequestOptions,
} from '@placeos/common';
import {
    asset_categories,
    asset_types,
    assets as assets_v7,
    metadata as metadata_v7,
    systems,
    users as users_v7,
    type MetadataChildren,
} from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import {
    deskFromAsset,
    queryDeskAssetsInZone,
} from 'libs/assets/src/lib/desk-assets.fn';
import { searchStaff } from 'libs/users/src/lib/staff.fn';
import { loadPointsOfInterest } from './explore-poi.service';
import { ExploreStateService } from './explore-state.service';

const EMERGENCY_CONTACTS_CATEGORY_NAME = '_EMERGENCY_CONTACTS_';
const ASCENDING_NAME_SORTER = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
});

interface EmergencyContactFromAsset {
    id: string;
    email: string;
    name: string;
    phone: string;
    roles: string[];
    zone: string;
}

/** Query asset categories directly to avoid circular dependency */
function queryAssetCategoriesLocal(
    query: Parameters<typeof asset_categories.query>[0] = {},
    options: RequestOptions = {},
): Promise<AssetCategory[]> {
    return asset_categories
        .query(query, { signal: options.signal })
        .then(orThrow)
        .then((_) => [..._]);
}

/** Query asset types/groups directly to avoid circular dependency */
function queryAssetTypesLocal(
    query: Parameters<typeof asset_types.query>[0] = {},
    options: RequestOptions = {},
): Promise<AssetGroup[]> {
    return asset_types
        .query(query, { signal: options.signal })
        .then(orThrow)
        .then((_) => [..._]);
}

/** Query assets directly to avoid circular dependency */
function queryAssetsLocal(
    query: Parameters<typeof assets_v7.query>[0] = {},
    options: RequestOptions = {},
): Promise<Asset[]> {
    return assets_v7
        .query(query, { signal: options.signal })
        .then(orThrow)
        .then((_) => [..._]);
}

export interface PointOfInterest {
    id: string;
    name: string;
    level_id: string;
    location: string | [number, number];
    short_link_id: string;
    qr_code?: string;
    qr_link?: string;
    can_search?: boolean;
}

export interface SearchResult {
    /** Unique ID of the result item */
    id: string;
    /** Type of the item being displayed */
    type: 'space' | 'user' | 'contact' | 'feature';
    /** Main display string for the item */
    name: string;
    /** Secondary display string for the item. e.g. email, location, coordinates */
    description: string;
    /** Whether custom user */
    is_role?: boolean;
    /** ID of the zone that the item is located */
    zone?: string;
}

const TYPES = ['space', 'feature', 'contact', 'user'];

function typeIndex(item: SearchResult): number {
    return TYPES.indexOf(item.is_role ? 'contact' : item.type);
}

/** Desk search result, located on the map by the desk's map id */
export function deskSearchResult(
    desk: Desk,
): SearchResult & { email?: string } {
    const map_id = desk.map_id || desk.id;
    return {
        id: map_id,
        type: 'feature',
        email: desk.assigned_to,
        description: map_id,
        name: desk.name || map_id,
        zone: desk.zone?.id || '',
    };
}

export function compareSearchResultsAscending(
    item_a: SearchResult,
    item_b: SearchResult,
): number {
    return (
        ASCENDING_NAME_SORTER.compare(item_a.name || '', item_b.name || '') ||
        ASCENDING_NAME_SORTER.compare(
            item_a.description || '',
            item_b.description || '',
        ) ||
        typeIndex(item_a) - typeIndex(item_b)
    );
}

export function sortGlobalSearchResults(
    results: SearchResult[],
    local_zones: string[],
): SearchResult[] {
    const local_zone_set = new Set(local_zones.filter((_) => !!_));
    const local_contacts = results
        .filter(
            (_) => _.is_role && !!_.zone && local_zone_set.has(_.zone || ''),
        )
        .sort(compareSearchResultsAscending);
    const remaining_results = results
        .filter(
            (_) => !(_.is_role && !!_.zone && local_zone_set.has(_.zone || '')),
        )
        .sort(compareSearchResultsAscending);
    return [...local_contacts, ...remaining_results];
}

declare let mapsindoors: any;

@Injectable({
    providedIn: 'root',
})
export class ExploreSearchService {
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _maps_people = inject(MapsPeopleService);
    private _state = inject(ExploreStateService);
    private _injector = inject(Injector);

    private _initialised = this._org.initialised;
    private _building = this._org.active_building;
    /** ID of the active building. A refresh of the same building does not change it */
    private _building_id = computed(() => this._building()?.id);
    private _maps_people_available = this._maps_people.available;

    /** In-progress bookings/events for sorting priority */
    private _in_progress_bookings = signal<(Booking | CalendarEvent)[]>([]);

    /** Current search results for staff users */
    private _emergency_contacts = signal<User[]>([]);
    /** Filter string for results */
    private _filter = signal<string>('');
    private _debounced_filter = debounced(this._filter, 400);
    private _slow_debounced_filter = debounced(this._filter, 1000);

    public readonly emergency_contacts = this._emergency_contacts.asReadonly();

    /**
     * Emergency contacts from Assets API (primary). They load once for each
     * building. `search_results` filters them by the search text.
     */
    private _asset_based_contacts = resource({
        params: () => this._building_id() || undefined,
        loader: async ({ params: building_id, abortSignal }) => {
            const options = { signal: abortSignal };
            // First get the category. The categories API has no zone filter.
            const categories = await queryAssetCategoriesLocal(
                {},
                options,
            ).catch(() => [] as AssetCategory[]);
            const category =
                categories.find(
                    (c) => c.name === EMERGENCY_CONTACTS_CATEGORY_NAME,
                ) || null;
            if (!category) return [] as EmergencyContactFromAsset[];
            // Then get the asset type for that category
            const groups = await queryAssetTypesLocal(
                { zone_id: building_id, q: `"${category.name}"` },
                options,
            ).catch(() => [] as AssetGroup[]);
            const asset_type =
                groups.find(
                    (g) =>
                        g.name === EMERGENCY_CONTACTS_CATEGORY_NAME &&
                        g.category_id === category.id,
                ) || null;
            if (!asset_type) return [] as EmergencyContactFromAsset[];
            // Finally get the assets for that type
            const assets = await queryAssetsLocal(
                { zone_id: building_id, type_id: asset_type.id, limit: 200 },
                options,
            ).catch(() => [] as Asset[]);
            return assets
                .filter((a) => a.asset_type_id === asset_type.id)
                .map((a) => {
                    const zones = [...(a.zones || [])];
                    const zone =
                        this._org.levelWithID(zones) ||
                        this._org.buildings.find((_) => zones.includes(_.id));
                    const other_data = jsonRecord(a.other_data);
                    return {
                        id: a.id,
                        name: a.identifier || '',
                        email: jsonText(other_data['email']),
                        phone: jsonText(other_data['phone']),
                        roles: jsonStrings(other_data['roles']),
                        zone: zone?.id,
                        zone_name: zone?.display_name || zone?.name,
                    };
                });
        },
    });

    /** Legacy metadata contacts (fallback for non-migrated data) */
    private _legacy_metadata_contacts = resource({
        params: () => this._building_id() || undefined,
        loader: async ({ params: id, abortSignal }) => {
            const { details } = await metadata_v7
                .show(
                    { id, name: 'emergency_contacts' },
                    { signal: abortSignal },
                )
                .then(orThrow)
                // A building without emergency contacts has no entry
                .then((data) => data['emergency_contacts'] ?? { details: {} })
                .catch(() => ({
                    details: { contacts: [], migrated: false },
                }));
            const data = details as any;
            // If migrated flag is set, return empty (use asset-based contacts)
            if (data?.migrated) return [];
            return data?.contacts || [];
        },
    });

    /** Combined contacts from both sources (Assets API preferred) */
    private _role_assigned_contacts = computed(() => {
        const asset_contacts = this._asset_based_contacts.value() ?? [];
        // If we have asset-based contacts, use those exclusively
        if (asset_contacts.length > 0) return asset_contacts;
        // Fallback to legacy metadata contacts
        return this._legacy_metadata_contacts.value() ?? [];
    });

    private _user_search = resource({
        params: () => ({ q: this._debounced_filter.value() }),
        loader: ({ params: { q }, abortSignal }) =>
            q?.length > 2
                ? this.search_fn(q, abortSignal).catch(() => [] as StaffUser[])
                : Promise.resolve([] as StaffUser[]),
    });

    private _space_search = resource({
        params: () => ({ q: this._debounced_filter.value() }),
        loader: ({ params: { q }, abortSignal }) =>
            q?.length > 2
                ? systems
                      .query(
                          { q, zone_id: [this._org.organisation.id] },
                          { signal: abortSignal },
                      )
                      .then(orThrowPage)
                      .then(({ data }) =>
                          data
                              .filter((_) => _.map_id)
                              .map(
                                  (_) =>
                                      new Space({
                                          ..._,
                                          level: this._org.levelWithID(
                                              _.zones as any,
                                          ),
                                      } as any),
                              ),
                      )
                      .catch(() => [] as Space[])
                : Promise.resolve([] as Space[]),
    });

    private _desk_search = resource({
        params: () => this._building_id() || undefined,
        loader: ({ params: id, abortSignal }) => {
            if (this._settings.get('app.desks.use_assets')) {
                const levels = this._org.levelsForBuilding(
                    untracked(this._building),
                );
                return queryDeskAssetsInZone(id, { signal: abortSignal })
                    .then((assets) =>
                        assets.map((asset) =>
                            deskFromAsset(
                                asset,
                                levels.find(
                                    (level) => level.id === asset.zone_id,
                                ),
                            ),
                        ),
                    )
                    .catch(() => [] as Desk[]);
            }
            return metadata_v7
                .childrenMetadata(
                    { id, name: 'desks' },
                    { signal: abortSignal },
                )
                .then(orThrow)
                .then((i) =>
                    flatten(
                        i.map((j) =>
                            jsonRecords(j.metadata['desks']?.details).map(
                                (k) => new Desk({ ...k, zone: j.zone }),
                            ),
                        ),
                    ),
                )
                .catch(() => [] as Desk[]);
        },
    });

    private _maps_people_search = resource({
        params: () => ({
            available: this._maps_people_available(),
            q: this._slow_debounced_filter.value(),
            bld: this._building_id(),
        }),
        loader: async ({ params: { available, q } }) => {
            const list: any[] =
                available && q.length > 2
                    ? await mapsindoors?.services.LocationsService.getLocations(
                          { q },
                      )
                    : [];
            return (list || []).map(
                (_) =>
                    ({
                        id:
                            _.properties?.externalId ||
                            _.properties?.roomId ||
                            _.roomId ||
                            _.id,
                        map_id:
                            _.properties?.externalId ||
                            _.properties?.roomId ||
                            _.roomId ||
                            '',
                        type: 'feature',
                        name: _.properties?.name || '',
                        description: `${_.properties?.roomId} , Level ${_.properties?.floorName}`,
                    }) as SearchResult,
            );
        },
    });

    private _map_features = resource({
        params: () => this._building_id() || undefined,
        loader: async ({ params: id, abortSignal }) => {
            const data = await metadata_v7
                .childrenMetadata(
                    { id, name: 'map_features' },
                    { signal: abortSignal },
                )
                .then(orThrow)
                .catch(() => [] as MetadataChildren[]);
            const list = [];
            for (const item of data) {
                const metadata = item.metadata.map_features;
                if (!metadata) continue;
                for (const feature of jsonRecords(metadata.details)) {
                    list.push({
                        id: jsonText(feature['id']),
                        type: 'feature',
                        name: jsonText(feature['name']),
                        description: '',
                        zone: item.zone?.id,
                    });
                }
            }
            return list as SearchResult[];
        },
    });

    /** Shares the request with `ExplorePointOfInterestService` */
    private _poi_metadata = resource({
        params: () => this._initialised() || undefined,
        loader: () => loadPointsOfInterest(this._org.organisation.id),
    });

    private _poi_list = computed(() => {
        const bld = this._building();
        const metadata = this._poi_metadata.value();
        if (!bld?.id || !metadata) return [] as PointOfInterest[];
        const mapping = metadata.details || {};
        const levels = this._org.levelsForBuilding(bld);
        const list: PointOfInterest[] = flatten(
            levels.map((lvl) => mapping[lvl.id] || []),
        );
        return list.filter((_) => _.can_search);
    });

    private _points_of_interest = computed<SearchResult[]>(() =>
        this._poi_list().map(
            (item) =>
                ({
                    id: item.location || item.id,
                    type: 'feature',
                    name: item.name,
                    description: '',
                    zone: item.level_id,
                }) as SearchResult,
        ),
    );

    public readonly search_results = computed<SearchResult[]>(() => {
        const search = this._filter().toLowerCase();
        const spaces = this._space_search.value() ?? [];
        const desks = this._desk_search.value() ?? [];
        const users = this._user_search.value() ?? [];
        const contacts = this._emergency_contacts();
        const roled_contacts = this._role_assigned_contacts();
        const features = this._map_features.value() ?? [];
        const mapspeople_items = this._maps_people_search.value() ?? [];
        const points_of_interest = this._points_of_interest();
        const current_level = this._state.level();
        const in_progress_bookings = this._in_progress_bookings();

        let results = [];
        if (!this.hideItem('mapspeople'))
            results = results.concat(mapspeople_items);
        if (!this.hideItem('spaces')) {
            results = results.concat(
                spaces.map((s) => ({
                    id: s.id,
                    type: 'space',
                    email: s.email,
                    name: s.display_name || s.name,
                    description: `Capacity: ${s.capacity} `,
                    zone: s.level?.id || '',
                })),
            );
        }
        if (!this.hideItem('desks')) {
            results = results.concat(desks.map(deskSearchResult));
        }
        if (!this.hideItem('emergency_contacts')) {
            results = results.concat(
                flatten(
                    roled_contacts.map((u) =>
                        (u as any).roles.map((role) => ({
                            id: u.email,
                            type: role || 'contact',
                            is_role: true,
                            name: u.name,
                            email: u.email,
                            description: u.email,
                            zone: u.zone,
                            zone_name: u.zone_name,
                        })),
                    ),
                ),
            );
        }

        if (!this.hideItem('features')) {
            results = results.concat(
                features
                    .filter((_) => _.name.toLowerCase().includes(search))
                    .map((s) => ({
                        id: s.id,
                        type: 'feature',
                        name: s.name,
                        description: '',
                        zone: (s as any).zone?.id,
                        level_name:
                            (s as any).zone?.display_name ||
                            (s as any).zone?.name,
                    })),
            );
        }
        if (!this.hideItem('points_of_interest'))
            results = results.concat(points_of_interest);
        if (!this.hideItem('contacts')) {
            results = results.concat(
                contacts.map((u) => ({
                    id: u.email,
                    type: (u as any).type || 'contact',
                    is_role: true,
                    name: u.name,
                    email: u.email,
                    description: u.email,
                })),
            );
        }
        if (!this.hideItem('users')) {
            results = results.concat(
                users.map((u) => ({
                    id: u.email,
                    type: 'user',
                    name: u.name,
                    email: u.email,
                    description: u.email,
                })),
            );
        }
        results = results.filter(
            (_) =>
                _.name.toLowerCase().includes(search) ||
                _.description.toLowerCase().includes(search) ||
                (_.email || '').toLowerCase().includes(search) ||
                _.type.toLowerCase().includes(search) ||
                _.zone_name?.toLowerCase().includes(search),
        );

        // Get zones from in-progress bookings for proximity sorting
        const in_progress_zones =
            this._getInProgressZones(in_progress_bookings);

        results.sort((a, b) => {
            // 1. If viewing a map, prioritize items on current level zone
            if (current_level?.id) {
                const a_on_level = a.zone === current_level.id;
                const b_on_level = b.zone === current_level.id;
                if (a_on_level && !b_on_level) return -1;
                if (!a_on_level && b_on_level) return 1;
            }

            // 2. If user has in-progress bookings, prioritize items closest to those
            if (in_progress_zones.length > 0) {
                const a_near_booking = in_progress_zones.includes(a.zone);
                const b_near_booking = in_progress_zones.includes(b.zone);
                if (a_near_booking && !b_near_booking) return -1;
                if (!a_near_booking && b_near_booking) return 1;
            }

            // 3. Default: sort by type then name
            return typeIndex(a) - typeIndex(b) || a.name.localeCompare(b.name);
        });
        return results;
    });

    public readonly global_search_results = computed<SearchResult[]>(() =>
        sortGlobalSearchResults(
            this.search_results(),
            this._getPriorityZones(
                this._in_progress_bookings(),
                this._state.level()?.id,
            ),
        ),
    );

    /** Extract zones from in-progress bookings */
    private _getInProgressZones(
        bookings: (Booking | CalendarEvent)[],
    ): string[] {
        if (!bookings?.length) return [];
        const zones: string[] = [];
        for (const booking of bookings) {
            if (booking instanceof CalendarEvent) {
                // For events, get zones from the system/resources
                if (booking.system?.zones?.length) {
                    zones.push(...(booking.system.zones as string[]));
                }
                booking.resources?.forEach((r) => {
                    if (r.zones?.length) {
                        zones.push(...(r.zones as string[]));
                    }
                });
            } else if (booking instanceof Booking) {
                // For bookings, use the zones array directly
                if (booking.zones?.length) {
                    zones.push(...booking.zones);
                }
            }
        }
        // Filter to only level zones (not building/org zones)
        return zones.filter((z) => this._org.levelWithID([z]));
    }

    private _getPriorityZones(
        bookings: (Booking | CalendarEvent)[],
        current_level_id?: string,
    ): string[] {
        return Array.from(
            new Set([
                ...(current_level_id ? [current_level_id] : []),
                ...this._getInProgressZones(bookings),
            ]),
        );
    }
    /** Whether results are being loaded */
    public readonly loading = computed(
        () =>
            this._filter() !== this._debounced_filter.value() ||
            this._user_search.isLoading() ||
            this._space_search.isLoading(),
    );
    /** Function used to query for users */
    public search_fn = (
        q: string,
        signal?: AbortSignal,
    ): Promise<StaffUser[]> =>
        this._settings.get('app.basic_user_search')
            ? users_v7
                  .query({ q, authority_id: authority()?.id }, { signal })
                  .then(orThrowPage)
                  .then((_) => _.data as any as StaffUser[])
            : searchStaff(q, { signal });

    public hideItem(name: string) {
        const hide_items =
            this._settings.get('app.hide_global_search_items') || [];
        return hide_items.includes(name);
    }

    constructor() {
        this.init();
    }

    public async init() {
        await firstValueWhere(this._initialised, (_) => !!_, this._injector);
        await new Promise((resolve) => setTimeout(resolve, 500));
        const { is_public } = this._state.options();
        if (is_public) return;
        const mod = this._org.module('location_services', 'LocationServices');
        if (mod) {
            const binding = mod.variable('emergency_contacts');
            binding.subscribe((contacts_map) => {
                const list = [];
                const types = jsonRecord(contacts_map);
                for (const type in types) {
                    for (const user of jsonRecords(types[type])) {
                        list.push({ ...user, type });
                    }
                }
                this._emergency_contacts.set(list);
            });
        }
    }

    public setFilter(str: string) {
        this._filter.set(str);
    }

    /**
     * Set in-progress bookings for proximity-based sorting
     * @param bookings List of bookings/events that are currently in progress
     */
    public setInProgressBookings(bookings: (Booking | CalendarEvent)[]) {
        this._in_progress_bookings.set(bookings || []);
    }
}
