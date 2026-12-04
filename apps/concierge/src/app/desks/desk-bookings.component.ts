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
        <div class="w-full px-8 pb-16">
            <simple-table
                [error]="load_error()"
                [loading]="state_loading()"
                (retry)="retryLoad()"
                class="text-sm"
                density="comfortable"
                [data]="bookings()"
                [filter]="filters().search"
                [filter_on]="search_keys"
                [columns]="[
                    {
                        key: 'date',
                        name: 'COMMON.TIME' | translate,
                        content: period_template,
                        size: '9.5rem',
                        sticky: 'start',
                    },
                    {
                        key: 'asset_name',
                        name: 'RESOURCE.DESK' | translate,
                        size: 'minmax(7rem, 1fr)',
                    },
                    {
                        key: 'user_email',
                        name: 'COMMON.PERSON' | translate,
                        content: user_template,
                        size: 'minmax(12rem, 1.6fr)',
                    },
                    {
                        key: 'booked_by_email',
                        name: 'COMMON.BOOKED_BY' | translate,
                        content: booked_by_template,
                        size: 'minmax(9rem, 1.2fr)',
                    },
                    {
                        key: 'title',
                        name: 'FORM.TITLE' | translate,
                        size: 'minmax(9rem, 1.4fr)',
                    },
                    {
                        key: 'approver',
                        name: 'APP.CONCIERGE.APPROVER' | translate,
                        size: 'minmax(8rem, 1fr)',
                        priority: 1,
                    },
                    {
                        key: 'status',
                        name: 'COMMON.STATUS' | translate,
                        content: status_template,
                        size: '7.5rem',
                        sortable: false,
                    },
                    {
                        key: 'checked_in',
                        name: 'COMMON.CHECKED_IN' | translate,
                        content: option_template,
                        size: '6.5rem',
                        sortable: false,
                    },
                    {
                        key: 'payment',
                        name: 'PAYMENTS.PAYMENT' | translate,
                        content: payment_template,
                        size: '6rem',
                        sortable: false,
                        show: payments_enabled(),
                        priority: 2,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: can_delete() ? '4.5rem' : '2.75rem',
                        sortable: false,
                        sticky: 'end',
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
            <ng-template #user_template let-email="data">
                <ng-container
                    *ngTemplateOutlet="person; context: { $implicit: email }"
                />
            </ng-template>
            <ng-template #booked_by_template let-email="data" let-row="row">
                @if (email && email === row.user_email) {
                    <span class="px-3 opacity-60">
                        {{ 'APP.CONCIERGE.BOOKED_BY_SELF' | translate }}
                    </span>
                } @else {
                    <ng-container
                        *ngTemplateOutlet="
                            person;
                            context: { $implicit: email }
                        "
                    />
                }
            </ng-template>
            <!-- Name and email on one line. The email cuts off first. -->
            <ng-template #person let-email>
                @let user = email | user | async;
                <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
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
            <ng-template #status_template let-row="row">
                @let chip = statusChip(row);
                <div class="px-2">
                    <button
                        type="button"
                        status-chip
                        [style.--chip]="chip.color"
                        [pulseOnChange]="row?.status"
                        [cdkMenuTriggerFor]="menu"
                        [disabled]="!canChangeBooking(row) || !!loading()"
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
                        type="button"
                        status-chip
                        [style.--chip]="
                            data ? 'var(--success)' : 'var(--base-content)'
                        "
                        [pulseOnChange]="data"
                        [cdkMenuTriggerFor]="checkinMenu"
                        [disabled]="!canChangeBooking(row) || !!loading()"
                        [appTooltip]="
                            row.status === 'ended'
                                ? 'Desk booking has ended'
                                : 'Check-in or check-out desk'
                        "
                    >
                        @if (data) {
                            <icon aria-hidden="true" class="filled"
                                >check_circle</icon
                            >
                            @if (row.checked_in_at) {
                                <span class="tabular-nums">
                                    {{
                                        row.checked_in_at * 1000
                                            | date: time_format
                                    }}
                                </span>
                            } @else {
                                {{ 'COMMON.YES' | translate }}
                            }
                        } @else {
                            {{ 'COMMON.NO' | translate }}
                        }
                        @if (canChangeBooking(row)) {
                            <icon chevron aria-hidden="true">expand_more</icon>
                        }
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
                <div
                    row-actions
                    class="flex w-full items-center justify-end pr-1"
                >
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        data-testid="desk-booking-history"
                        [attr.aria-label]="
                            'APP.CONCIERGE.BOOKING_VIEW_HISTORY' | translate
                        "
                        [appTooltip]="
                            'APP.CONCIERGE.BOOKING_VIEW_HISTORY' | translate
                        "
                        (click)="viewBookingHistory(row)"
                    >
                        <icon class="text-[1.5em]">history</icon>
                    </button>
                    @if (can_delete() && !isRejected(row)) {
                        <button
                            icon
                            default
                            ripple
                            class="text-[0.8rem]"
                            [cdkMenuTriggerFor]="actionMenu"
                            [attr.aria-label]="
                                'COMMON.MORE_OPTIONS' | translate
                            "
                        >
                            <icon class="text-[1.5em]">more_vert</icon>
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

            /* Tinted status chip. Set --chip to the colour of the state. */
            [status-chip] {
                display: inline-flex;
                align-items: center;
                gap: 0.375rem;
                height: 1.5rem;
                padding: 0 0.25rem 0 0.625rem;
                border-radius: 999px;
                font-size: 0.75rem;
                font-weight: 500;
                white-space: nowrap;
                background-color: color-mix(
                    in srgb,
                    var(--chip) 15%,
                    transparent
                );
                color: color-mix(in srgb, var(--chip) 70%, var(--base-content));
                border: 1px solid transparent;
            }

            /* A chip that opens a menu looks like a button: outline, pointer and hover */
            [status-chip]:enabled {
                cursor: pointer;
                border-color: color-mix(in srgb, var(--chip) 45%, transparent);
                box-shadow: 0 1px 1px
                    color-mix(in srgb, var(--base-content) 8%, transparent);
                transition:
                    background-color var(--motion-fast),
                    border-color var(--motion-fast);
            }

            [status-chip]:enabled:hover,
            [status-chip][aria-expanded='true'] {
                background-color: color-mix(
                    in srgb,
                    var(--chip) 28%,
                    transparent
                );
                border-color: var(--chip);
            }

            [status-chip]:focus-visible {
                outline: 2px solid var(--chip);
                outline-offset: 2px;
            }

            [status-chip] [chevron] {
                margin-left: -0.125rem;
                padding-left: 0.125rem;
                border-left: 1px solid
                    color-mix(in srgb, var(--chip) 35%, transparent);
            }

            /* A chip without actions is a flat label */
            [status-chip]:disabled {
                padding-right: 0.625rem;
                opacity: 0.7;
            }

            [status-chip] [dot] {
                width: 0.375rem;
                height: 0.375rem;
                border-radius: 999px;
                background-color: var(--chip);
            }

            [status-chip] icon {
                font-size: 1.125rem;
            }

            [status-chip] icon.filled {
                font-size: 1rem;
                font-variation-settings: 'FILL' 1;
            }

            /* Row actions stay quiet until the row has the pointer or focus */
            [row-actions] {
                opacity: 0.5;
                transition: opacity var(--motion-fast);
            }

            :host ::ng-deep [table-row]:hover [row-actions],
            [row-actions]:focus-within {
                opacity: 1;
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

    /** Label and colour of the status chip of a booking */
    public statusChip(booking: Booking): { label: string; color: string } {
        if (booking.deleted) {
            return {
                label: 'APP.CONCIERGE.BOOKING_STATUS_DELETED',
                color: 'var(--base-content)',
            };
        }
        if (booking.status === 'ended' || booking.has_ended) {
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
