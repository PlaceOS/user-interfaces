import {
    computed,
    debounced,
    effect,
    inject,
    Injectable,
    Injector,
    linkedSignal,
    signal,
    untracked,
} from '@angular/core';
import {
    AssetGroup,
    CalendarEvent,
    jsonEqual,
    jsonRecord,
    OrganisationService,
    SettingsService,
    Space,
} from '@placeos/common';
import {
    type AssetCategory,
    metadata as metadata_v7,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { addMinutes, endOfMinute, getUnixTime, startOfMinute } from 'date-fns';
import { assetAvailable, getAssetRulesForZone } from './asset.utilities';
import { queryAssetCategories, queryGroupAvailability } from './assets.fn';

export interface AssetOptions {
    zone?: string;
    zone_id?: string;
    date: number;
    duration?: number;
    ignore?: string[];
    /** Spaces of the booking. Zone rules match on their zones */
    resources?: Space[];
}

function assetOptionsMatch(a: AssetOptions, b: AssetOptions) {
    const keys = Array.from(
        new Set([
            ...(Object.keys(a) as (keyof AssetOptions)[]),
            ...(Object.keys(b) as (keyof AssetOptions)[]),
        ]),
    );
    return keys.every((key) => Object.is(a[key], b[key]));
}

/** Plain values that the rules and availability loads use */
interface AssetLoadParams {
    building_id: string;
    zone: string;
    date: number;
    duration?: number;
    ignore?: string[];
}

@Injectable({
    providedIn: 'root',
})
export class AssetStateService {
    private _org = inject(OrganisationService);
    private _settings_service = inject(SettingsService);
    private _injector = inject(Injector);

    private _options = signal<AssetOptions>({ date: Date.now() });
    private _search = signal<string>('');
    private _category = signal<string[]>([]);
    private _loading = signal<string>('');
    private _rules = signal([]);
    private _available_groups = signal<AssetGroup[]>([]);
    private _category_list = signal<AssetCategory[]>([]);
    private _settings = signal<Record<string, any>>({});
    private _network_requested = false;
    private _network_consumed = signal(false);
    private _category_list_request: Promise<unknown> = null;

    private readonly _options_debounced = debounced(this._options, 300, {
        injector: this._injector,
        equal: assetOptionsMatch,
    });
    private readonly _requests_ready = computed(() => {
        const building = this._org.active_building();
        const overrides = this._settings_service.overrides();
        return (
            this._network_consumed() &&
            this._assetsEnabled() &&
            this._org.initialised() &&
            !!building?.id &&
            overrides.length >= (this._org.settings?.length || 0) + 2
        );
    });
    /** ID of the building to load settings for, when requests are ready */
    private readonly _building_id = computed(() =>
        this._requests_ready() ? this._org.active_building()?.id || '' : '',
    );
    /**
     * Inputs of the rules and availability loads. While new options wait for
     * the debounce, it keeps the last value, or stays empty before the first
     * load. Thus a form that sets its options as it opens loads once, with
     * its own options and not the defaults. Equal values do not load again.
     */
    private readonly _load_params = linkedSignal<
        {
            building_id: string;
            pending: boolean;
            options: AssetOptions | undefined;
        },
        AssetLoadParams | undefined
    >({
        source: () => ({
            building_id: this._building_id(),
            pending: this._options_debounced.isLoading(),
            options: this._options_debounced.value(),
        }),
        computation: ({ building_id, pending, options }, previous) => {
            if (!building_id || !options) return undefined;
            if (pending) return previous?.value;
            const { zone, zone_id, date, duration, ignore } = options;
            return {
                building_id,
                zone: zone || zone_id || building_id,
                date,
                duration,
                ignore,
            };
        },
        equal: jsonEqual,
    });

    public readonly search = this._search.asReadonly();
    public readonly category = this._category.asReadonly();
    public readonly options = this._options.asReadonly();
    public readonly loading = this._loading.asReadonly();
    public readonly rules = computed(() => {
        this._requestNetwork();
        return this._rules();
    });
    public readonly available_groups = computed(() => {
        this._requestNetwork();
        return this._available_groups();
    });
    public readonly category_list = computed(() => {
        this._requestNetwork();
        return this._category_list();
    });
    public readonly visible_category_ids = computed(() =>
        this._category_list().map((item) => item.id),
    );
    public readonly filtered_assets = computed(() => {
        this._requestNetwork();
        const search = this._search().toLowerCase();
        const category = this._category();
        const visible_categories = this.visible_category_ids();
        const assets = this._available_groups();
        const rules = this._rules();
        // Asset rules check an event, so build one from the options
        const { date, duration, resources } = this._options();
        const event = new CalendarEvent({ date, duration, resources });
        return assets.filter(
            (_) =>
                _.assets?.length &&
                visible_categories.includes(_.category_id) &&
                (!category.length || category.includes(_.category_id)) &&
                ((_.name || '').toLowerCase().includes(search) ||
                    (_.description || '').toLowerCase().includes(search)) &&
                assetAvailable(_, rules, event),
        );
    });
    public readonly settings = computed(() => {
        this._requestNetwork();
        return this._settings();
    });
    public readonly disabled_rooms = computed(() => {
        this._requestNetwork();
        return this._settings().disabled_rooms || [];
    });

    constructor() {
        // A change of options or building aborts the availability request
        // in progress
        effect((onCleanup) => {
            const params = this._load_params();
            if (!params) return;
            const controller = new AbortController();
            onCleanup(() => controller.abort());
            untracked(() => {
                this._loadRules(params.zone, controller.signal);
                this._loadAvailableGroups(params, controller.signal);
            });
        });
        // Settings and categories do not change with the options
        effect((onCleanup) => {
            const building_id = this._building_id();
            if (!building_id) return;
            const controller = new AbortController();
            onCleanup(() => controller.abort());
            untracked(() => {
                this._loadSettings(building_id, controller.signal);
                this._loadCategories();
            });
        });
        effect(() => {
            const visible_ids = this.visible_category_ids();
            const selected_categories = this._category();
            const valid_categories = selected_categories.filter((item) =>
                visible_ids.includes(item),
            );
            if (valid_categories.length !== selected_categories.length) {
                this._category.set(valid_categories);
            }
        });
    }

    private _requestNetwork() {
        if (this._network_requested) return;
        this._network_requested = true;
        queueMicrotask(() => this._network_consumed.set(true));
    }

    private _assetsEnabled() {
        return this._settings_service.get('app.has_assets') !== false;
    }

    public setSearch(value: string) {
        this._search.set(`${value}`);
    }

    public toggleCategory(value: string) {
        const categories = untracked(this._category);
        if (categories.includes(value)) {
            this._category.set(categories.filter((_) => _ !== value));
        } else {
            this._category.set([...categories, value]);
        }
    }

    public getOptions() {
        return this._options();
    }

    public setOptions(options: Partial<AssetOptions>) {
        const current = untracked(this._options);
        const next = { ...current, ...options };
        if (assetOptionsMatch(current, next)) {
            return;
        }
        this._options.set(next);
    }

    private _appendLoading(value: string) {
        this._loading.set(this._loading() + value);
    }

    private _removeLoading(value: string) {
        this._loading.set(this._loading().split(value).join(''));
    }

    /** Load the asset rules of the zone. The rules are cached per zone */
    private async _loadRules(zone_id: string, signal: AbortSignal) {
        this._appendLoading('[Rules]');
        const rules = await getAssetRulesForZone(zone_id);
        this._removeLoading('[Rules]');
        if (!signal.aborted) this._rules.set(rules);
    }

    /** Load the asset groups that are free for the period. `signal` aborts it */
    private async _loadAvailableGroups(
        { zone, date, duration, ignore }: AssetLoadParams,
        signal: AbortSignal,
    ) {
        const query = {
            zones: zone,
            period_start: getUnixTime(startOfMinute(date)),
            period_end: getUnixTime(
                endOfMinute(addMinutes(date, duration || 30)),
            ),
            type: 'asset-request',
            rejected: false,
        } as any;
        this._appendLoading('[Availability]');
        const list = await queryGroupAvailability(query, ignore, {
            signal,
        }).catch((e) => {
            if (!signal.aborted) console.error(e);
            return [] as AssetGroup[];
        });
        this._removeLoading('[Availability]');
        if (signal.aborted) return;
        const sorted_list = list.sort((a, b) =>
            (a.name || '').localeCompare(b.name || ''),
        );
        this._available_groups.set(sorted_list);
    }

    private async _loadCategories() {
        if (this._category_list_request) return this._category_list_request;
        this._category_list_request = queryAssetCategories()
            .then((categories) => {
                this._category_list.set(
                    [...categories.data]
                        .sort((a, b) =>
                            (a.name || '').localeCompare(b.name || ''),
                        )
                        .filter((c) => !c.hidden),
                );
                return categories;
            })
            .finally(() => (this._category_list_request = null));
        return this._category_list_request;
    }

    /** Load the asset settings of the building. `signal` aborts it */
    private async _loadSettings(building_id: string, signal: AbortSignal) {
        const settings = await metadata_v7
            .show({ id: building_id, name: 'assets-settings' }, { signal })
            .then(orThrow)
            .then((data) => data['assets-settings'])
            .then((metadata) => jsonRecord(metadata?.details))
            .catch(() => ({}));
        if (!signal.aborted) this._settings.set(settings);
    }
}
