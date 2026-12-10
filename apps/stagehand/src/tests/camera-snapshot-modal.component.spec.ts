import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockProvider } from 'ng-mocks';
import type { Mock } from 'vitest';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
    CameraSnapshotData,
    CameraSnapshotModalComponent,
} from '../app/camera-snapshot-modal.component';
import { CameraImageComponent } from '../app/ui/camera-image.component';

// The stream player loads `mpegts.js` on demand; tests control it here
const mpegts = vi.hoisted(() => ({
    isSupported: vi.fn(() => false),
    createPlayer: vi.fn(),
}));
vi.mock('mpegts.js', () => ({ default: mpegts }));

describe('CameraSnapshotModalComponent', () => {
    let spectator: Spectator<CameraSnapshotModalComponent>;

    const createComponent = createComponentFactory({
        component: CameraSnapshotModalComponent,
        shallow: true,
        detectChanges: false,
        providers: [MockProvider(DIALOG_DATA, { room_name: 'Room 1' })],
    });

    const withData = (data: Partial<CameraSnapshotData>) =>
        createComponent({
            providers: [
                {
                    provide: DIALOG_DATA,
                    useValue: { room_name: 'Room 1', ...data },
                },
            ],
        });

    /** Unnamed feeds, as read from `camera_snapshot_urls` */
    const urls = (...list: string[]) => list.map((url) => ({ name: '', url }));

    it('should expose only feeds that have a url', () => {
        spectator = withData({
            camera_feeds: urls('http://one', '', 'http://two'),
        });
        expect(spectator.component.feeds()).toEqual(
            urls('http://one', 'http://two'),
        );
        expect(spectator.component.feed_count()).toBe(2);
        expect(spectator.component.has_multiple_feeds()).toBe(true);
    });

    // a path ending in /ts or .ts is an mpeg-ts stream
    it.each([
        ['http://host/stream/ts?token=1', true],
        ['http://host/feed.TS#live', true],
        ['http://host/snapshot.jpg', false],
        ['http://host/snap.jpg?format=ts', false],
    ])('should read %s as a stream: %s', (url, expected) => {
        spectator = withData({ camera_feeds: urls(url) });
        expect(spectator.component.is_stream_url()).toBe(expected);
    });

    it('should cycle through feeds with wrap-around navigation', () => {
        spectator = withData({
            camera_feeds: urls('http://a', 'http://b', 'http://c'),
        });
        expect(spectator.component.feed_index()).toBe(0);

        spectator.component.nextFeed();
        expect(spectator.component.feed_index()).toBe(1);

        // wrap forwards past the end back to the start
        spectator.component.nextFeed();
        spectator.component.nextFeed();
        expect(spectator.component.feed_index()).toBe(0);

        // wrap backwards from the start to the end
        spectator.component.previousFeed();
        expect(spectator.component.feed_index()).toBe(2);
    });

    it('should ignore navigation when only one feed exists', () => {
        spectator = withData({ camera_feeds: urls('http://only') });
        expect(spectator.component.has_multiple_feeds()).toBe(false);
        spectator.component.nextFeed();
        expect(spectator.component.feed_index()).toBe(0);
        spectator.component.previousFeed();
        expect(spectator.component.feed_index()).toBe(0);
    });

    it('should list named feeds in a sidebar and select them by name', () => {
        spectator = withData({
            camera_feeds: [
                { name: 'Front', url: 'http://a' },
                { name: 'Rear', url: 'http://b' },
                { name: '', url: 'http://c' },
            ],
        });
        spectator.detectChanges();
        expect(spectator.component.has_named_feeds()).toBe(true);
        const buttons = spectator.queryAll<HTMLButtonElement>(
            'nav[aria-label="Cameras"] button',
        );
        expect(
            spectator
                .queryAll('nav[aria-label="Cameras"] button span')
                .map((label) => label.textContent?.trim()),
        ).toEqual(['Front', 'Rear', 'Camera 3']);
        expect(buttons[0].getAttribute('aria-current')).toBe('true');
        expect(counterText()).toBe('Camera feed Front · 1 / 3');

        spectator.click(buttons[1]);
        expect(spectator.component.stream_url()).toBe('http://b');
        expect(buttons[1].getAttribute('aria-current')).toBe('true');
        expect(buttons[0].getAttribute('aria-current')).toBeNull();
        expect(counterText()).toBe('Camera feed Rear · 2 / 3');

        // the arrows still move between the named feeds
        spectator.click('button[aria-label="Next camera feed"]');
        expect(spectator.component.stream_url()).toBe('http://c');
        expect(counterText()).toBe('Camera feed Camera 3 · 3 / 3');
    });

    it('should not show the sidebar or names for unnamed feeds', () => {
        spectator = withData({ camera_feeds: urls('http://a', 'http://b') });
        spectator.detectChanges();
        expect(spectator.component.has_named_feeds()).toBe(false);
        expect(spectator.query('nav[aria-label="Cameras"]')).toBeNull();
        expect(counterText()).toBe('Camera feed 1 / 2');
    });

    describe('snapshot refresh', () => {
        beforeEach(() => vi.useFakeTimers());
        afterEach(() => {
            vi.clearAllTimers();
            vi.useRealTimers();
        });

        it('should refresh a snapshot each interval, but not a live stream', () => {
            spectator = withData({
                camera_feeds: urls(
                    'http://host/snap.jpg',
                    'http://host/stream/ts',
                ),
            });
            /** Timestamp the shown snapshot image loads with */
            const shown = () => {
                spectator.detectChanges();
                return spectator.query(CameraImageComponent).timestamp();
            };
            const first = shown();
            // the default interval is 10 seconds, plus up to a second of jitter
            vi.advanceTimersByTime(9_999);
            expect(shown()).toBe(first);
            vi.advanceTimersByTime(1_001);
            const second = shown();
            expect(second).toBeGreaterThan(first);
            vi.advanceTimersByTime(11_000);
            expect(shown()).toBeGreaterThan(second);

            spectator.component.nextFeed();
            spectator.detectChanges();
            const switched = spectator.component.timestamp();
            vi.advanceTimersByTime(60_000);
            expect(spectator.component.timestamp()).toBe(switched);
        });
    });

    /** Text of the feed counter, as a screen reader announces it */
    const counterText = () =>
        spectator
            .query('[aria-live="polite"]')
            ?.textContent?.replace(/\s+/g, ' ')
            .trim();

    describe('stream feeds', () => {
        let player: Record<string, Mock>;

        beforeEach(() => {
            player = {
                attachMediaElement: vi.fn(),
                detachMediaElement: vi.fn(),
                load: vi.fn(),
                play: vi.fn(() => Promise.resolve()),
                destroy: vi.fn(),
            };
            mpegts.isSupported.mockReturnValue(true);
            mpegts.createPlayer.mockReset().mockReturnValue(player);
            spectator = withData({
                camera_feeds: urls(
                    'http://host/stream/ts',
                    'http://host/snap.jpg',
                ),
            });
            spectator.detectChanges();
        });

        it('should play a live stream in the video element', async () => {
            await vi.waitFor(() => expect(player.play).toHaveBeenCalled());
            expect(mpegts.createPlayer).toHaveBeenCalledTimes(1);
            expect(mpegts.createPlayer.mock.calls[0][0]).toEqual({
                type: 'mpegts',
                isLive: true,
                url: 'http://host/stream/ts',
            });
            expect(player.attachMediaElement).toHaveBeenCalledWith(
                spectator.query('video'),
            );
        });

        it('should stop the stream when switching to a snapshot feed', async () => {
            await vi.waitFor(() => expect(player.play).toHaveBeenCalled());
            spectator.component.nextFeed();
            spectator.detectChanges();
            expect(player.detachMediaElement).toHaveBeenCalled();
            expect(player.destroy).toHaveBeenCalled();
        });

        it('should stop the stream when the modal closes', async () => {
            await vi.waitFor(() => expect(player.play).toHaveBeenCalled());
            spectator.fixture.destroy();
            expect(player.destroy).toHaveBeenCalled();
        });
    });
});
