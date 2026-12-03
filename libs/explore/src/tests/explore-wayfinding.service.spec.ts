import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createServiceFactory, SpectatorService } from '@ngneat/spectator';
import { BuildingLevel, OrganisationService } from '@placeos/common';
import * as ts_client from '@placeos/ts-client';
import { NavGrid, NavPoint } from '@placeos/wayfinding';
import { SpacesService } from 'libs/events/src/lib/spaces.service';
import { MockProvider } from 'ng-mocks';

import { ExploreStateService } from '../lib/explore-state.service';
import {
    ExploreWayfindingService,
    routeArrows,
    WAYFINDING_MAP_BOUNDS,
} from '../lib/explore-wayfinding.service';

vi.mock('@placeos/ts-client', { spy: true });

/** An open 20 m by 10 m level with the given points */
function levelData(floor: number, points: NavPoint[]) {
    const grid = new NavGrid(40, 20, 20, 10, new Uint8Array(800).fill(1));
    return grid.toData(floor, points);
}

const STAIRS = { kind: 'stairs', name: 'Stairs A', x: 0.5, y: 0.5 } as const;
const METADATA = [
    {
        zone: { id: 'l1' },
        metadata: {
            wayfinding: {
                details: levelData(1, [{ id: 's1', ...STAIRS }]),
            },
        },
    },
    {
        zone: { id: 'l0' },
        metadata: {
            wayfinding: {
                details: levelData(0, [
                    { id: 's0', ...STAIRS },
                    {
                        id: 'f0',
                        kind: 'fire-exit',
                        name: 'Fire exit',
                        x: 0.95,
                        y: 0.5,
                    },
                ]),
            },
        },
    },
];
/** Map elements: the kiosk spot on level 1, and a room on level 0 */
const BOUNDS = new Map([
    ['kiosk-spot', { x: 0.05, y: 0.45, w: 0.1, h: 0.1 }],
    ['room-1', { x: 0.8, y: 0.2, w: 0.1, h: 0.1 }],
]);

