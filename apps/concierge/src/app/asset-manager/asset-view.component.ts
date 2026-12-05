import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    effect,
    inject,
    Injector,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { removeAssetRequests } from '@placeos/assets';
import {
    Asset,
    AssetPurchaseOrder,
    AsyncHandler,
    notifyError,
    OrganisationService,
    unique,
} from '@placeos/common';
import {
    CustomTooltipComponent,
    IconComponent,
    ImageCarouselComponent,
    SimpleTableComponent,
    SpinnerComponent,
    TabsComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { asset_purchase_orders, assets } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { addMinutes } from 'date-fns';
import { AssetLocationModalComponent } from './asset-location-modal.component';
import { AssetManagerStateService } from './asset-manager-state.service';

import { Dialog } from '@angular/cdk/dialog';
import { confirmAction, errorText } from '../ui/modal-actions';
@Component({
    selector: 'asset-view',
    template: `
        @if (!loading() && item()) {
            <div class="flex h-full w-full flex-col">
                <div
                    class="bg-base-100 flex w-full space-x-2 pt-8 pr-8 pb-4 pl-4"
                >
                    <a
                        icon
                        ripple
                        [routerLink]="['/book/assets', 'list', 'items']"
                        [attr.aria-label]="'COMMON.BACK' | translate"
                    >
                        <icon>arrow_back</icon>
                    </a>
                    <div class="flex flex-col">
                        <h2 class="text-2xl font-medium">
                            {{
                                'APP.CONCIERGE.ASSETS_MANAGE_HEADER' | translate
                            }}
                        </h2>
                        <div>{{ item()?.name }}</div>
                    </div>
                    <div class="flex-1"></div>
                    <a
                        btn
                        ripple
                        class="h-12 w-32"
                        [routerLink]="[base_route, 'manage', 'group']"
                        [queryParams]="{
                            id: item()?.id,
                        }"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-xl">edit</icon>
                            <div class="pr-2">
                                {{ 'COMMON.EDIT' | translate }}
                            </div>
                        </div>
                    </a>
                    <button
                        btn
                        ripple
                        customTooltip
                        class="border-error bg-base-100 text-error h-12 w-32"
                        [content]="delete_tooltip"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-xl">delete</icon>
                            <div class="pr-2">
                                {{ 'COMMON.DELETE' | translate }}
                            </div>
                        </div>
                    </button>
                </div>
                <div class="mb-4 flex items-center space-x-4 px-8">
                    <div
                        class="bg-base-200 h-64 w-[24rem] flex-1 overflow-hidden rounded-xl"
                    >
                        <image-carousel
                            [images]="item()?.images || []"
                        ></image-carousel>
                    </div>
                    <div
                        class="border-base-300 flex h-64 w-1/2 flex-1 flex-col space-y-4 rounded-lg border p-4"
                    >
                        <div class="h-1/2 w-full flex-1 overflow-auto">
                            @if (item()?.description) {
                                {{ item()?.description || '~No Description~' }}
                            } @else {
                                <span class="opacity-70">{{
                                    'COMMON.NO_DESCRIPTION' | translate
                                }}</span>
                            }
                        </div>
                        <div
                            class="divide-base-200 border-base-200 bg-base-100 w-full divide-y rounded-sm border"
                        >
                            <div
                                class="flex h-16 items-center justify-between p-2"
                            >
                                <div class="pl-2">
                                    {{
                                        'APP.CONCIERGE.ASSETS_ITEM_AVAILABLE'
                                            | translate
                                                : {
                                                      count: available_count(),
                                                  }
                                    }}
                                </div>
                                <!-- <button btn ripple [disabled]="available_count() === 0">
                                    Assign to Location
                                </button> -->
                            </div>
                            <div
                                class="flex h-16 items-center justify-between p-2"
                            >
                                <div class="pl-2">
                                    {{
                                        'APP.CONCIERGE.ASSETS_ITEM_IN_USE'
                                            | translate
                                                : {
                                                      count: requests().length,
                                                  }
                                    }}
                                </div>
                                <button
                                    btn
                                    ripple
                                    (click)="viewLocations()"
                                    [disabled]="available_count() !== 0"
                                >
                                    {{
                                        'APP.CONCIERGE.ASSETS_ITEM_VIEW_LOCATIONS'
                                            | translate
                                    }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <app-tabs
                    [labels]="[
                        'APP.CONCIERGE.ASSETS_ITEM_TAB_ASSETS' | translate,
                        'APP.CONCIERGE.ASSETS_ITEM_TAB_SPECS' | translate,
                        'APP.CONCIERGE.ASSETS_ITEM_TAB_PURCHASE_INFO'
                            | translate,
                    ]"
                    [(selectedIndex)]="tab"
                />
                <!-- The specifications scroll here. The tables fill the panel
                     and scroll themselves, so their headers stick. -->
                <div role="tabpanel" class="h-px flex-1 overflow-auto">
                    @switch (tab()) {
                        @case (0) {
                            <div
                                class="mx-auto flex h-full max-w-[768px] flex-col px-8 py-4"
                            >
                                <div
                                    class="mb-2 flex w-full items-center space-x-2"
                                >
                                    <a
                                        btn
                                        ripple
                                        class="flex-1"
                                        [routerLink]="[
                                            base_route,
                                            'manage',
                                            'asset',
                                        ]"
                                        [queryParams]="{
                                            group_id: item()?.id,
                                        }"
                                    >
                                        {{
                                            'APP.CONCIERGE.ASSETS_ITEM_ASSET_ADD'
                                                | translate
                                        }}
                                    </a>
                                    <a
                                        btn
                                        ripple
                                        class="flex-1"
                                        [routerLink]="[
                                            base_route,
                                            'manage',
                                            'asset-bulk',
                                        ]"
                                        [queryParams]="{
                                            group_id: item()?.id,
                                        }"
                                    >
                                        {{
                                            'APP.CONCIERGE.ASSETS_BULK_ADD'
                                                | translate
                                        }}
                                    </a>
                                </div>
                                <simple-table
                                    class="min-h-0 flex-1 text-sm"
                                    [fill]="true"
                                    [data]="asset_list()"
                                    [columns]="[
                                        {
                                            key: 'id',
                                            name:
                                                'APP.CONCIERGE.ASSETS_ITEM_ASSET_ID'
                                                | translate,
                                            size: 'minmax(10rem, 1.2fr)',
                                            sticky: 'start',
                                            truncate: 'middle',
                                        },
                                        {
                                            key: 'identifier',
                                            name:
                                                'FORM.DISPLAY_NAME' | translate,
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
                                        {
                                            key: 'actions',
                                            name: ' ',
                                            content: action_template,
                                            size: '5.5rem',
                                            sortable: false,
                                            sticky: 'end',
                                        },
                                    ]"
                                    [empty_message]="
                                        'APP.CONCIERGE.ASSETS_ITEM_ASSET_EMPTY'
                                            | translate
                                    "
                                    [sortable]="true"
                                ></simple-table>
                                <ng-template #action_template let-row="row">
                                    <div row-actions>
                                        <a
                                            icon
                                            default
                                            ripple
                                            class="text-[0.8rem]"
                                            [routerLink]="[
                                                base_route,
                                                'manage',
                                                'asset',
                                            ]"
                                            [queryParams]="{
                                                id: row.id,
                                                group_id: item()?.id,
                                            }"
                                            [appTooltip]="
                                                'APP.CONCIERGE.ASSETS_EDIT'
                                                    | translate
                                            "
                                            [attr.aria-label]="
                                                'APP.CONCIERGE.ASSETS_EDIT'
                                                    | translate
                                            "
                                        >
                                            <icon class="text-[1.5em]"
                                                >edit</icon
                                            >
                                        </a>
                                        <button
                                            icon
                                            default
                                            ripple
                                            error
                                            class="text-[0.8rem]"
                                            (click)="removeAsset(row)"
                                            [appTooltip]="
                                                'APP.CONCIERGE.ASSETS_ITEM_ASSET_REMOVE'
                                                    | translate
                                            "
                                            [attr.aria-label]="
                                                'APP.CONCIERGE.ASSETS_ITEM_ASSET_REMOVE'
                                                    | translate
                                            "
                                        >
                                            <icon class="text-[1.5em]"
                                                >delete</icon
                                            >
                                        </button>
                                    </div>
                                </ng-template>
                            </div>
                        }
                        @case (1) {
                            <div class="mx-auto max-w-[768px] px-8 py-4">
                                <h3 class="p-2">
                                    {{
                                        'APP.CONCIERGE.ASSETS_ITEM_GENERAL'
                                            | translate
                                    }}
                                </h3>
                                <div
                                    data-table
                                    class="border-base-200 bg-base-100 border"
                                >
                                    <div
                                        class="even:bg-base-200 flex items-center justify-between p-2"
                                    >
                                        <div
                                            class="w-32 flex-1 text-sm font-medium"
                                        >
                                            {{
                                                'APP.CONCIERGE.ASSETS_ITEM_BRAND'
                                                    | translate
                                            }}
                                        </div>
                                        <div>
                                            {{ item()?.brand || '~None~' }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        }
                        @case (2) {
                            <div
                                class="mx-auto flex h-full max-w-[768px] flex-col items-start px-8 py-4"
                            >
                                <a
                                    btn
                                    ripple
                                    class="mb-2"
                                    [routerLink]="[
                                        base_route,
                                        'manage',
                                        'purchase-order',
                                    ]"
                                    [queryParams]="{
                                        group_id: item()?.id,
                                    }"
                                >
                                    {{
                                        'APP.CONCIERGE.ASSETS_PURCHASE_ADD'
                                            | translate
                                    }}
                                </a>
                                <simple-table
                                    class="min-h-0 w-full flex-1 text-sm"
                                    asset-purchases
                                    [fill]="true"
                                    [data]="item()?.purchase_orders || []"
                                    [columns]="[
                                        {
                                            key: 'purchase_order_number',
                                            name:
                                                'APP.CONCIERGE.ASSETS_PURCHASE_NUMBER'
                                                | translate,
                                            size: 'minmax(9rem, 1.2fr)',
                                            sticky: 'start',
                                        },
                                        {
                                            key: 'invoice_number',
                                            name:
                                                'APP.CONCIERGE.ASSETS_PURCHASE_INVOICE'
                                                | translate,
                                            size: 'minmax(8rem, 1fr)',
                                            priority: 1,
                                        },
                                        {
                                            key: 'expected_service_start_date',
                                            name:
                                                'APP.CONCIERGE.ASSETS_PURCHASE_START'
                                                | translate,
                                            content: date_template,
                                            size: '9rem',
                                            priority: 3,
                                        },
                                        {
                                            key: 'expected_service_end_date',
                                            name:
                                                'APP.CONCIERGE.ASSETS_PURCHASE_END'
                                                | translate,
                                            content: date_template,
                                            size: '9rem',
                                            priority: 2,
                                        },
                                        {
                                            key: 'actions',
                                            name: ' ',
                                            content: po_action_template,
                                            size: '5.5rem',
                                            sortable: false,
                                            sticky: 'end',
                                        },
                                    ]"
                                    [empty_message]="
                                        'APP.CONCIERGE.ASSETS_ITEM_PURCHASES_EMPTY'
                                            | translate
                                    "
                                    [sortable]="true"
                                ></simple-table>
                                <ng-template #po_action_template let-row="row">
                                    <div row-actions>
                                        <a
                                            icon
                                            default
                                            ripple
                                            class="text-[0.8rem]"
                                            [routerLink]="[
                                                base_route,
                                                'manage',
                                                'purchase-order',
                                            ]"
                                            [queryParams]="{
                                                id: row.id,
                                                group_id: row?.id,
                                            }"
                                            [attr.aria-label]="
                                                'COMMON.EDIT' | translate
                                            "
                                        >
                                            <icon class="text-[1.5em]"
                                                >edit</icon
                                            >
                                        </a>
                                        <button
                                            icon
                                            default
                                            ripple
                                            error
                                            class="text-[0.8rem]"
                                            (click)="removePurchaseOrder(row)"
                                            [attr.aria-label]="
                                                'COMMON.DELETE' | translate
                                            "
                                        >
                                            <icon class="text-[1.5em]"
                                                >delete</icon
                                            >
                                        </button>
                                    </div>
                                </ng-template>
                            </div>
                        }
                    }
                </div>
            </div>
        } @else {
            <div
                class="flex h-full w-full flex-col items-center justify-center space-y-2"
            >
                <app-spinner [diameter]="32"></app-spinner>
                <p>{{ 'APP.CONCIERGE.ASSETS_ITEM_LOADING' | translate }}</p>
            </div>
        }
        <ng-template #date_template let-data="data">
            @if (data) {
                <span class="truncate px-3 tabular-nums">
                    {{ data * 1000 | date: 'mediumDate' }}
                </span>
            } @else {
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            }
        </ng-template>
        <ng-template #delete_tooltip>
            @if (!deleting()) {
                <div
                    class="bg-base-100 my-2 w-[18rem] rounded-sm p-4 text-center"
                >
                    <p>
                        {{ 'APP.CONCIERGE.ASSETS_ITEM_DELETE_MSG' | translate }}
                    </p>
                    <div class="mt-6 flex items-center space-x-2">
                        <button
                            btn
                            ripple
                            class="inverse w-24 flex-1"
                            (click)="closeTooltip()"
                        >
                            {{ 'COMMON.NO' | translate }}
                        </button>
                        <button
                            btn
                            ripple
                            class="error w-24 flex-1"
                            (click)="deleteAsset()"
                        >
                            {{
                                'APP.CONCIERGE.ASSETS_ITEM_DELETE_ACTION'
                                    | translate
                            }}
                        </button>
                    </div>
                </div>
            } @else {
                <div
                    class="bg-base-100 my-2 flex h-36 w-64 flex-col items-center justify-center space-y-2 rounded-sm p-4"
                >
                    <app-spinner [diameter]="32"></app-spinner>
                    <p>
                        {{
                            'APP.CONCIERGE.ASSETS_ITEM_DELETE_LOADING'
                                | translate
                        }}
                    </p>
                </div>
            }
        </ng-template>
    `,
    styles: [
        `
            :host {
                height: 100%;
            }
        `,
    ],
    imports: [
        CommonModule,
        RouterModule,
        SpinnerComponent,
        TranslatePipe,
        SimpleTableComponent,
        TabsComponent,
        TooltipDirective,
        ImageCarouselComponent,
        IconComponent,
        CustomTooltipComponent,
    ],
})
export class AssetViewComponent extends AsyncHandler implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _state = inject(AssetManagerStateService);
    private readonly _uses_lists = this._state.use('requests');
    private _dialog = inject(Dialog);
    private _org = inject(OrganisationService);
    private _injector = inject(Injector);

    public readonly loading = signal(false);
    public readonly deleting = signal(false);
    /** Index of the selected tab */
    public readonly tab = signal(0);
    public readonly item = this._state.active_product;
    public readonly extra_assets = this._state.extra_assets;
    private readonly _removed_asset_ids = signal<ReadonlySet<string>>(
        new Set(),
    );
    public readonly asset_list = computed(() => {
        const item = this.item();
        if (!item) return [];
        const removed_asset_ids = this._removed_asset_ids();
        return unique(
            [
                ...item.assets,
                ...this.extra_assets().filter(
                    (_) => _.asset_type_id === item.id,
                ),
            ],
            'id',
        ).filter((asset) => !removed_asset_ids.has(asset.id));
    });
    public readonly requests_source = this._state.active_product_requests;
    public readonly requests = computed(() =>
        this.requests_source().filter(
            (_) =>
                _.date <= Date.now() &&
                addMinutes(_.date, _.duration).valueOf() >= Date.now(),
        ),
    );
    public readonly available_count = computed(
        () => this.asset_list().length - this.requests().length,
    );

    public readonly _tooltip_el = viewChild(CustomTooltipComponent);

    public async deleteAsset() {
        this.deleting.set(true);
        try {
            await this._state.deleteActiveProduct();
            this._router.navigate([this._state.base_route, 'list', 'items']);
        } catch (e) {
            notifyError(`Failed to delete asset. ${errorText(e)}`);
        } finally {
            this.deleting.set(false);
            this.closeTooltip();
        }
    }

    public closeTooltip() {
        this._tooltip_el()?.close();
    }

    public get code() {
        return this._org.currency_code;
    }

    public get base_route() {
        return this._state.base_route;
    }

    public viewLocations() {
        this._dialog.open(AssetLocationModalComponent);
    }

    public ngOnInit() {
        this.loading.set(true);
        this.subscription(
            'route.params',
            this._route.paramMap.subscribe((params) => {
                if (params.has('id')) {
                    this._state.setOptions({ active_item: params.get('id') });
                }
            }),
        );
        // Wait for the asset request to finish. Go back to the list only
        // when the server has no such asset or the request failed.
        const ref = effect(
            () => {
                const status = this._state.active_product_status();
                if (this._state.active_product()) {
                    this.loading.set(false);
                } else if (status === 'resolved') {
                    notifyError('Unable to find the selected asset.');
                    this._router.navigate([this._state.base_route]);
                } else return;
                ref.destroy();
            },
            { injector: this._injector },
        );
    }

    public async removeAsset(asset: Asset) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: 'Delete asset',
                content: `Are you sure you want to delete this asset?`,
                confirm_text: 'Delete',
                icon: { content: 'delete' },
            },
            {
                loading: 'Deleting asset...',
                action: async () => {
                    await assets.destroy({ id: asset.id }).then(orThrow);
                    await removeAssetRequests(asset.id);
                },
                error: (e) => `Failed to delete asset. ${errorText(e)}`,
            },
        );
        if (!removed) return;
        this._removed_asset_ids.update(
            (removed_asset_ids) => new Set([...removed_asset_ids, asset.id]),
        );
        this._state.setExtraAssets(
            this.extra_assets().filter((item) => item.id !== asset.id),
        );
        this._state.postChange();
    }

    public async removePurchaseOrder(asset: AssetPurchaseOrder) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: 'Delete purchase order',
                content: `Are you sure you want to delete this purchase order?`,
                confirm_text: 'Delete',
                icon: { content: 'delete' },
            },
            {
                loading: 'Deleting purchase order...',
                action: () =>
                    asset_purchase_orders
                        .destroy({ id: asset.id })
                        .then(orThrow),
                error: (e) =>
                    `Failed to delete purchase order. ${errorText(e)}`,
            },
        );
        if (!removed) return;
        const item = this._state.active_product();
        if (!item) return;
        this._state.setOptions({ active_item: '' });
        setTimeout(
            () => this._state.setOptions({ active_item: item.id }),
            1000,
        );
    }
}
