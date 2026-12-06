import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    AsyncHandler,
    MapElementBounds,
    OrganisationService,
    ViewerFeature,
    ViewerStyles,
} from '@placeos/common';
import {
    DialogCloseDirective,
    DialogTitleDirective,
    FormFieldComponent,
    IconComponent,
    InteractiveMapComponent,
    OptionComponent,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import { type Asset } from '@placeos/ts-client';
import { ExploreParkingInfoComponent } from 'libs/explore/src/lib/explore-parking-info.component';
import { DEFAULT_COLOURS } from 'libs/explore/src/lib/explore-spaces.service';
import { mapLocationFromClick } from './parking-assign-space-modal.component';
import { bayLabel } from './parking-blockout.utilities';

export interface ParkingBlockoutMapData {
    /** Bays that the user can pick */
    spaces: Asset[];
    /** Number of clashing bookings of each bay, by bay ID */
    counts: Record<string, number>;
    /** ID of the bay that is selected now */
    selected?: string;
}

/**
 * Pick a bay for a blockout on the map. Bays with no bookings in the period
 * are green and other bays are red. Closes with the ID of the picked bay.
 */
@Component({
    selector: 'parking-blockout-map-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 mx-auto mt-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm px-4 py-2"
        >
            <h2 appDialogTitle class="text-xl font-medium">
                {{ 'APP.CONCIERGE.PARKING_BLOCKOUT_MAP_TITLE' | translate }}
            </h2>
            <button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        <main
            class="flex h-[75vh] w-[80vw] max-w-[calc(100vw-2rem)] flex-col gap-2 p-2 sm:max-w-5xl"
        >
            <div class="flex flex-wrap gap-2">
                <app-form-field class="no-subscript w-56">
                    <app-select
                        [ngModel]="building_id()"
                        (ngModelChange)="selectBuilding($event)"
                        [attr.aria-label]="'COMMON.BUILDING_SELECT' | translate"
                    >
                        @for (bld of buildings; track bld.id) {
                            <app-option [value]="bld.id">
                                {{ bld.display_name || bld.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
                <app-form-field class="no-subscript w-56">
                    <app-select
                        [ngModel]="level_id()"
                        (ngModelChange)="level_id.set($event)"
                        [attr.aria-label]="'COMMON.LEVEL_SELECT' | translate"
                    >
                        @for (lvl of levels(); track lvl.id) {
                            <app-option [value]="lvl.id">
                                {{ lvl.display_name || lvl.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            </div>
            <div class="bg-base-200 relative flex-1 rounded-lg">
                <interactive-map
                    [src]="map_url()"
                    [styles]="map_styles()"
                    [features]="map_features()"
                    [actions]="map_actions"
                    [options]="{ controls: true }"
                    [focus]="selected_space()?.map_id || ''"
                    (mapInfo)="map_info.set($any($event))"
                ></interactive-map>
            </div>
            <footer class="flex items-center gap-2">
                <div class="flex-1" data-testid="blockout-map-selected">
                    @if (selected_space(); as space) {
                        {{ space_label(space) }}
                        @if (counts[space.id]) {
                            <span class="blockout-clash">
                                ({{
                                    'APP.CONCIERGE.PARKING_BLOCKOUT_BOOKING_COUNT'
                                        | translate
                                            : { count: counts[space.id] }
                                            : counts[space.id]
                                }})
                            </span>
                        }
                    } @else {
                        <span class="opacity-70">
                            {{
                                'APP.CONCIERGE.PARKING_BLOCKOUT_MAP_HINT'
                                    | translate
                            }}
                        </span>
                    }
                </div>
                <button btn ripple class="inverse w-32" appDialogClose>
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="w-32"
                    [disabled]="!selected_space()"
                    (click)="confirm()"
                >
                    {{
                        'APP.CONCIERGE.PARKING_BLOCKOUT_MAP_SELECT' | translate
                    }}
                </button>
            </footer>
        </main>
    `,
    styles: [
        `
            .blockout-clash {
                color: color-mix(
                    in oklab,
                    var(--error) 70%,
                    var(--base-content)
                );
            }
        `,
    ],
    imports: [
        FormsModule,
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        IconComponent,
        InteractiveMapComponent,
        TranslatePipe,
    ],
})
export class ParkingBlockoutMapModalComponent extends AsyncHandler {
    private _data = inject<ParkingBlockoutMapData>(DIALOG_DATA);
    private _dialog_ref = inject<DialogRef<string>>(DialogRef);
    private _org = inject(OrganisationService);

    public readonly counts = this._data.counts;
    public readonly space_label = bayLabel;
    public readonly map_info = signal<Record<string, MapElementBounds>>({});
    public readonly selected_id = signal(this._data.selected || '');

    /** Parking levels that have bays to pick */
    private readonly _parking_levels = (() => {
        const level_ids = new Set(this._data.spaces.map((s) => s.zone_id));
        return this._org.levels.filter(
            (lvl) => lvl.tags.includes('parking') && level_ids.has(lvl.id),
        );
    })();
    /** Buildings that have parking levels */
    public readonly buildings = (() => {
        const ids = new Set(this._parking_levels.map((lvl) => lvl.parent_id));
        return this._org.buildings.filter((bld) => ids.has(bld.id));
    })();

    private readonly _start_level =
        this._parking_levels.find(
            (lvl) =>
                lvl.id ===
                this._data.spaces.find((s) => s.id === this._data.selected)
                    ?.zone_id,
        ) || this._parking_levels[0];

    public readonly building_id = signal(this._start_level?.parent_id || '');
    public readonly level_id = signal(this._start_level?.id || '');
    /** Parking levels of the selected building. Other levels do not show. */
    public readonly levels = computed(() =>
        this._parking_levels.filter(
            (lvl) => lvl.parent_id === this.building_id(),
        ),
    );
    public readonly map_url = computed(
        () =>
            this._parking_levels.find((lvl) => lvl.id === this.level_id())
                ?.map_id || '',
    );
    private readonly _level_spaces = computed(() =>
        this._data.spaces.filter((s) => s.zone_id === this.level_id()),
    );
    public readonly selected_space = computed(() =>
        this._data.spaces.find((s) => s.id === this.selected_id()),
    );

    public readonly map_styles = computed(() => {
        const styles: ViewerStyles = {};
        for (const space of this._level_spaces()) {
            const colour =
                space.id === this.selected_id()
                    ? DEFAULT_COLOURS.pending
                    : this.counts[space.id]
                      ? DEFAULT_COLOURS.busy
                      : DEFAULT_COLOURS.free;
            styles[`#${space.map_id || space.id}`] = {
                fill: colour,
                opacity: 0.6,
            };
        }
        return styles;
    });

    public readonly map_features = computed(() =>
        this._level_spaces().map(
            (space): ViewerFeature => ({
                location: space.map_id || space.id,
                content: ExploreParkingInfoComponent,
                z_index: 20,
                hover: true,
                data: {
                    ...space,
                    name: bayLabel(space),
                    user: '',
                    plate_number: '',
                    status: this.counts[space.id] ? 'busy' : 'free',
                },
            }),
        ),
    );

    public readonly map_actions = [
        {
            id: '*',
            action: 'click',
            callback: (e: unknown, p: unknown) => this._onMapClick(p || e),
        },
    ];

    public selectBuilding(id: string) {
        this.building_id.set(id);
        this.level_id.set(this.levels()[0]?.id || '');
    }

    public confirm() {
        const id = this.selected_id();
        if (id) this._dialog_ref.close(id);
    }

    private _onMapClick(e: unknown) {
        // Map events run outside the change detection of the dialog
        this.timeout('map_click', () => {
            const id = mapLocationFromClick(e, this.map_info());
            const space = this._level_spaces().find(
                (s) => s.id === id || s.map_id === id,
            );
            if (space) this.selected_id.set(space.id);
        });
    }
}
