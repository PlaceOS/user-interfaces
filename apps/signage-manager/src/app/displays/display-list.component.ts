import {
    Component,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    LOCALE_ID,
    signal,
    viewChildren,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
    FormFieldComponent,
    IconComponent,
    LoadErrorComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { type System } from '@placeos/ts-client';
import { IntersectDirective } from '../shared/intersect.directive';
import { scrollSelectionIntoView } from '../shared/scroll-selection.util';
import { VideoWallLayoutComponent } from '../shared/video-wall-layout.component';
import { videoWallDisplayCount } from '../shared/video-wall.util';
import { SignageVideoWallService } from '../zones/signage-video-wall.service';
import {
    displayLastSeen,
    displayStatusKey,
    isDisplayOnline,
} from './display-status.util';
import { SignageDisplayService } from './signage-display.service';

/** Time in milliseconds between loads of the display check-in times */
const DISPLAY_REFRESH_MS = 2 * 60 * 1000;

@Component({
    selector: 'display-list',
    template: `
        <div
            class="bg-base-100 border-base-300 h-full min-w-64 overflow-auto border-r sm:max-w-80"
        >
            <div class="border-base-300 border-b p-2">
                <app-form-field class="no-subscript w-full">
                    <input
                        [placeholder]="
                            'SIGNAGE_MANAGER.SEARCH_DISPLAYS' | translate
                        "
                        [(ngModel)]="search"
                        [attr.aria-label]="
                            'SIGNAGE_MANAGER.SEARCH_DISPLAYS' | translate
                        "
                    />
                </app-form-field>
            </div>
            @if (displays().length > 0) {
                @for (display of displays(); track display.id) {
                    <a
                        #display_item
                        ripple
                        class="motion-fade-in border-base-300 flex w-full cursor-pointer items-center gap-3 border-b px-4 py-3 text-left no-underline transition-colors"
                        [class.bg-primary]="selected()?.id === display.id"
                        [class.text-primary-content]="
                            selected()?.id === display.id
                        "
                        [class.hover:bg-base-200]="
                            selected()?.id !== display.id
                        "
                        [routerLink]="['/displays', display.id]"
                        queryParamsHandling="merge"
                        [attr.aria-current]="
                            selected()?.id === display.id ? 'page' : null
                        "
                        [attr.aria-describedby]="
                            'display-status-' +
                            display.id +
                            (display.sign_sync_zone_id
                                ? ' display-wall-' + display.id
                                : '')
                        "
                        [attr.aria-label]="
                            'SIGNAGE_MANAGER.OPEN_DISPLAY'
                                | translate
                                    : {
                                          name:
                                              display.display_name ||
                                              display.name,
                                      }
                        "
                    >
                        <div
                            class="relative shrink-0"
                            role="img"
                            [id]="'display-status-' + display.id"
                            [appTooltip]="
                                statusLabel(display)
                                    | translate: { time: lastSeen(display) }
                            "
                            [attr.aria-label]="
                                statusLabel(display)
                                    | translate: { time: lastSeen(display) }
                            "
                        >
                            <icon class="text-2xl">{{
                                isOnline(display) ? 'tv' : 'tv_off'
                            }}</icon>
                            <span
                                class="border-base-100 absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2"
                                [class.bg-success]="isOnline(display)"
                                [class.bg-error]="!isOnline(display)"
                            ></span>
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-2">
                                <span
                                    class="min-w-0 flex-1 truncate font-medium"
                                >
                                    {{ display.display_name || display.name }}
                                </span>
                                @if (display.sign_sync_zone_id) {
                                    <video-wall-layout
                                        class="ml-auto"
                                        [id]="'display-wall-' + display.id"
                                        [layout]="
                                            wallLayout(
                                                display.sign_sync_zone_id
                                            )
                                        "
                                        [index]="display.sign_sync_index ?? 0"
                                        [size]="28"
                                        [highlight_class]="
                                            selected()?.id === display.id
                                                ? 'bg-current'
                                                : 'bg-primary'
                                        "
                                        [label]="
                                            wallLabel(display)
                                                | translate: wallParams(display)
                                        "
                                        [appTooltip]="
                                            wallLabel(display)
                                                | translate: wallParams(display)
                                        "
                                    />
                                }
                            </div>
                            @if (display.description) {
                                <div
                                    class="mt-0.5 truncate text-xs"
                                    [class.opacity-70]="
                                        selected()?.id !== display.id
                                    "
                                    [class.opacity-90]="
                                        selected()?.id === display.id
                                    "
                                >
                                    {{ display.description }}
                                </div>
                            }
                        </div>
                    </a>
                }
                @if (has_more()) {
                    <div
                        class="h-px w-full"
                        intersect
                        (intersect)="loadMore()"
                    ></div>
                } @else if (error()) {
                    <load-error (retry)="retry()" />
                } @else if (!loading()) {
                    <div class="text-base-content/50 p-3 text-center text-xs">
                        {{ 'COMMON.END_OF_LIST' | translate }}
                    </div>
                }
            } @else if (loading()) {
                <div
                    class="text-base-content/70 flex flex-1 flex-col items-center justify-center p-8"
                    role="status"
                >
                    {{ 'COMMON.LOADING' | translate }}
                </div>
            } @else if (error()) {
                <load-error (retry)="retry()" />
            } @else {
                <div
                    class="text-base-content/70 flex flex-1 flex-col items-center justify-center space-y-2 p-8"
                >
                    <icon class="text-6xl">tv</icon>
                    <p>{{ 'SIGNAGE_MANAGER.NO_DISPLAYS' | translate }}</p>
                </div>
            }
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
            }
        `,
    ],
    imports: [
        FormsModule,
        RouterLink,
        FormFieldComponent,
        TooltipDirective,
        IconComponent,
        LoadErrorComponent,
        TranslatePipe,
        IntersectDirective,
        VideoWallLayoutComponent,
    ],
})
export class DisplayListComponent {
    private readonly _display_service = inject(SignageDisplayService);
    private readonly _video_walls = inject(SignageVideoWallService);
    private readonly _display_items =
        viewChildren<ElementRef<HTMLAnchorElement>>('display_item');

