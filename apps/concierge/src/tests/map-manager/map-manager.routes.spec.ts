import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { OrganisationService } from '@placeos/common';

import { MapManagementService } from '../../app/map-manager/map-management.service';
import { convert3dGuard } from '../../app/map-manager/map-manager.routes';

describe('convert3dGuard', () => {
    const can_convert_3d = signal(true);
    let initialised: () => void;

    const visit = () =>
        TestBed.runInInjectionContext(() =>
            convert3dGuard({} as never, {} as never),
        ) as Promise<boolean | UrlTree>;

    beforeEach(() => {
        can_convert_3d.set(true);
        const loading = new Promise<void>((done) => (initialised = done));
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                { provide: MapManagementService, useValue: { can_convert_3d } },
                {
                    provide: OrganisationService,
                    useValue: { waitUntilInitialised: () => loading },
                },
            ],
        });
    });

    it('lets the 3D page open', async () => {
        initialised();
        expect(await visit()).toBe(true);
    });

    it('goes to the list of maps when converting to 3D is turned off', async () => {
        can_convert_3d.set(false);
        initialised();
        const result = await visit();
        expect(result).toBeInstanceOf(UrlTree);
        expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe(
            '/map-management',
        );
    });

    it('reads the setting once the organisation has loaded', async () => {
        const result = visit();
        // The building's settings arrive with the organisation
        can_convert_3d.set(false);
        initialised();
        expect(await result).toBeInstanceOf(UrlTree);
    });
});
