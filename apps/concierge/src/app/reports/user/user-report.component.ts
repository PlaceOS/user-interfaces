import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SettingsService, themedLogo } from '@placeos/common';
import {
    AuthenticatedImageDirective,
    DurationPipe,
    IconComponent,
    SimpleTableComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    DateRangeFieldComponent,
    UserSearchFieldComponent,
} from '@placeos/form-fields';
import { endOfDay, startOfDay } from 'date-fns';
import { reportStatusColor } from '../reports.utilities';
import { UserReportOptions, UserReportService } from './user-report.service';

/**
 * Report of the desk, parking, locker and room bookings of a single user in
 * the active building or region.
 */
@Component({
    selector: '[user-report]',
    template: `
        <div
            class="border-base-200 bg-base-100 z-20 flex h-20 w-full items-center space-x-2 border-b p-4 print:hidden"
        >
            <a-user-search-field
                class="h-12 w-64"
                [ngModel]="options().user"
                (ngModelChange)="setOptions({ user: $event || null })"
            ></a-user-search-field>
            <date-range-field [week_start]="week_start" [from]="0">
                <input
                    #startDate
                    [ngModel]="options().start"
                    (ngModelChange)="$event ? setStartDate($event) : ''"
                />
                <input
                    #endDate
                    [ngModel]="options().end"
                    (ngModelChange)="$event ? setEndDate($event) : ''"
                />
            </date-range-field>
            <div class="flex-1"></div>
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!rows().length"
                [appTooltip]="'APP.CONCIERGE.REPORTS_DOWNLOAD' | translate"
                (click)="downloadReport()"
                [attr.aria-label]="'APP.CONCIERGE.REPORTS_DOWNLOAD' | translate"
            >
                <icon>download</icon>
            </button>
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!rows().length"
                [appTooltip]="'APP.CONCIERGE.REPORTS_PRINT' | translate"
                (click)="print()"
                [attr.aria-label]="'APP.CONCIERGE.REPORTS_PRINT' | translate"
            >
                <icon>print</icon>
            </button>
        </div>
        <div
            class="relative h-1/2 w-full flex-1 overflow-auto print:h-auto print:overflow-visible"
        >
            <div class="bg-base-200 m-4 flex items-center rounded-sm p-4">
                <img alt="" auth class="h-12" [source]="logo()" />
                <div class="flex-1"></div>
                <div class="px-2 text-right">
                    <h2 class="text-2xl font-medium">
                        {{ 'APP.CONCIERGE.REPORTS_USER_HEADER' | translate }}
                    </h2>
                    @if (options().user; as user) {
                        <p class="text-sm opacity-70">
                            {{ user.name }} ({{ user.email }})
                        </p>
                        <p class="text-sm opacity-70">
                            {{ options().start | date: 'mediumDate' }} &ndash;
                            {{ options().end | date: 'mediumDate' }}
                        </p>
                    }
                </div>
            </div>
            @if (loading()) {
                <div class="flex h-full w-full flex-col items-center p-8">
                    <app-spinner [diameter]="32" class="mb-4"></app-spinner>
                    <p class="opacity-70">
                        {{ 'APP.CONCIERGE.REPORTS_LOADING' | translate }}
                    </p>
                </div>
            } @else if (!options().user) {
                <div
                    class="screen-only flex h-full w-full flex-col items-center p-8"
                >
                    <p class="opacity-70">
                        {{ 'APP.CONCIERGE.REPORTS_USER_EMPTY' | translate }}
                    </p>
                </div>
            } @else {
                <div
                    class="border-base-200 bg-base-100 m-4 flex items-center justify-center space-x-2 rounded-sm border p-4"
                >
                    @for (total of totals(); track total.name) {
                        <div class="flex flex-1 flex-col items-center">
                            <h3 class="text-sm">
                                {{ total.name | translate }}
                            </h3>
                            <p class="text-2xl">{{ total.count }}</p>
                        </div>
                    }
                </div>
                <div
                    class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
                >
                    <!-- The card border frames the table. Wide tables scroll here.
                         The Type column has a fixed width: the pinned Name column starts at its edge. -->
                    <div class="overflow-x-auto">
                        <simple-table
                            class="text-sm"
                            [bordered]="false"
                            [wrap]="true"
                            [data]="rows()"
                            [columns]="[
                                {
                                    key: 'type_name',
                                    name: 'COMMON.TYPE' | translate,
                                    size: '7rem',
                                    sticky: 'start',
                                },
                                {
                                    key: 'name',
                                    name: 'FORM.NAME' | translate,
                                    size: 'minmax(7rem, auto)',
                                    sticky: 'start',
                                },
                                {
                                    key: 'location',
                                    name: 'COMMON.LOCATION' | translate,
                                    size: 'minmax(6rem, auto)',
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
                                    size: 'minmax(5rem, auto)',
                                    align: 'end',
                                },
                                {
                                    key: 'checked_in',
                                    name: 'COMMON.CHECKED_IN' | translate,
                                    size: 'minmax(5rem, auto)',
                                },
                                {
                                    key: 'status',
                                    name: 'COMMON.STATUS' | translate,
                                    content: status_template,
                                    size: 'minmax(6rem, auto)',
                                },
                            ]"
                            [sortable]="true"
                            [page_size]="printing() ? 0 : 20"
                            [empty_message]="
                                'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                            "
                        ></simple-table>
                    </div>
                    <!-- Date and time go onto two lines when the column is narrow -->
                    <ng-template #date_template let-row="row">
                        <span
                            class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 tabular-nums"
                        >
                            <span class="whitespace-nowrap">
                                {{
                                    row.date
                                        | date
                                            : (row.all_day
                                                  ? 'mediumDate'
                                                  : 'MMM d, y')
                                }}
                            </span>
                            @if (!row.all_day) {
                                <span class="whitespace-nowrap">
                                    {{ row.date | date: time_format }}
                                </span>
                            }
                        </span>
                    </ng-template>
                    <ng-template #duration_template let-row="row">
                        <span class="min-w-0 px-3 wrap-break-word">
                            {{
                                row.all_day
                                    ? ('COMMON.ALL_DAY' | translate)
                                    : (row.duration | duration: true)
                            }}
                        </span>
                    </ng-template>
                    <ng-template #status_template let-data="data">
                        @if (data) {
                            <div class="px-2">
                                <span
                                    status-chip
                                    class="capitalize"
                                    [style.--chip]="statusColor(data)"
                                >
                                    <span dot aria-hidden="true"></span>
                                    {{ data }}
                                </span>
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
                </div>
            }
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
            }

            button[icon][disabled] {
                background-color: var(--neutral) !important;
            }
        `,
    ],
    providers: [UserReportService],
    imports: [
        DatePipe,
        FormsModule,
        SpinnerComponent,
        TooltipDirective,
        AuthenticatedImageDirective,
        DurationPipe,
        IconComponent,
        SimpleTableComponent,
        TranslatePipe,
        DateRangeFieldComponent,
        UserSearchFieldComponent,
    ],
})
export class UserReportComponent {
    private _state = inject(UserReportService);
    private _settings = inject(SettingsService);

