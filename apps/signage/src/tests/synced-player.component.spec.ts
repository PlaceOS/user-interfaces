import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MediaAnimation } from '@placeos/ts-client/compat';
import { MockProvider } from 'ng-mocks';

import { SignageService } from '../app/signage.service';
import { SyncInfo } from '../app/sync-timeline';
import { SyncedPlayerComponent } from '../app/synced-player.component';
import { MediaPlayerItem } from '../app/types';

/** Let pending URL resolutions settle */
const flush = async () => {
    for (let i = 0; i < 10; i++) await Promise.resolve();
};

const EFFECTIVE_AT = 1_800_000_000_000;

const SYNC: SyncInfo = {
    zone_id: 'zone-wall',
    layout: ['111', '010', '111'],
    index: 3,
    column: 1,
    row: 1,
    columns: 3,
    rows: 3,
    effective_at: EFFECTIVE_AT,
};

function create_item(
    id: string,
    overrides: Partial<MediaPlayerItem> = {},
): MediaPlayerItem {
    return {
        id,
        name: id,
        playlist: 'playlist-1',
        playlist_name: 'Playlist 1',
        animation: MediaAnimation.CrossFade,
        type: 'image',
        start_time: 0,
        duration: 10_000,
        valid_from: 0,
        valid_until: 0,
        getURL: async () => `https://example.com/${id}`,
        ...overrides,
    };
}

