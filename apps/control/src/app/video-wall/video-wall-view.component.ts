import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { i18n, notifyError } from '@placeos/common';
import { IconComponent, TranslatePipe } from '@placeos/components';

import { ControlStateService, RoomInput } from '../control-state.service';
import { errorText } from '../error-text';
import { TopbarHeaderComponent } from '../topbar-header.component';
import { ControlConnectingComponent } from '../ui/connecting.component';
import { NextMeetingComponent } from '../ui/next-meeting.component';
import { SplashComponent } from '../ui/splash.component';
import { placeWallWindows, wallPresets } from './video-wall';
import { VideoWallComponent } from './video-wall.component';

/**
 * Page to control the video walls of a room, at `video-wall/:system`.
 *
 * The user picks a source, then taps a window of the wall to show it there.
 * The page also changes the wall layout, clears the wall and sets the room
 * volume. "Standard mode" goes back to the tabbed view.
 */
@Component({
    selector: 'app-control-video-wall-view',
    template: `
        @if (system()?.connected) {
            @if (system()?.active) {
                <!-- Not inset-0: Chrome 86 has no inset property -->
                <div
                    animate.enter="motion-fade-in"
                    class="bg-base-200 text-base-content absolute top-0 right-0 bottom-0 left-0 flex flex-col pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]"
                >
                    <topbar-header class="bg-base-100">
                        <a
                            btn
                            ripple
                            standard-mode
                            class="mr-2 space-x-2 whitespace-nowrap"
                            [routerLink]="['/tabbed', id()]"
                        >
                            <icon aria-hidden="true">tv</icon>
                            <span>{{
                                'APP.CONTROL.VIDEO_WALL_STANDARD' | translate
                            }}</span>
                        </a>
                    </topbar-header>
                    <div
                        class="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3 sm:p-4"
                    >
                        <div class="flex flex-wrap items-center gap-3">
                            @if (walls().length > 1) {
                                <span
                                    id="video-wall-list"
                                    class="text-xs font-medium tracking-wide uppercase opacity-60"
                                >
                                    {{ 'APP.CONTROL.VIDEO_WALLS' | translate }}
                                </span>
                                <div
                                    wall-list
                                    role="group"
                                    aria-labelledby="video-wall-list"
                                    class="bg-base-300 flex rounded-md p-1"
                                >
                                    @for (item of walls(); track $index) {
                                        <button
                                            ripple
                                            type="button"
                                            class="rounded-sm px-4 py-2 font-medium transition-colors duration-(--motion-fast)"
                                            [class.bg-base-100]="
                                                $index === active_index()
                                            "
                                            [class.text-primary]="
                                                $index === active_index()
                                            "
                                            [class.shadow-sm]="
                                                $index === active_index()
                                            "
                                            [attr.aria-pressed]="
                                                $index === active_index()
                                            "
                                            (click)="wall_index.set($index)"
                                        >
                                            {{
                                                item.name ||
                                                    ('APP.CONTROL.VIDEO_WALL_NUMBER'
                                                        | translate
                                                            : {
                                                                  number:
                                                                      $index +
                                                                      1,
                                                              })
                                            }}
                                        </button>
                                    }
                                </div>
                            }
                            <div class="flex-1"></div>
                            @if (presets().length) {
                                <span
                                    id="video-wall-layouts"
                                    class="text-xs font-medium tracking-wide uppercase opacity-60"
                                >
                                    {{
                                        'APP.CONTROL.VIDEO_WALL_LAYOUTS'
                                            | translate
                                    }}
                                </span>
                                <div
                                    wall-presets
                                    role="group"
                                    aria-labelledby="video-wall-layouts"
                                    class="flex flex-wrap gap-2"
                                >
                                    @for (
                                        preset of presets();
                                        track preset.id
                                    ) {
                                        @let active =
                                            active_wall()?.preset === preset.id;
                                        <button
                                            ripple
                                            type="button"
                                            class="bg-base-100 flex h-16 w-28 flex-col items-center justify-center gap-1 rounded-md border text-sm transition-colors duration-(--motion-fast)"
                                            [class.border-base-300]="!active"
                                            [class.border-primary]="active"
                                            [class.text-primary]="active"
                                            [attr.aria-pressed]="active"
                                            [disabled]="busy()"
                                            (click)="setLayout(preset.id)"
                                        >
                                            <icon
                                                aria-hidden="true"
                                                class="text-2xl"
                                            >
                                                view_quilt
                                            </icon>
                                            <span
                                                class="max-w-full truncate px-1"
                                            >
                                                {{ preset.name }}
                                            </span>
                                        </button>
                                    }
                                </div>
                            }
                        </div>
                        <div
                            class="flex flex-col gap-3 sm:min-h-0 sm:flex-1 sm:flex-row"
                        >
                            <section
                                sources
                                aria-labelledby="video-wall-sources"
                                class="bg-base-100 flex max-h-56 shrink-0 flex-col rounded-md p-3 shadow-sm sm:max-h-none sm:w-56"
                            >
                                <h2
                                    id="video-wall-sources"
                                    class="px-1 pb-2 text-xs font-medium tracking-wide uppercase opacity-60"
                                >
                                    {{
                                        'APP.CONTROL.INPUTS_AVAILABLE'
                                            | translate
                                    }}
                                </h2>
                                <div
                                    class="min-h-0 flex-1 space-y-2 overflow-auto"
                                >
                                    @for (input of inputs(); track input.id) {
                                        @let selected =
                                            system()?.selected_input ===
                                            input.id;
                                        <button
                                            ripple
                                            source
                                            type="button"
                                            class="border-base-300 w-full truncate rounded-md border px-3 py-3 text-left transition-colors duration-(--motion-fast)"
                                            [class.bg-base-content]="selected"
                                            [class.text-base-100]="selected"
                                            [class.border-base-content]="
                                                selected
                                            "
                                            [attr.aria-pressed]="selected"
                                            (click)="selectInput(input)"
                                        >
                                            {{ input.name }}
                                        </button>
                                    }
                                </div>
                                <p class="px-1 pt-3 text-xs opacity-60">
                                    {{
                                        'APP.CONTROL.VIDEO_WALL_HINT'
                                            | translate
                                    }}
                                </p>
                            </section>
                            @if (active_wall()) {
                                <video-wall
                                    class="min-h-64 flex-1 rounded-md bg-black/85 p-2"
                                    [wall]="active_wall()"
                                ></video-wall>
                            } @else {
                                <div
                                    class="bg-base-100 flex min-h-64 flex-1 items-center justify-center rounded-md p-8 opacity-60 shadow-sm"
                                >
                                    <p>
                                        {{
                                            'APP.CONTROL.VIDEO_WALL_EMPTY'
                                                | translate
                                        }}
                                    </p>
                                </div>
                            }
                        </div>
                        <div class="flex flex-wrap items-stretch gap-3">
                            <a
                                ripple
                                standard-mode
                                class="bg-base-100 flex h-24 w-32 flex-col items-center justify-center gap-2 rounded-md text-sm shadow-sm sm:hidden"
                                [routerLink]="['/tabbed', id()]"
                            >
                                <icon
                                    aria-hidden="true"
                                    class="text-primary text-2xl"
                                >
                                    tv
                                </icon>
                                {{
                                    'APP.CONTROL.VIDEO_WALL_STANDARD'
                                        | translate
                                }}
                            </a>
                            @if (has_video_call()) {
                                <a
                                    ripple
                                    video-call
                                    class="bg-base-100 flex h-24 w-32 flex-col items-center justify-center gap-2 rounded-md text-sm shadow-sm"
                                    [routerLink]="['/panel', id(), 'call']"
                                >
                                    <icon
                                        aria-hidden="true"
                                        class="text-primary text-2xl"
                                    >
                                        videocam
                                    </icon>
                                    {{
                                        'APP.CONTROL.VIDEO_WALL_CALL'
                                            | translate
                                    }}
                                </a>
                            }
                            <button
                                ripple
                                clear-wall
                                type="button"
                                class="bg-base-100 flex h-24 w-32 flex-col items-center justify-center gap-2 rounded-md text-sm shadow-sm"
                                [disabled]="!wall_routes().length"
                                (click)="clearWall()"
                            >
                                <icon
                                    aria-hidden="true"
                                    class="text-primary text-2xl"
                                >
                                    close
                                </icon>
                                {{ 'APP.CONTROL.VIDEO_WALL_CLEAR' | translate }}
                            </button>
                            <div class="hidden flex-1 sm:block"></div>
                            @if (has_master_audio() !== false) {
                                <div
                                    class="bg-base-100 flex min-w-64 flex-1 items-center gap-3 rounded-md px-4 shadow-sm sm:max-w-sm sm:flex-none"
                                >
                                    <button
                                        icon
                                        ripple
                                        mute
                                        type="button"
                                        [attr.aria-label]="
                                            'APP.CONTROL.MUTE' | translate
                                        "
                                        [attr.aria-pressed]="!!system()?.mute"
                                        (click)="toggleMute()"
                                    >
                                        <icon aria-hidden="true">{{
                                            system()?.mute
                                                ? 'volume_off'
                                                : 'volume_up'
                                        }}</icon>
                                    </button>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="1"
                                        class="min-w-0 flex-1"
                                        [class.opacity-50]="system()?.mute"
                                        [attr.aria-label]="
                                            'APP.CONTROL.VOLUME' | translate
                                        "
                                        [value]="system()?.volume || 0"
                                        (input)="setVolume($event)"
                                    />
                                    <span class="w-10 text-right text-sm">
                                        {{ system()?.volume || 0 }}%
                                    </span>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            } @else {
                <control-splash>
                    <next-meeting class="mt-8" />
                </control-splash>
            }
        } @else {
            <control-connecting animate.enter="motion-fade-in" />
        }
    `,
    styles: [
        `
            :host {
                display: block;
                position: relative;
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [
        TopbarHeaderComponent,
        VideoWallComponent,
        ControlConnectingComponent,
        NextMeetingComponent,
        SplashComponent,
        IconComponent,
        TranslatePipe,
        RouterLink,
    ],
})
export class ControlVideoWallViewComponent {
    private _route = inject(ActivatedRoute);
    private _state = inject(ControlStateService);

    private readonly _param_map = toSignal(this._route.paramMap, {
        initialValue: this._route.snapshot.paramMap,
    });

    public readonly system = this._state.system;
    public readonly id = this._state.system_id;
    /** Inputs that a wall window can show. Microphones have no picture. */
    public readonly inputs = computed(() => {
        const mics = this._state.mic_list();
        return this._state
            .available_inputs()
            .filter((input) => !mics.some((_) => _.id === input.id));
    });
    public readonly has_master_audio = this._state.has_master_audio;
    /** Whether the room has video call controls */
    public readonly has_video_call = computed(() =>
        (this._state.tabs() || []).some(
            (_) => _.controls === 'vidconf-controls',
        ),
    );

    /** Whether a layout change is in progress */
    public readonly busy = signal(false);
    /** Index of the wall that the user picked */
    public readonly wall_index = signal(0);

    public readonly walls = computed(() => {
        const walls = this._state.video_walls();
        return Array.isArray(walls) ? walls : [];
    });
    /** Index of the wall to show. Stays in the list when the list gets shorter. */
    public readonly active_index = computed(() =>
        Math.max(0, Math.min(this.wall_index(), this.walls().length - 1)),
    );
    public readonly active_wall = computed(
        () => this.walls()[this.active_index()] ?? null,
    );
    public readonly presets = computed(() => wallPresets(this.active_wall()));
    /** Outputs of the active wall that show a source */
    public readonly wall_routes = computed(() => {
        const outputs = this._state.output_data();
        return placeWallWindows(this.active_wall())
            .map((place) => outputs.find((_) => _.id === place.id))
            .filter((_) => !!_?.source && !_.locked);
    });

    constructor() {
        effect(() => {
            const params = this._param_map();
            if (params.has('system')) this._state.setID(params.get('system'));
        });
    }

    /** Select an input. A window that waits for an input shows it. */
    public selectInput(input: RoomInput) {
        this._state.setOutputSource(input.id);
    }

    /** Change the active wall to a layout preset */
    public async setLayout(preset: string) {
        if (this.busy()) return;
        this.busy.set(true);
        await this._state.setWallLayout(preset, this.active_index());
        this.busy.set(false);
    }

    /** Clear every window of the active wall that is not locked */
    public clearWall() {
        return Promise.all(
            this.wall_routes().map((_) => this._state.unroute(_.id)),
        ).catch((error) =>
            notifyError(
                i18n('APP.CONTROL.ROUTE_ERROR', { error: errorText(error) }),
            ),
        );
    }

    public setVolume(event: Event) {
        const value = Number((event.target as HTMLInputElement).value);
        if (this.system()?.mute) this._state.setMute(false);
        this._state.setVolume(value);
    }

    public toggleMute() {
        this._state.setMute(!this.system()?.mute);
    }
}