    public readonly printing = signal(false);
    public readonly options = this._state.options;
    public readonly loading = this._state.loading;
    public readonly rows = this._state.rows;

    public readonly totals = computed(() => {
        const counts = this._state.counts();
        return [
            {
                name: 'APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS',
                count: this.rows().length,
            },
            { name: 'RESOURCE.DESKS', count: counts.desk },
            { name: 'RESOURCE.PARKING', count: counts.parking },
            { name: 'RESOURCE.LOCKERS', count: counts.locker },
            { name: 'RESOURCE.ROOMS', count: counts.room },
        ];
    });

    public readonly logo = themedLogo();

    public readonly setOptions = (options: Partial<UserReportOptions>) =>
        this._state.setOptions(options);
    public readonly downloadReport = () => this._state.downloadReport();

    public readonly setStartDate = (date: number | Date) =>
        this._state.setOptions({ start: startOfDay(date).valueOf() });

    public readonly setEndDate = (date: number | Date) =>
        this._state.setOptions({ end: endOfDay(date).valueOf() });

    public get week_start() {
        return this._settings.get('app.week_start');
    }

    public get time_format() {
        return this._settings.time_format;
    }

    public readonly statusColor = reportStatusColor;

    public print() {
        this.printing.set(true);
        setTimeout(() => {
            window.print();
            this.printing.set(false);
        }, 300);
    }
}
