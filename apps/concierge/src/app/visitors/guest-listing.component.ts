import {
    Component,
    computed,
    effect,
    inject,
    signal,
    untracked,
} from '@angular/core';

import {
    AsyncHandler,
    Booking,
    getTimezoneOffsetString,
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
    SettingsService,
    User,
} from '@placeos/common';
import { generateQRCode } from '@placeos/common/qr-code';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    CustomTooltipComponent,
    FormFieldComponent,
    IconComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { UserDetails, UserLabelComponent } from '@placeos/users';
import { showMetadata } from '../metadata';
import { ParkingStateService } from '../parking/parking-state.service';
import { appMetadataKey } from '../ui/app-settings/app-settings.utilities';
import { PulseOnChangeDirective } from '../ui/pulse-on-change.directive';
import { showVisitorFlag } from './visitor-flags';
import { VisitorsStateService } from './visitors-state.service';

@Component({
    selector: 'guest-listings',
    template: `
        <!-- The table is the scroll container for both axes (virtual scroll).
             Margin, not padding: pinned columns stop at the padding edge. -->
        <simple-table
            [error]="load_error()"
            [loading]="loading()"
            (retry)="retryLoad()"
            class="z-0 mx-8 block min-w-0 text-sm print:hidden"
            density="comfortable"
            [data]="guests()"
            [virtual_scroll]="true"
            [columns]="[
                {
                    key: 'date',
                    name: 'COMMON.TIME' | translate,
                    content: date_template,
                    show: !hide_field('date'),
                    size: date_size(),
                    sticky: 'start',
                },
                {
                    key: 'state',
                    name: 'COMMON.CHECK_IN' | translate,
                    content: state_template,
                    value: checkinOrder,
                    size: '8.5rem',
                    show: !hide_field('state'),
                    priority: 2,
                },
                {
                    key: 'asset_name',
                    name: 'RESOURCE.VISITOR' | translate,
                    content: person_template,
                    size: 'minmax(12rem, 1.6fr)',
                    priority: 1,
                },
                {
                    key: 'user_name',
                    name: 'FORM.HOST' | translate,
                    content: host_template,
                    show: !hide_field('user_name'),
                    size: 'minmax(11rem, 1.4fr)',
                    priority: 3,
                },
                {
                    key: 'checked_in_at',
                    name: 'COMMON.CHECKED_IN' | translate,
                    content: time_template,
                    show: !hide_field('checked_in_at'),
                    size: time_size(),
                    priority: 4,
                },
                {
                    key: 'checked_out_at',
                    name: 'COMMON.CHECKED_OUT' | translate,
                    content: time_template,
                    show: !hide_field('checked_out_at'),
                    size: time_size(),
                    priority: 5,
                },
                {
                    key: 'induction',
                    name: 'BOOKINGS.INDUCTED' | translate,
                    content: induction_template,
                    show: !!inductions_enabled(),
                    size: '7rem',
                    priority: 7,
                },
                {
                    key: 'pass_number',
                    name: 'BOOKINGS.PASS_NUMBER' | translate,
                    value: passNumber,
                    show: pass_number_enabled,
                    size: 'minmax(6.5rem, 0.8fr)',
                    priority: 9,
                },
                {
                    key: 'international',
                    name: 'International',
                    content: international_template,
                    value: isInternational,
                    show: allow_international,
                    size: '6.5rem',
                    priority: 11,
                },
                {
                    key: 'visitor_internal_or_external',
                    name: 'BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL' | translate,
                    content: visitor_internal_or_external_template,
                    value: visitorType,
                    show: allow_visitor_internal_or_external,
                    size: '7rem',
                    priority: 10,
                },
                {
                    key: 'parking_space',
                    name: 'RESOURCE.PARKING' | translate,
                    content: parking_template,
                    value: parkingBooking,
                    show: !!has_parking,
                    size: '5.5rem',
                    priority: 8,
                },
                {
                    key: 'status',
                    name: 'COMMON.APPROVAL' | translate,
                    content: status_template,
                    show: !hide_field('status'),
                    size: '7.5rem',
                    priority: 6,
                },
                {
                    key: 'notes',
                    name: 'FORM.NOTES' | translate,
                    content: notes_template,
                    show: !hide_field('notes'),
                    sortable: false,
                    size: '4rem',
                    priority: 12,
                },
                {
                    key: 'actions',
                    name: ' ',
                    content: action_template,
                    size: '3rem',
                    sortable: false,
                    sticky: 'end',
                },
            ]"
            [filter]="search"
            [sortable]="true"
        />
        <ng-template #state_template let-row="row">
            @let chip = checkinChip(row);
            <div class="px-2">
                <span
                    status-chip
                    [style.--chip]="chip.color"
                    [pulseOnChange]="row?.checked_in"
                    [appTooltip]="
                        chip.tooltip
                            ? (chip.tooltip
                              | translate
                                  : {
                                        time:
                                            (chip.time
                                            | date: time_format : tz()),
                                    })
                            : ''
                    "
                    appTooltipPosition="right"
                >
                    <span dot aria-hidden="true"></span>
                    {{ chip.label | translate }}
                </span>
            </div>
        </ng-template>
        <ng-template #person_template let-row="row">
            <!-- Name and email on one line. The email cuts off first. -->
            <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
                <button
                    type="button"
                    class="cursor-pointer truncate border-none bg-transparent p-0 text-left underline decoration-dotted underline-offset-2"
                    customTooltip
                    [content]="visitor_details_tooltip"
                    [xPosition]="'start'"
                    [yPosition]="'bottom'"
                >
                    {{ row.asset_name || row.asset_id }}
                </button>
                @if (
                    row.asset_name &&
                    row.asset_id &&
                    row.asset_name !== row.asset_id
                ) {
                    <span
                        class="min-w-0 flex-1 truncate text-xs opacity-60 select-all"
                        [title]="row.asset_id"
                    >
                        {{ row.asset_id }}
                    </span>
                }
            </div>
            <ng-template #visitor_details_tooltip>
                <div
                    class="bg-base-100 border-base-300 my-2 w-72 gap-2 rounded-lg border p-2 shadow-lg"
                >
                    <div class="text-base-content text-lg font-medium">
                        {{ row.asset_name || row.asset_id }}
                    </div>
                    <div
                        class="border-base-200 flex flex-col rounded-lg border px-2 py-1"
                    >
                        <div class="text-sm font-medium">
                            {{ 'FORM.PHONE' | translate }}
                        </div>
                        <div class="text-base-content/80 pb-2 text-xs">
                            {{
                                row.extension_data?.phone ||
                                    row.attendees?.[0]?.phone ||
                                    '-'
                            }}
                        </div>
                        <div class="text-sm font-medium">
                            {{ 'COMMON.ORGANISATION' | translate }}
                        </div>
                        <div class="text-base-content/80 pb-2 text-xs">
                            {{
                                row.extension_data?.company ||
                                    row.attendees?.[0]?.organisation ||
                                    '-'
                            }}
                        </div>
                        <div class="text-sm font-medium">
                            {{ 'BOOKINGS.VISITOR_REASON' | translate }}
                        </div>
                        <div class="text-base-content/80 text-xs">
                            {{ row.title || row.description || '-' }}
                        </div>
                    </div>
                </div>
            </ng-template>
        </ng-template>
        <ng-template #host_template let-row="row">
            <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
                <span class="truncate select-all">
                    {{ row.user_name || row.user_email }}
                </span>
                @if (
                    row.user_name &&
                    row.user_email &&
                    row.user_name !== row.user_email
                ) {
                    <span
                        class="min-w-0 flex-1 truncate text-xs opacity-60 select-all"
                        [title]="row.user_email"
                    >
                        {{ row.user_email }}
                    </span>
                }
            </div>
        </ng-template>
        <ng-template #id_template let-row="row">
            <div customTooltip [content]="id_confirmation">
                @if (row.extension_data?.id_data?.url) {
                    <button
                        ripple
                        class="bg-success rounded-3xl px-4 py-2 text-white"
                    >
                        {{
                            row.extension_data?.id_confirmed
                                ? 'Confirmed'
                                : row.extension_data?.id_confirmed === false
                                  ? 'Rejected'
                                  : 'Submitted'
                        }}
                    </button>
                }
            </div>
            <ng-template #id_confirmation>
                <div
                    class="bg-base-100 my-2 flex w-[20rem] flex-col space-y-2 rounded-sm p-2"
                >
                    <img
                        [alt]="'APP.CONCIERGE.VISITORS_ID_IMAGE' | translate"
                        [src]="row.extension_data?.id_data?.url"
                        class="max-h-80 max-w-[20rem] object-contain"
                    />
                    <button ripple (click)="setExt(row, 'id_confirmed', true)">
                        {{
                            'APP.CONCIERGE.VISITORS_ACTION_ID_APPROVE'
                                | translate
                        }}
                    </button>
                    <button
                        ripple
                        class="inverse mt-2"
                        (click)="setExt(row, 'id_confirmed', false)"
                    >
                        {{
                            'APP.CONCIERGE.VISITORS_ACTION_ID_REJECT'
                                | translate
                        }}
                    </button>
                </div>
            </ng-template>
        </ng-template>
        <ng-template #parking_template let-row="row">
            @if (row.extension_data.parking_booking_id) {
                <div class="px-2">
                    <span status-chip [style.--chip]="'var(--success)'">
                        <icon aria-hidden="true" class="filled"
                            >check_circle</icon
                        >
                        {{ 'COMMON.YES' | translate }}
                    </span>
                </div>
            }
        </ng-template>
        <ng-template #induction_template let-data="data">
            @let chip = inductionChip(data);
            <div class="px-2">
                <span status-chip [style.--chip]="chip.color">
                    <span dot aria-hidden="true"></span>
                    {{ chip.label | translate }}
                </span>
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
                    [disabled]="!canChangeStatus(row)"
                >
                    <span dot aria-hidden="true"></span>
                    {{ chip.label | translate }}
                    @if (canChangeStatus(row)) {
                        <icon chevron aria-hidden="true">expand_more</icon>
                    }
                </button>
            </div>
            <ng-template #menu
                ><div cdkMenu>
                    <button cdkMenuItem (click)="approveVisitor(row)">
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">event_available</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.VISITORS_ACTION_APPROVE'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                    <button cdkMenuItem (click)="declineVisitor(row)">
                        <div class="flex items-center space-x-2">
                            <icon class="text-error text-2xl">
                                event_busy
                            </icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.VISITORS_ACTION_DECLINE'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                </div></ng-template
            >
        </ng-template>
        <!-- Check-in or check-out time. Empty until it happens. -->
        <ng-template #time_template let-data="data">
            @if (data) {
                <div
                    class="flex min-w-0 items-baseline gap-1.5 px-3 py-1 whitespace-nowrap tabular-nums"
                >
                    <span>{{ data * 1000 | date: time_format : tz() }}</span>
                    @if (timezone()) {
                        <span class="truncate text-xs opacity-60">
                            {{ data * 1000 | date: 'zzzz' : tz() }}
                        </span>
                    }
                </div>
            } @else {
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            }
        </ng-template>
        <ng-template #international_template let-row="row">
            <div class="min-w-0 truncate px-3 py-1">
                @if (row.extension_data?.international) {
                    {{ 'COMMON.YES' | translate }}
                } @else {
                    <span class="opacity-60">{{
                        'COMMON.NO' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #visitor_internal_or_external_template let-row="row">
            <div class="min-w-0 truncate px-3 py-1">
                @if (
                    row.extension_data?.visitor_internal_or_external ===
                    'external'
                ) {
                    {{ 'COMMON.TYPE_EXTERNAL' | translate }}
                } @else {
                    <span class="opacity-60">{{
                        'COMMON.TYPE_INTERNAL' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #date_template let-row="row">
            <div
                class="flex min-w-0 items-baseline gap-1.5 px-3 py-1 whitespace-nowrap tabular-nums"
            >
                <span>
                    {{
                        row.date
                            | date
                                : (multi_day()
                                      ? 'MMM d, ' + time_format
                                      : time_format)
                                : tz()
                    }}
                </span>
                @if (timezone()) {
                    <span class="truncate text-xs opacity-60">
                        {{ row.date | date: 'zzzz' : tz() }}
                    </span>
                }
            </div>
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    [cdkMenuTriggerFor]="guest_menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon class="text-[1.5em]">more_vert</icon>
                </button>
                <ng-template #guest_menu
                    ><div cdkMenu>
                        @if (
                            has_parking &&
                            !row.extension_data.parking_booking_id
                        ) {
                            <button cdkMenuItem (click)="reserveParking(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">directions_car</icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.VISITORS_ACTION_PARKING'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                        }
                        @if (can_email_visitors) {
                            <button cdkMenuItem (click)="emailVisitor(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">attach_email</icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.VISITORS_ACTION_EMAIL'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                        }
                        <ng-template #menu
                            ><div cdkMenu>
                                @for (item of row.attachments; track item) {
                                    <a [href]="item.url" cdkMenuItem>
                                        {{ item.name }}
                                    </a>
                                }
                            </div></ng-template
                        >
                        <button
                            cdkMenuItem
                            (click)="
                                setExt(
                                    row,
                                    'remote',
                                    !row.extension_data.remote
                                )
                            "
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">
                                    {{
                                        row.extension_data.remote
                                            ? 'business'
                                            : 'laptop'
                                    }}
                                </icon>
                                <div>
                                    {{
                                        (row.extension_data.remote
                                            ? 'APP.CONCIERGE.VISITORS_ACTION_ONSITE'
                                            : 'APP.CONCIERGE.VISITORS_ACTION_REMOTE'
                                        ) | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        @if (allow_printing_label && row.checked_in) {
                            <button cdkMenuItem (click)="printVisitorPass(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">badge</icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.VISITORS_ACTION_PRINT_PASS'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                        }
                        <a cdkMenuItem [href]="'mailto:' + row?.asset_id">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">email</icon>
                                <div>
                                    {{
                                        (row?.user_email === row?.asset_id
                                            ? 'APP.CONCIERGE.VISITORS_ACTION_EMAIL_HOST'
                                            : 'APP.CONCIERGE.VISITORS_ACTION_EMAIL_GUEST'
                                        ) | translate
                                    }}
                                </div>
                            </div>
                        </a>
                        @if (pass_number_enabled) {
                            <button
                                cdkMenuItem
                                [cdkMenuTriggerFor]="pass_menu"
                                (click)="
                                    pass_number.set(
                                        row.extension_data.pass_number
                                    )
                                "
                            >
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">badge</icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.VISITORS_ACTION_SET_PASS'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                            <ng-template #pass_menu
                                ><div cdkMenu>
                                    <!-- Keep typed keys in the input, away from the menu typeahead -->
                                    <div
                                        class="w-full space-y-2 px-2"
                                        (click)="$event.stopPropagation()"
                                        (keydown)="
                                            $event.key !== 'Escape' &&
                                                $event.stopPropagation()
                                        "
                                    >
                                        <app-form-field class="no-subscript">
                                            <input
                                                [(ngModel)]="pass_number"
                                                [placeholder]="
                                                    'BOOKINGS.PASS_NUMBER'
                                                        | translate
                                                "
                                            />
                                        </app-form-field>
                                        <button
                                            btn
                                            ripple
                                            class="w-full"
                                            [disabled]="!pass_number()"
                                            (click)="
                                                setPass(row, pass_number())
                                            "
                                        >
                                            {{ 'COMMON.SAVE' | translate }}
                                        </button>
                                        @if (row.extension_data.pass_number) {
                                            <button
                                                btn
                                                ripple
                                                name="remove-pass"
                                                class="inverse error w-full"
                                                (click)="setPass(row)"
                                            >
                                                {{
                                                    'COMMON.REMOVE' | translate
                                                }}
                                            </button>
                                        }
                                    </div>
                                </div></ng-template
                            >
                        }
                        @if (!row.checked_out_at) {
                            <button
                                cdkMenuItem
                                (click)="
                                    row.checked_in
                                        ? checkout(row)
                                        : checkin(row)
                                "
                            >
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">
                                        {{
                                            row.checked_in
                                                ? 'event_busy'
                                                : 'event_available'
                                        }}
                                    </icon>
                                    <div>
                                        {{
                                            (row.checked_in
                                                ? 'APP.CONCIERGE.VISITORS_ACTION_CHECKOUT'
                                                : 'APP.CONCIERGE.VISITORS_ACTION_CHECKIN'
                                            ) | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                        }
                        @if (canShowAllVisitorActions(row)) {
                            <button
                                cdkMenuItem
                                (click)="checkinAllVisitors(row)"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">
                                        event_available
                                    </icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.VISITORS_ACTION_CHECKIN_ALL'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                            <button
                                cdkMenuItem
                                (click)="checkoutAllVisitors(row)"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon class="text-error text-2xl">
                                        event_busy
                                    </icon>
                                    <div>
                                        {{
                                            'APP.CONCIERGE.VISITORS_ACTION_CHECKOUT_ALL'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                        }
                    </div></ng-template
                >
            </div>
        </ng-template>
        <ng-template #notes_template let-row="row">
            <!-- A filled note shows that the visitor has notes. A click edits them. -->
            @let has_notes = !!row.extension_data?.notes?.length;
            <div class="flex w-full justify-center">
                <button
                    type="button"
                    icon
                    ripple
                    class="text-[0.8rem] hover:opacity-100"
                    [class.text-info]="has_notes"
                    [class.opacity-50]="!has_notes"
                    [appTooltip]="
                        (has_notes
                            ? 'APP.CONCIERGE.VISITORS_NOTES_AVAILABLE'
                            : 'APP.CONCIERGE.VISITORS_NOTES_EDIT'
                        ) | translate
                    "
                    appTooltipPosition="left"
                    (click)="editVisitorNotes(row)"
                    [attr.aria-label]="
                        'APP.CONCIERGE.VISITORS_NOTES_EDIT' | translate
                    "
                >
                    <icon class="text-[1.5em]" [class.filled]="has_notes">
                        {{ has_notes ? 'sticky_note_2' : 'edit_note' }}
                    </icon>
                </button>
            </div>
        </ng-template>
        @if (guests().length) {
            <button
                class="bg-secondary absolute right-4 bottom-4 z-20 h-12 w-12 text-white shadow-sm hover:shadow-lg print:hidden"
                [appTooltip]="'APP.CONCIERGE.VISITORS_DOWNLOAD' | translate"
                appTooltipPosition="left"
                icon
                ripple
                (click)="downloadVisitorList()"
                [attr.aria-label]="
                    'APP.CONCIERGE.VISITORS_DOWNLOAD' | translate
                "
            >
                <icon>download</icon>
            </button>
        }
        @if (printing()) {
            <div class="print-only fixed top-0 left-0">
                <user-label
                    [user]="$any(user_pass())"
                    [width]="label_size().width"
                    [height]="label_size().height"
                    [style.font-size]="label_size().scale + 'mm'"
                />
            </div>
        }
    `,
    styles: [
        `
            :host {
                display: block;
                height: 100%;
                min-height: 0;
            }
        `,
    ],
    imports: [
        PulseOnChangeDirective,
        CommonModule,
        TooltipDirective,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        FormFieldComponent,
        TranslatePipe,
        IconComponent,
        SimpleTableComponent,
        CustomTooltipComponent,
        FormsModule,
        UserLabelComponent,
    ],
})
export class GuestListingComponent extends AsyncHandler {
    private _state = inject(VisitorsStateService);
    private _parking = inject(ParkingStateService);
    private _settings = inject(SettingsService);
    private _org = inject(OrganisationService);

