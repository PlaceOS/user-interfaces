import { Dialog } from '@angular/cdk/dialog';
import {
    Injectable,
    Injector,
    Signal,
    computed,
    debounced,
    inject,
    resource,
    signal,
} from '@angular/core';
import {
    generateAssetForm,
    queryAssetCategories,
    queryAssetTypes,
    saveAsset,
    showGroupFull,
} from '@placeos/assets';
import {
    approveBooking,
    queryBookings,
    rejectBooking,
    updateBooking,
} from '@placeos/bookings';
import {
    Asset,
    AssetCategory,
    AssetGroup,
    AssetPurchaseOrder,
    AssetRequest,
    AsyncHandler,
    Booking,
    MINUTES,
    OrganisationService,
    SettingsService,
    cleanObject,
    flatten,
    nextValueFrom,
    notifyError,
    notifySuccess,
    unique,
} from '@placeos/common';
import {
    AttachedResourceConfigModalComponent,
    AttachedResourceConfigModalData,
    AttachedResourceRuleset,
    runBulkAction,
} from '@placeos/components';
import { SpacesService } from '@placeos/events';
import {
    AssetCategory as AssetCategorySchema,
    asset_purchase_orders,
    asset_types,
    metadata as metadata_v7,
    parseResponse,
} from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { endOfDay, getUnixTime, startOfDay } from 'date-fns';
import { jsonList, jsonRecord, showMetadata, toJsonValue } from '../metadata';
import { bulkRejectOptions } from '../ui/bulk-booking-actions';
import { errorText } from '../ui/modal-actions';
import { ResourceDemand } from '../ui/resource-demand';
import { AssetCategoryFormComponent } from './asset-category-form.component';
import { AssetCategoryManagementModalComponent } from './asset-category-management-modal.component';

/** Lists that load only while a view uses them */
export type AssetManagerList =
    | 'products'
    | 'purchase_orders'
    | 'requests'
    | 'categories';

export interface AssetOptions {
    date?: number;
    search?: string;
    view: 'grid' | 'list';
    active_item?: string;
}

/** The category entry for asset types without a category */
function uncategorisedCategory(): AssetCategory {
    const result = parseResponse(
        AssetCategorySchema,
        { id: '', name: 'Uncategorised' },
        { missing_fields: 'zero' },
    );
    if (result.ok === false) throw new Error('A category does not parse');
    return result.value;
}

@Injectable({
    providedIn: 'root',
})
export class AssetManagerStateService extends AsyncHandler {
    private _spaces = inject(SpacesService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);

    private _options = signal<AssetOptions>({ view: 'grid' });
    private _change = signal(0);
    private _injector = inject(Injector);
    private _poll = signal(0);
    private _extra_assets = signal<Asset[]>([]);
    private _form_ref = generateAssetForm(undefined, this._injector);
    private _loading = signal(false);
    /** Whether asset list is loading */
    public readonly loading = this._loading.asReadonly();
    private readonly _load_error = signal(false);
    /** Whether the latest load of assets failed */
    public readonly load_error = this._load_error.asReadonly();
    /** List of options set for the view */
    public readonly options = this._options.asReadonly();
    /** List of extra assets to display */
    public readonly extra_assets = this._extra_assets.asReadonly();
    /** Lists that the open views use. A list loads only when a view uses it. */
    private readonly _demand = new ResourceDemand<AssetManagerList>();
    /** Id of the active building. Changes only when the id changes. */
    private readonly _building_id = computed(
        () => this._org.active_building()?.id,
    );

    /** List of available assets */
    private readonly _products = resource({
        params: this._demand.params('products', () => ({
            change: this._change(),
            building: this._org.active_building()?.id,
        })),
        defaultValue: [] as AssetGroup[],
        loader: async ({ abortSignal }) => {
            this._loading.set(true);
            try {
                let failed = false;
                // `getGroupsWithAssets` is `queryAssetTypes` without a signal
                const resp = await queryAssetTypes(
                    { zone_id: this._org.building?.id },
                    { signal: abortSignal },
                ).catch(() => {
                    failed = true;
                    return { data: [] } as any;
                });
                if (!abortSignal.aborted) this._load_error.set(failed);
                return resp.data;
            } finally {
                // A newer load owns the loading state
                if (!abortSignal.aborted) this._loading.set(false);
            }
        },
    });
    public readonly products: Signal<AssetGroup[]> = this._products.value;

