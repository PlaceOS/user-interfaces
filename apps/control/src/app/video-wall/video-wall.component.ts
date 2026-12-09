import {
    Component,
    computed,
    effect,
    ElementRef,
    inject,
    input,
    signal,
    viewChild,
} from '@angular/core';
import { i18n, notifyError } from '@placeos/common';
import { IconComponent, TranslatePipe } from '@placeos/components';

import { ControlStateService, RoomInput } from '../control-state.service';
import { errorText } from '../error-text';
import { ICON_MAP } from '../ui/output-display.component';
import { placeWallWindows, VideoWall } from './video-wall';

/** Classes of a window for each of its states */
const WINDOW_TONES = {
    filled: 'border-white/15 bg-white/10',
    empty: 'border-dashed border-white/25 text-white/60',
    locked: 'border-white/10 bg-white/5 text-white/40',
};

/** A window of the wall, as the view shows it */
type WallWindowItem = ReturnType<VideoWallComponent['windows']>[number];

/**
 * A video wall, drawn at the largest size that fits the space. Each window
 * shows at its position, with the source that it shows.
 *
 * - A tap on a window routes the selected input to it. With no selected
 *   input, the window waits for the next input that the user picks.
 * - The close button of a window clears it.
 * - The speaker button of a window plays the room audio from it, when the
 *   room has the `audio_following` status.
 */
@Component({
    selector: 'video-wall',
    template: `
        <div #area class="relative h-full w-full">
            @if (wall_size(); as size) {
                <!-- Not inset-0: Chrome 86 has no inset property -->
                <div
                    wall
                    class="absolute top-0 right-0 bottom-0 left-0 m-auto"
                    [style.width.px]="size.width"
                    [style.height.px]="size.height"
                >
                    @for (item of windows(); track item.id) {
                        <div
                            class="absolute p-1"
                            [style.top.%]="item.top"
                            [style.left.%]="item.left"
                            [style.width.%]="item.width"
                            [style.height.%]="item.height"
                            [style.z-index]="item.z_index"
                        >
                            <div class="relative h-full w-full">
                                <button
                                    ripple
                                    wall-window
                                    type="button"
                                    class="absolute top-0 left-0 flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-md border-2 p-2 text-white transition-colors duration-(--motion-fast)"
                                    [class]="tones[item.tone]"
                                    [class.border-primary!]="item.highlight"
                                    [disabled]="item.locked"
                                    [attr.aria-label]="item.name"
                                    (click)="tapWindow(item)"
                                >
                                    <icon aria-hidden="true" class="text-3xl">
                                        {{
                                            item.locked
                                                ? 'lock'
                                                : item.input?.icon ||
                                                  icons[item.input?.type] ||
                                                  'desktop_windows'
                                        }}
                                    </icon>
                                    <span
                                        class="max-w-full truncate text-sm font-medium"
                                    >
                                        {{
                                            item.source_name ||
                                                ((item.locked
                                                    ? 'APP.CONTROL.INPUT_EMPTY'
                                                    : 'APP.CONTROL.VIDEO_WALL_TAP'
                                                ) | translate)
                                        }}
                                    </span>
                                </button>
                                @if (item.source && !item.locked) {
                                    @if (audio_following() != null) {
                                        <button
                                            icon
                                            ripple
                                            audio
                                            type="button"
                                            class="absolute top-2 left-2 z-10 rounded-md text-white"
                                            [class]="
                                                audio_following() === item.id
                                                    ? 'bg-primary'
                                                    : 'bg-white/10'
                                            "
                                            [attr.aria-pressed]="
                                                audio_following() === item.id
                                            "
                                            [attr.aria-label]="
                                                'APP.CONTROL.VIDEO_WALL_AUDIO'
                                                    | translate
                                                        : { name: item.name }
                                            "
                                            (click)="followAudio(item.id)"
                                        >
                                            <icon aria-hidden="true">
                                                volume_up
                                            </icon>
                                        </button>
                                    }
                                    <button
                                        icon
                                        ripple
                                        clear
                                        type="button"
                                        class="absolute top-2 right-2 z-10 text-white/80"
                                        [attr.aria-label]="
                                            'APP.CONTROL.DISPLAY_CLEAR'
                                                | translate: { name: item.name }
                                        "
                                        (click)="clearWindow(item.id)"
                                    >
                                        <icon aria-hidden="true">close</icon>
                                    </button>
                                }
                            </div>
                        </div>
                    }
                </div>
            }
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
            }
        `,
    ],
    imports: [IconComponent, TranslatePipe],
})
export class VideoWallComponent {
    private _state = inject(ControlStateService);
    private _area = viewChild<ElementRef<HTMLElement>>('area');
    /** Size of the space for the wall, from a resize observer */
    private _area_size = signal({ width: 0, height: 0 });

    /** Wall to show */
    public readonly wall = input<VideoWall | null>(null);

    public readonly icons = ICON_MAP;
    public readonly tones = WINDOW_TONES;
    public readonly audio_following = this._state.audio_following;

    /** Windows of the wall, with the output and source of each one */
    public readonly windows = computed(() => {
        const outputs = this._state.output_data();
        const inputs = this._state.available_inputs();
        const following = this.audio_following();
        const pending = this._state.active_output();
        return placeWallWindows(this.wall()).map((place) => {
            const output = outputs.find((_) => _.id === place.id);
            const source = output?.source || '';
            const input: RoomInput | undefined = source
                ? inputs.find((_) => _.id === source || _.ref === source)
                : undefined;
            const locked = !!output?.locked;
            return {
                ...place,
                name: output?.name || place.id,
                locked,
                source,
                input,
                source_name: input?.name || source,
                tone: (locked
                    ? 'locked'
                    : source
                      ? 'filled'
                      : 'empty') as keyof typeof WINDOW_TONES,
                /** Whether the window plays the room audio, or waits for an input */
                highlight:
                    !locked &&
                    (pending === place.id ||
                        (!!source && following === place.id)),
            };
        });
    });

    /** Largest size of the wall that fits the space and keeps its aspect ratio */
    public readonly wall_size = computed(() => {
        const wall = this.wall();
        const { width, height } = this._area_size();
        if (!wall || !(wall.width > 0) || !(wall.height > 0)) return null;
        if (!width || !height) return null;
        const scale = Math.min(width / wall.width, height / wall.height);
        return { width: wall.width * scale, height: wall.height * scale };
    });

    constructor() {
        effect((onCleanup) => {
            const element = this._area()?.nativeElement;
            if (!element) return;
            const observer = new ResizeObserver(([entry]) =>
                this._area_size.set({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height,
                }),
            );
            observer.observe(element);
            onCleanup(() => observer.disconnect());
        });
    }

    /** Route the selected input to the window */
    public tapWindow(item: WallWindowItem) {
        if (item.locked) return;
        this._state.setOutput(item.id);
    }

    public clearWindow(id: string) {
        this._state.unroute(id)?.catch((error) =>
            notifyError(
                i18n('APP.CONTROL.ROUTE_ERROR', {
                    error: errorText(error),
                }),
            ),
        );
    }

    public followAudio(id: string) {
        this._state.followAudio(id);
    }
}
