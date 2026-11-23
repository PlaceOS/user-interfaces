import { DragDropModule } from '@angular/cdk/drag-drop';
import { NgTemplateOutlet } from '@angular/common';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    afterNextRender,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    input,
    linkedSignal,
    signal,
    untracked,
} from '@angular/core';
import {
    IconComponent,
    MediaDurationPipe,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { type PlaylistItem } from '@placeos/ts-client';
import { ImageGenService } from '../image-gen/image-gen.service';
import { IntersectDirective } from '../shared/intersect.directive';
import { mediaTypeLabel } from '../shared/media-labels.util';
import { MediaThumbnailComponent } from '../shared/media-thumbnail.component';
import { SignageContextService } from '../signage-context.service';
import { playlistMediaThumbnailUrl } from '../signage-playlist.util';
import { MediaSharedGroupsComponent } from './media-shared-groups.component';
import {
    clampMasonryAspectRatio,
    masonryAspectRatio,
    masonryColumns,
} from './media-view.util';
import { SignageMediaService } from './signage-media.service';

// Sentinel folder for media items without any tags.
const UNTAGGED = '\0untagged';
/** Media items added to the screen at a time */
const RENDER_STEP = 200;

/**
 * Tag chips of a media item in the list and grid layouts: the first two tags,
 * then a "+N" chip with the other tags in its tooltip.
 */
@Component({
    selector: 'media-tag-chips',
    template: `
        @for (tag of visible_tags(); track tag) {
            <span
                class="bg-info-light text-info truncate rounded-full px-2 py-1 font-medium"
                [class]="chip_class()"
            >
                {{ tag }}
            </span>
        }
        @if (other_tags().length > 0) {
            <span
                class="bg-info-light text-info rounded-full px-2 py-1 font-medium"
                [class]="chip_class()"
                [appTooltip]="other_tags().join(', ')"
            >
                +{{ other_tags().length }}
                <span class="sr-only">{{ other_tags().join(', ') }}</span>
            </span>
        }
    `,
    host: { class: 'contents' },
    imports: [TooltipDirective],
})
export class MediaTagChipsComponent {
    public readonly tags = input.required<readonly string[] | undefined>();
    /** Size classes of each chip */
    public readonly chip_class = input.required<string>();

    public readonly visible_tags = computed(() =>
        (this.tags() || []).slice(0, 2),
    );
    public readonly other_tags = computed(() => (this.tags() || []).slice(2));
}

@Component({
    selector: 'media-list',
    template: `
        @if (can_switch_groups()) {
            <nav
                class="tabs bg-base-100/95 border-base-300 sticky top-2 z-30 mx-2 rounded-xl border"
                [attr.aria-label]="
                    'SIGNAGE_MANAGER.MEDIA_GROUPS_ARIA' | translate
                "
            >
                @if (can_manage_all_groups()) {
                    <button
                        class="tab"
                        ripple
                        type="button"
                        [class.active]="!selected_group_id()"
                        [attr.aria-current]="!selected_group_id() || null"
                        (click)="selectGroup('')"
                    >
                        {{ 'SIGNAGE_MANAGER.ALL_GROUPS' | translate }}
                    </button>
                }
                @for (item of groups(); track item.group.id) {
                    <button
                        class="tab"
                        ripple
                        type="button"
                        [class.active]="selected_group_id() === item.group.id"
                        [attr.aria-current]="
                            selected_group_id() === item.group.id || null
                        "
                        (click)="selectGroup(item.group.id)"
                    >
                        {{ item.group.name }}
                    </button>
                }
            </nav>
        }

        <!-- Folder view: show tag folders until one is opened -->
        @if (view_mode() === 'folder' && selected_folder() === null) {
            <!-- Folders can still come from the tag counts after media fails -->
            @if (error()) {
                <ng-container [ngTemplateOutlet]="load_error" />
            }
            @if (folders().length > 0) {
                <div
                    class="grid w-full grid-cols-2 gap-4 p-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
                    role="list"
                >
                    @for (folder of folders(); track folder.id) {
                        <div
                            role="listitem"
                            class="motion-fade-in border-base-300 bg-base-100 hover:border-info relative flex rounded-lg border hover:shadow-xl"
                        >
                            <button
                                type="button"
                                ripple
                                class="flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg p-4"
                                (click)="openFolder(folder.id)"
                            >
                                <icon class="text-warning -my-2 text-8xl">{{
                                    folder.untagged ? 'folder_open' : 'folder'
                                }}</icon>
                                <div
                                    class="text-base-content w-full truncate text-center font-medium"
                                    [appTooltip]="
                                        folder.untagged
                                            ? ('SIGNAGE_MANAGER.UNTAGGED'
                                              | translate)
                                            : folder.id
                                    "
                                >
                                    @if (folder.untagged) {
                                        {{
                                            'SIGNAGE_MANAGER.UNTAGGED'
                                                | translate
                                        }}
                                    } @else {
                                        {{ folder.id }}
                                    }
                                </div>
                                <div class="text-base-content/60 text-xs">
                                    {{
                                        'COMMON.ITEM_COUNT'
                                            | translate
                                                : { count: folder.count }
                                                : folder.count
                                    }}
                                </div>
                            </button>
                            @if (!folder.untagged && can_update_media_tags()) {
                                <button
                                    icon
                                    default
                                    type="button"
                                    ripple
                                    class="absolute top-2 right-2 z-10 text-sm"
                                    [cdkMenuTriggerFor]="folder_menu"
                                    [cdkMenuTriggerData]="{ folder }"
                                    [attr.aria-label]="
                                        'SIGNAGE_MANAGER.MEDIA_TAG_ACTIONS'
                                            | translate: { tag: folder.id }
                                    "
                                >
                                    <icon>more_vert</icon>
                                </button>
                            }
                        </div>
                    }
                </div>
            } @else if (loading()) {
                <div
                    class="mx-auto flex flex-1 flex-col items-center justify-center p-8"
                >
                    <app-spinner diameter="32" />
                </div>
            } @else if (!error()) {
                <div
                    class="text-base-content/70 mx-auto flex flex-1 flex-col items-center justify-center space-y-2 p-8"
                >
                    <icon class="text-6xl">folder_off</icon>
                    <p>{{ 'SIGNAGE_MANAGER.NO_MEDIA' | translate }}</p>
                </div>
            }
        } @else {
            <!-- Folder breadcrumb when inside an opened folder -->
            @if (view_mode() === 'folder' && selected_folder() !== null) {
                <div
                    class="text-base-content/80 sticky z-30 mx-2 mt-4 items-center gap-1 px-2 text-sm"
                    [class.top-2]="!can_switch_groups()"
                    [class.top-16]="can_switch_groups()"
                >
                    <div
                        class="bg-base-100 border-base-300 inline-flex items-center rounded-xl border p-1"
                    >
                        <button
                            type="button"
                            ripple
                            class="hover:text-base-content flex items-center gap-1 rounded-lg px-4 py-2 underline"
                            (click)="closeFolder()"
                        >
                            {{ 'SIGNAGE_MANAGER.VIEW_FOLDER' | translate }}
                        </button>
                        <icon class="text-base-content/60 text-xl"
                            >chevron_right</icon
                        >
                        <span class="text-base-content px-4 font-medium">
                            @if (selected_folder() === untagged_id) {
                                {{ 'SIGNAGE_MANAGER.UNTAGGED' | translate }}
                            } @else {
                                {{ selected_folder() }}
                            }
                        </span>
                    </div>
                </div>
            }

            @if (display_media().length > 0) {
                <div
                    [class]="list_class()"
                    [style.grid-template-columns]="masonry_grid_columns()"
                    cdkDropList
                    id="media-list"
                    role="list"
                    [cdkDropListData]="drag_media()"
                    [cdkDropListConnectedTo]="playlist_ids()"
                >
                    @if (view_mode() === 'masonry') {
                        <!-- Masonry layout: each card goes in the shortest column -->
                        @for (column of masonry_columns(); track $index) {
                            <div class="flex flex-col gap-4" role="none">
                                @for (
                                    media_item of column;
                                    track media_item.id
                                ) {
                                    <div
                                        cdkDrag
                                        role="listitem"
                                        class="motion-fade-in bg-base-200 border-base-300 hover:border-info relative overflow-hidden rounded-lg border hover:shadow-xl"
                                        [class.opacity-60]="
                                            isExpired(media_item)
                                        "
                                        [class.ring-2]="
                                            isSelected(media_item.id)
                                        "
                                        [class.ring-primary]="
                                            isSelected(media_item.id)
                                        "
                                        [style.aspect-ratio]="
                                            aspectRatio(media_item)
                                        "
                                    >
                                        <div
                                            class="border-base-400 bg-base-300 flex min-h-10 min-w-10 items-center justify-center rounded-2xl border-4 border-dashed opacity-30"
                                            *cdkDragPlaceholder
                                        >
                                            <icon class="text-base-100 text-2xl"
                                                >add</icon
                                            >
                                        </div>
                                        <button
                                            preview
                                            type="button"
                                            ripple
                                            class="absolute inset-0"
                                            (click)="previewItem(media_item)"
                                            [attr.aria-label]="
                                                'SIGNAGE_MANAGER.PREVIEW_MEDIA'
                                                    | translate
                                                        : {
                                                              name: media_item.name,
                                                          }
                                            "
                                        >
                                            <media-thumbnail
                                                [item]="media_item"
                                                [cover]="true"
                                                class="h-full w-full"
                                                (aspect_ratio)="
                                                    setAspectRatio(
                                                        media_item.id,
                                                        $event
                                                    )
                                                "
                                            />
                                        </button>
                                        @if (isExpired(media_item)) {
                                            <div
                                                class="bg-error text-error-content pointer-events-none absolute inset-x-0 top-1/3 z-10 py-1 text-center text-xs font-bold tracking-wide"
                                            >
                                                {{
                                                    'SIGNAGE_MANAGER.EXPIRED'
                                                        | translate
                                                }}
                                            </div>
                                        }
                                        <div
                                            class="pointer-events-none absolute top-2 left-2 z-10 rounded-lg px-2 py-1 font-mono text-xs capitalize"
                                            [class]="typeBadgeClass(media_item)"
                                        >
                                            {{
                                                typeLabelKey(media_item)
                                                    | translate
                                            }}
                                        </div>
                                        <span
                                            class="bg-base-100/80 absolute top-1 right-1 z-20 flex rounded-lg p-1.5"
                                            (click)="$event.stopPropagation()"
                                            ><input
                                                type="checkbox"
                                                [checked]="
                                                    isSelected(media_item.id)
                                                "
                                                [attr.aria-label]="
                                                    'SIGNAGE_MANAGER.SELECT_MEDIA'
                                                        | translate
                                                            : {
                                                                  name: media_item.name,
                                                              }
                                                "
                                                (change)="
                                                    toggleSelection(
                                                        media_item.id
                                                    )
                                                "
                                        /></span>
                                        <!-- Caption on the image. Clicks outside its controls open the preview. -->
                                        <div
                                            class="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1 bg-linear-to-t from-black/80 via-black/50 to-transparent p-2 pt-8 text-white"
                                        >
                                            <div
                                                class="flex items-center gap-2"
                                            >
                                                <button
                                                    type="button"
                                                    class="pointer-events-auto min-w-0 flex-1 truncate text-left font-medium"
                                                    [appTooltip]="
                                                        media_item.name
                                                    "
                                                    (click)="
                                                        toggleSelection(
                                                            media_item.id
                                                        )
                                                    "
                                                >
                                                    {{ media_item.name }}
                                                </button>
                                                @if (media_item.play_time) {
                                                    <span
                                                        class="font-mono text-xs"
                                                    >
                                                        {{
                                                            media_item.play_time /
                                                                1000
                                                                | mediaDuration
                                                        }}
                                                    </span>
                                                }
                                                <button
                                                    icon
                                                    type="button"
                                                    ripple
                                                    class="pointer-events-auto text-white"
                                                    [cdkMenuTriggerFor]="menu"
                                                    [cdkMenuTriggerData]="{
                                                        item: media_item,
                                                    }"
                                                    [attr.aria-label]="
                                                        'SIGNAGE_MANAGER.ACTIONS_FOR'
                                                            | translate
                                                                : {
                                                                      name: media_item.name,
                                                                  }
                                                    "
                                                >
                                                    <icon>more_vert</icon>
                                                </button>
                                            </div>
                                            @if (media_item.tags?.length) {
                                                <div
                                                    class="flex w-full items-center gap-1 overflow-hidden"
                                                >
                                                    <media-tag-chips
                                                        [tags]="media_item.tags"
                                                        chip_class="pointer-events-auto max-w-[45%] text-xs"
                                                    />
                                                </div>
                                            }
                                        </div>
                                    </div>
                                }
                            </div>
                        }
                    } @else {
                        @for (
                            media_item of rendered_media();
                            track media_item.id
                        ) {
                            @if (view_mode() === 'list') {
                                <!-- List (row) layout -->
                                <div
                                    cdkDrag
                                    role="listitem"
                                    class="motion-fade-in border-base-300 bg-base-100 hover:border-info relative flex items-center gap-3 rounded-lg border p-2 hover:shadow-md"
                                    [class.opacity-60]="isExpired(media_item)"
                                    [class.ring-2]="isSelected(media_item.id)"
                                    [class.ring-primary]="
                                        isSelected(media_item.id)
                                    "
                                >
                                    <div
                                        class="border-base-400 bg-base-300 flex min-h-10 min-w-10 items-center justify-center rounded-2xl border-4 border-dashed opacity-30"
                                        *cdkDragPlaceholder
                                    >
                                        <icon class="text-base-100 text-2xl"
                                            >add</icon
                                        >
                                    </div>
                                    <input
                                        type="checkbox"
                                        [checked]="isSelected(media_item.id)"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.SELECT_MEDIA'
                                                | translate
                                                    : { name: media_item.name }
                                        "
                                        (click)="$event.stopPropagation()"
                                        (change)="
                                            toggleSelection(media_item.id)
                                        "
                                    />
                                    <button
                                        preview
                                        type="button"
                                        ripple
                                        (click)="previewItem(media_item)"
                                        class="bg-base-200 relative h-14 w-20 flex-none overflow-hidden rounded"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.PREVIEW_MEDIA'
                                                | translate
                                                    : { name: media_item.name }
                                        "
                                    >
                                        <media-thumbnail
                                            [item]="media_item"
                                            class="h-full w-full"
                                        />
                                    </button>
                                    <div class="flex w-px flex-1 flex-col">
                                        <button
                                            class="text-base-content w-full truncate text-left"
                                            [appTooltip]="media_item.name"
                                            (click)="
                                                toggleSelection(media_item.id)
                                            "
                                        >
                                            {{ media_item.name }}
                                        </button>
                                        <div class="flex items-center gap-2">
                                            <span
                                                class="rounded-lg px-2 py-1 font-mono text-xs capitalize"
                                                [class]="
                                                    typeBadgeClass(media_item)
                                                "
                                            >
                                                {{
                                                    typeLabelKey(media_item)
                                                        | translate
                                                }}
                                            </span>
                                            @if (isExpired(media_item)) {
                                                <span
                                                    class="bg-error text-error-content rounded px-2 py-1 text-xs font-bold"
                                                >
                                                    {{
                                                        'SIGNAGE_MANAGER.EXPIRED'
                                                            | translate
                                                    }}
                                                </span>
                                            }
                                            @if (media_item.play_time) {
                                                <span
                                                    class="text-base-content/70 hidden font-mono text-xs sm:block"
                                                >
                                                    {{
                                                        media_item.play_time /
                                                            1000 | mediaDuration
                                                    }}
                                                </span>
                                            }
                                            @if (media_item.tags?.length) {
                                                <div
                                                    class="hidden items-center gap-1 lg:flex"
                                                >
                                                    <media-tag-chips
                                                        [tags]="media_item.tags"
                                                        chip_class="max-w-32 text-[0.625rem]"
                                                    />
                                                </div>
                                            }
                                        </div>
                                    </div>
                                    <media-shared-groups
                                        [item_id]="media_item.id"
                                    />
                                    <button
                                        icon
                                        default
                                        type="button"
                                        ripple
                                        [cdkMenuTriggerFor]="menu"
                                        [cdkMenuTriggerData]="{
                                            item: media_item,
                                        }"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.ACTIONS_FOR'
                                                | translate
                                                    : { name: media_item.name }
                                        "
                                    >
                                        <icon>more_vert</icon>
                                    </button>
                                </div>
                            } @else {
                                <!-- Grid (card) layout -->
                                <div
                                    cdkDrag
                                    role="listitem"
                                    class="motion-fade-in border-base-300 bg-base-100 hover:border-info relative flex flex-col items-center justify-center rounded-lg border p-3 hover:opacity-80 hover:shadow-xl"
                                    [class.opacity-60]="isExpired(media_item)"
                                    [class.ring-2]="isSelected(media_item.id)"
                                    [class.ring-primary]="
                                        isSelected(media_item.id)
                                    "
                                >
                                    <div
                                        class="border-base-400 bg-base-300 flex min-h-10 min-w-10 items-center justify-center rounded-2xl border-4 border-dashed opacity-30"
                                        *cdkDragPlaceholder
                                    >
                                        <icon class="text-base-100 text-2xl"
                                            >add</icon
                                        >
                                    </div>
                                    <input
                                        type="checkbox"
                                        class="absolute top-7 right-7 z-20"
                                        [checked]="isSelected(media_item.id)"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.SELECT_MEDIA'
                                                | translate
                                                    : { name: media_item.name }
                                        "
                                        (click)="$event.stopPropagation()"
                                        (change)="
                                            toggleSelection(media_item.id)
                                        "
                                    />
                                    <button
                                        preview
                                        type="button"
                                        ripple
                                        (click)="previewItem(media_item)"
                                        class="bg-base-200 relative h-36 w-full overflow-hidden rounded-lg"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.PREVIEW_MEDIA'
                                                | translate
                                                    : { name: media_item.name }
                                        "
                                    >
                                        @if (isExpired(media_item)) {
                                            <div
                                                class="bg-error text-error-content absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 py-1 text-center text-xs font-bold tracking-wide"
                                            >
                                                {{
                                                    'SIGNAGE_MANAGER.EXPIRED'
                                                        | translate
                                                }}
                                            </div>
                                        }
                                        <media-thumbnail
                                            [item]="media_item"
                                            class="h-full w-full"
                                        />
                                        @if (thumbnailUrl(media_item)) {
                                            <div
                                                class="absolute inset-0 flex items-end justify-end p-1 opacity-0 transition-opacity duration-200 hover:opacity-100"
                                            >
                                                <icon class="text-2xl"
                                                    >expand_content</icon
                                                >
                                            </div>
                                        }
                                        <div
                                            class="absolute top-1 left-1 rounded-lg px-2 py-1 font-mono text-xs capitalize"
                                            [class]="typeBadgeClass(media_item)"
                                        >
                                            {{
                                                typeLabelKey(media_item)
                                                    | translate
                                            }}
                                        </div>
                                        @if (media_item.play_time) {
                                            <div
                                                class="bg-info text-info-content absolute right-1 bottom-1 rounded-lg px-2 py-1 font-mono text-xs capitalize"
                                            >
                                                {{
                                                    media_item.play_time / 1000
                                                        | mediaDuration
                                                }}
                                            </div>
                                        }
                                    </button>
                                    <div
                                        class="relative top-1 flex w-full items-center justify-between"
                                    >
                                        <button
                                            class="text-base-content w-1/2 flex-1 truncate text-left"
                                            [appTooltip]="media_item.name"
                                            (click)="
                                                toggleSelection(media_item.id)
                                            "
                                        >
                                            {{ media_item.name }}
                                        </button>
                                        <button
                                            icon
                                            type="button"
                                            ripple
                                            [cdkMenuTriggerFor]="menu"
                                            [cdkMenuTriggerData]="{
                                                item: media_item,
                                            }"
                                            [attr.aria-label]="
                                                'SIGNAGE_MANAGER.ACTIONS_FOR'
                                                    | translate
                                                        : {
                                                              name: media_item.name,
                                                          }
                                            "
                                        >
                                            <icon>more_vert</icon>
                                        </button>
                                    </div>
                                    @if (media_item.tags?.length) {
                                        <div
                                            class="flex min-h-6 w-full items-center gap-1 overflow-hidden"
                                        >
                                            <media-tag-chips
                                                [tags]="media_item.tags"
                                                chip_class="max-w-[45%] text-xs"
                                            />
                                        </div>
                                    }
                                </div>
                            }
                        }
                    }
                    <!-- Separate sentinels, so a new page that arrives while the
                         sentinel is in view gets a new one that emits -->
                    @if (rendered_media().length < display_media().length) {
                        <div
                            class="col-span-full h-px w-full"
                            intersect
                            (intersect)="showMore()"
                        ></div>
                    } @else if (has_more()) {
                        <div
                            class="col-span-full h-px w-full"
                            intersect
                            (intersect)="loadMore()"
                        ></div>
                    } @else if (error()) {
                        <div class="col-span-full">
                            <ng-container [ngTemplateOutlet]="load_error" />
                        </div>
                    } @else {
                        <div
                            class="text-base-content/50 bg-base-content/10 col-span-full rounded-lg p-2 text-center text-xs"
                        >
                            {{ 'COMMON.END_OF_LIST' | translate }}
                        </div>
                    }
                </div>
            } @else if (loading()) {
                <div
                    class="mx-auto flex flex-1 flex-col items-center justify-center p-8"
                >
                    <app-spinner diameter="32" />
                </div>
            } @else if (error()) {
                <ng-container [ngTemplateOutlet]="load_error" />
            } @else {
                <div
                    class="text-base-content/70 mx-auto flex flex-1 flex-col items-center justify-center space-y-2 p-8"
                >
                    <icon class="text-6xl">hide_image</icon>
                    <p>{{ 'SIGNAGE_MANAGER.NO_MEDIA' | translate }}</p>
                </div>
            }
        }

        <ng-template #load_error>
            <div
                class="text-base-content/70 mx-auto flex flex-1 flex-col items-center justify-center space-y-2 p-8 text-center"
                role="alert"
            >
                <icon class="text-error text-6xl">cloud_off</icon>
                <p>{{ 'COMMON.LOAD_ERROR' | translate }}</p>
                <button btn ripple type="button" (click)="retry()">
                    {{ 'COMMON.RETRY' | translate }}
                </button>
            </div>
        </ng-template>

        <ng-template #folder_menu let-folder="folder"
            ><div cdkMenu>
                <button
                    type="button"
                    cdkMenuItem
                    (click)="renameTag(folder.id, folder.count)"
                >
                    <div class="flex items-center space-x-2">
                        <icon class="text-2xl">edit</icon>
                        <div class="pr-2">
                            {{ 'SIGNAGE_MANAGER.RENAME_MEDIA_TAG' | translate }}
                        </div>
                    </div>
                </button>
                <button
                    type="button"
                    cdkMenuItem
                    (click)="removeTag(folder.id, folder.count)"
                >
                    <div class="flex items-center space-x-2">
                        <icon class="text-error text-2xl">delete</icon>
                        <div class="pr-2">
                            {{ 'SIGNAGE_MANAGER.REMOVE_MEDIA_TAG' | translate }}
                        </div>
                    </div>
                </button>
            </div></ng-template
        >

        <!-- Shared media actions menu (data passed per item) -->
        <ng-template #menu let-media_item="item"
            ><div cdkMenu>
                @if (can_update()) {
                    <button
                        type="button"
                        cdkMenuItem
                        (click)="editItem(media_item)"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">edit</icon>
                            <div class="pr-2">
                                {{ 'COMMON.EDIT' | translate }}
                            </div>
                        </div>
                    </button>
                }
                @if (can_edit_with_image_gen() && isImage(media_item)) {
                    <button
                        type="button"
                        cdkMenuItem
                        (click)="editItemWithImageGen(media_item)"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">auto_awesome</icon>
                            <div class="pr-2">
                                {{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_EDIT_IMAGE'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                }
                @if (can_update()) {
                    <button
                        type="button"
                        cdkMenuItem
                        (click)="addToPlaylist(media_item.id)"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">add</icon>
                            <div class="pr-2">
                                {{
                                    'SIGNAGE_MANAGER.ADD_TO_PLAYLIST'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                }
                @if (can_share()) {
                    <button
                        type="button"
                        cdkMenuItem
                        (click)="shareItem(media_item)"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">ios_share</icon>
                            <div class="pr-2">
                                {{ 'SIGNAGE_MANAGER.SHARE' | translate }}
                            </div>
                        </div>
                    </button>
                }
                <button
                    type="button"
                    cdkMenuItem
                    (click)="previewItem(media_item)"
                >
                    <div class="flex items-center space-x-2">
                        <icon class="text-2xl">visibility</icon>
                        <div class="pr-2">
                            {{ 'COMMON.PREVIEW' | translate }}
                        </div>
                    </div>
                </button>
                @if (can_delete()) {
                    <button
                        type="button"
                        cdkMenuItem
                        (click)="removeItem(media_item)"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-error text-2xl">delete</icon>
                            <div class="pr-2">
                                {{ 'COMMON.REMOVE' | translate }}
                            </div>
                        </div>
                    </button>
                }
            </div></ng-template
        >

        @if (selected_count() > 0) {
            <footer
                animate.enter="motion-rise-in"
                animate.leave="motion-rise-out"
                class="bg-base-100 border-base-300 sticky bottom-2 z-20 mx-2 mt-2 flex items-center justify-between gap-2 rounded-xl border p-2 shadow-lg"
                aria-live="polite"
            >
                <div class="flex items-center gap-3">
                    <button
                        icon
                        ripple
                        class="hover:bg-base-200 rounded-xl"
                        [attr.aria-label]="
                            'SIGNAGE_MANAGER.CLEAR_SELECTED' | translate
                        "
                        [appTooltip]="
                            'SIGNAGE_MANAGER.CLEAR_SELECTED' | translate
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
                <div class="flex flex-wrap items-center gap-2">
                    @if (can_update()) {
                        <button
                            icon
                            default
                            ripple
                            (click)="addTagsToSelected()"
                            [appTooltip]="'COMMON.TAGS' | translate"
                            [attr.aria-label]="'COMMON.TAGS' | translate"
                        >
                            <icon>sell</icon>
                        </button>
                    }
                    @if (can_delete()) {
                        <button
                            icon
                            default
                            ripple
                            error
                            (click)="deleteSelected()"
                            [appTooltip]="'COMMON.DELETE' | translate"
                            [attr.aria-label]="'COMMON.DELETE' | translate"
                        >
                            <icon>delete</icon>
                        </button>
                    }
                    @if (can_update()) {
                        <button
                            icon
                            default
                            ripple
                            (click)="addSelectedToPlaylist()"
                            [appTooltip]="
                                'SIGNAGE_MANAGER.ADD_TO_PLAYLIST' | translate
                            "
                            [attr.aria-label]="
                                'SIGNAGE_MANAGER.ADD_TO_PLAYLIST' | translate
                            "
                        >
                            <icon>playlist_add</icon>
                        </button>
                    }
                    @if (can_share()) {
                        <button
                            icon
                            default
                            ripple
                            (click)="shareSelected()"
                            [appTooltip]="'SIGNAGE_MANAGER.SHARE' | translate"
                            [attr.aria-label]="
                                'SIGNAGE_MANAGER.SHARE' | translate
                            "
                        >
                            <icon>ios_share</icon>
                        </button>
                    }
                </div>
            </footer>
        }
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                min-height: 100%;
            }

            ::ng-deep .cdk-drag-preview {
                opacity: 0.6;
            }
        `,
    ],
    imports: [
        DragDropModule,
        NgTemplateOutlet,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        SpinnerComponent,
        TooltipDirective,
        IconComponent,
        MediaDurationPipe,
        TranslatePipe,
        IntersectDirective,
        MediaThumbnailComponent,
        MediaSharedGroupsComponent,
        MediaTagChipsComponent,
    ],
})
export class MediaListComponent {
    private readonly _context = inject(SignageContextService);
    private readonly _media_service = inject(SignageMediaService);
    private readonly _image_gen = inject(ImageGenService);

