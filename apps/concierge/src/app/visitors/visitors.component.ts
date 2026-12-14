import { Dialog } from '@angular/cdk/dialog';
import { Component, computed, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { OrganisationService, SettingsService } from '@placeos/common';
import {
    BuildingPipe,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    ProgressBarComponent,
    SelectComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { DateOptionsComponent } from '@placeos/form-fields';
import { parse } from 'date-fns';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { bookingStart } from '../ui/building-time';
import { queryParamsWriter } from '../ui/page-transitions';
import { SearchbarComponent } from '../ui/searchbar.component';
import { GuestListingComponent } from './guest-listing.component';
import { InviteVisitorModalComponent } from './invite-visitor-modal.component';
import { VisitorsStateService } from './visitors-state.service';

@Component({
    selector: '[app-new-visitors]',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar class="print:hidden"></app-sidebar>
            <main class="flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <div class="flex items-center space-x-2 px-8 py-4 print:hidden">
                    <h2 class="text-2xl font-medium">
                        {{ 'RESOURCE.VISITORS' | translate }}
                    </h2>
                    <div class="w-2 flex-1"></div>
                    <searchbar
                        [model]="search"
                        class="mr-2"
                        (modelChange)="setSearch($event)"
                    ></searchbar>
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="
                            'APP.CONCIERGE.VISITORS_DOWNLOAD' | translate
                        "
                        (click)="downloadVisitors()"
                        [disabled]="!guests().length || loading()"
                        [attr.aria-label]="
                            'APP.CONCIERGE.VISITORS_DOWNLOAD' | translate
                        "
                    >
                        <icon>download</icon>
                    </button>
                    <button
                        btn
                        ripple
                        class="w-40"
                        data-shortcut="new"
                        (click)="inviteVisitor()"
                    >
                        {{ 'BOOKINGS.VISITOR_INVITE_TITLE' | translate }}
                    </button>
                </div>
                <div class="flex items-center px-8 pb-4 print:hidden">
                    <app-form-field class="no-subscript w-60">
                        <app-select
                            [ngModel]="filters()?.zones"
                            (ngModelChange)="updateZones($event)"
                            [placeholder]="'COMMON.LEVEL_ALL' | translate"
                            multiple
                        >
                            @for (level of levels(); track level.id) {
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
                    <div class="w-2 flex-1"></div>
                    <date-options
                        class="whitespace-nowrap"
                        (dateChange)="setDate($event)"
                    ></date-options>
                </div>
                <div class="min-h-0 flex-1 overflow-hidden">
                    <guest-listings></guest-listings>
                </div>
                <!-- Keeps the space of the bar, so the content does not move -->
                <div class="h-1 w-full print:hidden">
                    @if (loading()) {
                        <app-progress-bar
                            class="w-full"
                            animate.enter="motion-fade-in"
                        ></app-progress-bar>
                    }
                </div>
            </main>
        </div>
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
    imports: [
        IconComponent,
        TooltipDirective,
        ProgressBarComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        DateOptionsComponent,
        GuestListingComponent,
        FormsModule,
        SearchbarComponent,
        ApplicationSidebarComponent,
        TranslatePipe,
        BuildingPipe,
    ],
})
export class VisitorsComponent implements OnInit, OnDestroy {
    private _state = inject(VisitorsStateService);
    private _org = inject(OrganisationService);
    /** Writes filters to the URL after the page transition */
    private readonly _setQueryParams = queryParamsWriter();
    private _route = inject(ActivatedRoute);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);

    public readonly loading = this._state.loading;
    public readonly guests = this._state.filtered_bookings;
    public get search() {
        return this._state.search;
    }
    public readonly downloadVisitors = () => this._state.downloadVisitorsList();
    public readonly filters = this._state.filters;
    /** List of levels for the active building */
    public readonly levels = computed(() => {
        const bld = this._org.active_building();
        const region = this._org.active_region();
        return (
            (this._settings.get('app.use_region')
                ? this._org.levelsForRegion(region)
                : this._org.levelsForBuilding(bld)) || []
        );
    });
    /** Set filtered date */
    public readonly setDate = (date) => this._state.setFilters({ date });
    /** Set filtered date */
    public readonly setFilters = (filters) => this._state.setFilters(filters);
    /** Set filter string */
    public readonly setSearch = (str) => this._state.setSearchString(str);
    /** Update active zones for desks */
    public readonly updateZones = (zones: string[]) => {
        this._setQueryParams({
            zone_ids: zones.length ? zones.join(',') : null,
        });
        this._state.setFilters({ zones });
    };

    public get use_region() {
        return !!this._settings.get('app.use_region');
    }

    public async inviteVisitor() {
        const ref = this._dialog.open(InviteVisitorModalComponent, {
            data: {
                date: bookingStart(
                    this.filters()?.date,
                    'visitors',
                    this._settings,
                    this._org.building?.timezone,
                ),
            },
        });
        // The modal can invite several visitors, so reload once it closes
        ref.closed.subscribe(() => this._state.poll());
    }

    public ngOnInit() {
        this._state.activate();
        this._syncDateFilter();
        this._syncZoneFilter();
        this._state.poll();
        this._state.startPolling();
    }

    public ngOnDestroy() {
        this._state.deactivate();
    }

    /**
     * Apply the levels in `?zone_ids=`, so a refresh or shared link keeps the
     * filter. Ignores levels that are not in the active building.
     */
    private async _syncZoneFilter() {
        const ids = this._route.snapshot.queryParamMap.get('zone_ids') || '';
        if (!ids) return;
        await this._org.waitUntilInitialised();
        const level_ids = new Set(this.levels().map((level) => level.id));
        const zones = ids.split(',').filter((id) => level_ids.has(id));
        this._state.setFilters({ zones });
    }

    private _syncDateFilter() {
        const route_date = this._route.snapshot.queryParamMap.get('date');
        const date = route_date
            ? parse(route_date, 'yyyy-MM-dd', new Date()).valueOf()
            : Date.now();
        this._state.setFilters({
            date: Number.isNaN(date) ? Date.now() : date,
        });
    }
}
