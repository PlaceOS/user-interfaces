import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import * as ts_client from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';

import { LocaleService } from '../lib/locale.service';

vi.mock('@placeos/ts-client', { spy: true });

describe('LocaleService', () => {
    let spectator: SpectatorService<LocaleService>;
    const createService = createServiceFactory(LocaleService);

    const flush = () => new Promise((resolve) => setTimeout(resolve));

    function storeLocale(
        locale: string,
        mappings: Record<string, string>,
        cached_at = Date.now(),
    ) {
        localStorage.setItem(
            `APP.locale.${locale}`,
            JSON.stringify({ cached_at, locale, mappings }),
        );
    }

    beforeEach(() => {
        localStorage.clear();
        (global as any).fetch = vi.fn(async () => ({ ok: false }));
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        spectator = createService();
    });

    afterEach(() => {
        delete global.fetch;
        vi.restoreAllMocks();
    });

    it('should default to en-AU', () => {
        expect(spectator.service.locale).toBe('en-AU');
        expect(spectator.service.getLocaleShort()).toBe('en');
        expect(spectator.service.default_locale).toBe('en-AU');
    });

    it('should return the key when there is no mapping', () => {
        expect(spectator.service.get('SOME.MISSING_KEY')).toBe(
            'SOME.MISSING_KEY',
        );
    });

    it('should persist the set locale', () => {
        spectator.service.setLocale('fr-FR');
        expect(spectator.service.locale).toBe('fr-FR');
        expect(spectator.service.getLocaleShort()).toBe('fr');
        expect(localStorage.getItem('APP.locale')).toBe('fr-FR');
    });

    it('should set the page language to the set locale', () => {
        spectator.service.setLocale('ja-JP');
        expect(document.documentElement.lang).toBe('ja-JP');
    });

    it('should notify of locale changes', () => {
        const before = spectator.service.changes();
        spectator.service.setLocale('fr-FR');
        expect(spectator.service.changes()).toBeGreaterThan(before);
    });

    it('should use cached locale mappings from localStorage', async () => {
        storeLocale('fr-FR', { 'COMMON.HELLO': 'Bonjour' });
        spectator.service.setLocale('fr-FR');
        expect(spectator.service.get('COMMON.HELLO')).toBe('Bonjour');
    });

    it('should discard cached mappings older than the maximum age', async () => {
        const week_ago = Date.now() - 8 * 24 * 60 * 60 * 1000;
        storeLocale('fr-FR', { 'COMMON.HELLO': 'Bonjour' }, week_ago);
        spectator.service.setLocale('fr-FR');
        await flush();
        expect(spectator.service.get('COMMON.HELLO')).toBe('COMMON.HELLO');
        expect(localStorage.getItem('APP.locale.fr-FR')).toBe(null);
    });

    it('should replace cached mappings with the latest once loaded', async () => {
        storeLocale('fr-FR', { 'COMMON.HELLO': 'Bonjour' });
        (global as any).fetch = vi.fn(async () => ({
            ok: true,
            json: async () => ({ COMMON: { HELLO: 'Salut' } }),
        }));

        spectator.service.setLocale('fr-FR');
        // Cached value is displayed straight away...
        expect(spectator.service.get('COMMON.HELLO')).toBe('Bonjour');
        await flush();

        // ...and replaced with the latest, which is cached for the next load.
        expect(global.fetch).toHaveBeenCalledWith('assets/locale/fr-FR.json');
        expect(spectator.service.get('COMMON.HELLO')).toBe('Salut');
        expect(
            JSON.parse(localStorage.getItem('APP.locale.fr-FR')).mappings,
        ).toEqual({ 'COMMON.HELLO': 'Salut' });
    });

    it('should keep cached mappings when the latest fail to load', async () => {
        storeLocale('fr-FR', { 'COMMON.HELLO': 'Bonjour' });
        spectator.service.setLocale('fr-FR');
        await flush();
        expect(global.fetch).toHaveBeenCalled();
        expect(spectator.service.get('COMMON.HELLO')).toBe('Bonjour');
    });

    it('should keep cached mappings and load again after a network failure', async () => {
        storeLocale('fr-FR', { 'COMMON.HELLO': 'Bonjour' });
        (global as any).fetch = vi.fn(async () => {
            throw new TypeError('Load failed');
        });
        spectator.service.setLocale('fr-FR');
        await flush();
        expect(spectator.service.get('COMMON.HELLO')).toBe('Bonjour');

        (global as any).fetch = vi.fn(async () => ({
            ok: true,
            json: async () => ({ COMMON: { HELLO: 'Salut' } }),
        }));
        spectator.service.setLocale('fr-FR');
        await spectator.service.loaded();
        expect(global.fetch).toHaveBeenCalledWith('assets/locale/fr-FR.json');
        expect(spectator.service.get('COMMON.HELLO')).toBe('Salut');
    });

    it('should fetch locale mappings when not cached', async () => {
        (global as any).fetch = vi.fn(async () => ({
            ok: true,
            json: async () => ({ COMMON: { HELLO: 'Hola' } }),
        }));
        spectator.service.setLocale('es-ES');
        await flush();
        expect(global.fetch).toHaveBeenCalledWith('assets/locale/es-ES.json');
        expect(spectator.service.get('COMMON.HELLO')).toBe('Hola');
    });

    it('should interpolate arguments into translations', async () => {
        storeLocale('fr-FR', {
            'COMMON.GREET': 'Bonjour {{ name }}',
        });
        spectator.service.setLocale('fr-FR');
        await flush();
        expect(spectator.service.get('COMMON.GREET', { name: 'Alex' })).toBe(
            'Bonjour Alex',
        );
    });

    it('should handle plural mappings', async () => {
        storeLocale('fr-FR', {
            'COMMON.ITEM': 'un objet',
            'COMMON.ITEM_2': 'deux objets',
            'COMMON.ITEM_N': 'des objets',
        });
        spectator.service.setLocale('fr-FR');
        await flush();
        expect(spectator.service.get('COMMON.ITEM', {}, 2)).toBe('deux objets');
        expect(spectator.service.get('COMMON.ITEM', {}, 5)).toBe('des objets');
        expect(spectator.service.get('COMMON.ITEM')).toBe('un objet');
    });

    it('should fall back to the fetched default locale for missing keys', async () => {
        (global as any).fetch = vi.fn(async (url: string) => ({
            ok: true,
            json: async () =>
                url.endsWith('en-AU.json')
                    ? { COMMON: { HELLO: 'Hello', BYE: 'Goodbye' } }
                    : { COMMON: { HELLO: 'Bonjour' } },
        }));
        spectator.service.setLocale('fr-FR');
        await spectator.service.loaded();
        expect(spectator.service.get('COMMON.HELLO')).toBe('Bonjour');
        expect(spectator.service.get('COMMON.BYE')).toBe('Goodbye');
    });

    it('should apply zone overrides to the locale file', async () => {
        (global as any).fetch = vi.fn(async () => ({
            ok: true,
            json: async () => ({ COMMON: { HELLO: 'Hello', BYE: 'Goodbye' } }),
        }));
        vi.mocked(ts_client.metadata.show).mockResolvedValue(
            mockReply({
                'locale_en-AU': {
                    name: 'locale_en-AU',
                    description: '',
                    details: { COMMON: { HELLO: 'G’day' } },
                    parent_id: 'zone-1',
                    schema_id: null,
                    editors: [],
                    modified_by_id: null,
                    updated_at: 0,
                    created_at: 0,
                },
            }),
        );
        spectator.service.zone_id = 'zone-1';
        spectator.service.setLocale('en-AU');
        await spectator.service.loaded();
        expect(ts_client.metadata.show).toHaveBeenCalledWith({
            id: 'zone-1',
            name: 'locale_en-AU',
        });
        expect(spectator.service.get('COMMON.HELLO')).toBe('G’day');
        expect(spectator.service.get('COMMON.BYE')).toBe('Goodbye');
    });

    it('should load the locale file when zone overrides fail', async () => {
        (global as any).fetch = vi.fn(async () => ({
            ok: true,
            json: async () => ({ COMMON: { HELLO: 'Hello' } }),
        }));
        vi.mocked(ts_client.metadata.show).mockRejectedValue(
            new Error('offline'),
        );
        spectator.service.zone_id = 'zone-1';
        spectator.service.setLocale('en-AU');
        await spectator.service.loaded();
        expect(spectator.service.get('COMMON.HELLO')).toBe('Hello');
    });

    it('should use the cached default locale before it loads', () => {
        storeLocale('en-AU', { 'COMMON.HELLO': 'Hello' });
        const service = new LocaleService();
        expect(service.get('COMMON.HELLO')).toBe('Hello');
    });

    it('should preload the bundled locale file', async () => {
        (global as any).fetch = vi.fn(async () => ({
            ok: true,
            json: async () => ({ COMMON: { HELLO: 'Hello' } }),
        }));
        await spectator.service.preload();
        expect(spectator.service.get('COMMON.HELLO')).toBe('Hello');
    });

    it('should keep zone overrides when a preload finishes last', async () => {
        const response = {
            ok: true,
            json: async () => ({ COMMON: { HELLO: 'Hello' } }),
        };
        let release: () => void = () => undefined;
        const gate = new Promise<void>((resolve) => (release = resolve));
        (global as any).fetch = vi
            .fn()
            .mockImplementationOnce(async () => gate.then(() => response))
            .mockImplementation(async () => response);
        vi.mocked(ts_client.metadata.show).mockResolvedValue(
            mockReply({
                'locale_en-AU': {
                    name: 'locale_en-AU',
                    description: '',
                    details: { COMMON: { HELLO: 'G’day' } },
                    parent_id: 'zone-1',
                    schema_id: null,
                    editors: [],
                    modified_by_id: null,
                    updated_at: 0,
                    created_at: 0,
                },
            }),
        );
        const preload = spectator.service.preload();
        spectator.service.zone_id = 'zone-1';
        spectator.service.setLocale('en-AU');
        await spectator.service.loaded();
        release();
        await preload;
        expect(spectator.service.get('COMMON.HELLO')).toBe('G’day');
    });

    it('should fall back to the key when locale loading fails', async () => {
        spectator.service.setLocale('de-DE');
        await flush();
        expect(spectator.service.get('COMMON.HELLO')).toBe('COMMON.HELLO');
    });
});