    public readonly playlist_count = input(0);
    public readonly playlist_ids = computed(() =>
        new Array(this.playlist_count())
            .fill(0)
            .map((_, idx) => `playlist-${idx}`),
    );
    /**
     * Selected media, cleared when the library scope or the open folder
     * changes, as the selection covers the items on screen.
     */
    public readonly selected_ids = linkedSignal({
        source: () => ({
            group_id: this._context.selected_group_id(),
            include_child_data: this._context.include_child_data(),
            folder: this.selected_folder(),
        }),
        computation: () => new Set<string>(),
    });
    public readonly selected_media = computed(() => {
        const selected_ids = this.selected_ids();
        // Only items on screen, so bulk actions never touch a hidden item
        return this.rendered_media().filter((item) =>
            selected_ids.has(item.id),
        );
    });
    public readonly selected_count = computed(
        () => this.selected_media().length,
    );

    constructor() {
        // Masonry columns follow the width of the list, not the viewport, as
        // the playlist sidebar takes part of the page.
        const element: HTMLElement = inject(ElementRef).nativeElement;
        const destroy_ref = inject(DestroyRef);
        afterNextRender(() => {
            if (typeof ResizeObserver === 'undefined') return;
            const observer = new ResizeObserver(([entry]) =>
                this._width.set(entry.contentRect.width),
            );
            observer.observe(element);
            destroy_ref.onDestroy(() => observer.disconnect());
        });
        // The server lists the media of an open tag folder
        effect(() => {
            const folder = this.selected_folder();
            const tag =
                this.view_mode() === 'folder' &&
                folder !== null &&
                folder !== UNTAGGED
                    ? folder
                    : null;
            untracked(() => this._media_service.folder_tag.set(tag));
        });
        destroy_ref.onDestroy(() => this._media_service.folder_tag.set(null));
        // The server cannot list untagged media, and they can be on any page,
        // so load every page while the folder is open. Paging stops on the
        // last page, an empty page or an error.
        effect(() => {
            if (this.view_mode() !== 'folder') return;
            if (this.selected_folder() !== UNTAGGED) return;
            if (!this._media_service.media_has_more()) return;
            if (this._media_service.media_loading()) return;
            untracked(() => this._media_service.loadMoreMedia());
        });
    }

