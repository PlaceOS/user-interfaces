import { CommonModule } from '@angular/common';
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
import { VisitorsReportService } from './visitors-report.service';

const TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Unique visitors',
        description: 'Number of distinct visitor asset IDs booked on the day.',
    },
    {
        label: 'Hosts',
        description: 'Number of distinct booking user emails on the day.',
    },
    {
        label: 'Booking count',
        description: 'Total visitor bookings recorded for the day.',
    },
];

@Component({
    selector: 'visitor-report-daily-usage',
    template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_VISITORS_DAILY' | translate }}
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
                    [data]="daily_stats()"
                    [columns]="[
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(6.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'booking_count',
                            name:
                                'APP.CONCIERGE.REPORTS_VISITORS_UNIQUE'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'host_count',
                            name:
                                'APP.CONCIERGE.REPORTS_VISITORS_HOSTS'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'booked_count',
                            name:
                                'APP.CONCIERGE.REPORTS_BOOKING_COUNT_HEADER'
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
            <ng-template #date_template let-row="row">
                <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                    {{ row.date | date: 'mediumDate' }}
                </span>
            </ng-template>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        SimpleTableComponent,
        TranslatePipe,
        IconComponent,
        TooltipDirective,
        ReportMetricGuideComponent,
    ],
})
export class VisitorReportDailyUsageComponent {
    private _state = inject(VisitorsReportService);

    public readonly print = input<boolean>(false);
    public readonly table_metric_guide = TABLE_METRIC_GUIDE;

    public readonly daily_stats = computed(() => {
        const days = this._state.daily_stats();
        const list = [];
        for (const date in days) {
            list.push({
                date,
                booking_count: unique(days[date].bookings, 'asset_id').length,
                host_count: unique(days[date].bookings, 'user_email').length,
                booked_count: days[date].bookings.length,
            });
        }
        return list;
    });

    public readonly download = async () => {
        const data = this.daily_stats();
        downloadFile('report-visitors-daily-usage.csv', jsonToCsv(data));
    };
}