    /** List of available purchase orders */
    private readonly _purchase_orders = resource({
        params: this._demand.params('purchase_orders', () => this._change()),
        defaultValue: [] as AssetPurchaseOrder[],
        loader: async ({ abortSignal }) => {
            this._loading.set(true);
            try {
                // `queryAssetPurchaseOrders` has no signal option
                const resp = await asset_purchase_orders
                    .query({}, { signal: abortSignal })
                    .then(orThrowPage);
                return resp.data as AssetPurchaseOrder[];
            } finally {
                // A newer load owns the loading state
                if (!abortSignal.aborted) this._loading.set(false);
            }
        },
    });
    public readonly purchase_orders: Signal<AssetPurchaseOrder[]> =
        this._purchase_orders.value;

    /**
     * Inputs that affect the asset request listing. Search is intentionally
     * excluded — it is applied client side and must not trigger a reload.
     */
    private readonly _request_params = computed(
        () => ({
            date: this._options().date,
            building: this._org.active_building()?.id,
            region: this._org.active_region()?.id,
            poll: this._poll(),
            change: this._change(),
            initialised: this._spaces.initialised(),
        }),
        {
            equal: (a, b) =>
                a.date === b.date &&
                a.building === b.building &&
                a.region === b.region &&
                a.poll === b.poll &&
                a.change === b.change &&
                a.initialised === b.initialised,
        },
    );
    private readonly _request_params_debounced = debounced(
        this._request_params,
        500,
    );

    /** List of requests made by users for assets */
    private readonly _requests = resource({
        params: this._demand.params('requests', () =>
            this._request_params_debounced.value(),
        ),
        defaultValue: [] as Booking[],
        loader: async ({ params, abortSignal }) => {
            const start = startOfDay(params.date || Date.now()).valueOf();
            const end = endOfDay(params.date || Date.now()).valueOf();
            const zones = this._settings.get('app.use_region')
                ? this._org
                      .buildingsForRegion()
                      .map((_) => _.id)
                      .join(',')
                : params.building;
            const list = await queryBookings(
                {
                    zones,
                    period_start: getUnixTime(start),
                    period_end: getUnixTime(end),
                    include_parent_bookings: true,
                    type: 'asset-request',
                },
                { signal: abortSignal },
            ).catch(() => [] as Booking[]);
            return list
                .map(
                    (b) =>
                        new Booking({
                            ...b,
                            extension_data: {
                                ...b.extension_data,
                                space: this._spaces.find(
                                    b.extension_data.space_id,
                                ),
                            },
                        }),
                )
                .filter((b) => {
                    const event: any =
                        b.linked_event ||
                        b.linked_bookings[0] ||
                        b.linked_parent_booking;
                    if (!event) return false;
                    const request = new AssetRequest({
                        ...b.extension_data?.request,
                    });
                    const event_start =
                        event.date ||
                        event.event_start * 1000 ||
                        event.booking_start * 1000 ||
                        start;
                    (request as any)._time = event_start;
                    const event_end =
                        event.date_end ||
                        event.event_end * 1000 ||
                        event.booking_end * 1000 ||
                        end;
                    return (
                        request?.deliver_at >= start &&
                        request?.deliver_at < event_end
                    );
                });
        },
    });
    public readonly requests: Signal<Booking[]> = this._requests.value;

    /** Filtered list of asset requests */
    public readonly filtered_requests = computed(() => {
        const list = this.requests();
        const search = (this._options().search || '').toLowerCase();
        return search
            ? list.filter(
                  (i) =>
                      i.user_name.toLowerCase().includes(search) ||
                      i.title.toLowerCase().includes(search) ||
                      i.extension_data.location_name
                          ?.toLowerCase()
                          .includes(search) ||
                      i.extension_data.assets?.find((_) =>
                          _.name.toLowerCase().includes(search),
                      ) ||
                      i.status.includes(search) ||
                      i.extension_data.tracking?.includes(search),
              )
            : list;
    });

    /** List of asset categories */
    private readonly _categories = resource({
        params: this._demand.params('categories', () => this._change()),
        defaultValue: [] as AssetCategory[],
        loader: async ({ abortSignal }) => {
            const list = await queryAssetCategories(
                {},
                { signal: abortSignal },
            );
            return [uncategorisedCategory(), ...list.data];
        },
    });
    public readonly categories: Signal<AssetCategory[]> =
        this._categories.value;