    public readonly media = this._media_service.media;
    public readonly media_tags = this._media_service.media_tags;
    public readonly media_tag_counts = this._media_service.media_tag_counts;
    /** Whether a tag folder is open, which has its own server list */
    private readonly _in_tag_folder = computed(
        () => this._media_service.folder_tag() !== null,
    );
    public readonly loading = computed(() =>
        this._in_tag_folder()
            ? this._media_service.folder_loading()
            : this._media_service.media_loading(),
    );
    public readonly error = computed(() =>
        this._in_tag_folder()
            ? this._media_service.folder_error()
            : this._media_service.media_error(),
    );
    public readonly view_mode = this._media_service.media_view_mode;
    public readonly groups = this._context.signage_groups;
    public readonly selected_group_id = this._context.selected_group_id;
    public readonly can_manage_all_groups = this._context.can_manage_all_groups;
    public readonly can_switch_groups = computed(
        () =>
            this._media_service.show_media_group_tabs() &&
            (this.can_manage_all_groups()
                ? this.groups().length > 0
                : this.groups().length > 1),
    );

    /** Opened tag folder, or null for the folder grid. Leaving folder view
     * or switching group closes it. */
    public readonly selected_folder = linkedSignal<
        { group_id: string; include_child_data: boolean; folder_view: boolean },
        string | null
    >({
        source: () => ({
            group_id: this._context.selected_group_id(),
            include_child_data: this._context.include_child_data(),
            folder_view: this.view_mode() === 'folder',
        }),
        computation: () => null,
    });
    public readonly untagged_id = UNTAGGED;