    public readonly printing = signal('');
    public readonly guests = this._state.filtered_bookings;
    public readonly load_error = this._state.load_error;
    public readonly loading = this._state.loading;
    public readonly retryLoad = () => this._state.poll();
    public readonly search = this._state.search;
    public readonly filters = this._state.filters;
    public readonly inductions_enabled = signal(false);
    public readonly qr_code = signal('');
    public readonly pass_number = signal('');
    public readonly user_pass = signal<UserDetails>({} as UserDetails);
    public readonly label_size = signal({ width: 25, height: 15, scale: 4 });
    public readonly active_building = this._org.active_building;
    public readonly timezone = computed(() => {
        this.active_building();
        const use_tz = this._settings.get('app.bookings.use_building_timezone');
        const bld_tz = this._org.building.timezone;
        return use_tz &&
            bld_tz !== Intl.DateTimeFormat().resolvedOptions().timeZone
            ? bld_tz
            : '';
    });
    public readonly tz = computed(() => {
        const tz = this.timezone();
        return tz ? getTimezoneOffsetString(tz) : '';
    });

    /** Check-in sorts in the order of a visit: due, in, then out */
    public readonly checkinOrder = (row: Booking) =>
        row.checked_in ? 1 : row.checked_out_at ? 2 : 0;
    public readonly passNumber = (row: Booking): string | null =>
        row.extension_data?.pass_number || null;
    public readonly isInternational = (row: Booking) =>
        !!row.extension_data?.international;
    public readonly visitorType = (row: Booking) =>
        row.extension_data?.visitor_internal_or_external === 'external'
            ? 'external'
            : 'internal';
    public readonly parkingBooking = (row: Booking): string | null =>
        row.extension_data?.parking_booking_id || null;

