import { signal } from '@angular/core';
import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import {
    clearCacheCheck,
    reloadForNewVersion,
    SettingsService,
} from '@placeos/common';
import { startMockPlaceClient } from '@placeos/common/tests';
import { MockProvider } from 'ng-mocks';

import { MediaPlayerComponent } from '../app/media-player.component';
import { SignagePanelComponent } from '../app/signage.component';
import { SignageService } from '../app/signage.service';
import { MediaPlayerItem } from '../app/types';
import { resetWatchdog, watchdogState } from '../app/watchdog';

describe('SignagePanelComponent', () => {
    let spectator: SpectatorRouting<SignagePanelComponent>;
    let signage_service: any;

    const create_component = createRoutingFactory({
        component: SignagePanelComponent,
        shallow: true,
        providers: [
            MockProvider(SignageService),
            MockProvider(SettingsService, {
                get: ((key: string) =>
                    key === 'app.default_animation_time' ? 1200 : null) as any,
            }),
        ],
    });

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
        signage_service = {
            playlist: signal([]),
            sync: signal(null),
            override_playlist: signal({ ends_at: 0, playlist: [] }),
            debug: signal(false),
            playing_id: signal(''),
            setDisplay: vi.fn(),
            clearPlaylistOverride: vi.fn(),
            storeMetricEvent: vi.fn(),
            refresh: vi.fn(),
            diagnostics: vi.fn(() => ({ display_id: 'display-1' })),
        };
    });

    afterEach(() => vi.useRealTimers());

    function build_component(route_options = {}) {
        spectator = create_component({
            providers: [
                MockProvider(SignageService, signage_service),
                MockProvider(SettingsService, {
                    get: ((key: string) =>
                        key === 'app.default_animation_time'
                            ? 1200
                            : null) as any,
                }),
            ],
            ...route_options,
        });
        return spectator;
    }

    it('should redirect to bootstrap if no display is provided', () => {
        vi.useFakeTimers();
        build_component();
        const router = spectator.inject(Router);

        vi.advanceTimersByTime(3001);

        expect(router.navigate).toHaveBeenCalledWith(['/bootstrap']);
        vi.useRealTimers();
    });

    it('should set the display from the route and cancel the bootstrap redirect', () => {
        vi.useFakeTimers();
        build_component();
        const router = spectator.inject(Router);

        spectator.setRouteParam('system_id', 'display-1');
        spectator.detectChanges();
        vi.advanceTimersByTime(3001);

        expect(signage_service.setDisplay).toHaveBeenCalledWith('display-1');
        expect(router.navigate).not.toHaveBeenCalledWith(['/bootstrap']);
        vi.useRealTimers();
    });

    it('should enable debug mode from the route query string', () => {
        build_component();

        spectator.setRouteQueryParam('debug', 'true');
        spectator.detectChanges();

        expect(spectator.component.debug()).toBe(true);
        expect(sessionStorage.getItem('SIGNAGE.debug')).toBe('true');
    });

    it('should apply the initial debug query before setting the display', () => {
        signage_service.setDisplay.mockImplementation(() => {
            expect(signage_service.debug()).toBe(true);
        });

        build_component({
            params: { system_id: 'display-1' },
            queryParams: { debug: 'true' },
        });

        expect(signage_service.setDisplay).toHaveBeenCalledWith('display-1');
    });

    it('should disable debug mode from the route query string', () => {
        sessionStorage.setItem('SIGNAGE.debug', 'true');
        build_component();

        spectator.setRouteQueryParam('debug', 'false');
        spectator.detectChanges();

        expect(spectator.component.debug()).toBe(false);
        expect(sessionStorage.getItem('SIGNAGE.debug')).toBe('false');
    });

    it('should restore debug mode from session storage', () => {
        sessionStorage.setItem('SIGNAGE.debug', 'true');
        build_component();

        expect(spectator.component.debug()).toBe(true);
    });

    it('should show the build version when debug mode is enabled', () => {
        build_component();

        expect(spectator.element.textContent).not.toContain(
            spectator.component.version_hash,
        );

        spectator.component.debug.set(true);
        spectator.detectChanges();

        expect(spectator.element.textContent).toContain(
            spectator.component.version_hash,
        );
        expect(spectator.element.textContent).toContain(
            new Date(spectator.component.version_date).getFullYear().toString(),
        );
    });

    it('should only show the layout grid while editing the debug layout', async () => {
        build_component();
        spectator.component.debug.set(true);
        await spectator.fixture.whenStable();

        expect(
            spectator.query('[data-testid="debug-layout-grid"]'),
        ).toBeFalsy();
        expect(spectator.query('media-player')?.classList).toContain('z-0');

        spectator.click('button[aria-label="Edit debug layout"]');
        await spectator.fixture.whenStable();

        expect(spectator.component.debug_layout_editing()).toBe(true);
        expect(
            spectator.query('[data-testid="debug-layout-grid"]'),
        ).toBeTruthy();
        expect(spectator.query('media-player')?.classList).toContain('z-auto');
        expect(spectator.query('media-player')?.classList).not.toContain('z-0');
        expect(
            spectator.query('button[aria-label="Reset debug layout"]'),
        ).toBeTruthy();
    });

    it('should clear saved debug layouts without clearing other storage', () => {
        localStorage.setItem('SIGNAGE.debug-overlay.player-time', '{}');
        localStorage.setItem('unrelated', 'keep');
        build_component();

        spectator.component.resetDebugLayout();

        expect(spectator.component.debug_layout_reset_count()).toBe(1);
        expect(
            localStorage.getItem('SIGNAGE.debug-overlay.player-time'),
        ).toBeNull();
        expect(localStorage.getItem('unrelated')).toBe('keep');
    });

    it('should persist muted state for the browser session', () => {
        build_component();

        spectator.component.setMuted(false);

        expect(spectator.component.muted()).toBe(false);
        expect(sessionStorage.getItem('SIGNAGE.muted')).toBe('false');
    });

    it('should default to muted media', () => {
        build_component();

        expect(spectator.component.muted()).toBe(true);
    });

    it('should restore unmuted state from session storage', () => {
        sessionStorage.setItem('SIGNAGE.muted', 'false');
        build_component();

        expect(spectator.component.muted()).toBe(false);
    });

    it('should clear expired override playlists on the interval check', () => {
        vi.useFakeTimers();
        build_component();
        signage_service.override_playlist.set({
            ends_at: Date.now() - 1000,
            playlist: [{ id: 'override-1', getURL: async () => '' }],
        });

        vi.advanceTimersByTime(301);

        expect(signage_service.clearPlaylistOverride).toHaveBeenCalled();
        vi.useRealTimers();
    });

    it('should clear one-shot override playlists after a full playthrough', () => {
        build_component();
        signage_service.override_playlist.set({
            ends_at: 0,
            playlist: [{ id: 'override-1', playlist: 'playlist-1' }],
        });

        spectator.component.handlePlayerEvent(
            { type: 'playlist_through', ref_id: 'playlist-1' },
            true,
        );

        expect(signage_service.clearPlaylistOverride).toHaveBeenCalled();
        expect(signage_service.storeMetricEvent).toHaveBeenCalledWith({
            type: 'playlist_through',
            ref_id: 'playlist-1',
        });
    });

    it('should keep a timed override until it ends', () => {
        vi.useFakeTimers();
        build_component();
        signage_service.override_playlist.set({
            ends_at: Date.now() + 60_000,
            playlist: [
                {
                    id: 'override-1',
                    playlist: 'playlist-1',
                    getURL: async () => '',
                },
            ],
        });

        spectator.component.handlePlayerEvent(
            { type: 'playlist_through', ref_id: 'playlist-1' },
            true,
        );
        vi.advanceTimersByTime(30_000);

        expect(signage_service.clearPlaylistOverride).not.toHaveBeenCalled();
    });

    it('should play every playlist of overlapping one-shot overrides', () => {
        build_component();
        signage_service.override_playlist.set({
            ends_at: 0,
            playlist: [
                { id: 'media-a', playlist: 'playlist-a' },
                { id: 'media-b', playlist: 'playlist-b' },
            ],
        });

        spectator.component.handlePlayerEvent(
            { type: 'playlist_through', ref_id: 'playlist-a' },
            true,
        );
        expect(signage_service.clearPlaylistOverride).not.toHaveBeenCalled();

        spectator.component.handlePlayerEvent(
            { type: 'playlist_through', ref_id: 'playlist-b' },
            true,
        );
        expect(signage_service.clearPlaylistOverride).toHaveBeenCalled();
    });

    describe('remote playback commands', () => {
        let shell_frame: HTMLIFrameElement;
        let shell: Window;

        const post = (type: string, source: Window) =>
            window.dispatchEvent(
                new MessageEvent('message', { data: { type }, source }),
            );

        const player_state = () =>
            spectator.query(MediaPlayerComponent)?.state();

        beforeEach(() => {
            // Stand in for a shell that embeds the player in an iframe
            shell_frame = document.createElement('iframe');
            document.body.appendChild(shell_frame);
            shell = shell_frame.contentWindow as Window;
            vi.spyOn(window, 'parent', 'get').mockReturnValue(shell);
            build_component();
        });

        afterEach(() => {
            vi.restoreAllMocks();
            shell_frame.remove();
        });

        it('should pause and resume when the parent shell asks', () => {
            post('signage:pause', shell);
            expect(player_state()).toBe('PAUSED');

            post('signage:resume', shell);
            expect(player_state()).toBe('PLAYING');
        });

        const players = () => spectator.queryAll(MediaPlayerComponent);
        const setOverride = (playlist: Partial<MediaPlayerItem>[]) => {
            signage_service.override_playlist.set({ ends_at: 0, playlist });
            spectator.detectChanges();
        };
        const takeover = [
            {
                id: 'takeover-1',
                playlist: 'playlist-1',
                type: 'image',
                getURL: async () => 'https://media.test/takeover.png',
            } satisfies Partial<MediaPlayerItem>,
        ];

        it('should keep a takeover paused that starts while paused', async () => {
            vi.useFakeTimers();
            post('signage:pause', shell);
            setOverride(takeover);
            // Let the takeover load its first item, which starts playback
            await vi.advanceTimersByTimeAsync(1000);
            spectator.detectChanges();

            expect(players()).toHaveLength(2);
            expect(players().map((player) => player.state())).toEqual([
                'PAUSED',
                'PAUSED',
            ]);
        });

        it('should keep the background paused when a takeover ends while paused', () => {
            setOverride(takeover);
            post('signage:pause', shell);
            setOverride([]);

            expect(players()).toHaveLength(1);
            expect(player_state()).toBe('PAUSED');

            post('signage:resume', shell);
            expect(player_state()).toBe('PLAYING');
        });

        it('should only resume the takeover while one is playing', () => {
            setOverride(takeover);
            post('signage:pause', shell);
            post('signage:resume', shell);

            expect(players().map((player) => player.state())).toEqual([
                'PAUSED',
                'PLAYING',
            ]);
        });

        it('should ignore commands from any other window', () => {
            const content_frame = document.createElement('iframe');
            document.body.appendChild(content_frame);

            post('signage:pause', content_frame.contentWindow as Window);
            post('signage:pause', window);

            expect(player_state()).toBe('PLAYING');
            content_frame.remove();
        });
    });

    /** Show `playlist` as a takeover, and return the background and takeover players */
    const showTakeover = (playlist: Partial<MediaPlayerItem>[]) => {
        signage_service.override_playlist.set({ ends_at: 0, playlist });
        spectator.detectChanges();
        const players = spectator.queryAll(MediaPlayerComponent);
        expect(players).toHaveLength(2);
        return players;
    };
    const image = (id: string, playlist: string) =>
        ({
            id,
            playlist,
            type: 'image',
            getURL: async () => `https://media.test/${id}.png`,
        }) satisfies Partial<MediaPlayerItem>;

    it('should end a one-shot override when the last item that can still play has played', () => {
        build_component();
        const [, takeover] = showTakeover([
            image('media-a', 'playlist-a'),
            {
                ...image('media-b', 'playlist-b'),
                // Expired, so the player skips it
                valid_until: Math.floor(Date.now() / 1000) - 60,
            },
        ]);

        takeover.event.emit({ type: 'playlist_through', ref_id: 'playlist-a' });

        expect(signage_service.clearPlaylistOverride).toHaveBeenCalled();
    });

    it('should not end an override when the background playlist plays through', () => {
        build_component();
        const [background] = showTakeover([image('override-1', 'playlist-1')]);
        const event = {
            type: 'playlist_through',
            ref_id: 'playlist-1',
        } as const;

        background.event.emit(event);

        expect(signage_service.clearPlaylistOverride).not.toHaveBeenCalled();
        expect(signage_service.storeMetricEvent).toHaveBeenCalledWith(event);
    });

    describe('watchdog visibility', () => {
        let overlay: HTMLElement | undefined;

        beforeEach(() => {
            vi.useFakeTimers();
            resetWatchdog();
        });

        afterEach(() => {
            overlay?.remove();
            overlay = undefined;
            resetWatchdog();
        });

        it('should report content as visible while nothing covers it', () => {
            build_component();

            vi.advanceTimersByTime(1000);

            expect(watchdogState().booted).toBe(true);
        });

        it('should not report content as visible behind the loading overlay', () => {
            // A player stuck behind the overlay must look stalled to the
            // watchdog, even though its timers keep running.
            overlay = document.createElement('global-loading');
            overlay.innerHTML = '<div loader></div>';
            document.body.appendChild(overlay);
            build_component();

            vi.advanceTimersByTime(5000);

            expect(watchdogState().booted).toBe(false);
        });
    });

    describe('application update reloads', () => {
        let reload: ReturnType<typeof vi.fn>;
        let location_descriptor: PropertyDescriptor | undefined;

        const player = () =>
            spectator.query(MediaPlayerComponent) as MediaPlayerComponent;

        beforeEach(() => {
            vi.useFakeTimers();
            clearCacheCheck();
            // Mock mode is online, which lets the reload go ahead
            startMockPlaceClient();
            reload = vi.fn();
            location_descriptor = Object.getOwnPropertyDescriptor(
                globalThis,
                'location',
            );
            Object.defineProperty(globalThis, 'location', {
                configurable: true,
                value: { reload },
            });
            build_component();
        });

        afterEach(() => {
            clearCacheCheck();
            if (location_descriptor) {
                Object.defineProperty(
                    globalThis,
                    'location',
                    location_descriptor,
                );
            }
        });

        it('should hold an update back until the player finishes its item', () => {
            const mid_play = vi
                .spyOn(player(), 'isMidPlayThroughItem')
                .mockReturnValue(true);

            reloadForNewVersion();
            vi.advanceTimersByTime(60_000);
            expect(reload).not.toHaveBeenCalled();

            mid_play.mockReturnValue(false);
            vi.advanceTimersByTime(5_000);

            expect(reload).toHaveBeenCalledTimes(1);
        });

        it('should stop holding updates back once it is destroyed', () => {
            vi.spyOn(player(), 'isMidPlayThroughItem').mockReturnValue(true);

            spectator.fixture.destroy();
            reloadForNewVersion();

            expect(reload).toHaveBeenCalledTimes(1);
        });
    });

    it('should publish the state of each player for console diagnostics', () => {
        build_component();
        signage_service.override_playlist.set({
            ends_at: 0,
            playlist: [
                {
                    id: 'takeover-1',
                    playlist: 'playlist-1',
                    type: 'image',
                    getURL: async () => 'https://media.test/takeover.png',
                },
            ],
        });
        spectator.detectChanges();

        const state = JSON.parse(window.signage?.json() || '{}');

        expect(state.display_id).toBe('display-1');
        expect(state.players.map((_: { role: string }) => _.role)).toEqual([
            'background',
            'takeover',
        ]);

        window.signage?.poll();
        expect(signage_service.refresh).toHaveBeenCalledTimes(1);

        spectator.fixture.destroy();
        expect(window.signage).toBeUndefined();
    });

    describe('video walls', () => {
        const sync = {
            zone_id: 'zone-wall',
            layout: ['11'],
            index: 0,
            column: 0,
            row: 0,
            columns: 2,
            rows: 1,
            effective_at: 1_000,
        };

        it('keeps a regular display on the media players', () => {
            build_component();
            spectator.detectChanges();

            expect(spectator.query('media-player')).toBeTruthy();
            expect(spectator.query('synced-player')).toBeNull();
        });

        it('plays a video wall display in step with its wall', () => {
            signage_service.sync.set(sync);
            signage_service.override_playlist.set({
                ends_at: 0,
                playlist: [{ id: 'takeover' }],
            });
            build_component();
            spectator.detectChanges();

            expect(spectator.query('synced-player')).toBeTruthy();
            // The synced player also plays the takeover, in step
            expect(spectator.query('media-player')).toBeNull();
        });

        it('clears a single-pass takeover once the wall has played it', () => {
            signage_service.sync.set(sync);
            build_component();
            spectator.detectChanges();

            spectator.triggerEventHandler(
                'synced-player',
                'override_done',
                undefined,
            );

            expect(signage_service.clearPlaylistOverride).toHaveBeenCalled();
        });
    });
});