    // An always-present "Untagged" bucket shown first, then one folder per
    // distinct tag (sourced from the media-tags endpoint so the list is complete
    // regardless of how much media has been paged in). Tags are pre-sorted by the
    // service. Tag counts come from the backend; the untagged count and any tag
    // the backend did not count fall back to the media paged in so far, so they
    // can undercount large libraries until more pages load.
    public readonly folders = computed(() => {
        const media = this.media();
        const tags = this.media_tags();
        const tag_counts = this.media_tag_counts();
        // Nothing to show at all -> leave empty so the empty state can render.
        if (!media.length && !tags.length) return [];
        const loaded_counts = new Map<string, number>();
        let untagged_count = 0;
        for (const item of media) {
            const item_tags = item.tags || [];
            if (!item_tags.length) {
                untagged_count++;
                continue;
            }
            for (const tag of item_tags) {
                loaded_counts.set(tag, (loaded_counts.get(tag) || 0) + 1);
            }
        }
        return [
            { id: UNTAGGED, count: untagged_count, untagged: true },
            ...tags.map((id) => ({
                id,
                count: tag_counts[id] ?? loaded_counts.get(id) ?? 0,
                untagged: false,
            })),
        ];
    });

    // Media shown in the main list: filtered to the open folder in folder view,
    // otherwise the full (search-)filtered set.
    public readonly display_media = computed(() => {
        const folder = this.selected_folder();
        if (this.view_mode() !== 'folder' || folder === null) {
            return this.media();
        }
        if (folder === UNTAGGED) {
            return this.media().filter((item) => !(item.tags || []).length);
        }
        return this._in_tag_folder() ? this._media_service.folder_media() : [];
    });

