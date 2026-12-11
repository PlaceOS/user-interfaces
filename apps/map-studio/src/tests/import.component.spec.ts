import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    ActivatedRoute,
    convertToParamMap,
    provideRouter,
} from '@angular/router';

import { DbService } from '../app/data/db';
import { StoreService } from '../app/data/store.service';
import { UNGROUPED_LAYER } from '../app/data/svg-import';
import { ImportComponent } from '../app/pages/import.component';
import { MapDbService } from './map-db';

const PLAN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
    <g id="bookings">
        <rect id="room-1" width="10" height="10"/>
        <rect id="room-2" width="10" height="10"/>
    </g>
    <rect id="loose-1" width="10" height="10"/>
</svg>`;

describe('ImportComponent', () => {
    /** jsdom files have no `text()`, so hand over a stand-in that does */
    const svgFile = () =>
        ({ name: 'plan.svg', text: async () => PLAN }) as unknown as File;

    /** Value of `?project=` on the import page */
    let project: string | null;

    const open = () => {
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                provideRouter([]),
                { provide: DbService, useClass: MapDbService },
                {
                    provide: ActivatedRoute,
                    useValue: {
                        snapshot: {
                            queryParamMap: convertToParamMap(
                                project ? { project } : {},
                            ),
                        },
                    },
                },
            ],
        });
        return TestBed.createComponent(ImportComponent).componentInstance;
    };

    const excluded = (page: ImportComponent) =>
        page
            .mappings()
            .filter((mapping) => mapping.excluded)
            .map((mapping) => mapping.svgId);

    beforeEach(() => (project = null));

    it('keeps choices made per object when the layer filter runs again', async () => {
        const page = open();
        await page.handleFile(svgFile());
        expect(page.step()).toBe('review');

        page.toggleLayer(UNGROUPED_LAYER);
        page.applyLayerFilter();
        page.updateMapping('room-1', { excluded: true });
        expect(excluded(page)).toEqual(['room-1', 'loose-1']);

        // Back to the layer step: turn the ungrouped layer on again
        page.toggleLayer(UNGROUPED_LAYER);
        page.applyLayerFilter();

        expect(excluded(page)).toEqual(['room-1']);
    });

    it('does not make a new project when the project to import into is gone', async () => {
        project = 'deleted-project';
        const page = open();
        const store = TestBed.inject(StoreService);
        const imported = vi.spyOn(store, 'importSvg');
        await vi.waitFor(() => expect(page.project_missing()).toBe(true));
        await page.handleFile(svgFile());

        await page.runImport();

        expect(imported).not.toHaveBeenCalled();
        expect(page.error()).toContain('not found');
        expect(await store.listProjects()).toEqual([]);
    });
});
