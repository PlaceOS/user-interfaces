import {
    CdkDragDrop,
    DragDropModule,
    moveItemInArray,
} from '@angular/cdk/drag-drop';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    afterNextRender,
    Component,
    computed,
    ElementRef,
    inject,
    Injector,
    linkedSignal,
    signal,
    viewChildren,
} from '@angular/core';
import { i18n, LocaleService } from '@placeos/common';
import {
    IconComponent,
    LoadErrorComponent,
    MediaDurationPipe,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    type PlaylistItem,
    type PlaylistItemSchedule,
    type PlaylistSchedule,
} from '@placeos/ts-client';
import { MediaPreviewService } from '../media/media-preview.service';
import { MediaThumbnailComponent } from '../shared/media-thumbnail.component';
import { scheduleSummary } from '../shared/schedule-summary.util';
import { storedSignal } from '../shared/stored-signal';
import { SignageContextService } from '../signage-context.service';
import { playlistItemSchedule } from '../signage-models';
import {
    isMediaExpired,
    playlistLoopDuration,
    playlistNextPlayTime,
    playlistScheduleExpiryTooltip,
    playlistScheduleNextPlayLabels,
} from '../signage-playlist.util';
import { PlaylistActionsComponent } from './playlist-actions.component';
import { SignagePlaylistService } from './signage-playlist.service';

const NEXT_PLAY_SORT_STORAGE_KEY = 'PlaceOS.SIGNAGE:playlist-next-play-sort:v1';

