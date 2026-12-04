import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { AsyncHandler, Identity, OrganisationService } from '@placeos/common';
import {
    FormFieldComponent,
    OptionComponent,
    SelectComponent,
    SelectTriggerDirective,
    TranslatePipe,
} from '@placeos/components';
import { EventsStateService } from '../day-view/events-state.service';
import { queryParamsWriter } from '../ui/page-transitions';
import { SearchbarComponent } from '../ui/searchbar.component';
import { sameZones } from '../ui/zone-persistence';

@Component({
    selector: 'facilities-topbar',
    template: `
        <div
            class="border-base-200 bg-base-100 flex h-20 items-center space-x-2 border-b px-4"
        >
            <app-form-field>
                <app-select
                    multiple
                    [ngModel]="zones()"
                    (ngModelChange)="updateZones($event)"
                    [placeholder]="'COMMON.LEVEL_ALL' | translate"
                >
                    @for (level of levels(); track level) {
                        <app-option [value]="level.id">
                            {{ level.display_name || level.name }}
                        </app-option>
                    }
                </app-select>
            </app-form-field>
            <app-form-field>
                <app-select
                    multiple
                    [ngModel]="type_list()"
                    (ngModelChange)="updateTypes($event)"
                    placeholder="No Events"
                >
                    <app-select-trigger>Legend</app-select-trigger>
                    @for (type of types; track type) {
                        <app-option [value]="type.id">
                            {{ type.name }}
                        </app-option>
                    }
                </app-select>
            </app-form-field>
            <div class="flex-full"></div>
            <searchbar class="mr-2"></searchbar>
        </div>
    `,
    styles: [
        `
            .flex-full {
                flex: 1;
                width: 0.5em;
            }

            app-form-field {
                height: 3.25em;
                width: 8em;
                margin-left: 1em;
            }
        `,
    ],
    imports: [
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        SelectTriggerDirective,
        SearchbarComponent,
        FormsModule,
        TranslatePipe,
    ],
})
export class FacilitiesTopbarComponent extends AsyncHandler implements OnInit {
    private _state = inject(EventsStateService);
    private _org = inject(OrganisationService);
    private _route = inject(ActivatedRoute);
    /** Writes filters to the URL after the page transition */
    private readonly _setQueryParams = queryParamsWriter();

    private readonly _ready = signal(false);
    private readonly _query_params = toSignal(this._route.queryParamMap);

    /** List of selected levels */
    public readonly zones = signal<string[]>([]);

    public readonly types: Identity[] = [
        { id: 'internal', name: 'Internal' },
        { id: 'external', name: 'External' },
        { id: 'cancelled', name: 'Cancelled' },
    ];
    /** List of selected types */
    public readonly type_list = signal(this.types.map((i) => `${i.id}`));
    /** Set filtered date */
    public readonly setDate = (d) => this._state.setDate(d);
    /** List of levels for the active building */
    public readonly levels = this._org.active_levels;
    /** List of levels for the active building */
    public readonly updateZones = (z) => {
        this.zones.set(z);
        this._setQueryParams({ zone_ids: z.join(',') });
        this._state.setZones(z);
    };
    /** List of levels for the active building */
    public readonly updateTypes = (types) => {
        this.type_list.set(types);
        this._state.setFilters({
            hide_type: this.types.reduce((list, item) => {
                !types.includes(item.id) ? list.push(item) : '';
                return list;
            }, []),
        });
    };

    constructor() {
        super();
        effect(() => {
            if (!this._ready()) return;
            const params = this._query_params();
            if (!params?.has('zone_ids')) return;
            const zones = (params.get('zone_ids') || '')
                .split(',')
                .filter(Boolean);
            if (!zones.length) return;
            const level = this._org.levelWithID(zones);
            if (!level) return;
            // Setting the same building again reapplies its settings
            if (level.parent_id !== this._org.building?.id) {
                this._org.building = this._org.buildings.find(
                    (bld) => bld.id === level.parent_id,
                );
            }
            this.zones.set(zones);
        });
        effect(() => {
            if (!this._ready()) return;
            const levels = this.levels();
            if (!levels.length) return;
            const zones = this.zones().filter((zone) =>
                levels.find((lvl) => lvl.id === zone),
            );
            if (!zones.length) {
                zones.push(levels[0].id);
            }
            if (sameZones(zones, this.zones())) return;
            this.updateZones(zones);
        });
    }

    public async ngOnInit() {
        await this._org.waitUntilInitialised();
        this._ready.set(true);
        this.updateTypes(this.type_list());
    }
}
