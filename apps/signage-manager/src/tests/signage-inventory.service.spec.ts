import { Dialog } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OrganisationService, SettingsService } from '@placeos/common';
import { playlist, playlist_media, systems, zones } from '@placeos/ts-client';
import { fromV1Mock, mockPage, mockReply } from '@placeos/ts-client/compat';
import { SignageContextService } from '../app/signage-context.service';
import { SignageInventoryService } from '../app/signage-inventory.service';
import {
    playlistRevision,
    signageMedia,
    signagePlaylist,
    signageSystem,
    signageZone,
} from '../app/signage-models';

type SignageInventoryServiceTestAccess = SignageInventoryService &
    Record<string, unknown>;

vi.mock('@placeos/ts-client', { spy: true });

describe('SignageInventoryService', () => {
    const settings = {
        get: vi.fn(),
        signal: (_name: string, default_value?: unknown) =>
            signal(default_value),
    };
    const org = {
        initialised: signal(true),
        organisation: { id: 'org-1' },
    };
    const dialog = {
        open: vi.fn(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
        settings.get.mockReturnValue(false);
        vi.mocked(playlist.media).mockResolvedValue(
            mockReply(
                playlistRevision({ approved: true, approval_requested: false }),
            ),
        );
        TestBed.configureTestingModule({
            providers: [
                { provide: SettingsService, useValue: settings },
                { provide: OrganisationService, useValue: org },
                { provide: Dialog, useValue: dialog },
            ],
        });
    });

    function createService() {
        return TestBed.inject(SignageInventoryService);
    }

    // The schedules timeline shows its online status from these displays
    it('keeps a display that never checked in as never seen, its name decoded once', async () => {
        const service = createService();
        vi.spyOn(
            TestBed.inject(SignageContextService),
            'canQueryLists',
        ).mockReturnValue(true);
        const empty_page = { data: [], total: 0, next: null };
        vi.mocked(playlist.query).mockResolvedValue(
            mockPage(empty_page as never),
        );
        vi.mocked(zones.query).mockResolvedValue(mockPage(empty_page as never));
        vi.mocked(systems.query).mockResolvedValue(
            mockPage({
                // A saved name of `R&amp;D`, encoded once by the backend
                data: [signageSystem({ id: 'd1', name: 'R&amp;amp;D' })],
                total: 1,
            }),
        );

        const { displays } = await service.loadSignageInventory();

        expect(displays.map(({ id }) => id)).toEqual(['d1']);
        expect(displays[0].signage_last_seen).toBe(0);
        expect(displays[0].name).toBe('R&amp;D');
    });

    it('shares one load until a save, and loads again after a failure', async () => {
        const service = createService();
        const context = TestBed.inject(SignageContextService);
        vi.spyOn(context, 'canQueryLists').mockReturnValue(true);
        const empty_page = { data: [], total: 0, next: null };
        vi.mocked(playlist.query).mockResolvedValue(
            mockPage(empty_page as never),
        );
        vi.mocked(systems.query).mockResolvedValue(
            mockPage(empty_page as never),
        );
        vi.mocked(zones.query)
            .mockRejectedValueOnce(new Error('offline'))
            .mockResolvedValue(mockPage(empty_page as never));

        await expect(service.loadSignageInventory()).rejects.toThrow();
        await Promise.all([
            service.loadSignageInventory(),
            service.loadSignageInventory(),
        ]);
        expect(zones.query).toHaveBeenCalledTimes(2);

        context.changed();
        await service.loadSignageInventory();
        expect(zones.query).toHaveBeenCalledTimes(3);
    });

    describe('content report', () => {
        const takeover = (id: string, play_cron: string) =>
            signagePlaylist({
                id,
                name: id,
                schedules: [
                    { play_cron, play_period: 60, play_takeover: true },
                ],
            });
        const inventory = {
            displays: [
                signageSystem({
                    id: 'd1',
                    name: 'Lobby',
                    playlists: ['a'],
                }),
                signageSystem({ id: 'd2', name: 'Cafe' }),
            ],
            zones: [],
            playlists: [
                takeover('a', '0 9 * * *'),
                takeover('b', '30 9 * * *'),
                signagePlaylist({ id: 'c', name: 'Old', valid_until: 1 }),
            ],
        };

        it('reports empty displays, unassigned and expired content', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                ...inventory,
                displays: [
                    ...inventory.displays,
                    signageSystem({
                        id: 'd3',
                        name: 'Hall',
                        playlists: ['c'],
                    }),
                    signageSystem({
                        id: 'd4',
                        name: 'Lift',
                        playlists: ['off'],
                    }),
                    signageSystem({
                        id: 'd5',
                        name: 'Shared',
                        playlists: ['other-group'],
                    }),
                    signageSystem({ id: 'd6', name: 'Off', zones: ['z1'] }),
                    signageSystem({ id: 'd7', name: 'On', zones: ['z2'] }),
                ],
                zones: [
                    signageZone({ id: 'z1', playlists: ['off'] }),
                    signageZone({ id: 'z2', playlists: ['off', 'a'] }),
                ],
                playlists: [
                    ...inventory.playlists,
                    signagePlaylist({
                        id: 'off',
                        name: 'Off',
                        enabled: false,
                    }),
                ],
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });

            const report = await service.loadContentReport();

            // d3 has only an expired playlist, d4 and d6 only a disabled one
            expect(report.empty_displays.map(({ id }) => id)).toEqual([
                'd2',
                'd3',
                'd4',
                'd6',
            ]);
            expect(report.unassigned_playlists.map(({ id }) => id)).toEqual([
                'b',
            ]);
            expect(report.expired_playlists.map(({ id }) => id)).toEqual(['c']);
        });

        it('lists playlists whose approval was requested and not given', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                displays: [],
                zones: [],
                playlists: ['asked', 'done', 'none'].map((id) =>
                    signagePlaylist({ id, name: id }),
                ),
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });
            vi.mocked(playlist.media).mockImplementation(
                fromV1Mock(
                    async (id: string) =>
                        ({
                            asked: {
                                approved: false,
                                approval_requested: true,
                            },
                            done: { approved: true, approval_requested: true },
                            none: {
                                approved: false,
                                approval_requested: false,
                            },
                        })[id],
                    ['id'],
                ),
            );

            const report = await service.loadContentReport();

            expect(report.awaiting_review.map(({ id }) => id)).toEqual([
                'asked',
            ]);
            expect(report.awaiting_approval.map(({ id }) => id)).toEqual([
                'none',
            ]);
            expect(report.awaiting_review_unchecked).toBe(0);
        });

        it('counts playlists that fail or take too long as not checked', async () => {
            vi.useFakeTimers();
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                displays: [],
                zones: [],
                playlists: ['slow', 'fails'].map((id) =>
                    signagePlaylist({ id, name: id }),
                ),
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });
            vi.mocked(playlist.media).mockImplementation(({ id }) =>
                id === 'slow'
                    ? new Promise(() => {})
                    : Promise.reject(new Error('500')),
            );

            const loading = service.loadContentReport();
            await vi.advanceTimersByTimeAsync(16_000);
            const report = await loading;

            expect(report.awaiting_review).toEqual([]);
            expect(report.awaiting_approval).toEqual([]);
            expect(report.awaiting_review_unchecked).toBe(2);
            vi.useRealTimers();
        });

        it('starts no more review checks after one takes too long', async () => {
            vi.useFakeTimers();
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                displays: [],
                zones: [],
                playlists: Array.from({ length: 7 }, (_, index) =>
                    signagePlaylist({ id: `p${index}`, name: 'p' }),
                ),
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });
            vi.mocked(playlist.media).mockClear();
            vi.mocked(playlist.media).mockImplementation(
                () => new Promise(() => {}),
            );

            const loading = service.loadContentReport();
            await vi.advanceTimersByTimeAsync(16_000);
            const report = await loading;

            // Six reads at a time, and the seventh never starts
            expect(playlist.media).toHaveBeenCalledTimes(6);
            expect(report.awaiting_review_unchecked).toBe(7);
            vi.useRealTimers();
        });

        it('stops the review checks when the load is cancelled', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                displays: [],
                zones: [],
                playlists: [signagePlaylist({ id: 'p1', name: 'p1' })],
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });
            vi.mocked(playlist.media).mockClear();
            const controller = new AbortController();
            controller.abort();

            await service.loadContentReport(Date.now(), controller.signal);

            expect(playlist.media).not.toHaveBeenCalled();
        });

        it('lists assigned playlists that never played though they could have', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            const now = Date.now();
            const old = Math.floor(now / 1000) - 3 * 86_400;
            // The all day schedule that the playlist editor saves
            const all_day = {
                play_cron: '0 0 * * *',
                play_period: 1440,
                play_takeover: false,
            };
            const playlist = (id: string, data = {}) =>
                signagePlaylist({
                    id,
                    name: id,
                    created_at: old,
                    schedules: [all_day],
                    ...data,
                });
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                displays: [
                    signageSystem({
                        id: 'd1',
                        playlists: [
                            'idle',
                            'played',
                            'new',
                            'weekly',
                            'off',
                            'shuffled',
                            'split',
                            'ended',
                            'fresh',
                            'unset',
                        ],
                    }),
                ],
                zones: [],
                playlists: [
                    playlist('idle'),
                    // The API can give no `enabled` value. The report reads the
                    // raw reply, so this sets it after the model defaults.
                    { ...playlist('unset'), enabled: null },
                    playlist('played', { play_count: 4 }),
                    playlist('new', { created_at: Math.floor(now / 1000) }),
                    playlist('weekly', {
                        schedules: [{ play_cron: '0 9 * * 1' }],
                    }),
                    playlist('off', { enabled: false }),
                    playlist('shuffled', { random: true }),
                    playlist('split', { distribution: true }),
                    // Its all day schedule ended, a weekly one goes on
                    playlist('ended', {
                        schedules: [
                            { ...all_day, valid_until: old },
                            { play_cron: '0 9 * * 1' },
                        ],
                    }),
                    // Its all day schedule started this afternoon
                    playlist('fresh', {
                        schedules: [
                            {
                                ...all_day,
                                valid_from: Math.floor(now / 1000) - 3600,
                            },
                        ],
                    }),
                    playlist('loose'),
                ],
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });

            const report = await service.loadContentReport(now);

            expect(report.never_played.map(({ id }) => id)).toEqual([
                'idle',
                'unset',
            ]);
        });

        it('lists assigned playlists that expire within a week', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            const now = Date.now();
            const ending = (id: string, days: number) =>
                signagePlaylist({
                    id,
                    name: id,
                    valid_until: Math.floor(now / 1000) + days * 86_400,
                });
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                displays: [
                    signageSystem({
                        id: 'd1',
                        playlists: ['soon', 'later', 'off'],
                        signage_last_seen: Math.floor(now / 1000) - 3600,
                    }),
                ],
                zones: [],
                // `loose` expires soon but is not assigned
                playlists: [
                    ending('soon', 3),
                    ending('later', 30),
                    ending('loose', 3),
                    // Assigned, but disabled, so it plays nowhere
                    signagePlaylist({
                        ...ending('off', 3),
                        enabled: false,
                    }),
                ],
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });

            const report = await service.loadContentReport(now);

            expect(report.expiring_playlists.map(({ id }) => id)).toEqual([
                'soon',
            ]);
            // Its player last checked in an hour ago
            expect(report.offline_displays.map(({ id }) => id)).toEqual(['d1']);
        });

        it('checks expired media a few at a time and counts the rest', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            vi.spyOn(
                TestBed.inject(SignageContextService),
                'canQueryLists',
            ).mockReturnValue(true);
            // `queryAll` reads every page, so one page holds all the media
            vi.mocked(playlist_media.query).mockResolvedValue(
                mockPage({
                    data: Array.from({ length: 105 }, (_, i) =>
                        signageMedia({
                            id: `m${i}`,
                            name: `m${i}`,
                            valid_until: 1,
                        }),
                    ),
                }),
            );
            let active = 0;
            let most_active = 0;
            vi.mocked(playlist_media.show).mockImplementation(
                async ({ id }) => {
                    most_active = Math.max(most_active, ++active);
                    await new Promise((resolve) => setTimeout(resolve));
                    active--;
                    return mockReply(
                        signageMedia({
                            playlists:
                                id === 'm0'
                                    ? [signagePlaylist({ name: 'News' })]
                                    : [],
                        }),
                    );
                },
            );

            const result = await test_service['_expiredMediaInPlaylists'](
                Date.now(),
            );

            expect(playlist_media.show).toHaveBeenCalledTimes(100);
            expect(most_active).toBeLessThanOrEqual(6);
            expect(result.unchecked).toBe(5);
            expect(result.items.map(({ media }) => media.id)).toEqual(['m0']);
        });

        it('reports a playlist whose schedules have all ended', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageInventoryServiceTestAccess;
            const ended = (id: string, valid_until: number[]) =>
                signagePlaylist({
                    id,
                    name: id,
                    schedules: valid_until.map((end) => ({
                        play_cron: '0 9 * * *',
                        play_period: 60,
                        play_takeover: false,
                        valid_until: end,
                    })),
                });
            vi.spyOn(service, 'loadSignageInventory').mockResolvedValue({
                displays: [
                    signageSystem({
                        id: 'd1',
                        name: 'Lobby',
                        playlists: ['all', 'some'],
                    }),
                ],
                zones: [],
                playlists: [ended('all', [1, 2]), ended('some', [1, 0])],
            });
            test_service['_expiredMediaInPlaylists'] = vi
                .fn()
                .mockResolvedValue({ items: [], unchecked: 0 });

            const report = await service.loadContentReport();

            expect(report.expired_playlists.map(({ id }) => id)).toEqual([
                'all',
            ]);
        });
    });
});
