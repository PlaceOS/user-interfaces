import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { OrganisationService, SettingsService } from '@placeos/common';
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
import { CateringReportStateService } from './catering-report-state.service';

const TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Time',
        description:
            'Order delivery time from the catering order deliver-at timestamp.',
    },
    {
        label: 'Items',
        description: 'Item count recorded on the catering order.',
    },
    {
        label: 'Total cost',
        description:
            'Order total cost converted from cents and displayed in the organisation currency.',
    },
];

@Component({
    selector: 'catering-report-orders',
    template: `
        <div
            class="border-base-200 bg-base-100 mx-auto my-2 w-5xl max-w-[calc(100%-2rem)] overflow-hidden rounded-sm border"
        >
            <div
                class="border-base-200 flex items-center justify-between border-b px-4"
            >
                <h2 class="py-2 text-xl font-medium">
                    {{
                        'APP.CONCIERGE.REPORTS_CATERING_ORDERS_HEADER'
                            | translate
                    }}
                </h2>
                <button
                    icon
                    default
                    ripple
                    (click)="download()"
                    class="print:hidden"
                    [appTooltip]="
                        'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                    "
                    [attr.aria-label]="
                        'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                    "
                >
                    <icon>download</icon>
                </button>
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
                    [data]="orders()"
                    [columns]="[
                        {
                            key: 'deliver_at',
                            name:
                                'APP.CONCIERGE.ASSETS_REQUESTS_TIME'
                                | translate,
                            content: date_template,
                            size: 'minmax(9rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'item_count',
                            name:
                                'APP.CONCIERGE.REPORTS_CATERING_ITEMS'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'total_cost',
                            name: 'CATERING.TOTAL_COST' | translate,
                            content: cost_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_CATERING_ORDERS_EMPTY'
                            | translate
                    "
                ></simple-table>
            </div>
            <!-- Date and time go onto two lines when the column is narrow -->
            <ng-template #date_template let-data="data">
                <span
                    class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 tabular-nums"
                >
                    <span class="whitespace-nowrap">{{ data | date }}</span>
                    <span class="whitespace-nowrap">
                        at {{ data | date: time_format }}
                    </span>
                </span>
            </ng-template>
            <ng-template #cost_template let-data="data">
                <span class="px-3">{{ data / 100 | currency: code }}</span>
            </ng-template>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        TranslatePipe,
        SimpleTableComponent,
        TooltipDirective,
        IconComponent,
        ReportMetricGuideComponent,
    ],
})
export class CateringReportOrdersComponent {
    private _report = inject(CateringReportStateService);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);

    public readonly print = input(false);
    public readonly table_metric_guide = TABLE_METRIC_GUIDE;
    public readonly orders = this._report.catering_orders;

    public get code() {
        return this._org.currency_code;
    }

    public get time_format() {
        return this._settings.time_format;
    }

    public readonly download = () => this._report.downloadOrders();
}
