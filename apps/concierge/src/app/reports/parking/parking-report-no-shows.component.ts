import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    inject,
    input,
    linkedSignal,
} from '@angular/core';
import { ParkingSpacePipe } from '@placeos/assets';
import { downloadFile, jsonToCsv, OrganisationService } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { noShowReportBookings } from '../reports.utilities';
import { ParkingReportService } from './parking-report.service';

@Component({
    selector: 'parking-report-no-shows',
    template: `
        <div
            class="border-base-300 bg-base-100 m-4 overflow-hidden rounded-sm border shadow"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_NO_SHOWS' | translate }}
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
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto print:overflow-visible">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="user_no_shows()"
                    [columns]="[
                        {
                            key: 'host',
                            name:
                                'APP.CONCIERGE.PARKING_RESERVED_FOR'
                                | translate,
                            content: host_template,
                            size: 'minmax(8.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'count',
                            name: 'APP.CONCIERGE.REPORTS_NO_SHOWS' | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [child_template]="incidents_template"
                    [expand_children]="!print()"
                    [show_children]="show_children()"
                    (show_childrenChange)="expanded.set($event)"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
            <ng-template #host_template let-row="row">
                <span
                    class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3"
                >
                    <span class="min-w-0 wrap-break-word">{{ row.host }}</span>
                    @if (row.email && row.email !== row.host) {
                        <span
                            class="min-w-0 text-xs wrap-break-word opacity-60"
                        >
                            {{ row.email }}
                        </span>
                    }
                </span>
            </ng-template>
            <ng-template #incidents_template let-row="row">
                <!-- Indented past the row expander -->
                <div class="bg-base-200/40 py-1 pr-3 pl-8">
                    <table class="w-full text-left">
                        <thead class="text-xs font-medium opacity-60">
                            <tr>
                                <th scope="col" class="px-3 py-1">
                                    {{ 'FORM.DATE' | translate }}
                                </th>
                                <th scope="col" class="px-3 py-1">
                                    {{ 'COMMON.LOCATION' | translate }}
                                </th>
                                <th scope="col" class="px-3 py-1">
                                    {{
                                        'APP.CONCIERGE.PARKING_BAY_NUMBER'
                                            | translate
                                    }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-base-200 divide-y">
                            @for (incident of row.incidents; track incident) {
                                @let bay =
                                    (incident.asset_id | parkingSpace | async)
                                        ?.identifier || incident.asset_id;
                                <tr>
                                    <td
                                        class="px-3 py-1 whitespace-nowrap tabular-nums"
                                    >
                                        {{
                                            incident.date
                                                | date: 'mediumDate' : timezone
                                        }}
                                        <span class="ml-2 text-xs opacity-60">
                                            {{
                                                incident.date
                                                    | date
                                                        : time_format
                                                        : timezone
                                            }}
                                            &ndash;
                                            {{
                                                incident.date_end
                                                    | date
                                                        : time_format
                                                        : timezone
                                            }}
                                        </span>
                                    </td>
                                    <td class="px-3 py-1">
                                        @if (incident.location) {
                                            {{ incident.location }}
                                        } @else {
                                            <ng-container
                                                *ngTemplateOutlet="
                                                    empty_template
                                                "
                                            />
                                        }
                                    </td>
                                    <td class="px-3 py-1">
                                        @if (bay) {
                                            {{ bay }}
                                        } @else {
                                            <ng-container
                                                *ngTemplateOutlet="
                                                    empty_template
                                                "
                                            />
                                        }
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
            </ng-template>
            <!-- Matches the table's own empty cell -->
            <ng-template #empty_template>
                <span class="opacity-50">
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
        TranslatePipe,
        ParkingSpacePipe,
        IconComponent,
        TooltipDirective,
    ],
})
export class ParkingReportNoShowsComponent {
    private _state = inject(ParkingReportService);
    private _org = inject(OrganisationService);
    private readonly _bookings = this._state.bookings;
    private readonly _parking_space = new ParkingSpacePipe();

    public readonly print = input(false);

    public get timezone() {
        return this._state.timezone;
    }

    public get time_format() {
        return this._state.time_format;
    }

    public readonly no_shows = computed(() => {
        const list = noShowReportBookings(this._bookings()).map(
            (booking, index) => {
                const level = this._org.levelWithID(booking.zones || []);
                const building = this._org.find(level?.parent_id);
                const email = booking.user_email?.trim().toLowerCase() || '';
                return {
                    user_key: email
                        ? `email:${email}`
                        : booking.user_id
                          ? `id:${booking.user_id}`
                          : `booking:${index}`,
                    email,
                    host: booking.user_name || email || booking.user_id,
                    date: booking.date,
                    date_end: booking.date_end || booking.booking_end * 1000,
                    location: [
                        building?.display_name || building?.name,
                        level?.display_name || level?.name,
                    ]
                        .filter(Boolean)
                        .join(', '),
                    asset_id: booking.asset_id,
                };
            },
        );
        list.sort((a, b) => a.date - b.date);
        return list;
    });

    public readonly user_no_shows = computed(() => {
        const incidents = this.no_shows();
        const users = new Map<
            string,
            {
                id: string;
                host: string;
                email: string;
                count: number;
                incidents: typeof incidents;
            }
        >();
        for (const incident of incidents) {
            const user = users.get(incident.user_key) || {
                id: incident.user_key,
                host: incident.host,
                email: incident.email,
                count: 0,
                incidents: [],
            };
            user.incidents.push(incident);
            user.count += 1;
            users.set(incident.user_key, user);
        }
        return [...users.values()].sort((a, b) => b.count - a.count);
    });

    /** Rows the user expanded. Resets when the data changes. */
    public readonly expanded = linkedSignal({
        source: this.user_no_shows,
        computation: (): Record<string, boolean> => ({}),
    });

    /** Rows that show their incidents. Printing shows all of them. */
    public readonly show_children = computed(() =>
        this.print()
            ? Object.fromEntries(
                  this.user_no_shows().map((row) => [row.id, true]),
              )
            : this.expanded(),
    );

    public readonly download = async () => {
        const rows = await Promise.all(
            this.user_no_shows().map(async (row) => ({
                host: row.host,
                email: row.email,
                no_show_count: row.count,
                incidents: (
                    await Promise.all(
                        row.incidents.map(async (incident) =>
                            [
                                this._state.formatBookingDate(
                                    incident.date,
                                    'yyyy-MM-dd HH:mm',
                                ),
                                this._state.formatBookingDate(
                                    incident.date_end,
                                    'yyyy-MM-dd HH:mm',
                                ),
                                incident.location,
                                await this._bayNumber(incident.asset_id),
                            ].join(' | '),
                        ),
                    )
                ).join('\n'),
            })),
        );
        downloadFile('report-parking-no-shows.csv', jsonToCsv(rows));
    };

    private async _bayNumber(asset_id: string) {
        if (!asset_id) return '';
        const space = await this._parking_space.transform(asset_id);
        return space.identifier || asset_id;
    }
}
