import {
    CdkMenu,
    CdkMenuItemCheckbox,
    CdkMenuTrigger,
} from '@angular/cdk/menu';
import {
    Component,
    computed,
    effect,
    inject,
    OnInit,
    resource,
    signal,
    untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
    AsyncHandler,
    CalendarEvent,
    downloadFile,
    jsonEqual,
    jsonToCsv,
    nextValueFrom,
    OrganisationService,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import {
    BuildingPipe,
    FormFieldComponent,
    IconComponent,
    LoadErrorComponent,
    OptionComponent,
    SelectComponent,
    SettingsToggleComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { requestSpacesForZone } from '@placeos/events';
import { DateOptionsComponent } from '@placeos/form-fields';
import { UserPipe } from '@placeos/users';
import { format } from 'date-fns';
import { queryParamsWriter } from '../ui/page-transitions';
import {
    loadPersistedZones,
    persistZones,
    zoneScopeId,
} from '../ui/zone-persistence';
import { EventsStateService } from './events-state.service';
import { RoomBookingsApprovalsComponent } from './room-approvals.component';
import { RoomBookingSearchComponent } from './room-booking-search.component';
import { RoomBookingsListComponent } from './room-bookings-list.component';
import { RoomBookingsInvertedTimelineComponent } from './room-timeline-inverted.component';
import { RoomBookingsTimelineComponent } from './room-timeline.component';
import { RoomWeekBookingsTimelineComponent } from './room-week-timeline.component';

const EMPTY = [];
@Component({
    selector: 'room-bookings',
    template: `
        <div class="absolute inset-0 flex flex-col overflow-hidden">
            <div class="flex w-full flex-wrap items-center gap-2 px-8 py-4">
                <h2 class="text-2xl font-medium">
                    {{ 'APP.CONCIERGE.ROOM_BOOKINGS' | translate }}
                </h2>
                <div class="w-px flex-1"></div>
                <room-booking-search
                    [failed_rooms]="failed_space_names()"
                    (selected)="viewEvent($event)"
                />
                <app-form-field class="no-subscript w-28">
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
                <button
                    icon
                    ripple
                    class="border-secondary h-12 w-12 rounded border"
                    [appTooltip]="
                        'APP.CONCIERGE.DOWNLOAD_USER_LIST' | translate
                    "
                    [attr.aria-label]="
                        'APP.CONCIERGE.DOWNLOAD_USER_LIST' | translate
                    "
                    [disabled]="downloading()"
                    (click)="downloadAttendeeList()"
                >
                    @if (downloading()) {
                        <app-spinner diameter="24"></app-spinner>
                    } @else {
                        <icon class="text-2xl">download</icon>
                    }
                </button>
                <div
                    class="border-base-300 bg-base-100 flex overflow-hidden rounded-lg border"
                >
                    <button
                        icon
                        ripple
                        class="hover:bg-base-200 h-12 w-12 rounded-none"
                        [class.bg-secondary!]="view() === 'timeline'"
                        [class.text-secondary-content]="view() === 'timeline'"
                        [class.opacity-70]="view() !== 'timeline'"
                        [appTooltip]="'APP.CONCIERGE.VIEW_TIMELINE' | translate"
                        (click)="setView('timeline')"
                        [attr.aria-pressed]="view() === 'timeline'"
                        [attr.aria-label]="
                            'APP.CONCIERGE.VIEW_TIMELINE' | translate
                        "
                    >
                        <icon class="text-2xl">view_timeline</icon>
                    </button>
                    <button
                        icon
                        ripple
                        class="hover:bg-base-200 h-12 w-12 rounded-none"
                        [class.bg-secondary!]="view() === 'list'"
                        [class.text-secondary-content]="view() === 'list'"
                        [class.opacity-70]="view() !== 'list'"
                        [appTooltip]="'COMMON.LIST' | translate"
                        (click)="setView('list')"
                        [attr.aria-pressed]="view() === 'list'"
                        [attr.aria-label]="'COMMON.LIST' | translate"
                    >
                        <icon class="text-2xl">view_list</icon>
                    </button>
                </div>
                <button
                    btn
                    ripple
                    class="space-x-2"
                    data-shortcut="new"
                    (click)="newBooking()"
                >
                    <div class="pl-2">
                        {{ 'APP.CONCIERGE.ROOMS_BOOK_ADD' | translate }}
                    </div>
                    <icon class="text-2xl">add</icon>
                </button>
            </div>
            <div class="flex w-full flex-wrap items-center gap-2 px-8">
                <app-form-field class="no-subscript w-48">
                    <app-select
                        [ngModel]="zones()"
                        (ngModelChange)="updateZones($event)"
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
                                            <span class="opacity-0"> - </span>
                                        </div>
                                    }
                                    <div>
                                        {{ level.display_name || level.name }}
                                    </div>
                                </div>
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
                @if (allow_setup_breakdown) {
                    <settings-toggle
                        [ngModel]="ui_options().show_overflow"
                        (ngModelChange)="
                            updateUIOptions({ show_overflow: $event })
                        "
                        >{{
                            'APP.CONCIERGE.SETUP_BREAKDOWN' | translate
                        }}</settings-toggle
                    >
                }
                <div class="flex min-w-48 flex-1">
                    <div
                        class="border-base-300 bg-base-200 flex max-w-lg flex-1 items-center rounded-full border"
                    >
                        <div
                            class="flex w-px flex-1 items-center space-x-1 overflow-x-auto rounded-l-full px-1"
                        >
                            @for (type of types(); track type.id) {
                                @if (!type_list.includes(type.id)) {
                                    <div
                                        class="border-base-300 bg-base-100 flex items-center rounded-full border"
                                    >
                                        <div
                                            class="mx-1.5 h-3 w-3 shrink-0 rounded-full"
                                            [style.background-color]="
                                                type.color
                                            "
                                        ></div>
                                        <div class="truncate text-sm">
                                            {{ type.name | translate }}
                                        </div>
                                        <button
                                            icon
                                            ripple
                                            class="text-base-content h-7 w-7 opacity-60 hover:opacity-100"
                                            (click)="setFilter(type.id, true)"
                                            [attr.aria-label]="
                                                ('COMMON.REMOVE' | translate) +
                                                ' ' +
                                                (type.name | translate)
                                            "
                                        >
                                            <icon class="text-xl">close</icon>
                                        </button>
                                    </div>
                                }
                            }
                        </div>
                        <button
                            btn
                            ripple
                            class="inverse bg-base-100"
                            [cdkMenuTriggerFor]="menu"
                        >
                            <icon>filter_list</icon>
                            <div class="ml-1">
                                {{ 'COMMON.FILTERS' | translate }}
                            </div>
                        </button>
                    </div>
                    <ng-template #menu>
                        <div cdkMenu class="w-48">
                            @for (type of types(); track type) {
                                <button
                                    type="button"
                                    cdkMenuItemCheckbox
                                    [cdkMenuItemChecked]="
                                        !type_list.includes(type.id)
                                    "
                                    (cdkMenuItemTriggered)="
                                        setFilter(
                                            type.id,
                                            !type_list.includes(type.id)
                                        )
                                    "
                                >
                                    <span
                                        class="option-check"
                                        aria-hidden="true"
                                    ></span>
                                    {{ type.name | translate }}
                                </button>
                            }
                        </div>
                    </ng-template>
                </div>
                <date-options
                    class="ml-auto shrink-0 whitespace-nowrap"
                    [date]="date()"
                    [step]="period() === 'week' ? 7 : 1"
                    [display_mode]="period() === 'week' ? 'week' : 'day'"
                    [week_start]="week_start()"
                    (dateChange)="setDate($event)"
                />
            </div>
            @if (load_error() && view() === 'timeline') {
                <load-error
                    class="border-error/30 mx-8 mt-4 block rounded-lg border"
                    animate.enter="motion-drop-in"
                    (retry)="retryLoad()"
                />
            } @else if (failed_space_names()) {
                <div
                    role="alert"
                    class="border-warning/30 bg-warning/10 mx-8 mt-4 flex items-center gap-2 rounded-lg border p-2 pl-4 text-sm"
                    animate.enter="motion-drop-in"
                >
                    <icon class="text-warning text-xl">warning</icon>
                    <p class="flex-1">
                        {{
                            'APP.CONCIERGE.BOOKINGS_CALENDAR_ERROR'
                                | translate: { names: failed_space_names() }
                        }}
                    </p>
                    <button
                        btn
                        ripple
                        type="button"
                        class="inverse"
                        (click)="retryLoad()"
                    >
                        {{ 'COMMON.RETRY' | translate }}
                    </button>
                </div>
            }
            <div class="border-base-200 mt-4 flex h-px w-full flex-1 border-t">
                @if (view() === 'timeline') {
                    @if (period() === 'day') {
                        @if (day_timeline_view() === 'inverted') {
                            <room-bookings-inverted-timeline
                                class="relative z-0 w-1/2 flex-1"
                                animate.enter="motion-fade-in"
                            />
                        } @else {
                            <room-bookings-timeline
                                class="relative z-0 w-1/2 flex-1"
                                animate.enter="motion-fade-in"
                            />
                        }
                    } @else {
                        <room-week-bookings-timeline
                            class="relative z-0 w-1/2 flex-1"
                            animate.enter="motion-fade-in"
                        />
                    }
                } @else {
                    <room-bookings-list
                        class="relative z-0 w-1/2 flex-1"
                        animate.enter="motion-fade-in"
                    />
                }
                @if (has_approvals) {
                    <room-bookings-approvals class="relative z-10" />
                }
            </div>
        </div>
    `,
    styles: [``],
    providers: [UserPipe],
    imports: [
        TranslatePipe,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        CdkMenu,
        CdkMenuItemCheckbox,
        CdkMenuTrigger,
        SpinnerComponent,
        TooltipDirective,
        IconComponent,
        FormsModule,
        RoomBookingsInvertedTimelineComponent,
        RoomBookingsTimelineComponent,
        RoomWeekBookingsTimelineComponent,
        RoomBookingsListComponent,
        DateOptionsComponent,
        RoomBookingSearchComponent,
        RoomBookingsApprovalsComponent,
        SettingsToggleComponent,
        BuildingPipe,
        LoadErrorComponent,
    ],
})
export class RoomBookingsComponent extends AsyncHandler implements OnInit {
    private _org = inject(OrganisationService);
    private _state = inject(EventsStateService);
    /** Writes filters to the URL after the page transition */
    private readonly _setQueryParams = queryParamsWriter();
    private _route = inject(ActivatedRoute);
    private _settings = inject(SettingsService);
    private _user_pipe = inject(UserPipe);
    public readonly day_timeline_view = settingSignal(
        'events.day_timeline_view',
        'default',
    );

    public readonly zones = this._state.zones;
    public readonly period = this._state.period;
    public readonly date = this._state.date;
    public readonly setDate = (value: string | number) =>
        this._state.setDate(Number(value));
    public readonly week_start = settingSignal('week_start', 0);
    public viewEvent(event: CalendarEvent) {
        this._state.viewEvent(event);
    }
    public readonly load_error = this._state.load_error;
    /** Names of shown rooms whose bookings did not load */
    public readonly failed_space_names = computed(() =>
        this._state
            .failed_spaces()
            .map((space) => space.display_name || space.name)
            .join(', '),
    );
    public readonly retryLoad = () => this._state.reload();
    public readonly downloading = signal(false);
    public readonly view = signal<'timeline' | 'list'>('timeline');
    public readonly ui_options = this._state.options;
    /** Zone ids for the levels list. Reloads only when the ids change. */
    private readonly _levels_params = computed(
        () => ({
            building: this._org.active_building()?.id,
            region: this._org.active_region()?.id,
            use_region: !!this.use_region,
        }),
        { equal: jsonEqual },
    );
    private readonly _levels = resource({
        params: () => this._levels_params(),
        defaultValue: [],
        loader: async ({ params }) => {
            const zone_id = params.use_region ? params.region : params.building;
            if (!zone_id) return [];
            const spaces = await nextValueFrom(
                requestSpacesForZone(zone_id),
            ).catch(() => []);
            const level_ids = new Set(
                spaces
                    .filter((space) => space.bookable)
                    .flatMap((space) => space.zones || []),
            );
            const level_list = this.use_region
                ? this._org.levelsForRegion(this._org.region)
                : this._org.levelsForBuilding(this._org.building);
            return level_list.filter((level) => level_ids.has(level.id));
        },
    });
    public readonly levels = this._levels.value;

    constructor() {
        super();
        // Restore or normalise the selected levels whenever the available
        // levels for the active building resolve.
        effect(() => {
            const levels = this.levels();
            if (this._levels.status() !== 'resolved') return;
            untracked(() => {
                if (this.use_region) return;
                const current = this.zones().filter((zone) =>
                    levels.find((lvl) => lvl.id === zone),
                );
                if (!this.zones().length) {
                    // Restore persisted selection when the view first loads
                    // without an explicit URL filter. Empty means "all levels".
                    const persisted = loadPersistedZones(
                        'room-bookings',
                        zoneScopeId(this._org, !!this.use_region),
                    ).filter((zone) => levels.find((lvl) => lvl.id === zone));
                    if (persisted.length) {
                        this.updateZones(persisted);
                        return;
                    }
                }
                this.updateZones(current);
            });
        });
    }
    /** List of levels for the active building */
    public readonly updateZones = (zones: string[]) => {
        const zone_ids = this._clean_zone_ids(zones);
        this._setQueryParams({
            zone_ids: zone_ids.length ? zone_ids.join(',') : null,
        });
        this._state.setZones(zone_ids);
        persistZones(
            'room-bookings',
            zoneScopeId(this._org, !!this.use_region),
            zone_ids,
        );
    };
    public readonly updateUIOptions = (o) => this._state.setUIOptions(o);
    public readonly setPeriod = (p) => {
        this._setQueryParams({ period: p });
        this._state.setPeriod(p);
    };
    public readonly setView = (view: 'timeline' | 'list') => {
        this._setQueryParams({ view });
        this.view.set(view);
    };
    /**  */
    public readonly newBooking = (d?) => this._state.newBooking(d);

    public readonly types = signal([
        { id: 'internal', name: 'COMMON.TYPE_INTERNAL', color: '#D81B60' },
        { id: 'external', name: 'COMMON.TYPE_EXTERNAL', color: '#1E88E5' },
        { id: 'cancelled', name: 'COMMON.TYPE_CANCELLED', color: '#eeeeee' },
    ]);

    public get type_list() {
        return this._state.filters.hide_type || EMPTY;
    }

    public get has_approvals() {
        return this._org.binding('approvals');
    }

    public get allow_setup_breakdown() {
        return this._settings.get('app.events.allow_setup_breakdown');
    }

    public get use_region() {
        return this._settings.get('app.use_region');
    }

    public ngOnInit() {
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) => {
                if (params.has('period')) {
                    this._state.setPeriod(
                        params.get('period') === 'day' ? 'day' : 'week',
                    );
                }
                if (params.has('view')) {
                    this.view.set(
                        params.get('view') === 'list' ? 'list' : 'timeline',
                    );
                }
                if (this.use_region) return;
                if (params.has('zone_ids')) {
                    const zones = this._clean_zone_ids(
                        params.get('zone_ids').split(','),
                    );
                    if (zones.length) {
                        const level = this._org.levelWithID(zones);
                        if (!level) return;
                        // Setting the same building again reapplies its settings
                        if (level.parent_id !== this._org.building?.id) {
                            this._org.building = this._org.buildings.find(
                                (bld) => bld.id === level.parent_id,
                            );
                        }
                        this.updateZones(zones);
                    }
                }
            }),
        );
    }

    public setFilter(id: string, value: boolean) {
        const filters = this._state.filters;
        let hide_type = filters.hide_type || [];
        hide_type = hide_type.filter((i) => i !== id);
        if (value) hide_type.push(id as any);
        this._state.setFilters({ hide_type });
    }

    public async downloadAttendeeList() {
        this.downloading.set(true);
        try {
            const events = this._state.filtered();
            const emails = new Set<string>();
            for (const event of events) {
                if (event.host && event.system?.email !== event.host)
                    emails.add(event.host);
                for (const attendee of event.attendees || []) {
                    if (
                        attendee.email &&
                        event.system?.email !== attendee.email &&
                        !attendee.resource
                    ) {
                        emails.add(attendee.email);
                    }
                }
            }
            const data = await Promise.all(
                Array.from(emails).map(async (email) => {
                    const user = await this._user_pipe.transform(email);
                    return {
                        name: user?.name || '',
                        email,
                    };
                }),
            );
            const period = this.period();
            const date = format(this._state.getDate(), 'yyyy-MM-dd');
            downloadFile(
                `room-bookings-${date}-${period}.csv`,
                jsonToCsv(data),
            );
        } finally {
            this.downloading.set(false);
        }
    }

    private _clean_zone_ids(zones: string[] = []) {
        return (zones || []).filter((zone_id) => !!zone_id);
    }
}