    /** Currently active asset */
    private readonly _active_product = resource({
        // Stay idle until both values are known, so `resolved` with a null
        // value means the asset was not found or failed to load.
        params: () => {
            const active_item = this._options().active_item;
            const building = this._building_id();
            if (!active_item || !building) return undefined;
            return { active_item, building, change: this._change() };
        },
        defaultValue: null as AssetGroup | null,
        // Resolve to null on failure. Reading the value of a failed resource throws.
        loader: async ({ params }) =>
            showGroupFull(params.active_item, {
                zone_id: params.building,
            }).catch(() => null),
    });
    public readonly active_product: Signal<AssetGroup | null> =
        this._active_product.value;
    /** Load status of the active asset. Used to tell "loading" from "not found". */
    public readonly active_product_status = this._active_product.status;

    /** List of requests for the currently active asset */
    public readonly active_product_requests = computed(() => {
        const item = this.active_product();
        if (!item) return [];
        return this.requests()
            .filter((i) => item.assets.find((asset) => asset.id === i.asset_id))
            .filter((i) => i.status !== 'declined');
    });

    /** list of filtered assets */
    public readonly filtered_products = computed(() => {
        const list = this.products();
        const search = this._options().search;
        return search
            ? list.filter((i) =>
                  i.name.toLowerCase().includes(search.toLowerCase()),
              )
            : list;
    });

    /** Mapping of available assets to categories */
    public readonly product_mapping = computed(() => {
        const products = this.filtered_products();
        const category_list = this.categories();
        const map: Record<string, any> = { _count: products.length };
        const mapped_products = products.map((item) => ({
            ...item,
            category_id: category_list.find((_) => _.id === item.category_id)
                ? item.category_id
                : '',
        }));
        const categories = unique(
            mapped_products?.map((i) => i.category_id) || [],
        );
        for (const group of categories) {
            map[group] = mapped_products.filter((i) => i.category_id === group);
        }
        return map;
    });

    /** Asset settings metadata for the active building */
    private readonly _settings_data = resource({
        params: () => ({
            building: this._building_id(),
            change: this._change(),
        }),
        defaultValue: {} as Record<string, any>,
        loader: async ({ params, abortSignal }) => {
            if (!params.building) return {};
            const metadata = await showMetadata(
                params.building,
                'assets-settings',
                { signal: abortSignal },
            ).catch(() => null);
            return jsonRecord<Record<string, any>>(metadata?.details);
        },
    });
    public readonly settings: Signal<Record<string, any>> =
        this._settings_data.value;

    public readonly availability = computed(
        () => this.settings().disabled_rooms || [],
    );

    public get form() {
        return this._form_ref.form;
    }

    public get model() {
        return this._form_ref.model;
    }

    public get base_route() {
        return '/book/assets';
    }

    /**
     * Load the lists while the calling view is open.
     * Call in an injection context, for example a field initializer.
     */
    public use(...lists: AssetManagerList[]) {
        this._demand.use(...lists);
    }

    public startPolling(delay = 3 * MINUTES) {
        const poll_delay = Math.max(delay, 3 * MINUTES);
        this.interval('polling', () => this._poll.set(Date.now()), poll_delay);
        return () => this.stopPolling();
    }

    public stopPolling() {
        this.clearInterval('polling');
    }

    public resetForm() {
        this._form_ref = generateAssetForm(undefined, this._injector);
    }

    public manageCategories() {
        const ref = this._dialog.open(AssetCategoryManagementModalComponent, {
            data: { list: this.categories, edit: (i) => this.editCategory(i) },
        });
        this.subscription(
            'category_modal',
            ref.componentInstance.changed.subscribe(() =>
                this._change.set(Date.now()),
            ),
        );
        ref.closed.subscribe(() => this.unsub('category_modal'));
    }

    public async editCategory(
        category: Partial<AssetCategory> = {},
    ): Promise<AssetCategory | null> {
        const ref = this._dialog.open<AssetCategory>(
            AssetCategoryFormComponent,
            { data: { category } },
        );
        const result = await nextValueFrom(ref.closed);
        if (!result) return null;
        this._change.set(Date.now());
        return result;
    }

    public setExtraAssets(list: Asset[]) {
        this._extra_assets.set(list);
    }

