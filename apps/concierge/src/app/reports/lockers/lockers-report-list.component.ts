import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { downloadFile, i18n, jsonToCsv } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { format } from 'date-fns';
import { DurationPipe } from 'libs/components/src/lib/duration.pipe';
import {
    ReportMetricGuideComponent,
    ReportMetricGuideItem,
} from '../report-metric-guide.component';
import { reportBookingStatus, reportStatusColor } from '../reports.utilities';
import { LockersReportService } from './lockers-report.service';

const TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Locker',
        description:
            'Uses asset name, extension asset name, description, then asset ID as fallback.',
    },
    {
        label: 'Duration',
        description:
            'Shows all day when the booking is marked all day or duration is greater than 12 hours; otherwise formats booking minutes.',
    },
    {
        label: 'Type',
        description:
            'First tag from extension data, falling back to the first booking tag.',
    },
    {
        label: 'Booked for',
        description: 'Booking user name, falling back to user email.',
    },
    {
        label: 'Checked in',
        description: 'True when the booking checked-in flag is set.',
    },
    {
        label: 'Status',
        description:
            'Cancelled bookings show Cancelled; rejected bookings show Rejected; otherwise the booking status is shown, defaulting to tentative.',
    },
];

@Component({
    selector: 'lockers-report-list',
    template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{
                        'APP.CONCIERGE.REPORTS_LOCKERS_UTIL_HEADER' | translate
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
                    [data]="lockers_bookings()"
                    [columns]="[
                        {
                            key: 'lockers_name',
                            name: 'RESOURCE.LOCKER' | translate,
                            size: 'minmax(7rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(6.5rem, auto)',
                        },
                        {
                            key: 'duration',
                            name: 'FORM.DURATION' | translate,
                            content: duration_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'type',
                            name: 'COMMON.TYPE' | translate,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'host',
                            name: 'BOOKINGS.BOOKED_FOR_LABEL' | translate,
                            size: 'minmax(7rem, auto)',
                        },
                        {
                            key: 'checked_in',
                            name: 'COMMON.CHECKED_IN' | translate,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'status',
                            name: 'COMMON.STATUS' | translate,
                            content: status_template,
                            size: 'minmax(6rem, auto)',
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
            <ng-template #duration_template let-row="row">
                <span class="min-w-0 px-3 wrap-break-word">
                    {{
                        row.duration > 12 * 60 || row.all_day
                            ? ('COMMON.ALL_DAY' | translate)
                            : (row.duration | duration: true)
                    }}
                </span>
            </ng-template>
            <ng-template #status_template let-status="data">
                <span class="min-w-0 px-3">
                    <span
                        status-chip
                        class="capitalize"
                        [style.--chip]="statusColor(status)"
                    >
                        <span dot aria-hidden="true"></span>
                        {{ status }}
                    </span>
                </span>
            </ng-template>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        DurationPipe,
        TranslatePipe,
        SimpleTableComponent,
        TooltipDirective,
        IconComponent,
        ReportMetricGuideComponent,
    ],
})
export class LockersReportListComponent {
    private _state = inject(LockersReportService);
    private readonly _bookings = this._state.bookings;

    public readonly print = input(false);
    public readonly table_metric_guide = TABLE_METRIC_GUIDE;
    public readonly statusColor = reportStatusColor;

    public readonly lockers_bookings = computed(() => {
        const list = [];
        for (const booking of this._bookings()) {
            list.push({
                lockers_name:
                    booking.asset_name ||
                    booking.extension_data?.asset_name ||
                    booking.description ||
                    booking.asset_id,
                date: booking.date,
                duration: booking.duration,
                all_day: booking.all_day,
                host: booking.user_name || booking.user_email,
                checked_in: i18n(
                    booking.checked_in ? 'COMMON.YES' : 'COMMON.NO',
                ),
                status: reportBookingStatus(booking),
                self_registered: i18n(
                    booking.extension_data?.self_registered
                        ? 'COMMON.YES'
                        : 'COMMON.NO',
                ),
                type:
                    booking.extension_data?.tags?.[0] ||
                    booking.tags?.[0] ||
                    '',
            });
        }
        list.sort((a, b) => a.date - b.date);
        return list;
    });

    public readonly download = async () => {
        const data = this.lockers_bookings();
        for (const bkn of data) {
            bkn.date = format(bkn.date, 'yyyy-MM-dd HH:mm');
        }
        downloadFile('report-lockers-daily-usage.csv', jsonToCsv(data));
    };
}
