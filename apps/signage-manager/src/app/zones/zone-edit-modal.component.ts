import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    inject,
    linkedSignal,
    signal,
} from '@angular/core';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { type RequestOptions } from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    TranslatePipe,
} from '@placeos/components';
import { type Zone } from '@placeos/ts-client';
import { type QueryResponse } from '../shared/paged-list';
import { byDisplayName, PagedSearch } from '../shared/paged-search';
import { VideoWallLayoutComponent } from '../shared/video-wall-layout.component';
import {
    normaliseVideoWallLayout,
    resizeVideoWallCells,
    VIDEO_WALL_MAX_DIMENSION,
    videoWallCells,
    videoWallGrid,
    videoWallLayout,
} from '../shared/video-wall.util';
import { ZoneSelectTreeComponent } from '../shared/zone-select-tree.component';
import { signageZone } from '../signage-models';

export interface ZoneEditModalData {
    zone: Zone;
    default_parent_id?: string;
    roots: () => Zone[];
    zones: () => Zone[];
    load_children: (parent_id: string) => Promise<Zone[]>;
    query_zones: (
        search: string,
        parent_id: string,
        options?: RequestOptions,
    ) => QueryResponse<Zone> | null;
    onSave: (zone: Zone, data: ZoneEditFormModel) => Promise<Zone | null>;
}

export interface ZoneEditFormModel {
    name: string;
    display_name: string;
    description: string;
    parent_id: string;
    /** Video wall layout, empty when the zone is not a video wall */
    sign_layout: string;
}

/** Layout of a new video wall: two rows of two displays */
const NEW_VIDEO_WALL_LAYOUT = '11\n11';