@Component({
    selector: 'playlist-items',
    template: `
        @if (selected_playlist()) {
            <div
                class="bg-base-100 border-base-300 mx-2 hidden items-center gap-2 rounded-b-lg border px-4 py-3 lg:flex"
            >
                <icon class="shrink-0 text-2xl opacity-60">playlist_play</icon>
                <div class="min-w-0 flex-1">
                    <h4 class="truncate text-lg font-medium">
                        {{ selected_playlist().name }}
                    </h4>
                </div>
                <playlist-actions />
            </div>
            @if (!loading() && items().length > 0 && !is_distribution()) {
                <div
                    class="text-base-content/60 flex items-center gap-1 px-4 pt-2 text-xs"
                    [appTooltip]="
                        'SIGNAGE_MANAGER.PLAYLIST_LOOP_TOOLTIP' | translate
                    "
                >
                    <icon class="text-sm">timer</icon>
                    {{
                        'SIGNAGE_MANAGER.PLAYLIST_LOOP_DURATION'
                            | translate
                                : {
                                      count: items().length,
                                      duration:
                                          loop_duration() / 1000
                                          | mediaDuration,
                                  }
                    }}
                </div>
            }
            @if (loading()) {
                <div
                    class="flex flex-1 flex-col items-center justify-center space-y-3 p-8 opacity-70"
                >
                    <app-spinner diameter="32" />
                    <p>
                        {{
                            'SIGNAGE_MANAGER.LOADING_PLAYLIST_ITEMS' | translate
                        }}
                    </p>
                </div>
            } @else if (load_error()) {
                <load-error class="flex-1" (retry)="reloadItems()" />
            } @else if (items().length > 0 && !is_distribution()) {
                <div
                    class="motion-sortable w-full flex-1 overflow-auto px-3 py-2"
                    cdkDropList
                    role="list"
                    (cdkDropListDropped)="onDrop($event)"
                >
                    @for (row of keyed_items(); track row.key) {
                        @let item = row.item;
                        <div cdkDrag role="listitem" class="mb-2">
                            <!-- The row is a large click target. The button inside
                             it is the keyboard and screen reader control. -->
                            <div
                                class="bg-base-100 border-base-300 flex cursor-pointer items-center gap-3 rounded-lg border p-2 transition-colors"
                                [class.bg-primary]="
                                    isItemSelected(item, $index)
                                "
                                [class.text-primary-content]="
                                    isItemSelected(item, $index)
                                "
                                [class.hover:bg-base-200]="
                                    !isItemSelected(item, $index)
                                "
                                [class.expired-item]="
                                    isExpired(item) &&
                                    !isItemSelected(item, $index)
                                "
                                [class.ring-2]="isBulkItemSelected($index)"
                                [class.ring-primary]="
                                    isBulkItemSelected($index)
                                "
                                (click)="selectItem(item, $index)"
                            >
                                <icon
                                    cdkDragHandle
                                    class="shrink-0 cursor-grab opacity-40"
                                    >drag_indicator</icon
                                >
                                <input
                                    type="checkbox"
                                    [checked]="isBulkItemSelected($index)"
                                    [attr.aria-label]="
                                        'SIGNAGE_MANAGER.SELECT_MEDIA'
                                            | translate: { name: item.name }
                                    "
                                    (click)="$event.stopPropagation()"
                                    (change)="toggleSelection($index)"
                                />
                                <media-thumbnail
                                    [item]="item"
                                    [cover]="true"
                                    class="bg-base-300 h-12 w-16 shrink-0 overflow-hidden rounded"
                                    [class.opacity-60]="isExpired(item)"
                                />
                                <button
                                    #item_row
                                    type="button"
                                    class="min-w-0 flex-1 text-left"
                                    [attr.aria-current]="
                                        isItemSelected(item, $index)
                                            ? 'true'
                                            : null
                                    "
                                >
                                    <span
                                        class="block truncate text-sm font-medium"
                                    >
                                        {{ item.name }}
                                    </span>
                                    <span class="flex items-center gap-2">
                                        <span
                                            class="rounded px-1.5 py-0.5 text-[10px] capitalize"
                                            [class.bg-info]="
                                                item.media_type === 'video'
                                            "
                                            [class.text-info-content]="
                                                item.media_type === 'video'
                                            "
                                            [class.bg-warning]="
                                                item.media_type === 'image'
                                            "
                                            [class.text-warning-content]="
                                                item.media_type === 'image'
                                            "
                                            [class.bg-success]="
                                                item.media_type === 'webpage'
                                            "
                                            [class.text-success-content]="
                                                item.media_type === 'webpage'
                                            "
                                            [class.bg-error]="
                                                item.media_type === 'plugin'
                                            "
                                            [class.text-error-content]="
                                                item.media_type === 'plugin'
                                            "
                                        >
                                            {{ item.media_type }}
                                        </span>
                                        @if (isExpired(item)) {
                                            <span
                                                expired-badge
                                                class="bg-error text-error-content rounded px-1.5 py-0.5 text-[10px] font-bold"
                                            >
                                                {{
                                                    'SIGNAGE_MANAGER.EXPIRED'
                                                        | translate
                                                }}
                                            </span>
                                        }
                                        @if (item.play_time) {
                                            <span
                                                class="font-mono text-[10px] opacity-60"
                                            >
                                                {{
                                                    item.play_time / 1000
                                                        | mediaDuration
                                                }}
                                            </span>
                                        }
                                    </span>
                                </button>
                                <button
                                    icon
                                    default
                                    type="button"
                                    ripple
                                    [cdkMenuTriggerFor]="item_menu"
                                    (click)="$event.stopPropagation()"
                                    [attr.aria-label]="
                                        'SIGNAGE_MANAGER.ACTIONS_FOR'
                                            | translate: { name: item.name }
                                    "
                                >
                                    <icon>more_vert</icon>
                                </button>
                                <ng-template #item_menu
                                    ><div cdkMenu>
                                        <button
                                            type="button"
                                            cdkMenuItem
                                            (click)="previewItem(item)"
                                        >
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <icon class="text-2xl"
                                                    >visibility</icon
                                                >
                                                <div class="pr-2">
                                                    {{
                                                        'COMMON.PREVIEW'
                                                            | translate
                                                    }}
                                                </div>
                                            </div>
                                        </button>
                                        @if (can_update()) {
                                            <button
                                                type="button"
                                                cdkMenuItem
                                                [disabled]="$first"
                                                (click)="moveItem($index, -1)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl"
                                                        >arrow_upward</icon
                                                    >
                                                    <div class="pr-2">
                                                        {{
                                                            'SIGNAGE_MANAGER.PLAYLIST_ITEM_MOVE_UP'
                                                                | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                            <button
                                                type="button"
                                                cdkMenuItem
                                                [disabled]="$last"
                                                (click)="moveItem($index, 1)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl"
                                                        >arrow_downward</icon
                                                    >
                                                    <div class="pr-2">
                                                        {{
                                                            'SIGNAGE_MANAGER.PLAYLIST_ITEM_MOVE_DOWN'
                                                                | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                            <button
                                                type="button"
                                                cdkMenuItem
                                                (click)="
                                                    removeItem(item, $index)
                                                "
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon
                                                        class="text-error text-2xl"
                                                    >
                                                        delete
                                                    </icon>
                                                    <div class="pr-2">
                                                        {{
                                                            'SIGNAGE_MANAGER.REMOVE_FROM_PLAYLIST'
                                                                | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                        }
                                    </div></ng-template
                                >
                            </div>
                        </div>
                    }
                </div>
            } @else if (items().length > 0) {
                <div class="w-full flex-1 overflow-auto px-3 py-2" role="list">
                    <div
                        class="-mt-2 mb-2 flex items-center justify-between gap-2 lg:mt-0"
                    >
                        <button
                            type="button"
                            class="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium"
                            [class.text-base-content/70]="!sort_by_next_play()"
                            [class.hover:bg-base-200]="!sort_by_next_play()"
                            [class.bg-base-content]="sort_by_next_play()"
                            [class.text-base-100]="sort_by_next_play()"
                            [class.hover:bg-base-content/80]="
                                sort_by_next_play()
                            "
                            ripple
                            [attr.aria-pressed]="sort_by_next_play()"
                            [appTooltip]="
                                'SIGNAGE_MANAGER.SORT_NEXT_PLAY_TOOLTIP'
                                    | translate
                            "
                            (click)="toggleNextPlaySort()"
                        >
                            <icon class="text-base">schedule</icon>
                            <span class="mr-2">{{
                                'SIGNAGE_MANAGER.SORT_NEXT_PLAY' | translate
                            }}</span>
                        </button>
                        <button
                            type="button"
                            class="text-base-content/70 hover:bg-base-200 flex w-28 items-center justify-center gap-1 rounded px-2 py-1 text-xs font-medium"
                            ripple
                            (click)="toggleAllSchedules($event)"
                        >
                            <icon class="text-base">{{
                                allSchedulesCollapsed()
                                    ? 'unfold_more'
                                    : 'unfold_less'
                            }}</icon>
                            <span class="mr-2">{{
                                (allSchedulesCollapsed()
                                    ? 'COMMON.EXPAND_ALL'
                                    : 'COMMON.COLLAPSE_ALL'
                                ) | translate
                            }}</span>
                        </button>
                    </div>
                    @for (row of distribution_rows(); track row.key) {
                        @let item = row.item;
                        @let schedule = itemSchedule(item, row.index);
                        <div role="listitem" class="mb-2">
                            <div
                                class="bg-base-100 border-base-300 cursor-pointer rounded-lg border p-2 transition-colors"
                                [class.bg-primary]="
                                    isItemSelected(item, row.index)
                                "
                                [class.text-primary-content]="
                                    isItemSelected(item, row.index)
                                "
                                [class.hover:bg-base-200]="
                                    !isItemSelected(item, row.index)
                                "
                                [class.expired-item]="
                                    isExpired(item) &&
                                    !isItemSelected(item, row.index)
                                "
                                [class.ring-2]="isBulkItemSelected(row.index)"
                                [class.ring-primary]="
                                    isBulkItemSelected(row.index)
                                "
                                (click)="selectItem(item, row.index)"
                            >
                                <div class="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        [checked]="
                                            isBulkItemSelected(row.index)
                                        "
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.SELECT_MEDIA'
                                                | translate: { name: item.name }
                                        "
                                        (click)="$event.stopPropagation()"
                                        (change)="toggleSelection(row.index)"
                                    />
                                    <media-thumbnail
                                        [item]="item"
                                        [cover]="true"
                                        class="bg-base-300 h-12 w-16 shrink-0 overflow-hidden rounded"
                                        [class.opacity-60]="isExpired(item)"
                                    />
                                    <button
                                        type="button"
                                        class="min-w-0 flex-1 text-left"
                                        [attr.aria-current]="
                                            isItemSelected(item, row.index)
                                                ? 'true'
                                                : null
                                        "
                                    >
                                        <span
                                            class="block truncate text-sm font-medium"
                                        >
                                            {{ item.name }}
                                        </span>
                                        <span class="flex items-center gap-2">
                                            <span
                                                class="rounded px-1.5 py-0.5 text-[10px] capitalize"
                                                [class.bg-info]="
                                                    item.media_type === 'video'
                                                "
                                                [class.text-info-content]="
                                                    item.media_type === 'video'
                                                "
                                                [class.bg-warning]="
                                                    item.media_type === 'image'
                                                "
                                                [class.text-warning-content]="
                                                    item.media_type === 'image'
                                                "
                                                [class.bg-success]="
                                                    item.media_type ===
                                                    'webpage'
                                                "
                                                [class.text-success-content]="
                                                    item.media_type ===
                                                    'webpage'
                                                "
                                                [class.bg-error]="
                                                    item.media_type === 'plugin'
                                                "
                                                [class.text-error-content]="
                                                    item.media_type === 'plugin'
                                                "
                                            >
                                                {{ item.media_type }}
                                            </span>
                                            @if (isExpired(item)) {
                                                <span
                                                    expired-badge
                                                    class="bg-error text-error-content rounded px-1.5 py-0.5 text-[10px] font-bold"
                                                >
                                                    {{
                                                        'SIGNAGE_MANAGER.EXPIRED'
                                                            | translate
                                                    }}
                                                </span>
                                            }
                                            @if (item.play_time) {
                                                <span
                                                    class="font-mono text-[10px] opacity-60"
                                                >
                                                    {{
                                                        item.play_time / 1000
                                                            | mediaDuration
                                                    }}
                                                </span>
                                            }
                                        </span>
                                    </button>
                                    <button
                                        icon
                                        default
                                        type="button"
                                        ripple
                                        [cdkMenuTriggerFor]="
                                            distribution_item_menu
                                        "
                                        (click)="$event.stopPropagation()"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.ACTIONS_FOR'
                                                | translate: { name: item.name }
                                        "
                                    >
                                        <icon>more_vert</icon>
                                    </button>
                                    <ng-template #distribution_item_menu
                                        ><div cdkMenu>
                                            <button
                                                type="button"
                                                cdkMenuItem
                                                (click)="previewItem(item)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl"
                                                        >visibility</icon
                                                    >
                                                    <div class="pr-2">
                                                        {{
                                                            'COMMON.PREVIEW'
                                                                | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                            @if (can_update()) {
                                                <button
                                                    type="button"
                                                    cdkMenuItem
                                                    (click)="
                                                        editItemSchedule(
                                                            schedule
                                                        )
                                                    "
                                                >
                                                    <div
                                                        class="flex items-center space-x-2"
                                                    >
                                                        <icon class="text-2xl"
                                                            >edit_calendar</icon
                                                        >
                                                        <div class="pr-2">
                                                            {{
                                                                'SIGNAGE_MANAGER.EDIT_SCHEDULE'
                                                                    | translate
                                                            }}
                                                        </div>
                                                    </div>
                                                </button>
                                                <button
                                                    type="button"
                                                    cdkMenuItem
                                                    (click)="
                                                        removeItem(
                                                            item,
                                                            row.index
                                                        )
                                                    "
                                                >
                                                    <div
                                                        class="flex items-center space-x-2"
                                                    >
                                                        <icon
                                                            class="text-error text-2xl"
                                                        >
                                                            delete
                                                        </icon>
                                                        <div class="pr-2">
                                                            {{
                                                                'SIGNAGE_MANAGER.REMOVE_FROM_PLAYLIST'
                                                                    | translate
                                                            }}
                                                        </div>
                                                    </div>
                                                </button>
                                            }
                                        </div></ng-template
                                    >
                                </div>
                                <div
                                    class="border-base-300 bg-base-100 text-base-content relative mt-4 flex flex-col gap-1 rounded-lg border text-sm"
                                >
                                    <button
                                        type="button"
                                        class="bg-base-100 absolute -top-3 left-4 flex items-center gap-1 rounded-lg px-2 text-xs font-medium"
                                        (click)="
                                            toggleSchedules(
                                                $event,
                                                item,
                                                row.index
                                            )
                                        "
                                        [attr.aria-expanded]="
                                            schedulesOpen(item, row.index)
                                        "
                                    >
                                        <span>{{
                                            'SIGNAGE_MANAGER.NAV_SCHEDULES'
                                                | translate
                                        }}</span>
                                        <icon class="text-base">{{
                                            schedulesOpen(item, row.index)
                                                ? 'expand_less'
                                                : 'expand_more'
                                        }}</icon>
                                    </button>
                                    @if (schedulesOpen(item, row.index)) {
                                        @if (schedule?.schedules?.length) {
                                            @for (
                                                item_schedule of schedule.schedules;
                                                track $index
                                            ) {
                                                <div
                                                    class="rounded-md p-2"
                                                    [attr.tabindex]="
                                                        schedule_tooltips().get(
                                                            item_schedule
                                                        )
                                                            ? 0
                                                            : null
                                                    "
                                                    [appTooltip]="
                                                        schedule_tooltips().get(
                                                            item_schedule
                                                        )
                                                    "
                                                >
                                                    {{
                                                        scheduleLabel(
                                                            item_schedule
                                                        )
                                                    }}
                                                </div>
                                            }
                                        } @else {
                                            <div
                                                class="text-base-content/60 rounded-md p-2"
                                            >
                                                {{
                                                    'SIGNAGE_MANAGER.NO_SCHEDULES'
                                                        | translate
                                                }}
                                            </div>
                                        }
                                    }
                                </div>
                            </div>
                        </div>
                    }
                </div>
            } @else {
                <div
                    class="text-base-content/70 flex flex-1 flex-col items-center justify-center space-y-2 p-8"
                >
                    <icon class="text-6xl">queue_music</icon>
                    <p>{{ 'SIGNAGE_MANAGER.NO_PLAYLIST_ITEMS' | translate }}</p>
                    @if (can_update()) {
                        <button
                            btn
                            type="button"
                            ripple
                            class="inverse"
                            (click)="addMedia()"
                        >
                            {{
                                'SIGNAGE_MANAGER.ADD_MEDIA_TOOLTIP' | translate
                            }}
                        </button>
                    }
                </div>
            }
            @if (selected_count() > 0) {
                <footer
                    class="bg-base-100 border-base-300 sticky bottom-2 z-20 mx-2 mt-2 flex items-center justify-between gap-2 rounded-xl border p-2 shadow-lg"
                    aria-live="polite"
                >
                    <div class="flex items-center gap-3">
                        <button
                            icon
                            type="button"
                            ripple
                            class="hover:bg-base-200 rounded-xl"
                            [attr.aria-label]="
                                'SIGNAGE_MANAGER.CLEAR_SELECTED_PLAYLIST_ITEMS'
                                    | translate
                            "
                            [appTooltip]="
                                'SIGNAGE_MANAGER.CLEAR_SELECTED_PLAYLIST_ITEMS'
                                    | translate
                            "
                            (click)="clearSelection()"
                        >
                            <icon>close</icon>
                        </button>
                        <div class="font-medium">
                            {{
                                'COMMON.SELECTED_COUNT'
                                    | translate: { count: selected_count() }
                            }}
                        </div>
                    </div>
                    @if (can_update()) {
                        <div class="flex items-center gap-2">
                            @if (is_distribution()) {
                                <button
                                    icon
                                    default
                                    type="button"
                                    ripple
                                    (click)="applyScheduleToSelected()"
                                    [appTooltip]="
                                        'SIGNAGE_MANAGER.APPLY_SCHEDULE'
                                            | translate
                                    "
                                    [attr.aria-label]="
                                        'SIGNAGE_MANAGER.APPLY_SCHEDULE'
                                            | translate
                                    "
                                >
                                    <icon>edit_calendar</icon>
                                </button>
                            }
                            <button
                                icon
                                default
                                error
                                type="button"
                                ripple
                                (click)="deleteSelected()"
                                [appTooltip]="
                                    'SIGNAGE_MANAGER.REMOVE_SELECTED_FROM_PLAYLIST'
                                        | translate
                                "
                                [attr.aria-label]="
                                    'SIGNAGE_MANAGER.REMOVE_SELECTED_FROM_PLAYLIST'
                                        | translate
                                "
                            >
                                <icon>delete</icon>
                            </button>
                        </div>
                    }
                </footer>
            }
        } @else {
            <div
                class="text-base-content/70 flex flex-1 flex-col items-center justify-center space-y-2 p-8"
            >
                <icon class="text-6xl">playlist_play</icon>
                <p>{{ 'SIGNAGE_MANAGER.SELECT_PLAYLIST_ITEMS' | translate }}</p>
            </div>
        }
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
            }

            ::ng-deep .cdk-drag-preview {
                opacity: 0.6;
            }

            .cdk-drag-placeholder {
                opacity: 0.3;
            }

            /* Soft red tint on items that players skip, as their media expired.
             * An image layer, so it sits over the background colour that the
             * row and its hover state set. */
            .expired-item {
                --expired-tint: color-mix(
                    in srgb,
                    var(--error) 10%,
                    transparent
                );
                background-image: linear-gradient(
                    var(--expired-tint),
                    var(--expired-tint)
                );
            }
        `,
    ],
    imports: [
        DragDropModule,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        SpinnerComponent,
        TooltipDirective,
        IconComponent,
        LoadErrorComponent,
        MediaDurationPipe,
        TranslatePipe,
        MediaThumbnailComponent,
        PlaylistActionsComponent,
    ],
})
export class PlaylistItemsComponent {
    private readonly _context = inject(SignageContextService);
    private readonly _locale = inject(LocaleService);
    private readonly _media_preview = inject(MediaPreviewService);
    private readonly _playlist_service = inject(SignagePlaylistService);
    private readonly _injector = inject(Injector);
    private readonly _rows = viewChildren<ElementRef<HTMLElement>>('item_row');

