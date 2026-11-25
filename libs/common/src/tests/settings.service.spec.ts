import { Title } from '@angular/platform-browser';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { MockProvider } from 'ng-mocks';

import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';

import { setDebugLogging } from '../lib/general';
import { GoogleAnalyticsService } from '../lib/google-analytics.service';
import { SettingsService } from '../lib/settings.service';
import { setCurrentUser } from '../lib/user-state';
import { startStubApi } from './stub-api';

// Only the external ts-client API layer is stubbed; the real user-state store
// is seeded with a loaded user so settings initialisation can complete.
vi.mock('@placeos/ts-client', { spy: true });

describe('SettingsService', () => {
    let spectator: SpectatorService<SettingsService>;
    const createService = createServiceFactory(SettingsService);

    beforeEach(() => {
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: {},
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        setCurrentUser({ id: 'test-user' } as any);
        spectator = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        });
    });

    /** Resolve once the service has finished initialising. */
    function whenInitialised(service: SettingsService) {
        return new Promise<void>((resolve) => {
            service.initialised.subscribe((state) => {
                if (state) resolve();
            });
        });
    }

    it('should read app settings from the first override that has them', async () => {
        const service = spectator.service;
        await whenInitialised(service);
        const title = service.signal<string>('title');

        service.setOverrides([
            { title: 'Level' },
            { title: 'Org', description: 'Org description' },
        ]);

        expect(service.get('app.title')).toBe('Level');
        expect(service.get('app.description')).toBe('Org description');
        // Settings that no override has come from the defaults
        expect(service.get('app.short_name')).toBe('PlaceOS');
        expect(title()).toBe('Level');
        service.setOverrides([]);
        expect(title()).toBe('PlaceOS');
    });

    it('should reset a setting signal to its default when no layer sets it', async () => {
        const service = spectator.service;
        await whenInitialised(service);
        // No default settings have this key, like `allow_dark_mode` in Workplace
        const flag = service.signal('building_only_flag', false);

        service.setOverrides([{ building_only_flag: true }]);
        expect(flag()).toBe(true);
        // A building switch removes the layer of the old building
        service.setOverrides([{}]);
        expect(flag()).toBe(false);
    });

    describe('title', () => {
        async function setTitle(analytics_enabled: boolean) {
            const service = spectator.service;
            await whenInitialised(service);
            const send = vi
                .spyOn(spectator.inject(GoogleAnalyticsService), 'send')
                .mockImplementation(() => undefined);
            const settings: Record<string, unknown> = {
                'app.name': 'Workplace',
                'app.analytics.tracking_id': 'G-TEST123',
                'app.analytics.enabled': analytics_enabled,
            };
            vi.spyOn(service, 'get').mockImplementation((key) => settings[key]);
            service.title = 'Home';
            return send;
        }

        it('should set the page title and track the page name', async () => {
            const send = await setTitle(true);

            expect(spectator.inject(Title).setTitle).toHaveBeenCalledWith(
                'Home | Workplace',
            );
            expect(send).toHaveBeenCalledWith('pagename', { title: 'Home' });
        });

        it('should set the page title without tracking when analytics is disabled', async () => {
            const send = await setTitle(false);

            expect(spectator.inject(Title).setTitle).toHaveBeenCalledWith(
                'Home | Workplace',
            );
            expect(send).not.toHaveBeenCalled();
        });
    });

    it('should return `null` for non-existing settings', async () => {
        const service = spectator.service;
        await whenInitialised(service);
        expect(service.get('test_something_non_existent')).toBe(null);
    });

    it.each([
        'favourite_desks',
        'favourite_parking_spaces',
        'favourite_assets',
        'favourite_menu_items',
    ])('should update the %s signal before saving', async (key) => {
        const service = spectator.service;
        await whenInitialised(service);
        const favorites = service.signal<string[]>(key, [], true);

        service.saveUserSetting(key, ['item-1']);

        expect(favorites()).toEqual(['item-1']);
    });
});

describe('SettingsService renamed user settings', () => {
    const createService = createServiceFactory(SettingsService);

    it('should read favourites saved under the old setting keys', async () => {
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: {
                            favourite_spaces: ['room-1'],
                            favourite_parking_spaces: ['bay-1'],
                            favourite_parking: ['bay-2'],
                        },
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;

        await vi.waitFor(() =>
            expect(service.get('favourite_rooms')).toEqual(['room-1']),
        );
        // A value under the new key wins over the old key
        expect(service.get('favourite_parking')).toEqual(['bay-2']);
    });
});

