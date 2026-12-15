import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import {
    ReportMetricGuideComponent,
    ReportMetricGuideItem,
} from '../report-metric-guide.component';
import { ReportPageComponent } from '../report-page.component';
import { ReportsOptionsComponent } from '../reports-options.component';
import { reportQueryOptions } from '../reports.utilities';
import { SiteAttendanceReportChartComponent } from './site-attendance-report-chart.component';
import { SiteAttendanceReportService } from './site-attendance-report.service';

const CARD_DETAILS = {
    events: {
        icon: 'meeting_room',
        label: 'APP.CONCIERGE.MENU_REPORT_ROOMS',
    },
    desks: {
        icon: 'desk',
        label: 'APP.CONCIERGE.MENU_REPORT_DESKS',
    },
    parking: {
        icon: 'local_parking',
        label: 'APP.CONCIERGE.MENU_REPORT_PARKING',
    },
    lockers: {
        icon: 'lock',
        label: 'APP.CONCIERGE.MENU_REPORT_LOCKERS',
    },
    visitors: {
        icon: 'badge',
        label: 'APP.CONCIERGE.MENU_REPORT_VISITORS',
    },
};

const METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Total site attendance',
        description:
            'Sum of unique people per day across enabled booking types in the selected period. Group events and room resource identifiers are excluded.',
    },
    {
        label: 'Total bookings',
        description:
            'All active bookings and events included in the enabled attendance resource types for the selected dates and zones.',
    },
    {
        label: 'Active types',
        description:
            'Number of enabled resource types with at least one booking in the report.',
    },
    {
        label: 'Unique people',
        description:
            'Distinct room hosts, booking owners, and visitors found across included bookings, matched by available user identifier. Room resource identifiers are ignored.',
    },
    {
        label: 'Daily average',
        description:
            'Attendance for the resource type divided by business days. Weekends are excluded by default unless the site attendance weekend setting is enabled.',
    },
    {
        label: 'Resources used',
        description:
            'Unique booked rooms, desks, parking spaces, lockers, or visitor bookings compared with known resource count where available.',
    },
];

const PEOPLE_TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Rooms',
        description:
            'Room bookings where the person appears as host or attendee. Room resource identifiers are ignored.',
    },
    {
        label: 'Desks',
        description:
            'Desk bookings where the person appears as booking owner or attendee.',
    },
    {
        label: 'Parking',
        description:
            'Parking bookings where the person appears as booking owner or attendee.',
    },
    {
        label: 'Lockers',
        description:
            'Locker bookings where the person appears as booking owner or attendee.',
    },
    {
        label: 'Visitors',
        description:
            'Visitor bookings where the person appears as booking owner or attendee.',
    },
    {
        label: 'Total bookings',
        description:
            "Sum of that person's counted room, desk, parking, locker, and visitor bookings in the report.",
    },
    {
        label: 'Host rows',
        description:
            'Hosts are grouped by host, organiser, booking user, or booked-by identifier depending on booking type. Room resources are ignored.',
    },
    {
        label: 'Attendee rows',
        description:
            'Attendees are grouped from booking attendee lists; room hosts and room resources are excluded from attendee rows.',
    },
];

