import {
    Component,
    OnInit,
    computed,
    inject,
    resource,
    signal,
} from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import {
    generateAssetPurchaseOrderForm,
    queryAssetTypes,
    queryAssets,
    saveAssetPurchaseOrder,
} from '@placeos/assets';
import {
    AssetPurchaseOrder,
    AsyncHandler,
    OrganisationService,
    i18n,
    notifyError,
    notifySuccess,
    patchSignalModel,
} from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { DateFieldComponent } from '@placeos/form-fields';
import { asset_purchase_orders } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { addYears, getUnixTime } from 'date-fns';
import { queryAllPages } from '../query-all-pages';
import { AssetManagerStateService } from './asset-manager-state.service';

@Component({
    selector: 'asset-purchase-order-form',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.ASSETS_PURCHASE_EDIT'
                    : 'APP.CONCIERGE.ASSETS_PURCHASE_NEW'
                ) | translate
            "
            [close]="
                product_id
                    ? [base_route, 'view', product_id()]
                    : [base_route, 'list', 'purchase-orders']
            "
            [loading]="loading()"
            (confirm)="save()"
        >
            <form>
                <div class="flex flex-col space-y-2">
                    <label for="asset-purchase-order-form-order-number">
                        {{ 'APP.CONCIERGE.ASSETS_PURCHASE_NUMBER' | translate
                        }}<span>*</span>
                    </label>
                    <app-form-field>
                        <input
                            id="asset-purchase-order-form-order-number"
                            [placeholder]="
                                'APP.CONCIERGE.ASSETS_PURCHASE_NUMBER'
                                    | translate
                            "
                            [formField]="form.purchase_order_number"
                        />
                        <div error>
                            {{
                                'APP.CONCIERGE.ASSETS_PURCHASE_NUMBER_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-col space-y-2">
                    <label for="asset-purchase-order-form-invoice-number">{{
                        'APP.CONCIERGE.ASSETS_PURCHASE_INVOICE' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="asset-purchase-order-form-invoice-number"
                            [placeholder]="
                                'APP.CONCIERGE.ASSETS_PURCHASE_INVOICE'
                                    | translate
                            "
                            [formField]="form.invoice_number"
                        />
                        <div error>
                            {{
                                'APP.CONCIERGE.ASSETS_PURCHASE_INVOICE_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex space-x-2">
                    <div class="flex flex-1 flex-col space-y-2">
                        <label
                            for="asset-purchase-order-form-purchase-date"
                            id="asset-purchase-order-form-purchase-date-label"
                            >{{
                                'APP.CONCIERGE.ASSETS_PURCHASE_DATE' | translate
                            }}</label
                        >
                        <a-date-field
                            role="group"
                            aria-labelledby="asset-purchase-order-form-purchase-date-label"
                            [from]="from.valueOf()"
                            [formField]="form.purchase_date"
                        ></a-date-field>
                    </div>
                    <div class="flex flex-1 flex-col space-y-2">
                        <label for="asset-purchase-order-form-unit-price">{{
                            'APP.CONCIERGE.ASSETS_PURCHASE_PRICE' | translate
                        }}</label>
                        <app-form-field class="w-full">
                            <div prefix>$</div>
                            <input
                                id="asset-purchase-order-form-unit-price"
                                [formField]="form.unit_price"
                            />
                        </app-form-field>
                    </div>
                </div>
                <div class="flex space-x-2">
                    <div class="flex flex-1 flex-col space-y-2">
                        <label
                            for="asset-purchase-order-form-depreciation-start-date"
                            id="asset-purchase-order-form-depreciation-start-date-label"
                        >
                            {{
                                'APP.CONCIERGE.ASSETS_PURCHASE_START'
                                    | translate
                            }}
                        </label>
                        <a-date-field
                            role="group"
                            aria-labelledby="asset-purchase-order-form-depreciation-start-date-label"
                            [from]="from.valueOf()"
                            [formField]="form.expected_service_start_date"
                        ></a-date-field>
                    </div>
                    <div class="flex flex-1 flex-col space-y-2">
                        <label
                            for="asset-purchase-order-form-depreciation-end-date"
                            id="asset-purchase-order-form-depreciation-end-date-label"
                        >
                            {{
                                'APP.CONCIERGE.ASSETS_PURCHASE_END' | translate
                            }}
                        </label>
                        <a-date-field
                            role="group"
                            aria-labelledby="asset-purchase-order-form-depreciation-end-date-label"
                            [formField]="form.expected_service_end_date"
                        ></a-date-field>
                    </div>
                </div>
                @if (item()?.id) {
                    <h3 class="mb-2 font-medium">
                        {{
                            'APP.CONCIERGE.ASSETS_PURCHASE_ASSETS'
                                | translate
                                    : {
                                          count: asset_list().length || '0',
                                      }
                        }}
                    </h3>
                }
                @if (item()?.id) {
                    <!-- Narrow screens fold columns into the row details, so the
                         table fits the form -->
                    <simple-table
                        class="text-sm"
                        [data]="asset_list()"
                        [columns]="[
                            {
                                key: 'name',
                                name: 'FORM.NAME' | translate,
                                size: 'minmax(8rem, 1fr)',
                                sticky: 'start',
                            },
                            {
                                key: 'identifier',
                                name: 'FORM.DISPLAY_NAME' | translate,
                                size: 'minmax(8rem, 1fr)',
                                priority: 1,
                            },
                            {
                                key: 'serial_number',
                                name:
                                    'APP.CONCIERGE.ASSETS_ITEM_ASSET_SERIAL'
                                    | translate,
                                size: 'minmax(8rem, 1fr)',
                                priority: 2,
                            },
                        ]"
                        [empty_message]="
                            'APP.CONCIERGE.ASSETS_PURCHASE_ASSETS_EMPTY'
                                | translate
                        "
                    ></simple-table>
                }
            </form>
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        FullscreenModalShellComponent,
        SimpleTableComponent,
        TranslatePipe,
        DateFieldComponent,
        FormFieldComponent,
        FormField,
    ],
})
export class AssetPurchaseOrderFormComponent
    extends AsyncHandler
    implements OnInit
{
    private _state = inject(AssetManagerStateService);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _org = inject(OrganisationService);

    private readonly _form_ref = generateAssetPurchaseOrderForm();
    public readonly form = this._form_ref.form;
    public readonly model = this._form_ref.model;
    public readonly loading = signal('');
    public readonly product_id = signal('');
    public readonly _id = signal('');
    public readonly item = signal<AssetPurchaseOrder | null>(null);
    public readonly from = addYears(Date.now(), -5);
    /** Id of the active building. Changes only when the id changes. */
    private readonly _building_id = computed(
        () => this._org.active_building()?.id,
    );
    private readonly _asset_list = resource({
        params: () => ({
            id: this._id(),
            building: this._building_id(),
        }),
        defaultValue: [] as any[],
        loader: async ({ params, abortSignal }) => {
            if (!params.id || !params.building) return [];
            const signal = abortSignal;
            const [asset_list, groups] = await Promise.all([
                queryAssets({ order_id: params.id }, { signal }),
                queryAllPages(
                    queryAssetTypes(
                        { zone_id: this._org.building.id, limit: 200 },
                        { signal },
                    ),
                ),
            ]);
            return asset_list.data.map((asset) => ({
                ...asset,
                name:
                    groups.find((_) => _.id === asset.asset_type_id)?.name ||
                    asset.id,
            }));
        },
    });
    public readonly asset_list = this._asset_list.value;

    public get base_route() {
        return this._state.base_route;
    }

    public ngOnInit() {
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe(async (params) => {
                if (params.get('id')) {
                    this.loading.set(
                        i18n('APP.CONCIERGE.ASSETS_PURCHASE_LOADING'),
                    );
                    const asset = await asset_purchase_orders
                        .show({ id: params.get('id') })
                        .then(orThrow)
                        .catch(() => null);
                    if (!asset) {
                        notifyError(
                            i18n('APP.CONCIERGE.ASSETS_PURCHASE_LOAD_ERROR'),
                        );
                        this._router.navigate([this.base_route]);
                        return this.loading.set('');
                    }
                    patchSignalModel(this.model, {
                        ...asset,
                        purchase_date: asset.purchase_date * 1000,
                        expected_service_end_date:
                            asset.expected_service_end_date * 1000,
                        expected_service_start_date:
                            asset.expected_service_start_date * 1000,
                    });
                    this.item.set(asset);
                    this._id.set(asset.id);
                    this.loading.set('');
                }
                if (params.get('group_id')) {
                    this.product_id.set(params.get('group_id'));
                }
            }),
        );
        this._state.setOptions({ active_item: null });
    }

    public async save() {
        if (!this.form().valid()) return;
        this.loading.set(i18n('APP.CONCIERGE.ASSETS_PURCHASE_SAVING'));
        const data = { ...this.model() };
        data.purchase_date = getUnixTime(data.purchase_date) || null;
        data.expected_service_start_date =
            getUnixTime(data.expected_service_start_date) ||
            this.item()?.expected_service_start_date ||
            null;
        data.expected_service_end_date =
            getUnixTime(data.expected_service_end_date) ||
            this.item()?.expected_service_end_date ||
            null;
        data.unit_price = +data.unit_price;
        await saveAssetPurchaseOrder(data).catch((e) => {
            this.loading.set('');
            notifyError(
                i18n('APP.CONCIERGE.ASSETS_PURCHASE_SAVE_ERROR', {
                    error: e.message || e,
                }),
            );
            throw e;
        });
        this.form().reset();
        notifySuccess(i18n('APP.CONCIERGE.ASSETS_PURCHASE_SAVE_SUCCESS'));
        this._state.postChange();
        if (this.product_id()) {
            this._router.navigate([this.base_route, 'view', this.product_id()]);
        } else {
            this._router.navigate([this.base_route, 'list', 'purchase-orders']);
        }
        this.loading.set('');
    }
}
