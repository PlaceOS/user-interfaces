import { Clipboard } from '@angular/cdk/clipboard';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    Component,
    computed,
    effect,
    inject,
    OnDestroy,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { i18n, notifySuccess } from '@placeos/common';
import {
    FormFieldComponent,
    getMapDetails,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { hasMap3D } from 'libs/map-3d/src/lib/annotations';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { SearchbarComponent } from '../ui/searchbar.component';
import { isApiUpload, MapRow } from './map-list.utilities';
import { MapManagementService } from './map-management.service';

@Component({
    selector: '[app-map-manager]',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <div class="flex items-center space-x-2 px-8 pt-4">
                    <h2 class="text-2xl font-medium">
                        {{ 'APP.CONCIERGE.MAPS_HEADER' | translate }}
                    </h2>
                    <div class="w-2 flex-1"></div>
                    <searchbar (modelChange)="setSearch($event)"></searchbar>
                    <a
                        btn
                        ripple
                        class="w-52 whitespace-nowrap"
                        target="_blank"
                        rel="opener"
                        [href]="studio_url()"
                    >
                        <div class="flex items-center space-x-2">
                            <icon>open_in_new</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.MAPS_OPEN_STUDIO' | translate
                                }}
                            </div>
                        </div>
                    </a>
                </div>
                <div class="bg-base-100 flex h-20 items-center space-x-2 px-8">
                    <app-form-field class="no-subscript w-60">
                        <app-select
                            [ngModel]="options().building || ''"
                            (ngModelChange)="setBuilding($event)"
                            [placeholder]="
                                'APP.CONCIERGE.MAPS_ALL_BUILDINGS' | translate
                            "
                        >
                            <app-option value="">
                                {{
                                    'APP.CONCIERGE.MAPS_ALL_BUILDINGS'
                                        | translate
                                }}
                            </app-option>
                            @for (building of buildings(); track building.id) {
                                <app-option [value]="building.id">
                                    {{ building.display_name || building.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                    <div class="w-2 flex-1"></div>
                    <div class="text-sm opacity-70">
                        {{
                            'APP.CONCIERGE.MAPS_COUNT'
                                | translate: { count: rows().length }
                        }}
                    </div>
                </div>
                <div class="content-area relative flex-1">
                    <!-- One element scrolls both ways, so the header and the
                         pinned columns stay in view. Padding is on the inner
                         block, because pinned columns stop at the padding
                         edge of the scroller. -->
                    <div class="absolute inset-0 overflow-auto">
                        <div class="px-8">
                            <simple-table
                                class="text-sm"
                                density="comfortable"
                                [data]="rows()"
                                [empty_message]="
                                    'APP.CONCIERGE.MAPS_EMPTY' | translate
                                "
                                [columns]="[
                                    {
                                        key: 'map_id',
                                        name: ' ',
                                        content: thumbnail_template,
                                        size: '5.5rem',
                                        sortable: false,
                                    },
                                    {
                                        key: 'name',
                                        name:
                                            'APP.CONCIERGE.LEVELS_NAME'
                                            | translate,
                                        content: name_template,
                                        size: 'minmax(14rem, 1.5fr)',
                                        sticky: 'start',
                                    },
                                    {
                                        key: 'building',
                                        name: 'RESOURCE.BUILDING' | translate,
                                        size: 'minmax(10rem, 1fr)',
                                    },
                                    {
                                        key: 'map_short',
                                        name:
                                            'APP.CONCIERGE.LEVELS_MAP_URL'
                                            | translate,
                                        content: url_template,
                                        size: 'minmax(12rem, 1.5fr)',
                                    },
                                    {
                                        key: 'actions',
                                        name: ' ',
                                        content: action_template,
                                        size: actions_size(),
                                        sortable: false,
                                        sticky: 'end',
                                    },
                                ]"
                                [sortable]="true"
                            ></simple-table>
                            <div class="h-20 w-full"></div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
        <ng-template #thumbnail_template let-row="row">
            <div
                class="bg-base-200 mx-3 flex h-10 w-16 items-center justify-center overflow-hidden rounded"
            >
                @if (thumbnailSrc(row); as src) {
                    <img
                        class="max-h-full max-w-full"
                        loading="lazy"
                        [src]="src"
                        [alt]="row.name"
                        (error)="markBroken(row.id)"
                    />
                } @else {
                    <icon class="text-xl opacity-40">map</icon>
                }
            </div>
        </ng-template>
        <!-- Name, 3D badge and ID on one line. Click to copy the ID. -->
        <ng-template #name_template let-row="row" let-data="data">
            <button
                type="button"
                class="flex min-w-0 items-center gap-2 px-3 text-left"
                (click)="copyToClipboard(row.id)"
            >
                <span class="truncate">{{ data }}</span>
                @if (has_3d().has(row.map_id)) {
                    <span
                        badge-3d
                        class="bg-base-200 text-base-content shrink-0 rounded px-1.5 text-[0.625rem] leading-4 font-semibold"
                        [title]="'APP.CONCIERGE.MAPS_3D_BADGE' | translate"
                    >
                        3D
                    </span>
                }
                <span
                    class="min-w-0 flex-1 truncate font-mono text-xs opacity-60"
                >
                    {{ row.id }}
                </span>
            </button>
        </ng-template>
        <ng-template #url_template let-row="row">
            <div class="flex min-w-0 flex-1 items-center gap-1 px-3">
                <a
                    class="text-info min-w-0 flex-1 truncate font-mono text-xs underline"
                    target="_blank"
                    [href]="row.map_id"
                    [title]="row.map_id"
                >
                    {{ row.map_label }}
                </a>
                <button
                    icon
                    default
                    ripple
                    class="shrink-0 text-[0.8rem]"
                    [appTooltip]="'APP.CONCIERGE.MAPS_COPY_URL' | translate"
                    (click)="copyToClipboard(row.map_id)"
                    [attr.aria-label]="
                        'APP.CONCIERGE.MAPS_COPY_URL' | translate
                    "
                >
                    <icon class="text-[1.5em]">content_copy</icon>
                </button>
            </div>
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    (click)="editMap(row)"
                    [appTooltip]="'APP.CONCIERGE.MAPS_EDIT' | translate"
                    [attr.aria-label]="'APP.CONCIERGE.MAPS_EDIT' | translate"
                >
                    <icon class="text-[1.5em]">edit</icon>
                </button>
                @if (can_convert_3d()) {
                    <button
                        icon
                        default
                        ripple
                        convert-3d
                        class="text-[0.8rem]"
                        (click)="convertTo3D(row)"
                        [appTooltip]="convertLabel(row) | translate"
                        [attr.aria-label]="convertLabel(row) | translate"
                    >
                        <icon class="text-[1.5em]">view_in_ar</icon>
                    </button>
                }
                @if (wayfinding()) {
                    <button
                        icon
                        default
                        ripple
                        wayfinding
                        class="text-[0.8rem]"
                        (click)="editWayfinding(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.WAYFINDING_EDIT' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.WAYFINDING_EDIT' | translate
                        "
                    >
                        <icon class="text-[1.5em]">directions</icon>
                    </button>
                }
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon class="text-[1.5em]">more_vert</icon>
                </button>
                <ng-template #menu
                    ><div cdkMenu>
                        <a
                            cdkMenuItem
                            target="_blank"
                            rel="opener"
                            [href]="levelStudioUrl(row)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">open_in_new</icon>
                                <span>{{
                                    'APP.CONCIERGE.MAPS_OPEN_STUDIO' | translate
                                }}</span>
                            </div>
                        </a>
                        <button cdkMenuItem (click)="editLevel(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">tune</icon>
                                <span>{{
                                    'APP.CONCIERGE.MAPS_EDIT_LEVEL' | translate
                                }}</span>
                            </div>
                        </button>
                    </div></ng-template
                >
            </div>
        </ng-template>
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

            app-form-field {
                height: 3.25rem;
            }
        `,
    ],
    imports: [
        ApplicationSidebarComponent,
        SearchbarComponent,
        SimpleTableComponent,
        IconComponent,
        TranslatePipe,
        FormsModule,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TooltipDirective,
    ],
})
export class MapManagerComponent implements OnDestroy {
    private readonly _manager = inject(MapManagementService);
    private readonly _router = inject(Router);
    private readonly _clipboard = inject(Clipboard);
    /** Object URLs of the maps fetched through the API, by map URL; '' when the fetch failed. */
    private readonly _thumbnails = signal<ReadonlyMap<string, string>>(
        new Map(),
    );
    private readonly _loading = new Set<string>();

    constructor() {
        effect(() => {
            for (const row of this.rows()) this._loadThumbnail(row.map_id);
        });
    }

    public ngOnDestroy() {
        for (const url of this._thumbnails().values()) {
            if (url) URL.revokeObjectURL(url);
        }
    }

    /** The image to show for a row: the map fetched with the session's token, or nothing until it arrives or when it failed. */
    public thumbnailSrc(row: MapRow): string | null {
        if (this.broken().has(row.id)) return null;
        const loaded = this._thumbnails().get(row.map_id);
        if (loaded !== undefined) return loaded || null;
        return isApiUpload(row.map_id) ? null : row.map_id;
    }

    private async _loadThumbnail(url: string) {
        if (!url || this._loading.has(url)) return;
        this._loading.add(url);
        try {
            const details = await getMapDetails(url);
            if (hasMap3D(details.raw_data)) {
                this.has_3d.update((set) => new Set(set).add(url));
            }
            const object_url = URL.createObjectURL(
                new Blob([details.raw_data], { type: 'image/svg+xml' }),
            );
            this._thumbnails.update((map) => new Map(map).set(url, object_url));
        } catch {
            this._thumbnails.update((map) => new Map(map).set(url, ''));
        }
    }

    public readonly rows = this._manager.rows;
    public readonly options = this._manager.options;
    public readonly buildings = this._manager.buildings;
    public readonly broken = signal<ReadonlySet<string>>(new Set());
    public readonly can_convert_3d = this._manager.can_convert_3d;
    public readonly wayfinding = this._manager.wayfinding;
    /** Map URLs of the maps that have a 3D view */
    public readonly has_3d = signal<ReadonlySet<string>>(new Set());

    public readonly building_count = computed(() => this.buildings().length);
    /** Width of the actions column for its 2 to 4 buttons */
    public readonly actions_size = computed(() => {
        const extra = Number(this.can_convert_3d()) + Number(this.wayfinding());
        return ['5.5rem', '7.75rem', '10.125rem'][extra];
    });
    /** Map Studio links use `rel="opener"` so Studio can ask for the token */
    public readonly studio_url = computed(() => this._manager.studioUrl());

    public setSearch(search: string) {
        this._manager.setSearchString(search);
    }

    public setBuilding(building: string) {
        this._manager.setFilters({ building: building || undefined });
    }

    public editMap(row: MapRow) {
        this._router.navigate(['/map-management', row.id]);
    }

    public editWayfinding(row: MapRow) {
        if (!this.wayfinding()) return;
        this._router.navigate(['/map-management', row.id, 'wayfinding']);
    }

    public convertTo3D(row: MapRow) {
        if (!this.can_convert_3d()) return;
        this._router.navigate(['/map-management', row.id, '3d']);
    }

    /** Locale key of the 3D action: convert a flat map, or edit a 3D view. */
    public convertLabel(row: MapRow): string {
        return this.has_3d().has(row.map_id)
            ? 'APP.CONCIERGE.MAPS_3D_EDIT'
            : 'APP.CONCIERGE.MAPS_3D_CONVERT';
    }

    /** Map Studio on the level of the row */
    public levelStudioUrl(row: MapRow) {
        return this._manager.studioUrl(row.id);
    }

    public editLevel(row: MapRow) {
        this._manager.editLevel(row.level);
    }

    public markBroken(id: string) {
        this.broken.update((set) => new Set([...set, id]));
    }

    public copyToClipboard(value: string) {
        if (this._clipboard.copy(value)) {
            notifySuccess(i18n('APP.CONCIERGE.MAPS_COPIED'));
        }
    }
}