    public hide_field(id: string) {
        return (this._settings.get('app.visitors.hide_fields') || []).includes(
            id,
        );
    }

    /** Whether the listing covers more than one day, so times show a date */
    public readonly multi_day = computed(
        () => (this.filters()?.period ?? 1) > 1,
    );
    /** Width of a time cell, with room for the building time zone */
    public readonly time_size = computed(
        () => `${7.5 + (this.timezone() ? 4.5 : 0)}rem`,
    );
    /** Width of the Time column. A length, as the column is pinned. */
    public readonly date_size = computed(
        () =>
            `${(this.multi_day() ? 9 : 5.5) + (this.timezone() ? 4.5 : 0)}rem`,
    );

    public get allow_printing_label() {
        return (
            this._settings.get('app.visitors.allow_printing_label') !== false
        );
    }

    public get pass_number_enabled() {
        return this._settings.get('app.visitors.allow_pass_number') !== false;
    }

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

    public readonly downloadVisitorList = () =>
        this._state.downloadVisitorsList();

    public readonly approveVisitor = (u) => this._state.approveVisitor(u);
    public readonly declineVisitor = (u) => this._state.declineVisitor(u);
    public readonly checkinAllVisitors = (u) =>
        this._state.setCheckinStateForEvent(u.linked_event?.id, true);
    public readonly checkoutAllVisitors = (u) =>
        this._state.setCheckinStateForEvent(u.linked_event?.id, false);
    public readonly setExt = (u, f, v) => this._state.setExt(u, f, v);
    public readonly editVisitorNotes = (u) => this._state.editVisitorNotes(u);

