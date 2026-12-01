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
        <div class="w-fit min-w-full px-8 pt-4 pb-4">
            <simple-table
                [error]="load_error()"
                [loading]="bookings_loading()"
                (retry)="retryLoad()"
                [selectable]="bulk_actions()"
                [row_key]="rowKey"
                [can_select]="canSelect"
                [(selected)]="selected"
                class="block min-w-6xl text-sm"
                [data]="bookings()"
                [columns]="[
                    {
                        key: 'date',
                        name: 'FORM.DATE' | translate,
                        content: date_template,
                        size: '4rem',
                    },
                    {
                        key: 'date',
                        name: 'FORM.PERIOD' | translate,
                        content: period_template,
                        size: '9rem',
                    },
                    {
                        key: 'user_name',
                        name: 'COMMON.PERSON' | translate,
                        content: user_template,
                    },
                    { key: 'group', name: 'COMMON.GROUP' | translate },
                    {
                        key: 'asset_name',
                        name: 'RESOURCE.LOCKER' | translate,
                        content: locker_template,
                    },
                    {
                        key: 'approver_name',
                        name: 'APP.CONCIERGE.APPROVER' | translate,
                    },
                    {
                        key: 'status',
                        name: 'COMMON.STATUS' | translate,
                        content: status_template,
                        size: '11rem',
                    },
                    {
                        key: 'payment',
                        name: 'PAYMENTS.PAYMENT' | translate,
                        content: payment_template,
                        size: '6rem',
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
            ></simple-table>
            <ng-template #payment_template let-row="row">
                <booking-payment
                    class="block px-4"
                    [payment_id]="row.extension_data?.payment_id"
                    [reference]="{ type: 'booking', id: row.id }"
                ></booking-payment>
            </ng-template>
            <ng-template #date_template let-date="data">
                <div
                    class="flex w-full flex-col items-center justify-center py-2"
                >
                    <div class="opacity-70">{{ date | date: 'MMM' }}</div>
                    <div class="text-xl">{{ date | date: 'dd' }}</div>
                </div>
            </ng-template>
            <ng-template #period_template let-row="row">
                <div class="p-2">
                    @if (
                        row.status !== 'declined' &&
                        !row.deleted &&
                        row.status !== 'ended'
                    ) {
                        <div class="p-2">
                            @if (!(row.all_day || row.duration > 12 * 60)) {
                                {{ row.date | date: time_format }} &ndash;
                                {{ row.date_end | date: time_format }}
                            }
                            @if (row.all_day || row.duration > 12 * 60) {
                                {{ 'COMMON.ALL_DAY' | translate }}
                            }
                        </div>
                    }
                    @if (
                        row.status === 'declined' ||
                        row.deleted ||
                        row.status === 'ended'
                    ) {
                        <div
                            class="bg-error rounded-3xl px-4 py-2 text-xs text-white"
                        >
                            {{
                                (row.deleted
                                    ? 'APP.CONCIERGE.BOOKING_DELETED'
                                    : row.status === 'ended'
                                      ? 'APP.CONCIERGE.BOOKING_ENDED'
                                      : 'APP.CONCIERGE.BOOKING_EXPIRED'
                                ) | translate
                            }}
                        </div>
                    }
                </div>
            </ng-template>
            <ng-template #locker_template let-row="row">
                <div class="p-4">
                    {{ lockerName(row) }}
                </div>
            </ng-template>
            <ng-template #user_template let-row="row">
                <div class="flex flex-col justify-center px-4 py-2">
                    <div class="select-all">
                        {{
                            row.user_name ||
                                row.user_email ||
                                row.booked_by_name ||
                                row.booked_by_email
                        }}
                    </div>
                    @if (row.user_name) {
                        <div class="text-xs opacity-70 select-all">
                            {{ row.user_email }}
                        </div>
                    }
                </div>
            </ng-template>
            <ng-template #status_template let-row="row">
                <div class="px-2">
                    <button
                        ripple
                        class="bg-warning text-warning-content h-10 w-30 rounded-3xl border-none"
                        [pulseOnChange]="row?.status"
                        [class.text-success-content!]="
                            row?.status === 'approved' && !row.deleted
                        "
                        [class.bg-success!]="
                            row?.status === 'approved' && !row.deleted
                        "
                        [class.text-neutral-content!]="row.deleted"
                        [class.bg-neutral!]="row.deleted"
                        [class.text-error-content!]="
                            row?.status === 'declined' && !row.deleted
                        "
                        [class.bg-error!]="
                            row?.status === 'declined' && !row.deleted
                        "
                        [class.text-neutral-content!]="row?.status === 'ended'"
                        [class.bg-neutral!]="row?.status === 'ended'"
                        [class.opacity-30]="row?.status === 'ended'"
                        [cdkMenuTriggerFor]="menu"
                        [disabled]="row?.status === 'ended' || row.deleted"
                    >
                        <div class="flex items-center space-x-2 pr-2 pl-4">
                            <div class="flex-1 text-left">
                                {{
                                    (row.deleted
                                        ? 'APP.CONCIERGE.BOOKING_STATUS_DELETED'
                                        : row?.status === 'ended'
                                          ? 'APP.CONCIERGE.BOOKING_STATUS_ENDED'
                                          : row?.status === 'approved'
                                            ? 'APP.CONCIERGE.BOOKING_STATUS_APPROVED'
                                            : row?.status === 'declined'
                                              ? 'APP.CONCIERGE.BOOKING_STATUS_DECLINED'
                                              : 'APP.CONCIERGE.BOOKING_STATUS_PENDING'
                                    ) | translate
                                }}
                            </div>
                            @if (!(row?.status === 'ended' || row.deleted)) {
                                <icon class="text-2xl"> arrow_drop_down </icon>
                            }
                        </div>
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
                        ripple
                        class="bg-warning text-warning-content h-10 w-24 rounded-3xl border-none"
                        [pulseOnChange]="data"
                        [cdkMenuTriggerFor]="checkinMenu"
                        [class.bg-neutral!]="!data"
                        [class.text-neutral-content!]="!data"
                        [class.bg-success!]="data"
                        [class.text-success-content!]="data"
                        [class.opacity-30]="row.status === 'ended'"
                        [disabled]="row.status === 'ended'"
                        [appTooltip]="
                            row.status === 'ended'
                                ? 'Locker booking has ended'
                                : 'Check-in or check-out locker'
                        "
                    >
                        <div class="flex items-center space-x-2 pr-2 pl-4">
                            <div class="flex-1 text-left">
                                {{
                                    (data ? 'COMMON.YES' : 'COMMON.NO')
                                        | translate
                                }}
                            </div>
                            <icon class="text-2xl"> arrow_drop_down </icon>
                        </div>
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
            <!-- Load the next page when the end of the list scrolls into view.
                 A new sentinel renders after each load, so a short list keeps
                 loading until it fills the view. -->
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
    public readonly canSelect = (
        row: BookingRowKeyFields & Pick<Booking, 'status' | 'deleted'>,
    ) => row.status !== 'ended' && !row.deleted;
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
