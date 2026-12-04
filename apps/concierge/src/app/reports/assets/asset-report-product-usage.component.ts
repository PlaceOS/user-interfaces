import { Component, computed, inject, input } from '@angular/core';
import { downloadFile, jsonToCsv } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    ReportMetricGuideComponent,
    ReportMetricGuideItem,
} from '../report-metric-guide.component';
import { AssetsReportService } from './assets-report.service';

const TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Bookings',
        description:
            'Active asset request bookings that include at least one asset from the product.',
    },
    {
        label: 'Assets booked',
        description:
            'Number of booked asset IDs across active requests that belong to the product.',
    },
    {
        label: 'Assets available',
        description: 'Total assets configured for the product.',
    },
];

@Component({
    selector: 'asset-report-product-usage',
    template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{
                        'APP.CONCIERGE.REPORTS_ASSETS_PRDOUCTS_HEADER'
                            | translate
                    }}
                </h3>
                @if (!print()) {
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                        (click)="download()"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                    >
                        <icon>download</icon>
                    </button>
                }
                <placeos-report-metric-guide
                    title="Table column calculations"
                    [items]="table_metric_guide"
                    [inline]="true"
                />
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="products()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'FORM.NAME' | translate,
                            size: 'minmax(8.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'booking_count',
                            name: 'RESOURCE.BOOKINGS' | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'booked_count',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_BOOKED'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'asset_count',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_AVAILABLE'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        SimpleTableComponent,
        TranslatePipe,
        IconComponent,
        TooltipDirective,
        ReportMetricGuideComponent,
    ],
})
export class AssetReportProductUsageComponent {
    private _state = inject(AssetsReportService);

    public readonly print = input(false);
    public readonly table_metric_guide = TABLE_METRIC_GUIDE;
    private readonly _stats = this._state.stats;
    public readonly products = computed(() => {
        const { bookings, products } = this._stats();
        return products
            .map((p) => {
                const product_bookings = bookings.filter((b) =>
                    p.assets.find(({ id }) => b.asset_ids.includes(id)),
                );
                return {
                    name: p.name,
                    booking_count: product_bookings.length,
                    booked_count: product_bookings.reduce(
                        (acc, b) =>
                            acc +
                            b.asset_ids.filter((asset_id) =>
                                p.assets.find(({ id }) => asset_id === id),
                            ).length,
                        0,
                    ),
                    asset_count: p.assets.length,
                };
            })
            .filter((p) => p.booking_count > 0);
    });

    public readonly download = async () => {
        downloadFile(
            'report-assets-product-usage.csv',
            jsonToCsv(this.products()),
        );
    };
}
