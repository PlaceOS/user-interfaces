import {
    Component,
    computed,
    effect,
    inject,
    signal,
    untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
    ActivatedRoute,
    ParamMap,
    Params,
    Router,
    RouterModule,
} from '@angular/router';

import {
    CateringDocketsService,
    CateringOrderAlertsService,
    CateringOrderFilters,
    CateringOrdersService,
    CateringStateService,
    ordersToCsvRows,
} from '@placeos/catering';
import {
    AsyncHandler,
    downloadFile,
    jsonToCsv,
    settingSignal,
} from '@placeos/common';
import { format } from 'date-fns';

import { FormsModule } from '@angular/forms';
import { OrganisationService } from '@placeos/common';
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

@Component({
    selector: 'catering-topbar',
    template: `
        <div class="flex w-full items-center space-x-2 px-8 pt-4 pb-2">
            <a
                icon
                ripple
                class="h-12 w-12"
                [appTooltip]="'COMMON.BACK_HOME' | translate"
                [routerLink]="['/']"
                [attr.aria-label]="'COMMON.BACK_HOME' | translate"
            >
                <icon class="text-2xl">arrow_back</icon>
            </a>
            <h2 class="text-2xl font-medium">
                {{
                    (page() === 'menu' ? 'CATERING.MENU' : 'CATERING.ORDERS')
                        | translate
                }}
            </h2>
            <div class="w-px flex-1"></div>
            <app-form-field class="no-subscript w-64">
                <input
                    [placeholder]="'COMMON.SEARCH' | translate"
                    [ngModel]="filters()?.search"
                    (ngModelChange)="setSearch($event)"
                />
                <icon class="text-xl" suffix>search</icon>
            </app-form-field>
        </div>
        <div class="bg-base-100 flex items-center space-x-2 px-8 pt-2 pb-4">
            <div class="w-12"></div>
            <app-form-field class="no-subscript w-60">
                <app-select
                    [ngModel]="filters()?.zones"
                    (ngModelChange)="updateZones($event)"
                    [placeholder]="'COMMON.LEVEL_ALL' | translate"
                    multiple
                >
                    @for (level of levels(); track level) {
                        <app-option [value]="level.id">
                            <div class="flex flex-col-reverse">
                                @if (use_region()) {
                                    <div class="text-xs opacity-30">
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
            @if (caterers().length > 1) {
                <app-form-field class="no-subscript w-60">
                    <app-select
                        [ngModel]="filters()?.caterer"
                        (ngModelChange)="setCaterer($event)"
                        [placeholder]="'CATERING.CATERERS_ALL' | translate"
                    >
                        <app-option value="">{{
                            'CATERING.CATERERS_ALL' | translate
                        }}</app-option>
                        @for (caterer of caterers(); track caterer) {
                            <app-option [value]="caterer || '<empty>'">
                                {{
                                    caterer ||
                                        ('CATERING.CATERER_EMPTY' | translate)
                                }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            }
            <div class="w-2 flex-1"></div>
            @if (page() === 'menu') {
                @if (!zones()[0] || zones()[0] === building()?.id) {
                    <button
                        icon
                        ripple
                        [appTooltip]="'CATERING.MENU_ADD' | translate"
                        class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                        (click)="addItem()"
                        [attr.aria-label]="'CATERING.MENU_ADD' | translate"
                    >
                        <icon class="text-2xl">add</icon>
                    </button>
                }
                <button
                    icon
                    ripple
                    [appTooltip]="'CATERING.BOOKING_RULES' | translate"
                    class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                    (click)="editConfig()"
                    [attr.aria-label]="'CATERING.BOOKING_RULES' | translate"
                >
                    <icon class="text-2xl">menu_book</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'CATERING.MENU_IMPORT' | translate"
                    class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                    (click)="importMenu()"
                    [attr.aria-label]="'CATERING.MENU_IMPORT' | translate"
                >
                    <icon class="text-2xl">cloud_upload</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'CATERING.ROOM_AVAILABILITY' | translate"
                    class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                    (click)="setRoomAvailability()"
                    [attr.aria-label]="'CATERING.ROOM_AVAILABILITY' | translate"
                >
                    <icon class="text-2xl">event_available</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'CATERING.CHARGE_CODES' | translate"
                    class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                    (click)="setChargeCodes()"
                    [attr.aria-label]="'CATERING.CHARGE_CODES' | translate"
                >
                    <icon class="text-2xl">payments</icon>
                </button>
            } @else {
                <date-options (dateChange)="setDate($event)"></date-options>
            }
            @if (page() === 'orders') {
                <button
                    icon
                    ripple
                    summary-toggle
                    class="h-12 w-12 rounded-sm"
                    [class.bg-secondary]="show_summary()"
                    [class.text-secondary-content]="show_summary()"
                    [appTooltip]="'CATERING.PREP_SUMMARY' | translate"
                    (click)="toggleSummary()"
                    [attr.aria-label]="'CATERING.PREP_SUMMARY' | translate"
                    [attr.aria-pressed]="show_summary()"
                >
                    <icon class="text-2xl">summarize</icon>
                </button>
                <button
                    icon
                    ripple
                    class="h-12 w-12"
                    [disabled]="!order_count()"
                    [appTooltip]="'CATERING.DOCKETS_PRINT' | translate"
                    (click)="printDockets()"
                    [attr.aria-label]="'CATERING.DOCKETS_PRINT' | translate"
                >
                    <icon class="text-2xl">print</icon>
                </button>
                <button
                    icon
                    ripple
                    class="h-12 w-12"
                    [disabled]="!order_count()"
                    [appTooltip]="'CATERING.ORDERS_EXPORT' | translate"
                    (click)="exportCsv()"
                    [attr.aria-label]="'CATERING.ORDERS_EXPORT' | translate"
                >
                    <icon class="text-2xl">download</icon>
                </button>
                <button
                    icon
                    ripple
                    class="h-12 w-12"
                    [appTooltip]="
                        (alerts_on()
                            ? 'CATERING.ALERTS_OFF'
                            : 'CATERING.ALERTS_ON'
                        ) | translate
                    "
                    (click)="toggleAlerts()"
                    [attr.aria-label]="
                        (alerts_on()
                            ? 'CATERING.ALERTS_OFF'
                            : 'CATERING.ALERTS_ON'
                        ) | translate
                    "
                >
                    <icon class="text-2xl">
                        {{
                            alerts_on()
                                ? 'notifications_active'
                                : 'notifications_off'
                        }}
                    </icon>
                </button>
                <a
                    icon
                    ripple
                    class="h-12 w-12"
                    [appTooltip]="'CATERING.KITCHEN' | translate"
                    [routerLink]="['/kitchen']"
                    [attr.aria-label]="'CATERING.KITCHEN' | translate"
                >
                    <icon class="text-2xl">view_kanban</icon>
                </a>
            }
        </div>
    `,
    styles: [
        `
            app-form-field {
                height: 3.25em;
                width: 8em;
            }
        `,
    ],
    imports: [
        DateOptionsComponent,
        IconComponent,
        TranslatePipe,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        RouterModule,
        BuildingPipe,
        TooltipDirective,
    ],
})
export class CateringTopbarComponent extends AsyncHandler {
    private _orders = inject(CateringOrdersService);
    private _catering = inject(CateringStateService);
    private _org = inject(OrganisationService);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _dockets = inject(CateringDocketsService);
    private _alerts = inject(CateringOrderAlertsService);

