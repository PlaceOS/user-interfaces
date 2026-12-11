import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    ActivatedRoute,
    convertToParamMap,
    provideRouter,
} from '@angular/router';

import { DbService } from '../app/data/db';
import { PlaceOSService } from '../app/data/placeos.service';
import { StoreService } from '../app/data/store.service';
import { ProjectDetailComponent } from '../app/pages/project-detail.component';
import { MapDbService } from './map-db';

describe('ProjectDetailComponent', () => {
    const placeos = {
        mode: () => 'domain',
        saveFloorplanMetadata: vi.fn(),
    };
    let store: StoreService;
    let project_id: string;

    beforeEach(async () => {
        placeos.saveFloorplanMetadata.mockReset();
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                provideRouter([]),
                { provide: DbService, useClass: MapDbService },
                { provide: PlaceOSService, useValue: placeos },
                {
                    provide: ActivatedRoute,
                    useFactory: () => ({
                        snapshot: {
                            paramMap: convertToParamMap({ id: project_id }),
                        },
                    }),
                },
            ],
        });
        store = TestBed.inject(StoreService);
        project_id = (await store.createProject('Sydney HQ')).id;
        await store.addFloorplan(project_id, 'Ground', 0, 'level-0');
        await store.addFloorplan(project_id, 'First', 1, 'level-1');
    });

    it('swaps two floors and shows a PlaceOS failure that a later save would hide', async () => {
        const page = TestBed.createComponent(
            ProjectDetailComponent,
        ).componentInstance;
        await vi.waitFor(() => expect(page.loading()).toBe(false));
        // The floors save in their new order: First, then Ground
        placeos.saveFloorplanMetadata
            .mockRejectedValueOnce(new Error('refused'))
            .mockResolvedValueOnce(undefined);

        await page.moveFloor(page.floorplans()[0], 1);

        expect(page.floorplans().map((f) => f.floor_name)).toEqual([
            'First',
            'Ground',
        ]);
        const [listed] = await store.listProjects();
        expect(listed.floorplans?.map((f) => f.floor_name)).toEqual([
            'First',
            'Ground',
        ]);
        // The second save cleared the shared error; the page still shows it
        expect(store.server_save_error()).toBe('');
        expect(page.error()).toContain('Saved in this browser only');
        expect(page.reordering()).toBe(false);
    });
});
