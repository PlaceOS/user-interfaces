import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { mockData, startMockPlaceClient } from '@placeos/common/tests';
import { signage, signage_plugins, SignagePlugin } from '@placeos/ts-client';
import {
    MediaAnimation,
    mockFetch,
    mockPage,
    mockReply,
    mockSystem,
    registerSystem,
} from '@placeos/ts-client/compat';
import { MockProvider } from 'ng-mocks';

import { MediaCacheService } from '../app/media-cache.service';
import {
    isMediaValid,
    setMockTime,
    setTimeSource,
    time,
} from '../app/media-helpers';
import { SignageService } from '../app/signage.service';
import { localNow, sync_clock, SYNC_MAX_SAMPLE_AGE } from '../app/sync-clock';
import { seededOrder } from '../app/sync-timeline';

/**
 * Flush the microtask queue so the async display load (and its downstream
 * media-cache sync / schedule checks) settle. Fake timers do not auto-flush
 * promises, so several rounds are awaited to cover the chained awaits,
 * including the read of the response body.
 */
const flush = async () => {
    for (let i = 0; i < 40; i++) await Promise.resolve();
};

vi.mock('@placeos/ts-client', { spy: true });
// Mock mode sends the requests of `placeFetch` through `mockFetch`
vi.mock('@placeos/ts-client/compat', { spy: true });

/**
 * Body of the display details reply, from the display ID, the query and the
 * request options with lowercase header names. A rejection with a `Response`
 * is that reply, such as a 304.
 */
const show_display =
    vi.fn<
        (
            id: string,
            query: Record<string, boolean | string>,
            init: RequestInit,
        ) => Promise<unknown>
    >();
/** Headers of the display details reply, from the request path */
const response_headers = vi.fn<(path: string) => Record<string, string>>();

/** `mockFetch` for `GET /api/engine/v2/signage/{system_id}` */
async function fetchDisplay(path: string, init: RequestInit) {
    const url = new URL(path, 'http://localhost');
    const id = decodeURIComponent(
        url.pathname.replace('/api/engine/v2/signage/', ''),
    );
    const query = Object.fromEntries(
        [...url.searchParams].map(([key, value]) => [
            key,
            key === 'preview' ? value === 'true' : value,
        ]),
    );
    try {
        const body = await show_display(id, query, {
            headers: Object.fromEntries(new Headers(init.headers)),
            cache: init.cache,
        });
        return new Response(JSON.stringify(body ?? null), {
            headers: response_headers(path),
        });
    } catch (e) {
        if (e instanceof Response) return e;
        throw e;
    }
}