    /** Width of the list in pixels */
    private readonly _width = signal(0);
    /** Padding of the media list, from its `p-4` class */
    private readonly _list_padding = 32;

    public readonly list_class = computed(() => {
        switch (this.view_mode()) {
            case 'list':
                return 'flex w-full flex-col gap-2 p-4';
            case 'masonry':
                return 'grid w-full items-start gap-4 p-4';
            default:
                return 'grid w-full grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
        }
    });

    public readonly masonry_columns = computed(() =>
        this.view_mode() === 'masonry'
            ? masonryColumns(
                  this.rendered_media(),
                  this._width() - this._list_padding,
              )
            : [],
    );

    public readonly masonry_grid_columns = computed(() => {
        const count = this.masonry_columns().length;
        return count ? `repeat(${count}, minmax(0, 1fr))` : null;
    });

    /**
     * Drag data of the list. The CDK finds the index of a dragged card from
     * its DOM position, and masonry puts the cards in DOM order by column.
     */
    public readonly drag_media = computed(() =>
        this.view_mode() === 'masonry'
            ? this.masonry_columns().flat()
            : this.rendered_media(),
    );

    /**
     * Width over height of loaded thumbnails, by media ID. A masonry card
     * shows the real shape of its thumbnail after it loads. The column of a
     * card stays on its orientation, so cards do not move between columns
     * as thumbnails load.
     */
    private readonly _aspect_ratios = signal(new Map<string, number>());

