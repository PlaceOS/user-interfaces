import { signal } from '@angular/core';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';

import { MapsPeopleService } from '../lib/mapspeople.service';
import { OrganisationService } from '../lib/org/organisation.service';
import { SettingsService } from '../lib/settings.service';
import { createSettingsServiceMock } from './test-helpers';

describe('MapsPeopleService', () => {
    let spectator: SpectatorService<MapsPeopleService>;
    const settings = createSettingsServiceMock();
    const org = {
        initialised: signal(true),
        active_building: signal({ id: 'bld-1' }),
    };
    const createService = createServiceFactory({
        service: MapsPeopleService,
        providers: [
            { provide: SettingsService, useValue: settings },
            { provide: OrganisationService, useValue: org },
        ],
    });

    /** Set the MapsPeople keys and the zones that use MapsPeople */
    const configure = (keys: Record<string, string>, use_zones: string[]) =>
        settings.get.mockImplementation(
            (key: string) =>
                ({
                    'app.maps_people.keys': keys,
                    'app.maps_people.use_zones': use_zones,
                })[key],
        );

    beforeEach(() => {
        org.initialised.set(true);
        org.active_building.set({ id: 'bld-1' });
        spectator = createService();
    });

    // The service adds the MapsIndoors SDK script when it is available.
    // jsdom does not load it, but remove it so no test sees it.
    afterEach(() =>
        document
            .querySelectorAll('script[src*="mapsindoors"]')
            .forEach((_) => _.remove()),
    );

    it('should be available only for the zones that use it', () => {
        configure({ mapsindoors: 'key' }, ['bld-1']);
        expect(spectator.service.available()).toBe(true);

        configure({ mapsindoors: 'key' }, ['bld-2']);
        expect(spectator.service.available()).toBe(false);
        spectator.service.setCustomZone('bld-2');
        expect(spectator.service.available()).toBe(true);

        configure({ mapsindoors: 'key' }, ['*']);
        spectator.service.setCustomZone('');
        expect(spectator.service.available()).toBe(true);
    });

    it('should not be available without a key or a loaded building', () => {
        configure({ google: 'key' }, ['*']);
        expect(spectator.service.available()).toBe(false);

        configure({ mapsindoors: 'key' }, ['*']);
        org.initialised.set(false);
        expect(spectator.service.available()).toBe(false);

        org.initialised.set(true);
        expect(spectator.service.available()).toBe(true);

        org.active_building.set(null);
        expect(spectator.service.available()).toBe(false);
    });
});
