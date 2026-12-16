import {
    Component,
    computed,
    effect,
    inject,
    Injector,
    OnInit,
    signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import {
    AsyncHandler,
    firstValueWhere,
    OrganisationService,
    SettingsService,
} from '@placeos/common';

import { Dialog } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    BuildingPipe,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { DateOptionsComponent } from '@placeos/form-fields';
import { BookingRulesModalComponent } from '../ui/booking-rules-modal.component';
import { queryParamsWriter } from '../ui/page-transitions';
import { PulseOnChangeDirective } from '../ui/pulse-on-change.directive';
import { SearchbarComponent } from '../ui/searchbar.component';
import {
    loadPersistedZones,
    persistZones,
    sameZones,
    zoneScopeId,
} from '../ui/zone-persistence';
import {
    ParkingRequestFilter,
    ParkingStateService,
} from './parking-state.service';

@Component({
    selector: 'parking-topbar',
    template: `
        <div class="flex w-full items-center gap-2 px-8 py-4">
            <h2 class="text-2xl font-medium">
                {{
                    (section() !== 'events'
                        ? 'APP.CONCIERGE.PARKING_HEADER'
                        : 'APP.CONCIERGE.PARKING_BOOK_HEADER'
                    ) | translate
                }}
            </h2>
            <div class="w-px flex-1"></div>
            <searchbar
                [model]="options().search"
                (modelChange)="setSearch($event)"
            ></searchbar>
            @if (section() === 'events' && view() !== 'map') {
                <app-form-field class="no-subscript w-32">
                    <app-select
                        [placeholder]="'FORM.PERIOD' | translate"
                        [ngModel]="period()"
                        (ngModelChange)="setPeriod($event)"
                    >
                        <app-option value="day">
                            {{ 'COMMON.DAY' | translate }}
                        </app-option>
                        <app-option value="week">
                            {{ 'COMMON.WEEK' | translate }}
                        </app-option>
                    </app-select>
                </app-form-field>
            }
            @if (view() === 'spaces') {
                <button
                    btn
                    ripple
                    class="w-40 space-x-2"
                    data-shortcut="new"
                    (click)="newParkingSpace()"
                >
                    <div class="pl-2">
                        {{ 'APP.CONCIERGE.PARKING_SPACE_ADD' | translate }}
                    </div>
                    <icon>add</icon>
                </button>
            }
            @if (view() === 'users') {
                <button
                    btn
                    ripple
                    class="w-40 space-x-2"
                    data-shortcut="new"
                    (click)="newParkingUser()"
                >
                    <div class="pl-2">
                        {{ 'APP.CONCIERGE.PARKING_USER_ADD' | translate }}
                    </div>
                    <icon>add</icon>
                </button>
            }
            @if (view() === 'fleet') {
                <button
                    btn
                    ripple
                    class="w-52 space-x-2"
                    data-shortcut="new"
                    (click)="newFleetVehicle()"
                >
                    <div class="pl-2">
                        {{ 'APP.CONCIERGE.PARKING_FLEET_ADD' | translate }}
                    </div>
                    <icon>add</icon>
                </button>
            }
            @if (section() === 'events' && !disable_reservations) {
                @if (can_view_requests) {
                    <button
                        btn
                        ripple
                        class="inverse w-40 space-x-2"
                        data-testid="parking-block-bay"
                        (click)="blockBay()"
                    >
                        <div class="pl-2">
                            {{
                                'APP.CONCIERGE.PARKING_BLOCKOUT_ADD' | translate
                            }}
                        </div>
                        <icon>do_not_disturb_on</icon>
                    </button>
                    <button
                        btn
                        ripple
                        class="w-44 space-x-2"
                        data-shortcut="new"
                        (click)="newRequest()"
                    >
                        <div class="pl-2">
                            {{
                                'APP.CONCIERGE.PARKING_REQUEST_ADD' | translate
                            }}
                        </div>
                        <icon>playlist_add</icon>
                    </button>
                } @else {
                    <button
                        btn
                        ripple
                        class="w-48 space-x-2"
                        data-shortcut="new"
                        (click)="newReservation()"
                    >
                        <div class="pl-2">
                            {{ 'APP.CONCIERGE.PARKING_ADD' | translate }}
                        </div>
                        <icon>add</icon>
                    </button>
                }
            }
        </div>
        <div class="bg-base-100 mb-2 flex h-14 items-center px-8">
            @if (section() === 'events') {
                <div class="mr-2 flex items-center">
                    <a
                        btn
                        ripple
                        name="deals-list"
                        class="rounded-l rounded-r-none px-2"
                        [class.inverse]="view() === 'map'"
                        [routerLink]="['events', 'list']"
                        [appTooltip]="'COMMON.LIST' | translate"
                        [attr.aria-label]="'COMMON.LIST' | translate"
                    >
                        <icon class="text-2xl">list</icon>
                    </a>
                    <a
                        btn
                        ripple
                        name="deals-grid"
                        class="rounded-l-none rounded-r px-2"
                        [class.inverse]="view() !== 'map'"
                        [routerLink]="['events', 'map']"
                        [appTooltip]="'COMMON.MAP' | translate"
                        [attr.aria-label]="'COMMON.MAP' | translate"
                    >
                        <icon class="text-2xl">map</icon>
                    </a>
                </div>
            }
            @if (!hide_level_selector_on_booking_list()) {
                <app-form-field class="no-subscript w-56">
                    @if (view() === 'map') {
                        <app-select
                            [ngModel]="selected_zone()"
                            (ngModelChange)="updateSingleZone($event)"
                            [placeholder]="'COMMON.LEVEL_SELECT' | translate"
                        >
                            @for (level of levels(); track level) {
                                <app-option [value]="level.id">
                                    <div class="flex flex-col-reverse">
                                        @if (use_region) {
                                            <div class="text-xs opacity-70">
                                                {{
                                                    (level.parent_id | building)
                                                        ?.display_name
                                                }}
                                                <span class="opacity-0">
                                                    -
                                                </span>
                                            </div>
                                        }
                                        <div>
                                            {{
                                                level.display_name || level.name
                                            }}
                                        </div>
                                    </div>
                                </app-option>
                            }
                        </app-select>
                    } @else {
                        <app-select
                            [(ngModel)]="zones"
                            (ngModelChange)="updateZones($event)"
                            [disabled]="
                                disable_level_selector_on_booking_list()
                            "
                            [placeholder]="'COMMON.LEVEL_ALL' | translate"
                            multiple
                        >
                            @for (level of levels(); track level) {
                                <app-option [value]="level.id">
                                    <div class="flex flex-col-reverse">
                                        @if (use_region) {
                                            <div class="text-xs opacity-70">
                                                {{
                                                    (level.parent_id | building)
                                                        ?.display_name
                                                }}
                                                <span class="opacity-0">
                                                    -
                                                </span>
                                            </div>
                                        }
                                        <div>
                                            {{
                                                level.display_name || level.name
                                            }}
                                        </div>
                                    </div>
                                </app-option>
                            }
                        </app-select>
                    }
                </app-form-field>
            }
            <div class="w-px min-w-2 flex-1"></div>
            @if (section() === 'manage') {
                <div class="flex gap-2">
                    @if (view() === 'spaces') {
                        <!--
                            The button is the control. The file input on top takes mouse clicks
                            and dropped files, and the button opens it for keyboard users
                        -->
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="
                                'APP.CONCIERGE.PARKING_CSV_UPLOAD' | translate
                            "
                            [disabled]="!options().zones?.length"
                            [attr.aria-label]="
                                'APP.CONCIERGE.PARKING_CSV_UPLOAD' | translate
                            "
                            (click)="
                                $event.target !== file_input &&
                                    file_input.click()
                            "
                        >
                            <icon>upload</icon>
                            <input
                                #file_input
                                tabindex="-1"
                                aria-hidden="true"
                                type="file"
                                accept=".csv"
                                class="absolute inset-0 opacity-0"
                                [disabled]="!options().zones?.length"
                                (change)="uploadSpacesCSV($any($event))"
                            />
                        </button>
                        <button
                            icon
                            default
                            ripple
                            (click)="downloadSpacesCSV()"
                            [appTooltip]="
                                'APP.CONCIERGE.PARKING_CSV_DOWNLOAD' | translate
                            "
                            [attr.aria-label]="
                                'APP.CONCIERGE.PARKING_CSV_DOWNLOAD' | translate
                            "
                        >
                            <icon>download</icon>
                        </button>
                    }
                    <button
                        icon
                        default
                        ripple
                        (click)="manageRestrictions()"
                        [appTooltip]="
                            'APP.CONCIERGE.PARKING_BOOKING_RULES' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.PARKING_BOOKING_RULES' | translate
                        "
                    >
                        <icon>lock_open</icon>
                    </button>
                </div>
            }
            @if (section() === 'events' && !hide_availability_counter) {
                <div
                    class="border-base-300 mr-2 flex items-center space-x-2 rounded-md border py-1 pr-1 pl-3 text-sm"
                    appTooltip="Parking Spaces Occupied"
                >
                    @let occupied = occupied_bookings().length || 0;
                    @let total = spaces().length || 0;
                    {{ occupied }} of
                    {{ total }}
                    <icon class="ml-1! text-lg">car_lock</icon>
                    <!-- Ratio from 0 to 1. Zero spaces counts as empty. -->
                    @let percent = total ? occupied / total : 0;
                    <span
                        class="rounded-sm px-2 py-1 font-mono text-xs"
                        [pulseOnChange]="percent"
                        [class.bg-error]="percent >= 1"
                        [class.text-error-content]="percent >= 1"
                        [class.bg-warning]="percent >= 0.5 && percent < 1"
                        [class.text-warning-content]="
                            percent >= 0.5 && percent < 1
                        "
                        [class.bg-success]="percent < 0.5"
                        [class.text-success-content]="percent < 0.5"
                        >{{ percent * 100 | number: '2.0-0' }}%</span
                    >
                </div>
            }
            @if (view() === 'list' || view() === 'map') {
                @let weekly = view() === 'list' && period() === 'week';
                <date-options
                    class="whitespace-nowrap"
                    [display_mode]="weekly ? 'week' : 'day'"
                    [date]="options().date"
                    [week_start]="week_start"
                    [step]="weekly ? 7 : 1"
                    (dateChange)="setDate($event)"
                ></date-options>
            }
        </div>
        @if (section() === 'events' && view() === 'list' && can_view_requests) {
            <div
                class="border-base-300 mx-8 mb-2 inline-flex w-full max-w-[calc(100%-4rem)] items-center gap-1 rounded-xl border p-1"
            >
                @for (filter of filter_options; track filter.value) {
                    <button
                        btn
                        ripple
                        class="h-8 min-w-24 flex-1 rounded-lg px-3"
                        [class.inverse]="
                            options().request_filter !== filter.value
                        "
                        (click)="setRequestFilter(filter.value)"
                    >
                        {{ filter.label | translate }}
                    </button>
                }
            </div>
        }
    `,
    styles: [
        `
            button {
                min-width: 0;
                padding: 0 0.85rem;
            }
        `,
    ],
    imports: [
        PulseOnChangeDirective,
        CommonModule,
        FormsModule,
        DateOptionsComponent,
        TooltipDirective,
        IconComponent,
        BuildingPipe,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        SearchbarComponent,
        TranslatePipe,
        RouterModule,
    ],
})
export class ParkingTopbarComponent extends AsyncHandler implements OnInit {
    private _state = inject(ParkingStateService);
    private _org = inject(OrganisationService);
    private readonly _injector = inject(Injector);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    /** Writes filters to the URL after the page transition */
    private readonly _setQueryParams = queryParamsWriter();
    private _settings = inject(SettingsService);
    private _dialog = inject(Dialog);

    private readonly _ready = signal(false);
    private readonly _query_params = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });
    private readonly _route_change = signal<unknown>(null);
    private _previous_route_key = '';

    public readonly section = signal<'events' | 'manage'>('events');
    public readonly view = signal<
        'bookings' | 'fleet' | 'list' | 'map' | 'requests' | 'spaces' | 'users'
    >('list');
    /** List of selected levels */
    public readonly zones = signal<string[]>([]);
    /** Selected level for views that only support one level */
    public readonly selected_zone = computed(() => this.zones()[0] || '');
    /** List of levels for the active building */
    public readonly all_levels = this._state.levels;
    /** List of levels with parking spaces */
    public readonly bookable_levels = this._state.bookable_levels;
    /** List of levels to show for the current section */
    public readonly levels = computed(() =>
        // The map always renders a single level and can display any parking
        // level, so its selector lists every level. The booking list only
        // offers levels that actually have bookable spaces.
        this.section() === 'manage' || this.view() === 'map'
            ? this.all_levels()
            : this.bookable_levels(),
    );
    /** Options set for week view */
    public readonly options = this._state.options;
    public readonly spaces = this._state.spaces;
    public readonly occupied_bookings = computed(() =>
        this._state.activeBookings(this._state.bookings()),
    );
    public readonly period = this._state.period;
    public get week_start() {
        return this._state.week_start;
    }
    public get filter_options(): ReadonlyArray<{
        label: string;
        value: ParkingRequestFilter;
    }> {
        const filter_options: Array<{
            label: string;
            value: ParkingRequestFilter;
        }> = [
            { label: 'COMMON.ALL', value: 'all' },
            {
                label: 'APP.CONCIERGE.PARKING_BOOKING_TYPE_REQUEST',
                value: 'requests',
            },
            {
                label: 'APP.CONCIERGE.PARKING_BOOKING_TYPE_PENDING_MANUAL',
                value: 'manual',
            },
            {
                label: 'APP.CONCIERGE.PARKING_BOOKING_TYPE_BOOKED',
                value: 'bookings',
            },
        ];
        if (this.show_waitlist) {
            filter_options.splice(3, 0, {
                label: 'APP.CONCIERGE.PARKING_BOOKING_TYPE_WAITLISTED',
                value: 'waitlist',
            });
        }
        return filter_options;
    }
    /** Set filtered date while retaining the selected availability hour. */
    public readonly setDate = (value: number | string) => {
        const date = new Date(value).valueOf();
        const hour =
            this.options().all_day === false
                ? new Date(this.options().date).getHours()
                : null;
        const selected_date = new Date(date);
        if (hour !== null) selected_date.setHours(hour, 0, 0, 0);
        this._state.setOptions({
            date: selected_date.valueOf(),
        });
    };
    /** Set selected period */
    public readonly setPeriod = (p: 'day' | 'week') => {
        this._setQueryParams({ period: p });
        this._state.setPeriod(p);
    };
    /** Set filter string */
    public readonly setSearch = (str) =>
        this._state.setOptions({ search: str });
    /** Set list filter for event list */
    public readonly setRequestFilter = (f: ParkingRequestFilter) =>
        this._state.setOptions({ request_filter: f });
    /** List of levels for the active building */
    public readonly updateZones = (z) => {
        let zones = (z || []).filter((_) => !!_);
        if (!this._router.url.includes('parking')) return;
        const selector_inactive =
            this.hide_level_selector_on_booking_list() ||
            this.disable_level_selector_on_booking_list();
        if (selector_inactive) {
            zones = [];
        } else if (this.section() === 'events' && this.view() === 'map') {
            zones = zones.slice(0, 1);
        }
        const zone_param = zones.length ? zones.join(',') : null;
        const query_zone_param = this._query_params().get('zone_ids') || null;
        const query_matches = zone_param === query_zone_param;
        const selected_zones_match = sameZones(zones, this.zones());
        const option_zones_match = sameZones(zones, this.options().zones || []);
        if (query_matches && selected_zones_match && option_zones_match) {
            return;
        }
        if (!query_matches) {
            this._setQueryParams({ zone_ids: zone_param });
        }
        if (!selected_zones_match) this.zones.set(zones);
        if (!option_zones_match) this._state.setOptions({ zones });
        // Forced clears while the selector is hidden/disabled must not wipe
        // the user's persisted selection.
        if (!selector_inactive) {
            persistZones(
                this.section() === 'manage' ? 'parking-manage' : 'parking',
                zoneScopeId(this._org, this.use_region),
                zones,
            );
        }
    };

    public readonly updateSingleZone = (zone: string) => {
        this.updateZones(zone ? [zone] : []);
    };

    /** Whether the parking pages use the active region, see `ParkingStateService.use_region` */
    public get use_region() {
        return this._state.use_region();
    }

    public get disable_reservations() {
        return !!this._settings.get('app.parking.disable_bookings');
    }

    public get show_waitlist() {
        return this._settings.get('app.parking.show_waitlist') !== false;
    }

    private readonly _hide_level_selector_setting = this._settings.signal(
        'parking.hide_level_selector_on_booking_list',
        false,
    );
    /** Reactive so zone clearing effects re-run when the setting loads late */
    public readonly hide_level_selector_on_booking_list = computed(
        () =>
            this.section() === 'events' &&
            this.view() === 'list' &&
            !!this._hide_level_selector_setting(),
    );

    public readonly disable_level_selector_on_booking_list = computed(() => {
        const request_filter = this.options().request_filter;
        return (
            this.section() === 'events' &&
            this.view() === 'list' &&
            request_filter !== 'all' &&
            request_filter !== 'bookings'
        );
    });

    public get hide_availability_counter() {
        return !!this._settings.get('app.parking.hide_availability_counter');
    }

    public get can_view_requests() {
        return this._state.can_view_requests;
    }

    public manageRestrictions() {
        this._dialog.open(BookingRulesModalComponent, {
            data: { type: 'parking' },
        });
    }

    constructor() {
        super();
        this.subscription(
            'router',
            this._router.events.subscribe((event) =>
                this._route_change.set(event),
            ),
        );
        effect(() => {
            this._route_change();
            this._updatePath();
        });
        effect(() => {
            if (!this._ready() || !this._router.url.includes('parking')) return;
            const params = this._query_params();
            if (params.has('period')) {
                this._state.setPeriod(
                    params.get('period') === 'week' ? 'week' : 'day',
                );
            }
            if (
                this.hide_level_selector_on_booking_list() ||
                this.disable_level_selector_on_booking_list()
            ) {
                if (
                    params.has('zone_ids') ||
                    this.zones().length ||
                    this.options().zones?.length
                ) {
                    this.updateZones([]);
                }
                return;
            }
            if (!params.has('zone_ids')) return;
            const zones = (params.get('zone_ids') || '')
                .split(',')
                .filter(Boolean);
            if (
                this.section() === 'events' &&
                this.view() === 'map' &&
                zones.length > 1
            ) {
                this.updateZones(zones);
                return;
            }
            this._applyQueryZones(zones);
        });
        effect(() => {
            if (!this._ready() || this.use_region) return;
            if (
                this.hide_level_selector_on_booking_list() ||
                this.disable_level_selector_on_booking_list()
            ) {
                if (this.zones().length || this.options().zones?.length) {
                    this.updateZones([]);
                }
                return;
            }
            const levels = this.levels();
            if (!levels.length) return;
            let zones = this.zones().filter((zone) =>
                levels.find((lvl) => lvl.id === zone),
            );
            if (!zones.length) {
                // Fall back to the persisted selection for this section; no
                // selection means all levels.
                zones = loadPersistedZones(
                    this.section() === 'manage' ? 'parking-manage' : 'parking',
                    zoneScopeId(this._org, this.use_region),
                ).filter((zone) => levels.find((lvl) => lvl.id === zone));
            }
            if (sameZones(zones, this.zones())) return;
            this.updateZones(zones);
        });
        effect(() => {
            // The events map view always shows a single level, so the selector
            // must reflect an active level. When the booking list cleared the
            // zones (selector hidden/disabled) the persisted selection isn't
            // restored, so default to the persisted or first available level.
            if (!this._ready()) return;
            if (this.section() !== 'events' || this.view() !== 'map') return;
            const levels = this.levels();
            if (!levels.length) return;
            const has_valid_zone = this.zones().some((zone) =>
                levels.find((lvl) => lvl.id === zone),
            );
            if (has_valid_zone) return;
            const persisted = loadPersistedZones(
                'parking',
                zoneScopeId(this._org, this.use_region),
            ).filter((zone) => levels.find((lvl) => lvl.id === zone));
            this.updateZones([persisted[0] || levels[0].id]);
        });
    }

    private _applyQueryZones(zones: string[]) {
        if (
            sameZones(zones, this.zones()) &&
            sameZones(zones, this.options().zones || [])
        ) {
            return;
        }
        this.zones.set(zones);
        if (!zones.length) return;
        const level = this._org.levelWithID(zones);
        if (!level) return;
        // Setting the same building again reapplies its settings
        if (level.parent_id !== this._org.building?.id) {
            this._org.building = this._org.buildings.find(
                (bld) => bld.id === level.parent_id,
            );
        }
        this._state.setOptions({ zones });
    }

    public async ngOnInit() {
        this._updatePath();
        // The filter effects react to the levels and query params. They also
        // read building settings, so wait until those are in effect.
        await this._org.waitUntilInitialised();
        await firstValueWhere(
            this._org.active_settings_ready,
            (ready) => ready,
            this._injector,
        );
        this.setSearch('');
        this._ready.set(true);
        this._updatePath();
    }

    public newParkingSpace() {
        this._state.editSpace();
    }

    public downloadSpacesCSV() {
        this._state.downloadSpacesCSV();
    }

    public uploadSpacesCSV(event: InputEvent) {
        this._state.uploadSpacesCSV(event);
    }

    public newParkingUser() {
        this._state.editUser();
    }

    public newFleetVehicle() {
        this._state.editFleetVehicle();
    }

    public async newReservation() {
        const { date } = this.options();
        this._state.editReservation(undefined, {
            date: date || Date.now(),
            allow_time_changes: true,
        });
    }

    public blockBay() {
        this._state.blockBay();
    }

    public async newRequest() {
        const { date } = this.options();
        this._state.requestParking(date || Date.now());
    }

    private _updatePath() {
        const parts = this._router.url?.split('/') || [''];
        const [section = 'events', view = 'list'] = parts.slice(-2);
        const current_view = (view || 'list').split('?')[0];
        const route_key = `${section}/${current_view}`;
        const section_changed =
            !!this._previous_route_key && this.section() !== section;
        this.section.set(section as any);
        this.view.set(
            current_view === 'bookings' || current_view === 'requests'
                ? 'list'
                : (current_view as any),
        );
        if (
            this._previous_route_key &&
            this._previous_route_key !== route_key
        ) {
            this.setSearch('');
        }
        if (section_changed) this.zones.set([]);
        this._previous_route_key = route_key;
        // ParkingComponent maps the bookings and requests routes to a filter.
        if (this.section() === 'events' && !this.can_view_requests) {
            this.setRequestFilter('bookings');
        }
        if (
            this.section() === 'events' &&
            !this.show_waitlist &&
            this.options().request_filter === 'waitlist'
        ) {
            this.setRequestFilter(
                this.can_view_requests ? 'requests' : 'bookings',
            );
        }
        if (
            (this.hide_level_selector_on_booking_list() ||
                this.disable_level_selector_on_booking_list()) &&
            (this.zones().length || this.options().zones?.length)
        ) {
            this.updateZones([]);
        }
    }
}