describe('ExploreWayfindingService', () => {
    let spectator: SpectatorService<ExploreWayfindingService>;
    /** Map element bounds for the service, set for each test */
    let mapBounds: (url: string) => Promise<typeof BOUNDS>;
    const level = signal<BuildingLevel | null>(null);
    const levelFor = (id: string) =>
        ['l0', 'l1'].includes(id)
            ? ({
                  id,
                  parent_id: 'b1',
                  map_id: `/maps/${id}.svg`,
                  display_name: id === 'l0' ? 'Ground' : 'Level 1',
              } as BuildingLevel)
            : null;

    const createService = createServiceFactory({
        service: ExploreWayfindingService,
        providers: [
            MockProvider(ExploreStateService, {
                level,
                setLevel: vi.fn((id: string) => level.set(levelFor(id))),
                setFeatures: vi.fn(),
            }),
            MockProvider(OrganisationService, {
                levelWithID: vi.fn(([id]: string[]) => levelFor(id)) as never,
                module: vi.fn(() => null) as never,
                binding: vi.fn(() => undefined) as never,
            }),
            MockProvider(SpacesService, { space_list: [] } as never),
            {
                provide: WAYFINDING_MAP_BOUNDS,
                useValue: (url: string) => mapBounds(url),
            },
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        mapBounds = async () => BOUNDS;
        localStorage.removeItem('KIOSK.level');
        localStorage.removeItem('KIOSK.location');
        level.set(levelFor('l1'));
        vi.mocked(ts_client.listChildMetadata).mockResolvedValue(
            METADATA as never,
        );
        spectator = createService();
    });

    afterEach(() => {
        localStorage.removeItem('KIOSK.level');
        localStorage.removeItem('KIOSK.location');
    });

    /** Map features drawn by the service, after effects run */
    function drawn() {
        TestBed.tick();
        const state = spectator.inject(ExploreStateService);
        const calls = vi.mocked(state.setFeatures).mock.calls;
        return (
            calls.filter(([name]) => name === '_wayfinding').pop()?.[1] || []
        );
    }

    it('gives directions from the kiosk down the stairs to a room', async () => {
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'l0',
            location: 'room-1',
            name: 'Room 1',
        });

        expect(service.status()).toBe('ready');
        expect(service.route()?.legs.map((leg) => leg.level_id)).toEqual([
            'l1',
            'l0',
        ]);
        const texts = service.steps().map((step) => step.text);
        expect(texts).toContain('EXPLORE.WAYFINDING_STEP_DOWN');
        expect(texts[texts.length - 1]).toBe(
            'EXPLORE.WAYFINDING_STEP_ARRIVE_AT',
        );
        expect(level()?.id).toBe('l1');
        // Over two levels, so there is an overview of the stack
        expect(service.stack()?.plates.length).toBe(2);
        // On level 1: the start, and arrows on its 8 m of line
        const ids = drawn().map((feature) => feature.track_id);
        expect(ids).toEqual([
            'wayfinding-start',
            'wayfinding-arrow-0',
            'wayfinding-arrow-1',
        ]);
        expect(service.lines().length).toBe(1);
    });

    it('asks where the user is when nothing knows, then routes from the tap', async () => {
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'l1',
            location: { x: 0.9, y: 0.5 },
            name: 'Kitchen',
        });
        expect(service.status()).toBe('picking');
        expect(service.pick_actions[0].id).toBe('*');
        // Without a pointer, the user can start from a point of the level
        expect(service.start_points().map((point) => point.name)).toEqual([
            'Stairs A',
        ]);

        await service.pick({ x: 0.1, y: 0.5 });
        expect(service.status()).toBe('ready');
        expect(service.route()?.distance_m).toBeCloseTo(16, 0);
    });

    it('shows the evacuation route from the kiosk, without lifts', async () => {
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const { service } = spectator;
        await service.evacuate();
        expect(service.variant()).toBe('evacuation');
        expect(service.route()?.end_point?.kind).toBe('fire-exit');
        expect(service.route()?.transfers[0].kind).toBe('stairs');
        expect(service.lines()[0].color).toContain('--error');
    });

    it('shows the routes to further fire exits faded, under the nearest', async () => {
        const [first, ground] = METADATA;
        const details = ground.metadata.wayfinding.details;
        const far_exit = {
            id: 'f1',
            kind: 'fire-exit',
            name: 'Far exit',
            x: 0.01,
            y: 0.5,
        } as const;
        vi.mocked(ts_client.listChildMetadata).mockResolvedValue([
            first,
            {
                ...ground,
                metadata: {
                    wayfinding: {
                        details: {
                            ...details,
                            points: [...details.points, far_exit],
                        },
                    },
                },
            },
        ] as never);
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const { service } = spectator;
        await service.evacuate();
        expect(service.route()?.end_point?.name).toBe('Fire exit');
        expect(
            service.further_exits().map((route) => route.end_point?.name),
        ).toEqual(['Far exit']);
        // Both routes take the stairs from level 1, the further one drawn first
        expect(service.lines().map((line) => line.opacity)).toEqual([
            0.45,
            undefined,
        ]);
    });

    it('decodes a grid again only when its saved cells change', async () => {
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const decode = vi.spyOn(NavGrid, 'fromData');
        const { service } = spectator;
        await service.evacuate();
        await service.evacuate();
        expect(decode).toHaveBeenCalledTimes(2);
        // Level 0 is saved again with a blocked cell
        const [first, ground] = METADATA;
        const grid = NavGrid.fromData(ground.metadata.wayfinding.details)!;
        grid.walkable[0] = 0;
        decode.mockClear();
        vi.mocked(ts_client.listChildMetadata).mockResolvedValue([
            first,
            {
                ...ground,
                metadata: {
                    wayfinding: {
                        details: grid.toData(
                            0,
                            ground.metadata.wayfinding.details.points,
                        ),
                    },
                },
            },
        ] as never);
        await service.evacuate();
        expect(service.status()).toBe('ready');
        expect(decode.mock.calls.map(([data]) => data.floor)).toEqual([0]);
        decode.mockRestore();
    });

    it('uses the latest saved data, and not a level whose map changed', async () => {
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const { service } = spectator;
        await service.evacuate();
        expect(service.status()).toBe('ready');
        // The ground floor map was replaced after the kiosk loaded the
        // levels, so its grid was made from a map that is no longer in use
        const [first, ground] = METADATA;
        const details = { ...ground.metadata.wayfinding.details };
        vi.mocked(ts_client.listChildMetadata).mockResolvedValue([
            first,
            {
                zone: { id: 'l0', map_id: '/maps/new.svg' },
                metadata: {
                    wayfinding: {
                        details: { ...details, map_id: '/maps/l0.svg' },
                    },
                },
            },
        ] as never);
        await service.evacuate();
        expect(service.status()).toBe('no-route');
        // The grid is made again for the new map, which this kiosk does not show yet
        vi.mocked(ts_client.listChildMetadata).mockResolvedValue([
            first,
            {
                zone: { id: 'l0', map_id: '/maps/new.svg' },
                metadata: {
                    wayfinding: {
                        details: { ...details, map_id: '/maps/new.svg' },
                    },
                },
            },
        ] as never);
        await service.evacuate();
        expect(service.status()).toBe('no-route');
    });

    it('shows the route before the maps of the levels load', async () => {
        let finish: () => void = () => undefined;
        mapBounds = () =>
            new Promise((resolve) => (finish = () => resolve(BOUNDS)));
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'l1',
            location: { x: 0.9, y: 0.5 },
            name: 'Kitchen',
        });
        // The map of the level does not load until `finish`
        const routing = service.pick({ x: 0.1, y: 0.5 });
        await vi.waitFor(() => expect(service.status()).toBe('ready'));
        expect(service.steps().length).toBeGreaterThan(0);
        finish();
        await routing;
    });

    it('does not use a grid made for another map than the map on show', async () => {
        const { service } = spectator;
        const [first] = METADATA;
        // The level has a new map and a grid for it, but the old map is on show
        vi.mocked(ts_client.listChildMetadata).mockResolvedValue([
            {
                zone: { id: 'l1', map_id: '/maps/l1.svg' },
                metadata: {
                    wayfinding: {
                        details: {
                            ...first.metadata.wayfinding.details,
                            map_id: '/maps/l1.svg',
                        },
                    },
                },
            },
        ] as never);
        await service.directionsTo({
            level_id: 'l1',
            location: { x: 0.9, y: 0.5 },
            name: 'Kitchen',
        });
        level.set({ ...levelFor('l1'), map_id: '/maps/old.svg' } as never);
        await service.pick({ x: 0.1, y: 0.5 });
        expect(service.status()).toBe('no-route');
    });

    it('gives the map the line of the route, with arrows that point the way', async () => {
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'l1',
            location: { x: 0.9, y: 0.5 },
            name: 'Kitchen',
        });
        await service.pick({ x: 0.1, y: 0.5 });
        expect(service.lines()[0].points[0].x).toBeCloseTo(0.1, 1);
        const headings = drawn()
            .filter((feature) =>
                feature.track_id?.startsWith('wayfinding-arrow'),
            )
            .map((feature) => feature.heading);
        // 16 m at 5 m apart, from half a space in, all east
        expect(headings).toEqual([90, 90, 90]);
    });

    it('clears the directions and the map features', async () => {
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'l1',
            location: { x: 0.9, y: 0.5 },
            name: 'Kitchen',
        });
        await service.pick({ x: 0.1, y: 0.5 });
        service.overview.set(true);
        service.clear();
        expect(service.active()).toBe(false);
        expect(service.overview()).toBe(false);
        expect(drawn()).toEqual([]);
    });

    it('shows the level of the place when the directions close', async () => {
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'l0',
            location: 'room-1',
            name: 'Room 1',
        });
        // The route shows from the start level
        expect(level()?.id).toBe('l1');

        service.close();
        expect(service.active()).toBe(false);
        expect(level()?.id).toBe('l0');
    });
});

describe('routeArrows', () => {
    const line = [
        { x: 0, y: 1 },
        { x: 0, y: 0 },
        { x: 1, y: 0 },
    ];

    it('spaces arrows along a line, each pointing along its part', () => {
        // 4 m north, then 8 m east
        const arrows = routeArrows([line], { width_m: 8, height_m: 4 }, 4);
        expect(arrows).toEqual([
            { x: 0, y: 0.5, heading: 0 },
            { x: 0.25, y: 0, heading: 90 },
            { x: 0.75, y: 0, heading: 90 },
        ]);
    });

    it('keeps the number of arrows bounded', () => {
        const arrows = routeArrows([line], { width_m: 10000, height_m: 1 }, 1);
        expect(arrows.length).toBe(150);
    });
});
