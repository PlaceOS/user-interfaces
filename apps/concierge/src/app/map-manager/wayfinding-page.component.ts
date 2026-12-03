import { Dialog } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    inject,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {
    BuildingLevel,
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
    ViewerFeature,
} from '@placeos/common';
import {
    directionIcon,
    directionTexts,
    FormFieldComponent,
    IconComponent,
    InteractiveMapComponent,
    openConfirmModal,
    OptionComponent,
    OutdoorMapComponent,
    OutdoorMapEdit,
    OutdoorMapOverlay,
    SelectComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { CounterComponent } from '@placeos/form-fields';
import { collectProtectedIds } from '@placeos/map-editor';
import {
    fitsMap,
    generateGrid,
    LevelNavData,
    loadBuildingNav,
    mapCorners,
    MapPlacement,
    MapSize,
    MAX_NAME_LENGTH,
    MAX_POINTS,
    NavBuilding,
    NavGrid,
    NavLevel,
    NavPoint,
    NavPointKind,
    NavPosition,
    parseLatLng,
    parsePlacement,
    POINT_KINDS,
    Route,
    routeDirections,
    saveLevelNav,
    WAYFINDING_VERSION,
} from '@placeos/wayfinding';
import { HasUnsavedChanges } from '../ui/unsaved-changes.guard';
import { MapManagementService } from './map-management.service';
import { guessFloor, readWayfindingMap, WayfindingMap } from './wayfinding-map';
import {
    POINT_ICONS,
    WayfindingOverlayComponent,
    WayfindingOverlayHost,
    WayfindingTool,
} from './wayfinding-overlay.component';

interface ToolOption {
    id: WayfindingTool;
    icon: string;
    /** Locale key of the name */
    name: string;
}

const TOOLS: readonly ToolOption[] = [
    { id: 'pan', icon: 'pan_tool', name: 'APP.CONCIERGE.WAYFINDING_TOOL_PAN' },
    {
        id: 'walkable',
        icon: 'brush',
        name: 'APP.CONCIERGE.WAYFINDING_TOOL_WALKABLE',
    },
    {
        id: 'blocked',
        icon: 'block',
        name: 'APP.CONCIERGE.WAYFINDING_TOOL_BLOCKED',
    },
    {
        id: 'block-area',
        icon: 'format_color_fill',
        name: 'APP.CONCIERGE.WAYFINDING_TOOL_BLOCK_AREA',
    },
    {
        id: 'point',
        icon: 'add_location_alt',
        name: 'APP.CONCIERGE.WAYFINDING_TOOL_POINT',
    },
    {
        id: 'route',
        icon: 'route',
        name: 'APP.CONCIERGE.WAYFINDING_TOOL_ROUTE',
    },
    {
        id: 'evacuate',
        icon: 'emergency',
        name: 'APP.CONCIERGE.WAYFINDING_TOOL_EVACUATE',
    },
];

/** Most changes that Undo can take back */
const MAX_UNDO = 20;

/** State of the editor that Undo puts back */
interface EditorSnapshot {
    grid: NavGrid | null;
    points: readonly NavPoint[];
    floor: number;
    width_m: number;
    /** URL of the map that the grid was made from */
    grid_map: string;
    geo: MapPlacement | null;
}

/** Locale key of the name of each kind of point */
const KIND_NAMES: Readonly<Record<NavPointKind, string>> = {
    exit: 'APP.CONCIERGE.WAYFINDING_KIND_EXIT',
    'fire-exit': 'APP.CONCIERGE.WAYFINDING_KIND_FIRE_EXIT',
    lift: 'APP.CONCIERGE.WAYFINDING_KIND_LIFT',
    stairs: 'APP.CONCIERGE.WAYFINDING_KIND_STAIRS',
};

/**
 * Editor of the wayfinding data of one level: the walkable grid, the exits,
 * lifts and stairs, and previews of routes and evacuation routes.
 */
@Component({
    selector: '[app-wayfinding-page]',
    host: {
        class: 'bg-base-100 flex h-full w-full flex-col',
        '(window:beforeunload)': 'onBeforeUnload($event)',
        '(window:keydown.control.z)': 'onUndoKey($event)',
        '(window:keydown.meta.z)': 'onUndoKey($event)',
    },
    template: `
        <header
            class="border-base-300 bg-base-100 flex min-h-16 flex-none flex-wrap items-center gap-x-3 gap-y-1 border-b py-2 pr-4 pl-2"
        >
            <a
                icon
                ripple
                routerLink="/map-management"
                [appTooltip]="'APP.CONCIERGE.MAPS_BACK' | translate"
                [attr.aria-label]="'APP.CONCIERGE.MAPS_BACK' | translate"
            >
                <icon>arrow_back</icon>
            </a>
            <div class="flex min-w-0 flex-col gap-0.5">
                <h1 class="truncate text-lg leading-6 font-medium">
                    {{ level()?.display_name || level()?.name || level_id() }}
                </h1>
                <div class="truncate text-xs leading-4 opacity-70">
                    @if (building()) {
                        {{ building()?.display_name || building()?.name }}
                        &middot;
                    }
                    {{ 'APP.CONCIERGE.WAYFINDING_SUBTITLE' | translate }}
                </div>
            </div>
            @if (ready()) {
                <div class="ml-auto flex items-center gap-2">
                    <p
                        class="mr-2 flex items-center gap-1.5 text-sm"
                        role="status"
                        aria-live="polite"
                    >
                        <span
                            class="size-2 rounded-full"
                            [class.bg-warning]="unsaved()"
                            [class.bg-success]="!unsaved()"
                            aria-hidden="true"
                        ></span>
                        {{
                            (unsaved()
                                ? 'APP.CONCIERGE.MAPS_3D_UNSAVED'
                                : 'APP.CONCIERGE.MAPS_3D_SAVED_STATE'
                            ) | translate
                        }}
                    </p>
                    <button
                        icon
                        default
                        ripple
                        undo
                        [disabled]="!can_undo() || saving()"
                        (click)="undo()"
                        [appTooltip]="
                            'APP.CONCIERGE.WAYFINDING_UNDO' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.WAYFINDING_UNDO' | translate
                        "
                    >
                        <icon>undo</icon>
                    </button>
                    <button
                        icon
                        default
                        error
                        ripple
                        discard
                        [disabled]="!unsaved() || saving()"
                        (click)="discard()"
                        [appTooltip]="'APP.CONCIERGE.MAPS_DISCARD' | translate"
                        [attr.aria-label]="
                            'APP.CONCIERGE.MAPS_DISCARD' | translate
                        "
                    >
                        <icon>delete</icon>
                    </button>
                    <button
                        icon
                        default
                        ripple
                        save
                        [disabled]="!unsaved() || !grid() || saving()"
                        (click)="save()"
                        [appTooltip]="'COMMON.SAVE' | translate"
                        [attr.aria-label]="'COMMON.SAVE' | translate"
                    >
                        @if (saving()) {
                            <app-spinner [diameter]="20" />
                        } @else {
                            <icon>save</icon>
                        }
                    </button>
                </div>
            }
        </header>
        @if (error()) {
            <div
                class="border-error/30 bg-error/10 mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center rounded border p-8 text-center"
            >
                <icon class="text-error text-4xl">error</icon>
                <p class="mt-2">{{ error() }}</p>
            </div>
        } @else {
            <div class="flex min-h-0 flex-1 flex-col-reverse md:flex-row">
                <aside
                    class="border-base-300 bg-base-100 flex max-h-[50%] min-h-0 w-full flex-none flex-col overflow-y-auto border-t text-sm md:max-h-none md:w-80 md:border-t-0 md:border-r"
                >
                    @if (ready()) {
                        <section class="border-base-300 border-b p-4">
                            <h2 class="mb-2 font-medium">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_AREA' | translate
                                }}
                            </h2>
                            <button
                                btn
                                ripple
                                generate
                                class="w-full"
                                (click)="generate()"
                            >
                                <div class="flex items-center gap-2">
                                    <icon>auto_fix_high</icon>
                                    {{
                                        (grid()
                                            ? 'APP.CONCIERGE.WAYFINDING_REGENERATE'
                                            : 'APP.CONCIERGE.WAYFINDING_GENERATE'
                                        ) | translate
                                    }}
                                </div>
                            </button>
                            <p class="mt-2 text-xs leading-4 opacity-70">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_AREA_HINT'
                                        | translate
                                }}
                            </p>
                            @if (map_changed()) {
                                <p
                                    map-changed
                                    role="alert"
                                    class="text-warning mt-2 flex items-start gap-2 text-xs leading-4"
                                >
                                    <icon class="flex-none text-base"
                                        >warning</icon
                                    >
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_MAP_CHANGED'
                                            | translate
                                    }}
                                </p>
                            }
                            <div
                                class="mt-3 flex items-center justify-between gap-2"
                            >
                                <label for="wayfinding-width" class="min-w-0">{{
                                    'APP.CONCIERGE.MAPS_3D_WIDTH' | translate
                                }}</label>
                                <a-counter
                                    [compact]="true"
                                    name="map-width"
                                    input_id="wayfinding-width"
                                    class="w-32 flex-none"
                                    [min]="1"
                                    [max]="10000"
                                    [step]="0.01"
                                    [render_fn]="metres"
                                    [ngModel]="width_m()"
                                    (ngModelChange)="setWidth($event)"
                                />
                            </div>
                            <div
                                class="mt-2 flex items-center justify-between gap-2"
                            >
                                <label for="wayfinding-floor" class="min-w-0">{{
                                    'APP.CONCIERGE.WAYFINDING_FLOOR' | translate
                                }}</label>
                                <a-counter
                                    [compact]="true"
                                    name="floor"
                                    input_id="wayfinding-floor"
                                    class="w-32 flex-none"
                                    [min]="-100"
                                    [max]="300"
                                    [ngModel]="floor()"
                                    (ngModelChange)="setFloor($event)"
                                />
                            </div>
                            <p class="mt-2 text-xs leading-4 opacity-70">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_FLOOR_HINT'
                                        | translate
                                }}
                            </p>
                        </section>
                        <section class="border-base-300 border-b p-4">
                            <h2 class="mb-2 font-medium" id="wayfinding-tools">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_TOOLS' | translate
                                }}
                            </h2>
                            <div
                                role="radiogroup"
                                aria-labelledby="wayfinding-tools"
                                class="grid grid-cols-7 gap-1"
                            >
                                @for (option of tools; track option.id) {
                                    <button
                                        icon
                                        ripple
                                        role="radio"
                                        [attr.tool]="option.id"
                                        [attr.aria-checked]="
                                            tool() === option.id
                                        "
                                        [class.selected-tool]="
                                            tool() === option.id
                                        "
                                        [disabled]="
                                            !grid() && option.id !== 'pan'
                                        "
                                        [appTooltip]="option.name | translate"
                                        [attr.aria-label]="
                                            option.name | translate
                                        "
                                        (click)="setTool(option.id)"
                                    >
                                        <icon>{{ option.icon }}</icon>
                                    </button>
                                }
                            </div>
                            <p class="mt-2 text-xs leading-4 opacity-70">
                                {{ tool_hint() | translate }}
                            </p>
                            @if (
                                tool() === 'walkable' || tool() === 'blocked'
                            ) {
                                <label
                                    for="wayfinding-brush"
                                    class="mt-3 flex items-center justify-between gap-2"
                                >
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_BRUSH'
                                            | translate
                                    }}
                                    <span>{{ metres(brush_m()) }}</span>
                                </label>
                                <input
                                    id="wayfinding-brush"
                                    type="range"
                                    class="w-full"
                                    min="0.25"
                                    max="3"
                                    step="0.25"
                                    [ngModel]="brush_m()"
                                    (ngModelChange)="brush_m.set(+$event)"
                                />
                            }
                            @if (tool() === 'point') {
                                <app-form-field class="no-subscript mt-3">
                                    <app-select
                                        name="point-kind"
                                        [attr.aria-label]="
                                            'APP.CONCIERGE.WAYFINDING_TOOL_POINT'
                                                | translate
                                        "
                                        [ngModel]="point_kind()"
                                        (ngModelChange)="point_kind.set($event)"
                                    >
                                        @for (kind of kinds; track kind) {
                                            <app-option [value]="kind">
                                                {{
                                                    kind_names[kind] | translate
                                                }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            }
                            @if (tool() === 'route') {
                                <label
                                    id="wayfinding-destination-label"
                                    class="mt-3 block"
                                    >{{
                                        'APP.CONCIERGE.WAYFINDING_DESTINATION'
                                            | translate
                                    }}</label
                                >
                                <app-form-field class="no-subscript">
                                    <app-select
                                        id="wayfinding-destination"
                                        aria-labelledby="wayfinding-destination-label"
                                        name="destination"
                                        [placeholder]="
                                            'APP.CONCIERGE.WAYFINDING_THIS_LEVEL'
                                                | translate
                                        "
                                        [ngModel]="destination_level()"
                                        (ngModelChange)="
                                            destination_level.set($event);
                                            clearPreview()
                                        "
                                    >
                                        <app-option value="">{{
                                            'APP.CONCIERGE.WAYFINDING_THIS_LEVEL'
                                                | translate
                                        }}</app-option>
                                        @for (
                                            item of other_levels();
                                            track item.id
                                        ) {
                                            <app-option [value]="item.id">{{
                                                item.display_name || item.name
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                                <label class="mt-2 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="avoid-stairs"
                                        [ngModel]="avoid_stairs()"
                                        (ngModelChange)="
                                            avoid_stairs.set($event);
                                            clearPreview()
                                        "
                                    />
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_AVOID_STAIRS'
                                            | translate
                                    }}
                                </label>
                            }
                        </section>
                        @if (preview_text()) {
                            <section
                                preview
                                class="border-base-300 border-b p-4"
                                aria-live="polite"
                            >
                                <h2 class="mb-2 font-medium">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_PREVIEW'
                                            | translate
                                    }}
                                </h2>
                                <p class="mb-2">{{ preview_text() }}</p>
                                <ol class="flex flex-col gap-1.5">
                                    @for (step of steps(); track $index) {
                                        <li class="flex items-start gap-2">
                                            <icon class="text-lg opacity-70">{{
                                                step.icon
                                            }}</icon>
                                            <span class="pt-0.5">{{
                                                step.text
                                            }}</span>
                                        </li>
                                    }
                                </ol>
                            </section>
                        }
                        <section place class="border-base-300 border-b p-4">
                            <h2 class="mb-2 font-medium">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_PLACE' | translate
                                }}
                            </h2>
                            <p class="mb-3 text-xs leading-4 opacity-70">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_PLACE_HINT'
                                        | translate
                                }}
                            </p>
                            @for (field of geo_fields; track field.id) {
                                <label
                                    class="mt-2 block"
                                    [for]="'wayfinding-' + field.id"
                                    >{{ field.name | translate }}</label
                                >
                                <app-form-field class="no-subscript">
                                    <!-- Typing marks the page as changed. The value is kept when the field changes. An empty or out of range value is not kept, so the field shows the kept value again on blur, and an out of range value shows an error. -->
                                    <input
                                        #geo_input
                                        type="number"
                                        [id]="'wayfinding-' + field.id"
                                        [name]="'geo-' + field.id"
                                        [step]="field.step"
                                        [min]="field.min"
                                        [max]="field.max"
                                        [value]="geo()?.[field.id] ?? ''"
                                        [attr.aria-invalid]="
                                            geo_error() === field.id || null
                                        "
                                        [attr.aria-describedby]="
                                            geo_error() === field.id
                                                ? 'wayfinding-' +
                                                  field.id +
                                                  '-error'
                                                : null
                                        "
                                        (input)="geo_typing.set(true)"
                                        (change)="
                                            setGeo(field.id, geo_input.value)
                                        "
                                        (blur)="
                                            geo_input.value =
                                                '' + (geo()?.[field.id] ?? '')
                                        "
                                    />
                                </app-form-field>
                                @if (geo_error() === field.id) {
                                    <p
                                        role="alert"
                                        class="text-error mt-1 text-xs"
                                        [id]="
                                            'wayfinding-' + field.id + '-error'
                                        "
                                    >
                                        {{
                                            'APP.CONCIERGE.WAYFINDING_GEO_RANGE'
                                                | translate
                                                    : {
                                                          min: field.min,
                                                          max: field.max,
                                                      }
                                        }}
                                    </p>
                                }
                            }
                            <div class="mt-3 flex flex-wrap gap-2">
                                @if (building_centre()) {
                                    <button
                                        btn
                                        ripple
                                        use-building-location
                                        class="inverse flex-1"
                                        (click)="useBuildingLocation()"
                                    >
                                        {{
                                            'APP.CONCIERGE.WAYFINDING_USE_BUILDING_LOCATION'
                                                | translate
                                        }}
                                    </button>
                                }
                                @if (geo()) {
                                    <button
                                        btn
                                        ripple
                                        clear-place
                                        class="inverse"
                                        (click)="clearGeo()"
                                    >
                                        {{ 'COMMON.CLEAR' | translate }}
                                    </button>
                                }
                            </div>
                            @if (world_size()) {
                                <label class="mt-3 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        role="switch"
                                        name="world-map"
                                        [ngModel]="world_map()"
                                        (ngModelChange)="world_map.set($event)"
                                    />
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_SHOW_WORLD_MAP'
                                            | translate
                                    }}
                                </label>
                            }
                            @if (world_map() && world_size()) {
                                <p class="mt-3 text-xs leading-4 opacity-70">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_DRAG_HINT'
                                            | translate
                                    }}
                                </p>
                                <button
                                    btn
                                    ripple
                                    place-at-centre
                                    class="inverse mt-2 w-full"
                                    (click)="placeAtMapCentre()"
                                >
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_PLACE_AT_CENTRE'
                                            | translate
                                    }}
                                </button>
                            }
                        </section>
                        <section class="p-4">
                            <h2 class="mb-2 font-medium">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_POINTS'
                                        | translate
                                }}
                            </h2>
                            @if (!points().length) {
                                <p class="text-xs leading-4 opacity-70">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_POINTS_EMPTY'
                                            | translate
                                    }}
                                </p>
                            }
                            <ul class="flex flex-col gap-1">
                                @for (point of points(); track point.id) {
                                    <li
                                        class="hover:bg-base-200 flex items-center gap-1 rounded p-1"
                                        [class.selected-row]="
                                            selected_point() === point.id
                                        "
                                        (click)="selected_point.set(point.id)"
                                    >
                                        <icon
                                            class="flex-none text-xl"
                                            [class.text-error]="
                                                point.kind === 'fire-exit'
                                            "
                                            [appTooltip]="
                                                kind_names[point.kind]
                                                    | translate
                                            "
                                            >{{ icons[point.kind] }}</icon
                                        >
                                        <app-form-field
                                            class="no-subscript min-w-0 flex-1"
                                        >
                                            <input
                                                [name]="'name-' + point.id"
                                                [attr.aria-label]="
                                                    'APP.CONCIERGE.WAYFINDING_POINT_NAME'
                                                        | translate
                                                "
                                                [maxlength]="max_name"
                                                [ngModel]="point.name"
                                                (ngModelChange)="
                                                    renamePoint(
                                                        point.id,
                                                        $event
                                                    )
                                                "
                                            />
                                        </app-form-field>
                                        @if (isolated().has(point.id)) {
                                            <icon
                                                isolated-point
                                                class="text-warning flex-none text-xl"
                                                [appTooltip]="
                                                    'APP.CONCIERGE.WAYFINDING_POINT_ISOLATED'
                                                        | translate
                                                "
                                                [label]="
                                                    'APP.CONCIERGE.WAYFINDING_POINT_ISOLATED'
                                                        | translate
                                                "
                                                >warning</icon
                                            >
                                        }
                                        <button
                                            icon
                                            ripple
                                            remove-point
                                            [appTooltip]="
                                                'COMMON.REMOVE' | translate
                                            "
                                            [attr.aria-label]="
                                                'COMMON.REMOVE' | translate
                                            "
                                            (click)="removePoint(point.id)"
                                        >
                                            <icon>close</icon>
                                        </button>
                                    </li>
                                }
                            </ul>
                            @if (has_connectors()) {
                                <p class="mt-2 text-xs leading-4 opacity-70">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_CONNECT_HINT'
                                            | translate
                                    }}
                                </p>
                            }
                        </section>
                    }
                </aside>
                <div class="bg-base-200 relative min-h-0 flex-1">
                    @if (world_map() && world_size()) {
                        <outdoor-map
                            class="absolute inset-0"
                            fit="once"
                            [overlays]="world_overlays()"
                            [edit]="world_edit()"
                            (placementChange)="placeOnWorldMap($event)"
                        />
                    } @else if (level()?.map_id) {
                        <interactive-map
                            class="absolute inset-0"
                            [src]="level()?.map_id"
                            [features]="features()"
                            [options]="map_options()"
                        />
                    }
                    @if (loading()) {
                        <div
                            class="bg-base-100/60 absolute inset-0 flex flex-col items-center justify-center gap-2"
                        >
                            <app-spinner [diameter]="32" />
                            <p>{{ loading() }}</p>
                        </div>
                    }
                </div>
            </div>
        }
    `,
    styles: [
        `
            .selected-tool,
            .selected-row {
                background-color: color-mix(
                    in srgb,
                    var(--info) 18%,
                    transparent
                );
                box-shadow: inset 0 0 0 1px var(--info);
            }
        `,
    ],
    imports: [
        RouterModule,
        FormsModule,
        IconComponent,
        TranslatePipe,
        TooltipDirective,
        SpinnerComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        CounterComponent,
        InteractiveMapComponent,
        OutdoorMapComponent,
    ],
})
export class WayfindingPageComponent
    implements OnInit, HasUnsavedChanges, WayfindingOverlayHost
{
    private readonly _route = inject(ActivatedRoute);
    private readonly _org = inject(OrganisationService);
    private readonly _dialog = inject(Dialog);
    private readonly _manager = inject(MapManagementService);

    private _map: WayfindingMap | null = null;
    /** Wayfinding data of the other levels of the building, for previews */
    private _others: NavLevel[] = [];
    private _saved: {
        grid: NavGrid | null;
        points: NavPoint[];
        floor: number;
        grid_map: string;
        geo: MapPlacement | null;
    } = { grid: null, points: [], floor: 0, grid_map: '', geo: null };
    private _last_paint: NavPosition | null = null;
    /** Older states, newest last */
    private _history: EditorSnapshot[] = [];
    /**
     * Key of the last change kept in the history. A change with the same key
     * joins it, so a drag or the letters typed in a name undo as one.
     */
    private _history_key = '';
    /** Counts presses on the map, to give each drag its own key */
    private _press = 0;
    private _route_start: NavPosition | null = null;

    public readonly tools = TOOLS;
    public readonly kinds = POINT_KINDS;
    public readonly kind_names = KIND_NAMES;
    public readonly icons = POINT_ICONS;
    public readonly max_name = MAX_NAME_LENGTH;
    public readonly metres = (value: number | null) =>
        value == null || `${value}` === '' ? '–' : `${+(+value).toFixed(2)} m`;

    /** Fields of the place of the map on the earth */
    public readonly geo_fields: readonly {
        id: keyof MapPlacement;
        name: string;
        step: number;
        min: number;
        max: number;
    }[] = [
        {
            id: 'lat',
            name: 'APP.CONCIERGE.WAYFINDING_LATITUDE',
            step: 0.000001,
            min: -90,
            max: 90,
        },
        {
            id: 'lng',
            name: 'APP.CONCIERGE.WAYFINDING_LONGITUDE',
            step: 0.000001,
            min: -180,
            max: 180,
        },
        {
            id: 'bearing',
            name: 'APP.CONCIERGE.WAYFINDING_BEARING',
            step: 0.1,
            min: -360,
            max: 360,
        },
    ];

    public readonly level_id = signal('');
    public readonly level = signal<BuildingLevel | null>(null);
    public readonly loading = signal('');
    public readonly error = signal('');
    public readonly ready = signal(false);
    public readonly saving = signal(false);
    public readonly dirty = signal(false);
    public readonly can_undo = signal(false);
    public readonly grid = signal<NavGrid | null>(null);
    /** URL of the map that the grid was made from. Only `generate` changes it. */
    public readonly grid_map = signal('');
    /** Whether the grid was made from a different map of the level */
    public readonly map_changed = computed(
        () => !!this.grid() && this.grid_map() !== (this.level()?.map_id || ''),
    );
    public readonly revision = signal(0);
    public readonly points = signal<readonly NavPoint[]>([]);
    public readonly floor = signal(0);
    /** Width of the map in metres, the scale of the grid */
    public readonly width_m = signal(0);
    /** Place of the map on the earth, or `null` to use the building location */
    public readonly geo = signal<MapPlacement | null>(null);
    /** A place field has a typed value that its `change` has not kept or rejected yet */
    public readonly geo_typing = signal(false);
    /** The place field whose last value was out of range */
    public readonly geo_error = signal<keyof MapPlacement | null>(null);
    /** Changes that are not saved, a value still being typed too */
    public readonly unsaved = computed(() => this.dirty() || this.geo_typing());
    /** Whether the map shows on the world map, to check its place */
    public readonly world_map = signal(false);
    public readonly selected_point = signal('');
    public readonly tool = signal<WayfindingTool>('pan');
    public readonly brush_m = signal(0.5);
    public readonly point_kind = signal<NavPointKind>('exit');
    /** Level a route preview goes to, or empty for a place on this level */
    public readonly destination_level = signal('');
    public readonly avoid_stairs = signal(false);
    public readonly marker = signal<NavPosition | null>(null);
    public readonly preview = signal<Route | null | undefined>(undefined);
    public readonly route_variant = signal<'route' | 'evacuation'>('route');

    public readonly building = computed(() =>
        this._manager.building(this.level() || undefined),
    );
    /** Location of the building, the place of maps that have none */
    public readonly building_centre = computed(() =>
        parseLatLng(this.building()?.location),
    );
    /** Size of the map of the level in metres, which the world map needs */
    public readonly world_size = computed<MapSize | null>(() => {
        // The map of the level loads before `_restore`, which counts a revision
        this.revision();
        const width_m = this.width_m();
        const view_box = this._map?.view_box;
        if (!this.level()?.map_id || !(width_m > 0) || !view_box?.width) {
            return null;
        }
        return {
            width_m,
            height_m: (width_m * view_box.height) / view_box.width,
        };
    });
    /** Place of the map that routes between buildings use */
    public readonly world_placement = computed<MapPlacement | null>(() => {
        const centre = this.building_centre();
        return this.geo() ?? (centre ? { ...centre, bearing: 0 } : null);
    });
    /** The map of the level on the world map, where routes between buildings put it */
    public readonly world_overlays = computed<OutdoorMapOverlay[]>(() => {
        const url = this.level()?.map_id;
        const size = this.world_size();
        const placement = this.world_placement();
        if (!url || !size || !placement) return [];
        return [
            { id: 'level', map_url: url, corners: mapCorners(size, placement) },
        ];
    });
    /** The map of the level to move and turn on the world map */
    public readonly world_edit = computed<OutdoorMapEdit | null>(() => {
        const size = this.world_size();
        const placement = this.world_placement();
        return size && placement
            ? { overlay_id: 'level', placement, size }
            : null;
    });
    private readonly _outdoor_map = viewChild(OutdoorMapComponent);
    public readonly other_levels = computed(() =>
        this._org
            .levelsForBuilding(this.building())
            .filter((item) => item.id !== this.level_id()),
    );
    /** IDs of the points that routes cannot reach from most of the level */
    public readonly isolated = computed<ReadonlySet<string>>(() => {
        this.revision();
        const grid = this.grid();
        if (!grid) return new Set();
        return new Set(
            this.points()
                .filter((point) => !grid.inMainArea(point))
                .map((point) => point.id),
        );
    });
    public readonly has_connectors = computed(() =>
        this.points().some(
            (point) => point.kind === 'lift' || point.kind === 'stairs',
        ),
    );
    /** Pan the map only with the pan tool, the others take the pointer */
    public readonly map_options = computed(() => ({
        controls: false,
        disable_pan: this.tool() !== 'pan',
    }));
    public readonly tool_hint = computed(
        () => `${TOOLS.find((item) => item.id === this.tool())?.name}_HINT`,
    );
    public readonly routes = computed(() =>
        (this.preview()?.legs || [])
            .filter((leg) => leg.level_id === this.level_id())
            .map((leg) => leg.points),
    );
    public readonly steps = computed(() => {
        const route = this.preview();
        if (!route) return [];
        const sizes = new Map(
            this._navLevels().map((item) => [item.id, item.data]),
        );
        const steps = routeDirections(route, sizes);
        const texts = directionTexts(
            steps,
            (id) => this._levelName(id),
            route.end_point?.name || '',
        );
        return steps.map((step, i) => ({
            icon: directionIcon(step),
            text: texts[i],
        }));
    });
    /** Summary of the route preview, or empty with no preview */
    public readonly preview_text = computed(() => {
        const route = this.preview();
        if (route === undefined) return '';
        if (route === null) return i18n('APP.CONCIERGE.WAYFINDING_NO_ROUTE');
        return i18n('APP.CONCIERGE.WAYFINDING_ROUTE_LENGTH', {
            distance: Math.round(route.distance_m),
        });
    });
    public readonly features = computed<ViewerFeature[]>(() => [
        {
            track_id: 'wayfinding-overlay',
            location: { x: 0, y: 0, w: 1, h: 1 },
            full_size: true,
            content: WayfindingOverlayComponent,
            z_index: 10,
            data: { host: this as WayfindingOverlayHost },
        },
    ]);

    public hasUnsavedChanges(): boolean {
        return this.unsaved();
    }

    public onBeforeUnload(event: BeforeUnloadEvent): void {
        if (this.unsaved()) event.preventDefault();
    }

    public async ngOnInit() {
        this.loading.set(i18n('APP.CONCIERGE.MAPS_LOADING'));
        this.level_id.set(this._route.snapshot.paramMap.get('level_id') || '');
        await this._org.waitUntilInitialised();
        const level = this._manager.level(this.level_id());
        if (!level) {
            this.loading.set('');
            return this.error.set(i18n('APP.CONCIERGE.MAPS_NO_LEVEL'));
        }
        this.level.set(level);
        if (!level.map_id) {
            this.loading.set('');
            return this.error.set(i18n('APP.CONCIERGE.MAPS_NO_MAP'));
        }
        try {
            await this._load(level);
            this.ready.set(true);
        } catch (error) {
            this.error.set(
                `${i18n('APP.CONCIERGE.MAPS_LOAD_ERROR')} ${errorText(error)}`,
            );
        } finally {
            this.loading.set('');
        }
    }

    private async _load(level: BuildingLevel) {
        const [text, bound, levels] = await Promise.all([
            this._manager.loadMapText(level),
            collectProtectedIds(this._manager.protectedIdSources(level)),
            loadBuildingNav(level.parent_id),
        ]);
        const ids = bound.ids();
        this._map = readWayfindingMap(
            text,
            {
                desk_ids: ids.filter((_) => _.kind === 'desk').map((_) => _.id),
                space_ids: ids
                    .filter((_) => _.kind === 'room')
                    .map((_) => _.id),
                area_ids: ids
                    .filter((_) => ['parking', 'poi'].includes(_.kind))
                    .map((_) => _.id),
            },
            ids.filter((_) => _.kind === 'parking').map((_) => _.id),
        );
        // As in Explore, other levels with a grid for an old map are not used
        this._others = levels.filter(
            (item) => item.id !== level.id && fitsMap(item),
        );
        const own = levels.find((item) => item.id === level.id);
        const grid = own ? NavGrid.fromData(own.data) : null;
        this._saved = {
            grid,
            points: own?.data.points || [],
            floor:
                own?.data.floor ?? guessFloor(level.display_name || level.name),
            // Data saved before the map URL was kept fits the current map
            grid_map: own?.data.map_id || level.map_id || '',
            geo: own?.data.geo ?? null,
        };
        this._restore();
    }

    /** Put back the state as last saved */
    private _restore() {
        this._history = [];
        this._history_key = '';
        this.can_undo.set(false);
        const { grid, points, floor, grid_map, geo } = this._saved;
        this.grid.set(grid ? copyGrid(grid) : null);
        this.grid_map.set(grid_map);
        this.geo.set(geo);
        this.points.set(points);
        this.floor.set(floor);
        const width_m =
            grid?.width_m ||
            (this._map ? this._map.view_box.width / this._map.unit : 0);
        // Centimetres are enough, and the field shows them
        this.width_m.set(Math.round(width_m * 100) / 100);
        this.revision.update((value) => value + 1);
        this.clearPreview();
        this.dirty.set(false);
        this.geo_typing.set(false);
        this.geo_error.set(null);
    }

    private _snapshot(): EditorSnapshot {
        const grid = this.grid();
        return {
            grid: grid ? copyGrid(grid) : null,
            points: this.points(),
            floor: this.floor(),
            width_m: this.width_m(),
            grid_map: this.grid_map(),
            geo: this.geo(),
        };
    }

    /** Keep a state for Undo, before a change */
    private _keep(snapshot: EditorSnapshot, key = '') {
        this._history_key = key;
        this._history.push(snapshot);
        if (this._history.length > MAX_UNDO) this._history.shift();
        this.can_undo.set(true);
    }

    /** Keep the current state for Undo, unless the change joins the last one */
    private _remember(key = '') {
        if (key && key === this._history_key) return;
        this._keep(this._snapshot(), key);
    }

    /** Put back the state before the last change */
    public undo() {
        const snapshot = this._history.pop();
        if (!snapshot) return;
        this._history_key = '';
        this.can_undo.set(this._history.length > 0);
        this.grid.set(snapshot.grid);
        this.points.set(snapshot.points);
        this.floor.set(snapshot.floor);
        this.width_m.set(snapshot.width_m);
        this.grid_map.set(snapshot.grid_map);
        this.geo.set(snapshot.geo);
        this.revision.update((value) => value + 1);
        this._changed();
    }

    /** Ctrl+Z or Cmd+Z, except in text fields, which have their own undo */
    public onUndoKey(event: Event) {
        const target = event.target as HTMLElement | null;
        if (target?.closest('input, textarea, [contenteditable="true"]')) {
            return;
        }
        event.preventDefault();
        this.undo();
    }

    private _changed() {
        this.dirty.set(true);
        this.clearPreview();
    }

    public async generate() {
        if (!this._map) return;
        if (
            this.grid() &&
            !(await this._confirm(
                i18n('APP.CONCIERGE.WAYFINDING_REGENERATE'),
                i18n('APP.CONCIERGE.WAYFINDING_REGENERATE_CONFIRM'),
            ))
        ) {
            return;
        }
        const { view_box, blockers } = this._map;
        const unit = view_box.width / (this.width_m() || 1);
        const before = this._snapshot();
        try {
            this.grid.set(generateGrid(blockers, { view_box, unit }));
            this.grid_map.set(this.level()?.map_id || '');
        } catch (error) {
            notifyError(errorText(error));
            return;
        }
        this._keep(before);
        this.revision.update((value) => value + 1);
        this._changed();
    }

    /** Change the scale. The cells stay, their size changes. */
    public setWidth(width_m: number) {
        if (!(width_m > 0) || width_m === this.width_m()) return;
        this._remember('width');
        this.width_m.set(width_m);
        const grid = this.grid();
        if (grid) {
            const height_m = (grid.height_m / grid.width_m) * width_m;
            this.grid.set(
                new NavGrid(
                    grid.cols,
                    grid.rows,
                    width_m,
                    height_m,
                    grid.walkable,
                ),
            );
        }
        this._changed();
    }

    public setFloor(floor: number) {
        if (!Number.isFinite(floor) || floor === this.floor()) return;
        this._remember('floor');
        this.floor.set(Math.round(floor));
        this._changed();
    }

    /**
     * Change a field of the place on the earth. A map with no place yet
     * starts from the building location. An empty value is left out. A value
     * out of range is left out and sets `geo_error`. Each change is one step
     * for Undo.
     */
    public setGeo(field: keyof MapPlacement, value: string) {
        this.geo_typing.set(false);
        this.geo_error.set(null);
        if (!value.trim()) return;
        const centre = this.building_centre() ?? { lat: 0, lng: 0 };
        const next = parsePlacement({
            ...(this.geo() ?? { ...centre, bearing: 0 }),
            [field]: +value,
        });
        if (!next) {
            this.geo_error.set(field);
            return;
        }
        if (JSON.stringify(next) === JSON.stringify(this.geo())) return;
        this._remember();
        this.geo.set(next);
        this._changed();
    }

    /** Put the centre of the map at the building location */
    public useBuildingLocation() {
        const centre = this.building_centre();
        if (!centre) return;
        this._remember();
        this.geo.set({ ...centre, bearing: this.geo()?.bearing ?? 0 });
        this._changed();
    }

    /** Place the map where it was dragged or turned to on the world map */
    public placeOnWorldMap(placement: MapPlacement) {
        const next = parsePlacement(placement);
        if (!next || JSON.stringify(next) === JSON.stringify(this.geo())) {
            return;
        }
        this._remember();
        this.geo.set(next);
        this._changed();
    }

    /**
     * Put the centre of the map at the centre of the world map view, as for
     * a map with no place yet
     */
    public placeAtMapCentre() {
        const centre = this._outdoor_map()?.centre();
        if (!centre) return;
        this.placeOnWorldMap({
            ...centre,
            bearing: this.world_placement()?.bearing ?? 0,
        });
    }

    /** Remove the place, so routes use the building location */
    public clearGeo() {
        if (!this.geo()) return;
        this._remember();
        this.geo.set(null);
        this._changed();
    }

    public setTool(tool: WayfindingTool) {
        this.tool.set(tool);
        this.clearPreview();
    }

    public clearPreview() {
        this._route_start = null;
        this.marker.set(null);
        this.preview.set(undefined);
    }

    public pointerDown(position: NavPosition) {
        const grid = this.grid();
        if (!grid) return;
        this._press++;
        switch (this.tool()) {
            case 'walkable':
            case 'blocked':
                this._last_paint = position;
                this._paint(grid, position, position);
                return;
            case 'block-area':
                return this._blockArea(grid, position);
            case 'point':
                return this._addPoint(position);
            case 'evacuate':
                return this._previewEvacuation(position);
            case 'route':
                return this._previewRoute(position);
        }
    }

    public pointerMove(position: NavPosition) {
        const grid = this.grid();
        if (!grid || !this._last_paint) return;
        this._paint(grid, this._last_paint, position);
        this._last_paint = position;
    }

    public pointerUp() {
        this._last_paint = null;
    }

    private _blockArea(grid: NavGrid, position: NavPosition) {
        const before = this._snapshot();
        if (!grid.blockArea(position)) {
            notifyError(i18n('APP.CONCIERGE.WAYFINDING_BLOCK_TOO_NARROW'));
            return;
        }
        this._keep(before);
        this.revision.update((value) => value + 1);
        this._changed();
    }

    /** Paint along a line, in steps of half the brush, so a fast drag leaves no gaps */
    private _paint(grid: NavGrid, from: NavPosition, to: NavPosition) {
        this._remember(`paint-${this._press}`);
        const radius = this.brush_m() / 2;
        const walkable = this.tool() === 'walkable';
        const steps = Math.min(
            200,
            Math.ceil(grid.metres(from, to) / Math.max(0.05, radius / 2)),
        );
        for (let i = 0; i <= steps; i++) {
            const t = steps ? i / steps : 0;
            grid.paint(
                {
                    x: from.x + (to.x - from.x) * t,
                    y: from.y + (to.y - from.y) * t,
                },
                radius,
                walkable,
            );
        }
        this.revision.update((value) => value + 1);
        this._changed();
    }

    private _addPoint(position: NavPosition) {
        if (this.points().length >= MAX_POINTS) {
            notifyError(i18n('APP.CONCIERGE.WAYFINDING_TOO_MANY_POINTS'));
            return;
        }
        this._remember();
        const kind = this.point_kind();
        const count =
            this.points().filter((point) => point.kind === kind).length + 1;
        const point: NavPoint = {
            id: `${kind}-${Date.now().toString(36)}`,
            kind,
            name: `${i18n(KIND_NAMES[kind])} ${count}`,
            ...position,
        };
        this.points.update((list) => [...list, point]);
        this.selected_point.set(point.id);
        this._changed();
    }

    public selectPoint(id: string) {
        this._press++;
        this.selected_point.set(id);
    }

    public movePoint(id: string, position: NavPosition) {
        this._remember(`move-${this._press}`);
        this.points.update((list) =>
            list.map((point) =>
                point.id === id ? { ...point, ...position } : point,
            ),
        );
        this._changed();
    }

    public renamePoint(id: string, name: string) {
        this._remember(`name-${id}`);
        this.points.update((list) =>
            list.map((point) =>
                point.id === id
                    ? { ...point, name: name.slice(0, MAX_NAME_LENGTH) }
                    : point,
            ),
        );
        this._changed();
    }

    public removePoint(id: string) {
        this._remember();
        this.points.update((list) => list.filter((point) => point.id !== id));
        this._changed();
    }

    /** The levels with wayfinding data, this one as it is being edited */
    private _navLevels(): NavLevel[] {
        const grid = this.grid();
        if (!grid) return this._others;
        const own: NavLevel = {
            id: this.level_id(),
            // The grid is passed as is, so the cells need no encoding
            data: {
                version: WAYFINDING_VERSION,
                floor: this.floor(),
                width_m: grid.width_m,
                height_m: grid.height_m,
                cols: grid.cols,
                rows: grid.rows,
                cells: '',
                points: [...this.points()],
            },
            grid,
        };
        return [...this._others, own];
    }

    private _previewEvacuation(position: NavPosition) {
        const building = new NavBuilding(this._navLevels());
        this.route_variant.set('evacuation');
        this.marker.set(null);
        this.preview.set(
            building.evacuationRoutes({
                level_id: this.level_id(),
                position,
            })[0] ?? null,
        );
    }

    private _previewRoute(position: NavPosition) {
        const building = new NavBuilding(this._navLevels());
        const options = { avoid_stairs: this.avoid_stairs() };
        this.route_variant.set('route');
        const destination = this.destination_level();
        if (destination) {
            // To another level: the nearest exit, lift or stairs there shows the way
            this.marker.set(null);
            this.preview.set(
                building.routeToNearest(
                    { level_id: this.level_id(), position },
                    (_, level) => level.id === destination,
                    options,
                ),
            );
            return;
        }
        if (!this._route_start) {
            this._route_start = position;
            this.marker.set(position);
            this.preview.set(undefined);
            return;
        }
        const start = this._route_start;
        this._route_start = null;
        this.marker.set(null);
        this.preview.set(
            building.route(
                { level_id: this.level_id(), position: start },
                { level_id: this.level_id(), position },
                options,
            ),
        );
    }

    private _levelName(id: string) {
        const level = this._org.levelWithID([id]);
        return level?.display_name || level?.name || id;
    }

    public async discard() {
        if (
            !(await this._confirm(
                i18n('APP.CONCIERGE.MAPS_DISCARD'),
                i18n('APP.CONCIERGE.WAYFINDING_DISCARD_CONFIRM'),
            ))
        ) {
            return;
        }
        this._restore();
    }

    public async save() {
        const grid = this.grid();
        if (!grid || this.saving()) return;
        this.saving.set(true);
        // A copy of what is saved, as the editor can change during the request
        const data = this._data(grid);
        try {
            await saveLevelNav(this.level_id(), data);
            this._saved = {
                grid: NavGrid.fromData(data),
                points: data.points,
                floor: data.floor,
                grid_map: data.map_id || '',
                geo: data.geo ?? null,
            };
            // Edits made during the request stay, and are not saved yet
            const now = this.grid();
            if (
                now &&
                JSON.stringify(this._data(now)) === JSON.stringify(data)
            ) {
                this.points.set(data.points);
                this.dirty.set(false);
            }
            notifySuccess(i18n('APP.CONCIERGE.WAYFINDING_SAVED'));
        } catch (error) {
            notifyError(
                `${i18n('APP.CONCIERGE.WAYFINDING_SAVE_ERROR')} ${errorText(error)}`,
            );
        } finally {
            this.saving.set(false);
        }
    }

    /** Level data to save, with the names trimmed and the map of the grid */
    private _data(grid: NavGrid): LevelNavData {
        const points = this.points().map((point) => ({
            ...point,
            name: point.name.trim(),
        }));
        const geo = this.geo();
        return {
            ...grid.toData(this.floor(), points),
            map_id: this.grid_map(),
            ...(geo ? { geo } : {}),
        };
    }

    private async _confirm(title: string, content: string): Promise<boolean> {
        const ref = await openConfirmModal(
            {
                title,
                content,
                confirm_text: i18n('COMMON.CONFIRM'),
                icon: { content: 'warning' },
            },
            this._dialog,
        );
        ref.close();
        return ref.reason === 'done';
    }
}

function copyGrid(grid: NavGrid): NavGrid {
    return new NavGrid(
        grid.cols,
        grid.rows,
        grid.width_m,
        grid.height_m,
        grid.walkable.slice(),
    );
}

function errorText(error: unknown): string {
    if (typeof error === 'string') return error;
    if (error instanceof Error) return error.message;
    return '';
}
