import { Component, computed, inject, OnInit, signal } from '@angular/core';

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
import { UserPipe } from '@placeos/users';
import { BookingApprovalBarComponent } from '../ui/booking-approval-bar.component';
import { bookingRowKey, selectedBookings } from '../ui/bulk-booking-actions';
import { PulseOnChangeDirective } from '../ui/pulse-on-change.directive';
import {
    canChangeDeskBooking,
    isDeskBookingRejected,
} from './desk-booking-actions';
import {
    DESK_BOOKING_SEARCH_KEYS,
    DesksStateService,
} from './desks-state.service';

@Component({
    selector: 'desk-bookings',
    template: `
        <div class="w-fit min-w-full px-8 pb-16">
            <simple-table
                [error]="load_error()"
                [loading]="state_loading()"
                (retry)="retryLoad()"
                class="block min-w-288 text-sm"
                [data]="bookings()"
                [filter]="filters().search"
                [filter_on]="search_keys"
                [columns]="[
                    {
                        key: 'date',
                        name: 'FORM.DATE' | translate,
                        content: date_template,
                        size: '4rem',
                        sortable: false,
                    },
                    {
                        key: 'date',
                        name: 'FORM.PERIOD' | translate,
                        content: period_template,
                        size: '9rem',
                    },
                    { key: 'asset_name', name: 'RESOURCE.DESK' | translate },
                    {
                        key: 'user_email',
                        name: 'COMMON.PERSON' | translate,
                        content: user_template,
                    },
                    {
                        key: 'booked_by_email',
                        name: 'COMMON.BOOKED_BY' | translate,
                        content: user_template,
                    },
                    {
                        key: 'title',
                        name: 'FORM.TITLE' | translate,
                    },
                    {
                        key: 'approver',
                        name: 'APP.CONCIERGE.APPROVER' | translate,
                    },
                    {
                        key: 'status',
                        name: 'COMMON.STATUS' | translate,
                        content: status_template,
                        size: '8.5rem',
                        sortable: false,
                    },
                    {
                        key: 'checked_in',
                        name: 'COMMON.CHECKED_IN' | translate,
                        content: option_template,
                        size: '7rem',
                        sortable: false,
                    },
                    {
                        key: 'payment',
                        name: 'PAYMENTS.PAYMENT' | translate,
                        content: payment_template,
                        size: '6rem',
                        sortable: false,
                        show: payments_enabled(),
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: can_delete() ? '7rem' : '3.5rem',
                        sortable: false,
                    },
                ]"
                [empty_message]="
                    (filters().search
                        ? 'APP.CONCIERGE.DESKS_BOOKINGS_SEARCH_EMPTY'
                        : 'APP.CONCIERGE.DESKS_BOOKINGS_EMPTY'
                    ) | translate
                "
                [sortable]="true"
                [selectable]="bulk_actions()"
                [row_key]="rowKey"
                [can_select]="canChangeBooking"
                [(selected)]="selected"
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
            <ng-template #group_template let-row="row">
                <div class="p-4 font-mono text-[0.625rem]">
                    {{ row.group || row.extension_data?.group }}
                    @if (!(row.group || row.extension_data?.group)) {
                        <span class="opacity-70">
                            {{ 'APP.CONCIERGE.DESKS_GROUP_EMPTY' | translate }}
                        </span>
                    }
                </div>
            </ng-template>
            <ng-template #period_template let-row="row">
                <div class="flex flex-col p-2">
                    <div>
                        @if (!row.all_day && row.duration <= 12 * 60) {
                            {{ row.date | date: time_format }} &ndash;
                            {{ row.date_end | date: time_format }}
                        }
                        @if (row.all_day || row.duration > 12 * 60) {
                            {{ 'COMMON.ALL_DAY' | translate }}
                        }
                    </div>
                    @if (
                        row.status === 'declined' ||
                        row.deleted ||
                        row.status === 'ended'
                    ) {
                        <div class="text-error text-xs">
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
            <ng-template #user_template let-email="data">
                @let user = email | user | async;
                <div class="flex flex-col justify-center px-4 py-2">
                    <div class="select-all">
                        {{ user?.name || user?.email || email }}
                    </div>
                    @if (user?.name) {
                        <div
                            class="max-w-48 truncate text-xs opacity-70 select-all"
                        >
                            {{ email }}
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
                        [class.text-neutral-content!]="
                            row?.status === 'ended' || row?.has_ended
                        "
                        [class.bg-neutral!]="
                            row?.status === 'ended' || row?.has_ended
                        "
                        [class.opacity-30]="
                            row?.status === 'ended' || row?.has_ended
                        "
                        [cdkMenuTriggerFor]="menu"
                        [disabled]="!canChangeBooking(row) || !!loading()"
                    >
                        <div class="flex items-center space-x-2 pr-2 pl-4">
                            <div class="flex-1 text-left">
                                {{
                                    (row.deleted
                                        ? 'APP.CONCIERGE.BOOKING_STATUS_DELETED'
                                        : row?.status === 'ended' ||
                                            row?.has_ended
                                          ? 'APP.CONCIERGE.BOOKING_STATUS_ENDED'
                                          : row?.status === 'approved'
                                            ? 'APP.CONCIERGE.BOOKING_STATUS_APPROVED'
                                            : row?.status === 'declined'
                                              ? 'APP.CONCIERGE.BOOKING_STATUS_DECLINED'
                                              : 'APP.CONCIERGE.BOOKING_STATUS_PENDING'
                                    ) | translate
                                }}
                            </div>
                            @if (canChangeBooking(row)) {
                                <icon class="text-2xl"> arrow_drop_down </icon>
                            }
                        </div>
                    </button>
                </div>
                <ng-template #menu
                    ><div cdkMenu>
                        <button
                            cdkMenuItem
                            [disabled]="!canChangeBooking(row) || !!loading()"
                            (click)="approve(row)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">event_available</icon>
                                <div class="pr-2">
                                    {{
                                        'APP.CONCIERGE.DESKS_ACTION_APPROVE'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button
                            cdkMenuItem
                            [disabled]="!canChangeBooking(row) || !!loading()"
                            (click)="reject(row)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">event_busy</icon>
                                <div class="pr-2">
                                    {{
                                        'APP.CONCIERGE.DESKS_ACTION_DECLINE'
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
                        class="bg-warning text-warning-content h-10 w-18 rounded-3xl border-none"
                        [pulseOnChange]="data"
                        [cdkMenuTriggerFor]="checkinMenu"
                        [class.bg-neutral!]="!data"
                        [class.text-neutral-content!]="!data"
                        [class.bg-success!]="data"
                        [class.text-success-content!]="data"
                        [class.opacity-30]="!canChangeBooking(row)"
                        [disabled]="!canChangeBooking(row) || !!loading()"
                        [appTooltip]="
                            row.status === 'ended'
                                ? 'Desk booking has ended'
                                : 'Check-in or check-out desk'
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
                        <button
                            cdkMenuItem
                            [disabled]="
                                !canChangeBooking(row) ||
                                row.checked_in ||
                                !!loading()
                            "
                            (click)="checkin(row, true)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">check</icon>
                                <div>{{ 'COMMON.CHECK_IN' | translate }}</div>
                            </div>
                        </button>
                        <button
                            cdkMenuItem
                            [disabled]="
                                !canChangeBooking(row) ||
                                !row.checked_in ||
                                !!loading()
                            "
                            (click)="checkin(row, false)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">cancel</icon>
                                <div>{{ 'COMMON.CHECK_OUT' | translate }}</div>
                            </div>
                        </button>
                    </div></ng-template
                >
            </ng-template>
            <ng-template #action_template let-row="row">
                <div class="mx-auto flex items-center justify-end space-x-2">
                    <button
                        icon
                        default
                        ripple
                        data-testid="desk-booking-history"
                        [attr.aria-label]="
                            'APP.CONCIERGE.BOOKING_VIEW_HISTORY' | translate
                        "
                        [appTooltip]="
                            'APP.CONCIERGE.BOOKING_VIEW_HISTORY' | translate
                        "
                        (click)="viewBookingHistory(row)"
                    >
                        <icon>history</icon>
                    </button>
                    @if (can_delete() && !isRejected(row)) {
                        <button
                            icon
                            default
                            ripple
                            [cdkMenuTriggerFor]="actionMenu"
                            [attr.aria-label]="
                                'COMMON.MORE_OPTIONS' | translate
                            "
                        >
                            <icon class="text-2xl">more_vert</icon>
                        </button>
                        <ng-template #actionMenu
                            ><div cdkMenu>
                                <button cdkMenuItem (click)="cancel(row)">
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">event_busy</icon>
                                        <div>
                                            {{
                                                'COMMON.CANCEL_BOOKING'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                @if (row.instance) {
                                    <button
                                        cdkMenuItem
                                        (click)="cancelSeries(row)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-error text-2xl"
                                                >delete</icon
                                            >
                                            <div>
                                                {{
                                                    'BOOKINGS.ACTION_DELETE_SERIES'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                }
                            </div></ng-template
                        >
                    }
                </div>
            </ng-template>
            <!-- Load the next page when the end of the list scrolls into view.
                 A new sentinel renders after each load, so a short list keeps
                 loading until it fills the view. -->
            @if (loading_more()) {
                <div class="flex w-full justify-center p-4">
                    <app-spinner diameter="32" />
                </div>
            } @else if (!state_loading() && has_more_pages()) {
                <div
                    viewport-only
                    root_margin="400px"
                    aria-hidden="true"
                    class="h-px w-full"
                    (visibleChange)="$event && loadMore()"
                ></div>
            }
        </div>
        <div
            class="bg-base-100 border-base-300 fixed right-8 bottom-4 z-30 flex items-center justify-end gap-2 rounded-xl border px-2 py-1 shadow-lg"
        >
            <span class="mr-8 text-xs opacity-70">
                {{
                    'COMMON.LAST_UPDATED'
                        | translate
                            : { time: (last_updated() | date: time_format) }
                }}
            </span>
            <button
                icon
                default
                ripple
                class="absolute top-1/2 -right-2 -translate-y-1/2"
                [disabled]="state_loading()"
                [appTooltip]="'COMMON.REFRESH' | translate"
                data-shortcut="refresh"
                (click)="refresh()"
                [attr.aria-label]="'COMMON.REFRESH' | translate"
            >
                <icon>refresh</icon>
            </button>
        </div>
        <booking-approval-bar
            [count]="selected().length"
            [busy]="!!loading()"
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
        TranslatePipe,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        IconComponent,
        TooltipDirective,
        SimpleTableComponent,
        UserPipe,
        BookingApprovalBarComponent,
        SpinnerComponent,
        ViewportVisibilityComponent,
        BookingPaymentComponent,
    ],
})
export class DeskBookingsComponent implements OnInit {
    private _state = inject(DesksStateService);
    private _settings = inject(SettingsService);
    /** Shows the payment column when the building has a payment driver */
    public readonly payments_enabled = inject(PaymentsService).is_enabled;

    public loading = signal<string>('');
    public readonly filters = this._state.filters;
    public readonly search_keys = DESK_BOOKING_SEARCH_KEYS;
    public readonly has_more_pages = this._state.has_more_pages;
    public readonly can_delete = settingSignal('desks.allow_deleting', false);
    public readonly bookings = computed(() => {
        const all_bookings = this._state.bookings();
        // Keep the rows on screen for "Load more", a refresh or a desk reload
        if (!this._state.loading() || !this._state.filters_changed()) {
            return all_bookings;
        }
        // After a filter change, only show bookings matching the newly selected zones
        const selected_zones = this.filters().zones || [];
        const active_zones = selected_zones.filter(
            (z) => z && z !== 'All' && z !== '-1',
        );
        if (!active_zones.length) return [];
        return all_bookings.filter((booking) =>
            booking.zones?.some((z) => active_zones.includes(z)),
        );
    });

    public readonly cancel = (b) => this._state.cancelBooking(b);
    public readonly cancelSeries = (b) => this._state.cancelBooking(b, true);
    public readonly viewBookingHistory = (b) =>
        this._state.viewBookingHistory(b);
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
    public readonly last_updated = this._state.last_updated;
    public readonly state_loading = this._state.loading;
    public readonly refresh = () => this._state.refresh();
    public readonly load_error = this._state.load_error;
    public readonly retryLoad = this.refresh;

    public ngOnInit() {
        this._state.refreshLoaded();
    }

    public get columns() {
        return [
            'date',
            'period',
            'user_name',
            'group',
            'asset_name',
            'approver_name',
            'status',
            'checked_in',
        ];
    }

    public readonly isRejected = isDeskBookingRejected;
    public readonly canChangeBooking = canChangeDeskBooking;
    public readonly rowKey = bookingRowKey;
    /** Whether rows can be selected for bulk approval */
    public readonly bulk_actions = settingSignal('bulk_actions', false);
    /** Row keys of the selected bookings */
    public readonly selected = signal<string[]>([]);

    /** Approve or reject the selected bookings */
    public setApproval(approve: boolean) {
        const list = selectedBookings(this.bookings(), this.selected());
        return this.runMethod('bulk', async () => {
            const done = await this._state.setBookingsApproval(list, approve);
            if (done) this.selected.set([]);
        });
    }
    public readonly checkin = (d: Booking, s = true) =>
        this.runMethod('checkin', async () => this._state.checkinDesk(d, s));
    public readonly approve = (d) =>
        this.runMethod('approve', async () => this._state.approveDesk(d));
    public readonly reject = (d) =>
        this.runMethod('reject', async () => this._state.rejectDesk(d));

    public get time_format() {
        return this._settings.time_format;
    }

    private async runMethod(name: string, fn: () => Promise<void>) {
        this.loading.set(name);
        await fn().catch(() => null);
        this.loading.set('');
    }
}