    public readonly selected_playlist =
        this._playlist_service.selected_playlist;
    public readonly selected_item =
        this._playlist_service.selected_playlist_item;
    public readonly selected_item_index =
        this._playlist_service.selected_playlist_item_index;
    public readonly can_update = this._context.can_update;
    public readonly items = this._playlist_service.playlist_media_items;
    /** Saved items with their media. Same order and indices as `items` */
    private readonly _entries = this._playlist_service.playlist_item_entries;
    /**
     * Items with a key that moves with each item when the list is reordered,
     * so the rows between the two positions are not rebuilt. A media item can
     * be in the list more than once, so each copy is numbered.
     */
    public readonly keyed_items = computed(() => {
        const copies = new Map<string, number>();
        return this._entries().map(({ id, media }, index) => {
            const copy = copies.get(id) ?? 0;
            copies.set(id, copy + 1);
            return { key: `${id}#${copy}`, item: media, index };
        });
    });
    /**
     * Shows distribution items by when they next play. Only changes the view.
     * Kept in the browser, so distribution playlists open sorted once chosen.
     */
    public readonly sort_by_next_play = storedSignal(
        NEXT_PLAY_SORT_STORAGE_KEY,
        (stored) => stored === 'true',
    );
    /**
     * Time the next plays are counted from. Set when the sort is turned on
     * and when the playlist or its schedules change, so rows do not move
     * while they are being worked on.
     */
    private readonly _sort_time = linkedSignal({
        source: () =>
            [
                this.selected_playlist()?.id,
                this.item_schedule_list(),
                this.sort_by_next_play(),
            ] as const,
        computation: () => Date.now(),
    });
    /**
     * Distribution rows, in saved order or by next play. Rows keep their
     * saved index, so selection and item actions use the saved item. Items
     * with no plays left go last, in saved order.
     */
    public readonly distribution_rows = computed(() => {
        const rows = this.keyed_items();
        if (!this.sort_by_next_play()) return rows;
        const now = this._sort_time();
        const next_plays = new Map(
            rows.map((row) => [
                row.key,
                playlistNextPlayTime(
                    this.itemSchedule(row.item, row.index).schedules || [],
                    now,
                ) ?? Infinity,
            ]),
        );
        return [...rows].sort((a, b) => {
            const a_next = next_plays.get(a.key)!;
            const b_next = next_plays.get(b.key)!;
            return a_next === b_next ? 0 : a_next - b_next;
        });
    });
    /** Only show the spinner when there are no items to show yet */
    public readonly loading = computed(
        () =>
            this._playlist_service.playlist_media_loading() &&
            !this.items().length,
    );
    /** Whether the items failed to load */
    public readonly load_error = this._playlist_service.playlist_media_error;
    /** Time in milliseconds to play each item once */
    public readonly loop_duration = computed(() =>
        playlistLoopDuration(
            this.items(),
            this.selected_playlist()?.default_duration,
        ),
    );
    public readonly item_schedules =
        this._playlist_service.playlist_item_schedules;
    public readonly item_schedule_list =
        this._playlist_service.playlist_item_schedule_list;
    public readonly is_distribution = () =>
        !!this.selected_playlist()?.distribution;
    public readonly collapsed_schedules = signal<Record<string, boolean>>({});
    public readonly selected_indices = linkedSignal({
        source: () => [this.selected_playlist()?.id, this.items()] as const,
        computation: () => new Set<number>(),
    });
    public readonly selected_items = computed(() => {
        const selected_indices = this.selected_indices();
        return this.items().flatMap((item, index) =>
            selected_indices.has(index) ? [{ item, index }] : [],
        );
    });
    public readonly selected_count = computed(
        () => this.selected_items().length,
    );