    public readonly search = this._display_service.display_search_term;
    public readonly displays = this._display_service.filtered_displays;
    public readonly selected = this._display_service.selected_display;

    // Backend pagination: fetches the next page as the sentinel scrolls in.
    public readonly has_more = this._display_service.displays_has_more;
    public readonly loading = this._display_service.displays_loading;
    public readonly error = this._display_service.displays_error;

    // Ticks each minute so a display that stops checking in turns offline
    // without a reload.
    private readonly _now = signal(Date.now());
    private readonly _locale = inject(LOCALE_ID);

    constructor() {
        const timer = setInterval(() => this._now.set(Date.now()), 60 * 1000);
        // Check-in times change on the server, so load them again
        const refresh = setInterval(() => {
            if (!document.hidden) this._display_service.refreshDisplays();
        }, DISPLAY_REFRESH_MS);
        inject(DestroyRef).onDestroy(() => {
            clearInterval(timer);
            clearInterval(refresh);
        });

        // Displays of a video wall show its layout
        effect(() =>
            this._video_walls.load(
                this.displays().map((display) => display.sign_sync_zone_id),
            ),
        );

        scrollSelectionIntoView(
            this.displays,
            this._display_items,
            this.selected,
        );
    }

    /** Layout of a video wall, blank until the wall loads */
    public wallLayout(zone_id: string) {
        return this._video_walls.wall(zone_id)?.sign_layout;
    }

    /** Translation key of the video wall label of a display */
    public wallLabel(display: System) {
        return this._video_walls.wall(display.sign_sync_zone_id)
            ? 'SIGNAGE_MANAGER.VIDEO_WALL_LABEL'
            : 'SIGNAGE_MANAGER.VIDEO_WALL_LABEL_UNKNOWN';
    }

    /** Parameters of the video wall label of a display */
    public wallParams(display: System) {
        const wall = this._video_walls.wall(display.sign_sync_zone_id);
        return {
            name: wall?.display_name || wall?.name || display.sign_sync_zone_id,
            position: (display.sign_sync_index ?? 0) + 1,
            count: videoWallDisplayCount(wall?.sign_layout),
        };
    }

    public loadMore() {
        this._display_service.loadMoreDisplays();
    }

    public retry() {
        this._display_service.retryDisplays();
    }

    public isOnline(display: { signage_last_seen?: number }) {
        return isDisplayOnline(display.signage_last_seen, this._now());
    }

    /** Translation key for the status tooltip of a display */
    public statusLabel(display: { signage_last_seen?: number }) {
        return displayStatusKey(display.signage_last_seen, this._now());
    }

    /** When the display's player last checked in */
    public lastSeen(display: { signage_last_seen?: number }) {
        return displayLastSeen(
            display.signage_last_seen,
            this._now(),
            this._locale,
        );
    }
}
