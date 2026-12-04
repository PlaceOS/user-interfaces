import { Dialog } from '@angular/cdk/dialog';
import {
    ActivatedRoute,
    convertToParamMap,
    provideRouter,
} from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { BuildingLevel, OrganisationService } from '@placeos/common';
import * as ts_client from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { parseLevelNavData } from '@placeos/wayfinding';

import { MapManagementService } from '../../app/map-manager/map-management.service';
import { WayfindingPageComponent } from '../../app/map-manager/wayfinding-page.component';

vi.mock('@placeos/ts-client', { spy: true });

/** Answer the child metadata request of the building with `items` */
const useChildren = (items: unknown) =>
    vi
        .mocked(ts_client.metadata.childrenMetadata)
        .mockResolvedValue(mockReply(items as never));

// 20 m by 10 m at 10 units per metre, with a wall across the middle and a door at the right
const MAP =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" data-3d-unit="10">' +
    '<g id="walls" data-3d-kind="wall" data-3d-height="0.3">' +
    '<line x1="0" y1="50" x2="170" y2="50" stroke="#333" stroke-width="2"/></g>' +
    '</svg>';

describe('WayfindingPageComponent', () => {
    let spectator: Spectator<WayfindingPageComponent>;
    const level = new BuildingLevel({
        id: 'l1',
        parent_id: 'b1',
        name: 'Level 3',
        display_name: 'Level 3',
        map_id: '/maps/l1.svg',
    });

    const createComponent = createComponentFactory({
        component: WayfindingPageComponent,
        detectChanges: false,
        overrideComponents: [
            [WayfindingPageComponent, { set: { template: '', imports: [] } }],
        ],
        providers: [
            provideRouter([]),
            {
                provide: ActivatedRoute,
                useValue: {
                    snapshot: {
                        paramMap: convertToParamMap({ level_id: 'l1' }),
                    },
                },
            },
            { provide: Dialog, useValue: { open: vi.fn() } },
            {
                provide: OrganisationService,
                useValue: {
                    waitUntilInitialised: vi.fn(async () => undefined),
                    levelsForBuilding: () => [level],
                    levelWithID: () => level,
                },
            },
            {
                provide: MapManagementService,
                useValue: {
                    level: () => level,
                    building: () => undefined,
                    loadMapText: async () => MAP,
                    protectedIdSources: () => ({}),
                },
            },
        ],
    });

    async function mount(saved: unknown[] = []) {
        useChildren(saved as never);
        vi.mocked(ts_client.metadata.update).mockResolvedValue(
            mockReply({} as never),
        );
        spectator = createComponent();
        await spectator.component.ngOnInit();
    }

    beforeEach(() => vi.clearAllMocks());

    it('opens a level with no data at the scale of its map', async () => {
        await mount();
        const { component } = spectator;
        expect(component.ready()).toBe(true);
        expect(component.grid()).toBeNull();
        expect(component.width_m()).toBe(20);
        expect(component.floor()).toBe(3);
        expect(component.dirty()).toBe(false);
    });

    it('makes the grid from the walls of the map and saves it with its points', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        const grid = component.grid()!;
        expect(grid.cols).toBe(80);
        // The wall blocks the middle row, the door at the right stays open
        expect(grid.walkable[grid.cellAt({ x: 0.25, y: 0.5 })]).toBe(0);
        expect(grid.walkable[grid.cellAt({ x: 0.95, y: 0.5 })]).toBe(1);

        component.setTool('point');
        component.point_kind.set('fire-exit');
        component.pointerDown({ x: 0.1, y: 0.9 });
        expect(component.points()[0].name).toBe(
            'APP.CONCIERGE.WAYFINDING_KIND_FIRE_EXIT 1',
        );
        expect(component.dirty()).toBe(true);

        await component.save();
        const [{ id, body: form }] = vi.mocked(ts_client.metadata.update).mock
            .calls[0];
        expect(id).toBe('l1');
        expect(form.name).toBe('wayfinding');
        expect(parseLevelNavData(form.details)?.points.length).toBe(1);
        expect(component.dirty()).toBe(false);
    });

    it('keeps an edit made while the save is in progress as not saved', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        let finish: () => void = () => undefined;
        vi.mocked(ts_client.metadata.update).mockReturnValue(
            new Promise(
                (resolve) => (finish = () => resolve(mockReply({} as never))),
            ),
        );
        const saving = component.save();
        component.setTool('blocked');
        component.pointerDown({ x: 0.9, y: 0.9 });
        component.pointerUp();
        finish();
        await saving;
        const [{ body: form }] = vi.mocked(ts_client.metadata.update).mock
            .calls[0];
        const saved = parseLevelNavData(form.details)!;
        // The request has the grid before the edit, and the edit stays
        expect(saved.cells).not.toBe(component.grid()!.toData(0, []).cells);
        expect(saved.map_id).toBe('/maps/l1.svg');
        expect(component.dirty()).toBe(true);
    });

    it('does not open the editor when the saved data does not load', async () => {
        vi.mocked(ts_client.metadata.childrenMetadata).mockRejectedValue(
            new Error('offline'),
        );
        spectator = createComponent();
        await spectator.component.ngOnInit();
        expect(spectator.component.ready()).toBe(false);
        expect(spectator.component.error()).toContain('offline');
    });

    it('keeps the old map with an old grid until the grid is made again', async () => {
        await mount();
        await spectator.component.generate();
        const saved = {
            ...spectator.component.grid()!.toData(0, []),
            map_id: '/maps/old.svg',
        };
        await mount([
            {
                zone: { id: 'l1' },
                metadata: { wayfinding: { details: saved } },
            },
        ]);
        const { component } = spectator;
        const saved_map = () =>
            parseLevelNavData(
                vi.mocked(ts_client.metadata.update).mock.lastCall?.[0].body
                    .details,
            )?.map_id;
        expect(component.map_changed()).toBe(true);
        // Other edits do not make the old grid fit the new map
        component.setTool('blocked');
        component.pointerDown({ x: 0.9, y: 0.9 });
        component.pointerUp();
        expect(component.dirty()).toBe(true);
        await component.save();
        expect(saved_map()).toBe('/maps/old.svg');
        expect(component.map_changed()).toBe(true);

        const confirm = component as unknown as {
            _confirm: () => Promise<boolean>;
        };
        vi.spyOn(confirm, '_confirm').mockResolvedValue(true);
        await component.generate();
        await component.save();
        expect(saved_map()).toBe('/maps/l1.svg');
        expect(component.map_changed()).toBe(false);
    });

    it('previews a route through the door and an evacuation route', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        component.setTool('point');
        component.point_kind.set('fire-exit');
        component.pointerDown({ x: 0.1, y: 0.9 });

        component.setTool('route');
        component.pointerDown({ x: 0.1, y: 0.1 });
        expect(component.marker()).toEqual({ x: 0.1, y: 0.1 });
        component.pointerDown({ x: 0.1, y: 0.9 });
        const route = component.preview()!;
        // Around the wall through the door: much longer than the 8 m straight line
        expect(route.distance_m).toBeGreaterThan(30);
        expect(component.routes().length).toBe(1);
        expect(component.steps().length).toBeGreaterThan(2);

        component.setTool('evacuate');
        component.pointerDown({ x: 0.5, y: 0.8 });
        expect(component.preview()?.end_point?.kind).toBe('fire-exit');
        expect(component.route_variant()).toBe('evacuation');
    });

    it('opens saved data and paints corrections onto it', async () => {
        await mount();
        await spectator.component.generate();
        const saved = spectator.component.grid()!.toData(5, []);
        await mount([
            {
                zone: { id: 'l1' },
                metadata: { wayfinding: { details: saved } },
            },
        ]);
        const { component } = spectator;
        expect(component.floor()).toBe(5);
        expect(component.grid()?.cols).toBe(80);

        component.setTool('walkable');
        component.pointerDown({ x: 0.25, y: 0.5 });
        component.pointerUp();
        const grid = component.grid()!;
        expect(grid.walkable[grid.cellAt({ x: 0.25, y: 0.5 })]).toBe(1);
        expect(component.dirty()).toBe(true);
    });

    it('undoes a drag as one change, and each change before it', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        const cell = component.grid()!.cellAt({ x: 0.25, y: 0.5 });
        component.setTool('walkable');
        component.pointerDown({ x: 0.2, y: 0.5 });
        component.pointerMove({ x: 0.3, y: 0.5 });
        component.pointerUp();
        expect(component.grid()!.walkable[cell]).toBe(1);

        component.undo();
        expect(component.grid()!.walkable[cell]).toBe(0);
        expect(component.can_undo()).toBe(true);
        component.undo();
        expect(component.grid()).toBeNull();
        expect(component.can_undo()).toBe(false);
    });

    it('blocks the open area around a click, and undo puts it back', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        const grid = component.grid()!;
        const before = grid.walkable.reduce((sum, value) => sum + value, 0);
        component.setTool('block-area');
        // The 3 m door is wider than 2 m, so the fill goes through it
        component.pointerDown({ x: 0.5, y: 0.25 });
        const after = grid.walkable.reduce((sum, value) => sum + value, 0);
        expect(after).toBeLessThan(before / 10);
        component.undo();
        expect(
            component.grid()!.walkable.reduce((sum, value) => sum + value, 0),
        ).toBe(before);
    });

    it('warns about points that routes cannot reach', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        component.setTool('point');
        component.pointerDown({ x: 0.1, y: 0.9 });
        const id = component.points()[0].id;
        expect(component.isolated().has(id)).toBe(false);

        // Wall off the corner around the point
        component.setTool('blocked');
        component.brush_m.set(1);
        component.pointerDown({ x: 0.2, y: 0.55 });
        component.pointerMove({ x: 0.2, y: 1 });
        component.pointerUp();
        component.pointerDown({ x: 0, y: 0.75 });
        component.pointerMove({ x: 0.2, y: 0.75 });
        component.pointerUp();
        expect(component.isolated().has(id)).toBe(true);
    });

    it('places the map where it is dragged on the world map, and undo puts it back', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        // No place and no building location, so nothing to drag yet
        expect(component.world_size()).toEqual({ width_m: 20, height_m: 10 });
        expect(component.world_edit()).toBeNull();

        const placement = { lat: -27.47, lng: 153.02, bearing: 30 };
        component.placeOnWorldMap(placement);
        expect(component.geo()).toEqual(placement);
        expect(component.world_edit()?.placement).toEqual(placement);
        expect(component.world_overlays()[0].corners.length).toBe(4);
        expect(component.dirty()).toBe(true);

        component.undo();
        expect(component.geo()).toBeNull();

        component.placeOnWorldMap(placement);
        await component.save();
        const [{ body: form }] = vi.mocked(ts_client.metadata.update).mock
            .calls[0];
        expect(parseLevelNavData(form.details)?.geo).toEqual(placement);
    });

    it('counts a place still being typed as unsaved, and flags a value out of range', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        component.setGeo('lat', '10');
        await component.save();
        expect(component.unsaved()).toBe(false);
        // As the input event of the field does
        component.geo_typing.set(true);
        expect(component.hasUnsavedChanges()).toBe(true);
        component.setGeo('lat', '91');
        expect(component.geo_error()).toBe('lat');
        expect(component.geo()?.lat).toBe(10);
        expect(component.unsaved()).toBe(false);
        component.setGeo('lat', '20');
        expect(component.geo_error()).toBeNull();
    });

    it('keeps each change of a place field as one step for Undo', async () => {
        await mount();
        const { component } = spectator;
        await component.generate();
        component.setGeo('lat', '10');
        component.setGeo('lat', '20');
        expect(component.dirty()).toBe(true);
        component.undo();
        expect(component.geo()?.lat).toBe(10);
    });
});
