import { DIALOG_DATA } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    effect,
    inject,
    signal,
    untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarEvent, SettingsService } from '@placeos/common';
import {
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SimpleTableComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import {
    CalendarEventChange,
    queryEventHistory,
    queryEvents,
} from '@placeos/events';
import { type System } from '@placeos/ts-client';
import { UserPipe } from '@placeos/users';
import { getUnixTime, startOfDay, subDays, subMonths } from 'date-fns';

type HistoryPeriod = 'week' | 'month' | '3_months' | '12_months';

@Component({
    selector: 'room-booking-history-modal',
    template: `
        <header
            class="bg-base-200 flex h-14 w-full flex-none items-center justify-between border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium capitalize">
                {{
                    'APP.CONCIERGE.ROOMS_HISTORY_HEADER'
                        | translate: { name: room.display_name || room.name }
                }}
            </h2>
            <button
                icon
                ripple
                appDialogClose
                [aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        <main class="flex min-h-0 w-full flex-1 flex-col overflow-hidden">
            <div class="flex items-center justify-between px-4 pt-2 pb-3">
                <div class="text-sm opacity-70">
                    {{
                        'APP.CONCIERGE.ROOMS_HISTORY_COUNT'
                            | translate: { count: bookings().length }
                    }}
                </div>
                <app-form-field class="no-subscript w-48">
                    <app-select
                        [ngModel]="period()"
                        (ngModelChange)="setPeriod($event)"
                    >
                        <app-option value="week">
                            {{
                                'APP.CONCIERGE.ROOMS_HISTORY_PERIOD_WEEK'
                                    | translate
                            }}
                        </app-option>
                        <app-option value="month">
                            {{
                                'APP.CONCIERGE.ROOMS_HISTORY_PERIOD_MONTH'
                                    | translate
                            }}
                        </app-option>
                        <app-option value="3_months">
                            {{
                                'APP.CONCIERGE.ROOMS_HISTORY_PERIOD_3_MONTHS'
                                    | translate
                            }}
                        </app-option>
                        <app-option value="12_months">
                            {{
                                'APP.CONCIERGE.ROOMS_HISTORY_PERIOD_12_MONTHS'
                                    | translate
                            }}
                        </app-option>
                    </app-select>
                </app-form-field>
            </div>
            <div class="relative min-h-0 flex-1">
                @if (loading()) {
                    <div
                        class="bg-base-100/60 absolute inset-0 z-10 flex items-center justify-center"
                    >
                        <app-spinner diameter="32"></app-spinner>
                    </div>
                }
                <!-- The dialog has no frame, so the table keeps its own border -->
                <div class="relative z-0 h-full w-full overflow-auto px-4 pb-4">
                    <simple-table
                        class="text-sm"
                        [data]="bookings()"
                        [columns]="[
                            {
                                key: 'date',
                                name: 'FORM.DATE' | translate,
                                content: date_template,
                                size: '7.5rem',
                                sortable: true,
                                sticky: 'start',
                            },
                            {
                                key: 'date',
                                name: 'FORM.PERIOD' | translate,
                                content: period_template,
                                size: '9.5rem',
                                sortable: false,
                                priority: 4,
                            },
                            {
                                key: 'title',
                                name: 'FORM.TITLE' | translate,
                                size: 'minmax(10rem, 1.4fr)',
                                priority: 1,
                            },
                            {
                                key: 'host',
                                name: 'FORM.HOST' | translate,
                                content: user_template,
                                size: 'minmax(12rem, 1.6fr)',
                                priority: 2,
                            },
                            {
                                key: 'attendee_count',
                                name: 'CALENDAR_EVENT.ATTENDEES' | translate,
                                size: '6.5rem',
                                align: 'end',
                                priority: 5,
                            },
                            {
                                key: 'status',
                                name: 'COMMON.STATUS' | translate,
                                content: status_template,
                                size: '7.5rem',
                                sortable: false,
                                priority: 3,
                            },
                        ]"
                        [empty_message]="
                            'APP.CONCIERGE.ROOMS_HISTORY_EMPTY' | translate
                        "
                        [sortable]="true"
                        [child_template]="history_template"
                        [expand_children]="true"
                        [(show_children)]="expanded"
                    ></simple-table>
                </div>
            </div>
            <ng-template #date_template let-date="data">
                <span class="truncate px-3 tabular-nums">
                    {{ date | date: 'mediumDate' }}
                </span>
            </ng-template>
            <ng-template #period_template let-row="row">
                <span class="truncate px-3 tabular-nums">
                    @if (!row.all_day && row.duration <= 12 * 60) {
                        {{ row.date | date: time_format }}&ndash;{{
                            row.date_end | date: time_format
                        }}
                    } @else {
                        {{ 'COMMON.ALL_DAY' | translate }}
                    }
                </span>
            </ng-template>
            <!-- Name and email on one line. The email cuts off first. -->
            <ng-template #user_template let-email="data">
                @let user = email | user | async;
                <div class="flex min-w-0 items-baseline gap-2 px-3">
                    <span class="truncate select-all">
                        {{ user?.name || user?.email || email }}
                    </span>
                    @if (user?.name) {
                        <span
                            class="min-w-0 flex-1 truncate text-xs opacity-60 select-all"
                            [title]="email"
                        >
                            {{ email }}
                        </span>
                    }
                </div>
            </ng-template>
            <ng-template #history_template let-row="row">
                <div class="bg-base-200/40 px-6 py-4">
                    @if (history_loading()[row.id]) {
                        <div class="flex items-center justify-center py-6">
                            <app-spinner diameter="24"></app-spinner>
                        </div>
                    } @else {
                        @let changes = histories()[row.id] || [];
                        @if (!changes.length) {
                            <div class="py-4 text-center text-sm opacity-70">
                                {{
                                    'APP.CONCIERGE.ROOMS_HISTORY_CHANGES_EMPTY'
                                        | translate
                                }}
                            </div>
                        } @else {
                            <div
                                class="mb-2 text-xs font-medium uppercase opacity-70"
                            >
                                {{
                                    'APP.CONCIERGE.ROOMS_HISTORY_CHANGES_HEADER'
                                        | translate
                                }}
                            </div>
                            <ul class="flex flex-col space-y-2">
                                @for (change of changes; track change.id) {
                                    <li
                                        class="border-base-300 bg-base-100 flex items-start space-x-3 rounded-sm border p-3"
                                    >
                                        <icon class="text-xl opacity-60">
                                            {{ actionIcon(change.action) }}
                                        </icon>
                                        <div class="flex flex-1 flex-col">
                                            <div
                                                class="flex items-center space-x-2 text-sm"
                                            >
                                                <span
                                                    class="font-medium capitalize"
                                                >
                                                    {{
                                                        actionLabel(
                                                            change.action
                                                        ) | translate
                                                    }}
                                                </span>
                                                @if (change.type) {
                                                    <span
                                                        class="bg-base-200 rounded-2xl px-2 py-0.5 font-mono text-[0.625rem] opacity-70"
                                                    >
                                                        {{ change.type }}
                                                    </span>
                                                }
                                            </div>
                                            <div class="text-xs opacity-70">
                                                {{
                                                    change.updated_at * 1000
                                                        | date: 'medium'
                                                }}
                                            </div>
                                            @if (
                                                change.changed_fields?.length
                                            ) {
                                                <div
                                                    class="mt-1 flex flex-wrap gap-1"
                                                >
                                                    @for (
                                                        field of change.changed_fields;
                                                        track field
                                                    ) {
                                                        <span
                                                            class="bg-base-300 rounded-2xl px-2 py-0.5 font-mono text-[0.625rem]"
                                                        >
                                                            {{ field }}
                                                        </span>
                                                    }
                                                </div>
                                            }
                                        </div>
                                    </li>
                                }
                            </ul>
                        }
                    }
                </div>
            </ng-template>
            <ng-template #status_template let-row="row">
                @let chip = statusChip(row);
                <span class="min-w-0 px-3">
                    <span status-chip [style.--chip]="chip.color">
                        <span dot aria-hidden="true"></span>
                        {{ chip.label | translate }}
                    </span>
                </span>
            </ng-template>
        </main>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                width: 100%;
                height: 100%;
                overflow: hidden;
            }
        `,
    ],
    providers: [UserPipe],
    imports: [
        CommonModule,
        FormsModule,
        DialogCloseDirective,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        SpinnerComponent,
        IconComponent,
        SimpleTableComponent,
        TranslatePipe,
        UserPipe,
    ],
})
export class RoomBookingHistoryModalComponent {
    private _data = inject<{ room: System }>(DIALOG_DATA);
    private _settings = inject(SettingsService);

