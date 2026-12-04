import { Component, computed, inject, input } from '@angular/core';
import { downloadFile, jsonToCsv, unique } from '@placeos/common';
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
            'Linked events hosted by the user in the selected asset report period.',
    },
    {
        label: 'Assets booked',
        description:
            'Distinct asset IDs from active asset request bookings made for the user.',
    },
    {
        label: 'Asset types',
        description:
            "Distinct product names matched from the user's booked asset IDs.",
    },
];

@Component({
    selector: 'asset-report-users',
    template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_ASSETS_REQUESTEES' | translate }}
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
                    [data]="users()"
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
                            key: 'asset_count',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_BOOKED'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'asset_types',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_TYPES'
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
export class AssetReportUsersComponent {
    private _state = inject(AssetsReportService);

    public readonly print = input(false);
    public readonly table_metric_guide = TABLE_METRIC_GUIDE;
    private readonly _stats = this._state.stats;
    public readonly users = computed(() => {
        const { events, bookings, products } = this._stats();
        const data = unique(events, 'host').map((user_event) => {
            const host_bookings = bookings.filter(
                (b) => b.booked_by_email === user_event.host,
            );
            const booked_assets = unique(
                host_bookings.map((_) => _.asset_ids).flat(),
            );
            const booked_products = unique(
                booked_assets.map(
                    (i) =>
                        products.find((p) => p.assets.find((_) => _.id === i))
                            ?.name,
                ),
            );
            return {
                name:
                    user_event.organiser?.name ||
                    user_event.organiser?.email ||
                    user_event.host,
                booking_count: events.filter(
                    (event) => event.host === user_event.host,
                ).length,
                asset_count: booked_assets.length,
                asset_types: booked_products.length || 0,
            };
        });
        return data;
    });

    public readonly download = async () => {
        downloadFile('report-assets-users.csv', jsonToCsv(this.users()));
    };
}
