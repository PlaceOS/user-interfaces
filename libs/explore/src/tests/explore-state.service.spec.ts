import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createServiceFactory, SpectatorService } from '@ngneat/spectator';
import { OrganisationService, SettingsService } from '@placeos/common';
import { systems } from '@placeos/ts-client';
import { mockPage } from '@placeos/ts-client/compat';
import { SpacesService } from 'libs/events/src/lib/spaces.service';
import { of } from 'rxjs';

import { ExploreStateService } from '../lib/explore-state.service';

vi.mock('@placeos/ts-client');

import { MockProvider } from 'ng-mocks';

describe('ExploreStateService', () => {
    let spectator: SpectatorService<ExploreStateService>;
    const settings_overrides = signal([]);
    const active_levels = signal([{ id: 'lvl-1' }, { id: 'lvl-2' }]);
    const createService = createServiceFactory({
        service: ExploreStateService,
        providers: [
            MockProvider(OrganisationService, {
                initialised: signal(true),
                active_building: signal({ id: 'bld-1' }),
                levelsForBuilding: vi.fn(() => [
                    { id: 'lvl-1' },
                    { id: 'lvl-2' },
                ]),
                levelWithID: vi.fn((l) =>
                    [{ id: 'lvl-1' }, { id: 'lvl-2' }].find((lvl) =>
                        l.includes(lvl.id),
                    ),
                ),
                active_levels,
            } as any),
            MockProvider(SpacesService, {
                list: of([
                    { id: 'space-1', zones: ['bld-1', 'lvl-1'] },
                    { id: 'space-2', zones: ['bld-2', 'lvl-2'] },
                ]),
            } as any),
            MockProvider(SettingsService, {
                get: vi.fn(),
                overrides: settings_overrides,
            }),
        ],
    });

    beforeEach(() => {
        settings_overrides.set([]);
        active_levels.set([{ id: 'lvl-1' }, { id: 'lvl-2' }]);
        spectator = createService();
    });

    it('should select the first active level when the level is not active', () => {
        TestBed.tick();
        expect(spectator.service.level()).toEqual({ id: 'lvl-1' });

        // The current level is still active, so keep it
        active_levels.set([{ id: 'lvl-2' }, { id: 'lvl-1' }]);
        TestBed.tick();
        expect(spectator.service.level()).toEqual({ id: 'lvl-1' });

        active_levels.set([{ id: 'lvl-2' }]);
        TestBed.tick();
        expect(spectator.service.level()).toEqual({ id: 'lvl-2' });
    });

    it('should load the systems of the active level as spaces, and none when the query fails', async () => {
        vi.mocked(systems.query).mockResolvedValue(
            mockPage({
                data: [{ id: 'sys-1', email: 'Room-1@Place.Tech' }],
            }) as any,
        );
        TestBed.tick();
        await TestBed.inject(ApplicationRef).whenStable();
        // Systems become `Space` objects, which lower case the email
        expect(spectator.service.spaces().map((_) => _.email)).toEqual([
            'room-1@place.tech',
        ]);
        expect(systems.query).toHaveBeenLastCalledWith(
            { zone_id: ['lvl-1'], limit: 50 },
            expect.anything(),
        );

        vi.mocked(systems.query).mockResolvedValue({
            ok: false,
            error: { kind: 'network', message: 'offline' },
        });
        active_levels.set([{ id: 'lvl-2' }]);
        TestBed.tick();
        await TestBed.inject(ApplicationRef).whenStable();
        expect(systems.query).toHaveBeenLastCalledWith(
            { zone_id: ['lvl-2'], limit: 50 },
            expect.anything(),
        );
        // A resource in error throws on read, so this needs the fallback
        expect(spectator.service.spaces()).toEqual([]);
    });

    it('should clear every group and restore the default options on reset', () => {
        Object.assign(spectator.inject(SettingsService), {
            get: (name: string) =>
                name === 'app.explore.disable' ? 'parking' : undefined,
        });
        spectator.service.setFeatures('desks', [{ location: 'desk-1' }]);
        spectator.service.setActions('desks', [{ id: 'desk-1' } as any]);
        spectator.service.setLabels('desks', [{ location: 'desk-1' } as any]);
        spectator.service.setStyles('desks', { '#desk-1': {} });
        spectator.service.setOptions({ is_public: true, disable: [] });
        spectator.service.setPositions(4, { x: 0, y: 0 });

        spectator.service.reset();

        expect(spectator.service.map_features()).toEqual([]);
        expect(spectator.service.map_actions()).toEqual([]);
        expect(spectator.service.map_labels()).toEqual([]);
        expect(spectator.service.map_styles()).toEqual({
            '#zones': { display: 'none' },
            '#Zones': { display: 'none' },
            text: { display: 'none' },
        });
        expect(spectator.service.options()).toEqual({
            is_public: false,
            disable: ['zones', 'devices', 'sensors', 'parking'],
        });
        expect(spectator.service.positions).toEqual({
            zoom: 1,
            center: { x: 0.5, y: 0.5 },
        });
    });

    it('should find map items by ID and skip excluded groups', () => {
        spectator.service.setStyles('spaces', { '#room-1': {} });
        spectator.service.setFeatures('desks', [{ location: 'desk-1' } as any]);
        spectator.service.setActions('desks', [{ id: 'desk-1' } as any]);
        spectator.service.setLabels('zones', [{ location: 'zone-1' } as any]);

        expect(spectator.service.has('style', 'room-1')).toBe(true);
        expect(spectator.service.has('style', 'room-1', ['spaces'])).toBe(
            false,
        );
        expect(spectator.service.has('feature', 'desk-1')).toBe(true);
        expect(spectator.service.has('feature', 'desk-1', ['desks'])).toBe(
            false,
        );
        expect(spectator.service.has('action', 'desk-1')).toBe(true);
        expect(spectator.service.has('label', 'zone-1')).toBe(true);
        expect(spectator.service.has('label', 'room-1')).toBe(false);
    });

    it('should handle changes to map features', async () => {
        let feats = spectator.service.map_features();
        expect(feats).toEqual([]);
        spectator.service.setFeatures('spaces', [{ id: 'first' } as any]);
        feats = spectator.service.map_features();
        expect(feats).toEqual([{ id: 'first' }]);
        spectator.service.setFeatures('other', [{ id: 'second' } as any]);
        feats = spectator.service.map_features();
        expect(feats).toEqual([{ id: 'first' }, { id: 'second' }]);
    });

    it('should toggle zone and sensor features independently', () => {
        spectator.service.setFeatures('zones', [{ id: 'zone' } as any]);
        spectator.service.setFeatures('sensors', [{ id: 'sensor' } as any]);

        spectator.service.setOptions({ disable: ['zones'] });
        expect(spectator.service.map_features()).toEqual([{ id: 'sensor' }]);

        spectator.service.setOptions({ disable: ['sensors'] });
        expect(spectator.service.map_features()).toEqual([{ id: 'zone' }]);
    });

    it('should hide the zone canvas with the zones', () => {
        spectator.service.setFeatures('zones-canvas', [{ location: 'canvas' }]);

        expect(spectator.service.map_features()).toEqual([]);
        spectator.service.setOptions({ disable: [] });
        expect(spectator.service.map_features()).toEqual([
            { location: 'canvas' },
        ]);
    });

    it('should keep groups locked by settings off when options enable them', () => {
        // A new `get` on this instance, so other tests keep the shared mock
        Object.assign(spectator.inject(SettingsService), {
            get: (name: string) =>
                name === 'app.explore.disable' ? 'sensors' : undefined,
        });
        spectator.service.setFeatures('sensors', [{ location: 'sensor' }]);
        spectator.service.setFeatures('desks', [{ location: 'desk' }]);

        spectator.service.setOptions({ disable: [] });

        expect(spectator.service.options().disable).toEqual(['sensors']);
        expect(spectator.service.map_features()).toEqual([
            { location: 'desk' },
        ]);
    });

    it('should handle changes to map actions', async () => {
        let actions = spectator.service.map_actions();
        expect(actions).toEqual([]);
        spectator.service.setActions('spaces', [{ id: 'first' } as any]);
        actions = spectator.service.map_actions();
        expect(actions).toEqual([{ id: 'first' }]);
        spectator.service.setActions('other', [{ id: 'second' } as any]);
        actions = spectator.service.map_actions();
        expect(actions).toEqual([{ id: 'first' }, { id: 'second' }]);
    });

    it('should handle changes to map labels', async () => {
        let labels = spectator.service.map_labels();
        expect(labels).toEqual([]);
        spectator.service.setLabels('spaces', [{ id: 'first' } as any]);
        labels = spectator.service.map_labels();
        expect(labels).toEqual([{ id: 'first' }]);
        spectator.service.setLabels('zones', [{ id: 'second' } as any]);
        labels = spectator.service.map_labels();
        expect(labels).toEqual([{ id: 'first' }]);
        spectator.service.setOptions({ disable: [] });
        labels = spectator.service.map_labels();
        expect(labels).toEqual([{ id: 'first' }, { id: 'second' }]);
    });

    it('should handle changes to map styles', async () => {
        const DEFAULTS = {
            '#zones': { display: 'none' },
            '#Zones': { display: 'none' },
            text: { display: 'none' },
        };
        let styles = spectator.service.map_styles();
        expect(styles).toEqual({ ...DEFAULTS });
        spectator.service.setStyles('spaces', { space1: {} });
        styles = spectator.service.map_styles();
        expect(styles).toEqual({ ...DEFAULTS, space1: {} });
        spectator.service.setStyles('other', { zones1: {} });
        styles = spectator.service.map_styles();
        expect(styles).toEqual({ ...DEFAULTS, space1: {}, zones1: {} });
    });

    it('should retain disabled styles after reset', async () => {
        (spectator.inject(SettingsService) as any).get = vi.fn(
            (name: string) =>
                name === 'app.explore.disable_styles' ? 'parking' : undefined,
        );
        spectator.service.reset();
        spectator.service.setStyles('parking', { parking1: {} });
        spectator.service.setStyles('spaces', { space1: {} });

        const styles = spectator.service.map_styles();
        expect(styles).toEqual({
            '#zones': { display: 'none' },
            '#Zones': { display: 'none' },
            text: { display: 'none' },
            space1: {},
        });
    });

    it('should apply disabled actions from settings', async () => {
        (spectator.inject(SettingsService) as any).get = vi.fn(
            (name: string) =>
                name === 'app.explore.disable_actions' ? 'parking' : undefined,
        );
        spectator.service.setActions('parking', [{ id: 'park-1' } as any]);
        spectator.service.setActions('spaces', [{ id: 'space-1' } as any]);
        const actions = spectator.service.map_actions();
        expect(actions).toEqual([{ id: 'space-1' }]);
    });

    it('should apply disabled features from settings', async () => {
        (spectator.inject(SettingsService) as any).get = vi.fn(
            (name: string) =>
                name === 'app.explore.disable_features' ? 'parking' : undefined,
        );
        spectator.service.setFeatures('parking', [{ id: 'park-1' } as any]);
        spectator.service.setFeatures('spaces', [{ id: 'space-1' } as any]);
        const features = spectator.service.map_features();
        expect(features).toEqual([{ id: 'space-1' }]);
    });

    it('should apply disabled labels from settings', async () => {
        (spectator.inject(SettingsService) as any).get = vi.fn(
            (name: string) =>
                name === 'app.explore.disable_labels' ? 'parking' : undefined,
        );
        spectator.service.setLabels('parking', [{ id: 'park-1' } as any]);
        spectator.service.setLabels('spaces', [{ id: 'space-1' } as any]);
        const labels = spectator.service.map_labels();
        expect(labels).toEqual([{ id: 'space-1' }]);
    });

    it('should apply disabled styles when settings overrides change', async () => {
        let disable_styles;
        (spectator.inject(SettingsService) as any).get = vi.fn(
            (name: string) =>
                name === 'app.explore.disable_styles'
                    ? disable_styles
                    : undefined,
        );
        spectator.service.reset();
        spectator.service.setStyles('parking', { parking1: {} });

        let styles = spectator.service.map_styles();
        expect(styles).toEqual({
            '#zones': { display: 'none' },
            '#Zones': { display: 'none' },
            text: { display: 'none' },
            parking1: {},
        });

        disable_styles = 'parking';
        settings_overrides.set([{ explore: { disable_styles } }]);

        styles = spectator.service.map_styles();
        expect(styles).toEqual({
            '#zones': { display: 'none' },
            '#Zones': { display: 'none' },
            text: { display: 'none' },
        });
    });

    it('should list groups locked off by settings', () => {
        let disable: string | undefined;
        (spectator.inject(SettingsService) as any).get = vi.fn(
            (name: string) =>
                name === 'app.explore.disable' ? disable : undefined,
        );
        expect(spectator.service.locked_groups()).toEqual([]);

        disable = 'devices, sensors';
        settings_overrides.set([{ explore: { disable } }]);

        expect(spectator.service.locked_groups()).toEqual([
            'devices',
            'sensors',
        ]);
    });
});