@Component({
    selector: '[site-attendance-report]',
    template: `
        <reports-options
            (printing)="printing.set($event)"
            [loading]="loading()"
            [has_data]="has_data()"
            [hide_level_selector]="true"
            (download)="downloadReport()"
            (generate)="generateReport()"
        />
        <report-page
            header="APP.CONCIERGE.REPORTS_SITE_ATTENDANCE_HEADER"
            empty_message="APP.CONCIERGE.REPORTS_SITE_ATTENDANCE_EMPTY"
            [loading]="loading()"
            [has_data]="has_data()"
        >
            <ng-template>
                <placeos-report-metric-guide
                    [absolute]="true"
                    [items]="metric_guide"
                />
                <div
                    class="grid grid-cols-1 gap-4 px-4 pb-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                >
                    <div
                        class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
                    >
                        <h3 class="text-sm opacity-70">
                            {{
                                'APP.CONCIERGE.REPORTS_TOTAL_SITE_ATTENDANCE'
                                    | translate
                            }}
                        </h3>
                        <p class="mt-2 text-3xl font-semibold">
                            {{ report().total_attendance }}
                        </p>
                    </div>
                    <div
                        class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
                    >
                        <h3 class="text-sm opacity-70">
                            {{
                                'APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS'
                                    | translate
                            }}
                        </h3>
                        <p class="mt-2 text-3xl font-semibold">
                            {{ report().total_bookings }}
                        </p>
                    </div>
                    <div
                        class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
                    >
                        <h3 class="text-sm opacity-70">
                            {{
                                'APP.CONCIERGE.REPORTS_ACTIVE_TYPES' | translate
                            }}
                        </h3>
                        <p class="mt-2 text-3xl font-semibold">
                            {{ report().active_types }}
                        </p>
                    </div>
                    <div
                        class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
                    >
                        <h3 class="text-sm opacity-70">
                            {{
                                'APP.CONCIERGE.REPORTS_UNIQUE_PEOPLE'
                                    | translate
                            }}
                        </h3>
                        <p class="mt-2 text-3xl font-semibold">
                            {{ report().unique_people }}
                        </p>
                    </div>
                    <div
                        class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
                    >
                        <h3 class="text-sm opacity-70">
                            {{
                                'APP.CONCIERGE.REPORTS_BUSINESS_DAYS'
                                    | translate
                            }}
                        </h3>
                        <p class="mt-2 text-3xl font-semibold">
                            {{ report().business_days }}
                        </p>
                    </div>
                </div>

                <div class="px-4 pb-4">
                    <site-attendance-report-chart
                        [daily_attendance]="report().daily_attendance"
                        [show_parking]="hasResource('parking')"
                    />
                </div>

                <div
                    class="attendance-cards grid grid-cols-1 gap-4 px-4 pb-8 md:grid-cols-2 xl:grid-cols-3"
                >
                    @for (card of report().cards; track card.id) {
                        <div
                            class="attendance-card border-base-200 bg-base-100 rounded-sm border p-5 shadow-sm"
                        >
                            <div class="flex items-start gap-4">
                                <div
                                    class="bg-secondary text-secondary-content flex h-12 w-12 items-center justify-center rounded-2xl"
                                >
                                    <icon>{{ details[card.id].icon }}</icon>
                                </div>
                                <div class="min-w-0 flex-1">
                                    <h3 class="text-lg font-semibold">
                                        {{ details[card.id].label | translate }}
                                    </h3>
                                    <p class="mt-2 text-3xl font-semibold">
                                        {{ card.attendance }}
                                    </p>
                                    <p class="text-sm opacity-70">
                                        {{
                                            'APP.CONCIERGE.REPORTS_SITE_ATTENDANCE'
                                                | translate
                                        }}
                                    </p>
                                </div>
                            </div>

                            <div
                                class="border-base-200 mt-4 grid grid-cols-2 gap-3 border-t pt-4"
                            >
                                <div class="bg-base-200 rounded-sm p-3">
                                    <div class="text-xs uppercase opacity-70">
                                        {{
                                            'APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS'
                                                | translate
                                        }}
                                    </div>
                                    <div class="mt-1 text-xl font-medium">
                                        {{ card.bookings }}
                                    </div>
                                </div>
                                <div class="bg-base-200 rounded-sm p-3">
                                    <div class="text-xs uppercase opacity-70">
                                        {{
                                            'APP.CONCIERGE.REPORTS_DAILY_AVERAGE'
                                                | translate
                                        }}
                                    </div>
                                    <div class="mt-1 text-xl font-medium">
                                        {{ card.daily_average }}
                                    </div>
                                </div>
                                <div class="bg-base-200 rounded-sm p-3">
                                    <div class="text-xs uppercase opacity-70">
                                        {{
                                            'APP.CONCIERGE.REPORTS_AVERAGE_LENGTH'
                                                | translate
                                        }}
                                    </div>
                                    <div class="mt-1 text-xl font-medium">
                                        {{ card.average_length }}
                                    </div>
                                </div>
                                <div class="bg-base-200 rounded-sm p-3">
                                    <div class="text-xs uppercase opacity-70">
                                        {{
                                            'APP.CONCIERGE.REPORTS_UNIQUE_PEOPLE'
                                                | translate
                                        }}
                                    </div>
                                    <div class="mt-1 text-xl font-medium">
                                        {{ card.unique_people }}
                                    </div>
                                </div>
                            </div>

                            <div class="mt-4 grid grid-cols-2 gap-3">
                                <div class="bg-base-200 rounded-sm p-3">
                                    <div class="text-xs uppercase opacity-70">
                                        {{
                                            'APP.CONCIERGE.REPORTS_RESOURCES_USED'
                                                | translate
                                        }}
                                    </div>
                                    <div class="mt-1 text-xl font-medium">
                                        {{ card.resource_summary }}
                                    </div>
                                </div>
                                <div class="bg-base-200 rounded-sm p-3">
                                    <div class="text-xs uppercase opacity-70">
                                        {{ card.status_label | translate }}
                                    </div>
                                    <div class="mt-1 text-xl font-medium">
                                        {{ card.status_count }}
                                    </div>
                                    <div class="text-xs opacity-70">
                                        {{ card.status_rate }}%
                                    </div>
                                </div>
                            </div>
                        </div>
                    }
                </div>

                <div class="px-4 pb-8">
                    <div
                        class="attendance-table-block border-base-200 bg-base-100 overflow-hidden rounded-sm border shadow-sm"
                    >
                        <div
                            class="attendance-table-header border-base-200 flex items-center justify-between border-b px-4"
                        >
                            <h3 class="py-4 text-lg font-semibold">
                                {{
                                    'APP.CONCIERGE.REPORTS_HOSTS_HEADER'
                                        | translate
                                }}
                            </h3>
                            <placeos-report-metric-guide
                                title="Table column calculations"
                                [items]="people_table_metric_guide()"
                                [inline]="true"
                            />
                        </div>
                        <!-- The card border frames the table. Wide tables scroll here. -->
                        <div class="overflow-x-auto">
                            <simple-table
                                class="text-sm"
                                [bordered]="false"
                                [wrap]="true"
                                [data]="report().hosts"
                                [columns]="[
                                    {
                                        key: 'name',
                                        name: 'FORM.HOST' | translate,
                                        content: person_template,
                                        size: 'minmax(10rem, auto)',
                                        sticky: 'start',
                                    },
                                    {
                                        key: 'events',
                                        name: 'RESOURCE.ROOMS' | translate,
                                        show: hasResource('events'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'desks',
                                        name: 'RESOURCE.DESKS' | translate,
                                        show: hasResource('desks'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'parking',
                                        name: 'RESOURCE.PARKING' | translate,
                                        show: hasResource('parking'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'lockers',
                                        name: 'RESOURCE.LOCKERS' | translate,
                                        show: hasResource('lockers'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'visitors',
                                        name: 'RESOURCE.VISITORS' | translate,
                                        show: hasResource('visitors'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'total',
                                        name:
                                            'APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS'
                                            | translate,
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                ]"
                                [page_size]="printing() ? 0 : 10"
                                [sortable]="true"
                                [empty_message]="
                                    'APP.CONCIERGE.REPORTS_DAILY_EMPTY'
                                        | translate
                                "
                            ></simple-table>
                        </div>
                    </div>
                </div>

                <div class="px-4 pb-8">
                    <div
                        class="attendance-table-block border-base-200 bg-base-100 overflow-hidden rounded-sm border shadow-sm"
                    >
                        <div
                            class="attendance-table-header border-base-200 flex items-center justify-between border-b px-4"
                        >
                            <h3 class="py-4 text-lg font-semibold">
                                {{ 'CALENDAR_EVENT.ATTENDEES' | translate }}
                            </h3>
                            <placeos-report-metric-guide
                                title="Table column calculations"
                                [items]="people_table_metric_guide()"
                                [inline]="true"
                            />
                        </div>
                        <!-- The card border frames the table. Wide tables scroll here. -->
                        <div class="overflow-x-auto">
                            <simple-table
                                class="text-sm"
                                [bordered]="false"
                                [wrap]="true"
                                [data]="report().attendees"
                                [columns]="[
                                    {
                                        key: 'name',
                                        name:
                                            'CALENDAR_EVENT.ATTENDEES'
                                            | translate,
                                        content: person_template,
                                        size: 'minmax(10rem, auto)',
                                        sticky: 'start',
                                    },
                                    {
                                        key: 'events',
                                        name: 'RESOURCE.ROOMS' | translate,
                                        show: hasResource('events'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'desks',
                                        name: 'RESOURCE.DESKS' | translate,
                                        show: hasResource('desks'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'parking',
                                        name: 'RESOURCE.PARKING' | translate,
                                        show: hasResource('parking'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'lockers',
                                        name: 'RESOURCE.LOCKERS' | translate,
                                        show: hasResource('lockers'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'visitors',
                                        name: 'RESOURCE.VISITORS' | translate,
                                        show: hasResource('visitors'),
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                    {
                                        key: 'total',
                                        name:
                                            'APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS'
                                            | translate,
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                ]"
                                [page_size]="printing() ? 0 : 10"
                                [sortable]="true"
                                [empty_message]="
                                    'APP.CONCIERGE.REPORTS_DAILY_EMPTY'
                                        | translate
                                "
                            ></simple-table>
                        </div>
                    </div>
                </div>

                <ng-template #person_template let-row="row">
                    <span
                        class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3"
                    >
                        <span class="min-w-0 font-medium wrap-break-word">{{
                            row.name
                        }}</span>
                        @if (row.name !== row.id) {
                            <span
                                class="min-w-0 text-xs wrap-break-word opacity-60"
                            >
                                {{ row.id }}
                            </span>
                        }
                    </span>
                </ng-template>
            </ng-template>
        </report-page>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
            }

            @media print {
                @page {
                    size: landscape;
                    margin: 12mm;
                }

                :host {
                    height: auto !important;
                    color: #111827;
                }

                .attendance-cards {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 0.75rem;
                    padding-bottom: 1rem !important;
                }

                .attendance-card {
                    page-break-inside: avoid;
                    break-inside: avoid-page;
                    box-shadow: none !important;
                }

                .attendance-card + .attendance-card {
                    margin-top: 0;
                }

                .attendance-table-block {
                    break-inside: avoid-page;
                    page-break-inside: avoid;
                    box-shadow: none !important;
                }

                .attendance-table-header {
                    break-after: avoid-page;
                    page-break-after: avoid;
                }

                simple-table {
                    break-before: avoid-page;
                    page-break-before: avoid;
                    page-break-inside: avoid;
                    break-inside: avoid-page;
                }
            }
        `,
    ],
    imports: [
        ReportPageComponent,
        ReportsOptionsComponent,
        IconComponent,
        SimpleTableComponent,
        TranslatePipe,
        ReportMetricGuideComponent,
        SiteAttendanceReportChartComponent,
    ],
})
export class SiteAttendanceReportComponent extends AsyncHandler {
    private _state = inject(SiteAttendanceReportService);
    private _route = inject(ActivatedRoute);

    public readonly details = CARD_DETAILS;
    public readonly metric_guide = METRIC_GUIDE;
    public readonly people_table_metric_guide = computed(() =>
        PEOPLE_TABLE_METRIC_GUIDE.filter((item) => {
            if (item.label === 'Rooms') return this.hasResource('events');
            if (item.label === 'Desks') return this.hasResource('desks');
            if (item.label === 'Parking') return this.hasResource('parking');
            if (item.label === 'Lockers') return this.hasResource('lockers');
            if (item.label === 'Visitors') return this.hasResource('visitors');
            return true;
        }),
    );
    public readonly printing = signal(false);
    public readonly report = this._state.report;
    public readonly loading = this._state.loading;
    public readonly has_data = computed(() => !!this.report().total_bookings);

    public readonly downloadReport = () => this._state.downloadReport();
    public readonly generateReport = () => this._state.generateReport();
    public readonly hasResource = (id: keyof typeof CARD_DETAILS) =>
        this.report().cards.some((card) => card.id === id);

    constructor() {
        super();
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) =>
                this._state.setOptions(reportQueryOptions(params)),
            ),
        );
    }
}
