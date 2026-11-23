import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormField } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { generateAssetForm, saveAsset } from '@placeos/assets';
import {
    AssetGroup,
    AsyncHandler,
    OrganisationService,
    getInvalidSignalFields,
    notifyError,
    notifySuccess,
    patchSignalModel,
} from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    OptionComponent,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import { asset_types, assets } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { AssetManagerStateService } from './asset-manager-state.service';

@Component({
    selector: 'asset-form',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.ASSETS_EDIT'
                    : 'APP.CONCIERGE.ASSETS_NEW'
                ) | translate
            "
            [close]="
                product() ? [base_route, 'view', product()?.id] : [base_route]
            "
            [loading]="loading()"
            (confirm)="save()"
        >
            <form>
                <div class="flex flex-1 flex-col space-y-2">
                    <label for="asset-form-name">{{
                        'APP.CONCIERGE.ASSETS_PRODUCT' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="asset-form-name"
                            [ngModel]="product()?.name || 'No Product'"
                            [ngModelOptions]="{ standalone: true }"
                            [disabled]="true"
                        />
                    </app-form-field>
                </div>
                <div class="flex items-center space-x-2">
                    <div class="flex flex-1 flex-col space-y-2">
                        <label for="asset-form-serial-number">{{
                            'APP.CONCIERGE.ASSETS_ITEM_ASSET_SERIAL' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="asset-form-serial-number"
                                [placeholder]="
                                    'APP.CONCIERGE.ASSETS_ITEM_ASSET_SERIAL'
                                        | translate
                                "
                                [formField]="form.serial_number"
                            />
                            <div error>
                                {{
                                    'APP.CONCIERGE.ASSETS_SERIAL_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex flex-1 flex-col space-y-2">
                        <label for="asset-form-identifier">{{
                            'FORM.DISPLAY_NAME' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="asset-form-identifier"
                                [placeholder]="'FORM.DISPLAY_NAME' | translate"
                                [formField]="form.identifier"
                            />
                            <div error>
                                {{
                                    'APP.CONCIERGE.ASSETS_NAME_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                </div>
                <div class="flex flex-1 flex-col space-y-2">
                    <label
                        for="asset-form-purchase-order-id"
                        id="asset-form-purchase-order-id-label"
                        >{{
                            'APP.CONCIERGE.ASSETS_ORDER_ID' | translate
                        }}</label
                    >
                    <app-form-field>
                        <app-select
                            aria-labelledby="asset-form-purchase-order-id-label"
                            [formField]="form.purchase_order_id"
                            [placeholder]="
                                'APP.CONCIERGE.ASSETS_ORDER_SELECT' | translate
                            "
                        >
                            @for (order of purchase_orders(); track order) {
                                <app-option [value]="order.id">
                                    {{
                                        order.purchase_order_number ||
                                            order.invoice_number
                                    }}
                                </app-option>
                            }
                            @if (!purchase_orders().length) {
                                <app-option
                                    class="opacity-70"
                                    [disabled]="true"
                                >
                                    {{
                                        'APP.CONCIERGE.ASSETS_ORDER_ID_EMPTY'
                                            | translate
                                    }}
                                </app-option>
                            }
                        </app-select>
                        <div error>
                            {{
                                'APP.CONCIERGE.ASSETS_ORDER_ID_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-1 flex-col space-y-2">
                    <label for="asset-form-serial-number-2">{{
                        'APP.CONCIERGE.ASSETS_BARCODE' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="asset-form-serial-number-2"
                            [placeholder]="
                                'APP.CONCIERGE.ASSETS_BARCODE' | translate
                            "
                            [formField]="form.barcode"
                        />
                        <div error>
                            {{
                                'APP.CONCIERGE.ASSETS_BARCODE_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                </div>
            </form>
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        FullscreenModalShellComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        TranslatePipe,
        FormsModule,
        FormField,
    ],
})
export class AssetFormComponent extends AsyncHandler implements OnInit {
    private _state = inject(AssetManagerStateService);
    private readonly _uses_lists = this._state.use('purchase_orders');
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _org = inject(OrganisationService);

    private readonly _form_ref = generateAssetForm();
    public readonly form = this._form_ref.form;
    public readonly model = this._form_ref.model;
    public readonly purchase_orders = this._state.purchase_orders;
    public readonly product = signal<AssetGroup | null>(null);
    public readonly loading = signal('');

    public get base_route() {
        return this._state.base_route;
    }

    public ngOnInit() {
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe(async (params) => {
                if (params.get('id')) {
                    this.loading.set('Loading Asset Details...');
                    const asset = await assets
                        .show({ id: params.get('id') })
                        .then(orThrow)
                        .catch(() => null);
                    if (!asset) {
                        notifyError('Unable to load asset details.');
                        this._router.navigate([this.base_route]);
                        return this.loading.set('');
                    }
                    patchSignalModel(this.model, asset);
                    this.loading.set('');
                }
                if (params.get('group_id')) {
                    this.loading.set('Loading Product Details...');
                    const product = await asset_types
                        .show({ id: params.get('group_id') })
                        .then(orThrow)
                        .catch(() => null);
                    if (!product) {
                        notifyError(
                            'Unable to load associated product details.',
                        );
                        this._router.navigate([this.base_route]);
                        return this.loading.set('');
                    }
                    this.product.set(product);
                    patchSignalModel(this.model, { asset_type_id: product.id });
                    this.loading.set('');
                }
            }),
        );
        this._state.setOptions({ active_item: null });
    }

    public async save() {
        if (!this.form().valid()) {
            return notifyError(
                `Some fields are invalid. [${getInvalidSignalFields(
                    this.form,
                    this.model,
                )}]`,
            );
        }
        this.loading.set('Saving Product...');
        const data = this.model();
        const item = await saveAsset({
            ...data,
            zone_id: this._org.building.id,
        }).catch((e) => {
            this.loading.set('');
            notifyError(`Error saving asset: ${e.message}`);
            throw e;
        });
        this.form().reset();
        this._state.postChange();
        this._state.setExtraAssets(
            [item].map((d) => ({ ...d, asset_type_id: this.product()?.id })),
        );
        notifySuccess('Asset saved successfully.');
        this._router.navigate([this.base_route, 'view', this.product()?.id]);
        this.loading.set('');
    }
}