    public addMedia() {
        const playlist = this.selected_playlist();
        if (playlist) this._playlist_service.pickMediaForPlaylist(playlist);
    }

    public selectItem(item: PlaylistItem, index: number) {
        this._playlist_service.selected_playlist_item.set(item);
        this._playlist_service.selected_playlist_item_index.set(index);
    }

    /** Whether the item is past its end date, so players skip it */
    public isExpired(item: PlaylistItem) {
        return isMediaExpired(item);
    }

    public isItemSelected(item: PlaylistItem, index: number) {
        return (
            this.selected_item()?.id === item.id &&
            this.selected_item_index() === index
        );
    }

    public isBulkItemSelected(index: number) {
        return this.selected_indices().has(index);
    }

    public toggleSelection(index: number) {
        this.selected_indices.update((indices) => {
            const selected_indices = new Set(indices);
            selected_indices.has(index)
                ? selected_indices.delete(index)
                : selected_indices.add(index);
            return selected_indices;
        });
    }

    public clearSelection() {
        this.selected_indices.set(new Set<number>());
    }

    /**
     * Schedule of the item at an index. Distribution items are schedule
     * item ids, so each copy of a media item has its own schedule.
     */
    public itemSchedule(item: PlaylistItem, index = -1) {
        return (
            this.item_schedules().get(this._itemId(item, index)) ||
            playlistItemSchedule({
                item_id: item.id,
                media: item,
            })
        );
    }

