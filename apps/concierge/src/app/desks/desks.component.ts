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
import {
    ActivatedRoute,
    NavigationEnd,
    Router,
    RouterModule,
} from '@angular/router';
import {
    AsyncHandler,
    BuildingLevel,
    downloadFile,
    jsonToCsv,
    loadTextFileFromInputEvent,
    notifyError,
    OrganisationService,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import { UserPipe } from '@placeos/users';
import { format } from 'date-fns';
import { DeskView } from './desks-state.service';

import { Dialog } from '@angular/cdk/dialog';
import { FormsModule } from '@angular/forms';
import {
    BuildingPipe,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    ProgressBarComponent,
    SafePipe,
    SelectComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { DateOptionsComponent } from '@placeos/form-fields';
import { showMetadata } from '../metadata';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { BookingRulesModalComponent } from '../ui/booking-rules-modal.component';
import { bookingStart } from '../ui/building-time';
import { queryParamsWriter } from '../ui/page-transitions';
import { SearchbarComponent } from '../ui/searchbar.component';
import {
    loadPersistedZones,
    persistZones,
    sameZones,
    zoneScopeId,
} from '../ui/zone-persistence';
import { DeskBookModalComponent } from './desk-book-modal.component';
import { DeskQrCodeModalComponent } from './desk-qr-code-modal.component';
import { DesksStateService } from './desks-state.service';

@Component({
    selector: '[app-desks]',
    template: `
        <div class="flex h-px flex-1 print:hidden">
            <app-sidebar></app-sidebar>
            <main class="flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <div class="flex w-full items-center space-x-2 px-8 py-4">
                    <h2 class="text-2xl font-medium">
                        {{
                            (manage()
                                ? 'APP.CONCIERGE.DESKS_HEADER'
                                : 'APP.CONCIERGE.DESKS_BOOK_HEADER'
                            ) | translate
                        }}
                    </h2>
                    <div class="w-px flex-1"></div>
                    <searchbar
                        class="mr-2"
                        [model]="filters().search"
                        (modelChange)="setFilters({ search: $event })"
                    ></searchbar>
                    @if (path() !== 'manage') {
                        <button
                            btn
                            ripple
                            class="w-44 space-x-2"
                            data-shortcut="new"
                            (click)="newDeskBooking()"
                        >
                            <div class="pl-2">
                                {{ 'APP.CONCIERGE.NEW_BOOKING' | translate }}
                            </div>
                            <icon class="text-2xl">add</icon>
                        </button>
                    }
                    @if (path() === 'manage') {
                        <button
                            btn
                            ripple
                            class="w-44 space-x-2"
                            data-shortcut="new"
                            (click)="editDesk()"
                        >
                            <div class="pl-2">
                                {{ 'APP.CONCIERGE.DESKS_NEW' | translate }}
                            </div>
                            <icon class="text-2xl">add</icon>
                        </button>
                    }
                </div>
                <div class="mb-4 flex w-full items-center gap-2 px-8">
                    <app-form-field class="no-subscript w-60">
                        <app-select
                            [ngModel]="filters().zones"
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
                    </app-form-field>
                    <div class="w-px flex-1"></div>
                    @if (path() === 'events') {
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="
                                'APP.CONCIERGE.REJECT_ALL' | translate
                            "
                            (click)="rejectAll()"
                            [disabled]="loading()"
                            [attr.aria-label]="
                                'APP.CONCIERGE.REJECT_ALL' | translate
                            "
                        >
                            <icon>event_busy</icon>
                        </button>
                        @if (!hide_user_list_download()) {
                            <button
                                icon
                                default
                                ripple
                                [appTooltip]="
                                    'APP.CONCIERGE.DOWNLOAD_USER_LIST'
                                        | translate
                                "
                                [attr.aria-label]="
                                    'APP.CONCIERGE.DOWNLOAD_USER_LIST'
                                        | translate
                                "
                                [disabled]="downloading()"
                                (click)="downloadCsv()"
                            >
                                @if (downloading()) {
                                    <app-spinner diameter="24"></app-spinner>
                                } @else {
                                    <icon>download</icon>
                                }
                            </button>
                        }
                        <date-options
                            [date]="filters().date ?? today"
                            class="whitespace-nowrap"
                            (dateChange)="setDate($event)"
                        ></date-options>
                    }
                    @if (path() === 'manage') {
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="
                                'APP.CONCIERGE.DESKS_VIEW_QR_CODE_LIST'
                                    | translate
                            "
                            (click)="viewQRCodes()"
                            [attr.aria-label]="
                                'APP.CONCIERGE.DESKS_VIEW_QR_CODE_LIST'
                                    | translate
                            "
                        >
                            <icon>qr_code</icon>
                        </button>
                        <!--
                            The button is the control. The file input on top takes mouse clicks
                            and dropped files, and the button opens it for keyboard users
                        -->
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="
                                'APP.CONCIERGE.DESKS_LIST_UPLOAD' | translate
                            "
                            [attr.aria-label]="
                                'APP.CONCIERGE.DESKS_LIST_UPLOAD' | translate
                            "
                            (click)="
                                $event.target !== file_input &&
                                    file_input.click()
                            "
                        >
                            <icon>cloud_upload</icon>
                            <input
                                #file_input
                                tabindex="-1"
                                aria-hidden="true"
                                type="file"
                                class="absolute inset-0 opacity-0"
                                (change)="loadCSVData($any($event))"
                            />
                        </button>
                        <button
                            icon
                            default
                            ripple
                            (click)="downloadTemplate()"
                            [appTooltip]="
                                'APP.CONCIERGE.DESKS_LIST_DOWNLOAD' | translate
                            "
                            [attr.aria-label]="
                                'APP.CONCIERGE.DESKS_LIST_DOWNLOAD' | translate
                            "
                        >
                            <icon>download</icon>
                        </button>
                        <button
                            icon
                            default
                            ripple
                            (click)="manageRestrictions()"
                            [appTooltip]="
                                'APP.CONCIERGE.DESKS_BOOKING_RULES' | translate
                            "
                            [attr.aria-label]="
                                'APP.CONCIERGE.DESKS_BOOKING_RULES' | translate
                            "
                        >
                            <icon>lock_open</icon>
                        </button>
                    }
                </div>
                <div class="relative h-1/2 w-full flex-1 overflow-auto">
                    <router-outlet></router-outlet>
                </div>
                @if (path() === 'events') {
                    <!-- Keeps the space of the bar, so the content does not move -->
                    <div class="h-1 w-full">
                        @if (loading()) {
                            <app-progress-bar
                                class="w-full"
                                animate.enter="motion-fade-in"
                            ></app-progress-bar>
                        }
                    </div>
                }
            </main>
        </div>
        @if (print_desk(); as desk) {
            <div class="desk-qr-print-preview print-only fixed top-0 left-0">
                <a
                    [href]="desk.qr_link | safe: 'url'"
                    target="_blank"
                    ref="noopener noreferrer"
                    class="border-base-200 bg-base-100 m-2 block rounded-lg border p-2"
                >
                    <img
                        [alt]="'COMMON.QR_CODE' | translate"
                        class="w-48"
                        [src]="desk.qr_code"
                    />
                </a>
                <div
                    class="bg-base-200 mx-2 mt-2 w-48 rounded-sm p-2 text-center font-mono text-sm"
                >
                    {{ desk.name || desk.id }}
                </div>
            </div>
        }
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
                background-color: var(--base-100);
            }
        `,
    ],
    providers: [UserPipe],
    imports: [
        ProgressBarComponent,
        SpinnerComponent,
        RouterModule,
        FormsModule,
        IconComponent,
        TooltipDirective,
        DateOptionsComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        ApplicationSidebarComponent,
        SearchbarComponent,
        TranslatePipe,
        BuildingPipe,
        SafePipe,
    ],
})
export class DesksComponent extends AsyncHandler implements OnInit {
    private _state = inject(DesksStateService);
    private _router = inject(Router);
    /** Writes filters to the URL after the page transition */
    private readonly _setQueryParams = queryParamsWriter();
    private _route = inject(ActivatedRoute);
    private _dialog = inject(Dialog);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _user_pipe = inject(UserPipe);

    public readonly loading = this._state.loading;
    public readonly downloading = signal(false);
    public readonly path = signal('');
    public readonly manage = computed(() => this.path() === 'manage');
    public readonly print_desk = this._state.print_desk;
    public readonly today = Date.now();
    /** Signal for filters */
    public readonly filters = this._state.filters;
    public readonly hide_user_list_download = settingSignal(
        'desks.hide_user_list_download',
    );
    /** All levels for the active building or region, parking-only levels last */
    private readonly _all_levels = computed(
        () =>
            (this._settings.get('app.use_region')
                ? this._org.levelsForRegion(this._org.active_region())
                : this._org.levelsForBuilding(this._org.active_building())
            ).sort(
                (a, b) =>
                    +!!a.tags?.includes('parking') -
                    +!!b.tags?.includes('parking'),
            ),
        {
            equal: (a, b) =>
                a.length === b.length &&
                a.every((level, index) => level.id === b[index]?.id),
        },
    );
    /** Levels that have desk metadata configured */
    private readonly _desk_levels = resource({
        params: () => this._all_levels(),
        defaultValue: [] as BuildingLevel[],
        loader: async ({ params: levels, abortSignal }) => {
            if (!levels.length) return [];
            const results = await Promise.all(
                levels.map(async (level) => {
                    const metadata = await showMetadata(level.id, 'desks', {
                        signal: abortSignal,
                    }).catch(() => null);
                    return metadata?.details instanceof Array &&
                        metadata.details.length
                        ? level
                        : null;
                }),
            );
            return results.filter((level): level is BuildingLevel => !!level);
        },
    });
    /** Signal for levels for the active building */
    public readonly levels = computed(() => {
        const resolved = this._desk_levels.status() === 'resolved';
        return this.manage() || !resolved
            ? this._all_levels()
            : this._desk_levels.value();
    });

    constructor() {
        super();
        // Keep the active zone selection in sync with the available levels.
        effect(() => {
            const levels = this._all_levels();
            untracked(() => this._syncZones(levels));
        });
        effect(() => {
            if (this._desk_levels.status() !== 'resolved') return;
            const levels = this._desk_levels.value();
            untracked(() => {
                if (!this.manage()) this._syncZones(levels);
            });
        });
    }
    public readonly setDate = (date) => this._state.setFilters({ date });
    public readonly setFilters = (o) => this._state.setFilters(o);
    public readonly refresh = () => this._state.refresh();
    public readonly rejectAll = () => this._state.rejectAllDesks();
    public readonly editDesk = () => this._state.editDesk();
    /** Update active zones for desks */
    public readonly updateZones = (zones: string[]) => {
        const clean_zones = (zones || []).filter((_) => !!_);
        this._setQueryParams({
            zone_ids: clean_zones.length ? clean_zones.join(',') : null,
        });
        this._state.setFilters({ zones: clean_zones });
        const persistence_view = this.manage()
            ? 'desks-manage'
            : this.path() === 'map'
              ? 'desks'
              : '';
        if (persistence_view) {
            persistZones(
                persistence_view,
                zoneScopeId(this._org, this.use_region),
                clean_zones,
            );
        }
    };

    public get use_region() {
        return !!this._settings.get('app.use_region');
    }

    public ngOnInit() {
        this._state.setFilters({ search: '' });
        this.subscription(
            'router.events',
            this._router.events.subscribe((e) => {
                if (e instanceof NavigationEnd) {
                    const url_parts = this._router.url?.split('/') || [''];
                    this.path.set(
                        url_parts[url_parts.length - 1].split('?')[0],
                    );
                    this._updateView();
                }
            }),
        );
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) => {
                if (!params.has('zone_ids')) return;
                const zones = (params.get('zone_ids') || '')
                    .split(',')
                    .filter(Boolean);
                if (!zones.length) return;
                const level = this._org.levelWithID(zones);
                this._state.setFilters({ zones });
                if (!level) return;
                // Setting the same building again reapplies its settings
                if (level.parent_id !== this._org.building?.id) {
                    this._org.building = this._org.buildings.find(
                        (bld) => bld.id === level.parent_id,
                    );
                }
            }),
        );
        const parts = this._router.url?.split('/') || [''];
        this.path.set(parts[parts.length - 1].split('?')[0]);
        this._updateView();
    }

    public viewQRCodes() {
        this._dialog.open(DeskQrCodeModalComponent);
    }

    public newDeskBooking() {
        const ref = this._dialog.open(DeskBookModalComponent, {
            data: {
                date: bookingStart(
                    this.filters().date,
                    'desks',
                    this._settings,
                    this._org.building?.timezone,
                ),
            },
        });
        ref.closed.subscribe((_) => {
            this._state.refresh();
        });
    }

    public manageRestrictions() {
        this._dialog.open(BookingRulesModalComponent, {
            data: { type: 'desk' },
        });
    }

    public downloadTemplate() {
        this._state.downloadDesksCSV();
    }

    public readonly downloadCsv = async () => {
        this.downloading.set(true);
        try {
            const bookings = this._state.bookings();
            const emails = new Set<string>();
            for (const booking of bookings) {
                if (booking.user_email) emails.add(booking.user_email);
                if (booking.booked_by_email)
                    emails.add(booking.booked_by_email);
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
            const date = format(
                this._state.filters().date || Date.now(),
                'yyyy-MM-dd',
            );
            downloadFile(`desk-bookings-${date}.csv`, jsonToCsv(data));
        } finally {
            this.downloading.set(false);
        }
    };

    public async loadCSVData(event: InputEvent) {
        const data = await loadTextFileFromInputEvent(event).catch(([m, e]) => {
            notifyError(m);
            throw e;
        });
        try {
            this._state.importDesksCsv(data);
        } catch (e) {
            console.error(e);
        }
    }

    private _getViewFromPath(): DeskView {
        if (this.path().includes('manage')) return 'manage';
        if (this.path().includes('map')) return 'map';
        return 'events';
    }

    private _updateView() {
        const view = this._getViewFromPath();
        const previous_view = this._state.filters().view;
        const view_changed = !!previous_view && previous_view !== view;
        this._state.setFilters(view_changed ? { view, search: '' } : { view });
        this._syncZones(this.levels(), view_changed);
    }

    private _syncZones(levels: BuildingLevel[], restore = false) {
        const current_zones = this._state.filters().zones || [];
        const valid_zones = current_zones.filter((zone) =>
            levels.find((level) => level.id === zone),
        );
        let next_zones = restore ? [] : valid_zones;
        const persistence_view = this.manage()
            ? 'desks-manage'
            : this.path() === 'map'
              ? 'desks'
              : '';
        if (!next_zones.length && persistence_view) {
            const persisted = loadPersistedZones(
                persistence_view,
                zoneScopeId(this._org, this.use_region),
            ).filter((zone) => levels.find((lvl) => lvl.id === zone));
            if (persisted.length) {
                next_zones = persisted;
            }
        }
        if (sameZones(current_zones, next_zones)) return;
        this.updateZones(next_zones);
    }
}
