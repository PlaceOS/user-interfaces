import {
    computed,
    effect,
    inject,
    Injectable,
    signal,
    untracked,
} from '@angular/core';
import { queryCateringItems } from '@placeos/assets';
import {
    CateringItem,
    CateringOrder,
    ExternalCateringService,
    jsonEqual,
    OrganisationService,
    SettingsService,
    Space,
    unique,
} from '@placeos/common';
import { metadata as metadata_v7 } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { cateringSettingsFromJson } from '../catering-metadata';
import { CateringSettings } from '../catering-state.service';
import { cateringItemAvailable, getCateringRulesForZone } from '../utilities';

export interface CateringOrderSelectOptions {
    // Affects backend requests
    zone?: string;
    building?: string;
}

export interface CateringOrderSelectFilters {
    // Affects frontend filtering
    date?: number;
    duration?: number;
    zone_id?: string;
    resources?: Space[];
    search: string;
    tags: string[];
    categories: string[];
    caterer?: string;
}

@Injectable({
    providedIn: 'root',
})
export class CateringOrderStateService {
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _external_catering = inject(ExternalCateringService);

    private _options = signal<CateringOrderSelectOptions>({});
    private _filters = signal<CateringOrderSelectFilters>({
        search: '',
        tags: [],
        categories: [],
        caterer: '',
    });
    private _loading = signal('');
    private _settings_data = signal<CateringSettings>({});
    private _available_menu = signal<CateringItem[]>([]);
    private _filtered_menu = signal<CateringItem[]>([]);
    /** Building of the catering settings. `undefined` until there is one */
    private readonly _building_id = computed(
        () => this._options().building || this._org.active_building()?.id,
    );
    /**
     * Zone and backend of the menu. The backend setting arrives after the
     * building is first set, so the menu loads again from the external
     * backend when it changes. Equal values do not load the menu again.
     */
    private readonly _menu_params = computed<
        { zone_id: string; external: boolean } | undefined
    >(
        () => {
            const building_id = this._building_id();
            if (!building_id) return undefined;
            return {
                zone_id: this._options().zone || building_id,
                external: this._external_catering.enabled,
            };
        },
        { equal: jsonEqual },
    );

    public readonly loading = this._loading.asReadonly();
    public readonly filters = this._filters.asReadonly();
    public readonly settings = this._settings_data.asReadonly();
    public readonly charge_codes = computed(
        () => this._settings_data().charge_codes || [],
    );
    public readonly availability = computed(
        () => this._settings_data().disabled_rooms || [],
    );
    public readonly available_menu = this._available_menu.asReadonly();
    public readonly categories = computed(() =>
        unique(this._available_menu().map((i) => i.category)),
    );
    public readonly caterers = computed(() => {
        return this._settings.get('app.catering_provider')
            ? []
            : unique(this._available_menu().map((i) => i.caterer));
    });
    public readonly filtered_menu = this._filtered_menu.asReadonly();

    public get currency_code() {
        return this._org.currency_code;
    }

    constructor() {
        // A new building or menu load aborts the load before it
        effect((on_cleanup) => {
            const building_id = this._building_id();
            if (!building_id) return;
            const controller = new AbortController();
            on_cleanup(() => controller.abort());
            untracked(() => this._loadSettings(building_id, controller.signal));
        });
        effect((on_cleanup) => {
            const params = this._menu_params();
            if (!params) return;
            const controller = new AbortController();
            on_cleanup(() => controller.abort());
            untracked(() =>
                this._loadMenu(
                    params.zone_id,
                    params.external,
                    controller.signal,
                ),
            );
        });
        effect(() => {
            const filters = this._filters();
            const menu = this._available_menu();
            this._filterMenu(filters, menu);
        });
    }

    public setOptions(opts: Partial<CateringOrderSelectOptions>) {
        this._options.set({ ...this._options(), ...opts });
    }

    public setFilters(opts: Partial<CateringOrderSelectFilters>) {
        this._filters.set({ ...this._filters(), ...opts });
    }

    public getFilters() {
        return { ...this._filters() };
    }

    /** Check that every item in an order is available for its assigned room. */
    public async orderAvailable(
        order: CateringOrder,
        resource: Space,
        details: Pick<
            CateringOrderSelectFilters,
            'date' | 'duration' | 'zone_id'
        >,
    ) {
        if (this.availability().includes(resource.id)) return false;
        const rules = await getCateringRulesForZone(details.zone_id);
        const available_items = this._available_menu().filter(
            (item) =>
                !item.hide_for_zones.some((zone) =>
                    resource.zones.includes(zone),
                ) &&
                cateringItemAvailable(item, rules, {
                    date: details.date,
                    duration: details.duration,
                    resources: [resource],
                } as any),
        );
        return order.items.every((order_item) =>
            available_items.some(
                (item) =>
                    item.id === order_item.id &&
                    item.caterer === order_item.caterer,
            ),
        );
    }

    private async _loadSettings(building_id: string, signal: AbortSignal) {
        const metadata = await metadata_v7
            .show({ id: building_id, name: 'catering-settings' }, { signal })
            .then(orThrow)
            .then((data) => data['catering-settings'])
            .catch(() => null);
        if (signal.aborted) return;
        const settings = cateringSettingsFromJson(metadata?.details);
        this._settings_data.set(settings);
        this._settings.post(
            'require_catering_notes',
            !!settings?.require_notes,
        );
    }

    /**
     * Load the menu of the zone, or the menu of the external backend. The
     * external menu comes from a driver, which cannot abort a call.
     */
    private async _loadMenu(
        zone_id: string,
        external: boolean,
        signal: AbortSignal,
    ) {
        this._loading.set('[MENU]');
        const items = external
            ? await this._external_catering
                  .loadMenu()
                  .catch(() => [] as CateringItem[])
            : await queryCateringItems(zone_id, { signal }).catch(
                  () => [] as CateringItem[],
              );
        // A newer load (e.g. native -> external after settings arrive) started
        // while this one was in flight; drop this stale result.
        if (signal.aborted) return;
        this._loading.set(this._loading().replace('[MENU]', ''));
        if (this._settings.get('app.catering_provider')) {
            this.setFilters({
                caterer: this._settings.get('app.catering_provider'),
            });
        } else {
            const caterer_list = unique(
                items.map((i) => i.caterer).filter((_) => !!_),
            );
            if (caterer_list.length > 1) {
                this.setFilters({ caterer: caterer_list[0] || '' });
            }
        }
        this._available_menu.set(items);
    }

    private async _filterMenu(
        {
            search,
            tags,
            categories,
            zone_id,
            date,
            duration,
            resources,
            caterer,
        }: CateringOrderSelectFilters,
        menu: CateringItem[],
    ) {
        const rules = await getCateringRulesForZone(zone_id);
        search = search.toLowerCase();
        let list = search
            ? menu.filter((_) => _.name.toLowerCase().includes(search))
            : menu;
        list = tags.length
            ? list.filter((_) => tags.every((t) => _.tags.includes(t)))
            : list;
        list = categories.length
            ? list.filter((_) => categories.includes(_.category))
            : list;
        list = caterer
            ? list.filter(
                  (_) =>
                      (caterer === '<empty>' && !_.caterer) ||
                      _.caterer === caterer,
              )
            : list;
        this._filtered_menu.set(
            list.filter((_) =>
                cateringItemAvailable(_, rules, {
                    date,
                    duration,
                    resources,
                } as any),
            ),
        );
    }
}