    /** Width over height of the thumbnail of a masonry card */
    public aspectRatio(item: PlaylistItem) {
        return this._aspect_ratios().get(item.id) ?? masonryAspectRatio(item);
    }

    public setAspectRatio(id: string, ratio: number) {
        const clamped = clampMasonryAspectRatio(ratio);
        if (this._aspect_ratios().get(id) === clamped) return;
        this._aspect_ratios.update((ratios) =>
            new Map(ratios).set(id, clamped),
        );
    }

    /**
     * Most media items on screen. A sort, a filter or the Untagged folder
     * loads the whole library, so the grid adds items as the user scrolls
     * instead of drawing them all. Resets when the items change, but not
     * between grid and list, so selected items stay on screen.
     */
    private readonly _render_limit = linkedSignal({
        source: () => ({
            group_id: this._context.selected_group_id(),
            include_child_data: this._context.include_child_data(),
            search: this._media_service.search_term(),
            folder: this.selected_folder(),
            view: this._media_service.media_view(),
        }),
        computation: () => RENDER_STEP,
    });
    /** Media items on screen, the first part of `display_media` */
    public readonly rendered_media = computed(() =>
        this.display_media().slice(0, this._render_limit()),
    );

    /** Show more of the loaded items */
    public showMore() {
        this._render_limit.update((limit) => limit + RENDER_STEP);
    }

