import { Component, computed, inject, signal } from '@angular/core';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { Booking, settingSignal, SettingsService } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
    ViewportVisibilityComponent,
} from '@placeos/components';
import { BookingPaymentComponent, PaymentsService } from '@placeos/payments';
import { BookingApprovalBarComponent } from '../ui/booking-approval-bar.component';
import {
    bookingRowKey,
    BookingRowKeyFields,
    selectedBookings,
} from '../ui/bulk-booking-actions';
import { PulseOnChangeDirective } from '../ui/pulse-on-change.directive';
import { LockerStateService } from './locker-state.service';

@Component({
    selector: 'locker-bookings',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="h-full w-full px-8 pt-4 pb-4">
            <simple-table
                [error]="load_error()"
                [loading]="bookings_loading()"
                (retry)="retryLoad()"
                [selectable]="bulk_actions()"
                [row_key]="rowKey"
                [can_select]="canChangeBooking"
                [(selected)]="selected"
                class="text-sm"
                density="comfortable"
                [fill]="true"
                [data]="bookings()"
                [columns]="[
                    {
                        key: 'date',
                        name: 'COMMON.TIME' | translate,
                        content: period_template,
                        size: '9.5rem',
                        sticky: 'start',
                    },
                    {
                        key: 'user_name',
                        name: 'COMMON.PERSON' | translate,
                        content: user_template,
                        size: 'minmax(12rem, 1.6fr)',
                        priority: 1,
                    },
                    {
                        key: 'group',
                        name: 'COMMON.GROUP' | translate,
                        size: 'minmax(7rem, 1fr)',
                        priority: 4,
                    },
                    {
                        key: 'asset_name',
                        name: 'RESOURCE.LOCKER' | translate,
                        content: locker_template,
                        size: 'minmax(7rem, 1fr)',
                        priority: 2,
                    },
                    {
                        key: 'approver_name',
                        name: 'APP.CONCIERGE.APPROVER' | translate,
                        size: 'minmax(8rem, 1fr)',
                        priority: 5,
                    },
                    {
                        key: 'status',
                        name: 'COMMON.STATUS' | translate,
                        content: status_template,
                        size: '7.5rem',
                        priority: 3,
                    },
                    {
                        key: 'payment',
                        name: 'PAYMENTS.PAYMENT' | translate,
                        content: payment_template,
                        size: '6rem',
                        priority: 6,
                        sortable: false,
                        show: payments_enabled(),
                    },
                ]"
                [sortable]="true"
                [page_size]="100"
                [empty_message]="
                    (search()
                        ? 'APP.CONCIERGE.LOCKERS_BOOK_SEARCH_EMPTY'
                        : 'APP.CONCIERGE.LOCKERS_BOOK_EMPTY'
                    ) | translate
                "
            >
                <!-- Load the next page when the end of the list scrolls into
                     view. It is inside the table because the table scrolls.
                     A new sentinel renders after each load, so a short list
                     keeps loading until it fills the view. -->
                @if (loading_more()) {
                    <div class="flex w-full justify-center p-4">
                        <app-spinner diameter="32" />
                    </div>
                } @else if (!bookings_loading() && has_more_pages()) {
                    <div
                        viewport-only
                        root_margin="400px"
                        aria-hidden="true"
                        class="h-px w-full"
                        (visibleChange)="$event && loadMore()"
                    ></div>
                }
            </simple-table>
            <ng-template #payment_template let-row="row">
                <booking-payment
                    class="block px-3"
                    [payment_id]="row.extension_data?.payment_id"
                    [reference]="{ type: 'booking', id: row.id }"
                ></booking-payment>
            </ng-template>
            <ng-template #period_template let-row="row">
                <div class="px-3 py-1 whitespace-nowrap tabular-nums">
                    @if (!row.all_day && row.duration <= 12 * 60) {
                        {{ row.date | date: time_format }}&ndash;{{
                            row.date_end | date: time_format
                        }}
                    } @else {
                        {{ 'COMMON.ALL_DAY' | translate }}
                    }
                </div>
            </ng-template>
            <ng-template #locker_template let-row="row">
                <div class="truncate px-3 py-1">{{ lockerName(row) }}</div>
            </ng-template>
            <!-- Name and email on one line. The email cuts off first. -->
            <ng-template #user_template let-row="row">
                <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
                    <span class="truncate select-all">
                        {{
                            row.user_name ||
                                row.user_email ||
                                row.booked_by_name ||
                                row.booked_by_email
                        }}
                    </span>
                    @if (row.user_name) {
                        <span
                            class="min-w-0 flex-1 truncate text-xs opacity-60 select-all"
                            [title]="row.user_email"
                        >
                            {{ row.user_email }}
                        </span>
                    }
                </div>
            </ng-template>
            <ng-template #status_template let-row="row">
                @let chip = statusChip(row);
                <div class="px-2">
                    <button
                        type="button"
                        status-chip
                        [style.--chip]="chip.color"
                        [pulseOnChange]="row?.status"
                        [cdkMenuTriggerFor]="menu"
                        [disabled]="!canChangeBooking(row)"
                    >
                        <span dot aria-hidden="true"></span>
                        {{ chip.label | translate }}
                        @if (canChangeBooking(row)) {
                            <icon chevron aria-hidden="true">expand_more</icon>
                        }
                    </button>
                </div>
                <ng-template #menu
                    ><div cdkMenu>
                        <button cdkMenuItem (click)="approve(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">event_available</icon>
                                <div class="pr-2">
                                    {{
                                        'APP.CONCIERGE.LOCKERS_APPROVE'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="reject(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">event_busy</icon>
                                <div class="pr-2">
                                    {{
                                        'APP.CONCIERGE.LOCKERS_DECLINE'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    </div></ng-template
                >
            </ng-template>
            <ng-template #option_template let-data="data" let-row="row">
                <div class="px-2">
                    <button
                        type="button"
                        status-chip
                        [style.--chip]="
                            data ? 'var(--success)' : 'var(--base-content)'
                        "
                        [pulseOnChange]="data"
                        [cdkMenuTriggerFor]="checkinMenu"
                        [disabled]="row.status === 'ended'"
                        [appTooltip]="
                            row.status === 'ended'
                                ? 'Locker booking has ended'
                                : 'Check-in or check-out locker'
                        "
                    >
                        @if (data) {
                            <icon aria-hidden="true" class="filled"
                                >check_circle</icon
                            >
                        }
                        {{ (data ? 'COMMON.YES' : 'COMMON.NO') | translate }}
                        @if (row.status !== 'ended') {
                            <icon chevron aria-hidden="true">expand_more</icon>
                        }
                    </button>
                </div>
                <ng-template #checkinMenu
                    ><div cdkMenu>
                        <button cdkMenuItem (click)="checkin(row, true)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">check</icon>
                                <div>{{ 'COMMON.CHECK_IN' | translate }}</div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="checkin(row, false)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">cancel</icon>
                                <div>{{ 'COMMON.CHECK_OUT' | translate }}</div>
                            </div>
                        </button>
                    </div></ng-template
                >
            </ng-template>
        </div>
        <booking-approval-bar
            [count]="selected().length"
            [busy]="bulk_busy()"
            (setApproval)="setApproval($event)"
            (clear)="selected.set([])"
        />
    `,
    styles: [
        `
            :host {
                position: relative;
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        PulseOnChangeDirective,
        CommonModule,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
        BookingApprovalBarComponent,
        SpinnerComponent,
        ViewportVisibilityComponent,
        BookingPaymentComponent,
    ],
})
export class LockerBookingsComponent {
    private _state = inject(LockerStateService);
    public readonly load_error = this._state.load_error;
    public readonly retryLoad = () => this._state.refresh();
    /** Locker names by asset id, from the lockers loaded for the building. */
    private readonly _locker_names = computed(() => {
        const names: Record<string, string> = {};
        for (const locker of this._state.lockers()) {
            names[locker.id] = locker.name;
        }
        return names;
    });

    /**
     * A booking stores only the locker's id, so the name comes from the
     * lockers the state has loaded; the id is shown when it is not among them.
     */
    public lockerName(row: Booking): string {
        return (
            this._locker_names()[row.asset_id] || row.asset_name || row.asset_id
        );
    }
    public readonly rowKey = bookingRowKey;
    /** Whether a booking can still be approved, declined or selected */
    public readonly canChangeBooking = (
        row: BookingRowKeyFields & Pick<Booking, 'status' | 'deleted'>,
    ) => row.status !== 'ended' && !row.deleted;

    /** Label and colour of the status chip of a booking */
    public statusChip(booking: Pick<Booking, 'status' | 'deleted'>): {
        label: string;
        color: string;
    } {
        if (booking.deleted) {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_DELETED',
                color: 'var(--base-content)',
            };
        }
        if (booking.status === 'ended') {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_ENDED',
                color: 'var(--base-content)',
            };
        }
        if (booking.status === 'approved') {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_APPROVED',
                color: 'var(--success)',
            };
        }
        if (booking.status === 'declined') {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_DECLINED',
                color: 'var(--error)',
            };
        }
        return {
            label: 'APP.CONCIERGE.BOOKING_STATUS_PENDING',
            color: 'var(--warn)',
        };
    }
    /** Whether rows can be selected for bulk approval */
    public readonly bulk_actions = settingSignal('bulk_actions', false);
    /** Row keys of the selected bookings */
    public readonly selected = signal<string[]>([]);
    public readonly bulk_busy = signal(false);

    /** Approve or reject the selected bookings */
    public async setApproval(approve: boolean) {
        const list = selectedBookings(
            this._state.filtered_bookings(),
            this.selected(),
        );
        this.bulk_busy.set(true);
        const done = await this._state
            .setBookingsApproval(list, approve)
            .finally(() => this.bulk_busy.set(false));
        if (done) this.selected.set([]);
    }
    private _settings = inject(SettingsService);
    /** Shows the payment column when the building has a payment driver */
    public readonly payments_enabled = inject(PaymentsService).is_enabled;

    public readonly loading = signal('');
    public readonly bookings_loading = computed(() =>
        this._state.loading().includes('[BOOKINGS]'),
    );
    public readonly filters = this._state.filters;
    public readonly search = this._state.search;
    public readonly has_more_pages = this._state.has_more_pages;
    public readonly bookings = computed(() =>
        this._state.filtered_bookings().map((booking) => ({
            ...booking,
            end: booking.date + booking.duration * 60 * 1000,
        })),
    );

    /** True while a page loads because the user scrolled to the end */
    public readonly loading_more = signal(false);
    public readonly loadMore = async () => {
        this.loading_more.set(true);
        try {
            await this._state.nextPage();
        } finally {
            this.loading_more.set(false);
        }
    };

    public readonly checkin = (d, s?) =>
        this.runMethod('checkin', async () => {
            await this._state.checkinLocker(d, s);
            d.checked_in = s ?? true;
        });
    public readonly approve = (d) =>
        this.runMethod('approve', async () => this._state.approveLocker(d));
    public readonly reject = (d) =>
        this.runMethod('reject', async () => this._state.rejectLocker(d));

    public get time_format() {
        return this._settings.time_format;
    }

    private async runMethod(name: string, fn: () => Promise<unknown>) {
        this.loading.set(name);
        await fn().catch(() => null);
        this.loading.set('');
    }
}
