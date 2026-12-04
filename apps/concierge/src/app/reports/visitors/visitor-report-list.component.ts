import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import {
    downloadFile,
    i18n,
    jsonToCsv,
    SettingsService,
} from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { format } from 'date-fns';
import { showVisitorFlag } from '../../visitors/visitor-flags';
import {
    ReportMetricGuideComponent,
    ReportMetricGuideItem,
} from '../report-metric-guide.component';
import { VisitorsReportService } from './visitors-report.service';

const TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Name',
        description:
            'Uses asset name, extension asset name, description, then asset ID as fallback.',
    },
    {
        label: 'Host',
        description: 'Booking user name, falling back to user email.',
    },
    {
        label: 'Checked in',
        description: 'True when the visitor booking checked-in flag is set.',
    },
    {
        label: 'Self registered',
        description:
            'True when the visitor booking extension data marks the visitor as self registered.',
    },
    {
        label: 'International',
        description:
            'Shown only when international visitors are enabled, using the booking extension international flag.',
    },
    {
        label: 'Internal or external',
        description:
            'Shown only when the visitor internal/external type is enabled. Internal unless the booking extension value is external.',
    },
];

@Component({
    selector: 'visitor-report-list',
    template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{
                        'APP.CONCIERGE.REPORTS_VISITORS_LIST_HEADER' | translate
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
                    [data]="visitor_bookings()"
                    [columns]="[
                        {
                            key: 'visitor_name',
                            name: 'FORM.NAME' | translate,
                            content: visitor_template,
                            size: 'minmax(8rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'host',
                            name: 'FORM.HOST' | translate,
                            content: host_template,
                            size: 'minmax(8rem, auto)',
                        },
                        {
                            key: 'checked_in',
                            name: 'COMMON.CHECKED_IN' | translate,
                            size: 'minmax(5rem, auto)',
                        },
                        {
                            key: 'self_registered',
                            name:
                                'APP.CONCIERGE.REPORTS_VISITORS_SELF_REGISTERED'
                                | translate,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'international',
                            name: 'International',
                            show: allow_international,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'visitor_internal_or_external',
                            name:
                                'BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL'
                                | translate,
                            show: allow_visitor_internal_or_external,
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
            <ng-template #visitor_template let-row="row">
                <ng-container
                    *ngTemplateOutlet="
                        person;
                        context: {
                            name: row.visitor_name,
                            email: row.visitor_email,
                        }
                    "
                />
            </ng-template>
            <ng-template #host_template let-row="row">
                <ng-container
                    *ngTemplateOutlet="
                        person;
                        context: { name: row.host, email: row.host_email }
                    "
                />
            </ng-template>
            <!-- Name, then email. The email goes onto a second line when the column is narrow. The email shows only when it adds information. -->
            <ng-template #person let-name="name" let-email="email">
                @if (name || email) {
                    <div
                        class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3"
                    >
                        <span class="min-w-0 wrap-break-word">{{
                            name || email
                        }}</span>
                        @if (name && email && email !== name) {
                            <span
                                class="min-w-0 text-xs wrap-break-word opacity-60"
                            >
                                {{ email }}
                            </span>
                        }
                    </div>
                } @else {
                    <span class="px-3 opacity-50">
                        <span aria-hidden="true">&mdash;</span>
                        <span class="sr-only">
                            {{ 'COMMON.EMPTY' | translate }}
                        </span>
                    </span>
                }
            </ng-template>
            <ng-template #date_template let-row="row">
                <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                    {{ row.date | date: 'mediumDate' }}
                </span>
            </ng-template>
        </div>
    `,
    styles: [``],
    imports: [
        SimpleTableComponent,
        CommonModule,
        TranslatePipe,
        IconComponent,
        TooltipDirective,
        ReportMetricGuideComponent,
    ],
})
export class VisitorReportListComponent {
    private _state = inject(VisitorsReportService);
    private _settings = inject(SettingsService);

    public readonly print = input(false);
    public get allow_international() {
        return showVisitorFlag(
            this._settings,
            this._state.bookings(),
            'international',
        );
    }

    public get allow_visitor_internal_or_external() {
        return showVisitorFlag(
            this._settings,
            this._state.bookings(),
            'visitor_internal_or_external',
        );
    }

    public get table_metric_guide() {
        return TABLE_METRIC_GUIDE.filter(
            (item) =>
                (this.allow_international || item.label !== 'International') &&
                (this.allow_visitor_internal_or_external ||
                    item.label !== 'Internal or external'),
        );
    }

    public readonly visitor_bookings = computed(() => {
        const bookings = this._state.bookings();
        const list = [];
        for (const booking of bookings) {
            list.push({
                visitor_name:
                    booking.asset_name ||
                    booking.extension_data?.asset_name ||
                    booking.description ||
                    booking.asset_id,
                visitor_email:
                    booking.asset_id ||
                    booking.extension_data?.visitor_email ||
                    '',
                date: booking.date,
                host: booking.user_name || booking.user_email,
                host_email: booking.user_email || booking.booked_by_email,

                checked_in: i18n(
                    booking.checked_in ? 'COMMON.YES' : 'COMMON.NO',
                ),
                self_registered: i18n(
                    booking.extension_data?.self_registered
                        ? 'COMMON.YES'
                        : 'COMMON.NO',
                ),
                international: i18n(
                    booking.extension_data?.international
                        ? 'COMMON.YES'
                        : 'COMMON.NO',
                ),
                visitor_internal_or_external: i18n(
                    booking.extension_data?.visitor_internal_or_external ===
                        'external'
                        ? 'COMMON.TYPE_EXTERNAL'
                        : 'COMMON.TYPE_INTERNAL',
                ),
            });
        }
        return list;
    });

    public readonly download = async () => {
        const data = this.visitor_bookings().map((item) => ({ ...item }));
        for (const bkn of data) {
            bkn.date = format(bkn.date, 'yyyy-MM-dd HH:mm');
        }
        downloadFile('report-visitor-daily-usage.csv', jsonToCsv(data));
    };
}