    // Backend pagination: fetches the next page as the sentinel scrolls in.
    public readonly has_more = computed(() =>
        this._in_tag_folder()
            ? this._media_service.folder_has_more()
            : this._media_service.media_has_more(),
    );
    public loadMore() {
        if (this._in_tag_folder()) this._media_service.loadMoreFolderMedia();
        else this._media_service.loadMoreMedia();
    }

    public retry() {
        if (this._in_tag_folder()) this._media_service.retryFolderMedia();
        else this._media_service.retryMedia();
    }

    public openFolder(folder_id: string) {
        this.selected_folder.set(folder_id);
    }

    public closeFolder() {
        this.selected_folder.set(null);
    }

    public selectGroup(group_id: string) {
        this._context.setSelectedGroup(group_id);
    }

    public isSelected(id: string) {
        return this.selected_ids().has(id);
    }

    public toggleSelection(id: string) {
        this.selected_ids.update((ids) => {
            const next_ids = new Set(ids);
            next_ids.has(id) ? next_ids.delete(id) : next_ids.add(id);
            return next_ids;
        });
    }

    public clearSelection() {
        this.selected_ids.set(new Set<string>());
    }

    public thumbnailUrl(item: PlaylistItem): string {
        return playlistMediaThumbnailUrl(item);
    }

