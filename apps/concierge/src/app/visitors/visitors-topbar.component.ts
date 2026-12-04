import { Component, OnInit, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { AsyncHandler, OrganisationService } from '@placeos/common';
import {
    FormFieldComponent,
    OptionComponent,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import { DateOptionsComponent } from '@placeos/form-fields';
import { levelSelection } from '../ui/level-selection';
import { SearchbarComponent } from '../ui/searchbar.component';
import { VisitorsStateService } from './visitors-state.service';

@Component({
    selector: 'visitors-topbar',
    template: `
        <div
            class="border-base-200 bg-base-100 flex h-20 items-center space-x-2 border-b px-4"
        >
            <app-form-field>
                <app-select
                    multiple
                    [(ngModel)]="zones"
                    (ngModelChange)="updateZones($event)"
                    [placeholder]="'COMMON.LEVEL_ALL' | translate"
                >
                    @for (level of levels(); track level.id) {
                        <app-option [value]="level.id">
                            {{ level.display_name || level.name }}
                        </app-option>
                    }
                </app-select>
            </app-form-field>
            <app-form-field>
                <app-select
                    [ngModel]="filters()?.period || 1"
                    (ngModelChange)="setFilters({ period: $event })"
                    placeholder="Viewing Period"
                >
                    <app-option [value]="1">Show Day</app-option>
                    <app-option [value]="7">Show Week</app-option>
                    <app-option [value]="30">Show Month</app-option>
                </app-select>
            </app-form-field>
            <div class="w-2 flex-1"></div>
            <searchbar
                class="mr-2"
                (modelChange)="setSearch($event)"
            ></searchbar>
            <date-options (dateChange)="setDate($event)"></date-options>
        </div>
    `,
    imports: [
        DateOptionsComponent,
        SearchbarComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        TranslatePipe,
    ],
})
export class VisitorsTopbarComponent extends AsyncHandler implements OnInit {
    private _state = inject(VisitorsStateService);
    private _org = inject(OrganisationService);
    private _route = inject(ActivatedRoute);

    private _levels = levelSelection((filters) =>
        this._state.setFilters(filters),
    );

    /** List of selected levels */
    public readonly zones = this._levels.zones;
    /** List of levels for the active building */
    public readonly levels = this._levels.levels;

    public readonly filters = signal<any>({});
    /** Set filtered date */
    public readonly setDate = (date) => this._state.setFilters({ date });
    /** Set filtered date */
    public readonly setFilters = (filters) => this._state.setFilters(filters);
    /** Set filter string */
    public readonly setSearch = (str) => this._state.setSearchString(str);
    /** Update active zones */
    public readonly updateZones = this._levels.updateZones;

    constructor() {
        super();
        effect(() => {
            this.filters.set(this._state.filters() || {});
        });
    }

    public async ngOnInit() {
        await this._org.waitUntilInitialised();
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) => {
                if (params.has('zone_ids')) {
                    const zones = params.get('zone_ids').split(',');
                    if (zones.length) {
                        const level = this._org.levelWithID(zones);
                        this.zones.set(zones);
                        if (!level) return;
                        // Setting the same building again reapplies its settings
                        if (level.parent_id !== this._org.building?.id) {
                            this._org.building = this._org.buildings.find(
                                (bld) => bld.id === level.parent_id,
                            );
                        }
                    }
                }
            }),
        );
        this.setSearch('');
    }
}