describe('SyncedPlayerComponent', () => {
    let spectator: Spectator<SyncedPlayerComponent>;
    let now = EFFECTIVE_AT;
    let ready = true;

    const create_component = createComponentFactory({
        component: SyncedPlayerComponent,
        shallow: true,
        detectChanges: false,
        providers: [
            MockProvider(SignageService, {
                syncNow: () => now,
                syncReady: () => ready,
            }),
        ],
    });

    const layer = (index: 0 | 1) =>
        spectator.query<HTMLDivElement>(`[data-testid="layer-${index}"]`);
    const image = (index: 0 | 1) => layer(index).querySelector('img');
    const video = (index: 0 | 1) => layer(index).querySelector('video');
    /** The layer drawn on top */
    const front = () =>
        Number(layer(1).style.zIndex) > Number(layer(0).style.zIndex) ? 1 : 0;

    /** Render at `time`, letting URLs resolve and media finish loading */
    const render_at = async (time: number, loaded = true) => {
        now = time;
        spectator.component.renderFrame();
        await flush();
        if (loaded) {
            for (const index of [0, 1] as const) {
                const img = image(index);
                if (img.getAttribute('src')) {
                    img.dispatchEvent(new Event('load'));
                }
                const vid = video(index);
                if (vid.getAttribute('src')) {
                    vid.dispatchEvent(new Event('loadeddata'));
                }
            }
        }
        spectator.component.renderFrame();
    };

    const build = (inputs: Record<string, unknown> = {}) => {
        spectator = create_component({
            props: {
                sync: SYNC,
                animation_time: 1000,
                ...inputs,
            } as any,
        });
        spectator.detectChanges();
        return spectator;
    };

    beforeEach(() => {
        now = EFFECTIVE_AT;
        ready = true;
        // Frames are driven by the tests
        Object.defineProperty(window, 'requestAnimationFrame', {
            configurable: true,
            writable: true,
            value: () => 1,
        });
        Object.defineProperty(window, 'cancelAnimationFrame', {
            configurable: true,
            writable: true,
            value: () => undefined,
        });
        for (const method of ['pause', 'load']) {
            Object.defineProperty(HTMLMediaElement.prototype, method, {
                configurable: true,
                value: vi.fn(),
            });
        }
        Object.defineProperty(HTMLMediaElement.prototype, 'play', {
            configurable: true,
            value: vi.fn().mockResolvedValue(undefined),
        });
    });

    afterEach(() => spectator?.component.ngOnDestroy());

    it('lays the content out over the whole wall, offset to this display', () => {
        build();
        const canvas = spectator.query<HTMLDivElement>(
            '[data-testid="wall-canvas"]',
        );

        expect(canvas.style.width).toBe('300%');
        expect(canvas.style.height).toBe('300%');
        expect(canvas.style.left).toBe('-100%');
        expect(canvas.style.top).toBe('-100%');
    });

    it('plays the item the shared clock says is on screen', async () => {
        const playing = vi.fn();
        build({
            playlist: [
                create_item('a'),
                create_item('b', { duration: 5_000 }),
                create_item('c'),
            ],
        });
        spectator.output('playing_id').subscribe(playing);

        await render_at(EFFECTIVE_AT + 12_000);

        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/b',
        );
        expect(playing).toHaveBeenLastCalledWith('b');
    });

    it('fades the incoming item in on the shared clock', async () => {
        build({ playlist: [create_item('a'), create_item('b')] });

        await render_at(EFFECTIVE_AT + 5_000);
        const first = front();
        expect(layer(first).style.opacity).toBe('1');

        // Half way through the fade into b, both layers are on screen
        await render_at(EFFECTIVE_AT + 10_500);
        const second = front();
        expect(second).not.toBe(first);
        expect(image(second).getAttribute('src')).toBe('https://example.com/b');
        expect(layer(second).style.opacity).toBe('0.5');
        expect(layer(first).style.opacity).toBe('1');

        await render_at(EFFECTIVE_AT + 11_000);
        expect(layer(second).style.opacity).toBe('1');
    });

    it('cuts straight to items set to cut', async () => {
        build({
            playlist: [
                create_item('a'),
                create_item('b', { animation: MediaAnimation.Cut }),
            ],
        });

        await render_at(EFFECTIVE_AT + 10_100);

        expect(layer(front()).style.opacity).toBe('1');
    });

    it('cross fades instead of sliding', async () => {
        build({
            playlist: [
                create_item('a'),
                create_item('b', { animation: MediaAnimation.SlideLeft }),
            ],
        });

        await render_at(EFFECTIVE_AT + 10_250);

        expect(layer(front()).style.opacity).toBe('0.25');
        expect(layer(front()).style.transform).toBe('');
    });

    it('keeps an item that has not loaded hidden, and its slot on time', async () => {
        build({ playlist: [create_item('a'), create_item('b')] });

        await render_at(EFFECTIVE_AT + 10_500, false);

        expect(layer(front()).style.opacity).toBe('0');
        await render_at(EFFECTIVE_AT + 20_000);
        // Its slot has passed, so the next item is up
        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/a',
        );
    });

    it('prepares the next item once the current one is fully shown', async () => {
        build({ playlist: [create_item('a'), create_item('b')] });

        await render_at(EFFECTIVE_AT + 2_000);
        // Preloading resolves the URL in the background
        await flush();

        const back = front() === 0 ? 1 : 0;
        expect(image(back).getAttribute('src')).toBe('https://example.com/b');
        expect(layer(back).style.opacity).toBe('0');
    });

    it('skips play-through plugins, whose end cannot be known in advance', async () => {
        build({
            playlist: [
                create_item('plugin', {
                    type: 'plugin',
                    plugin: { id: 'p', playback_type: 'playsthrough' } as any,
                }),
                create_item('a'),
            ],
        });

        await render_at(EFFECTIVE_AT + 1_000);

        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/a',
        );
    });

    it('shows the first image when it cannot keep in step with the wall', async () => {
        ready = false;
        build({
            playlist: [
                create_item('video', { type: 'video' }),
                create_item('first'),
                create_item('second'),
            ],
        });

        await render_at(EFFECTIVE_AT + 12_000);

        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/first',
        );
        expect(layer(front()).style.opacity).toBe('1');
        expect(video(0).getAttribute('src')).toBeNull();
        expect(video(1).getAttribute('src')).toBeNull();
    });

    it('shows the first image until the timeline starts', async () => {
        build({ playlist: [create_item('a'), create_item('b')] });

        await render_at(EFFECTIVE_AT - 1_000);

        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/a',
        );
    });

    it('shows nothing when there is no image to fall back to', async () => {
        ready = false;
        const playing = vi.fn();
        build({ playlist: [create_item('video', { type: 'video' })] });
        spectator.output('playing_id').subscribe(playing);

        await render_at(EFFECTIVE_AT);

        for (const index of [0, 1] as const) {
            expect(layer(index).style.opacity).toBe('0');
            expect(image(index).getAttribute('src')).toBeNull();
            expect(video(index).getAttribute('src')).toBeNull();
        }
    });

    it('returns to the timeline when it can keep in step again', async () => {
        ready = false;
        build({ playlist: [create_item('a'), create_item('b')] });
        await render_at(EFFECTIVE_AT + 12_000);
        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/a',
        );

        ready = true;
        await render_at(EFFECTIVE_AT + 12_000);
        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/b',
        );
    });

    it('plays a takeover from when its run started', async () => {
        const starts_at = EFFECTIVE_AT + 60_000;
        build({
            playlist: [create_item('a')],
            override: {
                ends_at: starts_at + 600_000,
                starts_at,
                playlist: [create_item('x'), create_item('y')],
            },
        });

        await render_at(starts_at + 10_000);

        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/y',
        );
    });

    it('ends a single-pass takeover after one pass', async () => {
        const starts_at = EFFECTIVE_AT + 60_000;
        const done = vi.fn();
        build({
            playlist: [create_item('a')],
            override: {
                ends_at: 0,
                starts_at,
                playlist: [create_item('x'), create_item('y')],
            },
        });
        spectator.output('override_done').subscribe(done);

        await render_at(starts_at + 19_000);
        expect(done).not.toHaveBeenCalled();

        await render_at(starts_at + 20_000);
        expect(done).toHaveBeenCalledTimes(1);
        // Back to the background playlist while the service clears it
        expect(image(front()).getAttribute('src')).toBe(
            'https://example.com/a',
        );
        await render_at(starts_at + 21_000);
        expect(done).toHaveBeenCalledTimes(1);
    });

    describe('video', () => {
        const start = async (current_time: number, at = 4_000) => {
            build({
                playlist: [
                    create_item('clip', { type: 'video', duration: 30_000 }),
                ],
            });
            await render_at(EFFECTIVE_AT);
            const element = video(front());
            Object.defineProperty(element, 'duration', {
                configurable: true,
                value: 30,
            });
            Object.defineProperty(element, 'paused', {
                configurable: true,
                value: false,
            });
            element.currentTime = current_time;
            now = EFFECTIVE_AT + at;
            spectator.component.renderFrame();
            return element;
        };

        it('seeks a video that is well out of step', async () => {
            const element = await start(1);

            expect(element.currentTime).toBeCloseTo(4.08, 2);
            expect(element.playbackRate).toBe(1);
        });

        it('lets a seek land before seeking again', async () => {
            const element = await start(1);
            // Still buffering where it was asked to go
            element.currentTime = 1;
            spectator.component.renderFrame();

            expect(element.currentTime).toBe(1);
        });

        it('retries a refused play at most once a second', async () => {
            const element = await start(4);
            Object.defineProperty(element, 'paused', {
                configurable: true,
                value: true,
            });
            const play = vi
                .spyOn(element, 'play')
                .mockRejectedValue(new Error('NotAllowedError'));
            spectator.component.renderFrame();
            spectator.component.renderFrame();
            spectator.component.renderFrame();

            expect(play.mock.calls.length).toBeLessThanOrEqual(1);
        });

        it('nudges the rate of a video that is a little behind', async () => {
            const element = await start(3.9);

            expect(element.playbackRate).toBeCloseTo(1.05, 5);
            expect(element.currentTime).toBeCloseTo(3.9, 5);
        });

        it('nudges the rate of a video that is a little ahead', async () => {
            const element = await start(4.1);

            expect(element.playbackRate).toBeCloseTo(0.95, 5);
        });

        it('plays at normal speed once in step', async () => {
            const element = await start(3.9);
            element.currentTime = 4.002;
            spectator.component.renderFrame();

            expect(element.playbackRate).toBe(1);
        });
    });
});