    public isExpired(item: PlaylistItem): boolean {
        return !!item.valid_until && item.valid_until * 1000 < Date.now();
    }

    public typeLabelKey(item: PlaylistItem): string {
        return mediaTypeLabel(item.media_type) ?? 'COMMON.VIDEO';
    }

    public typeBadgeClass(item: PlaylistItem): string {
        switch (item.media_type) {
            case 'image':
                return 'bg-warning text-warning-content';
            case 'webpage':
                return 'bg-success text-success-content';
            case 'plugin':
                return 'bg-error text-error-content';
            default:
                return 'bg-info text-info-content';
        }
    }

    public readonly previewItem = (item: PlaylistItem) =>
        this._media_service.previewMedia(item);

    public readonly editItem = (item: PlaylistItem) =>
        this._media_service.editMedia(item);

    public readonly can_edit_with_image_gen = computed(
        () =>
            this._context.can_create() &&
            this._image_gen.can_edit() &&
            this._context.hasFeature('ai-editing'),
    );

    /** only an uploaded still can be sent back through the model */
    public readonly isImage = (item: PlaylistItem) =>
        item?.media_type === 'image' && !!item?.media_id;

    public readonly editItemWithImageGen = (item: PlaylistItem) =>
        this._media_service.editMediaWithImageGen(item);

    public readonly removeItem = (item: PlaylistItem) =>
        this._media_service.removeMedia(item);

    public readonly renameTag = (tag: string, count: number) =>
        this._media_service.renameMediaTag(tag, count);

    public readonly removeTag = (tag: string, count: number) =>
        this._media_service.removeMediaTag(tag, count);

    public readonly addToPlaylist = (media_id: string) =>
        this._media_service.openPlaylistSelectModal(media_id);

    public readonly shareItem = (item: PlaylistItem) =>
        this._media_service.shareMediaItems([item]);

    public async deleteSelected() {
        if (await this._media_service.removeMediaItems(this.selected_media())) {
            this.clearSelection();
        }
    }

    public async addSelectedToPlaylist() {
        const media_ids = this.selected_media().map((item) => item.id);
        if (await this._media_service.openBulkPlaylistSelectModal(media_ids)) {
            this.clearSelection();
        }
    }

    public async shareSelected() {
        if (await this._media_service.shareMediaItems(this.selected_media())) {
            this.clearSelection();
        }
    }

    public async addTagsToSelected() {
        if (await this._media_service.addMediaTags(this.selected_media())) {
            this.clearSelection();
        }
    }

    public readonly can_update = this._context.can_update;
    public readonly can_update_media_tags = this._context.can_update_media_tags;
    public readonly can_delete = this._context.can_delete;
    public readonly can_share = this._context.can_share;
}