    public toggleNextPlaySort() {
        this.sort_by_next_play.update((sorted) => !sorted);
    }

    public scheduleLabel(schedule: Partial<PlaylistSchedule>) {
        return scheduleSummary(schedule, this._locale.locale);
    }

    /** Next plays tooltip of each item schedule. Updates when the schedules change. */
    public readonly schedule_tooltips = computed(
        () =>
            new Map(
                this.item_schedule_list().flatMap((item) =>
                    (item.schedules || []).map(
                        (schedule) =>
                            [schedule, this.scheduleTooltip(schedule)] as const,
                    ),
                ),
            ),
    );

    public scheduleTooltip(schedule: Partial<PlaylistSchedule>) {
        const labels = playlistScheduleNextPlayLabels(schedule);
        const expiry = playlistScheduleExpiryTooltip(schedule);
        return [
            `-- ${i18n('SIGNAGE_MANAGER.NEXT_5_PLAYS')} --`,
            ...(labels.length
                ? labels
                : [i18n('SIGNAGE_MANAGER.NO_UPCOMING_PLAY_TIMES')]),
            ...(expiry ? [`${i18n('FORM.EXPIRES_AT')}: ${expiry}`] : []),
        ].join('\n');
    }

    public scheduleKey(item: PlaylistItem, index: number) {
        const schedule = this.itemSchedule(item, index);
        return `${schedule.id || schedule.item_id || item.id}:${index}`;
    }