describe('SettingsService user settings', () => {
    const createService = createServiceFactory(SettingsService);

    afterEach(() => vi.useRealTimers());

    it('should save a change made during the read after the stored settings load', async () => {
        let endRead: (reply: unknown) => void = () => undefined;
        vi.mocked(ts_client.metadata.show).mockReturnValue(
            new Promise((resolve) => (endRead = resolve)) as never,
        );
        vi.mocked(ts_client.metadata.update)
            .mockReset()
            .mockResolvedValue(mockReply({}) as never);
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;
        await vi.waitFor(() =>
            expect(ts_client.metadata.show).toHaveBeenCalled(),
        );
        vi.useFakeTimers();

        service.saveUserSetting('font_size', 18);
        await vi.advanceTimersByTimeAsync(2400);
        // A second save that also waits
        service.saveUserSetting('use_24_hour_time', true);
        await vi.advanceTimersByTimeAsync(2400);
        // The saves wait for the stored settings
        expect(ts_client.metadata.update).not.toHaveBeenCalled();
        endRead(
            mockReply({
                settings: {
                    name: 'settings',
                    details: { favourite_rooms: ['room-1'] },
                },
            }),
        );
        await vi.advanceTimersByTimeAsync(0);

        // One request has the stored settings and both changes
        expect(ts_client.metadata.update).toHaveBeenCalledExactlyOnceWith({
            id: 'test-user',
            body: expect.objectContaining({
                details: expect.objectContaining({
                    favourite_rooms: ['room-1'],
                    font_size: 18,
                    use_24_hour_time: true,
                }),
            }),
        });
    });

    it('should not save over stored settings that are text and not JSON', async () => {
        vi.mocked(ts_client.metadata.show).mockResolvedValue(
            mockReply({
                settings: { name: 'settings', details: '{"favourite_rooms":' },
            }) as never,
        );
        vi.mocked(ts_client.metadata.update).mockReset();
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;
        // The read ends as a failed read
        await expect(
            (service as unknown as { _user_settings_loaded: Promise<boolean> })
                ._user_settings_loaded,
        ).resolves.toBe(false);
        vi.useFakeTimers();

        service.saveUserSetting('font_size', 18);
        await vi.advanceTimersByTimeAsync(2400);

        expect(ts_client.metadata.update).not.toHaveBeenCalled();
    });

    it('should log only the kind and the status, and not save, when the settings fail to load', async () => {
        // The body of the failed call has personal data
        vi.mocked(ts_client.metadata.show).mockResolvedValue({
            ok: false,
            error: {
                kind: 'http',
                status: 500,
                message: 'No settings for user@example.com',
                body: { email: 'user@example.com' },
                text: null,
            },
        });
        const warn = vi
            .spyOn(console, 'warn')
            .mockImplementation(() => undefined);
        setDebugLogging(true);
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;

        await vi.waitFor(() =>
            expect(warn).toHaveBeenCalledWith(
                expect.stringContaining('Unable to load user settings'),
                expect.anything(),
                expect.anything(),
                expect.anything(),
                { kind: 'http', status: 500 },
            ),
        );
        setDebugLogging(false);
        warn.mockRestore();

        // A save would replace the stored settings that did not load
        vi.mocked(ts_client.metadata.update).mockClear();
        vi.useFakeTimers();
        service.saveUserSetting('font_size', 18);
        await vi.advanceTimersByTimeAsync(2400);
        expect(ts_client.metadata.update).not.toHaveBeenCalled();
        // The change stays in the app
        expect(service.get('font_size')).toBe(18);
    });

    it('should save changes in one request, merged with the stored settings', async () => {
        // The real operations send to the stub API
        vi.mocked(ts_client.metadata.show).mockReset();
        vi.mocked(ts_client.metadata.update).mockReset();
        const api = startStubApi();
        api.on('GET', '/api/engine/v2/metadata/:id', () => ({
            settings: {
                name: 'settings',
                details: { theme: 'dark', font_size: 16 },
            },
        }));
        api.on('PUT', '/api/engine/v2/metadata/:id', () => ({}));
        const saves = () => api.requests.filter((r) => r.method === 'PUT');
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;
        await vi.waitFor(() => expect(service.get('font_size')).toBe(16));
        vi.useFakeTimers();

        service.saveUserSetting('use_24_hour_time', true);
        await vi.advanceTimersByTimeAsync(1000);
        service.saveUserSetting('font_size', 18);
        // A value that is not JSON, which the 7.x client rejects
        service.saveUserSetting('layout', { columns: 2, width: undefined });

        // Unsaved changes are read before the stored settings
        expect(service.get('font_size')).toBe(18);
        // Each change restarts the 2.4 second wait
        await vi.advanceTimersByTimeAsync(2399);
        expect(saves()).toEqual([]);
        await vi.advanceTimersByTimeAsync(1);
        expect(saves()).toHaveLength(1);
        expect(saves()[0].url.pathname).toBe(
            '/api/engine/v2/metadata/test-user',
        );
        expect(saves()[0].body).toEqual({
            name: 'settings',
            description: '',
            details: {
                theme: 'dark',
                font_size: 18,
                use_24_hour_time: true,
                layout: { columns: 2 },
            },
        });
    });
});