    private readonly _org_initialised = this._org.initialised;
    private readonly _param_map = toSignal(this._route.paramMap, {
        initialValue: this._route.snapshot.paramMap,
    });
    private readonly _query_param_map = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });
    private readonly _region = this._org.active_region;

    /** List of selected levels */
    public readonly zones = signal<string[]>([]);
    /** Currently active page */
    public readonly page = computed(() => this._param_map().get('view') || '');
    public readonly filters = this._orders.order_filters;
    /** Number of orders in the list */
    public readonly order_count = computed(
        () => this._orders.filtered().length,
    );
    /** Whether the prep summary panel is open */
    public readonly show_summary = computed(
        () => this._query_param_map().get('summary') === 'true',
    );
    public readonly alerts_on = this._alerts.enabled;
    public readonly caterers = this._catering.caterers;
    public readonly building = this._org.active_building;
    public readonly use_region = settingSignal('use_region', false);
    /** List of levels for the active building */
    public readonly levels = computed(() =>
        this.use_region()
            ? this._org.levelsForRegion(this._region())
            : this._org.levelsForBuilding(this.building()),
    );
    /** Set filtered date */
    public readonly setDate = (date: string | number) => {
        const date_value =
            typeof date === 'number' ? date : new Date(date).valueOf();
        if (!Number.isFinite(date_value)) return;
        this._orders.filters = { ...this._orders.filters, date: date_value };
    };
    public readonly setSearch = (search: string) => {
        this._orders.filters = { ...this._orders.filters, search };
        this._setQueryParams({ search: search || null });
    };
    /** List of levels for the active building */
    public readonly updateZones = (z: string[]) => {
        this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { zone_ids: z.join(',') },
            queryParamsHandling: 'merge',
        });
        this._orders.filters = { ...this._orders.filters, zones: z };
        this._catering.zone = z[0];
    };

    public readonly addItem = () => this._catering.addItem();
    public readonly editConfig = () => this._catering.editConfig();
    public readonly importMenu = () => this._catering.importMenu();
    public readonly setRoomAvailability = () =>
        this._catering.setRoomAvailability();
    public readonly setChargeCodes = () => this._catering.setChargeCodes();
    public readonly setCaterer = (caterer: string) => {
        this._orders.filters = { ...this._orders.filters, caterer };
        this._setQueryParams({ caterer: caterer || null });
    };

    constructor() {
        super();
        this._restoreFilters();

        effect(() => {
            if (!this._org_initialised()) return;
            this._catering.zone =
                (this._orders.filters?.zones || [])[0] ||
                this._org.building?.id;
        });

        // Only the route changes this. A refresh of the org lists must not set
        // the building again, as each set loads the building data again.
        effect(() => {
            if (!this._org_initialised()) return;
            const params = this._query_param_map();
            untracked(() => this._applyQueryParams(params));
        });
    }

    /** Set the levels and building from the route query parameters */
    private _applyQueryParams(params: ParamMap) {
        if (params.has('zone_ids')) {
            const zones = params.get('zone_ids').split(',');
            const level = this._org.levelWithID(zones);
            this.zones.set(zones);
            if (!level) return;
            this._setBuilding(level.parent_id);
        }
        if (params.has('building_id')) {
            this._setBuilding(params.get('building_id'));
        }
    }

    /** Make the building active, when it is not active already */
    private _setBuilding(id: string) {
        if (this._org.building?.id === id) return;
        const building = this._org.buildings.find((bld) => bld.id === id);
        if (building) this._org.building = building;
    }

    public toggleSummary() {
        this._setQueryParams({ summary: this.show_summary() ? null : 'true' });
    }

    /** Print a docket for each order in the list */
    public printDockets() {
        this._dockets.print(this._orders.filtered());
    }

    /** Download the orders in the list as a CSV file */
    public exportCsv() {
        const date = format(
            this._orders.filters.date || Date.now(),
            'yyyy-MM-dd',
        );
        downloadFile(
            `catering-orders-${date}.csv`,
            jsonToCsv(ordersToCsvRows(this._orders.filtered())),
        );
    }

    public toggleAlerts() {
        return this._alerts.setEnabled(!this.alerts_on());
    }

    /**
     * Apply the search and caterer filters from the URL.
     * Only read on load, so slow navigation cannot overwrite what the user types.
     */
    private _restoreFilters() {
        const params = this._route.snapshot.queryParamMap;
        const restored: CateringOrderFilters = {};
        if (params.get('search')) restored.search = params.get('search');
        if (params.get('caterer')) restored.caterer = params.get('caterer');
        if (!Object.keys(restored).length) return;
        this._orders.filters = { ...this._orders.filters, ...restored };
    }

    /** Save filters to the URL without adding browser history entries */
    private _setQueryParams(queryParams: Params) {
        this._router.navigate([], {
            relativeTo: this._route,
            queryParams,
            queryParamsHandling: 'merge',
            replaceUrl: true,
        });
    }
}