    public schedulesOpen(item: PlaylistItem, index: number) {
        return !this.collapsed_schedules()[this.scheduleKey(item, index)];
    }

    public toggleSchedules(event: Event, item: PlaylistItem, index: number) {
        event.preventDefault();
        event.stopPropagation();
        const key = this.scheduleKey(item, index);
        this.collapsed_schedules.update((state) => ({
            ...state,
            [key]: !state[key],
        }));
    }

    public allSchedulesCollapsed() {
        const items = this.items();
        return (
            items.length > 0 &&
            items.every((item, index) => !this.schedulesOpen(item, index))
        );
    }

    public toggleAllSchedules(event: Event) {
        event.preventDefault();
        event.stopPropagation();
        if (this.allSchedulesCollapsed()) {
            this.collapsed_schedules.set({});
            return;
        }
        const collapsed: Record<string, boolean> = {};
        this.items().forEach((item, index) => {
            collapsed[this.scheduleKey(item, index)] = true;
        });
        this.collapsed_schedules.set(collapsed);
    }

    public previewItem(item: PlaylistItem) {
        this._media_preview.previewMedia(item);
    }

    public editItemSchedule(schedule: PlaylistItemSchedule) {
        this._playlist_service.editPlaylistItemSchedules([schedule]);
    }

