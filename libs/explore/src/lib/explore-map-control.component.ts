import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AsyncHandler } from '@placeos/common';

import { FormsModule } from '@angular/forms';
import { Building, BuildingLevel, OrganisationService } from '@placeos/common';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { ExploreStateService } from './explore-state.service';

@Component({
    selector: 'explore-map-controls',
    template: `
        <div class="flex w-full space-x-2">
            @if (buildings().length > 1) {
                <app-form-field
                    overlay
                    buildings
                    class="no-subscript min-w-42 flex-1"
                    has-bld="true"
                >
                    <app-select
                        placeholder="Select Building..."
                        [ngModel]="building()"
                        [compareWith]="compareZones"
                        (ngModelChange)="setBuilding($event)"
                    >
                        @for (bld of buildings(); track bld.id) {
                            <app-option [value]="bld">
                                {{ bld.display_name || bld.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            }
            @if (levels().length) {
                <app-form-field
                    overlay
                    levels
                    class="no-subscript min-w-41 flex-1"
                    [attr.has-bld]="buildings().length > 1"
                >
                    <app-select
                        placeholder="Select Level..."
                        [ngModel]="level()"
                        [compareWith]="compareZones"
                        (ngModelChange)="setLevel($event)"
                    >
                        @for (lvl of levels(); track lvl.id) {
                            <app-option [value]="lvl">
                                {{ lvl.display_name || lvl.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            }
        </div>
    `,
    styles: [
        `
            app-form-field[has-bld='true'] {
                max-width: calc(50vw - 2.5rem);
            }

            :host[full] app-form-field {
                max-width: calc(50% - 2.5rem);
            }
        `,
    ],
    imports: [
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
    ],
})
export class ExploreMapControlComponent extends AsyncHandler implements OnInit {
    private _org = inject(OrganisationService);
    private _state = inject(ExploreStateService);
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);

    /** List of available buildings */
    public readonly buildings = this._org.active_buildings;
    /** Currently active building */
    public readonly building = this._org.active_building;
    /** List of available levels */
    public readonly levels = this._org.active_levels;
    /** Currently active level */
    public readonly level = this._state.level;
    /** Set the currently active level */
    public readonly setLevel = (lvl: BuildingLevel) => {
        this._state.setFeatures('_located', []);
        this.timeout(
            'set_level',
            () =>
                this._router.navigate([], {
                    relativeTo: this._route,
                    queryParams: { zone: lvl.id },
                }),
            201,
        );
    };
    /** Match zones across separately loaded option and selection objects. */
    public readonly compareZones = (
        first: Building | BuildingLevel | null,
        second: Building | BuildingLevel | null,
    ) => first?.id === second?.id;

    /** Keep the active building's loaded bindings when it is selected again. */
    public readonly setBuilding = (bld: Building) => {
        if (bld?.id === this.building()?.id) return;
        this._org.building = bld;
    };

    constructor() {
        super();
    }

    public async ngOnInit() {
        await this._org.waitUntilInitialised();
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) =>
                params.has('zone')
                    ? this._state.setLevel(params.get('zone'))
                    : '',
            ),
        );
    }
}