    /** Update the set view options */
    public setOptions(options: Partial<AssetOptions>) {
        this._options.update((current) => ({ ...current, ...options }));
    }

    /** Load the list of assets again */
    public reload() {
        this._products.reload();
    }

    public postChange() {
        this.timeout('change', () => this._change.set(Date.now()), 1000);
    }

    /** Approve or decline a request. Shows an error and rethrows on failure. */
    public async setStatus(item: Booking, status: any) {
        let result = item;
        try {
            if (status === 'declined') {
                result = await rejectBooking(item.id);
            } else if (status === 'approved') {
                result = await approveBooking(item.id);
            }
        } catch (e) {
            notifyError(`Failed to update request. ${errorText(e)}`);
            throw e;
        }
        this._change.set(Date.now());
        return result;
    }

    /**
     * Approve or decline several requests. Asks before it declines.
     * @returns `false` if the user cancelled
     */
    public async setRequestsApproval(items: Booking[], approve: boolean) {
        const failed = await runBulkAction(
            items,
            (item) =>
                approve ? approveBooking(item.id) : rejectBooking(item.id),
            approve ? {} : bulkRejectOptions(items.length, this._dialog),
        );
        if (failed === null) return false;
        this._change.set(Date.now());
        return true;
    }

    /** Update a request's tracking. Shows an error and rethrows on failure. */
    public async setTracking(item: Booking, tracking: string) {
        const result = await updateBooking(item.id, {
            ...item.toJSON(),
            extension_data: { ...item.extension_data, tracking },
        }).catch((e) => {
            notifyError(`Failed to update request tracking. ${errorText(e)}`);
            throw e;
        });
        this._change.set(Date.now());
        return result;
    }

    public async deleteActiveProduct() {
        const item = this.active_product();
        if (!item?.id) return;
        await asset_types.destroy({ id: item.id }).then(orThrow);
        this._change.set(Date.now());
        notifySuccess('Successfully deleted asset');
    }

    public async postForm() {
        if (!this.form().valid()) return;
        const data: any = { ...this.model() };
        const other_data = { ...data };
        const drop_keys = [
            'other_data',
            'id',
            'name',
            'quantity',
            'category',
            'purchase_date',
            'brand',
            'images',
        ];
        for (const key of drop_keys) {
            delete other_data[key];
        }
        data.other_data = cleanObject(other_data, [undefined, null, '']);
        const asset = await saveAsset(data as any);
        this._change.set(Date.now());
        notifySuccess(`Successfully ${data.id ? 'updated' : 'created'} asset`);
        this.resetForm();
        return asset.id;
    }

    public async editConfig() {
        const config = await this.getConfig(this._org.building.id);
        const items = this.products();
        const types = unique(flatten(items.map((i) => [i.name])));
        const ref = this._dialog.open<
            unknown,
            AttachedResourceConfigModalData,
            AttachedResourceConfigModalComponent
        >(AttachedResourceConfigModalComponent, {
            data: {
                resource_name: 'Assets',
                config,
                types,
                require_notes: false,
            },
        });
        // Save on each Save click. After a failed save the user can try again.
        const sub = ref.componentInstance.event.subscribe((event) => {
            if (event?.reason !== 'done') return;
            this.updateConfig(this._org.building.id, event.metadata).then(
                () => ref.close(),
                () => ref.componentInstance.loading.set(false),
            );
        });
        ref.closed.subscribe(() => sub.unsubscribe());
    }

    public async getConfig(
        zone_id: string = this._org.building.id,
    ): Promise<AttachedResourceRuleset[]> {
        const { details } = await showMetadata(zone_id, 'assets_config');
        return jsonList<AttachedResourceRuleset>(details);
    }

    private updateConfig(zone_id: string, config: AttachedResourceRuleset[]) {
        return metadata_v7
            .update({
                id: zone_id,
                body: {
                    name: 'assets_config',
                    details: toJsonValue(config),
                    description: `Assets config for ${zone_id}`,
                },
            })
            .then(orThrow);
    }

    public async saveSettings(settings: Record<string, any>) {
        const old_settings = this.settings();
        const result = await metadata_v7
            .update({
                id: this._org.building.id,
                body: {
                    name: 'assets-settings',
                    details: toJsonValue({ ...old_settings, ...settings }),
                    description: `Assets settings for ${this._org.building.id}`,
                },
            })
            .then(orThrow);
        this._change.set(Date.now());
        return result;
    }
}