    public readonly checkin = async (item: Booking) => {
        await this._state.setCheckinState(item, true).catch((e) => {
            if (e !== 'User declined') notifyError(e);
        });
        this._state.poll();
    };

    public readonly checkout = async (item: Booking) => {
        await this._state.setCheckinState(item, false).catch((_) => null);
        this._state.poll();
    };

    public readonly emailVisitor = (item) => this._state.emailVisitor(item);

    public bookingStatusLabel(booking: Booking) {
        switch (booking.status) {
            case 'ended':
                return 'APP.CONCIERGE.BOOKING_STATUS_ENDED';
            case 'approved':
                return 'APP.CONCIERGE.BOOKING_STATUS_APPROVED';
            case 'declined':
                return 'APP.CONCIERGE.BOOKING_STATUS_DECLINED';
            case 'cancelled':
                return 'COMMON.TYPE_CANCELLED';
            default:
                return 'APP.CONCIERGE.BOOKING_STATUS_PENDING';
        }
    }

    /** Whether the approval of a visitor can change from its status chip */
    public canChangeStatus(booking: Booking) {
        return !(
            booking?.status === 'ended' ||
            booking?.status === 'cancelled' ||
            (booking?.checked_in && !booking.checked_out_at)
        );
    }

    /** Label and colour of the approval status chip of a visitor */
    public statusChip(booking: Booking): { label: string; color: string } {
        const label = this.bookingStatusLabel(booking);
        switch (booking?.status) {
            case 'approved':
                return { label, color: 'var(--success)' };
            case 'declined':
            case 'cancelled':
                return { label, color: 'var(--error)' };
            case 'ended':
                return { label, color: 'var(--base-content)' };
            default:
                return { label, color: 'var(--warn)' };
        }
    }