describe('SignageService', () => {
    let spectator: SpectatorService<SignageService>;
    let media_cache: any;

    const create_service = createServiceFactory({
        service: SignageService,
        providers: [MockProvider(MediaCacheService)],
    });

    const create_display = (overrides: Record<string, any> = {}) => ({
        id: 'display-1',
        zones: ['zone-1'],
        playlist_mappings: {
            'display-1': ['base-playlist', 'scheduled-playlist'],
            'zone-1': ['zone-playlist'],
            'trig-fire': ['trigger-playlist'],
        },
        playlist_config: {
            'base-playlist': [
                {
                    id: 'base-playlist',
                    name: 'Base Playlist',
                    enabled: true,
                    default_animation: MediaAnimation.Cut,
                    default_duration: 15000,
                },
                ['media-1'],
            ],
            'zone-playlist': [
                {
                    id: 'zone-playlist',
                    name: 'Zone Playlist',
                    enabled: true,
                    default_animation: MediaAnimation.Cut,
                    default_duration: 20000,
                },
                ['media-2'],
            ],
            'scheduled-playlist': [
                {
                    id: 'scheduled-playlist',
                    name: 'Scheduled Playlist',
                    enabled: true,
                    default_animation: MediaAnimation.Cut,
                    default_duration: 10000,
                    schedules: [
                        {
                            play_at: Math.floor(Date.now() / 1000),
                            play_cron: '',
                            play_period: 10,
                            play_takeover: true,
                        },
                    ],
                },
                ['media-3'],
            ],
            'trigger-playlist': [
                {
                    id: 'trigger-playlist',
                    name: 'Trigger Playlist',
                    enabled: true,
                    default_animation: MediaAnimation.Cut,
                    default_duration: 5000,
                },
                ['media-4'],
            ],
            'random-playlist': [
                {
                    id: 'random-playlist',
                    name: 'Random Playlist',
                    enabled: true,
                    random: true,
                    default_animation: MediaAnimation.Cut,
                    default_duration: 5000,
                },
                ['media-5'],
            ],
        },
        playlist_media: [
            {
                id: 'media-1',
                name: 'Welcome',
                media_type: 'image',
                media_uri: '/media-1.jpg',
            },
            {
                id: 'media-2',
                name: 'Zone Video',
                media_type: 'video',
                media_uri: '/media-2.mp4',
            },
            {
                id: 'media-3',
                name: 'Scheduled Notice',
                media_type: 'image',
                media_uri: '/media-3.jpg',
            },
            {
                id: 'media-4',
                name: 'Triggered Notice',
                media_type: 'webpage',
                media_uri: 'https://example.com',
            },
            {
                id: 'media-5',
                name: 'Random Notice',
                media_type: 'image',
                media_uri: '/media-5.jpg',
            },
        ],
        plugins: [],
        ...overrides,
    });

    /** A display whose `scheduled-playlist` uses the given schedules and media */
    const display_with_schedules = (
        schedules: Record<string, unknown>[],
        media = ['media-3'],
        playlist: Record<string, unknown> = {},
    ) =>
        create_display({
            playlist_config: {
                ...create_display().playlist_config,
                'scheduled-playlist': [
                    {
                        id: 'scheduled-playlist',
                        name: 'Scheduled Playlist',
                        enabled: true,
                        default_animation: MediaAnimation.Cut,
                        default_duration: 15000,
                        schedules,
                        ...playlist,
                    },
                    media,
                ],
            },
        });

    beforeEach(() => {
        vi.useFakeTimers();
        localStorage.clear();
        media_cache = {
            availableFiles: vi.fn(() => ['/stale-file.jpg']),
            requestFilesToCache: vi.fn(() => Promise.resolve(false)),
            invalidateFile: vi.fn(() => Promise.resolve()),
            getFile: vi.fn(() => Promise.resolve(new File([], 'cached'))),
            fetchFile: vi.fn(() => Promise.resolve(null)),
            directURL: vi.fn((url: string) => url),
            cacheState: vi.fn(() => ({
                file_count: 2,
                cached_count: 1,
                total_bytes: 10,
                limit_bytes: 100,
                files: [],
            })),
        };
        show_display.mockReset();
        show_display.mockReturnValue(Promise.resolve(create_display()));
        response_headers.mockReset();
        response_headers.mockReturnValue({});
        startMockPlaceClient();
        vi.mocked(mockFetch).mockImplementation(fetchDisplay);
        registerSystem('display-1', { _TRIGGER_: [{ 'trig-fire': false }] });
        vi.mocked(signage_plugins.query).mockResolvedValue(
            mockPage({ data: [] }),
        );
        vi.mocked(signage.updateMetrics).mockResolvedValue(mockReply(''));
        spectator = create_service({
            providers: [MockProvider(MediaCacheService, media_cache)],
        });
    });

    afterEach(() => {
        if (spectator?.service) spectator.service.ngOnDestroy();
        setMockTime(0);
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it('converts API animation indexes before items reach the player', async () => {
        const display = create_display({
            playlist_mappings: { 'display-1': ['base-playlist'] },
            playlist_config: {
                'base-playlist': [
                    {
                        id: 'base-playlist',
                        enabled: true,
                        default_animation: 3,
                    },
                    ['media-1', 'media-2', 'media-3'],
                ],
            },
            playlist_media: [
                {
                    id: 'media-1',
                    name: 'Cut',
                    media_type: 'image',
                    animation: 1,
                },
                {
                    id: 'media-2',
                    name: 'Fade',
                    media_type: 'image',
                    animation: 2,
                },
                {
                    id: 'media-3',
                    name: 'Playlist default',
                    media_type: 'image',
                    animation: 0,
                },
            ],
        });
        show_display.mockResolvedValue(display);
        spectator.service.setDisplay('display-1');
        await flush();
        expect(
            spectator.service.playlist().find((item) => item.id === 'media-1')
                .animation,
        ).toBe(MediaAnimation.Cut);
        expect(
            spectator.service.playlist().find((item) => item.id === 'media-2')
                .animation,
        ).toBe(MediaAnimation.CrossFade);
        expect(
            spectator.service.playlist().find((item) => item.id === 'media-3')
                .animation,
        ).toBe(MediaAnimation.SlideTop);
    });

    it('should report scheduling and cache state for diagnostics', async () => {
        spectator.service.setDisplay('display-1');
        await flush();

        const state = spectator.service.diagnostics();

        expect(state.display_id).toBe('display-1');
        expect(state.poll.interval_ms).toBe(60_000);
        expect(state.poll.last_success).not.toBe('never');
        expect(state.poll.next_due).not.toBe('never');
        expect(state.active_media.map((_) => _.id)).toEqual([
            'media-1',
            'media-2',
        ]);
        expect(state.playlists.mapped).toContain('base-playlist');
        expect(state.playlists.takeover.media.map((_) => _.id)).toEqual([
            'media-3',
        ]);
        expect(state.media_cache.file_count).toBe(2);
    });

    it('should list upcoming schedules in playback order', async () => {
        vi.setSystemTime(new Date('2026-01-01T10:00:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': ['evening', 'morning'] },
                    playlist_config: {
                        evening: [
                            {
                                id: 'evening',
                                name: 'Evening',
                                enabled: true,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 18 * * *',
                                        play_period: 60,
                                    },
                                ],
                            },
                            ['media-1'],
                        ],
                        morning: [
                            {
                                id: 'morning',
                                name: 'Morning',
                                enabled: true,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 * * *',
                                        play_period: 0,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        const upcoming = spectator.service.diagnostics().upcoming_schedules;

        // 18:00 today comes before 06:00 tomorrow
        expect(upcoming.map((_) => _.playlist_id)).toEqual([
            'evening',
            'morning',
        ]);
        expect(upcoming[0].starts_at).toBe(
            new Date('2026-01-01T18:00:00').toISOString(),
        );
        expect(upcoming[1].starts_at).toBe(
            new Date('2026-01-02T06:00:00').toISOString(),
        );
        expect(upcoming[1].ends_at).toBe('single pass');
    });

    it.each([false, true])(
        'applies repeating masks to playback and templates, takeover=%s',
        async (play_takeover) => {
            const start = new Date(2026, 2, 2, 9).getTime();
            vi.setSystemTime(start);
            const schedule = {
                play_cron: '* * * * *',
                play_period: 10,
                play_takeover,
                valid_from: start / 1000,
                mask: '01',
            };
            const display = create_display({
                playlist_mappings: { 'display-1': ['scheduled-playlist'] },
                playlist_config: {
                    'scheduled-playlist': [
                        {
                            id: 'scheduled-playlist',
                            enabled: true,
                            schedules: [schedule],
                        },
                        ['media-3'],
                    ],
                },
                template_schedules: [
                    { template_id: 'masked-template', schedule },
                ],
            });
            show_display.mockResolvedValue(display);
            spectator.service.setDisplay('display-1');
            await flush();
            const playback = () =>
                play_takeover
                    ? spectator.service.override_playlist().playlist
                    : spectator.service.playlist();
            expect(playback()).toHaveLength(0);
            expect(spectator.service.active_templates()).toHaveLength(0);

            vi.advanceTimersByTime(60_000);
            await flush();
            expect(playback().map((item) => item.id)).toEqual(['media-3']);
            expect(
                spectator.service
                    .active_templates()
                    .map((item) => item.template_id),
            ).toEqual(['masked-template']);

            vi.advanceTimersByTime(60_000);
            await flush();
            expect(playback()).toHaveLength(0);
            expect(spectator.service.active_templates()).toHaveLength(0);
        },
    );

    it.each(['0', '01', 'invalid'])(
        'excludes masked one-off runs from playback, cache and upcoming schedules: %s',
        async (mask) => {
            const start = new Date(2026, 2, 2, 9).getTime();
            vi.setSystemTime(start);
            const schedule = {
                play_at: start / 1000 + 60,
                play_period: 10,
                valid_from: start / 1000,
                mask,
            };
            const display = create_display({
                playlist_mappings: { 'display-1': ['scheduled-playlist'] },
                playlist_config: {
                    'scheduled-playlist': [
                        {
                            id: 'scheduled-playlist',
                            enabled: true,
                            schedules: [schedule],
                        },
                        ['media-3'],
                    ],
                },
            });
            show_display.mockResolvedValue(display);
            spectator.service.setDisplay('display-1');
            await flush();
            expect(spectator.service.diagnostics().upcoming_schedules).toEqual(
                [],
            );
            expect(
                media_cache.requestFilesToCache.mock.calls.every(
                    ([urls]: [string[]]) => urls.length === 0,
                ),
            ).toBe(true);
            vi.advanceTimersByTime(60_000);
            await flush();
            expect(spectator.service.playlist()).toHaveLength(0);
            expect(spectator.service.override_playlist().playlist).toHaveLength(
                0,
            );
        },
    );

    it('plays a local one-off run at the wall-clock time of the display', async () => {
        vi.setSystemTime(new Date(2026, 11, 31, 23, 59, 30));
        const display = create_display({
            playlist_mappings: { 'display-1': ['scheduled-playlist'] },
            playlist_config: {
                'scheduled-playlist': [
                    {
                        id: 'scheduled-playlist',
                        enabled: true,
                        schedules: [
                            {
                                play_at_local: '2027-01-01T00:00:00',
                                // The fallback cron would be active now.
                                play_cron: '0 0 * * *',
                                play_period: 24 * 60,
                            },
                        ],
                    },
                    ['media-3'],
                ],
            },
        });
        show_display.mockResolvedValue(display);
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.playlist()).toHaveLength(0);
        expect(spectator.service.diagnostics().upcoming_schedules).toEqual([
            expect.objectContaining({
                play_at_local: '2027-01-01T00:00:00',
                starts_at: new Date(2027, 0, 1).toISOString(),
            }),
        ]);

        vi.advanceTimersByTime(60_000);
        await flush();
        expect(spectator.service.playlist().map((item) => item.id)).toEqual([
            'media-3',
        ]);
    });

    it('ignores an invalid local one-off run and does not use the fallback cron', async () => {
        vi.setSystemTime(new Date(2027, 0, 1, 0, 0, 30));
        const display = create_display({
            playlist_mappings: { 'display-1': ['scheduled-playlist'] },
            playlist_config: {
                'scheduled-playlist': [
                    {
                        id: 'scheduled-playlist',
                        enabled: true,
                        schedules: [
                            {
                                play_at_local: '2027-01-01T00:00:00Z',
                                play_cron: '0 0 * * *',
                                play_period: 24 * 60,
                            },
                        ],
                    },
                    ['media-3'],
                ],
            },
        });
        show_display.mockResolvedValue(display);
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.playlist()).toHaveLength(0);
    });

    it('ignores a one-off run that starts before its schedule is valid', async () => {
        const now = new Date(2026, 2, 2, 9).getTime();
        vi.setSystemTime(now);
        show_display.mockResolvedValue(
            display_with_schedules([
                {
                    play_at: now / 1000 - 60,
                    play_period: 60,
                    valid_from: now / 1000,
                },
            ]),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.playlist().map((item) => item.id)).toEqual([
            'media-1',
            'media-2',
        ]);
    });

    it('keeps playing other playlists when a schedule has a malformed cron', async () => {
        show_display.mockResolvedValue(
            display_with_schedules([{ play_cron: '0 9 * *', play_period: 60 }]),
        );

        spectator.service.setDisplay('display-1');
        await flush();
        vi.advanceTimersByTime(15_000);
        await flush();

        expect(spectator.service.playlist().map((item) => item.id)).toEqual([
            'media-1',
            'media-2',
        ]);
        expect(spectator.service.diagnostics().upcoming_schedules).toEqual([]);
    });

    it('should stop normal playlist playback when its schedule expires', async () => {
        const now = new Date('2026-01-01T10:00:00Z');
        vi.setSystemTime(now);
        const valid_until = Math.floor((now.getTime() + 30_000) / 1000);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist', 'scheduled-playlist'],
                        'zone-1': [],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_duration: 10_000,
                                schedules: [
                                    {
                                        play_at: Math.floor(
                                            now.getTime() / 1000,
                                        ),
                                        play_period: 10,
                                        play_takeover: false,
                                        valid_until,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
            'media-3',
        ]);
        expect(
            spectator.service.playlist().find((_) => _.id === 'media-3')
                ?.valid_until,
        ).toBe(valid_until);

        vi.advanceTimersByTime(31_000);
        await flush();

        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
        ]);
    });

    it('should ignore an expired takeover schedule', async () => {
        const now = new Date('2026-01-01T10:00:00Z');
        vi.setSystemTime(now);
        const expired_at = Math.floor((now.getTime() - 1_000) / 1000);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['scheduled-playlist'],
                        'zone-1': [],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_duration: 10_000,
                                schedules: [
                                    {
                                        play_at: Math.floor(
                                            (now.getTime() - 60_000) / 1000,
                                        ),
                                        play_period: 10,
                                        play_takeover: true,
                                        valid_until: expired_at,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.override_playlist().playlist).toEqual([]);
    });

    it('should finish reloading when trigger binding fails', async () => {
        vi.spyOn(spectator.service as any, '_bindTriggers').mockImplementation(
            () => {
                throw new Error('module unavailable');
            },
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
            'media-2',
        ]);
        expect(media_cache.requestFilesToCache).toHaveBeenCalled();
        expect(
            spectator.service.override_playlist().playlist.map((_) => _.id),
        ).toEqual(['media-3']);
    });

    it('should retry the whole reload after a failure part way through', async () => {
        vi.spyOn(
            spectator.service as any,
            '_syncMediaCache',
        ).mockImplementationOnce(() => {
            throw new Error('cache sync exploded');
        });

        spectator.service.setDisplay('display-1');
        await flush();
        const parse = vi.spyOn(spectator.service as any, '_parseDisplay');

        // The payload has not changed, but the failed pass must not be recorded
        // as handled, so the next poll redoes the work rather than skipping it.
        vi.advanceTimersByTime(60_000);
        await flush();

        expect(parse).toHaveBeenCalled();
    });

    it('should back off media cache retries while downloads keep failing', async () => {
        media_cache.requestFilesToCache.mockResolvedValue(true);
        spectator.service.setDisplay('display-1');
        await flush();
        const service = spectator.service as any;
        service._cache_retry_attempt = 0;
        const timeout = vi.spyOn(service, 'timeout');
        const delays: number[] = [];

        for (let i = 0; i < 6; i++) {
            timeout.mockClear();
            await service._syncMediaCache(spectator.service.display());
            const call = timeout.mock.calls
                .filter(([name]) => name === 'retry_cache')
                .pop();
            delays.push(call?.[2] as number);
        }

        expect(delays).toEqual([
            15_000, 30_000, 60_000, 120_000, 240_000, 300_000,
        ]);
    });

    it('should schedule a retry when the media cache sync throws', async () => {
        media_cache.requestFilesToCache.mockRejectedValue(new Error('boom'));
        spectator.service.setDisplay('display-1');
        await flush();

        const service = spectator.service as any;
        expect(service._cache_retry_attempt).toBe(1);
        expect(service._media_sync_in_flight).toBe(false);
        expect(spectator.service.diagnostics().media_cache.sync_in_flight).toBe(
            false,
        );
    });

    it('should run a sync asked for during another once that one finishes', async () => {
        let finish: (failed: boolean) => void;
        media_cache.requestFilesToCache.mockImplementation(
            () => new Promise<boolean>((resolve) => (finish = resolve)),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(media_cache.requestFilesToCache).toHaveBeenCalledTimes(1);

        const service = spectator.service as any;
        service._syncMediaCache(spectator.service.display());
        await flush();
        expect(media_cache.requestFilesToCache).toHaveBeenCalledTimes(1);
        expect(spectator.service.diagnostics().media_cache.sync_queued).toBe(
            true,
        );

        finish(false);
        await flush();

        expect(media_cache.requestFilesToCache).toHaveBeenCalledTimes(2);
    });

    it('should not let a lost media cache sync block later syncs', async () => {
        spectator.service.setDisplay('display-1');
        await flush();
        const service = spectator.service as any;
        media_cache.requestFilesToCache.mockClear();
        service._media_sync_in_flight = true;
        service._media_sync_started = Date.now() - 31 * 60 * 1000;

        await service._syncMediaCache(spectator.service.display());

        expect(media_cache.requestFilesToCache).toHaveBeenCalledTimes(1);
        expect(service._media_sync_in_flight).toBe(false);
    });

    it('should reset the media cache backoff once downloads succeed', async () => {
        media_cache.requestFilesToCache.mockResolvedValue(true);
        spectator.service.setDisplay('display-1');
        await flush();
        expect((spectator.service as any)._cache_retry_attempt).toBe(1);

        media_cache.requestFilesToCache.mockResolvedValue(false);
        await (spectator.service as any)._syncMediaCache(
            spectator.service.display(),
        );

        expect((spectator.service as any)._cache_retry_attempt).toBe(0);
    });

    it('should order defaults before active schedules by start and creation time', async () => {
        const now = new Date('2026-01-01T10:30:00Z');
        vi.setSystemTime(now);
        const play_at = (minutes_ago: number) =>
            Math.floor((now.getTime() - minutes_ago * 60_000) / 1000);
        show_display.mockResolvedValue(
            create_display({
                template_schedules: [
                    {
                        template_id: 'template-default',
                        created_at: '2026-01-01T08:00:00Z',
                        schedule: null,
                    },
                    {
                        template_id: 'template-older-start',
                        created_at: '2026-01-01T09:00:00Z',
                        schedule: { play_at: play_at(30), play_period: 60 },
                    },
                    {
                        template_id: 'template-older-tie',
                        created_at: '2026-01-01T09:10:00Z',
                        schedule: { play_at: play_at(15), play_period: 60 },
                    },
                    {
                        template_id: 'template-latest-tie',
                        created_at: '2026-01-01T09:20:00Z',
                        schedule: { play_at: play_at(15), play_period: 60 },
                    },
                ],
            }),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(
            spectator.service
                .active_templates()
                .map((mapping) => mapping.template_id),
        ).toEqual([
            'template-default',
            'template-older-start',
            'template-older-tie',
            'template-latest-tie',
        ]);
    });

    it('should use the default template when no schedule is active', async () => {
        const now = new Date('2026-01-01T10:00:00Z');
        vi.setSystemTime(now);
        show_display.mockResolvedValue(
            create_display({
                template_schedules: [
                    {
                        template_id: 'template-default',
                        schedule: null,
                    },
                    {
                        template_id: 'template-future',
                        schedule: {
                            play_at: Math.floor(
                                (now.getTime() + 15_000) / 1000,
                            ),
                            play_period: 1,
                        },
                    },
                ],
            }),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.active_templates().at(-1)?.template_id).toBe(
            'template-default',
        );

        vi.advanceTimersByTime(15_000);
        await flush();

        expect(spectator.service.active_templates().at(-1)?.template_id).toBe(
            'template-future',
        );
    });

    it('should keep polling over a long idle period', async () => {
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': [] },
                    playlist_config: {},
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.playlist()).toHaveLength(0);
        show_display.mockClear();

        // Four hours, stepped at the schedule tick interval
        for (let i = 0; i < 4 * 60 * 4; i++) {
            vi.advanceTimersByTime(15_000);
            await Promise.resolve();
        }

        expect(show_display.mock.calls.length).toBe(4 * 60);
    });

    it('should keep polling after the display request fails', async () => {
        show_display.mockImplementation(() =>
            Promise.reject(new Error('backend unavailable')),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        show_display.mockClear();

        for (let i = 0; i < 3; i++) {
            vi.advanceTimersByTime(60_000);
            await flush();
        }

        expect(show_display.mock.calls.length).toBe(3);
    });

    it('should abandon a display request that never settles', async () => {
        localStorage.setItem(
            'PlaceOS.SIGNAGE.display_details.display-1',
            JSON.stringify(create_display()),
        );
        show_display.mockImplementation(() => new Promise(() => undefined));
        spectator.service.setDisplay('display-1');
        await flush();
        expect((spectator.service as any)._poll_in_flight).toBe(true);

        // Past the fetch timeout, but before the next poll would be due
        vi.advanceTimersByTime(35_000);
        await flush();

        expect((spectator.service as any)._poll_in_flight).toBe(false);
        // The abandoned request falls back to the last known display details
        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
            'media-2',
        ]);
    });

    it('should keep polling after the display request never settles', async () => {
        show_display.mockImplementation(() => new Promise(() => undefined));
        spectator.service.setDisplay('display-1');
        await flush();
        show_display.mockClear();

        for (let i = 0; i < 3; i++) {
            vi.advanceTimersByTime(60_000);
            await flush();
        }

        expect(show_display.mock.calls.length).toBe(3);
    });

    it('should recover the display once the backend comes back', async () => {
        show_display.mockImplementationOnce(() =>
            Promise.reject(new Error('backend unavailable')),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.playlist()).toHaveLength(0);

        vi.advanceTimersByTime(60_000);
        await flush();

        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
            'media-2',
        ]);
    });

    it('should rebuild the poll timer if it stops firing', async () => {
        spectator.service.setDisplay('display-1');
        await flush();
        // Simulate the interval being lost without the service knowing
        (spectator.service as any).clearInterval('poll');
        show_display.mockClear();

        vi.advanceTimersByTime(4 * 60_000);
        await flush();
        show_display.mockClear();
        vi.advanceTimersByTime(60_000);
        await flush();

        expect(show_display.mock.calls.length).toBe(1);
    });

    it('should only ask for a preview when debug is enabled', async () => {
        spectator.service.setDisplay('display-1');
        await flush();
        expect(show_display).toHaveBeenLastCalledWith(
            'display-1',
            {},
            { headers: {}, cache: 'no-store' },
        );

        spectator.service.debug.set(true);
        vi.advanceTimersByTime(60_000);
        await flush();

        expect(show_display).toHaveBeenLastCalledWith(
            'display-1',
            { preview: true },
            { headers: {}, cache: 'no-store' },
        );
    });

    it('should carry display validators across item-specific polls', async () => {
        const first_validators = {
            etag: '"display-v1"',
            'last-modified': 'Thu, 03 Sep 2026 01:02:03 GMT',
        };
        const next_validators = {
            etag: 'W/"display-v2"',
            'last-modified': 'Thu, 03 Sep 2026 01:03:04 GMT',
        };
        response_headers
            .mockReturnValueOnce(first_validators)
            .mockReturnValueOnce(next_validators);
        spectator.service.setDisplay('display-1');
        await flush();
        spectator.service.playing_id.set('media / 1');

        await (spectator.service as any)._reloadDisplay();
        await flush();

        expect(show_display).toHaveBeenLastCalledWith(
            'display-1',
            { item_id: 'media / 1' },
            {
                headers: {
                    'if-none-match': first_validators.etag,
                    'if-modified-since': first_validators['last-modified'],
                },
                cache: 'no-store',
            },
        );
        expect(response_headers).toHaveBeenLastCalledWith(
            expect.stringContaining(
                '/signage/display-1?item_id=media%20%2F%201',
            ),
        );

        localStorage.clear();
        spectator.service.playing_id.set('media-2');
        const parse = vi.spyOn(spectator.service as any, '_parseDisplay');
        show_display.mockRejectedValueOnce(new Response(null, { status: 304 }));

        await (spectator.service as any)._reloadDisplay();
        await flush();

        expect(show_display).toHaveBeenLastCalledWith(
            'display-1',
            { item_id: 'media-2' },
            {
                headers: {
                    'if-none-match': next_validators.etag,
                    'if-modified-since': next_validators['last-modified'],
                },
                cache: 'no-store',
            },
        );
        expect(parse).not.toHaveBeenCalled();
        expect(spectator.service.display()?.id).toBe('display-1');
    });

    it('should not send the validators of one display when fetching another', async () => {
        response_headers.mockReturnValue({
            etag: '"display-1-v1"',
            'last-modified': 'Thu, 03 Sep 2026 01:02:03 GMT',
        });
        spectator.service.setDisplay('display-1');
        await flush();

        spectator.service.setDisplay('display-2');
        await flush();

        // A 304 for display 2 would otherwise keep display 1 on screen
        expect(show_display).toHaveBeenLastCalledWith(
            'display-2',
            {},
            { headers: {}, cache: 'no-store' },
        );
    });

    it('should play a display saved by an earlier build while offline', async () => {
        localStorage.setItem(
            'PlaceOS.SIGNAGE.display_details',
            JSON.stringify(create_display()),
        );
        show_display.mockImplementation(() =>
            Promise.reject(new Error('backend unavailable')),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.display()?.id).toBe('display-1');
    });

    it('should not play a display saved by an earlier build for another display', async () => {
        localStorage.setItem(
            'PlaceOS.SIGNAGE.display_details',
            JSON.stringify(create_display()),
        );
        show_display.mockImplementation(() =>
            Promise.reject(new Error('backend unavailable')),
        );

        spectator.service.setDisplay('display-2');
        await flush();

        expect(spectator.service.display()?.id).not.toBe('display-1');
        expect(spectator.service.playlist()).toEqual([]);
    });

    it('should not reload the display when the payload is unchanged', async () => {
        const display = create_display();
        show_display.mockImplementation(() => Promise.resolve(display));
        spectator.service.setDisplay('display-1');
        await flush();
        media_cache.requestFilesToCache.mockClear();
        const parse = vi.spyOn(spectator.service as any, '_parseDisplay');

        await (spectator.service as any)._reloadDisplay();
        await flush();

        expect(parse).not.toHaveBeenCalled();
        expect(media_cache.requestFilesToCache).not.toHaveBeenCalled();
    });

    it('should map base and zone playlists into the active media playlist', async () => {
        spectator.service.setDisplay('display-1');
        await flush();
        const playlist = spectator.service.playlist();

        expect(playlist.map((_) => _.id)).toEqual(['media-1', 'media-2']);
        expect(media_cache.availableFiles).toHaveBeenCalledWith('display-1');
        expect(media_cache.requestFilesToCache).toHaveBeenCalled();
        const cache_call = media_cache.requestFilesToCache.mock.calls.find(
            ([urls]) => urls.length,
        );
        expect(cache_call?.[0]).toEqual([
            '/media-1.jpg',
            '/media-2.mp4',
            '/media-3.jpg',
        ]);
        expect(cache_call?.[1]).toBe('display-1');
        expect(cache_call?.[2]).toEqual({ prune_other_owners: true });
        expect(media_cache.invalidateFile).toHaveBeenCalledWith(
            '/stale-file.jpg',
            'display-1',
        );
    });

    it('should cache media for playlists scheduled later in the day', async () => {
        vi.setSystemTime(new Date('2026-01-01T22:00:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': ['morning-playlist'] },
                    playlist_config: {
                        'morning-playlist': [
                            {
                                id: 'morning-playlist',
                                name: 'Morning Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 * * *',
                                        play_period: 12 * 60,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.playlist()).toHaveLength(0);
        const cache_call = media_cache.requestFilesToCache.mock.calls.find(
            ([urls]) => urls.length,
        );
        expect(cache_call?.[0]).toEqual(['/media-3.jpg']);
    });

    it('should cache media once a schedule comes into look-ahead range', async () => {
        vi.setSystemTime(new Date('2026-01-01T00:00:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': ['monthly-playlist'] },
                    playlist_config: {
                        'monthly-playlist': [
                            {
                                id: 'monthly-playlist',
                                name: 'Monthly Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 3 * *',
                                        play_period: 12 * 60,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        // Over 24 hours out, so nothing is downloaded yet
        expect(
            media_cache.requestFilesToCache.mock.calls.find(
                ([urls]) => urls.length,
            ),
        ).toBeUndefined();

        // Move to within the look-ahead window and let the schedule tick run
        vi.setSystemTime(new Date('2026-01-02T12:00:00'));
        vi.advanceTimersByTime(15_000);
        await flush();

        const cache_call = media_cache.requestFilesToCache.mock.calls.find(
            ([urls]) => urls.length,
        );
        expect(cache_call?.[0]).toEqual(['/media-3.jpg']);
    });

    it('should release cached media once a schedule has finished', async () => {
        const now = new Date('2026-01-01T10:00:00');
        vi.setSystemTime(now);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist', 'one-off-playlist'],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'one-off-playlist': [
                            {
                                id: 'one-off-playlist',
                                name: 'One Off Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                                schedules: [
                                    {
                                        play_at: Math.floor(
                                            now.getTime() / 1000,
                                        ),
                                        play_cron: '',
                                        play_period: 1,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(
            media_cache.requestFilesToCache.mock.calls.find(
                ([urls]) => urls.length,
            )?.[0],
        ).toEqual(['/media-1.jpg', '/media-3.jpg']);
        media_cache.requestFilesToCache.mockClear();

        vi.setSystemTime(new Date('2026-01-01T10:02:00'));
        vi.advanceTimersByTime(15_000);
        await flush();

        const cache_call = media_cache.requestFilesToCache.mock.calls.find(
            ([urls]) => urls.length,
        );
        expect(cache_call?.[0]).toEqual(['/media-1.jpg']);
    });

    it('should not re-sync the media cache while the media set is unchanged', async () => {
        spectator.service.setDisplay('display-1');
        await flush();
        media_cache.requestFilesToCache.mockClear();

        vi.advanceTimersByTime(15_000);
        await flush();

        expect(media_cache.requestFilesToCache).not.toHaveBeenCalled();
    });

    it('should not re-sync the media cache for playlists that play in random order', async () => {
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': ['random-playlist'] },
                    playlist_config: {
                        'random-playlist': [
                            {
                                id: 'random-playlist',
                                name: 'Random Playlist',
                                enabled: true,
                                random: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 5000,
                            },
                            ['media-1', 'media-2', 'media-5'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        media_cache.requestFilesToCache.mockClear();

        // Three ticks, staying under the one minute display poll so only the
        // schedule tick can trigger a sync. A stable three item playlist
        // shuffles back into the same order roughly one time in six.
        for (let i = 0; i < 3; i++) {
            vi.advanceTimersByTime(15_000);
            await flush();
        }

        expect(media_cache.requestFilesToCache).not.toHaveBeenCalled();
    });

    it('should keep the order of a random playlist across schedule ticks', async () => {
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': ['random-playlist'] },
                    playlist_config: {
                        'random-playlist': [
                            {
                                ...create_display().playlist_config[
                                    'random-playlist'
                                ][0],
                            },
                            ['media-1', 'media-2', 'media-3', 'media-5'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const order = spectator.service.playlist().map((_) => _.id);

        // A reshuffle on each tick keeps four items in the same order across
        // four ticks about once in 330,000 runs.
        for (let i = 0; i < 4; i++) {
            vi.advanceTimersByTime(15_000);
            await flush();
            expect(spectator.service.playlist().map((_) => _.id)).toEqual(
                order,
            );
        }
        expect([...order].sort()).toEqual([
            'media-1',
            'media-2',
            'media-3',
            'media-5',
        ]);
    });

    it('should shuffle a random playlist again when its media changes', async () => {
        const random_display = (media: string[]) =>
            create_display({
                playlist_mappings: { 'display-1': ['random-playlist'] },
                playlist_config: {
                    'random-playlist': [
                        create_display().playlist_config['random-playlist'][0],
                        media,
                    ],
                },
            });
        const ids = () => spectator.service.playlist().map((_) => _?.id);
        // Always swapping with the first item turns [0, 1, 2] into [1, 2, 0]
        const random = vi.spyOn(Math, 'random').mockReturnValue(0);
        show_display.mockResolvedValue(
            random_display(['media-1', 'media-2', 'media-3']),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(ids()).toEqual(['media-2', 'media-3', 'media-1']);

        // Never swapping keeps [0, 1, 2]. The old order would give
        // media-5, media-3, media-1.
        random.mockReturnValue(0.99);
        show_display.mockResolvedValue(
            random_display(['media-1', 'media-5', 'media-3']),
        );
        vi.advanceTimersByTime(60_000);
        await flush();

        expect(ids()).toEqual(['media-1', 'media-5', 'media-3']);
    });

    it('should play an item for its own time, else its video length, else the playlist default', async () => {
        show_display.mockResolvedValue(
            create_display({
                playlist_mappings: {
                    'display-1': ['base-playlist', 'plain-playlist'],
                },
                playlist_config: {
                    'base-playlist': [
                        {
                            id: 'base-playlist',
                            enabled: true,
                            default_duration: 20_000,
                        },
                        ['timed', 'video', 'default'],
                    ],
                    'plain-playlist': [
                        { id: 'plain-playlist', enabled: true },
                        ['fallback'],
                    ],
                },
                playlist_media: [
                    {
                        id: 'timed',
                        media_type: 'video',
                        play_time: 5_000,
                        video_length: 9_000,
                    },
                    { id: 'video', media_type: 'video', video_length: 8_000 },
                    { id: 'default', media_type: 'image' },
                    { id: 'fallback', media_type: 'image' },
                ],
            }),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        expect(
            Object.fromEntries(
                spectator.service.playlist().map((_) => [_.id, _.duration]),
            ),
        ).toEqual({
            timed: 5_000,
            video: 8_000,
            default: 20_000,
            fallback: 15_000,
        });
    });

    it('should leave a disabled playlist out of normal playback', async () => {
        const display = create_display();
        display.playlist_config['base-playlist'][0] = {
            ...display.playlist_config['base-playlist'][0],
            enabled: false,
        };
        show_display.mockResolvedValue(display);
        spectator.service.setDisplay('display-1');
        await flush();

        const ids = spectator.service.playlist().map((_) => _.id);
        expect(ids).not.toContain('media-1');
        expect(ids).toContain('media-2');
    });

    it('should not cache media for playlists scheduled beyond the look-ahead', async () => {
        vi.setSystemTime(new Date('2026-01-01T22:00:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': ['monthly-playlist'] },
                    playlist_config: {
                        'monthly-playlist': [
                            {
                                id: 'monthly-playlist',
                                name: 'Monthly Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 15 * *',
                                        play_period: 12 * 60,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        const cache_call = media_cache.requestFilesToCache.mock.calls.find(
            ([urls]) => urls.length,
        );
        expect(cache_call).toBeUndefined();
    });

    it('should rank active media ahead of look-ahead media for cache eviction', async () => {
        vi.setSystemTime(new Date('2026-01-01T22:00:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist', 'morning-playlist'],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'morning-playlist': [
                            {
                                id: 'morning-playlist',
                                name: 'Morning Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 * * *',
                                        play_period: 12 * 60,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        const cache_call = media_cache.requestFilesToCache.mock.calls.find(
            ([urls]) => urls.length,
        );
        expect(cache_call?.[0]).toEqual(['/media-1.jpg', '/media-3.jpg']);
    });

    it('should request media that is missing from the cache when resolving its URL', async () => {
        const object_url = vi.fn(() => 'blob:recovered');
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: object_url,
        });
        media_cache.getFile.mockRejectedValue(
            new Error('Unable to find file with URL'),
        );
        media_cache.fetchFile.mockResolvedValue(new File([], 'recovered'));
        spectator.service.setDisplay('display-1');
        await flush();
        const [item] = spectator.service.playlist();

        const url = await item.getURL();

        expect(media_cache.fetchFile).toHaveBeenCalledWith(
            '/media-1.jpg',
            'display-1',
            expect.any(Number),
        );
        expect(url).toBe('blob:recovered');
    });

    it('should play media from the server when the cache cannot supply it', async () => {
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: vi.fn(() => 'blob:never'),
        });
        media_cache.getFile.mockRejectedValue(new Error('Cache DB not ready'));
        media_cache.fetchFile.mockRejectedValue(
            new Error('Cache DB not ready'),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const [item] = spectator.service.playlist();

        const url = await item.getURL();

        expect(url).toBe('/media-1.jpg');
        expect(media_cache.directURL).toHaveBeenCalledWith('/media-1.jpg');
        expect(URL.createObjectURL).not.toHaveBeenCalled();
    });

    it('should not wait on the cache indefinitely when resolving a URL', async () => {
        media_cache.getFile.mockResolvedValue(null);
        spectator.service.setDisplay('display-1');
        await flush();
        const [item] = spectator.service.playlist();

        await item.getURL();

        expect(media_cache.getFile).toHaveBeenCalledWith(
            '/media-1.jpg',
            expect.any(Number),
        );
        const [, wait_ms] = media_cache.getFile.mock.calls.at(-1);
        expect(wait_ms).toBeLessThan(30_000);
    });

    it('should rate limit recovery downloads for the same media file', async () => {
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: vi.fn(() => 'blob:recovered'),
        });
        media_cache.getFile.mockRejectedValue(
            new Error('Unable to find file with URL'),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const [item] = spectator.service.playlist();

        expect(await item.getURL()).toBe('/media-1.jpg');
        expect(await item.getURL()).toBe('/media-1.jpg');
        expect(await item.getURL()).toBe('/media-1.jpg');

        expect(media_cache.fetchFile).toHaveBeenCalledTimes(1);
    });

    it('should retry a recovery download after the rate limit has passed', async () => {
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: vi.fn(() => 'blob:recovered'),
        });
        media_cache.getFile.mockRejectedValue(
            new Error('Unable to find file with URL'),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const [item] = spectator.service.playlist();
        await item.getURL();

        vi.advanceTimersByTime(15_000);
        await item.getURL();

        expect(media_cache.fetchFile).toHaveBeenCalledTimes(2);
    });

    it('should play a playlist scheduled for the morning after an empty night', async () => {
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: vi.fn(() => 'blob:morning'),
        });
        vi.setSystemTime(new Date('2026-01-01T22:00:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: { 'display-1': ['morning-playlist'] },
                    playlist_config: {
                        'morning-playlist': [
                            {
                                id: 'morning-playlist',
                                name: 'Morning Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 * * *',
                                        play_period: 12 * 60,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        // Nothing plays overnight, but the morning media is already downloaded
        expect(spectator.service.playlist()).toHaveLength(0);
        expect(
            media_cache.requestFilesToCache.mock.calls.find(
                ([urls]) => urls.length,
            )?.[0],
        ).toEqual(['/media-3.jpg']);

        vi.setSystemTime(new Date('2026-01-02T06:00:02'));
        vi.advanceTimersByTime(15_000);
        await flush();
        const playlist = spectator.service.playlist();

        expect(playlist.map((_) => _.id)).toEqual(['media-3']);
        expect(playlist[0].valid_from * 1000).toBe(
            new Date('2026-01-02T06:00:00').getTime(),
        );
        expect(playlist[0].valid_until * 1000).toBe(
            new Date('2026-01-02T18:00:00').getTime(),
        );
        await expect(playlist[0].getURL()).resolves.toBe('blob:morning');
    });

    describe('trigger playlists', () => {
        const override_ids = () =>
            spectator.service.override_playlist().playlist.map((_) => _.id);

        /** Set the trigger and let the mock socket send the new value */
        const emit = async (value: boolean) => {
            mockSystem('display-1')['_TRIGGER_'][0]['trig-fire'] = value;
            await vi.advanceTimersByTimeAsync(1);
        };

        it('should take over only when a trigger value turns true', async () => {
            // Held true when the display binds, so it must not replay
            registerSystem('display-1', {
                _TRIGGER_: [{ 'trig-fire': true }],
            });
            show_display.mockResolvedValue(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist'],
                        'trig-fire': ['trigger-playlist'],
                    },
                }),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            await vi.advanceTimersByTimeAsync(1);
            expect(override_ids()).toEqual([]);

            await emit(false);
            await flush();
            expect(override_ids()).toEqual([]);

            await emit(true);
            await flush();
            expect(override_ids()).toEqual(['media-4']);

            spectator.service.clearPlaylistOverride();
            await emit(true);
            await flush();
            expect(override_ids()).toEqual([]);
        });

        it('should not replay a held trigger when the display config changes', async () => {
            const playlist_mappings = {
                'display-1': ['base-playlist'],
                'trig-fire': ['trigger-playlist'],
            };
            show_display.mockResolvedValue(
                create_display({ playlist_mappings }),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            await vi.advanceTimersByTimeAsync(1);
            await emit(true);
            await flush();
            expect(override_ids()).toEqual(['media-4']);
            spectator.service.clearPlaylistOverride();

            // The trigger stays true while the display config changes
            show_display.mockResolvedValue(
                create_display({ name: 'Renamed', playlist_mappings }),
            );
            await (spectator.service as any)._reloadDisplay();
            await flush();
            await vi.advanceTimersByTimeAsync(1);
            await flush();

            expect(spectator.service.display()?.name).toBe('Renamed');
            expect(override_ids()).toEqual([]);
        });

        it('should not interrupt a takeover that is already playing', async () => {
            spectator.service.setDisplay('display-1');
            await flush();
            expect(override_ids()).toEqual(['media-3']);

            await emit(true);
            await flush();

            expect(override_ids()).toEqual(['media-3']);
        });
    });

    it('should resolve plugin media URLs from the plugin catalogue', async () => {
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist'],
                        'zone-1': [],
                        'trig-fire': ['trigger-playlist'],
                    },
                    playlist_config: {
                        'base-playlist': [
                            {
                                id: 'base-playlist',
                                name: 'Base Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                            },
                            ['plugin-media'],
                        ],
                    },
                    playlist_media: [
                        {
                            id: 'plugin-media',
                            name: 'Weather Plugin',
                            media_type: 'plugin',
                            media_uri: '',
                            plugin_id: 'weather-plugin',
                            plugin_params: { theme: 'dark' },
                        },
                    ],
                    plugins: [],
                }),
            ),
        );
        vi.mocked(signage_plugins.query).mockResolvedValue(
            mockPage({
                data: [
                    mockData(SignagePlugin, {
                        id: 'weather-plugin',
                        name: 'Weather',
                        uri: '/plugins/weather/index.html',
                        defaults: { units: 'metric' },
                    }),
                ],
            }),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const [plugin_item] = spectator.service.playlist();

        expect(plugin_item.plugin?.uri).toBe('/plugins/weather/index.html');
        expect(plugin_item.plugin_params).toEqual({
            units: 'metric',
            theme: 'dark',
        });
        await expect(plugin_item.getURL()).resolves.toBe(
            '/plugins/weather/index.html',
        );
    });

    it('should track whether playlist or media validity controls the item window', async () => {
        const now = Date.UTC(2026, 0, 1, 10, 0, 0);
        setMockTime(now);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['playlist-source', 'media-source'],
                    },
                    playlist_config: {
                        'playlist-source': [
                            {
                                id: 'playlist-source',
                                name: 'Playlist Source',
                                enabled: true,
                                valid_from: Math.floor(
                                    (now + 60 * 60 * 1000) / 1000,
                                ),
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                            },
                            ['playlist-controlled-media'],
                        ],
                        'media-source': [
                            {
                                id: 'media-source',
                                name: 'Media Source',
                                enabled: true,
                                valid_from: Math.floor(
                                    (now + 60 * 60 * 1000) / 1000,
                                ),
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                            },
                            ['media-controlled-media'],
                        ],
                    },
                    playlist_media: [
                        {
                            id: 'playlist-controlled-media',
                            name: 'Playlist Controlled',
                            media_type: 'image',
                            media_uri: '/playlist-controlled.jpg',
                        },
                        {
                            id: 'media-controlled-media',
                            name: 'Media Controlled',
                            media_type: 'image',
                            media_uri: '/media-controlled.jpg',
                            valid_from: Math.floor(
                                (now + 2 * 60 * 60 * 1000) / 1000,
                            ),
                        },
                    ],
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const playlist = spectator.service.playlist();

        expect(
            playlist.find((_) => _.id === 'playlist-controlled-media')?.validity
                ?.valid_from_source,
        ).toBe('playlist');
        expect(
            playlist.find((_) => _.id === 'media-controlled-media')?.validity
                ?.valid_from_source,
        ).toBe('media');
    });

    it('should not allow embedded players to prune other display caches', async () => {
        vi.spyOn(
            spectator.service as any,
            '_isNestedPlayerWindow',
        ).mockReturnValue(true);

        spectator.service.setDisplay('display-1');
        await flush();

        const cache_call = media_cache.requestFilesToCache.mock.calls.find(
            ([urls]) => urls.length,
        );
        expect(cache_call?.[2]).toEqual({ prune_other_owners: false });
    });

    it('should not clear another display cache when display loading fails', async () => {
        localStorage.setItem(
            'PlaceOS.SIGNAGE.display_details.display-1',
            JSON.stringify(create_display()),
        );
        show_display.mockImplementation(() =>
            Promise.reject(new Error('display unavailable')),
        );
        spectator.service.setDisplay('display-2');
        await flush();
        const display = spectator.service.display();

        expect(display).toEqual(
            expect.objectContaining({
                playlist_media: [],
                plugins: [],
            }),
        );
        expect(
            JSON.parse(
                localStorage.getItem(
                    'PlaceOS.SIGNAGE.display_details.display-1',
                ) || '{}',
            ).id,
        ).toBe('display-1');
        expect(
            localStorage.getItem('PlaceOS.SIGNAGE.display_details.display-2'),
        ).toBeNull();
    });

    it('should not prune media cache when display loading has no matching fallback', async () => {
        show_display.mockImplementation(() =>
            Promise.reject(new Error('display unavailable')),
        );
        media_cache.availableFiles.mockClear();
        media_cache.requestFilesToCache.mockClear();
        media_cache.invalidateFile.mockClear();

        spectator.service.setDisplay('display-2');
        await flush();

        expect(media_cache.availableFiles).not.toHaveBeenCalled();
        expect(media_cache.requestFilesToCache).not.toHaveBeenCalled();
        expect(media_cache.invalidateFile).not.toHaveBeenCalled();
    });

    it('should apply a changed schedule when last modified is unchanged', async () => {
        const now = new Date('2026-01-01T10:05:00');
        vi.setSystemTime(now);
        const scheduled_display = (play_cron: string) =>
            create_display({
                playlist_mappings: {
                    'display-1': ['scheduled-playlist'],
                    'zone-1': [],
                    'trig-fire': ['trigger-playlist'],
                },
                playlist_config: {
                    ...create_display().playlist_config,
                    'scheduled-playlist': [
                        {
                            id: 'scheduled-playlist',
                            name: 'Scheduled Playlist',
                            enabled: true,
                            default_animation: MediaAnimation.Cut,
                            default_duration: 10000,
                            schedules: [
                                {
                                    play_at: 0,
                                    play_cron,
                                    play_period: 10,
                                    play_takeover: false,
                                },
                            ],
                        },
                        ['media-3'],
                    ],
                },
            });
        show_display
            .mockResolvedValueOnce(scheduled_display('0 9 * * *'))
            .mockResolvedValueOnce(scheduled_display('0 10 * * *'));
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.playlist()).toHaveLength(0);

        await (spectator.service as any)._reloadDisplay();
        await flush();

        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-3',
        ]);
        expect(show_display).toHaveBeenLastCalledWith(
            'display-1',
            expect.any(Object),
            { headers: {}, cache: 'no-store' },
        );
    });

    it('should not include signage media that embeds the same display', async () => {
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist'],
                        'zone-1': [],
                        'trig-fire': ['trigger-playlist'],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'base-playlist': [
                            {
                                id: 'base-playlist',
                                name: 'Base Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                            },
                            ['media-1', 'self-signage'],
                        ],
                    },
                    playlist_media: [
                        ...create_display().playlist_media,
                        {
                            id: 'self-signage',
                            name: 'Self Signage',
                            media_type: 'webpage',
                            media_uri: '/#/signage/display-1',
                        },
                    ],
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const playlist = spectator.service.playlist();

        expect(playlist.map((_) => _.id)).toEqual(['media-1']);
    });

    it('should not include signage media inside an embedded signage player', async () => {
        vi.spyOn(
            spectator.service as any,
            '_isNestedPlayerWindow',
        ).mockReturnValue(true);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist'],
                        'zone-1': [],
                        'trig-fire': ['trigger-playlist'],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'base-playlist': [
                            {
                                id: 'base-playlist',
                                name: 'Base Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 15000,
                            },
                            ['media-1', 'nested-signage'],
                        ],
                    },
                    playlist_media: [
                        ...create_display().playlist_media,
                        {
                            id: 'nested-signage',
                            name: 'Nested Signage',
                            media_type: 'webpage',
                            media_uri: '/#/signage/display-2',
                        },
                    ],
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const playlist = spectator.service.playlist();

        expect(playlist.map((_) => _.id)).toEqual(['media-1']);
    });

    it('should activate scheduled override playlists', async () => {
        spectator.service.setDisplay('display-1');
        await flush();

        const override_playlist = spectator.service.override_playlist();

        expect(override_playlist.playlist.map((_) => _.id)).toEqual([
            'media-3',
        ]);
        const [media] = override_playlist.playlist;
        expect(media.valid_from * 1000).toBeLessThanOrEqual(Date.now());
        expect(media.valid_until * 1000).toBeGreaterThan(Date.now());
        expect(override_playlist.ends_at).toBeGreaterThan(Date.now());
    });

    it('should clear a scheduled override removed from the display', async () => {
        show_display
            .mockResolvedValueOnce(create_display())
            .mockResolvedValueOnce(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist'],
                        'zone-1': ['zone-playlist'],
                        'trig-fire': ['trigger-playlist'],
                    },
                }),
            );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(
            spectator.service.override_playlist().playlist.map((_) => _.id),
        ).toEqual(['media-3']);

        await (spectator.service as any)._reloadDisplay();
        await flush();

        expect(spectator.service.override_playlist()).toEqual({
            playlist: [],
            ends_at: 0,
        });
    });

    it('should remove one takeover while keeping another active', async () => {
        const second_takeover = {
            id: 'second-takeover',
            name: 'Second Takeover',
            enabled: true,
            default_animation: MediaAnimation.Cut,
            default_duration: 10000,
            schedules: [
                {
                    play_at: Math.floor(Date.now() / 1000),
                    play_cron: '',
                    play_period: 10,
                    play_takeover: true,
                },
            ],
        };
        const display_with = (playlist_ids: string[]) =>
            create_display({
                playlist_mappings: {
                    'display-1': playlist_ids,
                    'zone-1': [],
                    'trig-fire': ['trigger-playlist'],
                },
                playlist_config: {
                    ...create_display().playlist_config,
                    'second-takeover': [second_takeover, ['media-5']],
                },
            });
        show_display
            .mockResolvedValueOnce(
                display_with(['scheduled-playlist', 'second-takeover']),
            )
            .mockResolvedValueOnce(display_with(['second-takeover']));
        spectator.service.setDisplay('display-1');
        await flush();
        expect(
            spectator.service.override_playlist().playlist.map((_) => _.id),
        ).toEqual(['media-3', 'media-5']);

        await (spectator.service as any)._reloadDisplay();
        await flush();

        expect(
            spectator.service.override_playlist().playlist.map((_) => _.id),
        ).toEqual(['media-5']);
    });

    it('should update non-takeover scheduled playlists on the schedule timer', async () => {
        const now = new Date('2026-01-01T10:00:00Z');
        vi.setSystemTime(now);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist', 'future-playlist'],
                        'zone-1': [],
                        'trig-fire': ['trigger-playlist'],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'future-playlist': [
                            {
                                id: 'future-playlist',
                                name: 'Future Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: Math.floor(
                                            (now.getTime() + 15_000) / 1000,
                                        ),
                                        play_cron: '',
                                        play_period: 1,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
        ]);

        vi.advanceTimersByTime(15_000);
        await flush();

        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
            'media-3',
        ]);
    });

    it('should update scheduled playlists quickly while debug time is fast-forwarding', async () => {
        const now = new Date('2026-01-01T10:00:00Z');
        vi.setSystemTime(now);
        setMockTime(now.getTime(), 64);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist', 'future-playlist'],
                        'zone-1': [],
                        'trig-fire': ['trigger-playlist'],
                    },
                    playlist_config: {
                        ...create_display().playlist_config,
                        'future-playlist': [
                            {
                                id: 'future-playlist',
                                name: 'Future Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: Math.floor(
                                            (now.getTime() + 15_000) / 1000,
                                        ),
                                        play_cron: '',
                                        play_period: 1,
                                        play_takeover: false,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
        ]);

        vi.advanceTimersByTime(250);
        await flush();

        expect(spectator.service.playlist().map((_) => _.id)).toEqual([
            'media-1',
            'media-3',
        ]);
    });

    it('should end late-detected scheduled overrides at the schedule end time', async () => {
        const starts_at = new Date('2026-01-01T10:00:00Z').getTime();
        vi.setSystemTime(starts_at + 5 * 60 * 1000);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: Math.floor(starts_at / 1000),
                                        play_cron: '',
                                        play_period: 10,
                                        play_takeover: true,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.override_playlist().ends_at).toBe(
            starts_at + 10 * 60 * 1000,
        );
    });

    it('should activate an in-progress cron takeover detected after it fired', async () => {
        const fired_at = new Date('2026-01-01T09:00:00');
        // Boot the display two hours into an eight-hour takeover window.
        vi.setSystemTime(fired_at.getTime() + 2 * 60 * 60 * 1000);
        const cron = `${fired_at.getMinutes()} ${fired_at.getHours()} * * *`;
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: cron,
                                        play_period: 8 * 60,
                                        play_takeover: true,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(
            spectator.service.override_playlist().playlist.map((_) => _.id),
        ).toEqual(['media-3']);
        expect(spectator.service.override_playlist().ends_at).toBe(
            fired_at.getTime() + 8 * 60 * 60 * 1000,
        );
    });

    it('should use the most recent cron run when several fall in the play period', async () => {
        // Fires every 6 hours and each run lasts 12 hours, so at 07:00 the
        // 06:00 run is the active one and it should end at 18:00.
        vi.setSystemTime(new Date('2026-01-01T07:00:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 */6 * * *',
                                        play_period: 12 * 60,
                                        play_takeover: true,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.override_playlist().ends_at).toBe(
            new Date('2026-01-01T18:00:00').getTime(),
        );
    });

    it('should not expire single-pass scheduled media with the trigger window', async () => {
        const fired_at = new Date('2026-01-01T06:00:00');
        vi.setSystemTime(fired_at.getTime() + 2000);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 * * *',
                                        play_period: 0,
                                        play_takeover: true,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );

        spectator.service.setDisplay('display-1');
        await flush();
        const [media] = spectator.service.override_playlist().playlist;

        expect(media?.id).toBe('media-3');
        expect(media.valid_until).toBe(0);
        expect(spectator.service.override_playlist().ends_at).toBe(0);
    });

    it('should still expire scheduled media at the end of a play period', async () => {
        const fired_at = new Date('2026-01-01T06:00:00');
        vi.setSystemTime(fired_at.getTime() + 2000);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: 0,
                                        play_cron: '0 6 * * *',
                                        play_period: 12 * 60,
                                        play_takeover: true,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );

        spectator.service.setDisplay('display-1');
        await flush();
        const [media] = spectator.service.override_playlist().playlist;

        expect(media.valid_until * 1000).toBe(
            fired_at.getTime() + 12 * 60 * 60 * 1000,
        );
    });

    it('should not retrigger completed single-pass scheduled overrides', async () => {
        const now = new Date('2026-01-01T10:00:00Z').getTime();
        vi.setSystemTime(now);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: Math.floor(now / 1000),
                                        play_cron: '',
                                        play_period: 0,
                                        play_takeover: true,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );

        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.override_playlist().playlist).toHaveLength(1);

        spectator.service.clearPlaylistOverride();
        vi.advanceTimersByTime(15_000);
        await flush();

        expect(spectator.service.override_playlist().playlist).toHaveLength(0);
    });

    it('should not treat background schedules of a takeover playlist as takeovers', async () => {
        const day = (time: string) => new Date(`2026-01-05T${time}`).getTime();
        vi.setSystemTime(day('12:02:00'));
        show_display.mockReturnValue(
            Promise.resolve(
                // Background first, so it is not picked just by coming first
                display_with_schedules([
                    { play_cron: '0 9 * * *', play_period: 8 * 60 },
                    {
                        play_cron: '0 12 * * *',
                        play_period: 10,
                        play_takeover: true,
                    },
                ]),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        const background = () =>
            spectator.service.playlist().find(({ id }) => id === 'media-3');

        const override = spectator.service.override_playlist();
        expect(override.ends_at).toBe(day('12:10:00'));
        expect(override.playlist[0].valid_until * 1000).toBe(day('12:10:00'));
        expect(background()?.valid_until * 1000).toBe(day('17:00:00'));
        const summary = () =>
            spectator.service
                .diagnostics()
                .playlists.active.find(({ id }) => id === 'scheduled-playlist');
        expect(summary()?.takeover).toBe(true);

        vi.advanceTimersByTime(13 * 60 * 1000);
        await flush();

        expect(spectator.service.override_playlist().playlist).toHaveLength(0);
        expect(background()?.valid_until * 1000).toBe(day('17:00:00'));
        expect(summary()?.takeover).toBe(false);
    });

    it('should play a single-pass takeover through after its trigger window', async () => {
        const fired_at = new Date('2026-01-05T06:00:00').getTime();
        vi.setSystemTime(fired_at + 2000);
        const media = [
            'media-1',
            'media-2',
            'media-3',
            'media-5',
            'media-6',
            'media-7',
        ];
        const display = (enabled: boolean) => ({
            ...display_with_schedules(
                [
                    {
                        play_cron: '0 6 * * *',
                        play_period: 0,
                        play_takeover: true,
                    },
                ],
                media,
                { enabled },
            ),
            playlist_media: [
                ...create_display().playlist_media,
                { id: 'media-6', name: 'Six', media_type: 'image' },
                { id: 'media-7', name: 'Seven', media_type: 'image' },
            ],
        });
        show_display.mockResolvedValue(display(true));
        spectator.service.setDisplay('display-1');
        await flush();
        const override_ids = () =>
            spectator.service.override_playlist().playlist.map((_) => _.id);
        expect(override_ids()).toEqual(media);

        // Six 15 second items take 90 seconds, well past the trigger window.
        vi.advanceTimersByTime(60_000);
        await flush();
        expect(override_ids()).toEqual(media);

        // What the player does once it reports `playlist_through`.
        spectator.service.clearPlaylistOverride();
        vi.advanceTimersByTime(15_000);
        await flush();
        expect(override_ids()).toEqual([]);

        // The hold also ends when the playlist stops being a takeover.
        vi.setSystemTime(fired_at + 24 * 60 * 60 * 1000 + 2000);
        vi.advanceTimersByTime(15_000);
        await flush();
        expect(override_ids()).toEqual(media);
        vi.advanceTimersByTime(45_000);
        await flush();
        show_display.mockResolvedValue(display(false));
        await (spectator.service as any)._reloadDisplay();
        await flush();
        expect(override_ids()).toEqual([]);
    });

    describe('single-pass and timed takeovers', () => {
        const day = (time: string) => new Date(`2026-01-05T${time}`).getTime();
        /** A single-pass takeover (media-3) and a timed takeover (media-5) */
        const display = (
            single_cron: string,
            timed_cron: string,
            timed_period: number,
            timed_enabled = true,
        ) => {
            const base = display_with_schedules([
                { play_cron: single_cron, play_period: 0, play_takeover: true },
            ]);
            return {
                ...base,
                playlist_mappings: {
                    ...base.playlist_mappings,
                    'display-1': [
                        'base-playlist',
                        'scheduled-playlist',
                        'timed-takeover',
                    ],
                },
                playlist_config: {
                    ...base.playlist_config,
                    'timed-takeover': [
                        {
                            id: 'timed-takeover',
                            name: 'Timed Takeover',
                            enabled: timed_enabled,
                            default_animation: MediaAnimation.Cut,
                            default_duration: 15000,
                            schedules: [
                                {
                                    play_cron: timed_cron,
                                    play_period: timed_period,
                                    play_takeover: true,
                                },
                            ],
                        },
                        ['media-5'],
                    ],
                },
            };
        };
        const override_ids = () =>
            spectator.service.override_playlist().playlist.map((_) => _.id);
        const tick = async (ms = 15_000) => {
            vi.advanceTimersByTime(ms);
            await flush();
        };

        it('should not keep playing a disabled timed takeover beside a single pass', async () => {
            vi.setSystemTime(day('10:00:02'));
            show_display.mockResolvedValue(
                display('0 10 * * *', '0 10 * * *', 60),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            await tick(60_000);

            show_display.mockResolvedValue(
                display('0 10 * * *', '0 10 * * *', 60, false),
            );
            await (spectator.service as any)._reloadDisplay();
            await flush();
            expect(override_ids()).toEqual(['media-3']);

            spectator.service.clearPlaylistOverride();
            await tick();
            expect(override_ids()).toEqual([]);
        });

        it('should let a single pass outlast the end of a timed takeover', async () => {
            vi.setSystemTime(day('09:59:02'));
            show_display.mockResolvedValue(
                display('59 9 * * *', '50 9 * * *', 10),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            expect(override_ids()).toEqual(['media-3']);
            expect(spectator.service.override_playlist().ends_at).toBe(0);

            await tick(2 * 60 * 1000);
            expect(override_ids()).toEqual(['media-3']);
            expect(spectator.service.override_playlist().ends_at).toBe(0);
        });

        it('should not expire single-pass media with a timed run on the same playlist', async () => {
            vi.setSystemTime(day('09:59:02'));
            show_display.mockResolvedValue(
                // The timed run is listed first and ends at 10:00
                display_with_schedules([
                    {
                        play_cron: '50 9 * * *',
                        play_period: 10,
                        play_takeover: true,
                    },
                    {
                        play_cron: '59 9 * * *',
                        play_period: 0,
                        play_takeover: true,
                    },
                ]),
            );
            spectator.service.setDisplay('display-1');
            await flush();

            const [item] = spectator.service.override_playlist().playlist;
            expect(item.id).toBe('media-3');
            expect(item.valid_until * 1000).not.toBe(day('10:00:00'));
        });

        it('should start a timed takeover once a held single pass finishes', async () => {
            vi.setSystemTime(day('10:00:02'));
            show_display.mockResolvedValue(
                display('0 10 * * *', '1 10 * * *', 10),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            await tick(75_000);
            expect(override_ids()).toEqual(['media-3']);

            // What the player does once it reports `playlist_through`.
            spectator.service.clearPlaylistOverride();
            await tick();
            expect(override_ids()).toEqual(['media-5']);
            expect(spectator.service.override_playlist().ends_at).toBe(
                day('10:11:00'),
            );
        });
    });

    it('should not start a takeover whose playlist has expired', async () => {
        const now = new Date('2026-01-05T09:05:00').getTime();
        vi.setSystemTime(now);
        show_display.mockReturnValue(
            Promise.resolve(
                display_with_schedules(
                    [
                        {
                            play_cron: '0 9 * * *',
                            play_period: 60,
                            play_takeover: true,
                        },
                    ],
                    ['media-3'],
                    { valid_until: Math.floor(now / 1000) - 24 * 60 * 60 },
                ),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.override_playlist().playlist).toHaveLength(0);
        expect(spectator.service.playlist().map((_) => _.id)).toContain(
            'media-1',
        );
    });

    it('should start a takeover once its media becomes valid', async () => {
        const now = new Date('2026-01-05T09:05:00').getTime();
        vi.setSystemTime(now);
        const display = display_with_schedules([
            { play_cron: '0 9 * * *', play_period: 60, play_takeover: true },
        ]);
        show_display.mockReturnValue(
            Promise.resolve({
                ...display,
                playlist_media: display.playlist_media.map((item) =>
                    item.id === 'media-3'
                        ? { ...item, valid_from: Math.floor(now / 1000) + 300 }
                        : item,
                ),
            }),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        expect(spectator.service.override_playlist().playlist).toHaveLength(0);

        vi.advanceTimersByTime(6 * 60 * 1000);
        await flush();

        expect(
            spectator.service.override_playlist().playlist.map((_) => _.id),
        ).toEqual(['media-3']);
    });

    describe('takeovers whose media validity changes during a run', () => {
        const day = (time: string) => new Date(`2026-01-05T${time}`).getTime();
        const seconds = (value: number) => Math.floor(value / 1000);
        const override_ids = () =>
            spectator.service.override_playlist().playlist.map((_) => _.id);
        const background_ids = () =>
            spectator.service.playlist().map((_) => _.id);
        /** An hour long takeover from 09:00 with per-item media validity */
        const display = (
            validity: Record<string, Record<string, number>>,
            media = ['media-3'],
            schedule: Record<string, unknown> = {},
        ) => {
            const base = display_with_schedules(
                [
                    {
                        play_cron: '0 9 * * *',
                        play_period: 60,
                        play_takeover: true,
                        ...schedule,
                    },
                ],
                media,
            );
            return {
                ...base,
                playlist_media: base.playlist_media.map((item) => ({
                    ...item,
                    ...(validity[item.id] || {}),
                })),
            };
        };
        const tick = async (ms: number) => {
            vi.advanceTimersByTime(ms);
            await flush();
        };

        it('should end a takeover once its only media item expires', async () => {
            vi.setSystemTime(day('09:05:00'));
            show_display.mockResolvedValue(
                display({
                    'media-3': { valid_until: seconds(day('09:10:00')) },
                }),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            expect(override_ids()).toEqual(['media-3']);

            await tick(6 * 60 * 1000);

            expect(override_ids()).toEqual([]);
            expect(background_ids()).toContain('media-1');
        });

        it('should end a takeover once all of its media items expire', async () => {
            vi.setSystemTime(day('09:05:00'));
            show_display.mockResolvedValue(
                display(
                    {
                        'media-3': { valid_until: seconds(day('09:08:00')) },
                        'media-5': { valid_until: seconds(day('09:12:00')) },
                    },
                    ['media-3', 'media-5'],
                ),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            expect(override_ids()).toEqual(['media-3', 'media-5']);

            await tick(4 * 60 * 1000);
            expect(override_ids().length).toBeGreaterThan(0);
            expect(
                spectator.service
                    .override_playlist()
                    .playlist.filter((item) => isMediaValid(item))
                    .map((_) => _.id),
            ).toEqual(['media-5']);

            await tick(4 * 60 * 1000);
            expect(override_ids()).toEqual([]);
        });

        it('should end a takeover whose media expires while the display is unchanged', async () => {
            vi.setSystemTime(day('09:05:00'));
            show_display.mockResolvedValue(
                display({
                    'media-3': { valid_until: seconds(day('09:06:00')) },
                }),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            expect(override_ids()).toEqual(['media-3']);

            // Polls return the same payload, so only the clock changes
            await tick(2 * 60 * 1000);
            await (spectator.service as any)._reloadDisplay();
            await flush();

            expect(override_ids()).toEqual([]);
        });

        it('should resume a takeover when a later media item becomes valid', async () => {
            vi.setSystemTime(day('09:05:00'));
            show_display.mockResolvedValue(
                display(
                    {
                        'media-3': { valid_until: seconds(day('09:10:00')) },
                        'media-5': { valid_from: seconds(day('09:20:00')) },
                    },
                    ['media-3', 'media-5'],
                ),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            expect(override_ids()).toEqual(['media-3', 'media-5']);

            await tick(6 * 60 * 1000);
            expect(override_ids()).toEqual([]);
            expect(background_ids()).toContain('media-1');

            await tick(10 * 60 * 1000);
            expect(override_ids()).toEqual(['media-3', 'media-5']);
            expect(
                spectator.service
                    .override_playlist()
                    .playlist.filter((item) => isMediaValid(item))
                    .map((_) => _.id),
            ).toEqual(['media-5']);
        });

        it('should not take over with a playlist that has no media', async () => {
            vi.setSystemTime(day('09:05:00'));
            show_display.mockResolvedValue(display({}, []));
            spectator.service.setDisplay('display-1');
            await flush();

            expect(override_ids()).toEqual([]);
            expect(background_ids()).toContain('media-1');
        });

        it('should end a held single pass once its media expires', async () => {
            vi.setSystemTime(day('09:00:02'));
            show_display.mockResolvedValue(
                display(
                    { 'media-3': { valid_until: seconds(day('09:01:00')) } },
                    ['media-3'],
                    { play_period: 0 },
                ),
            );
            spectator.service.setDisplay('display-1');
            await flush();
            expect(override_ids()).toEqual(['media-3']);

            await tick(2 * 60 * 1000);

            expect(override_ids()).toEqual([]);
        });
    });

    it('should keep evaluating schedules after a failed tick', async () => {
        spectator.service.setDisplay('display-1');
        await flush();
        const check_overrides = vi
            .spyOn(spectator.service as any, '_checkScheduledOverrides')
            .mockImplementationOnce(() => {
                throw new Error('schedule evaluation failed');
            });

        vi.advanceTimersByTime(15_000);
        await flush();
        vi.advanceTimersByTime(15_000);
        await flush();

        expect(check_overrides).toHaveBeenCalledTimes(2);
    });

    it('should store metric events and ignore playlist counts for random playlists', async () => {
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist', 'random-playlist'],
                        'zone-1': [],
                        'trig-fire': ['trigger-playlist'],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        await spectator.service.storeMetricEvent({
            type: 'media_count',
            ref_id: 'media-1',
        });
        await spectator.service.storeMetricEvent({
            type: 'playlist_count',
            ref_id: 'base-playlist',
        });
        await spectator.service.storeMetricEvent({
            type: 'playlist_through',
            ref_id: 'base-playlist',
        });
        await spectator.service.storeMetricEvent({
            type: 'playlist_count',
            ref_id: 'random-playlist',
        });

        expect((spectator.service as any)._metrics).toEqual({
            media_counts: { 'media-1': 1 },
            playlist_counts: { 'base-playlist': 1 },
            play_through_counts: { 'base-playlist': 1 },
        });
    });

    it('should post metrics and reset counters', async () => {
        spectator.service.setDisplay('display-1');
        await spectator.service.storeMetricEvent({
            type: 'media_count',
            ref_id: 'media-1',
        });

        (spectator.service as any)._postMetrics();
        vi.runOnlyPendingTimers();
        await Promise.resolve();

        expect(signage.updateMetrics).toHaveBeenCalledWith({
            system_id: 'display-1',
            body: {
                media_counts: { 'media-1': 1 },
                playlist_counts: {},
                play_through_counts: {},
            },
        });
        expect((spectator.service as any)._metrics).toEqual({
            media_counts: {},
            playlist_counts: {},
            play_through_counts: {},
        });
    });

    it('should keep metrics recorded while a post is in flight', async () => {
        let finishPost = () => undefined as void;
        vi.mocked(signage.updateMetrics).mockClear();
        vi.mocked(signage.updateMetrics).mockReturnValue(
            new Promise(
                (resolve) => (finishPost = () => resolve(mockReply(''))),
            ),
        );
        spectator.service.setDisplay('display-1');
        await spectator.service.storeMetricEvent({
            type: 'media_count',
            ref_id: 'media-1',
        });
        (spectator.service as any)._postMetrics();
        vi.advanceTimersByTime(60);
        expect(signage.updateMetrics).toHaveBeenCalledTimes(1);

        await spectator.service.storeMetricEvent({
            type: 'media_count',
            ref_id: 'media-2',
        });
        finishPost();
        await flush();

        expect((spectator.service as any)._metrics.media_counts).toEqual({
            'media-2': 1,
        });
    });

    it('should keep metrics that fail to post for the next attempt', async () => {
        vi.mocked(signage.updateMetrics).mockRejectedValueOnce(
            new Error('backend unavailable'),
        );
        spectator.service.setDisplay('display-1');
        await spectator.service.storeMetricEvent({
            type: 'media_count',
            ref_id: 'media-1',
        });
        (spectator.service as any)._postMetrics();
        vi.advanceTimersByTime(60);
        await flush();
        await spectator.service.storeMetricEvent({
            type: 'media_count',
            ref_id: 'media-1',
        });

        (spectator.service as any)._postMetrics();
        vi.advanceTimersByTime(60);
        await flush();

        expect(signage.updateMetrics).toHaveBeenLastCalledWith({
            system_id: 'display-1',
            body: {
                media_counts: { 'media-1': 2 },
                playlist_counts: {},
                play_through_counts: {},
            },
        });
    });

    it('should not keep the validators of a display that failed to apply', async () => {
        response_headers.mockReturnValue({
            etag: '"display-v1"',
        });
        vi.spyOn(
            spectator.service as any,
            '_checkScheduledOverrides',
        ).mockImplementationOnce(() => {
            throw new Error('schedule evaluation failed');
        });
        spectator.service.setDisplay('display-1');
        await flush();

        // A conditional request here would get a 304 for the payload that
        // failed, and it would never be applied.
        await (spectator.service as any)._reloadDisplay();
        expect(show_display).toHaveBeenLastCalledWith(
            'display-1',
            {},
            { headers: {}, cache: 'no-store' },
        );

        await (spectator.service as any)._reloadDisplay();
        expect(show_display).toHaveBeenLastCalledWith(
            'display-1',
            {},
            {
                headers: { 'if-none-match': '"display-v1"' },
                cache: 'no-store',
            },
        );
    });

    it('should apply the display when it cannot be saved for offline use', async () => {
        vi.spyOn(
            Object.getPrototypeOf(localStorage),
            'setItem',
        ).mockImplementation(() => {
            throw new DOMException('Storage is full', 'QuotaExceededError');
        });

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.display()?.id).toBe('display-1');
    });

    it('should save the display for offline use only when it changes', async () => {
        const save = vi.spyOn(Object.getPrototypeOf(localStorage), 'setItem');
        const saves = () =>
            save.mock.calls.filter(
                ([key]) => key === 'PlaceOS.SIGNAGE.display_details.display-1',
            ).length;

        spectator.service.setDisplay('display-1');
        await flush();
        await spectator.service.refresh();

        expect(saves()).toBe(1);

        show_display.mockReturnValue(
            Promise.resolve(create_display({ name: 'Renamed' })),
        );
        await spectator.service.refresh();

        expect(saves()).toBe(2);
    });

    it('should ignore a saved display that cannot be read', async () => {
        localStorage.setItem(
            'PlaceOS.SIGNAGE.display_details.display-1',
            '{not json',
        );
        show_display.mockImplementation(() =>
            Promise.reject(new Error('backend unavailable')),
        );

        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.display()).toEqual(
            expect.objectContaining({ playlist_media: [], plugins: [] }),
        );
    });

    it('should only record a poll success when the backend answers', async () => {
        show_display.mockImplementationOnce(() =>
            Promise.reject(new Error('backend unavailable')),
        );
        localStorage.setItem(
            'PlaceOS.SIGNAGE.display_details.display-1',
            JSON.stringify(create_display()),
        );
        spectator.service.setDisplay('display-1');
        await flush();

        expect(spectator.service.display()?.id).toBe('display-1');
        expect(spectator.service.diagnostics().poll.last_success).toBe('never');

        await spectator.service.refresh();

        expect(spectator.service.diagnostics().poll.last_success).not.toBe(
            'never',
        );
    });

    it('should keep one schedule timer however often the display is set', async () => {
        spectator.service.setDisplay('display-1');
        await flush();
        vi.advanceTimersByTime(15_000);
        await flush();
        spectator.service.setDisplay('display-1');
        spectator.service.setDisplay('display-1');
        const tick = vi.spyOn(spectator.service as any, '_checkPollHealth');

        vi.advanceTimersByTime(15_000);
        expect(tick).toHaveBeenCalledTimes(1);

        spectator.service.ngOnDestroy();
        vi.advanceTimersByTime(60_000);
        expect(tick).toHaveBeenCalledTimes(1);
    });

    it('should forget a completed takeover run once its window has passed', async () => {
        const now = new Date('2026-01-01T10:00:00Z').getTime();
        vi.setSystemTime(now);
        show_display.mockReturnValue(
            Promise.resolve(
                create_display({
                    playlist_config: {
                        ...create_display().playlist_config,
                        'scheduled-playlist': [
                            {
                                id: 'scheduled-playlist',
                                name: 'Scheduled Playlist',
                                enabled: true,
                                default_animation: MediaAnimation.Cut,
                                default_duration: 10000,
                                schedules: [
                                    {
                                        play_at: Math.floor(now / 1000),
                                        play_cron: '',
                                        play_period: 0,
                                        play_takeover: true,
                                    },
                                ],
                            },
                            ['media-3'],
                        ],
                    },
                }),
            ),
        );
        spectator.service.setDisplay('display-1');
        await flush();
        spectator.service.clearPlaylistOverride();
        const completed: Map<string, number> = (spectator.service as any)
            ._completed_schedule_overrides;

        vi.advanceTimersByTime(15_000);
        await flush();
        expect(completed.size).toBe(1);

        vi.advanceTimersByTime(30_000);
        await flush();
        expect(completed.size).toBe(0);
        expect(spectator.service.override_playlist().playlist).toHaveLength(0);
    });

    it('should not replay a completed takeover when its playlist briefly leaves the display', async () => {
        const now = new Date('2026-01-01T10:00:00Z').getTime();
        vi.setSystemTime(now);
        const display = create_display({
            playlist_config: {
                ...create_display().playlist_config,
                'scheduled-playlist': [
                    {
                        id: 'scheduled-playlist',
                        name: 'Scheduled Playlist',
                        enabled: true,
                        default_animation: MediaAnimation.Cut,
                        default_duration: 10000,
                        schedules: [
                            {
                                play_at: Math.floor(now / 1000),
                                play_cron: '',
                                play_period: 0,
                                play_takeover: true,
                            },
                        ],
                    },
                    ['media-3'],
                ],
            },
        });
        show_display.mockReturnValue(Promise.resolve(display));
        spectator.service.setDisplay('display-1');
        await flush();
        spectator.service.clearPlaylistOverride();

        show_display.mockReturnValueOnce(
            Promise.resolve({
                ...display,
                playlist_mappings: { 'display-1': ['base-playlist'] },
            }),
        );
        await (spectator.service as any)._reloadDisplay();
        vi.setSystemTime(now + 10_000);
        await (spectator.service as any)._reloadDisplay();

        expect(spectator.service.override_playlist().playlist).toHaveLength(0);
    });

    it('should not release media the cache has already evicted', async () => {
        let cached = ['/stale-file.jpg'];
        media_cache.availableFiles.mockImplementation(() => cached);
        media_cache.requestFilesToCache.mockImplementation(() => {
            cached = [];
            return Promise.resolve(false);
        });

        spectator.service.setDisplay('display-1');
        await flush();

        expect(media_cache.invalidateFile).not.toHaveBeenCalled();
    });

    describe('video walls', () => {
        /** The `Server-Timing` of a server whose clock matches this device */
        const server_timing = () => ({
            'server-timing': `proc;dur=0, clock;desc="${localNow()}"`,
        });

        const wall_display = (overrides: Record<string, any> = {}): any =>
            create_display({
                sync: {
                    zone_id: 'zone-wall',
                    layout: ['11'],
                    index: 1,
                    column: 1,
                    row: 0,
                    columns: 2,
                    rows: 1,
                    effective_at: 1_000,
                },
                ...overrides,
            });

        /** Start the display and take enough polls to sync the clock */
        const start_synced = async (display = wall_display()) => {
            show_display.mockResolvedValue(display);
            spectator.service.setDisplay('display-1');
            await flush();
            for (let i = 0; i < 4 && !spectator.service.syncReady(); i++) {
                await vi.advanceTimersByTimeAsync(2_000);
                await flush();
            }
        };

        beforeEach(() => {
            sync_clock.reset();
            response_headers.mockImplementation(server_timing);
        });

        afterEach(() => {
            sync_clock.reset();
            setTimeSource(null);
        });

        it('reads the server clock from every display response', async () => {
            // A server one minute ahead of this device
            response_headers.mockImplementation(() => ({
                'server-timing': `proc;dur=0, clock;desc="${localNow() + 60_000}"`,
            }));
            spectator.service.setDisplay('display-1');
            await flush();

            expect(sync_clock.sample_count).toBe(1);
            expect(
                Math.abs(spectator.service.syncNow() - localNow() - 60_000),
            ).toBeLessThan(50);
        });

        it('syncs the clock with a burst of polls when it joins a wall', async () => {
            await start_synced();

            expect(spectator.service.sync()?.zone_id).toBe('zone-wall');
            expect(sync_clock.isSynced()).toBe(true);
            expect(spectator.service.syncReady()).toBe(true);
            const polls = show_display.mock.calls.length;
            // No more extra polls once the clock is synced
            await vi.advanceTimersByTimeAsync(10_000);
            expect(show_display.mock.calls.length).toBe(polls);
        });

        it('takes no extra polls for a display that is not in a wall', async () => {
            spectator.service.setDisplay('display-1');
            await flush();
            await vi.advanceTimersByTimeAsync(10_000);

            expect(show_display).toHaveBeenCalledTimes(1);
            expect(spectator.service.sync()).toBeNull();
        });

        it('is not ready when it started without the backend', async () => {
            localStorage.setItem(
                'PlaceOS.SIGNAGE.display_details.display-1',
                JSON.stringify(wall_display()),
            );
            show_display.mockRejectedValue(new Error('offline'));
            spectator.service.setDisplay('display-1');
            await flush();

            // Plays the saved wall, but can't be in step with it
            expect(spectator.service.sync()?.zone_id).toBe('zone-wall');
            expect(spectator.service.syncReady()).toBe(false);
        });

        it('stops being ready 20 minutes after its last clock sample', async () => {
            await start_synced();
            // The backend still answers, but without its clock
            response_headers.mockReturnValue({});
            // A device clock step does not age the samples
            vi.setSystemTime(Date.now() + 60 * 60_000);
            expect(spectator.service.syncReady()).toBe(true);

            await vi.advanceTimersByTimeAsync(SYNC_MAX_SAMPLE_AGE - 60_000);
            expect(spectator.service.syncReady()).toBe(true);
            await vi.advanceTimersByTimeAsync(60_000);
            expect(spectator.service.syncReady()).toBe(false);
        });

        it('holds a new wall timeline until it starts', async () => {
            await start_synced();
            expect(spectator.service.playlist().map(({ id }) => id)).toEqual([
                'media-1',
                'media-2',
            ]);

            const effective_at = sync_clock.now() + 30_000;
            show_display.mockResolvedValue(
                wall_display({
                    playlist_mappings: { 'display-1': ['base-playlist'] },
                    sync: { ...wall_display().sync, effective_at },
                }),
            );
            await (spectator.service as any)._poll();
            await flush();

            // The other displays of the wall may not have it yet
            expect(spectator.service.playlist().map(({ id }) => id)).toEqual([
                'media-1',
                'media-2',
            ]);
            expect(
                spectator.service.diagnostics().sync.pending_effective_at,
            ).not.toBeNull();

            await vi.advanceTimersByTimeAsync(30_000);
            expect(spectator.service.playlist().map(({ id }) => id)).toEqual([
                'media-1',
            ]);
            expect(spectator.service.sync()?.effective_at).toBe(effective_at);
        });

        it('checks the start again when the clock estimate moved while held', async () => {
            await start_synced();
            const effective_at = sync_clock.now() + 30_000;
            show_display.mockResolvedValue(
                wall_display({
                    playlist_mappings: { 'display-1': ['base-playlist'] },
                    sync: { ...wall_display().sync, effective_at },
                }),
            );
            await (spectator.service as any)._poll();
            await flush();

            // A newer sample shows the server five seconds behind
            await vi.advanceTimersByTimeAsync(1_000);
            response_headers.mockImplementation(() => ({
                'server-timing': `proc;dur=0, clock;desc="${localNow() - 5_000}"`,
            }));
            await (spectator.service as any)._poll();
            await flush();

            await vi.advanceTimersByTimeAsync(30_000);
            expect(spectator.service.playlist()).toHaveLength(2);
            await vi.advanceTimersByTimeAsync(5_000);
            expect(spectator.service.playlist().map(({ id }) => id)).toEqual([
                'media-1',
            ]);
        });

        it('applies a change straight away when its timeline already started', async () => {
            await start_synced();
            show_display.mockResolvedValue(
                wall_display({
                    playlist_mappings: { 'display-1': ['base-playlist'] },
                    sync: { ...wall_display().sync, column: 0, index: 0 },
                }),
            );
            await (spectator.service as any)._poll();
            await flush();

            expect(spectator.service.sync()?.column).toBe(0);
            expect(spectator.service.playlist().map(({ id }) => id)).toEqual([
                'media-1',
            ]);
        });

        it('applies a regular display change on arrival', async () => {
            spectator.service.setDisplay('display-1');
            await flush();
            show_display.mockResolvedValue(
                create_display({
                    playlist_mappings: { 'display-1': ['base-playlist'] },
                }),
            );
            await (spectator.service as any)._poll();
            await flush();

            expect(spectator.service.playlist().map(({ id }) => id)).toEqual([
                'media-1',
            ]);
        });

        it('starts a takeover just after the grid instant it is due at', async () => {
            await start_synced();
            let grid_at =
                sync_clock.now() + 15_000 - (sync_clock.now() % 15_000);
            // Leave time to check before the grid instant
            if (grid_at - sync_clock.now() < 1_000) grid_at += 15_000;
            const display = wall_display();
            display.playlist_config[
                'scheduled-playlist'
            ][0].schedules[0].play_at = grid_at / 1000;
            show_display.mockResolvedValue(display);
            await (spectator.service as any)._poll();
            await flush();
            const override_ids = () =>
                spectator.service
                    .override_playlist()
                    .playlist.map(({ id }) => id);

            await vi.advanceTimersByTimeAsync(grid_at - sync_clock.now() - 100);
            expect(override_ids()).toEqual([]);
            await vi.advanceTimersByTimeAsync(150);
            expect(override_ids()).toEqual(['media-3']);
        });

        it('evaluates schedules on the shared grid of server time', async () => {
            await start_synced();

            expect(time() % 15_000).toBe(0);
            expect(Math.abs(time() - sync_clock.now())).toBeLessThan(15_000);

            show_display.mockResolvedValue(create_display());
            await (spectator.service as any)._poll();
            await flush();
            // Back on the device clock once it leaves the wall
            expect(Math.abs(time() - Date.now())).toBeLessThan(1_000);
        });

        it('shuffles random playlists the same way on every display', async () => {
            const ids = Array.from({ length: 12 }, (_, i) => `random-${i}`);
            const display = wall_display({
                playlist_mappings: { 'display-1': ['random-playlist'] },
                playlist_config: {
                    'random-playlist': [
                        {
                            id: 'random-playlist',
                            name: 'Random Playlist',
                            enabled: true,
                            random: true,
                            default_duration: 5000,
                        },
                        ids,
                    ],
                },
                playlist_media: ids.map((id) => ({
                    id,
                    name: id,
                    media_type: 'image',
                    media_uri: `/${id}.jpg`,
                })),
            });
            await start_synced(display);

            const order = seededOrder(
                ids.length,
                `random-playlist:1000:${ids.join('|')}`,
            );
            expect(spectator.service.playlist().map(({ id }) => id)).toEqual(
                order.map((index) => ids[index]),
            );
        });

        it('ignores triggers, which would put the wall out of step', async () => {
            registerSystem('display-1', {
                _TRIGGER_: [{ 'trig-fire': false }],
            });
            await start_synced(
                wall_display({
                    playlist_mappings: {
                        'display-1': ['base-playlist'],
                        'trig-fire': ['trigger-playlist'],
                    },
                }),
            );
            mockSystem('display-1')['_TRIGGER_'][0]['trig-fire'] = true;
            await vi.advanceTimersByTimeAsync(1);
            await flush();

            expect(spectator.service.override_playlist().playlist).toEqual([]);
        });

        it('records when a takeover started, to play it in step', async () => {
            // On a grid instant already passed: wall displays evaluate
            // schedules at the last one
            const play_at = Math.floor((Date.now() - 15_000) / 15_000) * 15;
            const display = wall_display();
            display.playlist_config[
                'scheduled-playlist'
            ][0].schedules[0].play_at = play_at;
            await start_synced(display);

            const override = spectator.service.override_playlist();
            expect(override.playlist.map(({ id }) => id)).toEqual(['media-3']);
            expect(override.starts_at).toBe(play_at * 1000);
        });
    });
});