describe('SettingsService colour overrides', () => {
    const createService = createServiceFactory(SettingsService);

    it('should apply the dark overrides to the dark theme only', () => {
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;

        service.setOverrides([
            {
                css_variables: { 'brand-100': '#00afd0' },
                css_variables_dark: { 'base-100': '#101828' },
            },
        ]);

        expect(document.getElementById('css-var-overrides').innerText).toBe(
            'body { --brand-100: #00afd0; } ' +
                'body.theme-dark { --base-100: #101828; }',
        );
        service.setOverrides([]);
    });
});

describe('SettingsService theme', () => {
    const createService = createServiceFactory(SettingsService);

    // Setting signals are cached per module, so this test must be the first
    // to create the `allow_dark_mode` signal.
    it('should use the light theme when dark mode is not set', async () => {
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: { theme: 'dark' },
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;
        service.setDebugOverride('app.allow_dark_mode', null);
        await vi.waitFor(() => expect(service.get('theme')).toBe('dark'));
        expect(service.theme).toBe('light');
        expect(service.theme_signal()).toBe('light');
        service.setDebugOverride('app.allow_dark_mode', undefined);
    });

    it('should use the light theme when dark mode is disabled', async () => {
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: { theme: 'dark' },
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        setCurrentUser({ id: 'test-user' } as any);
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;
        service.setOverrides([{ allow_dark_mode: false }]);
        // Signals created before init completes must read the overrides.
        expect(service.signal('allow_dark_mode', true)()).toBe(false);
        await vi.waitFor(() => expect(service.get('theme')).toBe('dark'));
        expect(service.theme_signal()).toBe('light');
    });
});

describe('SettingsService debug overrides', () => {
    const createService = createServiceFactory(SettingsService);
    const SHARED = 'PLACEOS.setting_overrides';
    const APP = 'PLACEOS.setting_overrides.PlaceOS';

    afterEach(() => {
        localStorage.removeItem(SHARED);
        localStorage.removeItem(APP);
    });

    it('should layer app overrides over shared ones and write the app key', () => {
        localStorage.setItem(
            SHARED,
            JSON.stringify({ 'app.title': 'Shared', 'app.mode': 'all' }),
        );
        localStorage.setItem(APP, JSON.stringify({ 'app.title': 'This app' }));
        const service = createService({
            providers: [MockProvider(Title, { setTitle: vi.fn() })],
        }).service;
        expect(service.debug_overrides()).toEqual({
            'app.title': 'This app',
            'app.mode': 'all',
        });

        service.setDebugOverride('app.size', 2);
        expect(JSON.parse(localStorage.getItem(APP))).toEqual({
            'app.title': 'This app',
            'app.size': 2,
        });
        expect(JSON.parse(localStorage.getItem(SHARED))).toEqual({
            'app.title': 'Shared',
            'app.mode': 'all',
        });

        // Removing a key also removes it from the shared overrides
        service.setDebugOverride('app.mode', undefined);
        expect(service.debug_overrides()['app.mode']).toBeUndefined();
        expect(JSON.parse(localStorage.getItem(SHARED))).toEqual({
            'app.title': 'Shared',
        });
    });
});
