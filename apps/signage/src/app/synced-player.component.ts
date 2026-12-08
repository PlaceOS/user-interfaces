import {
    Component,
    ElementRef,
    inject,
    input,
    OnDestroy,
    OnInit,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { log } from '@placeos/common';
import { PluginConfigPayload, PluginEmbedComponent } from '@placeos/components';
import { type SignagePlugin } from '@placeos/ts-client';
import { MediaAnimation } from '@placeos/ts-client/compat';
import {
    MediaEvent,
    PlaylistOverride,
    SignageService,
} from './signage.service';
import {
    fallbackItem,
    isImageItem,
    playableItems,
    resolveTimeline,
    syncAnimation,
    SyncInfo,
    timelineLength,
} from './sync-timeline';
import { MediaPlayerItem } from './types';
import { recordHeartbeat } from './watchdog';

/** Video error, in seconds, past which the video seeks rather than nudges */
const VIDEO_SEEK_THRESHOLD = 0.5;
/** Video error, in seconds, past which the playback rate is nudged */
const VIDEO_NUDGE_THRESHOLD = 0.03;
/** Video error, in seconds, under which the playback rate returns to normal */
const VIDEO_SETTLED_THRESHOLD = 0.008;
/** Largest playback rate change used to catch up or fall back */
const VIDEO_MAX_NUDGE = 0.1;
/** Seconds a seek lands ahead of time, as seeking takes a moment to finish */
const VIDEO_SEEK_LEAD = 0.08;
/**
 * How long before its start the next webpage or plugin is loaded, hidden, so
 * it does not run for a whole slot before it is shown. Images and videos load
 * as soon as the fade into the current item is done.
 */
const INTERACTIVE_PRELOAD_LEAD_TIME = 10 * 1000;
/** How long a webpage or plugin may take to load before it is shown anyway */
const INTERACTIVE_REVEAL_TIMEOUT = 5 * 1000;
/**
 * Least time between seeks of a video. A seek takes a moment to land, and
 * seeking again before it has would keep the video from ever settling.
 */
const VIDEO_SEEK_COOLDOWN = 1000;
/** Least time between attempts to start a video the browser refused to play */
const VIDEO_PLAY_RETRY = 1000;
/** How often the backup timer checks that the frame loop is running */
const BACKUP_FRAME_INTERVAL = 250;

/** What a display should show at a moment */
interface Target {
    item: MediaPlayerItem;
    /** Shared time the item starts; -Infinity for a static fallback */
    started_at: number;
    /** Identifies this showing of the item */
    key: string;
    animation: MediaAnimation;
    /** The item to prepare for next, if any */
    next?: { item: MediaPlayerItem; started_at: number };
}

/** One of the two stacked outputs */
interface Layer {
    item: MediaPlayerItem | null;
    started_at: number;
    key: string;
    /** Resolved URL of the item, once known */
    url: string;
    /** Whether the item can paint */
    ready: boolean;
    /** Whether a plugin has been told to play */
    played: boolean;
    /** When the video was last seeked, from `performance.now()` */
    last_seek: number;
    /** When the video was last asked to play, from `performance.now()` */
    last_play: number;
}

function emptyLayer(): Layer {
    return {
        item: null,
        started_at: 0,
        key: '',
        url: '',
        ready: false,
        played: false,
        last_seek: -Infinity,
        last_play: -Infinity,
    };
}

function targetKey(item: MediaPlayerItem, started_at: number) {
    return `${item.id}@${started_at}`;
}

function isInteractive(item: MediaPlayerItem) {
    return item.type === 'webpage' || item.type === 'plugin';
}

/**
 * Plays a video wall display in step with the rest of its wall.
 *
 * On every frame the item on screen, its fade and its video position are
 * worked out from the shared server clock, not from media events. So every
 * display of the wall shows the same moment, and a display that starts late,
 * reloads or stalls lands in place. Media events only tell when an item can
 * be shown.
 *
 * The content is laid out over the whole wall and offset to this display's
 * cell, so each display shows its own part of it.
 */
@Component({
    selector: 'synced-player',
    template: `
        <div
            class="absolute"
            data-testid="wall-canvas"
            [style.width.%]="sync().columns * 100"
            [style.height.%]="sync().rows * 100"
            [style.left.%]="-sync().column * 100"
            [style.top.%]="-sync().row * 100"
        >
            <div
                #layer_0
                data-testid="layer-0"
                class="pointer-events-none absolute inset-0 bg-black"
                style="opacity: 0"
            >
                <img
                    #img_0
                    class="absolute inset-0 hidden h-full w-full object-contain object-center"
                    (load)="onLoaded(0, 'image')"
                    (error)="onLoadError(0)"
                />
                <video
                    #video_0
                    class="absolute inset-0 hidden h-full w-full object-contain object-center"
                    playsinline
                    preload="auto"
                    (loadeddata)="onLoaded(0, 'video')"
                    (error)="onLoadError(0)"
                ></video>
                <iframe
                    #web_0
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    class="absolute inset-0 hidden h-full w-full border-0"
                    (load)="onLoaded(0, 'webpage')"
                ></iframe>
                @if (plugins()[0]) {
                    <plugin-embed
                        class="absolute inset-0 h-full w-full"
                        [plugin]="plugins()[0]"
                        [config]="plugin_configs()[0]"
                        [play]="plugin_plays()[0]"
                        (loaded)="onLoaded(0, 'plugin')"
                    />
                }
            </div>
            <div
                #layer_1
                data-testid="layer-1"
                class="pointer-events-none absolute inset-0 bg-black"
                style="opacity: 0"
            >
                <img
                    #img_1
                    class="absolute inset-0 hidden h-full w-full object-contain object-center"
                    (load)="onLoaded(1, 'image')"
                    (error)="onLoadError(1)"
                />
                <video
                    #video_1
                    class="absolute inset-0 hidden h-full w-full object-contain object-center"
                    playsinline
                    preload="auto"
                    (loadeddata)="onLoaded(1, 'video')"
                    (error)="onLoadError(1)"
                ></video>
                <iframe
                    #web_1
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    class="absolute inset-0 hidden h-full w-full border-0"
                    (load)="onLoaded(1, 'webpage')"
                ></iframe>
                @if (plugins()[1]) {
                    <plugin-embed
                        class="absolute inset-0 h-full w-full"
                        [plugin]="plugins()[1]"
                        [config]="plugin_configs()[1]"
                        [play]="plugin_plays()[1]"
                        (loaded)="onLoaded(1, 'plugin')"
                    />
                }
            </div>
        </div>
    `,
    styles: `
        :host {
            display: block;
            position: relative;
            overflow: hidden;
            height: 100%;
            width: 100%;
            background: #000;
        }
    `,
    imports: [PluginEmbedComponent],
})
export class SyncedPlayerComponent implements OnInit, OnDestroy {
    private _signage = inject(SignageService);

    /** The wall and this display's place in it */
    public readonly sync = input.required<SyncInfo>();
    /** The background playlist */
    public readonly playlist = input<MediaPlayerItem[]>([]);
    /** The scheduled takeover, when one is running */
    public readonly override = input<PlaylistOverride>({
        ends_at: 0,
        playlist: [],
    });
    /** Cross fade duration in milliseconds */
    public readonly animation_time = input(1000);
    public readonly muted = input(true);

    public readonly playing_id = output<string>();
    public readonly event = output<MediaEvent>();
    /** A single-pass takeover has played its pass */
    public readonly override_done = output<void>();

    public readonly plugins = signal<[SignagePlugin, SignagePlugin]>([
        null,
        null,
    ]);
    public readonly plugin_configs = signal<
        [PluginConfigPayload, PluginConfigPayload]
    >([null, null]);
    public readonly plugin_plays = signal<[number, number]>([0, 0]);

    private readonly _layer_0 =
        viewChild.required<ElementRef<HTMLDivElement>>('layer_0');
    private readonly _layer_1 =
        viewChild.required<ElementRef<HTMLDivElement>>('layer_1');
    private readonly _img_0 =
        viewChild.required<ElementRef<HTMLImageElement>>('img_0');
    private readonly _img_1 =
        viewChild.required<ElementRef<HTMLImageElement>>('img_1');
    private readonly _video_0 =
        viewChild.required<ElementRef<HTMLVideoElement>>('video_0');
    private readonly _video_1 =
        viewChild.required<ElementRef<HTMLVideoElement>>('video_1');
    private readonly _web_0 =
        viewChild.required<ElementRef<HTMLIFrameElement>>('web_0');
    private readonly _web_1 =
        viewChild.required<ElementRef<HTMLIFrameElement>>('web_1');

    private _layers: [Layer, Layer] = [emptyLayer(), emptyLayer()];
    /** The layer showing what should be on screen now */
    private _front: 0 | 1 = 0;
    /** What is on screen, empty for nothing */
    private _shown_key = '';
    private _frame_request = 0;
    private _backup_timer: ReturnType<typeof setInterval> | null = null;
    private _last_frame = 0;
    private _destroyed = false;
    /** The single-pass takeover whose end has been reported */
    private _override_done_for = 0;

    public ngOnInit() {
        this._requestFrame();
        // Animation frames stop when the page is hidden, so a slow timer keeps
        // playback (and the watchdog) going regardless
        this._backup_timer = setInterval(() => {
            if (performance.now() - this._last_frame > BACKUP_FRAME_INTERVAL) {
                this.renderFrame();
            }
        }, BACKUP_FRAME_INTERVAL);
    }

    public ngOnDestroy() {
        this._destroyed = true;
        cancelAnimationFrame(this._frame_request);
        if (this._backup_timer) clearInterval(this._backup_timer);
        for (const index of [0, 1] as const) this._clearLayer(index);
    }

    /**
     * An element of a layer finished loading. `type` names the element, as a
     * cleared element can still report loading (an iframe loads a blank page
     * when its source is removed) after the layer moved to another item.
     */
    public onLoaded(index: 0 | 1, type: MediaPlayerItem['type']) {
        const layer = this._layers[index];
        if (!layer.item) return;
        const element = isImageItem(layer.item) ? 'image' : layer.item.type;
        if (element !== type) return;
        if (layer.item.type === 'video') {
            const video = this._videoElement(index);
            // A video waiting for its turn holds its first frame
            if (layer.started_at > this._signage.syncNow()) {
                video.pause();
                video.currentTime = 0;
            }
        }
        if (layer.item.type === 'plugin') this._configurePlugin(index);
        layer.ready = true;
    }

    public onLoadError(index: 0 | 1) {
        const layer = this._layers[index];
        if (!layer.item) return;
        // The slot stays on schedule, showing black, so the wall carries on
        // in step; the item loads afresh when it next comes round
        log(
            'SyncedPlayer',
            `Failed to load ${layer.item.type} media "${layer.item.name}"`,
            [layer.url],
            'warn',
        );
    }

    /**
     * Bring the screen up to date with the shared clock. Runs every frame;
     * public so it can be driven directly.
     */
    public renderFrame() {
        if (this._destroyed) return;
        this._last_frame = performance.now();
        recordHeartbeat('playback');
        const now = this._signage.syncNow();
        const target = this._target(now);
        if (!target) {
            this._showNothing();
            recordHeartbeat('content');
            return;
        }
        if (this._layers[this._front].key !== target.key) {
            this._bringToFront(target, now);
        }
        const front = this._layers[this._front];
        const back_index: 0 | 1 = this._front === 0 ? 1 : 0;
        const back = this._layers[back_index];
        const fade =
            target.animation === MediaAnimation.Cut
                ? 0
                : Math.max(0, this.animation_time() ?? 1000);
        // Always false for a static fallback, which starts at -Infinity
        const fading = now - front.started_at < fade;
        const ready = this._isReady(front, now);
        const opacity = !ready
            ? 0
            : !fading
              ? 1
              : Math.max(0, (now - front.started_at) / fade);
        this._setOpacity(this._front, opacity, 2);
        if (fading) {
            // The outgoing item stays underneath while the new one fades in,
            // or until the fade would be done if the new one is late. A clock
            // correction can move back into a fade after the next item was
            // prepared on that layer, which must stay hidden until its slot
            const outgoing = !!back.item && back.started_at <= now;
            this._setOpacity(back_index, outgoing ? 1 : 0, 1);
        } else {
            // The rest of the wall no longer shows the outgoing item, so the
            // back layer prepares what plays next, even if the current item
            // has not loaded. Until the current item loads, the screen is black
            const next = target.next;
            const preload =
                next &&
                (!isInteractive(next.item) ||
                    next.started_at - now <= INTERACTIVE_PRELOAD_LEAD_TIME);
            if (preload && back.key !== targetKey(next.item, next.started_at)) {
                this._loadLayer(back_index, next.item, next.started_at);
            } else if (!preload && back.item) {
                this._clearLayer(back_index);
            }
            this._setOpacity(back_index, 0, 1);
        }
        if (front.item?.type === 'plugin' && !front.played) {
            if (now >= front.started_at) this._playPlugin(this._front);
        }
        this._syncVideo(this._front, now);
        if (back.item?.type === 'video' && back.started_at > now) {
            this._holdVideo(back_index);
        }
        this._applyMuted();
        if (ready) recordHeartbeat('content');
    }

    /** What should be on screen at `now`, or null for a black screen */
    private _target(now: number): Target | null {
        const sync = this.sync();
        if (!this._signage.syncReady() || now < sync.effective_at) {
            return this._fallbackTarget(now);
        }
        const override = this.override();
        if (override?.playlist?.length) {
            const target = this._overrideTarget(override, now, sync);
            if (target) return target;
        }
        const items = playableItems(this.playlist(), now);
        return (
            this._timelineTarget(items, sync.effective_at, now) ||
            this._fallbackTarget(now)
        );
    }

    private _overrideTarget(
        override: PlaylistOverride,
        now: number,
        sync: SyncInfo,
    ) {
        const origin = override.starts_at || sync.effective_at;
        const items = playableItems(override.playlist, now);
        // A single-pass takeover ends after one pass, at the same moment on
        // every display, rather than when a player reports finishing it
        if (!override.ends_at) {
            if (now >= origin + timelineLength(items)) {
                if (this._override_done_for !== origin) {
                    this._override_done_for = origin;
                    this.override_done.emit();
                }
                return null;
            }
        }
        return this._timelineTarget(items, origin, now);
    }

    private _timelineTarget(
        items: MediaPlayerItem[],
        origin: number,
        now: number,
    ): Target | null {
        const slot = resolveTimeline(items, origin, now);
        if (!slot) return null;
        return {
            item: slot.item,
            started_at: slot.started_at,
            key: targetKey(slot.item, slot.started_at),
            animation: syncAnimation(slot.item.animation),
            next: { item: slot.next, started_at: slot.ends_at },
        };
    }

    /**
     * The first image of the playlist, shown when this display can't keep in
     * step with the wall: it needs neither the clock nor the network.
     */
    private _fallbackTarget(now: number): Target | null {
        const item = fallbackItem(this.playlist(), now);
        if (!item) return null;
        return {
            item,
            started_at: -Infinity,
            key: `static:${item.id}`,
            animation: MediaAnimation.Cut,
        };
    }

    /** Make `target` the front layer, using a layer already prepared for it */
    private _bringToFront(target: Target, now: number) {
        const previous = this._layers[this._front];
        const prepared = this._layers.findIndex(
            (layer) => layer.key === target.key,
        );
        const index: 0 | 1 =
            prepared >= 0
                ? (prepared as 0 | 1)
                : this._front === 0 && previous.item
                  ? 1
                  : this._front === 1 && previous.item
                    ? 0
                    : this._front;
        if (this._layers[index].key !== target.key) {
            this._loadLayer(index, target.item, target.started_at);
        }
        this._creditItem(previous, now);
        this._front = index;
        if (this._shown_key !== target.key) {
            this._shown_key = target.key;
            this.playing_id.emit(target.item.id);
        }
    }

    /** Count an item when at least half its slot has passed */
    private _creditItem(layer: Layer, now: number) {
        const item = layer.item;
        if (!item || !Number.isFinite(layer.started_at)) return;
        if (now - layer.started_at >= item.duration / 2) {
            this.event.emit({ type: 'media_count', ref_id: item.id });
        }
    }

    private _showNothing() {
        for (const index of [0, 1] as const) {
            if (this._layers[index].item) this._clearLayer(index);
            this._setOpacity(index, 0, index === this._front ? 2 : 1);
        }
        if (this._shown_key) {
            this._shown_key = '';
            this.playing_id.emit('');
        }
    }

    /** Whether the layer can be shown */
    private _isReady(layer: Layer, now: number) {
        if (!layer.item) return false;
        if (layer.ready) return true;
        // An interactive item that never reports loading is shown anyway,
        // rather than leave its slot blank
        return (
            isInteractive(layer.item) &&
            Number.isFinite(layer.started_at) &&
            now - layer.started_at > INTERACTIVE_REVEAL_TIMEOUT
        );
    }

    /** Load `item` into a layer, ready to show from `started_at` */
    private _loadLayer(
        index: 0 | 1,
        item: MediaPlayerItem,
        started_at: number,
    ) {
        // A plugin at the address of the loaded embed of the layer keeps that
        // embed, which does not report loading again
        const previous = this._layers[index];
        const reused =
            item.type === 'plugin' &&
            !!item.plugin?.uri &&
            previous.ready &&
            this.plugins()[index]?.uri === item.plugin.uri;
        this._clearLayer(index);
        const key = Number.isFinite(started_at)
            ? targetKey(item, started_at)
            : `static:${item.id}`;
        const layer: Layer = {
            ...emptyLayer(),
            item,
            started_at,
            key,
        };
        this._layers[index] = layer;
        if (item.type === 'plugin') {
            this._setPlugin(index, item.plugin || null);
            if (reused) this.onLoaded(index, 'plugin');
            return;
        }
        Promise.resolve()
            .then(() => item.getURL())
            .then((resolved) => {
                if (this._layers[index] !== layer || this._destroyed) {
                    this._revoke(`${resolved || ''}`);
                    return;
                }
                layer.url = resolved ? `${resolved}` : '';
                if (layer.url) this._setSource(index, item, layer.url);
            })
            .catch((e) =>
                log(
                    'SyncedPlayer',
                    `Unable to resolve URL for media "${item.name}"`,
                    [e],
                    'warn',
                ),
            );
    }

    private _setSource(index: 0 | 1, item: MediaPlayerItem, url: string) {
        const element =
            item.type === 'video'
                ? this._videoElement(index)
                : item.type === 'webpage'
                  ? this._webElement(index)
                  : this._imageElement(index);
        element.src = url;
        element.classList.remove('hidden');
    }

    /** Remove whatever a layer holds and release its resources */
    private _clearLayer(index: 0 | 1) {
        const layer = this._layers[index];
        const video = this._videoElement(index);
        if (video?.hasAttribute('src')) {
            video.pause();
            video.removeAttribute('src');
            video.load();
        }
        for (const element of [
            this._imageElement(index),
            this._webElement(index),
            video,
        ]) {
            if (!element) continue;
            element.classList.add('hidden');
            element.removeAttribute('src');
        }
        this._revoke(layer.url);
        if (layer.item?.type === 'plugin') this._setPlugin(index, null);
        this._layers[index] = emptyLayer();
    }

    private _revoke(url: string) {
        if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    }

    private _setOpacity(index: 0 | 1, opacity: number, z_index: number) {
        const style = this._layerElement(index).style;
        const value = `${opacity}`;
        if (style.opacity !== value) style.opacity = value;
        const z = `${z_index}`;
        if (style.zIndex !== z) style.zIndex = z;
    }

    private _setPlugin(index: 0 | 1, plugin: SignagePlugin | null) {
        const plugins = [...this.plugins()] as [SignagePlugin, SignagePlugin];
        plugins[index] = plugin;
        this.plugins.set(plugins);
        if (!plugin) {
            this._setPluginConfig(index, null);
            this._setPluginPlay(index, 0);
        }
    }

    private _configurePlugin(index: 0 | 1) {
        const item = this._layers[index].item;
        if (!item) return;
        this._setPluginConfig(index, {
            instance_id: item.id,
            config: item.plugin_params || {},
            timing: { scheduled_duration_ms: item.duration },
        });
    }

    private _setPluginConfig(index: 0 | 1, config: PluginConfigPayload) {
        const configs = [...this.plugin_configs()] as [
            PluginConfigPayload,
            PluginConfigPayload,
        ];
        configs[index] = config;
        this.plugin_configs.set(configs);
    }

    private _playPlugin(index: 0 | 1) {
        const layer = this._layers[index];
        layer.played = true;
        if (!this.plugin_configs()[index]) this._configurePlugin(index);
        this._setPluginPlay(
            index,
            Math.max(Date.now(), this.plugin_plays()[index] + 1),
        );
    }

    private _setPluginPlay(index: 0 | 1, value: number) {
        const plays = [...this.plugin_plays()] as [number, number];
        plays[index] = value;
        this.plugin_plays.set(plays);
    }

    /**
     * Keep the video of a layer at the position the shared clock says it
     * should be at: small errors are nudged out with the playback rate, so
     * the picture never jumps, and large ones are seeked away.
     */
    private _syncVideo(index: 0 | 1, now: number) {
        const layer = this._layers[index];
        if (layer.item?.type !== 'video' || !layer.ready) return;
        const video = this._videoElement(index);
        if (!Number.isFinite(layer.started_at)) return;
        const expected = (now - layer.started_at) / 1000;
        if (expected < 0) {
            this._holdVideo(index);
            return;
        }
        const tick = performance.now();
        // Past its end the video holds its last frame until its slot ends. A
        // display that joins then seeks there, as the rest of the wall shows it
        if (Number.isFinite(video.duration) && expected >= video.duration) {
            if (!video.paused) video.pause();
            if (
                video.duration - video.currentTime > VIDEO_NUDGE_THRESHOLD &&
                tick - layer.last_seek >= VIDEO_SEEK_COOLDOWN
            ) {
                layer.last_seek = tick;
                video.currentTime = video.duration;
            }
            return;
        }
        // A clip that ended a little ahead of the wall holds its last frame:
        // play() would restart it from the beginning
        if (video.ended && video.duration - expected <= VIDEO_SEEK_THRESHOLD) {
            return;
        }
        const error = video.currentTime - expected;
        if (Math.abs(error) > VIDEO_SEEK_THRESHOLD) {
            if (tick - layer.last_seek >= VIDEO_SEEK_COOLDOWN) {
                layer.last_seek = tick;
                video.currentTime = expected + VIDEO_SEEK_LEAD;
            }
            this._setRate(video, 1);
        } else if (Math.abs(error) > VIDEO_NUDGE_THRESHOLD) {
            const nudge = Math.max(
                -VIDEO_MAX_NUDGE,
                Math.min(VIDEO_MAX_NUDGE, -error / 2),
            );
            this._setRate(video, 1 + nudge);
        } else if (Math.abs(error) < VIDEO_SETTLED_THRESHOLD) {
            this._setRate(video, 1);
        }
        if (video.paused && tick - layer.last_play >= VIDEO_PLAY_RETRY) {
            layer.last_play = tick;
            video
                .play()
                ?.catch?.((e) =>
                    log(
                        'SyncedPlayer',
                        'Video playback could not be started.',
                        [e, layer.item],
                        'warn',
                    ),
                );
        }
    }

    /** A video waiting for its turn holds its first frame */
    private _holdVideo(index: 0 | 1) {
        const video = this._videoElement(index);
        if (!video.paused) video.pause();
        if (video.currentTime !== 0 && this._layers[index].ready) {
            video.currentTime = 0;
        }
    }

    private _setRate(video: HTMLVideoElement, rate: number) {
        if (Math.abs(video.playbackRate - rate) > 0.001) {
            video.playbackRate = rate;
        }
    }

    private _applyMuted() {
        const muted = this.muted();
        for (const index of [0, 1] as const) {
            const video = this._videoElement(index);
            if (video.muted !== muted) video.muted = muted;
        }
    }

    private _layerElement(index: 0 | 1) {
        return (index ? this._layer_1() : this._layer_0()).nativeElement;
    }

    private _imageElement(index: 0 | 1) {
        return (index ? this._img_1() : this._img_0()).nativeElement;
    }

    private _videoElement(index: 0 | 1) {
        return (index ? this._video_1() : this._video_0()).nativeElement;
    }

    private _webElement(index: 0 | 1) {
        return (index ? this._web_1() : this._web_0()).nativeElement;
    }

    private _requestFrame() {
        if (this._destroyed) return;
        this._frame_request = requestAnimationFrame(() => {
            try {
                this.renderFrame();
            } catch (e) {
                log('SyncedPlayer', 'Failed to render a frame.', [e], 'error');
            } finally {
                this._requestFrame();
            }
        });
    }
}
