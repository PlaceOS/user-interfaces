import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    afterNextRender,
    Component,
    computed,
    effect,
    inject,
    Injector,
    linkedSignal,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    form,
    FormField,
    required,
    submit,
    validate,
} from '@angular/forms/signals';
import { i18n, notifyError, type RequestOptions } from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    LoadErrorComponent,
    OptionComponent,
    SelectComponent,
    SelectTriggerDirective,
    TranslatePipe,
} from '@placeos/components';
import { type System, type SystemInput, type Zone } from '@placeos/ts-client';
import { type QueryResponse } from '../shared/paged-list';
import { byDisplayName, PagedSearch } from '../shared/paged-search';
import { VideoWallLayoutComponent } from '../shared/video-wall-layout.component';
import { isVideoWall, videoWallDisplayCount } from '../shared/video-wall.util';
import { ZoneSelectTreeComponent } from '../shared/zone-select-tree.component';
import { signageZone } from '../signage-models';

export interface DisplayEditModalData {
    display: System;
    default_zone_ids: string[];
    roots: () => Zone[];
    zones: () => Zone[];
    load_children: (parent_id: string) => Promise<Zone[]>;
    query_zones: (
        search: string,
        parent_id: string,
        options?: RequestOptions,
    ) => QueryResponse<Zone> | null;
    /** Ids of a zone and its ancestors, parent first */
    zone_ids: (zone: Zone) => Promise<string[]>;
    /** Load a zone outside the loaded lists, or null when it cannot be read */
    load_zone: (zone_id: string) => Promise<Zone | null>;
    /** Search the video wall zones that the display can synchronise with */
    query_video_walls: (
        search: string,
        options?: RequestOptions,
    ) => QueryResponse<Zone> | null;
    onAdd: (data: SystemInput) => Promise<System>;
    onEdit: (id: string, data: SystemInput) => Promise<System>;
}

interface DisplayEditFormModel {
    name: string;
    display_name: string;
    description: string;
    orientation: System['orientation'];
    zones: string[];
    /** Video wall zone of the display, empty when it plays on its own */
    sign_sync_zone_id: string;
    /** Position of the display in the video wall layout */
    sign_sync_index: number;
}