@Component({
    selector: 'zone-edit-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (zone.id
                    ? 'SIGNAGE_MANAGER.ZONE_EDIT'
                    : 'SIGNAGE_MANAGER.NEW_ZONE'
                ) | translate
            "
            confirm_hotkey="S"
            (confirm)="saveZone()"
            [loading]="
                loading() ? ('SIGNAGE_MANAGER.ZONE_SAVING' | translate) : ''
            "
        >
            <form class="flex flex-col gap-4">
                <div>
                    <label for="signage-zone-name"
                        >{{ 'FORM.NAME' | translate
                        }}<span required>*</span></label
                    >
                    <app-form-field class="w-full">
                        <input
                            id="signage-zone-name"
                            [placeholder]="'FORM.NAME' | translate"
                            [formField]="form.name"
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                </div>
                <div>
                    <label for="signage-zone-display-name">{{
                        'FORM.DISPLAY_NAME' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <input
                            id="signage-zone-display-name"
                            [placeholder]="'FORM.DISPLAY_NAME' | translate"
                            [formField]="form.display_name"
                        />
                    </app-form-field>
                </div>
                <div>
                    <label for="signage-zone-description">{{
                        'COMMON.DESCRIPTION' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <textarea
                            id="signage-zone-description"
                            class="min-h-24"
                            [placeholder]="'COMMON.DESCRIPTION' | translate"
                            [formField]="form.description"
                        ></textarea>
                    </app-form-field>
                </div>
                <section>
                    <h3 class="mb-1 font-medium">
                        {{ 'SIGNAGE_MANAGER.ZONE_PARENT' | translate
                        }}<span required>*</span>
                    </h3>
                    <p class="mb-3 text-sm opacity-70">
                        {{ 'SIGNAGE_MANAGER.ZONE_PARENT_HINT' | translate }}
                    </p>
                    @if (selected_parent()) {
                        <div
                            class="bg-base-200 mb-3 rounded-lg px-3 py-2 text-sm"
                        >
                            {{ 'SIGNAGE_MANAGER.ZONE_PARENT' | translate }}:
                            {{
                                selected_parent()?.display_name ||
                                    selected_parent()?.name ||
                                    selected_parent()?.id
                            }}
                        </div>
                    }
                    <div
                        class="border-base-300 h-80 overflow-auto rounded-lg border p-2"
                    >
                        <zone-select-tree
                            [list]="zone_list"
                            [roots]="roots()"
                            [load_children]="loadChildren"
                            [exclude_ids]="zone.id ? [zone.id] : []"
                            [scoped_search]="true"
                            [(selected)]="search_scope"
                            (zoneSelected)="selectParent($event)"
                        />
                    </div>
                    @if (form.parent_id().touched() && !model().parent_id) {
                        <div class="text-error mt-1 text-sm" role="alert">
                            {{
                                'SIGNAGE_MANAGER.ZONE_PARENT_REQUIRED'
                                    | translate
                            }}
                        </div>
                    }
                </section>
                <section video-wall-designer>
                    <label class="flex items-center gap-2 font-medium">
                        <input
                            type="checkbox"
                            role="switch"
                            [checked]="is_video_wall()"
                            (change)="setVideoWall($any($event.target).checked)"
                        />
                        {{ 'SIGNAGE_MANAGER.VIDEO_WALL' | translate }}
                    </label>
                    <p class="mt-1 text-sm opacity-70">
                        {{ 'SIGNAGE_MANAGER.ZONE_VIDEO_WALL_HINT' | translate }}
                    </p>
                    @if (is_video_wall()) {
                        <div class="mt-3 flex flex-wrap items-end gap-4">
                            <div>
                                <label for="signage-zone-wall-rows">{{
                                    'SIGNAGE_MANAGER.VIDEO_WALL_ROWS'
                                        | translate
                                }}</label>
                                <app-form-field class="no-subscript w-28">
                                    <input
                                        id="signage-zone-wall-rows"
                                        type="number"
                                        min="1"
                                        [max]="max_dimension"
                                        [value]="grid().rows"
                                        (change)="setSize($event, 'rows')"
                                    />
                                </app-form-field>
                            </div>
                            <div>
                                <label for="signage-zone-wall-columns">{{
                                    'SIGNAGE_MANAGER.VIDEO_WALL_COLUMNS'
                                        | translate
                                }}</label>
                                <app-form-field class="no-subscript w-28">
                                    <input
                                        id="signage-zone-wall-columns"
                                        type="number"
                                        min="1"
                                        [max]="max_dimension"
                                        [value]="grid().columns"
                                        (change)="setSize($event, 'columns')"
                                    />
                                </app-form-field>
                            </div>
                            <div class="pb-2 text-sm opacity-70" role="status">
                                {{
                                    'SIGNAGE_MANAGER.VIDEO_WALL_DISPLAY_COUNT'
                                        | translate: { count: grid().displays }
                                }}
                            </div>
                        </div>
                        <p class="mt-3 mb-2 text-sm opacity-70">
                            {{
                                'SIGNAGE_MANAGER.VIDEO_WALL_DESIGNER_HINT'
                                    | translate
                            }}
                        </p>
                        <div
                            class="border-base-300 flex justify-center rounded-lg border p-4"
                        >
                            <video-wall-layout
                                mode="edit"
                                [layout]="model().sign_layout"
                                (layoutChange)="setLayout($event)"
                                [size]="320"
                                [label]="
                                    'SIGNAGE_MANAGER.VIDEO_WALL_LAYOUT'
                                        | translate
                                "
                            />
                        </div>
                    }
                </section>
            </form>
        </fullscreen-modal-shell>
    `,
    imports: [
        FormField,
        FormFieldComponent,
        FullscreenModalShellComponent,
        TranslatePipe,
        VideoWallLayoutComponent,
        ZoneSelectTreeComponent,
    ],
})
export class ZoneEditModalComponent {
    private readonly _data = inject<ZoneEditModalData>(DIALOG_DATA);
    private readonly _dialog_ref = inject(
        DialogRef<unknown, ZoneEditModalComponent>,
    );

    public readonly zone = this._data.zone;
    public readonly loading = signal(false);
    public readonly roots = this._data.roots;
    public readonly available_zones = computed(() => [
        ...this.roots(),
        ...this._data.zones(),
    ]);
    public readonly model = signal<ZoneEditFormModel>({
        name: this.zone.name || '',
        display_name: this.zone.display_name || '',
        description: this.zone.description || '',
        parent_id: this.zone.parent_id || this._data.default_parent_id || '',
        sign_layout: normaliseVideoWallLayout(this.zone.sign_layout),
    });
    public readonly max_dimension = VIDEO_WALL_MAX_DIMENSION;
    public readonly is_video_wall = computed(() => !!this.model().sign_layout);
    public readonly grid = computed(() =>
        videoWallGrid(this.model().sign_layout),
    );
    public readonly form = form(this.model, (path) => {
        required(path.name);
        required(path.parent_id);
    });
    public readonly selected_parent = linkedSignal<Zone[], Zone | null>({
        source: this.available_zones,
        computation: (zones, previous) => {
            const parent_id = this.model().parent_id;
            return (
                zones.find((zone) => zone.id === parent_id) ||
                previous?.value ||
                (parent_id ? signageZone({ id: parent_id }) : null)
            );
        },
    });
    // The tree can clear its search scope, but that keeps the parent
    public readonly search_scope = linkedSignal(() => this.selected_parent());
    public readonly zone_list = new PagedSearch<Zone>((search, signal) => {
        const parent_id = this.search_scope()?.id;
        return search.trim()
            ? this._data.query_zones(search, parent_id || '', { signal })
            : null;
    }, byDisplayName);
    public readonly loadChildren = this._data.load_children;

    public selectParent(zone: Zone) {
        this.selected_parent.set(zone);
        this.model.update((model) => ({ ...model, parent_id: zone.id }));
    }

    /** Make the zone a video wall, or a single display */
    public setVideoWall(enabled: boolean) {
        this.setLayout(
            enabled
                ? normaliseVideoWallLayout(this.zone.sign_layout) ||
                      NEW_VIDEO_WALL_LAYOUT
                : '',
        );
    }

    public setLayout(sign_layout: string | null | undefined) {
        this.model.update((model) => ({
            ...model,
            sign_layout: sign_layout || '',
        }));
    }

    /** Change the rows and columns of the wall, keeping the cells that fit */
    public resize(rows: number, columns: number) {
        const cells = resizeVideoWallCells(
            videoWallCells(this.model().sign_layout),
            rows,
            columns,
        );
        // A wall keeps at least one display
        if (!cells.some((row) => row.includes(true))) cells[0][0] = true;
        this.setLayout(videoWallLayout(cells));
    }

    /** Resize from a size input, and show the size that the wall took */
    public setSize(event: Event, axis: 'rows' | 'columns') {
        const input = event.target as HTMLInputElement;
        const value = Number(input.value);
        const { rows, columns } = this.grid();
        if (axis === 'rows') this.resize(value, columns);
        else this.resize(rows, value);
        input.value = `${this.grid()[axis]}`;
    }

    public async saveZone() {
        await submit(this.form, async () => {
            this.loading.set(true);
            this._dialog_ref.disableClose = true;
            try {
                const result = await this._data.onSave(this.zone, this.model());
                if (result) this._dialog_ref.close(result);
            } finally {
                this.loading.set(false);
                this._dialog_ref.disableClose = false;
            }
        });
    }
}