    public async applyScheduleToSelected() {
        const schedules = this.selected_items().map(({ item, index }) =>
            this.itemSchedule(item, index),
        );
        if (await this._playlist_service.editPlaylistItemSchedules(schedules)) {
            this.clearSelection();
        }
    }

    public async removeItem(item: PlaylistItem, item_index: number) {
        const playlist = this.selected_playlist();
        if (!playlist?.id || !item?.id) return;
        await this._playlist_service.removeMediaFromPlaylist(
            playlist.id,
            this._itemId(item, item_index),
            item_index,
        );
        if (this.isItemSelected(item, item_index)) {
            this._playlist_service.selected_playlist_item.set(null);
            this._playlist_service.selected_playlist_item_index.set(null);
        }
    }

    public async deleteSelected() {
        const playlist = this.selected_playlist();
        if (!playlist?.id) return;
        const selected_items = this.selected_items().map(({ item, index }) => ({
            id: this._itemId(item, index),
            index,
        }));
        if (
            await this._playlist_service.removeMediaItemsFromPlaylist(
                playlist.id,
                selected_items,
            )
        ) {
            this.clearSelection();
        }
    }

    /** Saved item id of the item at an index */
    private _itemId(item: PlaylistItem, index: number) {
        return this._entries()[index]?.id || item.id;
    }

    public reloadItems() {
        this._playlist_service.reloadPlaylistMedia();
    }

    public async onDrop(event: CdkDragDrop<PlaylistItem[]>) {
        await this._reorder(event.previousIndex, event.currentIndex);
    }

    /**
     * Move an item one place, for users who cannot drag. Keeps the focus
     * on the moved item, so it can be moved again.
     * @param offset -1 to move up, 1 to move down
     */
    public async moveItem(index: number, offset: -1 | 1) {
        const target = index + offset;
        const saved = this._reorder(index, target);
        afterNextRender(() => this._rows()[target]?.nativeElement.focus(), {
            injector: this._injector,
        });
        await saved;
    }

    private async _reorder(from: number, to: number) {
        if (!this.can_update() || this.is_distribution()) return;
        const playlist = this.selected_playlist();
        const current_items = [...this.items()];
        if (!playlist?.id || from === to) return;
        if (to < 0 || to >= current_items.length) return;
        moveItemInArray(current_items, from, to);
        await this._playlist_service.reorderPlaylistMedia(
            playlist.id,
            current_items.map((m) => m.id),
        );
    }
}
