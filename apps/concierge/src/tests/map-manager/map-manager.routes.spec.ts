import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { OrganisationService } from '@placeos/common';

import { MapManagementService } from '../../app/map-manager/map-management.service';
import {
    convert3dGuard,
    wayfindingGuard,
} from '../../app/map-manager/map-manager.routes';

describe('convert3dGuard', () => {
    const can_convert_3d = signal(true);
    const active_settings_ready = signal(false);
    let initialised: () => void;

    const visit = () =>
        TestBed.runInInjectionContext(() =>
            convert3dGuard({} as never, {} as never),
        ) as Promise<boolean | UrlTree>;

    beforeEach(() => {
        can_convert_3d.set(true);
        active_settings_ready.set(true);
        const loading = new Promise<void>((done) => (initialised = done));
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                { provide: MapManagementService, useValue: { can_convert_3d } },
                {
                    provide: OrganisationService,
                    useValue: {
                        waitUntilInitialised: () => loading,
                        active_settings_ready,
                    },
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

    it('reads the setting once the settings of the building are in effect', async () => {
        active_settings_ready.set(false);
        let result: boolean | UrlTree | undefined;
        visit().then((value) => (result = value));
        initialised();
        await new Promise((done) => setTimeout(done, 20));
        TestBed.tick();
        expect(result).toBeUndefined();

        can_convert_3d.set(false);
        active_settings_ready.set(true);
        TestBed.tick();
        await new Promise((done) => setTimeout(done, 20));
        expect(result).toBeInstanceOf(UrlTree);
    });
});

describe('wayfindingGuard', () => {
    const wayfinding = signal(false);

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                { provide: MapManagementService, useValue: { wayfinding } },
                {
                    provide: OrganisationService,
                    useValue: {
                        waitUntilInitialised: () => Promise.resolve(),
                        active_settings_ready: signal(true),
                    },
                },
            ],
        });
    });

    const visit = () =>
        TestBed.runInInjectionContext(() =>
            wayfindingGuard({} as never, {} as never),
        ) as Promise<boolean | UrlTree>;

    it('opens the wayfinding page only when wayfinding is on', async () => {
        wayfinding.set(false);
        expect(await visit()).toBeInstanceOf(UrlTree);
        wayfinding.set(true);
        expect(await visit()).toBe(true);
    });
});
