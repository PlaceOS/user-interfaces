import { Dialog } from '@angular/cdk/dialog';
import {
    Component,
    OnInit,
    computed,
    effect,
    inject,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap } from '@angular/router';
import {
    AsyncHandler,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import {
    BuildingPipe,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { BookingRulesModalComponent } from '../ui/booking-rules-modal.component';
import { queryParamsWriter } from '../ui/page-transitions';
import { SearchbarComponent } from '../ui/searchbar.component';
import { RoomManagementService } from './room-management.service';

@Component({
    selector: 'room-manager-topbar',
    template: `
        <div class="flex items-center space-x-2 px-8 pt-4">
            <h2 class="text-2xl font-medium">
                {{ 'APP.CONCIERGE.ROOMS_HEADER' | translate }}
            </h2>
            <div class="w-2 flex-1"></div>
            <searchbar (modelChange)="setSearch($event)"></searchbar>
            <button btn data-shortcut="new" (click)="newRoom()" class="w-40">
                {{ 'APP.CONCIERGE.ROOMS_ADD' | translate }}
            </button>
        </div>
        <div class="bg-base-100 flex h-20 items-center space-x-2 px-8">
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
            <div class="w-2 flex-1"></div>
            <button
                icon
                default
                ripple
                (click)="manageRestrictions()"
                [appTooltip]="'APP.CONCIERGE.ROOMS_BOOKING_RULES' | translate"
                [attr.aria-label]="
                    'APP.CONCIERGE.ROOMS_BOOKING_RULES' | translate
                "
            >
                <icon>lock_open</icon>
            </button>
        </div>
    `,
    imports: [
        IconComponent,
        TranslatePipe,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        BuildingPipe,
        SearchbarComponent,
        FormsModule,
        TooltipDirective,
    ],
})
export class RoomManagerTopbarComponent extends AsyncHandler implements OnInit {
    private _manager = inject(RoomManagementService);
    private _org = inject(OrganisationService);
    private _route = inject(ActivatedRoute);
    /** Writes filters to the URL after the page transition */
    private readonly _setQueryParams = queryParamsWriter();
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);

    private readonly _ready = signal(false);
    private readonly _query_params = signal<ParamMap | null>(null);

    /** List of levels for the active building */
    public readonly levels = computed(() => {
        const bld = this._org.active_building();
        const region = this._org.active_region();
        return this.use_region
            ? this._org.levelsForRegion(region)
            : this._org.levelsForBuilding(bld);
    });

    public readonly filters = this._manager.options;
    /** Set filtered date */
    public readonly setFilters = (filters) => this._manager.setFilters(filters);
    /** Set filter string */
    public readonly setSearch = (str) => this._manager.setSearchString(str);
    /** Update active zones for desks */
    public readonly updateZones = (zones) => {
        this._setQueryParams({ zone_ids: zones.join(',') });
    };

    public readonly newRoom = () => this._manager.editRoom();

    public get use_region() {
        return !!this._settings.get('app.use_region');
    }

    public manageRestrictions() {
        this._dialog.open(BookingRulesModalComponent, {
            data: { type: 'room' },
        });
    }

    constructor() {
        super();
        effect(() => {
            if (!this._ready()) return;
            const params = this._query_params();
            if (!params?.has('zone_ids')) return;
            const zones = (params.get('zone_ids') || '')
                .split(',')
                .filter(Boolean);
            this._manager.setFilters({ zones });
        });
    }

    public async ngOnInit() {
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) =>
                this._query_params.set(params),
            ),
        );
        await this._org.waitUntilInitialised();
        this._ready.set(true);
        this.setSearch('');
    }
}