    public readonly room: System = this._data.room;
    public readonly period = signal<HistoryPeriod>('week');
    public readonly loading = signal(false);
    /** Rows that show their changes, by booking ID. The table's row expander sets it. */
    public readonly expanded = signal<Record<string, boolean>>({});
    public readonly histories = signal<Record<string, CalendarEventChange[]>>(
        {},
    );
    public readonly history_loading = signal<Record<string, boolean>>({});
    private readonly _events = signal<CalendarEvent[]>([]);

    public readonly bookings = computed(() =>
        [...this._events()]
            .sort((a, b) => b.date - a.date)
            .map((event) => ({
                ...event,
                attendee_count: (event.attendees || []).length,
            })),
    );

    constructor() {
        this.loadHistory();
        // Load the changes of a booking the first time its row opens
        effect(() => {
            const open = this.expanded();
            untracked(() => {
                for (const row of this.bookings()) {
                    if (!open[row.id] || this.histories()[row.id]) continue;
                    if (this.history_loading()[row.id]) continue;
                    this.loadRowHistory(row);
                }
            });
        });
    }

    /** Label and colour of the status chip of a booking */
    public statusChip(booking: Pick<CalendarEvent, 'deleted' | 'status'>): {
        label: string;
        color: string;
    } {
        if (booking.deleted) {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_DELETED',
                color: 'var(--base-content)',
            };
        }
        if (booking.status === 'declined') {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_DECLINED',
                color: 'var(--error)',
            };
        }
        if (booking.status === 'tentative') {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_PENDING',
                color: 'var(--warn)',
            };
        }
        return {
            label: 'APP.CONCIERGE.BOOKING_STATUS_APPROVED',
            color: 'var(--success)',
        };
    }

    public get time_format() {
        return this._settings.time_format;
    }

    public setPeriod(period: HistoryPeriod) {
        if (this.period() === period) return;
        this.period.set(period);
        this.loadHistory();
    }

    public async loadHistory() {
        this.loading.set(true);
        this.expanded.set({});
        this.histories.set({});
        this.history_loading.set({});
        const { start, end } = this.periodRange();
        const events = await queryEvents({
            system_ids: this.room.id,
            period_start: getUnixTime(start),
            period_end: getUnixTime(end),
            include_cancelled: true,
        }).catch((): CalendarEvent[] => []);
        this._events.set(events || []);
        this.loading.set(false);
    }

    public actionIcon(action: string): string {
        switch (action) {
            case 'create':
                return 'add_circle';
            case 'update':
                return 'edit';
            case 'cancel':
            case 'delete':
                return 'delete';
            case 'approve':
                return 'check_circle';
            case 'decline':
                return 'cancel';
            default:
                return 'history';
        }
    }

    public actionLabel(action: string): string {
        switch (action) {
            case 'create':
                return 'APP.CONCIERGE.ROOMS_HISTORY_ACTION_CREATE';
            case 'update':
                return 'APP.CONCIERGE.ROOMS_HISTORY_ACTION_UPDATE';
            case 'cancel':
                return 'APP.CONCIERGE.ROOMS_HISTORY_ACTION_CANCEL';
            case 'delete':
                return 'APP.CONCIERGE.ROOMS_HISTORY_ACTION_DELETE';
            case 'approve':
                return 'APP.CONCIERGE.ROOMS_HISTORY_ACTION_APPROVE';
            case 'decline':
                return 'APP.CONCIERGE.ROOMS_HISTORY_ACTION_DECLINE';
            default:
                return action || 'APP.CONCIERGE.ROOMS_HISTORY_ACTION_UNKNOWN';
        }
    }

    private async loadRowHistory(row: { id: string; ical_uid?: string }) {
        this.history_loading.update((state) => ({ ...state, [row.id]: true }));
        const { start, end } = this.periodRange();
        const params: Parameters<typeof queryEventHistory>[0] = {
            period_start: getUnixTime(start),
            period_end: getUnixTime(end),
        };
        if (row.ical_uid) {
            params.ical_uid = row.ical_uid;
        } else {
            params.system_ids = this.room.id;
        }
        const changes = await queryEventHistory(params).catch(
            () => [] as CalendarEventChange[],
        );
        const sorted = [...(changes || [])].sort(
            (a, b) => (b.updated_at || 0) - (a.updated_at || 0),
        );
        this.histories.update((state) => ({ ...state, [row.id]: sorted }));
        this.history_loading.update((state) => ({
            ...state,
            [row.id]: false,
        }));
    }

    private periodRange(): { start: Date; end: Date } {
        const end = new Date();
        let start: Date;
        switch (this.period()) {
            case 'week':
                start = startOfDay(subDays(end, 7));
                break;
            case 'month':
                start = startOfDay(subMonths(end, 1));
                break;
            case '3_months':
                start = startOfDay(subMonths(end, 3));
                break;
            case '12_months':
                start = startOfDay(subMonths(end, 12));
                break;
        }
        return { start, end };
    }
}