    /**
     * Label, colour and tooltip of the check-in chip of a visitor. `time` is
     * the check-in or check-out time in milliseconds, for the tooltip.
     */
    public checkinChip(booking: Booking): {
        label: string;
        color: string;
        tooltip: string;
        time: number | null;
    } {
        if (booking?.checked_in) {
            return {
                label: 'COMMON.CHECKED_IN',
                color: 'var(--success)',
                tooltip: 'APP.CONCIERGE.VISITOR_STATUS_CHECKED_IN',
                time: booking.checked_in_at * 1000,
            };
        }
        if (booking?.checked_out_at) {
            return {
                label: 'COMMON.CHECKED_OUT',
                color: 'var(--base-content)',
                tooltip: 'APP.CONCIERGE.VISITOR_STATUS_CHECKED_OUT',
                time: booking.checked_out_at * 1000,
            };
        }
        return {
            label: 'APP.CONCIERGE.VISITOR_STATUS_NOT_CHECKED_IN',
            color: 'var(--warn)',
            tooltip: '',
            time: null,
        };
    }

    /** Label and colour of the induction chip of a visitor */
    public inductionChip(induction: Booking['induction']): {
        label: string;
        color: string;
    } {
        if (induction === 'accepted') {
            return { label: 'COMMON.APPROVED', color: 'var(--success)' };
        }
        if (induction === 'declined') {
            return { label: 'COMMON.DECLINED', color: 'var(--error)' };
        }
        return { label: 'COMMON.PENDING', color: 'var(--warn)' };
    }

