import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { DbService } from '../app/data/db';
import { PlaceOSService } from '../app/data/placeos.service';
import { StoreService } from '../app/data/store.service';
import { analyzeSvg } from '../app/data/svg-import';
import { MapDbService } from './map-db';

/** Default PlaceOS zone list: two levels under any parent */
const levels = async (..._args: unknown[]) => [
    { id: 'level-1', name: 'Level 1', display_name: 'Level 1' },
    { id: 'level-2', name: 'Level 2', display_name: 'Level 2' },
];

describe('StoreService', () => {
    let store: StoreService;
    const placeos = {
        mode: () => 'domain',
        getFloorplanMetadata: vi.fn(async (level_id: string) =>
            level_id === 'level-1'
                ? {
                      floor_name: 'Saved Level 1',
                      background_color: '#123456',
                      canvas_state: {
                          objects: [{ id: 'saved-room', label: 'Saved Room' }],
                      },
                  }
                : null,
        ),
        saveFloorplanMetadata: vi.fn(
            async (): Promise<string | undefined> => undefined,
        ),
        getZone: vi.fn(async (id: string) =>
            id === 'building-1'
                ? { id, name: 'Sydney HQ', display_name: 'Sydney HQ' }
                : { id, name: id, display_name: id, parent_id: 'building-1' },
        ),
        getZones: vi.fn(levels),
        getActiveOrganisation: vi.fn(async () => null as unknown),
    };

    afterEach(() => vi.restoreAllMocks());

    beforeEach(() => {
        vi.clearAllMocks();
        placeos.getZones.mockImplementation(levels);
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                { provide: DbService, useClass: MapDbService },
                { provide: PlaceOSService, useValue: placeos },
            ],
        });
        store = TestBed.inject(StoreService);
    });

    it('nests floorplans under their project and cascades deletes', async () => {
        const project = await store.createProject('Sydney HQ', 'Tower A');
        const floorplan = await store.addFloorplan(project.id, 'Level 1');
        await store.createObject(floorplan.id, { label: 'Room 1' });

        const listed = await store.listProjects();
        expect(listed).toHaveLength(1);
        expect(listed[0].floorplans).toHaveLength(1);
        expect(await store.listObjects(floorplan.id)).toHaveLength(1);

        await store.deleteProject(project.id);
        expect(await store.listProjects()).toHaveLength(0);
        expect(await store.listObjects(floorplan.id)).toHaveLength(0);
    });

    it('rewrites the canvas record only when a canvas field changes', async () => {
        const project = await store.createProject('Sydney HQ');
        const floorplan = await store.addFloorplan(project.id, 'Level 1');
        const db = TestBed.inject(DbService);
        const write = vi.spyOn(db, 'write');
        const puts = () =>
            write.mock.calls.flatMap(([changes]) =>
                (changes.put ?? []).map(([key]) => key),
            );

        await store.updateFloorplan(floorplan.id, { floor_name: 'Ground' });
        expect(puts()).toEqual([`floorplan:${floorplan.id}`]);

        write.mockClear();
        await store.updateFloorplan(floorplan.id, { svg_source: '<svg/>' });
        expect(puts()).toEqual([
            `floorplan:${floorplan.id}`,
            `canvas:${floorplan.id}`,
        ]);
        await expect(store.getFloorplan(floorplan.id)).resolves.toMatchObject({
            floor_name: 'Ground',
            svg_source: '<svg/>',
        });
    });

    it('drops the cached thumbnail only when the plan SVG changes', async () => {
        const floorplan = await store.addFloorplan('p1', 'Level 1');
        const db = TestBed.inject(DbService);
        const thumbnail = `thumbnail:${floorplan.id}`;
        await db.set(thumbnail, new Blob(['png']));

        await store.updateFloorplan(floorplan.id, { floor_name: 'Ground' });
        expect(await db.get(thumbnail)).toBeDefined();

        await store.updateFloorplan(floorplan.id, { svg_output: '<svg/>' });
        expect(await db.get(thumbnail)).toBeUndefined();
    });

    it('lists the project with the latest floor edit first', async () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        try {
            vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
            const older = await store.createProject('Older');
            const floor = await store.addFloorplan(older.id, 'Level 1');
            vi.setSystemTime(new Date('2026-01-02T00:00:00Z'));
            await store.createProject('Newer');
            vi.setSystemTime(new Date('2026-01-03T00:00:00Z'));
            await store.updateFloorplan(floor.id, { floor_name: 'Ground' });

            const listed = await store.listProjects();
            expect(listed.map((project) => project.name)).toEqual([
                'Older',
                'Newer',
            ]);
        } finally {
            vi.useRealTimers();
        }
    });

    it('keeps the canvas out of project listings', async () => {
        const project = await store.createProject('Sydney HQ');
        const floorplan = await store.addFloorplan(project.id, 'Level 1');
        await store.updateFloorplan(floorplan.id, {
            svg_output: '<svg/>',
            svg_source: '<svg/>',
        });

        const [listed] = (await store.listProjects())[0].floorplans ?? [];
        expect(listed).not.toHaveProperty('svg_output');
        expect(listed).not.toHaveProperty('svg_source');
        expect(listed).not.toHaveProperty('canvas_state');
        await expect(store.getFloorplan(floorplan.id)).resolves.toMatchObject({
            svg_output: '<svg/>',
            svg_source: '<svg/>',
        });
    });

    it('creates missing projects and floorplans from PlaceOS zones once', async () => {
        const zone = (id: string, name: string) => ({
            id,
            name,
            display_name: name,
        });
        const buildings = [
            {
                zone: zone('building-1', 'Sydney HQ'),
                levels: [
                    zone('level-1', 'Level 1'),
                    zone('level-2', 'Level 2'),
                ],
            },
        ];

        await store.syncPlaceOSZones(buildings);
        await store.syncPlaceOSZones(buildings);

        const [project] = await store.listProjects();
        expect(project.building_zone_id).toBe('building-1');
        expect(project.floorplans).toHaveLength(2);
        expect(project.floorplans?.map((floor) => floor.level_zone_id)).toEqual(
            ['level-1', 'level-2'],
        );
        expect(project.floorplans?.[0]).toMatchObject({
            floor_name: 'Saved Level 1',
            background_color: '#123456',
        });
        await expect(
            store.listObjects(project.floorplans![0].id),
        ).resolves.toEqual([
            expect.objectContaining({ id: 'saved-room', label: 'Saved Room' }),
        ]);

        placeos.saveFloorplanMetadata.mockResolvedValueOnce(
            '2099-01-01T00:00:00.000Z',
        );
        const saved = await store.updateFloorplan(project.floorplans![0].id, {
            background_color: '#654321',
        });
        expect(placeos.saveFloorplanMetadata).toHaveBeenCalledWith(
            'level-1',
            expect.objectContaining({ background_color: '#654321' }),
        );
        expect(saved.updated_at).toBe('2099-01-01T00:00:00.000Z');
    });

    it('does not recreate synced zones the user deleted', async () => {
        const zone = (id: string) => ({ id, name: id, display_name: id });
        const buildings = [
            {
                zone: zone('building-1'),
                levels: [zone('level-1'), zone('level-2')],
            },
            { zone: zone('building-2'), levels: [zone('level-3')] },
        ];
        await store.syncPlaceOSZones(buildings);
        const projects = await store.listProjects();
        const first = projects.find((p) => p.building_zone_id === 'building-1');
        const second = projects.find(
            (p) => p.building_zone_id === 'building-2',
        );
        await store.deleteFloorplan(first!.floorplans![1].id);
        await store.deleteProject(second!.id);

        await store.syncPlaceOSZones(buildings);

        const [project, ...rest] = await store.listProjects();
        expect(rest).toHaveLength(0);
        expect(project.floorplans?.map((f) => f.level_zone_id)).toEqual([
            'level-1',
        ]);
    });

    it('appends new floors after the highest floor index', async () => {
        await store.addFloorplan('p1', 'Level 1', 0);
        await store.addFloorplan('p1', 'Level 5', 4);
        const added = await store.addFloorplan('p1', 'Level 6');
        expect(added.floor_index).toBe(5);
    });

    it('imports only the mapped SVG shapes into an existing project', async () => {
        const project = await store.createProject('Sydney HQ');
        await store.addFloorplan(project.id, 'Level 1');
        const svg_content =
            '<svg viewBox="0 0 800 600"><rect id="room-1" width="20" height="30"/><rect id="desk-1" width="5" height="5"/></svg>';

        const result = await store.importSvg({
            svg_content,
            analysis: analyzeSvg(svg_content),
            project_id: project.id,
            floor_name: 'Level 2',
            mappings: [{ svgId: 'room-1', objectType: 'zone', label: 'Lobby' }],
        });

        expect(result.project_id).toBe(project.id);
        const floorplan = await store.getFloorplan(result.floorplan_id);
        expect(floorplan).toMatchObject({
            floor_index: 1,
            source_type: 'svg-import',
            svg_source_ids: ['room-1'],
        });
        expect(floorplan.svg_source).toContain('room-1');
        expect(await store.listProjects()).toHaveLength(1);
        await expect(store.listObjects(result.floorplan_id)).resolves.toEqual([
            expect.objectContaining({
                svg_id: 'room-1',
                object_type: 'zone',
                label: 'Lobby',
            }),
        ]);
    });

    it('keeps an existing project and its floors when an SVG import into it fails', async () => {
        const project = await store.createProject('Sydney HQ');
        await store.addFloorplan(project.id, 'Level 1');
        const svg_content = '<svg viewBox="0 0 10 10"></svg>';
        vi.spyOn(store, 'bulkUpsertObjects').mockRejectedValueOnce(
            new Error('disk full'),
        );

        await expect(
            store.importSvg({
                svg_content,
                analysis: analyzeSvg(svg_content),
                project_id: project.id,
                floor_name: 'Level 2',
                mappings: [],
            }),
        ).rejects.toThrow('disk full');
        const [listed, ...rest] = await store.listProjects();
        expect(rest).toHaveLength(0);
        expect(listed.floorplans?.map((f) => f.floor_name)).toEqual([
            'Level 1',
        ]);
    });

    it('removes the new project when an SVG import fails', async () => {
        const svg_content = '<svg viewBox="0 0 10 10"></svg>';
        vi.spyOn(store, 'bulkUpsertObjects').mockRejectedValueOnce(
            new Error('disk full'),
        );

        await expect(
            store.importSvg({
                svg_content,
                analysis: analyzeSvg(svg_content),
                project_name: 'Broken',
                floor_name: 'Level 1',
                mappings: [],
            }),
        ).rejects.toThrow('disk full');
        expect(await store.listProjects()).toHaveLength(0);
    });

    it('detects and applies a newer server floorplan', async () => {
        const floorplan = await store.addFloorplan(
            'project-1',
            'Local Level',
            0,
            'level-1',
        );
        placeos.getFloorplanMetadata.mockResolvedValueOnce({
            floor_name: 'Server Level',
            background_color: '#abcdef',
            updated_at: '2999-01-01T00:00:00.000Z',
            canvas_state: {
                objects: [{ id: 'server-room', label: 'Server Room' }],
            },
        } as never);

        const server = await store.getNewerServerFloorplan(floorplan.id);
        expect(server?.floor_name).toBe('Server Level');
        const applied = await store.applyServerFloorplan(floorplan.id, server!);

        expect(applied).toMatchObject({
            id: floorplan.id,
            project_id: 'project-1',
            level_zone_id: 'level-1',
            floor_name: 'Server Level',
            background_color: '#abcdef',
            updated_at: '2999-01-01T00:00:00.000Z',
        });
        await expect(store.listObjects(floorplan.id)).resolves.toEqual([
            expect.objectContaining({
                id: 'server-room',
                label: 'Server Room',
                floorplan_id: floorplan.id,
            }),
        ]);
        placeos.getFloorplanMetadata.mockResolvedValueOnce({
            updated_at: '2020-01-01T00:00:00.000Z',
        } as never);
        await expect(
            store.getNewerServerFloorplan(floorplan.id),
        ).resolves.toBeNull();
    });

    it('applies a server floorplan without its local fields, keeping local objects when it has none', async () => {
        const floorplan = await store.addFloorplan(
            'project-1',
            'Local Level',
            0,
            'level-1',
        );
        await store.createObject(floorplan.id, { label: 'Local Desk' });

        const applied = await store.applyServerFloorplan(floorplan.id, {
            id: 'other-floorplan',
            project_id: 'other-project',
            level_zone_id: 'level-9',
            floor_name: 'Server Level',
        });

        expect(applied).toMatchObject({
            id: floorplan.id,
            project_id: 'project-1',
            level_zone_id: 'level-1',
            floor_name: 'Server Level',
        });
        await expect(store.getFloorplan(floorplan.id)).resolves.toMatchObject({
            project_id: 'project-1',
            floor_name: 'Server Level',
        });
        await expect(store.listObjects(floorplan.id)).resolves.toEqual([
            expect.objectContaining({ label: 'Local Desk' }),
        ]);
    });

    it("finds a level's floorplan, adding its building's floors once even while another sync runs", async () => {
        const zone = (id: string, name: string) => ({
            id,
            name,
            display_name: name,
        });
        const [, floorplan] = await Promise.all([
            store.syncPlaceOSZones([
                {
                    zone: zone('building-1', 'Sydney HQ'),
                    levels: [
                        zone('level-1', 'Level 1'),
                        zone('level-2', 'Level 2'),
                    ],
                },
            ]),
            store.floorplanForLevel('level-2'),
        ]);

        expect(floorplan.level_zone_id).toBe('level-2');
        const projects = await store.listProjects();
        expect(projects).toHaveLength(1);
        expect(projects[0].floorplans).toHaveLength(2);
        await expect(store.floorplanForLevel('level-2')).resolves.toMatchObject(
            { id: floorplan.id },
        );
    });

    it('brings back a deleted level when it is opened on purpose', async () => {
        const zone = (id: string) => ({ id, name: id, display_name: id });
        const buildings = [
            {
                zone: zone('building-1'),
                levels: [zone('level-1'), zone('level-2')],
            },
        ];
        await store.syncPlaceOSZones(buildings);
        const [project] = await store.listProjects();
        await store.deleteFloorplan(project.floorplans![1].id);
        await store.syncPlaceOSZones(buildings);
        expect((await store.listProjects())[0].floorplans).toHaveLength(1);

        const floorplan = await store.floorplanForLevel('level-2');

        expect(floorplan.level_zone_id).toBe('level-2');
        expect((await store.listProjects())[0].floorplans).toHaveLength(2);
    });

    it('syncs each building once, whether it sits under the organisation or a region', async () => {
        placeos.getActiveOrganisation.mockResolvedValueOnce({ id: 'org-1' });
        const zone = (id: string) => ({ id, name: id, display_name: id });
        placeos.getZones.mockImplementation(
            async (tags?: unknown, parent?: unknown) => {
                if (tags === 'region') return [zone('region-1')];
                if (tags === 'building')
                    return parent === 'org-1'
                        ? [zone('building-1')]
                        : [zone('building-1'), zone('building-2')];
                return [zone(`${parent}-level`)];
            },
        );

        await store.syncFromPlaceOS();

        expect(store.placeos_sync()).toBe('done');
        const level_queries = placeos.getZones.mock.calls
            .filter(([tags]) => tags === 'level')
            .map(([, parent]) => parent);
        expect(level_queries.sort()).toEqual(['building-1', 'building-2']);
        const projects = await store.listProjects();
        expect(projects.map((p) => p.building_zone_id).sort()).toEqual([
            'building-1',
            'building-2',
        ]);
        expect(
            projects
                .flatMap((p) => p.floorplans ?? [])
                .map((f) => f.level_zone_id)
                .sort(),
        ).toEqual(['building-1-level', 'building-2-level']);
    });

    it('reports a sync error when one level query fails', async () => {
        vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        placeos.getActiveOrganisation.mockResolvedValueOnce({ id: 'org-1' });
        placeos.getZones.mockImplementation(
            async (tags?: unknown, parent?: unknown) => {
                if (tags === 'region') return [];
                if (tags === 'building')
                    return [
                        { id: 'building-1', name: 'A', display_name: 'A' },
                        { id: 'building-2', name: 'B', display_name: 'B' },
                    ];
                if (parent === 'building-2') throw new Error('offline');
                return [];
            },
        );

        await store.syncFromPlaceOS();

        expect(store.placeos_sync()).toBe('error');
        expect(await store.listProjects()).toHaveLength(0);
    });

    it('keeps a save in this browser when PlaceOS refuses its copy', async () => {
        const floorplan = await store.addFloorplan(
            'project-1',
            'Level 1',
            0,
            'level-1',
        );
        placeos.saveFloorplanMetadata.mockRejectedValueOnce({ status: 413 });

        const saved = await store.updateFloorplan(floorplan.id, {
            background_color: '#abcdef',
        });

        expect(saved.background_color).toBe('#abcdef');
        expect((await store.getFloorplan(floorplan.id)).background_color).toBe(
            '#abcdef',
        );
        expect(store.server_save_error()).toContain('too large');

        await store.updateFloorplan(floorplan.id, { background_color: '#fff' });
        expect(store.server_save_error()).toBe('');
    });

    it('replaces the objects of a floor with a level SVG, and keeps them when the file is not an SVG', async () => {
        const floorplan = await store.addFloorplan('project-1', 'Level 1');
        await store.createObject(floorplan.id, { label: 'Old Desk' });

        await expect(
            store.importLevelSvg(
                floorplan.id,
                '<html><body>Sign in</body></html>',
            ),
        ).rejects.toThrow('not a valid SVG');
        await expect(store.listObjects(floorplan.id)).resolves.toEqual([
            expect.objectContaining({ label: 'Old Desk' }),
        ]);

        await store.importLevelSvg(
            floorplan.id,
            '<svg viewBox="0 0 10 10"><rect id="room-1" width="5" height="5"/></svg>',
        );
        const objects = await store.listObjects(floorplan.id);
        expect(objects.map((object) => object.svg_id)).toEqual(['room-1']);
    });

    it('imports a level SVG into an existing local floorplan', async () => {
        const floorplan = await store.addFloorplan(
            'project-1',
            'Level 1',
            0,
            'level-1',
        );
        const imported = await store.importLevelSvg(
            floorplan.id,
            '<svg viewBox="0 0 800 600"><rect id="room-1" width="20" height="30"/></svg>',
            '/maps/level-1.svg',
        );

        expect(imported).toMatchObject({
            source_map_id: '/maps/level-1.svg',
            canvas_width: 800,
            canvas_height: 600,
            source_image_path: `image:${floorplan.id}`,
            source_type: 'image/svg+xml',
        });
        await expect(store.listObjects(floorplan.id)).resolves.toEqual([
            expect.objectContaining({
                svg_id: 'room-1',
                object_type: 'room',
            }),
        ]);
    });
});
