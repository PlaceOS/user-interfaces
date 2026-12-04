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
import { levelSelection } from '../ui/level-selection';
import { SearchbarComponent } from '../ui/searchbar.component';
import { StaffStateService } from './staff-state.service';

@Component({
    selector: 'staff-topbar',
    template: `
        <div
            class="border-base-200 bg-base-100 flex items-center space-x-4 border-b p-4"
        >
            <app-form-field class="no-subscript w-48">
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
            <label class="m-2 flex items-center gap-2 text-xs">
                <input
                    type="checkbox"
                    role="switch"
                    [ngModel]="filters()?.only_onsite"
                    (ngModelChange)="setFilters({ only_onsite: $event })"
                />
                {{ 'APP.CONCIERGE.DIRECTORY_ONSITE_ONLY' | translate }}
            </label>
            <div class="w-2 flex-1"></div>
            <searchbar
                class="mr-2"
                (modelChange)="setSearch($event)"
            ></searchbar>
        </div>
    `,
    imports: [
        SearchbarComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        TranslatePipe,
    ],
})
export class StaffTopbarComponent extends AsyncHandler implements OnInit {
    private _state = inject(StaffStateService);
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
    /** Set filters */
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
                        if (!level) {
                            return;
                        }
                        // Setting the same building again reapplies its settings
                        if (level.parent_id !== this._org.building?.id) {
                            this._org.building = this._org.buildings.find(
                                (bld) => bld.id === level.parent_id,
                            );
                        }
                        this.zones.set(zones);
                    }
                }
            }),
        );
        this.setSearch('');
    }
}