    public get has_parking() {
        return (
            this._settings.get('app.features')?.includes('parking') &&
            this._settings.get('app.visitors.has_parking')
        );
    }

    public get can_email_visitors() {
        return !!this._org.module('visitor_access', 'VisitorAccess');
    }

    public get time_format() {
        return this._settings.time_format;
    }

    public get all_visitor_action_window() {
        const value = Number(
            this._settings.get('app.visitors.all_visitors_action_window') ?? 15,
        );
        return Number.isFinite(value) && value >= 0 ? value : 15;
    }

    public canShowAllVisitorActions(item: Booking) {
        if (!item?.linked_event) return false;
        const offset = this.all_visitor_action_window * 60 * 1000;
        const start = item.date - offset;
        const end = item.date_end + offset;
        const now = Date.now();
        return now >= start && now <= end;
    }

    public printVisitorPass(item: Booking) {
        this.qr_code.set(generateQRCode(item.asset_id));
        this.printing.set(item.id);
        this.user_pass.set({
            name: item?.asset_name || item?.description,
            email: item?.asset_id,
            title: item?.title,
            host: item?.user_name || item.user_email,
            zones: item?.zones,
            date: item?.date || Date.now(),
            extra_details: item?.extension_data?.extra_details,
            pass_number: item?.extension_data?.pass_number,
            qr_code: this.qr_code(),
        } as UserDetails);
        window.addEventListener('afterprint', () => this.printing.set(''), {
            once: true,
        });
        this.timeout('print', () => window.print());
    }

