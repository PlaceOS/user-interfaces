import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { ParkingSpacePipe } from '@placeos/assets';
import { downloadFile, i18n, jsonToCsv } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { DurationPipe } from 'libs/components/src/lib/duration.pipe';
import {
    ReportMetricGuideComponent,
    ReportMetricGuideItem,
} from '../report-metric-guide.component';
import { reportBookingStatus, reportStatusColor } from '../reports.utilities';
import { ParkingReportService } from './parking-report.service';

const TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Bay number',
        description:
            'Resolves the booking asset ID to the parking space identifier.',
    },
    {
        label: 'Duration',
        description: 'Formats the actual booked duration in hours and minutes.',
    },
    {
        label: 'Reserved for',
        description: 'Booking user name, falling back to user email.',
    },
    {
        label: 'Checked in',
        description: 'True when the booking checked-in flag is set.',
    },
    {
        label: 'Checked-in at',
        description:
            'Time the booking was checked in; empty when no check-in has been recorded.',
    },
    {
        label: 'Status',
        description:
            'Cancelled bookings show Cancelled; rejected bookings show Rejected; otherwise the booking status is shown, defaulting to tentative.',
    },
];

@Component({
    selector: 'parking-report-list',
    template: `
        <div
            class="border-base-300 bg-base-100 m-4 overflow-hidden rounded-sm border shadow"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">Parking Bookings</h3>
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
                    [data]="parking_bookings()"
                    [columns]="[
                        {
                            key: 'asset_id',
                            name:
                                'APP.CONCIERGE.PARKING_BAY_NUMBER' | translate,
                            content: bay_template,
                            size: 'minmax(4.75rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(7rem, auto)',
                        },
                        {
                            key: 'duration',
                            name: 'FORM.DURATION' | translate,
                            content: duration_template,
                            size: 'minmax(4.75rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'host',
                            name:
                                'APP.CONCIERGE.PARKING_RESERVED_FOR'
                                | translate,
                            size: 'minmax(5.5rem, auto)',
                        },
                        {
                            key: 'plate_number',
                            name: 'BOOKINGS.PARKING_PLATE_NUMBER' | translate,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'checked_in',
                            name: 'COMMON.CHECKED_IN' | translate,
                            size: 'minmax(5.5rem, auto)',
                        },
                        {
                            key: 'checked_in_at',
                            name: 'COMMON.CHECKED_IN_AT' | translate,
                            content: checked_in_at_template,
                            size: 'minmax(5.5rem, auto)',
                        },
                        {
                            key: 'status',
                            name: 'COMMON.STATUS' | translate,
                            content: status_template,
                            size: 'minmax(6.5rem, auto)',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
            <!-- A report shows each value in full, so long values wrap -->
            <ng-template #bay_template let-id="data">
                @if (id) {
                    <span class="min-w-0 px-3 py-1 wrap-break-word">
                        {{ (id | parkingSpace | async)?.identifier || id }}
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <ng-template #date_template let-row="row">
                <span
                    class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 py-1 tabular-nums"
                >
                    <span class="whitespace-nowrap">
                        {{ row.date | date: 'mediumDate' : timezone }}
                    </span>
                    <span class="text-xs whitespace-nowrap opacity-60">
                        {{ row.date | date: time_format : timezone }} &ndash;
                        {{ row.date_end | date: time_format : timezone }}
                    </span>
                </span>
            </ng-template>
            <ng-template #checked_in_at_template let-row="row">
                @if (row.checked_in_at) {
                    <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                        {{
                            row.checked_in_at * 1000
                                | date: 'shortTime' : timezone
                        }}
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <ng-template #duration_template let-row="row">
                <span class="min-w-0 px-3 wrap-break-word">
                    {{ row.duration | duration: true }}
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
            <!-- Matches the table's own empty cell -->
            <ng-template #empty_template>
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            </ng-template>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        SimpleTableComponent,
        DurationPipe,
        TranslatePipe,
        ParkingSpacePipe,
        IconComponent,
        TooltipDirective,
        ReportMetricGuideComponent,
    ],
})
export class ParkingReportListComponent {
    private _state = inject(ParkingReportService);
    private readonly _bookings = this._state.bookings;
    private readonly _parking_space = new ParkingSpacePipe();

    public readonly print = input(false);
    public readonly table_metric_guide = TABLE_METRIC_GUIDE;
    public readonly statusColor = reportStatusColor;

    public get timezone() {
        return this._state.timezone;
    }

    public get time_format() {
        return this._state.time_format;
    }

    public readonly parking_bookings = computed(() => {
        const list = [];
        for (const booking of this._bookings()) {
            list.push({
                asset_id: booking.asset_id,
                date: booking.date,
                date_end: booking.date_end || booking.booking_end * 1000,
                duration: booking.duration,
                all_day: booking.all_day,
                host: booking.user_name || booking.user_email,
                plate_number: booking.extension_data?.plate_number || '',
                checked_in: i18n(
                    booking.checked_in ? 'COMMON.YES' : 'COMMON.NO',
                ),
                checked_in_at: booking.checked_in_at
                    ? booking.checked_in_at
                    : 0,
                status: reportBookingStatus(booking),
                self_registered: i18n(
                    booking.extension_data?.self_registered
                        ? 'COMMON.YES'
                        : 'COMMON.NO',
                ),
            });
        }
        list.sort((a, b) => a.date - b.date);
        return list;
    });

    public readonly download = async () => {
        const data = this.parking_bookings();
        for (const bkn of data) {
            bkn.date = this._state.formatBookingDate(
                bkn.date,
                'yyyy-MM-dd HH:mm',
            );
            bkn.checked_in_at = bkn.checked_in_at
                ? this._state.formatBookingDate(
                      bkn.checked_in_at * 1000,
                      'yyyy-MM-dd HH:mm',
                  )
                : '';
        }
        const rows = await Promise.all(
            data.map(async (bkn) => ({
                bay_number: await this._bayNumber(bkn.asset_id),
                date: bkn.date,
                duration: bkn.duration,
                all_day: bkn.all_day,
                host: bkn.host,
                plate_number: bkn.plate_number,
                checked_in: bkn.checked_in,
                checked_in_at: bkn.checked_in_at,
                status: bkn.status,
                self_registered: bkn.self_registered,
            })),
        );
        downloadFile('report-parking-daily-usage.csv', jsonToCsv(rows));
    };

    private async _bayNumber(asset_id: string) {
        if (!asset_id) return '';
        const space = await this._parking_space.transform(asset_id);
        return space.identifier || asset_id;
    }
}