@Component({
    selector: 'display-edit-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (display.id
                    ? 'SIGNAGE_MANAGER.DISPLAY_EDIT'
                    : 'SIGNAGE_MANAGER.NEW_DISPLAY'
                ) | translate
            "
            confirm_hotkey="S"
            (confirm)="saveDisplay()"
            [loading]="
                loading() ? ('SIGNAGE_MANAGER.DISPLAY_SAVING' | translate) : ''
            "
        >
            <form class="flex flex-col gap-4">
                <div>
                    <label for="signage-display-name"
                        >{{ 'FORM.NAME' | translate
                        }}<span required>*</span></label
                    >
                    <app-form-field class="w-full">
                        <input
                            id="signage-display-name"
                            [placeholder]="'FORM.NAME' | translate"
                            [formField]="form.name"
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                </div>
                <div>
                    <label for="signage-display-display-name">{{
                        'FORM.DISPLAY_NAME' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <input
                            id="signage-display-display-name"
                            [placeholder]="'FORM.DISPLAY_NAME' | translate"
                            [formField]="form.display_name"
                        />
                    </app-form-field>
                </div>
                <div>
                    <label for="signage-display-description">{{
                        'COMMON.DESCRIPTION' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <textarea
                            id="signage-display-description"
                            class="min-h-24"
                            [placeholder]="'COMMON.DESCRIPTION' | translate"
                            [formField]="form.description"
                        ></textarea>
                    </app-form-field>
                </div>
                <div>
                    <label for="orientation">{{
                        'SIGNAGE_MANAGER.ORIENTATION' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <app-select
                            [formField]="form.orientation"
                            [aria-label]="
                                'SIGNAGE_MANAGER.DISPLAY_ORIENTATION_ARIA'
                                    | translate
                            "
                        >
                            <app-option value="unspecified">{{
                                'SIGNAGE_MANAGER.ORIENTATION_UNSPECIFIED'
                                    | translate
                            }}</app-option>
                            <app-option value="landscape">{{
                                'SIGNAGE_MANAGER.ORIENTATION_LANDSCAPE'
                                    | translate
                            }}</app-option>
                            <app-option value="portrait">{{
                                'SIGNAGE_MANAGER.ORIENTATION_PORTRAIT'
                                    | translate
                            }}</app-option>
                            <app-option value="square">{{
                                'SIGNAGE_MANAGER.ORIENTATION_SQUARE' | translate
                            }}</app-option>
                        </app-select>
                    </app-form-field>
                </div>
                <section video-wall>
                    <h3 class="mb-1 font-medium">
                        {{ 'SIGNAGE_MANAGER.VIDEO_WALL' | translate }}
                    </h3>
                    <p class="mb-3 text-sm opacity-70">
                        {{
                            'SIGNAGE_MANAGER.DISPLAY_VIDEO_WALL_HINT'
                                | translate
                        }}
                    </p>
                    <app-form-field class="w-full">
                        <app-select
                            #wall_select
                            [formField]="form.sign_sync_zone_id"
                            [aria-label]="
                                'SIGNAGE_MANAGER.VIDEO_WALL' | translate
                            "
                            (openedChange)="
                                wall_list.search.set('');
                                $event &&
                                    focusWallSearch(wall_select, wall_filter)
                            "
                            (selectionChange)="selectWall()"
                        >
                            <app-select-trigger>
                                <span class="flex items-center gap-2">
                                    @if (selected_wall(); as wall) {
                                        <video-wall-layout
                                            [layout]="wall.sign_layout"
                                            [index]="model().sign_sync_index"
                                            [size]="20"
                                        />
                                        {{ zoneName(wall) }}
                                    } @else if (model().sign_sync_zone_id) {
                                        {{ model().sign_sync_zone_id }}
                                    } @else {
                                        {{
                                            'SIGNAGE_MANAGER.VIDEO_WALL_NONE'
                                                | translate
                                        }}
                                    }
                                </span>
                            </app-select-trigger>
                            <div select-search>
                                <!-- Focus stays here, so it names the active option -->
                                <input
                                    #wall_filter
                                    class="w-full px-2 py-1"
                                    role="combobox"
                                    aria-expanded="true"
                                    aria-autocomplete="list"
                                    [attr.aria-controls]="wall_select.panel_id"
                                    [attr.aria-activedescendant]="
                                        activeWallOption(wall_select)
                                    "
                                    [placeholder]="'COMMON.SEARCH' | translate"
                                    [attr.aria-label]="
                                        'SIGNAGE_MANAGER.SEARCH_VIDEO_WALLS'
                                            | translate
                                    "
                                    [ngModel]="wall_list.search()"
                                    (ngModelChange)="
                                        wall_list.search.set($event)
                                    "
                                    [ngModelOptions]="{ standalone: true }"
                                    (keydown)="onWallSearchKeydown($event)"
                                />
                                <!-- Arrow keys skip the disabled error option -->
                                <span class="sr-only" role="status">{{
                                    wall_list.error() && wall_list.term()
                                        ? ('COMMON.LOAD_ERROR' | translate)
                                        : ''
                                }}</span>
                            </div>
                            <app-option value="">{{
                                'SIGNAGE_MANAGER.VIDEO_WALL_NONE' | translate
                            }}</app-option>
                            @for (wall of wall_options(); track wall.id) {
                                <app-option [value]="wall.id">
                                    <span class="flex items-center gap-2">
                                        <video-wall-layout
                                            [layout]="wall.sign_layout"
                                            [size]="20"
                                        />
                                        <span class="flex-1 truncate">{{
                                            zoneName(wall)
                                        }}</span>
                                        <span class="text-xs opacity-60">{{
                                            'SIGNAGE_MANAGER.VIDEO_WALL_DISPLAY_COUNT'
                                                | translate
                                                    : {
                                                          count: displayCount(
                                                              wall
                                                          ),
                                                      }
                                        }}</span>
                                    </span>
                                </app-option>
                            }
                            @if (wall_list.loading()) {
                                <app-option disabled>{{
                                    'COMMON.LOADING' | translate
                                }}</app-option>
                            } @else if (wall_list.error()) {
                                <app-option disabled>{{
                                    'COMMON.LOAD_ERROR' | translate
                                }}</app-option>
                            } @else if (!wall_list.items().length) {
                                <app-option disabled>{{
                                    'SIGNAGE_MANAGER.VIDEO_WALL_EMPTY'
                                        | translate
                                }}</app-option>
                            }
                        </app-select>
                    </app-form-field>
                    <!-- The closed select shows the walls without a search term.
                         A failed search shows its error in the open select. -->
                    @if (wall_list.error() && !wall_list.term()) {
                        <load-error (retry)="wall_list.retry()" />
                    }
                    @if (selected_wall(); as wall) {
                        <div class="mt-2 flex flex-col items-center gap-2">
                            <span class="self-start text-sm">
                                {{
                                    'SIGNAGE_MANAGER.VIDEO_WALL_PICK_POSITION'
                                        | translate
                                }}
                            </span>
                            <video-wall-layout
                                mode="select"
                                [layout]="wall.sign_layout"
                                [index]="model().sign_sync_index"
                                (indexChange)="setWallIndex($event)"
                                [size]="280"
                                [label]="
                                    'SIGNAGE_MANAGER.VIDEO_WALL_PICK_POSITION'
                                        | translate
                                "
                            />
                            @if (index_invalid()) {
                                <div class="text-error text-sm" role="alert">
                                    {{
                                        'SIGNAGE_MANAGER.VIDEO_WALL_POSITION_INVALID'
                                            | translate
                                                : {
                                                      count: displayCount(wall),
                                                  }
                                    }}
                                </div>
                            } @else {
                                <div class="text-sm opacity-70">
                                    {{
                                        'SIGNAGE_MANAGER.VIDEO_WALL_POSITION'
                                            | translate
                                                : {
                                                      position:
                                                          model()
                                                              .sign_sync_index +
                                                          1,
                                                      count: displayCount(wall),
                                                  }
                                    }}
                                </div>
                            }
                        </div>
                    }
                </section>
                <section>
                    <h3 class="mb-1 font-medium">
                        {{ 'SIGNAGE_MANAGER.DISPLAY_ZONES' | translate }}
                    </h3>
                    <p class="mb-3 text-sm opacity-70">
                        {{ 'SIGNAGE_MANAGER.DISPLAY_ZONES_HINT' | translate }}
                    </p>
                    @if (selected_zones().length) {
                        <div class="mb-3 flex flex-wrap gap-2">
                            @for (zone of selected_zones(); track zone.id) {
                                <div
                                    class="bg-base-200 flex items-center gap-1 rounded-full py-1 pr-1 pl-3 text-sm"
                                >
                                    <span>{{
                                        zone.display_name ||
                                            zone.name ||
                                            zone.id
                                    }}</span>
                                    <button
                                        icon
                                        default
                                        type="button"
                                        class="rounded-full"
                                        (click)="removeZone(zone.id)"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.REMOVE_DISPLAY_ZONE'
                                                | translate
                                                    : {
                                                          name:
                                                              zone.display_name ||
                                                              zone.name ||
                                                              zone.id,
                                                      }
                                        "
                                    >
                                        <icon>close</icon>
                                    </button>
                                </div>
                            }
                        </div>
                    }
                    <div
                        class="border-base-300 h-80 overflow-auto rounded-lg border p-2"
                    >
                        <zone-select-tree
                            [list]="zone_list"
                            [roots]="roots()"
                            [load_children]="loadChildren"
                            [scoped_search]="true"
                            [(selected)]="selected_zone"
                            (zoneSelected)="addZone($event)"
                        />
                    </div>
                </section>
            </form>
        </fullscreen-modal-shell>
    `,
    imports: [
        FormField,
        FormsModule,
        FormFieldComponent,
        SelectComponent,
        SelectTriggerDirective,
        VideoWallLayoutComponent,
        OptionComponent,
        FullscreenModalShellComponent,
        IconComponent,
        LoadErrorComponent,
        TranslatePipe,
        ZoneSelectTreeComponent,
    ],
})
export class DisplayEditModalComponent {
    private readonly _data = inject<DisplayEditModalData>(DIALOG_DATA);
    private readonly _dialog_ref = inject(
        DialogRef<unknown, DisplayEditModalComponent>,
    );
    private readonly _injector = inject(Injector);
    // Zones picked or loaded in the modal, which the zone lists can lack
    private readonly _selected_zone_items = signal<Zone[]>([]);
    // Zone ids requested once, so a zone that fails to load shows its id
    private readonly _requested_zone_ids = new Set<string>();

    public readonly display = this._data.display;
    public readonly loading = signal(false);
    public readonly roots = this._data.roots;
    public readonly selected_zone = linkedSignal<Zone[], Zone | null>({
        source: this.roots,
        computation: (roots, previous) => previous?.value || roots[0] || null,
    });
    public readonly zone_list = new PagedSearch<Zone>((search, signal) => {
        const parent_id = this.selected_zone()?.id;
        return search.trim()
            ? this._data.query_zones(search, parent_id || '', { signal })
            : null;
    }, byDisplayName);
    public readonly loadChildren = this._data.load_children;
    public readonly model = signal<DisplayEditFormModel>({
        name: this.display.name || '',
        display_name: this.display.display_name || '',
        description: this.display.description || '',
        orientation: this.display.orientation || 'unspecified',
        zones: this.display.id
            ? [...this.display.zones]
            : [...this._data.default_zone_ids],
        sign_sync_zone_id: this.display.sign_sync_zone_id || '',
        sign_sync_index: this.display.sign_sync_index || 0,
    });
    /** Video walls found by the search of the wall select */
    public readonly wall_list = new PagedSearch<Zone>(
        (search, signal) => this._data.query_video_walls(search, { signal }),
        byDisplayName,
        200,
    );
    // The saved or picked wall. A new search can leave it out of the list.
    private readonly _wall = signal<Zone | null>(null);
    // Id of the saved or picked wall, to see when the pick changes the wall
    private _wall_id = this.display.sign_sync_zone_id || '';
    /** The wall that the display synchronises with, once it is known */
    public readonly selected_wall = computed(() => {
        const zone_id = this.model().sign_sync_zone_id;
        if (!zone_id) return null;
        return (
            this.wall_list.items().find(({ id }) => id === zone_id) ||
            (this._wall()?.id === zone_id ? this._wall() : null)
        );
    });
    /** Walls of the select, with the selected wall when the search lacks it */
    public readonly wall_options = computed(() => {
        const walls = this.wall_list.items().filter(isVideoWall);
        const selected = this.selected_wall();
        return selected && !walls.some(({ id }) => id === selected.id)
            ? [selected, ...walls]
            : walls;
    });
    /** Whether the position is outside the layout of the selected wall */
    public readonly index_invalid = computed(() => {
        const wall = this.selected_wall();
        const index = this.model().sign_sync_index;
        return (
            !!wall &&
            (index < 0 || index >= videoWallDisplayCount(wall.sign_layout))
        );
    });
    public readonly form = form(this.model, (path) => {
        required(path.name);
        validate(path.sign_sync_index, () =>
            this.index_invalid() ? { kind: 'video_wall_position' } : null,
        );
    });
    public readonly selected_zones = computed(() => {
        const selected_zone_ids = this.model().zones;
        const zones = new Map(
            [...this._data.zones(), ...this._selected_zone_items()].map(
                (zone) => [zone.id, zone],
            ),
        );
        return selected_zone_ids.map(
            (zone_id) => zones.get(zone_id) || signageZone({ id: zone_id }),
        );
    });

    constructor() {
        const wall_id = this.display.sign_sync_zone_id;
        if (wall_id) {
            this._data.load_zone(wall_id).then((zone) => {
                // Keep a wall that the user picked while this loaded
                if (zone && !this._wall()) this._wall.set(zone);
            });
        }
        // `zones` holds only the first page of the group, and not the
        // ancestors outside the group, so load the other display zones
        effect(() => {
            const known_ids = new Set(
                [...this._data.zones(), ...this._selected_zone_items()].map(
                    ({ id }) => id,
                ),
            );
            const missing_ids = this.model().zones.filter(
                (id) => !known_ids.has(id) && !this._requested_zone_ids.has(id),
            );
            for (const zone_id of missing_ids) {
                this._requested_zone_ids.add(zone_id);
                this._data.load_zone(zone_id).then((zone) => {
                    if (!zone) return;
                    this._selected_zone_items.update((zones) => [
                        ...zones,
                        zone,
                    ]);
                });
            }
        });
    }

    /** Add a zone and its ancestors, so playlists of a building reach the display */
    public async addZone(zone: Zone) {
        this._selected_zone_items.update((zones) => [
            ...zones.filter((item) => item.id !== zone.id),
            zone,
        ]);
        const zone_ids = await this._data.zone_ids(zone).catch(() => [zone.id]);
        this.model.update((model) => ({
            ...model,
            zones: [...new Set([...model.zones, ...zone_ids])],
        }));
    }

    public zoneName(zone: Zone) {
        return zone.display_name || zone.name || zone.id;
    }

    public displayCount(zone: Zone) {
        return videoWallDisplayCount(zone.sign_layout);
    }

    /** Keep the wall picked in the select. Another wall starts at position 1. */
    public selectWall() {
        const zone_id = this.model().sign_sync_zone_id;
        const wall = this.wall_list.items().find(({ id }) => id === zone_id);
        if (wall) this._wall.set(wall);
        if (zone_id === this._wall_id) return;
        this._wall_id = zone_id;
        this.setWallIndex(0);
    }

    /** Id of the active option, or null when a new search removed it */
    public activeWallOption(select: SelectComponent) {
        const id = select.active_id();
        return id && select.options().some((option) => option.id === id)
            ? id
            : null;
    }

    /** Focus the wall search once the select panel renders */
    public focusWallSearch(select: SelectComponent, input: HTMLInputElement) {
        afterNextRender(
            () => {
                if (select.opened()) input.focus({ preventScroll: true });
            },
            { injector: this._injector },
        );
    }

    /**
     * Keep typed keys in the wall search. The keys that move through the
     * options go on to the select panel.
     */
    public onWallSearchKeydown(event: KeyboardEvent) {
        const navigation_keys = [
            'Escape',
            'Tab',
            'ArrowUp',
            'ArrowDown',
            'Enter',
        ];
        if (
            !navigation_keys.includes(event.key) ||
            event.ctrlKey ||
            event.metaKey
        ) {
            event.stopPropagation();
        }
    }

    public setWallIndex(index: number) {
        this.model.update((model) => ({ ...model, sign_sync_index: index }));
    }

    public removeZone(zone_id: string) {
        this.model.update((model) => ({
            ...model,
            zones: model.zones.filter((id) => id !== zone_id),
        }));
    }

    public async saveDisplay() {
        await submit(this.form, async () => {
            this.loading.set(true);
            this._dialog_ref.disableClose = true;
            const form_value = this.model();
            const data: SystemInput = {
                name: form_value.name,
                display_name: form_value.display_name,
                description: form_value.description,
                orientation: form_value.orientation,
                signage: true,
                zones: form_value.zones,
                sign_sync_zone_id: form_value.sign_sync_zone_id || null,
                sign_sync_index: form_value.sign_sync_zone_id
                    ? form_value.sign_sync_index
                    : 0,
                ...(this.display.id ? { version: this.display.version } : {}),
            };
            try {
                const result = this.display.id
                    ? await this._data.onEdit(this.display.id, data)
                    : await this._data.onAdd(data);
                this._dialog_ref.disableClose = false;
                this._dialog_ref.close(result);
            } catch {
                notifyError(i18n('SIGNAGE_MANAGER.SVC_DISPLAY_SAVE_ERROR'));
            } finally {
                this.loading.set(false);
                this._dialog_ref.disableClose = false;
            }
        });
    }
}
