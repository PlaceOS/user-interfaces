import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
    createComponentFactory,
    createHostFactory,
    Spectator,
} from '@ngneat/spectator/vitest';
import { mockData } from '@placeos/common/tests';
import { SignagePlugin } from '@placeos/ts-client';
import { MediaAnimation } from '@placeos/ts-client/compat';

import { setMockTime, time } from '../app/media-helpers';
import { MediaPlayerComponent } from '../app/media-player.component';
import { MediaPlayerItem } from '../app/types';
import { resetWatchdog, watchdogState } from '../app/watchdog';

describe('MediaPlayerComponent', () => {
    let spectator: Spectator<MediaPlayerComponent>;

    const create_component = createComponentFactory({
        component: MediaPlayerComponent,
        shallow: true,
    });

    const create_item = (
        id: string,
        overrides: Partial<MediaPlayerItem> = {},
    ): MediaPlayerItem => ({
        id,
        name: id,
        playlist: 'playlist-1',
        playlist_name: 'Playlist 1',
        animation: MediaAnimation.Cut,
        type: 'image',
        start_time: 0,
        duration: 15000,
        valid_from: 0,
        valid_until: 0,
        getURL: async () => `blob:${id}`,
        ...overrides,
    });

    beforeEach(() => {
        Object.defineProperty(window, 'requestAnimationFrame', {
            configurable: true,
            writable: true,
            value: (fn: FrameRequestCallback) => {
                fn(0);
                return 1;
            },
        });
        Object.defineProperty(HTMLMediaElement.prototype, 'play', {
            configurable: true,
            value: vi.fn().mockResolvedValue(undefined),
        });
        Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
            configurable: true,
            value: vi.fn(),
        });
        Object.defineProperty(HTMLMediaElement.prototype, 'load', {
            configurable: true,
            value: vi.fn(),
        });
        Object.defineProperty(URL, 'revokeObjectURL', {
            configurable: true,
            value: vi.fn(),
        });
        spectator = create_component();
    });

    afterEach(() => {
        setMockTime(0);
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    function load_playlist(items: MediaPlayerItem[]) {
        spectator.setInput('playlist', items);
        spectator.detectChanges();
    }

    /** Complete the load and playing outputs before testing an active plugin. */
    function start_plugin(output = spectator.component.pending_output()) {
        spectator.component.onPluginLoad(output);
        if (vi.isFakeTimers()) vi.advanceTimersToNextFrame();
        spectator.component.onPluginPlaying(
            spectator.component.output_plugin_plays()[output],
            output,
        );
    }

    it('should toggle mute state and update the video element', () => {
        const emit_spy = vi.spyOn(spectator.component.mutedChange, 'emit');

        spectator.component.toggleMuted();

        expect(spectator.component.muted()).toBe(true);
        expect(emit_spy).toHaveBeenCalledWith(true);
        expect(
            spectator.component['_video_element']().nativeElement.muted,
        ).toBe(true);
    });

    it('should toggle between paused and playing states', () => {
        load_playlist([create_item('media-1')]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');

        spectator.component.togglePause();
        expect(spectator.component.state()).toBe('PAUSED');

        spectator.component.togglePause();
        expect(spectator.component.state()).toBe('PLAYING');
    });

    it('should resume an item with the time it had left when paused', () => {
        vi.useFakeTimers();
        vi.setSystemTime(100_000);
        load_playlist([
            create_item('media-1', { duration: 15_000 }),
            create_item('media-2'),
        ]);
        spectator.component.index.set(0);
        spectator.component.state.set('PAUSED');
        spectator.component.togglePause();
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');

        vi.setSystemTime(110_000);
        spectator.component.togglePause();
        // A long pause, as when the embedding shell pauses playback
        vi.setSystemTime(170_000);
        spectator.component.togglePause();
        vi.setSystemTime(174_000);
        spectator.component['_updateItem']();

        expect(next_item_spy).not.toHaveBeenCalled();

        vi.setSystemTime(175_001);
        spectator.component['_updateItem']();

        expect(next_item_spy).toHaveBeenCalledTimes(1);
    });

    it('should render debug controls above media outputs', () => {
        spectator.setInput('controls', true);
        spectator.detectChanges();

        expect(spectator.queryAll('debug-overlay')).toHaveLength(3);
    });

    it('should allow the player background to be transparent', () => {
        const surface = spectator.query('div.absolute.inset-0');
        expect(surface?.classList).toContain('bg-black');

        spectator.setInput('controls', true);
        spectator.setInput('transparent', true);
        spectator.detectChanges();

        expect(surface?.classList).not.toContain('bg-black');
        expect(surface?.getAttribute('style')).not.toContain('background');
        expect(spectator.element.classList).toContain('transparent');
    });

    it('should pause playback when loop mode is NONE and the playlist ends', () => {
        load_playlist([create_item('media-1')]);
        spectator.component.index.set(0);
        spectator.component.loop.set('NONE');
        spectator.component.state.set('PLAYING');

        spectator.component.nextItem();

        expect(spectator.component.index()).toBe(-1);
        expect(spectator.component.state()).toBe('PAUSED');
    });

    it('should not transition when looping the current item to itself', () => {
        load_playlist([create_item('media-1'), create_item('media-2')]);
        spectator.component.index.set(0);
        spectator.component.loop.set('ONE');
        const transition_spy = vi.spyOn(
            spectator.component as any,
            '_transition',
        );

        spectator.component.nextItem();

        expect(transition_spy).not.toHaveBeenCalled();
        expect(spectator.component.index()).toBe(0);
    });

    it('should cycle through loop modes', () => {
        spectator.component.loop.set('ALL');

        spectator.component.toggleLoop();
        expect(spectator.component.loop()).toBe('ONE');

        spectator.component.toggleLoop();
        expect(spectator.component.loop()).toBe('NONE');

        spectator.component.toggleLoop();
        expect(spectator.component.loop()).toBe('ALL');
    });

    it('should shuffle around the current item and restore original order when disabled', () => {
        const items = [
            create_item('media-1'),
            create_item('media-2'),
            create_item('media-3'),
        ];
        load_playlist(items);
        spectator.component.index.set(1);

        spectator.component.toggleShuffle();
        expect(spectator.component.shuffle()).toBe(true);
        expect(spectator.component.active_item?.id).toBe('media-2');

        spectator.component.toggleShuffle();
        expect(spectator.component.shuffle()).toBe(false);
        expect(spectator.component.playlist_items.map((_) => _.id)).toEqual([
            'media-1',
            'media-2',
            'media-3',
        ]);
    });

    it('should not reset playback when the same playlist is emitted again', () => {
        const items = [create_item('media-1'), create_item('media-2')];
        load_playlist(items);
        spectator.component.index.set(1);
        spectator.component.progress.set(60);

        load_playlist(items.map((item) => ({ ...item })));

        expect(spectator.component.index()).toBe(1);
        expect(spectator.component.progress()).toBe(60);
        expect(spectator.component.playlist_items.map((_) => _.id)).toEqual([
            'media-1',
            'media-2',
        ]);
    });

    it('should preserve paused state when the playlist changes', () => {
        const items = [create_item('media-1'), create_item('media-2')];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.state.set('PAUSED');

        load_playlist([...items, create_item('media-3')]);

        expect(spectator.component.state()).toBe('PAUSED');
    });

    it('should clear the active output when the playlist has no playable items', () => {
        const item = create_item('media-1');
        const playing_spy = vi.spyOn(spectator.component.playing_id, 'emit');
        vi.spyOn(spectator.component as any, 'timeout').mockImplementation(
            () => undefined,
        );
        load_playlist([item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['_output_items'] = [item, null];
        spectator.component['_image_element'](0).nativeElement.classList.remove(
            'hidden',
        );

        load_playlist([]);

        expect(spectator.component.index()).toBe(-1);
        expect(playing_spy).toHaveBeenCalledWith('');
        expect(
            spectator.component['_image_element'](0).nativeElement.classList,
        ).toContain('hidden');
        expect(spectator.component.state()).toBe('PLAYING');
    });

    it('should resume playback when content returns after an empty playlist', () => {
        vi.spyOn(spectator.component as any, '_showMediaItem').mockReturnValue(
            true,
        );
        vi.spyOn(spectator.component as any, 'timeout').mockImplementation(
            () => undefined,
        );

        load_playlist([create_item('media-1')]);
        load_playlist([]);

        expect(spectator.component.state()).toBe('PLAYING');
        expect(spectator.component.index()).toBe(-1);

        load_playlist([create_item('media-2')]);

        expect(spectator.component.state()).toBe('PLAYING');
        expect(spectator.component.active_item?.id).toBe('media-2');
    });

    it('should reset playback when the same media id changes source', () => {
        const items = [create_item('media-1', { url: 'old-url' })];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.progress.set(60);
        spectator.component['_item_urls'] = {
            'media-1': 'blob:old-url',
        };

        load_playlist([create_item('media-1', { url: 'new-url' })]);

        expect(spectator.component.progress()).toBe(0);
        expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:old-url');
    });

    it('should wrap negative playlist indices', async () => {
        load_playlist([
            create_item('media-1'),
            create_item('media-2'),
            create_item('media-3'),
        ]);
        spectator.component.index.set(0);

        await spectator.component.previousItem();

        expect(spectator.component.index()).toBe(2);
    });

    it('should emit playlist metrics from the active playlist order', async () => {
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        const items = [
            create_item('media-1', { playlist: 'playlist-1' }),
            create_item('media-2', { playlist: 'playlist-1' }),
            create_item('media-3', { playlist: 'playlist-2' }),
        ];
        load_playlist(items);
        spectator.component['_item_playlist'] = [items[2], items[0], items[1]];
        spectator.component.index.set(0);
        spectator.component.progress.set(75);

        spectator.component.nextItem();

        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_count',
            ref_id: 'playlist-2',
        });
        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_through',
            ref_id: 'playlist-2',
        });
    });

    it('should progress playback using simulated time speed', () => {
        vi.useFakeTimers();
        vi.setSystemTime(0);
        setMockTime(1_000, 16);
        const item = create_item('media-1', { duration: 15_000 });
        load_playlist([item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['_item_start'] = 1_000;
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');

        vi.setSystemTime(1_001);
        spectator.component['_updateItem']();

        expect(next_item_spy).toHaveBeenCalled();
    });

    it('should apply simulated time speed to video playback', () => {
        setMockTime(1_000, 4);
        const item = create_item('video-1', { type: 'video' });
        load_playlist([item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['_item_start'] = 1_000;

        spectator.component['_updateItem']();

        expect(
            spectator.component['_video_element']().nativeElement.playbackRate,
        ).toBe(4);
        expect(
            spectator.component['_video_element']().nativeElement.muted,
        ).toBe(true);
    });

    it('should preserve video audio below 4x when the player is not muted', () => {
        setMockTime(1_000, 2);
        const item = create_item('video-1', { type: 'video' });
        load_playlist([item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component.muted.set(false);
        spectator.component['_item_start'] = 1_000;

        spectator.component['_updateItem']();

        expect(
            spectator.component['_video_element']().nativeElement.muted,
        ).toBe(false);
    });

    it('should pause video playback when simulated time is static', () => {
        setMockTime(1_000, 0);
        const item = create_item('video-1', { type: 'video' });
        const pause_spy = vi.spyOn(HTMLMediaElement.prototype, 'pause');
        load_playlist([item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['_item_start'] = 1_000;

        spectator.component['_updateItem']();

        expect(pause_spy).toHaveBeenCalled();
    });

    it('should unload the video when its output is no longer active', () => {
        const video_item = create_item('video-1', { type: 'video' });
        const image_item = create_item('image-1');
        load_playlist([video_item, image_item]);
        spectator.component.active_output.set(1);
        spectator.component['_output_items'] = [video_item, image_item];
        spectator.component['_item_output'].set('video-1', 0);
        spectator.component['_item_output'].set('image-1', 1);
        const video = spectator.component['_video_element'](0).nativeElement;
        video.setAttribute('src', 'blob:video-1');
        const video_pause = vi.fn();
        const video_load = vi.fn();
        Object.defineProperty(video, 'pause', {
            configurable: true,
            value: video_pause,
        });
        Object.defineProperty(video, 'load', {
            configurable: true,
            value: video_load,
        });

        spectator.component['_cleanupInactiveOutputs']();

        expect(video_pause).toHaveBeenCalled();
        expect(video.hasAttribute('src')).toBe(false);
        expect(video_load).toHaveBeenCalled();
    });

    it('should pass progress to the debug controls only when they cannot work it out', () => {
        const player = spectator.component;
        player.state.set('PLAYING');
        player.progress_start.set(1000);
        player.progress_duration.set(10000);
        player.progress.set(40);

        expect(player.controls_progress()).toBe(0);

        player.state.set('PAUSED');

        expect(player.controls_progress()).toBe(40);
    });

    it('should keep the outgoing image on screen until the next one is decoded', async () => {
        const items = [create_item('image-1'), create_item('image-2')];
        load_playlist(items);
        spectator.component['_item_urls'] = {
            'image-1': 'blob:image-1',
            'image-2': 'blob:image-2',
        };
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        let decoded = () => undefined;
        Object.defineProperty(
            spectator.component['_image_element'](1).nativeElement,
            'decode',
            {
                configurable: true,
                value: () =>
                    new Promise<void>((resolve) => (decoded = resolve)),
            },
        );
        const flush = async () => {
            for (let i = 0; i < 5; i++) await Promise.resolve();
        };

        spectator.component.setPlaylistItem(1);
        await flush();

        expect(spectator.component.active_output()).toBe(0);

        decoded();
        await flush();

        expect(spectator.component.active_output()).toBe(1);
    });

    it('should stay playing when resumed while the next image decodes', async () => {
        const items = [create_item('image-1'), create_item('image-2')];
        load_playlist(items);
        spectator.component['_item_urls'] = {
            'image-1': 'blob:image-1',
            'image-2': 'blob:image-2',
        };
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        let decoded = () => undefined;
        Object.defineProperty(
            spectator.component['_image_element'](1).nativeElement,
            'decode',
            {
                configurable: true,
                value: () =>
                    new Promise<void>((resolve) => (decoded = resolve)),
            },
        );
        const flush = async () => {
            for (let i = 0; i < 5; i++) await Promise.resolve();
        };

        spectator.component.setPlaylistItem(1);
        await flush();
        // As the embedding shell does when it resumes playback
        spectator.component.togglePause();
        decoded();
        await flush();

        expect(spectator.component.active_output()).toBe(1);
        expect(spectator.component.state()).toBe('PLAYING');
    });

    it('should not end a superseded transition while the next image decodes', async () => {
        vi.useFakeTimers();
        const items = ['image-1', 'image-2', 'image-3'].map((id) =>
            create_item(id, { animation: MediaAnimation.CrossFade }),
        );
        load_playlist(items);
        spectator.component['_item_urls'] = {
            'image-1': 'blob:image-1',
            'image-2': 'blob:image-2',
            'image-3': 'blob:image-3',
        };
        // The first load is still waiting on URLs; only the race is tested
        spectator.component['clearTimeout']('wait-for-url');
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        let decodes = 0;
        Object.defineProperty(
            spectator.component['_image_element'](1).nativeElement,
            'decode',
            {
                configurable: true,
                // The first image decodes at once, the next never does
                value: () =>
                    ++decodes === 1
                        ? Promise.resolve()
                        : new Promise<void>(() => undefined),
            },
        );
        const flush = async () => {
            for (let i = 0; i < 5; i++) await Promise.resolve();
        };

        spectator.component.setPlaylistItem(1);
        await flush();
        // The first transition starts its animation and end timer
        vi.advanceTimersToNextFrame();
        spectator.component.setPlaylistItem(2);
        await flush();
        vi.advanceTimersByTime(1000);

        expect(spectator.component.active_output()).toBe(0);
        expect(spectator.component.state()).toBe('PAUSED');
    });

    it('should keep a dropped video on screen until it is swapped out', () => {
        const video_item = create_item('video-1', { type: 'video' });
        const image_item = create_item('image-1');
        load_playlist([video_item, image_item]);
        spectator.component.active_output.set(0);
        spectator.component['_output_items'] = [video_item, image_item];
        const video = spectator.component['_video_element'](0).nativeElement;
        video.setAttribute('src', 'blob:video-1');

        spectator.component['_dropItemState'](new Set(['image-1']));

        expect(video.hasAttribute('src')).toBe(true);

        spectator.component.active_output.set(1);
        spectator.component['_cleanupInactiveOutputs']();

        expect(video.hasAttribute('src')).toBe(false);
    });

    it('should emit playlist metrics when advancing from the last valid playlist item', async () => {
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        const items = [
            create_item('media-1', { playlist: 'playlist-1' }),
            create_item('media-2', { playlist: 'playlist-2' }),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.progress.set(75);

        spectator.component.nextItem();

        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_count',
            ref_id: 'playlist-1',
        });
        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_through',
            ref_id: 'playlist-1',
        });
    });

    it('should emit playlist metrics when a single looping playlist wraps to its start', async () => {
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        const items = [
            create_item('media-1', { playlist: 'playlist-1' }),
            create_item('media-2', { playlist: 'playlist-1' }),
        ];
        load_playlist(items);
        spectator.component.index.set(1);
        spectator.component.progress.set(75);

        spectator.component.nextItem();

        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_count',
            ref_id: 'playlist-1',
        });
        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_through',
            ref_id: 'playlist-1',
        });
    });

    it('should emit playlist metrics for a single-item playlist on every loop', async () => {
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        load_playlist([create_item('media-1', { playlist: 'playlist-1' })]);
        spectator.component.index.set(0);
        spectator.component.progress.set(75);

        spectator.component.nextItem();

        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_count',
            ref_id: 'playlist-1',
        });
        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_through',
            ref_id: 'playlist-1',
        });
    });

    it('should not credit an item that was left by half way through', () => {
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        load_playlist([
            create_item('media-1', { playlist: 'playlist-1' }),
            create_item('media-2', { playlist: 'playlist-1' }),
        ]);
        spectator.component.index.set(1);
        spectator.component.progress.set(50);

        spectator.component.nextItem();

        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_count',
            ref_id: 'playlist-1',
        });
        const types = event_spy.mock.calls.map(([event]) => event.type);
        expect(types).not.toContain('media_count');
        expect(types).not.toContain('playlist_through');
    });

    it('should report a pass of a playlist with nothing left that can play', () => {
        // A takeover whose media has all expired must still end
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        const expired = Math.floor(Date.now() / 1000) - 60;

        load_playlist([
            create_item('media-1', { valid_until: expired }),
            create_item('media-2', { valid_until: expired }),
        ]);

        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_through',
            ref_id: 'playlist-1',
        });
    });

    it('should stay paused while a takeover plays over it, and resume after', () => {
        vi.useFakeTimers();
        load_playlist([create_item('media-1')]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');

        spectator.setInput('override', true);
        expect(spectator.component.state()).toBe('PAUSED');

        // Something else resumes it while the takeover is still up
        spectator.component.togglePause();
        vi.advanceTimersByTime(1000);
        expect(spectator.component.state()).toBe('PAUSED');

        spectator.setInput('override', false);
        vi.advanceTimersByTime(1000);
        expect(spectator.component.state()).toBe('PLAYING');
    });

    it('should wait before trying again once every item has failed to load', () => {
        setMockTime(10_000);
        load_playlist([create_item('bad-1'), create_item('bad-2')]);
        let retry: () => void = () => undefined;
        const timeout_spy = vi
            .spyOn(spectator.component as any, 'timeout')
            .mockImplementation((name: string, fn: () => void) => {
                if (name === 'retry-failed-media') retry = fn;
            });
        const retry_calls = () =>
            timeout_spy.mock.calls.filter(
                ([name]) => name === 'retry-failed-media',
            );
        spectator.component['_item_urls'] = {
            'bad-1': 'blob:bad-1',
            'bad-2': 'blob:bad-2',
        };

        spectator.component.setPlaylistItem(0);
        // Failed after its first second, so it is skipped at once
        spectator.component['_item_start'] = 9_000;
        spectator.component.onMediaLoadError('image');
        expect(spectator.component.index()).toBe(1);
        expect(retry_calls()).toHaveLength(0);

        spectator.component['_item_start'] = 9_000;
        spectator.component.onMediaLoadError('image');

        // Both failed: stop cycling and try again after thirty seconds
        expect(spectator.component.index()).toBe(1);
        expect(retry_calls()).toEqual([
            ['retry-failed-media', expect.any(Function), 30_000],
        ]);
        const set_item_spy = vi.spyOn(spectator.component, 'setPlaylistItem');
        retry();
        expect(set_item_spy).toHaveBeenCalledWith(1);
    });

    it('should emit media and playlist metrics when a NONE loop reaches the end', () => {
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        const items = [
            create_item('media-1', { playlist: 'playlist-1' }),
            create_item('media-2', { playlist: 'playlist-1' }),
        ];
        load_playlist(items);
        spectator.component.index.set(1);
        spectator.component.loop.set('NONE');
        spectator.component.state.set('PLAYING');
        spectator.component.progress.set(75);

        spectator.component.nextItem();

        expect(spectator.component.index()).toBe(-1);
        expect(spectator.component.state()).toBe('PAUSED');
        expect(event_spy).toHaveBeenCalledWith({
            type: 'media_count',
            ref_id: 'media-2',
        });
        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_count',
            ref_id: 'playlist-1',
        });
        expect(event_spy).toHaveBeenCalledWith({
            type: 'playlist_through',
            ref_id: 'playlist-1',
        });
    });

    it('should skip invalid playlist items when selected', async () => {
        load_playlist([
            create_item('valid-media'),
            create_item('invalid-media', {
                valid_from: Math.floor(Date.now() / 1000) + 3600,
            }),
        ]);
        spectator.component.index.set(0);

        await spectator.component.setPlaylistItem(1);

        expect(spectator.component.index()).toBe(0);
    });

    it('should not transition when only one valid item is active in the playlist', () => {
        load_playlist([
            create_item('valid-media'),
            create_item('invalid-media', {
                valid_from: Math.floor(Date.now() / 1000) + 3600,
            }),
        ]);
        spectator.component.index.set(0);
        const transition_spy = vi.spyOn(
            spectator.component as any,
            '_transition',
        );

        spectator.component.nextItem();

        expect(transition_spy).not.toHaveBeenCalled();
        expect(spectator.component.index()).toBe(0);
    });

    it('should hold a single webpage without advancing or reloading it', async () => {
        const item = create_item('webpage-1', {
            type: 'webpage',
            duration: 10_000,
        });
        load_playlist([item]);
        spectator.component.index.set(0);
        const set_item_spy = vi.spyOn(spectator.component, 'setPlaylistItem');
        const transition_spy = vi.spyOn(
            spectator.component as any,
            '_transition',
        );

        spectator.component.nextItem();

        expect(set_item_spy).not.toHaveBeenCalled();
        expect(transition_spy).not.toHaveBeenCalled();
        expect(spectator.component.index()).toBe(0);
    });

    it('should hold a single plugin without advancing or reloading it', () => {
        const item = create_item('plugin-1', {
            type: 'plugin',
            duration: 10_000,
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                uri: 'https://plugins.example/weather',
            } as any,
        });
        load_playlist([item]);
        spectator.component.index.set(0);
        const set_item_spy = vi.spyOn(spectator.component, 'setPlaylistItem');
        const transition_spy = vi.spyOn(
            spectator.component as any,
            '_transition',
        );

        spectator.component.nextItem();

        expect(set_item_spy).not.toHaveBeenCalled();
        expect(transition_spy).not.toHaveBeenCalled();
        expect(spectator.component.index()).toBe(0);
    });

    it('should keep a single plugin active after its scheduled duration', () => {
        const item = create_item('plugin-1', {
            type: 'plugin',
            duration: 10_000,
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                uri: 'https://plugins.example/weather',
            } as any,
        });
        load_playlist([item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        start_plugin();
        spectator.component['_item_start'] = Date.now() - 10_001;
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');

        spectator.component['_updateItem']();

        expect(next_item_spy).not.toHaveBeenCalled();
        expect(spectator.component.index()).toBe(0);
        expect(spectator.component.progress()).toBe(100);
        expect(spectator.component.duration()).toBe(10);
    });

    describe('held items whose validity ends', () => {
        const now = new Date('2026-01-05T09:00:00').getTime();
        const seconds = (value: number) => Math.floor(value / 1000);
        const webpage = (
            id: string,
            overrides: Partial<MediaPlayerItem> = {},
        ) =>
            create_item(id, {
                type: 'webpage',
                duration: 10_000,
                ...overrides,
            });
        /** Show the item at `index` as loaded and playing since `started` */
        const show = (index: number, started = time()) => {
            spectator.component.setPlaylistItem(index);
            spectator.component.state.set('PLAYING');
            spectator.component['_web_waiting_item_id'] = '';
            spectator.component['_clearDeferredReveal']();
            spectator.component['_item_start'] = started;
        };

        beforeEach(() => {
            vi.useFakeTimers();
            vi.setSystemTime(now);
        });

        it('should take a held lone webpage off screen once it expires', () => {
            load_playlist([
                webpage('webpage-1', { valid_until: seconds(now + 60_000) }),
            ]);
            show(0, now - 10_001);
            spectator.component['_updateItem']();
            expect(spectator.component.active_item?.id).toBe('webpage-1');

            vi.setSystemTime(now + 61_000);
            spectator.component['_updateItem']();

            expect(spectator.component.index()).toBe(-1);
            expect(spectator.component.active_item).toBeUndefined();
        });

        it('should take a held lone plugin off screen once it expires', () => {
            load_playlist([
                create_item('plugin-1', {
                    type: 'plugin',
                    duration: 10_000,
                    valid_until: seconds(now + 60_000),
                    plugin: {
                        id: 'plugin-1',
                        name: 'Weather',
                        uri: 'https://plugins.example/weather',
                    } as any,
                }),
            ]);
            show(0, now - 10_001);
            start_plugin();
            spectator.component['_item_start'] = now - 10_001;
            spectator.component['_updateItem']();
            expect(spectator.component.active_item?.id).toBe('plugin-1');

            vi.setSystemTime(now + 61_000);
            spectator.component['_updateItem']();

            expect(spectator.component.index()).toBe(-1);
            expect(spectator.component.active_item).toBeUndefined();
        });

        it('should move on from an expired webpage to the only valid item', () => {
            load_playlist([
                webpage('webpage-1', {
                    duration: 120_000,
                    valid_until: seconds(now + 60_000),
                }),
                create_item('image-1'),
            ]);
            show(0, now);

            vi.setSystemTime(now + 121_000);
            spectator.component['_updateItem']();

            expect(spectator.component.active_item?.id).toBe('image-1');
        });

        it('should not hold an expired webpage when asked for the next item', () => {
            load_playlist([
                webpage('webpage-1', { valid_until: seconds(now + 60_000) }),
                create_item('image-1', { valid_from: seconds(now + 120_000) }),
            ]);
            show(0, now);

            vi.setSystemTime(now + 61_000);
            spectator.component.nextItem();

            expect(spectator.component.active_item).toBeUndefined();
        });

        it('should show a later item once it becomes valid', () => {
            load_playlist([
                webpage('webpage-1', { valid_until: seconds(now + 60_000) }),
                webpage('webpage-2', { valid_from: seconds(now + 120_000) }),
            ]);
            show(0, now - 10_001);
            spectator.component['_updateItem']();
            expect(spectator.component.active_item?.id).toBe('webpage-1');

            vi.setSystemTime(now + 61_000);
            spectator.component['_updateItem']();
            expect(spectator.component.active_item).toBeUndefined();

            // Retried every five seconds while nothing is valid
            vi.advanceTimersByTime(65_000);

            expect(spectator.component.active_item?.id).toBe('webpage-2');
        });
    });

    it('should wait for webpages to load and then delay hold timing by three seconds', () => {
        const items = [
            create_item('webpage-1', {
                type: 'webpage',
                duration: 10_000,
            }),
            create_item('media-2'),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['_web_waiting_item_id'] = 'webpage-1';
        spectator.component['_item_start'] = Date.now() - 20_000;
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');
        let hold_delay_callback: () => void = () => undefined;
        const timeout_spy = vi
            .spyOn(spectator.component as any, 'timeout')
            .mockImplementation(
                (name: string, fn: () => void, delay: number) => {
                    if (name === 'webpage-hold-delay') {
                        hold_delay_callback = fn;
                        expect(delay).toBe(3000);
                    }
                },
            );

        spectator.component['_updateItem']();
        expect(next_item_spy).not.toHaveBeenCalled();
        expect(spectator.component.progress()).toBe(0);

        spectator.component.onWebpageLoad();
        expect(timeout_spy).toHaveBeenCalledWith(
            'webpage-hold-delay',
            expect.any(Function),
            3000,
        );
        expect(spectator.component['_web_waiting_item_id']).toBe('webpage-1');

        hold_delay_callback();
        expect(spectator.component['_web_waiting_item_id']).toBe('');
        spectator.component.state.set('PLAYING');

        spectator.component['_item_start'] = Date.now() - 9_999;
        spectator.component['_updateItem']();
        expect(next_item_spy).not.toHaveBeenCalled();

        spectator.component['_item_start'] = Date.now() - 10_001;
        spectator.component['_updateItem']();
        expect(next_item_spy).toHaveBeenCalled();
    });

    it('should keep the previous item visible while a webpage loads', () => {
        vi.useFakeTimers();
        const items = [
            create_item('media-1'),
            create_item('webpage-1', {
                type: 'webpage',
                duration: 10_000,
            }),
        ];
        load_playlist(items);
        spectator.component['_item_urls'] = {
            'media-1': 'blob:media-1',
            'webpage-1': 'blob:webpage-1',
        };
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['clearTimeout']('wait-for-url');
        const transition_spy = vi.spyOn(
            spectator.component as any,
            '_transition',
        );

        spectator.component.setPlaylistItem(1);

        expect(spectator.component.defer_reveal()).toBe(true);
        expect(spectator.component.waiting_for_item()).toBe(true);
        expect(transition_spy).not.toHaveBeenCalled();

        spectator.component.onWebpageLoad();
        vi.advanceTimersByTime(2999);
        expect(spectator.component.defer_reveal()).toBe(true);
        expect(spectator.component.waiting_for_item()).toBe(true);
        expect(transition_spy).not.toHaveBeenCalled();

        vi.advanceTimersByTime(1);
        expect(spectator.component.defer_reveal()).toBe(false);
        expect(spectator.component.waiting_for_item()).toBe(false);
        expect(transition_spy).toHaveBeenCalled();
    });

    it('should not preload the next webpage before the final ten seconds', () => {
        const items = [
            create_item('webpage-1', {
                type: 'webpage',
                duration: 15_000,
            }),
            create_item('webpage-2', {
                type: 'webpage',
            }),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        spectator.component.pending_output.set(0);
        // The current item is on screen, not waiting to be revealed
        spectator.component['_clearDeferredReveal']();
        spectator.component['_output_items'] = [items[0], null];
        spectator.component['_item_start'] = Date.now() - 4_000;
        spectator.component['_item_real_start'] = Date.now() - 4_000;
        spectator.component['_item_urls'] = {
            'webpage-1': 'blob:webpage-1',
            'webpage-2': 'blob:webpage-2',
        };

        spectator.component['_processURLs']();

        expect(spectator.component['_output_items'][1]).toBeNull();
        expect(spectator.component['_web_element'](1).nativeElement.src).toBe(
            '',
        );
    });

    it('should not preload upcoming interactive media early when debug time is fast', () => {
        vi.useFakeTimers();
        vi.setSystemTime(1_000);
        setMockTime(10_000, 16);
        const items = [
            create_item('webpage-1', {
                type: 'webpage',
                duration: 15_000,
            }),
            create_item('webpage-2', {
                type: 'webpage',
            }),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        spectator.component.pending_output.set(0);
        // The current item is on screen, not waiting to be revealed
        spectator.component['_clearDeferredReveal']();
        spectator.component['_output_items'] = [items[0], null];
        spectator.component['_item_start'] = -2_000;
        spectator.component['_item_real_start'] = 250;
        spectator.component['_item_urls'] = {
            'webpage-1': 'blob:webpage-1',
            'webpage-2': 'blob:webpage-2',
        };

        spectator.component['_processURLs']();

        expect(spectator.component['_output_items'][1]).toBeNull();
        expect(spectator.component['_web_element'](1).nativeElement.src).toBe(
            '',
        );
    });

    it('should preload the next webpage in the final ten seconds', () => {
        const items = [
            create_item('webpage-1', {
                type: 'webpage',
                duration: 15_000,
            }),
            create_item('webpage-2', {
                type: 'webpage',
            }),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        spectator.component.pending_output.set(0);
        // The current item is on screen, not waiting to be revealed
        spectator.component['_clearDeferredReveal']();
        spectator.component['_output_items'] = [items[0], null];
        spectator.component['_item_start'] = Date.now() - 6_000;
        spectator.component['_item_real_start'] = Date.now() - 6_000;
        spectator.component['_item_urls'] = {
            'webpage-1': 'blob:webpage-1',
            'webpage-2': 'blob:webpage-2',
        };

        spectator.component['_processURLs']();

        expect(spectator.component['_output_items'][1].id).toBe('webpage-2');
        expect(spectator.component['_web_element'](1).nativeElement.src).toBe(
            'blob:webpage-2',
        );
        expect(spectator.component.output_plugins()[1]).toBeNull();
    });

    it('should not preload over an item that is still waiting to be revealed', () => {
        const items = [
            create_item('media-1'),
            create_item('webpage-1', { type: 'webpage', duration: 15_000 }),
            create_item('webpage-2', { type: 'webpage' }),
        ];
        load_playlist(items);
        spectator.component['_item_urls'] = {
            'media-1': 'blob:media-1',
            'webpage-1': 'blob:webpage-1',
            'webpage-2': 'blob:webpage-2',
        };
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['clearTimeout']('wait-for-url');

        // The webpage loads into the inactive output while the image stays up
        spectator.component.setPlaylistItem(1);
        const pending = spectator.component.pending_output();
        expect(pending).not.toBe(spectator.component.active_output());
        expect(spectator.component.defer_reveal()).toBe(true);

        // Its load is slow enough to reach the preload window for the next item
        spectator.component['_item_real_start'] = Date.now() - 6_000;
        spectator.component['_processURLs']();

        expect(spectator.component['_output_items'][pending].id).toBe(
            'webpage-1',
        );
        expect(
            spectator.component['_web_element'](pending).nativeElement.src,
        ).toBe('blob:webpage-1');
    });

    it('should keep the preloaded webpage output invisible until it is active', () => {
        const items = [
            create_item('webpage-1', {
                type: 'webpage',
                duration: 15_000,
            }),
            create_item('webpage-2', {
                type: 'webpage',
            }),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        spectator.component.pending_output.set(0);
        // The current item is on screen, not waiting to be revealed
        spectator.component['_clearDeferredReveal']();
        spectator.component['_output_items'] = [items[0], null];
        spectator.component['_item_start'] = Date.now() - 6_000;
        spectator.component['_item_real_start'] = Date.now() - 6_000;
        spectator.component['_item_urls'] = {
            'webpage-1': 'blob:webpage-1',
            'webpage-2': 'blob:webpage-2',
        };

        spectator.component['_processURLs']();
        spectator.detectChanges();

        expect(
            spectator.component['_container'](1).nativeElement.classList,
        ).toContain('invisible');
        expect(
            spectator.component['_container'](1).nativeElement.classList,
        ).toContain('z-0');
    });

    it('should preload the next plugin in the final ten seconds', () => {
        const plugin_1 = {
            id: 'plugin-1',
            name: 'Weather',
            uri: 'https://plugins.example/weather',
        } as any;
        const plugin_2 = {
            id: 'plugin-2',
            name: 'News',
            uri: 'https://plugins.example/news',
        } as any;
        const items = [
            create_item('plugin-item-1', {
                type: 'plugin',
                plugin: plugin_1,
            }),
            create_item('plugin-item-2', {
                type: 'plugin',
                plugin: plugin_2,
                plugin_params: { topic: 'site-updates' },
                duration: 20_000,
            }),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        spectator.component.pending_output.set(0);
        // The current item is on screen, not waiting to be revealed
        spectator.component['_clearDeferredReveal']();
        spectator.component['_output_items'] = [items[0], null];
        spectator.component['_item_start'] = Date.now() - 6_000;
        spectator.component['_item_real_start'] = Date.now() - 6_000;

        spectator.component['_processURLs']();

        expect(spectator.component['_output_items'][1].id).toBe(
            'plugin-item-2',
        );
        expect(spectator.component.output_plugins()[1]).toBe(plugin_2);

        spectator.component.onPluginStatus('ready', 1);

        expect(spectator.component.output_plugin_configs()[1]).toEqual({
            instance_id: 'plugin-item-2',
            config: { topic: 'site-updates' },
            timing: { scheduled_duration_ms: 20_000 },
        });
    });

    it('should keep a ready plugin hidden until it confirms playing for a cut transition', () => {
        vi.useFakeTimers();
        const plugin_1 = {
            id: 'plugin-1',
            name: 'Weather',
            uri: 'https://plugins.example/weather',
        } as any;
        const plugin_2 = {
            id: 'plugin-2',
            name: 'News',
            uri: 'https://plugins.example/news',
        } as any;
        const items = [
            create_item('plugin-item-1', {
                type: 'plugin',
                plugin: plugin_1,
            }),
            create_item('plugin-item-2', {
                type: 'plugin',
                plugin: plugin_2,
            }),
        ];
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        spectator.component.pending_output.set(0);
        spectator.component['_output_items'] = [items[0], items[1]];
        spectator.component['_item_output'].set(items[0].id, 0);
        spectator.component['_item_output'].set(items[1].id, 1);
        spectator.component['_ready_output_items'].add(
            spectator.component['_outputKey'](1, items[1]),
        );
        spectator.component.output_plugins.set([plugin_1, plugin_2]);

        spectator.component.setPlaylistItem(1);
        vi.advanceTimersToNextFrame();
        const play = spectator.component.output_plugin_plays()[1];
        expect(play).toBeGreaterThan(0);
        expect(spectator.component.active_output()).toBe(0);
        spectator.component.onPluginPlaying(play, 0);
        spectator.component.onPluginPlaying(play - 1, 1);
        expect(spectator.component.active_output()).toBe(0);
        spectator.component.onPluginPlaying(play, 1);
        expect(spectator.component.active_output()).toBe(1);
    });

    it('should keep the current plugin visible until the next config starts playing', () => {
        vi.useFakeTimers();
        const plugin = mockData(SignagePlugin, {
            id: 'plugin-1',
            name: 'Weather',
            uri: 'https://plugins.example/weather',
        });
        const items = [
            create_item('plugin-item-1', {
                type: 'plugin',
                plugin,
                plugin_params: { location: 'Sydney' },
            }),
            create_item('plugin-item-2', {
                type: 'plugin',
                plugin,
                plugin_params: { location: 'Melbourne' },
            }),
        ];
        const next_config = {
            instance_id: 'plugin-item-2',
            config: { location: 'Melbourne' },
            timing: { scheduled_duration_ms: 15_000 },
        };
        load_playlist(items);
        spectator.component.index.set(0);
        spectator.component.active_output.set(0);
        spectator.component.pending_output.set(0);
        spectator.component['_output_items'] = [items[0], items[1]];
        spectator.component['_item_output'].set(items[0].id, 0);
        spectator.component['_item_output'].set(items[1].id, 1);
        spectator.component['_ready_output_items'].add(
            spectator.component['_outputKey'](1, items[1]),
        );
        spectator.component.output_plugins.set([plugin, plugin]);
        spectator.component.output_plugin_configs.set([
            {
                instance_id: 'plugin-item-1',
                config: { location: 'Sydney' },
                timing: { scheduled_duration_ms: 15_000 },
            },
            next_config,
        ]);

        spectator.component.setPlaylistItem(1);
        vi.advanceTimersToNextFrame();

        expect(spectator.component.output_plugin_configs()[1]).toEqual(
            next_config,
        );
        expect(spectator.component.output_plugin_plays()[1]).toBeGreaterThan(0);
        expect(spectator.component.active_output()).toBe(0);
        expect(spectator.component.output_plugins()[0]).toBe(plugin);

        vi.advanceTimersByTime(250);

        expect(spectator.component.output_plugin_plays()[1]).toBeGreaterThan(0);
        expect(spectator.component.active_output()).toBe(0);
        expect(spectator.component.output_plugins()[0]).toBe(plugin);

        spectator.component.onPluginPlaying(
            spectator.component.output_plugin_plays()[1],
            1,
        );

        expect(spectator.component.active_output()).toBe(1);
    });

    it('should pause cleanly if replaying a looping video is blocked', async () => {
        load_playlist([create_item('video-1', { type: 'video' })]);
        spectator.component['_item_urls'] = { 'video-1': 'blob:video-1' };
        spectator.component.loop.set('ONE');
        spectator.component.state.set('PLAYING');
        const play = vi.fn().mockResolvedValue(undefined);
        Object.defineProperty(HTMLMediaElement.prototype, 'play', {
            configurable: true,
            value: play,
        });
        // The first pass plays
        spectator.component.setPlaylistItem(0);
        await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(1));
        expect(spectator.component.state()).toBe('PLAYING');
        play.mockRejectedValue(new Error('Playback blocked by browser'));
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');

        // The replay at the same speed is blocked
        spectator.component.nextItem();
        await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(2));
        await Promise.resolve();

        // Paused on the item rather than skipping round and round
        expect(spectator.component.state()).toBe('PAUSED');
        expect(spectator.component.progress_start()).toBe(0);
        expect(next_item_spy).toHaveBeenCalledTimes(1);
    });

    it('starts the item clock on paint confirmation and does not skip a short plugin while waiting', () => {
        vi.useFakeTimers();
        const plugin = mockData(SignagePlugin, {
            id: 'slow',
            uri: 'https://plugins.example/slow',
        });
        load_playlist([
            create_item('slow', { type: 'plugin', plugin, duration: 500 }),
            create_item('next'),
        ]);
        const next_item = vi
            .spyOn(spectator.component, 'nextItem')
            .mockImplementation(() => undefined);
        const output = spectator.component.pending_output();
        spectator.component.onPluginStatus('ready', output);
        vi.advanceTimersToNextFrame();
        spectator.component.state.set('PLAYING');
        vi.advanceTimersByTime(3_000);
        expect(next_item).not.toHaveBeenCalled();
        expect(spectator.component.progress()).toBe(0);
        spectator.component.onPluginPlaying(
            spectator.component.output_plugin_plays()[output],
            output,
        );
        vi.advanceTimersByTime(499);
        spectator.component['_updateItem']();
        expect(next_item).not.toHaveBeenCalled();
        vi.advanceTimersByTime(2);
        spectator.component['_updateItem']();
        expect(next_item).toHaveBeenCalled();
    });

    it('ignores a scheduled plugin start from an older display attempt', () => {
        vi.useFakeTimers();
        const plugin = mockData(SignagePlugin, {
            id: 'test',
            uri: 'https://plugins.example/test',
        });
        load_playlist([
            create_item('first', { type: 'plugin', plugin }),
            create_item('next'),
        ]);
        const callbacks: FrameRequestCallback[] = [];
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation(
            (callback) => {
                callbacks.push(callback);
                return callbacks.length;
            },
        );
        const output = spectator.component.pending_output();
        spectator.component.onPluginStatus('ready', output);
        spectator.component.setPlaylistItem(1);
        callbacks[0](0);
        expect(spectator.component.output_plugin_plays()[output]).toBe(0);
    });

    it('does not restart a pending plugin when iframe load and ready both arrive', () => {
        vi.useFakeTimers();
        const plugin = mockData(SignagePlugin, {
            id: 'test',
            uri: 'https://plugins.example/test',
        });
        load_playlist([create_item('test', { type: 'plugin', plugin })]);
        spectator.component.onPluginLoad(0);
        const config = spectator.component.output_plugin_configs()[0];
        vi.advanceTimersToNextFrame();
        const play = spectator.component.output_plugin_plays()[0];
        spectator.component.onPluginStatus('ready', 0);
        expect(spectator.component.output_plugin_configs()[0]).toBe(config);
        expect(spectator.component.output_plugin_plays()[0]).toBe(play);
        spectator.component.onPluginPlaying(play, 0);
        expect(spectator.component.defer_reveal()).toBe(false);
    });

    it('should configure plugins on ready and reveal them on playing', () => {
        vi.useFakeTimers();
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            duration: 20000,
            plugin: { id: 'plugin-1', name: 'Weather' } as any,
            plugin_params: { theme: 'dark' },
        });
        load_playlist([plugin_item]);
        spectator.component.index.set(0);

        spectator.component.onPluginStatus('ready');

        expect(spectator.component.output_plugin_configs()[0]).toEqual({
            instance_id: 'plugin-1',
            config: { theme: 'dark' },
            timing: { scheduled_duration_ms: 20000 },
        });
        expect(spectator.component.defer_reveal()).toBe(true);
        expect(spectator.component.output_plugin_plays()[0]).toBe(0);

        vi.advanceTimersToNextFrame();
        spectator.component.onPluginPlaying(
            spectator.component.output_plugin_plays()[0],
            0,
        );
        expect(spectator.component.defer_reveal()).toBe(false);
        expect(spectator.component.output_plugin_plays()[0]).toBeGreaterThan(0);
        vi.useRealTimers();
    });

    it('should configure and reveal plugins when the iframe loads without ready status', () => {
        vi.useFakeTimers();
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            duration: 20000,
            plugin: { id: 'plugin-1', name: 'Weather' } as any,
            plugin_params: { theme: 'dark' },
        });
        load_playlist([plugin_item]);

        spectator.component.setPlaylistItem(0);
        expect(spectator.component.defer_reveal()).toBe(true);

        spectator.component.onPluginLoad();

        expect(spectator.component.output_plugin_configs()[0]).toEqual({
            instance_id: 'plugin-1',
            config: { theme: 'dark' },
            timing: { scheduled_duration_ms: 20000 },
        });

        vi.advanceTimersToNextFrame();
        spectator.component.onPluginPlaying(
            spectator.component.output_plugin_plays()[0],
            0,
        );
        expect(spectator.component.defer_reveal()).toBe(false);
        expect(spectator.component.output_plugin_plays()[0]).toBeGreaterThan(0);
        vi.useRealTimers();
    });

    it('should continue plugin playback when the plugin never reports load or ready', () => {
        vi.useFakeTimers();
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            duration: 20000,
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                uri: 'https://plugins.example/weather',
            } as any,
            plugin_params: { theme: 'dark' },
        });
        load_playlist([plugin_item]);

        spectator.component.setPlaylistItem(0);
        expect(spectator.component.defer_reveal()).toBe(true);

        vi.advanceTimersByTime(15_000);

        expect(spectator.component.output_plugin_configs()[0]).toEqual({
            instance_id: 'plugin-1',
            config: { theme: 'dark' },
            timing: { scheduled_duration_ms: 20000 },
        });

        vi.advanceTimersToNextFrame();
        spectator.component.onPluginPlaying(
            spectator.component.output_plugin_plays()[0],
            0,
        );
        expect(spectator.component.defer_reveal()).toBe(false);
        expect(spectator.component.output_plugin_plays()[0]).toBeGreaterThan(0);
        vi.useRealTimers();
    });

    it('should reset plugin playback when requested by a plugin interaction', () => {
        vi.useFakeTimers();
        vi.setSystemTime(10_000);
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            duration: 20_000,
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                playback_type: 'interactive',
            } as any,
        });
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');

        load_playlist([plugin_item, create_item('media-1')]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        start_plugin();
        vi.setSystemTime(10_000);
        spectator.component['_item_start'] = 5_000;
        spectator.component['_playback_duration'] = 20_000;
        spectator.component.progress.set(25);
        spectator.component.duration.set(5);

        spectator.component.onPluginInteraction({
            new_duration: 30_000,
        });

        expect(spectator.component['_playback_duration']).toBe(30_000);
        expect(spectator.component['_item_start']).toBe(10_000);
        expect(spectator.component.progress()).toBe(0);
        expect(spectator.component.duration()).toBe(0);

        vi.setSystemTime(39_999);
        spectator.component['_updateItem']();
        expect(next_item_spy).not.toHaveBeenCalled();

        vi.setSystemTime(40_001);
        spectator.component['_updateItem']();
        expect(next_item_spy).toHaveBeenCalled();
    });

    it('should ignore reset interactions for static plugins', () => {
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            duration: 20_000,
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                playback_type: 'static',
            } as any,
        });

        load_playlist([plugin_item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['_item_start'] = 5_000;
        spectator.component['_playback_duration'] = 20_000;

        spectator.component.onPluginInteraction({
            new_duration: 30_000,
        });

        expect(spectator.component['_playback_duration']).toBe(20_000);
        expect(spectator.component['_item_start']).toBe(5_000);
    });

    it('should ignore reset interactions for playsthrough plugins', () => {
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            duration: 20_000,
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                playback_type: 'playsthrough',
            } as any,
        });

        load_playlist([plugin_item]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');
        spectator.component['_item_start'] = 5_000;
        spectator.component['_playback_duration'] = 20_000;

        spectator.component.onPluginInteraction({
            new_duration: 30_000,
        });

        expect(spectator.component['_playback_duration']).toBe(20_000);
        expect(spectator.component['_item_start']).toBe(5_000);
    });

    describe('play-through plugins', () => {
        const play_through = () =>
            create_item('plugin-1', {
                type: 'plugin',
                duration: 20_000,
                plugin: {
                    id: 'plugin-1',
                    name: 'Story',
                    uri: 'https://plugins.example/story',
                    playback_type: 'playsthrough',
                } as any,
            });

        /** Show the plugin, ahead of an image, as though playback started `ago` ms back */
        const show = (ago: number) => {
            load_playlist([play_through(), create_item('image-1')]);
            spectator.component.index.set(0);
            spectator.component.state.set('PLAYING');
            start_plugin();
            spectator.component['_item_start'] = Date.now() - ago;
            return spectator.component['_item_output'].get('plugin-1');
        };

        it('should advance when the plugin reports it finished', () => {
            const output = show(1_000);
            const next_item_spy = vi
                .spyOn(spectator.component, 'nextItem')
                .mockImplementation(() => undefined);
            spectator.component.onPluginStatus('ready', output);

            spectator.component['_updateItem']();
            expect(next_item_spy).not.toHaveBeenCalled();

            spectator.component.onPluginFinished(output);
            spectator.component['_updateItem']();
            expect(next_item_spy).toHaveBeenCalled();
        });

        it('should advance after a bound when a running plugin never finishes', () => {
            const output = show(1_000);
            const next_item_spy = vi
                .spyOn(spectator.component, 'nextItem')
                .mockImplementation(() => undefined);
            spectator.component.onPluginStatus('ready', output);

            // Well past its scheduled duration, but it may legitimately run long
            spectator.component['_item_start'] = Date.now() - 4 * 60_000;
            spectator.component['_updateItem']();
            expect(next_item_spy).not.toHaveBeenCalled();
            expect(spectator.component.isMidPlayThroughItem()).toBe(true);

            spectator.component['_item_start'] = Date.now() - 5 * 60_000 - 1;
            spectator.component['_updateItem']();
            expect(next_item_spy).toHaveBeenCalled();
            // Nor does it hold back an update any longer
            expect(spectator.component.isMidPlayThroughItem()).toBe(false);
        });

        it('should retry a lone plugin that never responds instead of holding it', () => {
            vi.useFakeTimers();
            const item = play_through();
            load_playlist([item]);
            spectator.component.state.set('PLAYING');
            start_plugin();
            const output = spectator.component['_item_output'].get('plugin-1');
            // The frame loads an error page that never speaks the protocol
            spectator.component.onPluginLoad(output);
            expect(spectator.component['_shown_item_id']).toBe('plugin-1');

            spectator.component['_item_start'] = Date.now() - 20_001;
            spectator.component['_updateItem']();

            // Taken off screen, so the player no longer reports it as shown
            expect(spectator.component.output_plugins()[output]).toBeNull();
            expect(spectator.component['_shown_item_id']).toBe('');

            vi.advanceTimersByTime(30_000);
            expect(spectator.component.output_plugins()[output]).toBe(
                item.plugin,
            );
        });

        it('should keep holding a lone plugin that is running but never finishes', () => {
            const item = play_through();
            load_playlist([item]);
            spectator.component.state.set('PLAYING');
            start_plugin();
            const output = spectator.component['_item_output'].get('plugin-1');
            spectator.component.onPluginStatus('ready', output);

            spectator.component['_item_start'] = Date.now() - 60 * 60_000;
            spectator.component['_updateItem']();

            expect(spectator.component.output_plugins()[output]).toBe(
                item.plugin,
            );
        });

        it('should advance after its duration when the plugin never responds', () => {
            show(1_000);
            const next_item_spy = vi
                .spyOn(spectator.component, 'nextItem')
                .mockImplementation(() => undefined);

            spectator.component['_item_start'] = Date.now() - 19_000;
            spectator.component['_updateItem']();
            expect(next_item_spy).not.toHaveBeenCalled();

            spectator.component['_item_start'] = Date.now() - 20_001;
            spectator.component['_updateItem']();
            expect(next_item_spy).toHaveBeenCalled();
        });
    });

    it('should clear the plugin output and skip on a fatal plugin error', () => {
        vi.useFakeTimers();
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                uri: 'https://plugins.example/weather',
            } as any,
        });
        load_playlist([plugin_item, create_item('image-1')]);
        spectator.component.setPlaylistItem(0);

        expect(spectator.component.output_plugins()[0]).toBe(
            plugin_item.plugin,
        );

        spectator.component.onPluginError({
            fatal: true,
            message: 'Boom',
        } as any);

        expect(spectator.component.output_plugins()[0]).toBeNull();
        expect(spectator.component.defer_reveal()).toBe(false);

        vi.advanceTimersByTime(1000);
        expect(spectator.component.index()).toBe(1);
        vi.useRealTimers();
    });

    it('should clear inactive webpage content after moving to another item', () => {
        vi.useFakeTimers();
        const web_item = create_item('webpage-1', {
            type: 'webpage',
        });
        const image_item = create_item('image-1');
        load_playlist([web_item, image_item]);
        spectator.component['_item_urls'] = {
            'webpage-1': 'https://example.com/page',
            'image-1': 'blob:image-1',
        };

        spectator.component.setPlaylistItem(0);
        spectator.component.onWebpageLoad(0);
        vi.advanceTimersByTime(3000);
        expect(
            spectator.component['_web_element'](0).nativeElement.getAttribute(
                'src',
            ),
        ).toBe('https://example.com/page');

        spectator.component.setPlaylistItem(1);
        vi.advanceTimersByTime(500);

        expect(
            spectator.component['_web_element'](0).nativeElement.getAttribute(
                'src',
            ),
        ).toBeNull();
        vi.useRealTimers();
    });

    it('should clear inactive plugin content after moving to another item', () => {
        vi.useFakeTimers();
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                uri: 'https://plugins.example/weather',
            } as any,
        });
        load_playlist([plugin_item, create_item('image-1')]);

        spectator.component.setPlaylistItem(0);
        spectator.component.onPluginLoad(0);
        vi.advanceTimersByTime(2000);
        vi.advanceTimersToNextFrame();
        expect(spectator.component.output_plugins()[0]).toBe(
            plugin_item.plugin,
        );

        spectator.component.setPlaylistItem(1);
        vi.advanceTimersByTime(500);

        expect(spectator.component.output_plugins()[0]).toBeNull();
        vi.useRealTimers();
    });

    it('should keep skipping a broken item each time the playlist loops back to it', () => {
        setMockTime(10_000);
        load_playlist([
            create_item('good-1'),
            create_item('bad-1'),
            create_item('good-2'),
        ]);
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');
        let skip_callback: () => void = () => undefined;
        const timeout_spy = vi
            .spyOn(spectator.component as any, 'timeout')
            .mockImplementation(
                (name: string, fn: () => void, delay: number) => {
                    if (name === 'skip-failed-media') {
                        skip_callback = fn;
                        expect(delay).toBe(1000);
                    }
                },
            );
        spectator.component['_item_urls'] = {
            'bad-1': 'blob:bad-1',
        };

        // Land on the broken item and fail during its first second.
        spectator.component.setPlaylistItem(1);
        spectator.component['_item_start'] = 10_000;
        spectator.component.onMediaLoadError('image');
        expect(next_item_spy).not.toHaveBeenCalled();
        expect(timeout_spy).toHaveBeenCalledWith(
            'skip-failed-media',
            expect.any(Function),
            1000,
        );
        skip_callback();
        expect(next_item_spy).toHaveBeenCalled();

        // Loop back around to the same broken item - it must skip again rather
        // than freeze on it (the load error must not be deduped across loops).
        next_item_spy.mockClear();
        skip_callback = () => undefined;
        spectator.component['_item_urls'] = {
            'bad-1': 'blob:bad-1',
        };
        spectator.component.setPlaylistItem(1);
        spectator.component['_item_start'] = 10_000;
        spectator.component.onMediaLoadError('image');
        expect(next_item_spy).not.toHaveBeenCalled();
        skip_callback();
        expect(next_item_spy).toHaveBeenCalled();
    });

    it('should skip a failed media item immediately after waiting one second', () => {
        setMockTime(10_000);
        load_playlist([
            create_item('good-1'),
            create_item('bad-1'),
            create_item('good-2'),
        ]);
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');
        const timeout_spy = vi
            .spyOn(spectator.component as any, 'timeout')
            .mockImplementation(() => undefined);
        spectator.component['_item_urls'] = {
            'bad-1': 'blob:bad-1',
        };

        spectator.component.setPlaylistItem(1);
        spectator.component['_item_start'] = 9_000;
        spectator.component.onMediaLoadError('image');

        expect(next_item_spy).toHaveBeenCalled();
        expect(timeout_spy).not.toHaveBeenCalledWith(
            'skip-failed-media',
            expect.any(Function),
            expect.any(Number),
        );
    });

    it('should skip an item instead of hanging when its URL never resolves', () => {
        setMockTime(1_000_000);
        load_playlist([
            create_item('a', {
                getURL: () => new Promise<string>((resolve) => void resolve),
            }),
            create_item('b'),
            create_item('c'),
        ]);
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');
        const timeout_spy = vi
            .spyOn(spectator.component as any, 'timeout')
            .mockImplementation(() => undefined);

        // The fetch for "a" has been in-flight far longer than the wait cap.
        spectator.component['_url_requests'].set('a', Symbol('a'));
        spectator.component['_url_wait_item_id'] = 'a';
        spectator.component['_url_wait_started'] = 0;
        next_item_spy.mockClear();

        spectator.component.setPlaylistItem(0);

        expect(next_item_spy).toHaveBeenCalled();
        expect(timeout_spy).not.toHaveBeenCalledWith(
            'skip-failed-media',
            expect.any(Function),
            expect.any(Number),
        );
    });

    it('should resolve a URL once media missing from the cache arrives', async () => {
        vi.useFakeTimers();
        let cached = false;
        load_playlist([
            create_item('morning-media', {
                getURL: async () => (cached ? 'blob:morning-media' : ''),
                isLoading: () => !cached,
                isCached: () => cached,
            }),
        ]);

        await vi.advanceTimersByTimeAsync(60 * 1000);
        cached = true;
        await vi.advanceTimersByTimeAsync(60 * 1000);
        spectator.detectChanges();

        expect(spectator.component.url('morning-media')?.toString()).toBe(
            'blob:morning-media',
        );
    });

    it('should start playing a single item that follows an empty playlist', async () => {
        vi.useFakeTimers();
        load_playlist([]);
        await vi.advanceTimersByTimeAsync(1000);

        load_playlist([create_item('morning-media')]);
        await vi.advanceTimersByTimeAsync(1000);

        expect(spectator.component.index()).toBe(0);
        expect(spectator.component.state()).toBe('PLAYING');
    });

    it('should start playing an item once it becomes valid', async () => {
        vi.useFakeTimers();
        const now = new Date('2026-01-02T05:00:00').getTime();
        vi.setSystemTime(now);
        load_playlist([
            create_item('morning-media', {
                valid_from: Math.floor((now + 60 * 60 * 1000) / 1000),
            }),
        ]);
        expect(spectator.component.index()).toBe(-1);

        vi.setSystemTime(new Date('2026-01-02T06:00:02'));
        await vi.advanceTimersByTimeAsync(10_000);
        spectator.detectChanges();

        expect(spectator.component.index()).toBe(0);
        expect(spectator.component.state()).toBe('PLAYING');
    });

    it('should report a playing video as mid play-through', () => {
        load_playlist([create_item('a', { type: 'video' })]);
        spectator.component.index.set(0);
        spectator.component.state.set('PLAYING');

        expect(spectator.component.isMidPlayThroughItem()).toBe(true);
    });

    it('should not report images or webpages as mid play-through', () => {
        load_playlist([
            create_item('a', { type: 'image' }),
            create_item('b', { type: 'webpage' }),
        ]);
        spectator.component.state.set('PLAYING');

        spectator.component.index.set(0);
        expect(spectator.component.isMidPlayThroughItem()).toBe(false);
        spectator.component.index.set(1);
        expect(spectator.component.isMidPlayThroughItem()).toBe(false);
    });

    it('should report plugins that signal completion as mid play-through', () => {
        load_playlist([
            create_item('a', {
                type: 'plugin',
                plugin: { playback_type: 'playsthrough' } as any,
            }),
            create_item('b', {
                type: 'plugin',
                plugin: { playback_type: 'static' } as any,
            }),
        ]);
        spectator.component.state.set('PLAYING');

        spectator.component.index.set(0);
        expect(spectator.component.isMidPlayThroughItem()).toBe(true);
        spectator.component.index.set(1);
        expect(spectator.component.isMidPlayThroughItem()).toBe(false);
    });

    it('should not report a paused player as mid play-through', () => {
        load_playlist([create_item('a', { type: 'video' })]);
        spectator.component.index.set(0);
        spectator.component.state.set('PAUSED');

        expect(spectator.component.isMidPlayThroughItem()).toBe(false);
    });

    describe('content heartbeat', () => {
        beforeEach(() => resetWatchdog());
        afterEach(() => resetWatchdog());

        const checks_in = () => {
            spectator.component['_recordContentHeartbeat']();
            return watchdogState().heartbeats.content !== 'never';
        };

        const show_item = (id: string) => {
            load_playlist([create_item(id)]);
            spectator.component['_item_urls'] = {
                [id]: `blob:${id}`,
            };
            spectator.component.setPlaylistItem(0);
            spectator.component.state.set('PLAYING');
        };

        it('should check in while there is nothing to show', () => {
            load_playlist([]);

            expect(checks_in()).toBe(true);
        });

        it('should check in while paused', () => {
            show_item('media-1');
            spectator.component.state.set('PAUSED');

            expect(checks_in()).toBe(true);
        });

        it('should not check in while the item it should show has not loaded', () => {
            show_item('media-1');

            expect(checks_in()).toBe(false);
        });

        it('should check in once the item has loaded', () => {
            show_item('media-1');
            spectator.component.onMediaLoadSuccess();

            expect(checks_in()).toBe(true);
        });

        it('should stop checking in when the item fails to load', () => {
            show_item('media-1');
            spectator.component.onMediaLoadSuccess();
            resetWatchdog();

            spectator.component.onMediaLoadError('image');

            expect(checks_in()).toBe(false);
        });

        it('should stop checking in when a URL cannot be resolved', () => {
            setMockTime(1_000_000);
            load_playlist([
                create_item('a', { getURL: async () => '' }),
                create_item('b'),
            ]);
            spectator.component['_item_urls'] = { a: 'blob:a' };
            spectator.component.setPlaylistItem(0);
            spectator.component.onMediaLoadSuccess();
            expect(checks_in()).toBe(true);
            resetWatchdog();
            vi.spyOn(spectator.component as any, 'timeout').mockImplementation(
                () => undefined,
            );

            // The URL is gone and the wait for a new one has run out
            spectator.component['_item_urls'] = { a: null };
            spectator.component['_url_wait_item_id'] = 'a';
            spectator.component['_url_wait_started'] = 0;
            spectator.component.setPlaylistItem(0);

            expect(spectator.component['_shown_item_id']).not.toBe('a');
        });

        it('should leave checking in to the override player while overridden', () => {
            load_playlist([]);
            spectator.setInput('override', true);
            spectator.detectChanges();

            expect(checks_in()).toBe(false);
        });
    });

    it('should not retry a failed URL resolution on every tick', async () => {
        vi.useFakeTimers();
        const get_url = vi.fn(async () => '');
        load_playlist([create_item('a', { getURL: get_url })]);

        await vi.advanceTimersByTimeAsync(500);
        const early_calls = get_url.mock.calls.length;
        await vi.advanceTimersByTimeAsync(5000);

        expect(early_calls).toBeLessThanOrEqual(2);
        expect(get_url.mock.calls.length).toBeLessThanOrEqual(early_calls + 6);
    });

    describe('object URL cleanup', () => {
        it('should revoke cached object URLs when destroyed', () => {
            load_playlist([create_item('a')]);
            spectator.component['_item_urls'] = { a: 'blob:a' };

            spectator.fixture.destroy();

            expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:a');
        });

        it('should revoke an object URL that resolves after the fetch gave up', async () => {
            vi.useFakeTimers();
            let resolve_url: (url: string) => void = () => undefined;
            load_playlist([
                create_item('a', {
                    getURL: () =>
                        new Promise<string>(
                            (resolve) => (resolve_url = resolve),
                        ),
                }),
            ]);
            await vi.advanceTimersByTimeAsync(30_000);

            resolve_url('blob:late');
            await vi.advanceTimersByTimeAsync(0);

            expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:late');
            expect(spectator.component.url('a')).toBe('');
        });

        it('should store resolved URLs in the form the browser reports them', async () => {
            vi.useFakeTimers();
            load_playlist([
                create_item('web', {
                    type: 'webpage',
                    getURL: async () => 'https://example.com',
                }),
            ]);
            await vi.advanceTimersByTimeAsync(100);

            expect(spectator.component.url('web')).toBe('https://example.com/');
        });
    });

    it('should keep a preloaded webpage loaded when its URL is not in canonical form', async () => {
        vi.useFakeTimers();
        const web_item = create_item('web', {
            type: 'webpage',
            getURL: async () => 'https://example.com',
        });
        load_playlist([create_item('image-1'), web_item]);
        spectator.component['_ensureItemURL'](web_item);
        await vi.advanceTimersByTimeAsync(0);
        // The webpage has been preloaded and has loaded on the inactive output
        const web_el = spectator.component['_web_element'](1).nativeElement;
        web_el.src = 'https://example.com';
        spectator.component['_output_items'][1] = web_item;
        spectator.component['_item_output'].set('web', 1);
        spectator.component['_ready_output_items'].add(
            spectator.component['_outputKey'](1, web_item),
        );

        spectator.component.setPlaylistItem(1);

        expect(spectator.component['_web_waiting_item_id']).toBe('');
    });

    describe('playlist changes', () => {
        it('should keep playing the current item when the playlist changes around it', async () => {
            vi.useFakeTimers();
            load_playlist([create_item('a'), create_item('b')]);
            await vi.advanceTimersByTimeAsync(500);
            const image_el =
                spectator.component['_image_element'](0).nativeElement;
            expect(image_el.classList).not.toContain('hidden');
            const item_start = spectator.component['_item_start'];
            expect(item_start).toBeGreaterThan(0);

            load_playlist([
                create_item('c'),
                create_item('a'),
                create_item('b'),
            ]);

            expect(spectator.component.index()).toBe(1);
            expect(spectator.component.active_item?.id).toBe('a');
            expect(spectator.component['_item_start']).toBe(item_start);
            expect(spectator.component.url('a')).toBe('blob:a');
            expect(image_el.classList).not.toContain('hidden');
            expect(URL.revokeObjectURL).not.toHaveBeenCalledWith('blob:a');
        });
    });

    it('should not credit a playlist while waiting for an item URL', async () => {
        vi.useFakeTimers();
        const event_spy = vi.spyOn(spectator.component.event, 'emit');
        load_playlist([
            create_item('a', {
                getURL: () => new Promise<string>(() => undefined),
            }),
        ]);

        await vi.advanceTimersByTimeAsync(2_500);

        expect(event_spy).not.toHaveBeenCalledWith({
            type: 'playlist_count',
            ref_id: 'playlist-1',
        });
    });

    it('should ignore a fatal error from a preloaded plugin while another item plays', () => {
        const plugin_item = create_item('plugin-1', {
            type: 'plugin',
            plugin: {
                id: 'plugin-1',
                name: 'Weather',
                uri: 'https://plugins.example/weather',
            } as SignagePlugin,
        });
        load_playlist([create_item('image-1'), plugin_item]);
        spectator.component['_output_items'][1] = plugin_item;
        spectator.component['_item_output'].set('plugin-1', 1);
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');

        spectator.component.onPluginError(
            { code: 'boom', fatal: true, message: 'Boom' },
            1,
        );

        expect(next_item_spy).not.toHaveBeenCalled();
        expect(spectator.component.index()).toBe(0);
    });

    it('should play a lone play-through plugin again once it finishes', () => {
        vi.useFakeTimers();
        load_playlist([
            create_item('plugin-1', {
                type: 'plugin',
                plugin: {
                    id: 'plugin-1',
                    name: 'Story',
                    uri: 'https://plugins.example/story',
                    playback_type: 'playsthrough',
                } as SignagePlugin,
            }),
        ]);
        spectator.component.state.set('PLAYING');
        const output = spectator.component['_item_output'].get('plugin-1');
        spectator.component.onPluginStatus('ready', output);
        vi.advanceTimersByTime(2_000);
        vi.advanceTimersToNextFrame();
        start_plugin();
        spectator.component['_setOutputPluginPlay'](output, 0);

        spectator.component.onPluginFinished(output);
        spectator.component['_updateItem']();

        expect(
            spectator.component.output_plugin_plays()[output],
        ).toBeGreaterThan(0);
        expect(spectator.component['_plugin_finished']).toBe(false);
    });

    it('should load a preloaded plugin afresh after it failed', () => {
        const plugin = {
            id: 'plugin-1',
            name: 'Weather',
            uri: 'https://plugins.example/weather',
        } as SignagePlugin;
        const plugin_item = create_item('plugin-1', { type: 'plugin', plugin });
        load_playlist([create_item('image-1'), plugin_item]);
        spectator.component['_clearDeferredReveal']();
        // Preloaded on the inactive output, where it reported ready
        spectator.component['_output_items'][1] = plugin_item;
        spectator.component['_item_output'].set('plugin-1', 1);
        spectator.component.output_plugins.set([null, plugin]);
        spectator.component.onPluginStatus('ready', 1);
        const next_item_spy = vi.spyOn(spectator.component, 'nextItem');

        spectator.component.onPluginError(
            { code: 'boom', fatal: true, message: 'Boom' },
            1,
        );

        expect(next_item_spy).not.toHaveBeenCalled();
        expect(spectator.component.output_plugins()[1]).toBeNull();
        // Not preloaded again in the final seconds of the current item
        spectator.component['_item_real_start'] = Date.now() - 6_000;
        spectator.component['_processURLs']();
        expect(spectator.component.output_plugins()[1]).toBeNull();

        // Its turn: loaded again rather than revealed from the failed frame
        spectator.component.setPlaylistItem(1);
        expect(spectator.component.output_plugins()[1]).toBe(plugin);
        expect(
            spectator.component['_ready_output_items'].has(
                spectator.component['_outputKey'](1, plugin_item),
            ),
        ).toBe(false);
    });

    it('should use the new source when an edit changes it during a fetch', async () => {
        vi.useFakeTimers();
        let resolve_old: (url: string) => void = () => undefined;
        load_playlist([
            create_item('a', {
                url: 'old-url',
                getURL: () =>
                    new Promise<string>((resolve) => (resolve_old = resolve)),
            }),
        ]);

        load_playlist([
            create_item('a', {
                url: 'new-url',
                getURL: async () => 'blob:new',
            }),
        ]);
        await vi.advanceTimersByTimeAsync(0);
        resolve_old('blob:old');
        await vi.advanceTimersByTimeAsync(0);

        expect(spectator.component.url('a')).toBe('blob:new');
        expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:old');
    });

    it('should replay a lone play-through plugin every time it finishes', () => {
        vi.useFakeTimers();
        const origin = 'https://plugins.example';
        load_playlist([
            create_item('plugin-1', {
                type: 'plugin',
                plugin: {
                    id: 'plugin-1',
                    name: 'Story',
                    uri: `${origin}/story`,
                    playback_type: 'playsthrough',
                } as SignagePlugin,
            }),
        ]);
        spectator.component.state.set('PLAYING');
        const output = spectator.component['_item_output'].get('plugin-1');
        spectator.detectChanges();
        const frame = spectator.query(
            'plugin-embed iframe',
        ) as HTMLIFrameElement;
        /** Deliver a message through the real wrapper, as the plugin frame would */
        const from_plugin = (type: string) =>
            window.dispatchEvent(
                new MessageEvent('message', {
                    data: { api: 'signage-plugin/v1', type },
                    origin,
                    source: frame.contentWindow,
                }),
            );
        from_plugin('ready');
        vi.advanceTimersByTime(2_000);
        vi.advanceTimersToNextFrame();
        start_plugin();

        for (let round = 0; round < 3; round++) {
            spectator.component['_setOutputPluginPlay'](output, 0);
            from_plugin('finished');
            spectator.component['_updateItem']();

            expect(
                spectator.component.output_plugin_plays()[output],
            ).toBeGreaterThan(0);
        }
    });

    describe('a lone item that is held on screen', () => {
        const passes = (spy: { mock: { calls: unknown[][] } }) =>
            spy.mock.calls.filter(
                ([event]) =>
                    (event as { type: string }).type === 'playlist_through',
            ).length;

        it('should report one pass of a lone webpage once its duration has passed', async () => {
            vi.useFakeTimers();
            const event_spy = vi.spyOn(spectator.component.event, 'emit');
            load_playlist([create_item('web', { type: 'webpage' })]);
            await vi.advanceTimersByTimeAsync(500);
            spectator.component.onWebpageLoad(0);
            vi.advanceTimersByTime(3_000);

            vi.advanceTimersByTime(14_000);
            spectator.component['_updateItem']();
            expect(passes(event_spy)).toBe(0);

            vi.advanceTimersByTime(1_001);
            spectator.component['_updateItem']();
            spectator.component['_updateItem']();
            expect(passes(event_spy)).toBe(1);
            // Still held, not reloaded
            expect(spectator.component.index()).toBe(0);
        });

        it('should report one pass of a lone plugin once its duration has passed', () => {
            vi.useFakeTimers();
            const event_spy = vi.spyOn(spectator.component.event, 'emit');
            load_playlist([
                create_item('plugin-1', {
                    type: 'plugin',
                    plugin: {
                        id: 'plugin-1',
                        name: 'Weather',
                        uri: 'https://plugins.example/weather',
                        playback_type: 'interactive',
                    } as SignagePlugin,
                }),
            ]);
            spectator.component.state.set('PLAYING');
            const output = spectator.component['_item_output'].get('plugin-1');
            spectator.component.onPluginStatus('ready', output);
            vi.advanceTimersByTime(2_000);
            vi.advanceTimersToNextFrame();
            start_plugin();

            vi.advanceTimersByTime(15_001);
            spectator.component['_updateItem']();
            spectator.component['_updateItem']();

            expect(passes(event_spy)).toBe(1);
        });

        it('should report a pass of a lone play-through plugin that finishes early', () => {
            vi.useFakeTimers();
            const event_spy = vi.spyOn(spectator.component.event, 'emit');
            load_playlist([
                create_item('plugin-1', {
                    type: 'plugin',
                    plugin: {
                        id: 'plugin-1',
                        name: 'Story',
                        uri: 'https://plugins.example/story',
                        playback_type: 'playsthrough',
                    } as SignagePlugin,
                }),
            ]);
            spectator.component.state.set('PLAYING');
            const output = spectator.component['_item_output'].get('plugin-1');
            spectator.component.onPluginStatus('ready', output);
            vi.advanceTimersByTime(2_000);
            vi.advanceTimersToNextFrame();
            start_plugin();

            // Well inside its 15 second scheduled duration
            vi.advanceTimersByTime(3_000);
            spectator.component.onPluginFinished(output);
            spectator.component['_updateItem']();

            expect(passes(event_spy)).toBe(1);
        });
    });

    it('should not configure a plugin again when it was ready before it became active', async () => {
        vi.useFakeTimers();
        const plugin = {
            id: 'plugin-2',
            name: 'News',
            uri: 'https://plugins.example/news',
        } as SignagePlugin;
        const plugin_item = create_item('plugin-2', { type: 'plugin', plugin });
        load_playlist([create_item('image-1'), plugin_item]);
        await vi.advanceTimersByTimeAsync(500);
        // Preloaded on the inactive output, where it reported ready
        spectator.component['_output_items'][1] = plugin_item;
        spectator.component['_item_output'].set('plugin-2', 1);
        spectator.component.output_plugins.set([null, plugin]);
        spectator.component.onPluginStatus('ready', 1);

        spectator.component.setPlaylistItem(1);
        vi.advanceTimersByTime(2_000);
        vi.advanceTimersToNextFrame();
        start_plugin();
        const config = spectator.component.output_plugin_configs()[1];
        const play = spectator.component.output_plugin_plays()[1];
        expect(play).toBeGreaterThan(0);

        vi.advanceTimersByTime(15_000);

        expect(spectator.component.output_plugin_configs()[1]).toBe(config);
        expect(spectator.component.output_plugin_plays()[1]).toBe(play);
    });

    it('should apply a muted input change to the video elements', () => {
        spectator.setInput('muted', true);

        expect(
            spectator.component['_video_element'](0).nativeElement.muted,
        ).toBe(true);
        expect(
            spectator.component['_video_element'](1).nativeElement.muted,
        ).toBe(true);
    });

    it('should sandbox webpage frames', () => {
        for (const output of [0, 1] as const) {
            const web_el =
                spectator.component['_web_element'](output).nativeElement;
            expect(web_el.getAttribute('sandbox')).toBe(
                'allow-scripts allow-same-origin allow-forms',
            );
        }
    });
});

describe('MediaPlayerComponent in a host', () => {
    const create_host = createHostFactory({
        component: MediaPlayerComponent,
        shallow: true,
    });

    it('should start muted when first bound muted', () => {
        const host = create_host(`<media-player [muted]="true" />`);

        for (const output of [0, 1] as const) {
            expect(
                host.component['_video_element'](output).nativeElement.muted,
            ).toBe(true);
        }
    });

    it('should set the transition duration that the global styles read', () => {
        create_host(`<media-player [animation_time]="1500" />`);
        const styles = readFileSync(
            join(process.cwd(), 'apps/signage/src/styles.css'),
            'utf8',
        );
        const name = styles.match(
            /transition:\s*transform var\((--[\w-]+)\)/,
        )?.[1];

        expect(name).toBeTruthy();
        expect(
            document.documentElement.style.getPropertyValue(name ?? ''),
        ).toBe('1500ms');
    });
});