    constructor() {
        super();
        // Load the kiosk config when the building id changes
        effect((on_cleanup) => {
            const building_id = this._building_id();
            if (!building_id) return;
            const controller = new AbortController();
            on_cleanup(() => controller.abort());
            untracked(() =>
                this._loadVisitorKioskConfig(
                    building_id,
                    controller.signal,
                ).catch((e) => {
                    // A cancelled load is not an error
                    if (!controller.signal.aborted) throw e;
                }),
            );
        });
    }

    /** Id of the active building. Changes only when the id changes. */
    private readonly _building_id = computed(
        () => this._org.active_building()?.id,
    );

    private async _loadVisitorKioskConfig(
        building_id: string,
        signal: AbortSignal,
    ) {
        const visitor_kiosk_app = appMetadataKey(
            this._settings,
            'visitor-kiosk',
        );
        const metadata: any = await showMetadata(
            building_id,
            visitor_kiosk_app,
            { signal },
        );
        const org_metadata: any = await showMetadata(
            this._org.organisation.id,
            visitor_kiosk_app,
            { signal },
        );
        if (signal.aborted) return;
        const data = {
            ...(org_metadata.details || {}),
            ...(metadata.details || {}),
        };
        const label_size = data.visitor_label_size || {};
        this.label_size.set({
            width: label_size.width || 25,
            height: label_size.height || 15,
            scale: label_size.scale || 4,
        });
        this.inductions_enabled.set(
            data?.induction_enabled && data?.induction_details,
        );
    }

    public async reserveParking(item: Booking) {
        const id = await this._parking.editReservation(undefined, {
            parent_id: item.id,
            user: new User({ email: item.asset_id, name: item.asset_name }),
            link_id: item.id,
            date: item.date,
            external_user: true,
        });
        if (!id) return;
        // The template reads the link from extension data.
        await this._state.setExt(item, 'parking_booking_id', id);
    }

    public async setPass(row: Booking, pass = '') {
        if (!(await this._state.setExt(row, 'pass_number', pass || null))) {
            return;
        }
        this.pass_number.set('');
        notifySuccess(i18n('APP.CONCIERGE.VISITORS_SAVED_PASS'));
    }
}
