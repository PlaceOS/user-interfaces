import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AssetPurchaseOrder } from '@placeos/common';
import { SimpleTableComponent, TranslatePipe } from '@placeos/components';
import { AssetManagerStateService } from './asset-manager-state.service';

@Component({
    selector: 'app-asset-purchase-order-list',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="mt-4 h-[calc(100%-1rem)]">
            <simple-table
                class="pb-4 text-sm"
                [fill]="true"
                purchase-orders
                [data]="purchase_orders()"
                [columns]="[
                    {
                        key: 'purchase_order_number',
                        name:
                            'APP.CONCIERGE.ASSETS_PURCHASE_NUMBER' | translate,
                        size: 'minmax(9rem, 1.2fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'invoice_number',
                        name:
                            'APP.CONCIERGE.ASSETS_PURCHASE_INVOICE' | translate,
                        size: 'minmax(9rem, 1fr)',
                        priority: 1,
                    },
                    {
                        key: 'purchase_date',
                        name: 'APP.CONCIERGE.ASSETS_PURCHASE_DATE' | translate,
                        content: date_template,
                        size: '9rem',
                        priority: 2,
                    },
                    {
                        key: 'expected_service_start_date',
                        name: 'APP.CONCIERGE.ASSETS_PURCHASE_START' | translate,
                        content: date_template,
                        size: '9rem',
                        priority: 3,
                    },
                    {
                        key: 'expected_service_end_date',
                        name: 'APP.CONCIERGE.ASSETS_PURCHASE_END' | translate,
                        content: date_template,
                        size: '9rem',
                        priority: 4,
                    },
                ]"
                [empty_message]="
                    (filters().search
                        ? 'APP.CONCIERGE.ASSETS_PURCHASE_SEARCH_EMPTY'
                        : 'APP.CONCIERGE.ASSETS_PURCHASE_EMPTY'
                    ) | translate
                "
                [filter]="filters().search"
                [sortable]="true"
                (rowClicked)="editOrder($event)"
            ></simple-table>
        </div>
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
    `,
    styles: [
        `
            :host {
                display: block;
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [CommonModule, SimpleTableComponent, TranslatePipe],
})
export class AssetPurchaseOrderListComponent {
    private _state = inject(AssetManagerStateService);
    private readonly _uses_lists = this._state.use('purchase_orders');
    private _router = inject(Router);

    public readonly now = Date.now();
    public readonly purchase_orders = computed(() => {
        const search = this._state.options().search;
        const list = this._state.purchase_orders();
        return (list || []).filter(
            (_) =>
                !search ||
                _.purchase_order_number
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                _.invoice_number?.toLowerCase().includes(search.toLowerCase()),
        );
    });
    public readonly filters = this._state.options;

    public editOrder(order: AssetPurchaseOrder) {
        this._router.navigate(
            [this._state.base_route, 'manage', 'purchase-order'],
            {
                queryParams: { id: order.id },
            },
        );
    }
}
