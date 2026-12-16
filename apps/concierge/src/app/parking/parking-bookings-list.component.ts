import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    inject,
    OnInit,
    signal,
    TemplateRef,
} from '@angular/core';
import { isParkingBlockout } from '@placeos/bookings';
import {
    AsyncHandler,
    Booking,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import {
    CustomTooltipComponent,
    IconComponent,
    LoadErrorComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    SpinnerComponent,
    TableColumn,
    TooltipDirective,
    TranslatePipe,
    ViewportVisibilityComponent,
} from '@placeos/components';
import { BookingPaymentComponent, PaymentsService } from '@placeos/payments';
import { isSameDay } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { BookingApprovalBarComponent } from '../ui/booking-approval-bar.component';
import {
    bookingRowKey,
    BookingRowKeyFields,
    selectedBookings,
} from '../ui/bulk-booking-actions';
import { PulseOnChangeDirective } from '../ui/pulse-on-change.directive';
import { blockoutRangeLabel } from './parking-blockout.utilities';
import { ParkingBookingsWeekViewComponent } from './parking-bookings-week-view.component';
import { ParkingStateService } from './parking-state.service';
import {
    isParkingAllDayBooking,
    parkingRequestStatusLabel,
    parkingRequestStatusTone,
} from './parking.utilities';

interface ParkingBookingExtensionColumn {
    field: string;
    name?: string;
    display_name?: string;
    size?: string;
}

type ParkingRequestTone = ReturnType<typeof parkingRequestStatusTone>;

interface ParkingSpaceRestrictionOption {
    id: string | number;
    name: string;
}

interface ParkingBookingColumnTemplates {
    state_template: TemplateRef<unknown>;
    type_template: TemplateRef<unknown>;
    date_template: TemplateRef<unknown>;
    bay_template: TemplateRef<unknown>;
    location_template: TemplateRef<unknown>;
    person_template: TemplateRef<unknown>;
    host_template: TemplateRef<unknown>;
    plate_template: TemplateRef<unknown>;
    notes_template: TemplateRef<unknown>;
    status_template: TemplateRef<unknown>;
    requested_at_template: TemplateRef<unknown>;
    allocation_group_template: TemplateRef<unknown>;
    action_template: TemplateRef<unknown>;
    payment_template: TemplateRef<unknown>;
    status_busy_label: string;
    type_label: string;
    time_label: string;
    bay_number_label: string;
    location_label: string;
    reserved_for_label: string;
    reserved_by_label: string;
    plate_number_label: string;
    notes_label: string;
    status_label: string;
    user_groups_label: string;
    allocation_group_label: string;
    payment_label: string;
}

@Component({
    selector: '[parking-bookings-list]',
    template: `
        <!-- The week view grows to fit its days, so the page scroller scrolls it.
             The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div
            class="min-w-full px-8"
            [class.w-fit]="period() === 'week'"
            [class.flex]="period() !== 'week'"
            [class.h-full]="period() !== 'week'"
            [class.flex-col]="period() !== 'week'"
        >
            <div
                class="bg-base-100 border-base-300 fixed right-8 bottom-4 z-30 flex items-center justify-end gap-2 rounded-xl border px-2 py-1 shadow-lg"
            >
                <span class="mr-8 text-xs opacity-70">
                    {{
                        'COMMON.LAST_UPDATED'
                            | translate
                                : {
                                      time:
                                          (last_updated()
                                          | date: time_format : timezone),
                                  }
                    }}
                </span>
                <button
                    icon
                    default
                    ripple
                    class="absolute top-1/2 -right-2 -translate-y-1/2"
                    [disabled]="loading().includes('[BOOKINGS]')"
                    [appTooltip]="'COMMON.REFRESH' | translate"
                    data-shortcut="refresh"
                    (click)="refresh()"
                    [attr.aria-label]="'COMMON.REFRESH' | translate"
                >
                    <icon>refresh</icon>
                </button>
            </div>
            @if (period() === 'week') {
                @if (load_error() && !loading().includes('[BOOKINGS]')) {
                    <load-error (retry)="retryLoad()" />
                } @else {
                    <parking-bookings-week-view
                        animate.enter="motion-fade-in"
                    />
                    <ng-container *ngTemplateOutlet="load_more" />
                }
            } @else {
                <app-progress-bar
                    [class.opacity-0]="!loading().includes('[BOOKINGS]')"
                    class="sticky left-0 w-full transition-opacity duration-(--motion-fast)"
                />
                <simple-table
                    animate.enter="motion-fade-in"
                    [error]="load_error()"
                    [loading]="loading().includes('[BOOKINGS]')"
                    (retry)="retryLoad()"
                    [selectable]="bulk_actions()"
                    [row_key]="rowKey"
                    [can_select]="canSelect"
                    [(selected)]="selected"
                    class="min-h-0 flex-1 pb-16 text-sm"
                    density="comfortable"
                    [fill]="true"
                    [data]="filtered_events()"
                    [columns]="
                        bookingColumns({
                            state_template,
                            type_template,
                            date_template,
                            bay_template,
                            location_template,
                            person_template,
                            host_template,
                            plate_template,
                            notes_template,
                            status_template,
                            requested_at_template,
                            allocation_group_template,
                            action_template,
                            payment_template,
                            status_busy_label: 'COMMON.STATUS_BUSY' | translate,
                            type_label:
                                'BOOKINGS.PARKING_VEHICLE_TYPE' | translate,
                            time_label: 'COMMON.TIME' | translate,
                            bay_number_label:
                                'APP.CONCIERGE.PARKING_BAY_NUMBER' | translate,
                            location_label: 'COMMON.LOCATION' | translate,
                            reserved_for_label:
                                'APP.CONCIERGE.PARKING_RESERVED_FOR'
                                | translate,
                            reserved_by_label:
                                'APP.CONCIERGE.PARKING_RESERVED_BY' | translate,
                            plate_number_label:
                                'BOOKINGS.PARKING_PLATE_NUMBER' | translate,
                            notes_label: 'FORM.NOTES' | translate,
                            status_label: 'COMMON.STATUS' | translate,
                            user_groups_label:
                                'APP.CONCIERGE.PARKING_USER_GROUPS' | translate,
                            allocation_group_label:
                                'APP.CONCIERGE.PARKING_ALLOCATION_GROUP'
                                | translate,
                            payment_label: 'PAYMENTS.PAYMENT' | translate,
                        })
                    "
                    [filter]="options().search"
                    [sortable]="true"
                    [empty_message]="
                        (options().search
                            ? 'COMMON.SEARCH_EMPTY'
                            : isRequestFilter(options().request_filter)
                              ? 'APP.CONCIERGE.PARKING_REQUESTS_EMPTY'
                              : 'APP.CONCIERGE.PARKING_BOOKINGS_EMPTY'
                        ) | translate
                    "
                >
                    <ng-container *ngTemplateOutlet="load_more" />
                </simple-table>
                <ng-template #payment_template let-row="row">
                    @if (!row.is_blockout) {
                        <booking-payment
                            class="block px-3"
                            [payment_id]="row.extension_data?.payment_id"
                            [reference]="{ type: 'booking', id: row.id }"
                        ></booking-payment>
                    }
                </ng-template>
                <!-- Dash for a cell without a value, like the table's own empty cells -->
                <ng-template #empty>
                    <span class="px-3 opacity-50">
                        <span aria-hidden="true">&mdash;</span>
                        <span class="sr-only">
                            {{ 'COMMON.EMPTY' | translate }}
                        </span>
                    </span>
                </ng-template>
                <ng-template #date_template let-row="row">
                    @if (row.is_blockout) {
                        <ng-container *ngTemplateOutlet="empty" />
                    } @else {
                        <div
                            class="px-3 py-1 whitespace-nowrap tabular-nums"
                            data-testid="parking-booking-time"
                        >
                            @if (isAllDayBooking(row)) {
                                {{ 'COMMON.ALL_DAY' | translate }}
                            } @else {
                                {{
                                    row.date | date: time_format : timezone
                                }}&ndash;{{
                                    row.date_end | date: time_format : timezone
                                }}
                                @if (isNextDay(row)) {
                                    <sup>+1</sup>
                                }
                            }
                        </div>
                    }
                </ng-template>
                <ng-template #person_template let-row="row">
                    @if (row.is_blockout) {
                        <ng-container *ngTemplateOutlet="empty" />
                    } @else {
                        <ng-container
                            *ngTemplateOutlet="
                                person;
                                context: {
                                    name: row.user_name,
                                    email: row.user_email,
                                }
                            "
                        />
                    }
                </ng-template>
                <ng-template #host_template let-row="row">
                    <!-- A blockout is in the name of its maker, so show the maker -->
                    @if (
                        !row.is_blockout &&
                        row.booked_by_email &&
                        row.booked_by_email === row.user_email
                    ) {
                        <span class="px-3 opacity-60">
                            {{ 'APP.CONCIERGE.BOOKED_BY_SELF' | translate }}
                        </span>
                    } @else {
                        <ng-container
                            *ngTemplateOutlet="
                                person;
                                context: {
                                    name: row.booked_by_name,
                                    email: row.booked_by_email,
                                }
                            "
                        />
                    }
                </ng-template>
                <!-- Name and email on one line. The email cuts off first. -->
                <ng-template #person let-name="name" let-email="email">
                    <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
                        <span class="truncate select-all">
                            {{ name || email }}
                        </span>
                        @if (name && email && name !== email) {
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60 select-all"
                                [title]="email"
                            >
                                {{ email }}
                            </span>
                        }
                    </div>
                </ng-template>
                <ng-template #state_template let-row="row">
                    @if (row.is_blockout && !isCancelledBooking(row)) {
                        <div
                            class="bg-base-300 text-base-content mx-auto flex size-6 items-center justify-center rounded-sm text-lg"
                            [appTooltip]="
                                'APP.CONCIERGE.PARKING_BLOCKOUT' | translate
                            "
                            appTooltipPosition="right"
                        >
                            <icon
                                [label]="
                                    'APP.CONCIERGE.PARKING_BLOCKOUT' | translate
                                "
                                >do_not_disturb_on</icon
                            >
                        </div>
                    } @else if (row.deleted) {
                        <div
                            class="bg-error text-error-content mx-auto flex size-6 items-center justify-center rounded-sm text-lg"
                            [appTooltip]="'COMMON.TYPE_CANCELLED' | translate"
                            appTooltipPosition="right"
                        >
                            <icon [label]="'COMMON.TYPE_CANCELLED' | translate"
                                >close</icon
                            >
                        </div>
                    } @else {
                        @if (!row?.checked_in && row.checked_out_at) {
                            <div
                                class="bg-base-300 text-base-100 mx-auto flex size-6 items-center justify-center rounded-sm text-lg"
                                [appTooltip]="
                                    'APP.CONCIERGE.PARKING_CHECKED_OUT_AT'
                                        | translate
                                            : {
                                                  time:
                                                      (row.checked_out_at * 1000
                                                      | date
                                                          : time_format
                                                          : timezone),
                                              }
                                "
                                appTooltipPosition="right"
                            >
                                <icon [label]="'COMMON.CHECKED_OUT' | translate"
                                    >done</icon
                                >
                            </div>
                        }
                        @if (!row?.checked_in && !row.checked_out_at) {
                            <div
                                class="bg-warning text-warning-content mx-auto flex size-6 items-center justify-center rounded-sm text-lg"
                                [appTooltip]="
                                    'APP.CONCIERGE.PARKING_NOT_CHECKED_IN'
                                        | translate
                                "
                                appTooltipPosition="right"
                            >
                                <icon
                                    [label]="
                                        'APP.CONCIERGE.PARKING_NOT_CHECKED_IN'
                                            | translate
                                    "
                                    >question_mark</icon
                                >
                            </div>
                        }
                        @if (row?.checked_in) {
                            <div
                                class="bg-success text-success-content mx-auto flex size-6 items-center justify-center rounded-sm text-lg"
                                [appTooltip]="
                                    'APP.CONCIERGE.PARKING_CHECKED_IN'
                                        | translate
                                "
                                appTooltipPosition="right"
                            >
                                <icon
                                    [label]="
                                        'APP.CONCIERGE.PARKING_CHECKED_IN'
                                            | translate
                                    "
                                    >done</icon
                                >
                            </div>
                        }
                    }
                </ng-template>
                <ng-template #bay_template let-row="row">
                    @if (row.bay_number) {
                        <span
                            class="min-w-0 truncate px-3 py-1"
                            [title]="row.bay_number"
                            dir="rtl"
                        >
                            <bdi>{{ row.bay_number }}</bdi>
                        </span>
                    } @else {
                        <ng-container *ngTemplateOutlet="empty" />
                    }
                </ng-template>
                <ng-template #location_template let-row="row">
                    <div
                        class="flex min-w-0 items-baseline gap-2 px-3 py-1"
                        data-testid="parking-booking-location"
                    >
                        @if (row.building_name || row.level_name) {
                            <span class="truncate">{{
                                row.building_name
                            }}</span>
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60"
                            >
                                {{ row.level_name }}
                            </span>
                        } @else {
                            <ng-container *ngTemplateOutlet="empty" />
                        }
                    </div>
                </ng-template>
                <ng-template #plate_template let-row="row">
                    @if (
                        !row.is_blockout && row?.extension_data?.plate_number
                    ) {
                        <span
                            class="min-w-0 truncate px-3 py-1 font-mono uppercase"
                        >
                            {{ row.extension_data.plate_number }}
                        </span>
                    } @else {
                        <ng-container *ngTemplateOutlet="empty" />
                    }
                </ng-template>
                <ng-template #notes_template let-row="row">
                    @if (row.notes) {
                        <div class="flex w-full justify-center px-3">
                            <span
                                class="text-base-content/70 bg-base-200 border-base-300 flex size-6 items-center justify-center rounded-full border"
                                customTooltip
                                tabindex="0"
                                [content]="notes_tooltip"
                                [data]="{ notes: row.notes }"
                                [hover]="true"
                                [backdrop]="false"
                                [xPosition]="'center'"
                                [yPosition]="'top'"
                                [attr.aria-label]="
                                    ('FORM.NOTES' | translate) +
                                    ': ' +
                                    row.notes
                                "
                            >
                                <icon class="text-base">sticky_note_2</icon>
                            </span>
                        </div>
                    } @else {
                        <ng-container *ngTemplateOutlet="empty" />
                    }
                </ng-template>
                <ng-template #notes_tooltip let-notes="notes">
                    <div
                        class="border-base-300 bg-base-100 text-base-content my-2 max-w-96 rounded-lg border px-4 py-3 text-left text-sm leading-snug whitespace-pre-wrap shadow-xl"
                    >
                        {{ notes }}
                    </div>
                </ng-template>
                <ng-template #type_template let-row="row">
                    <div class="flex w-full justify-center px-3">
                        @if (row.is_blockout) {
                            <div
                                class="bg-base-300 text-base-content inline-flex size-6 items-center justify-center rounded"
                                [appTooltip]="
                                    'APP.CONCIERGE.PARKING_BLOCKOUT' | translate
                                "
                                appTooltipPosition="right"
                            >
                                <icon
                                    class="text-lg"
                                    [label]="
                                        'APP.CONCIERGE.PARKING_BLOCKOUT'
                                            | translate
                                    "
                                    >do_not_disturb_on</icon
                                >
                            </div>
                        } @else {
                            <div
                                class="bg-base-300 text-base-content inline-flex size-6 items-center justify-center rounded"
                                [appTooltip]="vehicleTypeLabel(row) | translate"
                                appTooltipPosition="right"
                            >
                                <icon
                                    class="text-lg"
                                    [label]="vehicleTypeLabel(row) | translate"
                                    >{{ vehicleTypeIcon(row) }}</icon
                                >
                            </div>
                        }
                    </div>
                </ng-template>
                <ng-template #status_template let-row="row">
                    @if (row.is_blockout && !isCancelledBooking(row)) {
                        <div class="min-w-0 px-2">
                            <span
                                status-chip
                                class="max-w-full"
                                style="--chip: var(--base-content)"
                                data-testid="parking-blockout-status"
                                [appTooltip]="row.extension_data?.reason || ''"
                            >
                                <span dot aria-hidden="true"></span>
                                <span class="truncate">
                                    {{
                                        'APP.CONCIERGE.PARKING_BLOCKOUT_STATUS'
                                            | translate
                                                : { range: row.blockout_range }
                                    }}
                                </span>
                            </span>
                        </div>
                    } @else {
                        @let chip = statusChip(row);
                        @let locked = isStatusActionDisabled(row);
                        <div class="min-w-0 px-2">
                            <button
                                type="button"
                                status-chip
                                class="max-w-full"
                                [style.--chip]="chip.color"
                                [pulseOnChange]="chip.label"
                                [cdkMenuTriggerFor]="menu"
                                [disabled]="locked"
                            >
                                <span dot aria-hidden="true"></span>
                                <span class="truncate">
                                    {{ chip.label | translate }}
                                </span>
                                @if (!locked) {
                                    <icon chevron aria-hidden="true"
                                        >expand_more</icon
                                    >
                                }
                            </button>
                        </div>
                        <ng-template #menu
                            ><div cdkMenu>
                                @if (isRecurringInstance(row)) {
                                    <button
                                        cdkMenuItem
                                        [disabled]="!canApproveBooking(row)"
                                        (click)="approve(row)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-2xl"
                                                >event_available</icon
                                            >
                                            <div class="pr-2">
                                                {{
                                                    'APP.CONCIERGE.PARKING_APPROVE_INSTANCE'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                    <button
                                        cdkMenuItem
                                        [disabled]="!canApproveBooking(row)"
                                        (click)="approve(row, true)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-2xl"
                                                >event_available</icon
                                            >
                                            <div class="pr-2">
                                                {{
                                                    'APP.CONCIERGE.APPROVE_SERIES'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                    <button
                                        cdkMenuItem
                                        [disabled]="!canApproveBooking(row)"
                                        (click)="reject(row)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-2xl"
                                                >event_busy</icon
                                            >
                                            <div class="pr-2">
                                                {{
                                                    'APP.CONCIERGE.PARKING_DECLINE_INSTANCE'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                    <button
                                        cdkMenuItem
                                        [disabled]="!canApproveBooking(row)"
                                        (click)="reject(row, true)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-2xl"
                                                >event_busy</icon
                                            >
                                            <div class="pr-2">
                                                {{
                                                    'APP.CONCIERGE.REJECT_SERIES'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                } @else {
                                    <button
                                        cdkMenuItem
                                        [disabled]="!canApproveBooking(row)"
                                        (click)="approve(row)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-2xl"
                                                >event_available</icon
                                            >
                                            <div class="pr-2">
                                                {{
                                                    'APP.CONCIERGE.PARKING_APPROVE'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                    <button
                                        cdkMenuItem
                                        [disabled]="!canApproveBooking(row)"
                                        (click)="reject(row)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-2xl"
                                                >event_busy</icon
                                            >
                                            <div class="pr-2">
                                                {{
                                                    'APP.CONCIERGE.PARKING_DECLINE'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                }
                            </div></ng-template
                        >
                    }
                </ng-template>
                <ng-template #requested_at_template let-row="row">
                    @if (row.created_at) {
                        <span class="px-3 py-1 whitespace-nowrap tabular-nums">
                            {{
                                row.created_at
                                    | date: 'MMM d, ' + time_format : timezone
                            }}
                        </span>
                    } @else {
                        <ng-container *ngTemplateOutlet="empty" />
                    }
                </ng-template>
                <ng-template #allocation_group_template let-row="row">
                    <span class="min-w-0 truncate px-3 py-1">
                        {{ row.parking_group }}
                    </span>
                </ng-template>
                <ng-template #action_template let-row="row">
                    <div row-actions>
                        <button
                            icon
                            default
                            ripple
                            class="text-[0.8rem]"
                            data-testid="parking-booking-history"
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
                        @if (isRequest(row) && !hide_assign_space) {
                            <button
                                icon
                                default
                                ripple
                                class="text-[0.8rem]"
                                [disabled]="
                                    row.checked_in ||
                                    row.state === 'in_progress' ||
                                    row.status === 'ended' ||
                                    isCancelledBooking(row)
                                "
                                [appTooltip]="
                                    'APP.CONCIERGE.PARKING_ASSIGN_SPACE'
                                        | translate
                                "
                                (click)="assignSpace(row)"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.PARKING_ASSIGN_SPACE'
                                        | translate
                                "
                            >
                                <icon class="text-[1.5em]">add_location</icon>
                            </button>
                        }
                        @if (canEdit(row)) {
                            <button
                                icon
                                default
                                ripple
                                class="text-[0.8rem]"
                                [disabled]="
                                    row.is_blockout
                                        ? isCancelledBooking(row)
                                        : row.checked_in ||
                                          row.state === 'in_progress' ||
                                          row.status === 'ended' ||
                                          isCancelledBooking(row) ||
                                          row.instance
                                "
                                [appTooltip]="
                                    'APP.CONCIERGE.PARKING_EDIT' | translate
                                "
                                (click)="editReservation(row)"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.PARKING_EDIT' | translate
                                "
                            >
                                <icon class="text-[1.5em]">edit</icon>
                            </button>
                        }
                        @if (canDelete(row)) {
                            <button
                                icon
                                default
                                error
                                ripple
                                class="text-[0.8rem]"
                                [disabled]="
                                    row.is_blockout
                                        ? isCancelledBooking(row)
                                        : row.checked_in ||
                                          row.state === 'in_progress' ||
                                          row.status === 'ended' ||
                                          isCancelledBooking(row)
                                "
                                [appTooltip]="
                                    'BOOKINGS.ACTION_DELETE' | translate
                                "
                                (click)="removeBooking(row)"
                                [attr.aria-label]="
                                    'BOOKINGS.ACTION_DELETE' | translate
                                "
                            >
                                <icon class="text-[1.5em]">delete</icon>
                            </button>
                        }
                    </div>
                </ng-template>
            }
            <!-- Loads the next page when the end of the list scrolls into view.
                 The list table scrolls itself, so the sentinel goes inside it.
                 A new sentinel renders after each load, so a short list keeps
                 loading until it fills the view. -->
            <ng-template #load_more>
                @if (loading_more()) {
                    <div class="flex w-full justify-center p-4">
                        <app-spinner diameter="32" />
                    </div>
                } @else if (
                    !loading().includes('[BOOKINGS]') && has_more_pages()
                ) {
                    <div
                        viewport-only
                        root_margin="400px"
                        aria-hidden="true"
                        class="h-px w-full"
                        (visibleChange)="$event && loadMore()"
                    ></div>
                }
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
                display: block;
                height: 100%;
            }
        `,
    ],
    imports: [
        PulseOnChangeDirective,
        CommonModule,
        ProgressBarComponent,
        SpinnerComponent,
        LoadErrorComponent,
        SimpleTableComponent,
        BookingApprovalBarComponent,
        TranslatePipe,
        IconComponent,
        CustomTooltipComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TooltipDirective,
        ParkingBookingsWeekViewComponent,
        ViewportVisibilityComponent,
        BookingPaymentComponent,
    ],
})
export class ParkingBookingsListComponent
    extends AsyncHandler
    implements OnInit
{
    private _state = inject(ParkingStateService);
    private _settings = inject(SettingsService);
    /** Shows the location column when the list covers a whole region */
    public readonly use_region = this._state.use_region;
    /** Shows the payment column when the building has a payment driver */
    public readonly payments_enabled = inject(PaymentsService).is_enabled;

    public readonly bookings = computed(() => {
        const selected_date = this._state.options().date;
        return this._state
            .bookings()
            .filter((booking) => this._isSameDay(booking.date, selected_date));
    });
    public readonly options = this._state.options;
    public readonly loading = this._state.loading;
    public readonly period = this._state.period;
    public readonly has_more_pages = this._state.has_more_pages;
    public readonly last_updated = this._state.last_updated;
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
    public readonly refresh = () => this._state.refresh();
    public readonly load_error = this._state.load_error;
    public readonly retryLoad = this.refresh;
    public readonly rowKey = bookingRowKey;
    /** Row keys of the bookings that can change status */
    private readonly _selectable_keys = computed(
        () =>
            new Set(
                this.bookings()
                    .filter((booking) => !this.isStatusActionDisabled(booking))
                    .map(bookingRowKey),
            ),
    );
    public readonly canSelect = (row: BookingRowKeyFields) =>
        this._selectable_keys().has(bookingRowKey(row));
    /** Whether rows can be selected for bulk approval */
    public readonly bulk_actions = settingSignal('bulk_actions', false);
    /** Row keys of the selected bookings */
    public readonly selected = signal<string[]>([]);
    public readonly bulk_busy = signal(false);

    /** Approve or reject the selected bookings */
    public async setApproval(approve: boolean) {
        const list = selectedBookings(this.bookings(), this.selected());
        this.bulk_busy.set(true);
        const done = await this._state
            .setBookingsApproval(list, approve)
            .finally(() => this.bulk_busy.set(false));
        if (done) this.selected.set([]);
    }

    public readonly filtered_events = computed(() => {
        const { search, request_filter } = this.options();
        const list = this._state.filterEventList(
            this.bookings(),
            request_filter,
        );
        return this._state
            .filterEventSearch(list, search)
            .map((booking) =>
                isParkingBlockout(booking)
                    ? this._blockoutRow(booking)
                    : {
                          ...booking,
                          is_blockout: false,
                          vehicle_type: this.vehicleType(booking),
                          notes: booking.extension_data?.notes || '',
                          // Surface plate number as a root field so the table can sort by it
                          plate_number:
                              booking.extension_data?.plate_number || '',
                          created_at: (booking.created_at || 0) * 1000,
                          // Resolve the human-readable bay identifier onto the row so the
                          // table's built-in search matches it (the `asset_id` field only
                          // holds the space id, not the bay number/name).
                          bay_number: this._state.bayNumber(booking),
                          ...(this.use_region()
                              ? this._state.bookingLocation(booking)
                              : {}),
                          // Intersection of the booking's user groups with the
                          // configured `show_user_groups` filter, surfaced for display.
                          user_groups: this.matchedUserGroups(booking),
                          parking_group: this.allocationGroup(booking),
                          space_restriction: this.spaceRestriction(booking),
                          ...this.customExtensionColumnValues(booking),
                      },
            )
            .sort((a, b) =>
                (a.bay_number || a.asset_name || '').localeCompare(
                    b.bay_number || b.asset_name || '',
                    undefined,
                    { numeric: true, sensitivity: 'base' },
                ),
            );
    });

    public action_count(row) {
        let count = 1;
        if (this.isRequest(row) && !this.hide_assign_space) count += 1;
        if (this.canEdit(row)) count += 1;
        if (this.canDelete(row)) count += 1;
        return count;
    }

    /**
     * Table row of a bay blockout. Only the bay and the person who made it
     * show. The other fields are blank, so that sorting puts them together.
     */
    private _blockoutRow(booking: Booking) {
        const blank: Record<string, string> = {};
        for (const column of this.custom_extension_columns) {
            blank[this.customExtensionColumnKey(column.field)] = '';
        }
        return {
            ...booking,
            ...blank,
            is_blockout: true,
            blockout_range: blockoutRangeLabel(booking),
            user_name: '',
            vehicle_type: '',
            notes: '',
            plate_number: '',
            created_at: 0,
            bay_number: this._state.bayNumber(booking),
            building_name: '',
            level_name: '',
            location: '',
            user_groups: [] as string[],
            parking_group: '',
            space_restriction: '',
        };
    }

    public readonly reject = (e, series = false) =>
        this._state.rejectBooking(e, series);
    public readonly approve = (e, series = false) =>
        this._state.approveBooking(e, series);
    public readonly editReservation = (e) => this._state.editReservation(e);
    public readonly assignSpace = (e) => this._state.assignSpace(e);
    public readonly removeBooking = (e) => this._state.removeBooking(e);
    public readonly viewBookingHistory = (e) =>
        this._state.viewBookingHistory(e);
    public readonly isRequest = (e) => this._state.isRequest(e);
    public readonly isManualRequest = (e) => this._state.isManualRequest(e);
    public readonly canApproveBooking = (e: Booking) =>
        this._state.canApproveBooking(e);
    public readonly isStatusActionDisabled = (e: Booking) =>
        isParkingBlockout(e) ||
        e?.status === 'ended' ||
        this.isAssignedBooking(e) ||
        this.isCancelledBooking(e) ||
        !this.canApproveBooking(e);
    public readonly hide_bay_number_column = computed(() => {
        const { request_filter } = this.options();
        return this.hide_bay_number || this.isRequestFilter(request_filter);
    });
    public readonly show_action_column = computed(() => {
        const { search, request_filter } = this.options();
        const list = this._state.filterEventList(
            this.bookings(),
            request_filter,
        );
        return this._state
            .filterEventSearch(list, search)
            .some((booking) => this.action_count(booking) > 0);
    });
    public readonly show_notes_column = computed(() => {
        const { search, request_filter } = this.options();
        const list = this._state.filterEventList(
            this.bookings(),
            request_filter,
        );
        return this._state
            .filterEventSearch(list, search)
            .some((booking) => !!booking.extension_data?.notes);
    });

    public readonly can_edit = settingSignal('parking.allow_editing', true);
    public readonly can_edit_allocated = settingSignal(
        'parking.allow_editing_allocated',
    );
    public readonly can_delete = settingSignal('parking.allow_deleting', false);

    /** Blockouts can always be removed. Other bookings need `parking.allow_deleting`. */
    public canDelete(bkn: Booking) {
        return isParkingBlockout(bkn) || !!this.can_delete();
    }

    public canEdit(bkn: Booking) {
        if (isParkingBlockout(bkn)) return true;
        const allocated = !bkn?.asset_id?.startsWith('unallocated');
        return allocated
            ? (this.can_edit_allocated() ?? this.can_edit())
            : this.can_edit();
    }

    public get show_request_types() {
        return !!this._settings.get('app.parking.show_requests');
    }

    public get hide_bay_number() {
        return !!this._settings.get('app.parking.hide_bay_number');
    }

    public get hide_assign_space() {
        return !!this._settings.get('app.parking.hide_assign_space');
    }

    public get custom_extension_columns(): ParkingBookingExtensionColumn[] {
        const columns = this._settings.get(
            'app.parking.custom_booking_columns',
        );
        return Array.isArray(columns)
            ? columns.filter((column) => !!column?.field)
            : [];
    }

    public get show_user_groups(): string[] {
        const groups = this._settings.get('app.parking.show_user_groups');
        return Array.isArray(groups) ? groups.filter(Boolean) : [];
    }

    public matchedUserGroups(booking: Booking): string[] {
        const allowed = this.show_user_groups;
        if (!allowed.length) return [];
        const groups = booking?.extension_data?.user_groups;
        if (!Array.isArray(groups)) return [];
        return groups.filter((group) => allowed.includes(group));
    }

    public sortUserGroups(a: string[] = [], b: string[] = []) {
        return (a[0] || '').localeCompare(b[0] || '');
    }

    public allocationGroup(booking: Booking): string {
        const group = booking?.extension_data?.parking_group;
        return typeof group === 'string' ? group.trim() : '';
    }

    public get space_restriction_options(): ParkingSpaceRestrictionOption[] {
        const options = this._settings.get(
            'app.parking.request_space_restrictions',
        );
        return Array.isArray(options)
            ? options.filter(
                  (option) =>
                      option?.name &&
                      option?.id !== undefined &&
                      option?.id !== null,
              )
            : [];
    }

    public spaceRestriction(booking: Booking): string {
        const restriction_id = booking?.extension_data?.space_restrictions;
        if (
            restriction_id === undefined ||
            restriction_id === null ||
            restriction_id === false ||
            restriction_id === ''
        ) {
            return '';
        }
        return (
            this.space_restriction_options.find(
                (option) => `${option.id}` === `${restriction_id}`,
            )?.name || `${restriction_id}`
        );
    }

    public get show_waitlist() {
        return this._settings.get('app.parking.show_waitlist') !== false;
    }

    public get time_format() {
        return this._settings.time_format;
    }

    public get timezone() {
        return this._state.timezone;
    }

    public get bookable_period() {
        const period =
            this._settings.get('app.parking.bookable_hours') ||
            this._settings.get('app.bookings.bookable_hours');
        return Number.isFinite(period?.start) && Number.isFinite(period?.end)
            ? (period.end - period.start) * 60
            : undefined;
    }

    /** Status colour tone for tentative bookings, empty for any other status */
    public statusTone(booking: Booking): ParkingRequestTone | '' {
        if (
            booking?.status !== 'tentative' ||
            this.isAssignedBooking(booking) ||
            this.isCancelledBooking(booking)
        ) {
            return '';
        }
        return parkingRequestStatusTone(booking, this.show_waitlist);
    }

    public isRequestFilter(filter_type?: string) {
        return ['manual', 'pending', 'requests', 'waitlist'].includes(
            filter_type || '',
        );
    }

    public isAssignedBooking(booking: Booking) {
        return !!booking?.extension_data?.is_assigned;
    }

    public isDeletedBooking(booking: Booking) {
        return !!booking?.deleted;
    }

    public isCancelledBooking(booking: Booking) {
        return (
            this.isDeletedBooking(booking) || booking?.status === 'cancelled'
        );
    }

    public isRecurringInstance(booking: Booking) {
        return !!booking?.instance;
    }

    public isAllDayBooking(booking: Booking) {
        return isParkingAllDayBooking(
            booking,
            this.timezone,
            this.bookable_period,
        );
    }

    public isNextDay(booking: Booking) {
        return !this._isSameDay(booking.date, booking.date_end);
    }

    private _isSameDay(first: number, second: number) {
        const timezone = this.timezone;
        return isSameDay(
            timezone ? toZonedTime(first, timezone) : first,
            timezone ? toZonedTime(second, timezone) : second,
        );
    }

    public statusLabel(booking: Booking) {
        return this.isAssignedBooking(booking)
            ? 'APP.CONCIERGE.BOOKING_STATUS_ASSIGNED'
            : this.isDeletedBooking(booking)
              ? 'APP.CONCIERGE.BOOKING_STATUS_DELETED'
              : booking?.status === 'cancelled'
                ? 'COMMON.TYPE_CANCELLED'
                : booking?.status === 'ended'
                  ? 'APP.CONCIERGE.BOOKING_STATUS_ENDED'
                  : booking?.status === 'approved'
                    ? 'APP.CONCIERGE.BOOKING_STATUS_APPROVED'
                    : booking?.status === 'declined'
                      ? 'APP.CONCIERGE.BOOKING_STATUS_DECLINED'
                      : parkingRequestStatusLabel(booking, this.show_waitlist);
    }

    /** Label and colour of the status chip of a booking */
    public statusChip(booking: Booking): { label: string; color: string } {
        const label = this.statusLabel(booking);
        if (this.isAssignedBooking(booking)) {
            return { label, color: 'var(--secondary)' };
        }
        if (this.isCancelledBooking(booking)) {
            return { label, color: 'var(--error)' };
        }
        if (booking?.status === 'ended') {
            return { label, color: 'var(--base-content)' };
        }
        if (booking?.status === 'approved') {
            return { label, color: 'var(--success)' };
        }
        if (booking?.status === 'declined') {
            return { label, color: 'var(--error)' };
        }
        const tone = this.statusTone(booking);
        const colors = {
            approval: 'var(--approval)',
            info: 'var(--info)',
            warning: 'var(--warn)',
        } satisfies Record<ParkingRequestTone, string>;
        return { label, color: tone ? colors[tone] : 'var(--base-content)' };
    }

    public bookingColumns(
        templates: ParkingBookingColumnTemplates,
    ): TableColumn[] {
        let max_count = 0;
        let has_blockout = false;
        for (const bkn of this.bookings()) {
            max_count = Math.max(max_count, this.action_count(bkn));
            has_blockout ||= isParkingBlockout(bkn);
        }
        // Columns with a `priority` move into the row details on a narrow
        // table. Higher numbers move first. The time and actions columns
        // always show.
        return [
            {
                key: 'state',
                name: templates.status_busy_label,
                content: templates.state_template,
                size: '4.5rem',
                sortable: false,
                priority: 5,
            },
            {
                key: 'vehicle_type',
                name: templates.type_label,
                content: templates.type_template,
                size: '5.5rem',
                show: this.show_request_types,
                priority: 7,
            },
            {
                key: 'date',
                name: templates.time_label,
                content: templates.date_template,
                size: '10rem',
                sticky: 'start',
            },
            {
                key: 'bay_number',
                name: templates.bay_number_label,
                content: templates.bay_template,
                size: 'minmax(8.5rem, 1fr)',
                show: !this.hide_bay_number_column(),
                priority: 2,
            },
            {
                key: 'location',
                name: templates.location_label,
                content: templates.location_template,
                size: 'minmax(10rem, 1.2fr)',
                show: this.use_region(),
                priority: 6,
            },
            {
                key: 'user_name',
                name: templates.reserved_for_label,
                content: templates.person_template,
                size: 'minmax(10rem, 1.6fr)',
                priority: 1,
            },
            {
                key: 'booked_by_name',
                name: templates.reserved_by_label,
                content: templates.host_template,
                size: 'minmax(10rem, 1.2fr)',
                priority: 8,
            },
            {
                key: 'plate_number',
                name: templates.plate_number_label,
                content: templates.plate_template,
                size: '8rem',
                priority: 3,
            },
            {
                key: 'notes',
                name: templates.notes_label,
                content: templates.notes_template,
                size: '4.5rem',
                sortable: false,
                show: this.show_notes_column(),
                priority: 12,
            },
            ...this.custom_extension_columns.map((column) => ({
                key: this.customExtensionColumnKey(column.field),
                name: column.display_name || column.name || column.field,
                size: column.size || 'minmax(8rem, 1fr)',
                priority: 9,
            })),
            {
                key: 'status',
                name: templates.status_label,
                content: templates.status_template,
                // Room for a blockout chip such as "Blocked Dec 28 - Jan 04"
                size: has_blockout ? '12.5rem' : '8.5rem',
                priority: 4,
            },
            {
                key: 'created_at',
                name: 'Requested at',
                content: templates.requested_at_template,
                size: '9.5rem',
                priority: 10,
            },
            {
                key: 'user_groups',
                name: templates.user_groups_label,
                size: 'minmax(9rem, 1fr)',
                sort_fn: this.sortUserGroups,
                show: this.show_user_groups.length > 0,
                priority: 13,
            },
            {
                key: 'parking_group',
                name: templates.allocation_group_label,
                content: templates.allocation_group_template,
                size: 'minmax(9rem, 1fr)',
                show: this.show_user_groups.length > 0,
                priority: 14,
            },
            {
                key: 'space_restriction',
                name: 'Space Restriction',
                size: 'minmax(9rem, 1fr)',
                priority: 15,
            },
            {
                key: 'payment',
                name: templates.payment_label,
                content: templates.payment_template,
                size: '6rem',
                sortable: false,
                show: this.payments_enabled(),
                priority: 11,
            },
            {
                key: 'actions',
                name: ' ',
                content: templates.action_template,
                // 2rem for each icon button, 0.375rem gaps and 0.5rem padding at each edge
                size: 1 + max_count * 2 + (max_count - 1) * 0.375 + 'rem',
                sortable: false,
                show: this.show_action_column(),
                sticky: 'end',
            },
        ];
    }

    public vehicleType(booking: Booking) {
        return booking?.extension_data?.vehicle_type || 'car';
    }

    public vehicleTypeLabel(booking: Booking) {
        return `BOOKINGS.PARKING_VEHICLE_${this.vehicleType(booking).toUpperCase()}`;
    }

    public vehicleTypeIcon(booking: Booking) {
        const icons = {
            bike: 'pedal_bike',
            motorcycle: 'motorcycle',
            car: 'directions_car',
            truck: 'local_shipping',
            van: 'airport_shuttle',
        };
        return icons[this.vehicleType(booking)] || 'category';
    }

    public ngOnInit() {
        this._state.refreshLoaded();
    }

    private customExtensionColumnKey(field: string) {
        return `extension_data.${field}`;
    }

    private customExtensionColumnValues(booking: Booking) {
        const values: Record<string, unknown> = {};
        for (const column of this.custom_extension_columns) {
            values[this.customExtensionColumnKey(column.field)] =
                this.formatExtensionValue(
                    this.extensionFieldValue(booking, column.field),
                );
        }
        return values;
    }

    private extensionFieldValue(booking: Booking, field: string) {
        return field
            .split('.')
            .filter(Boolean)
            .reduce((value, key) => value?.[key], booking?.extension_data);
    }

    private formatExtensionValue(value: unknown) {
        return Array.isArray(value)
            ? value.join(', ')
            : value && typeof value === 'object'
              ? JSON.stringify(value)
              : value;
    }
}
