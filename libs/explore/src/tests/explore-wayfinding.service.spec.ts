import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createServiceFactory, SpectatorService } from '@ngneat/spectator';
import { Building, BuildingLevel, OrganisationService } from '@placeos/common';
import * as ts_client from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import {
    geoDistance,
    GeoPosition,
    NavGrid,
    NavPoint,
    Walkway,
} from '@placeos/wayfinding';
import { SpacesService } from 'libs/events/src/lib/spaces.service';
import { MockProvider } from 'ng-mocks';

import { ExploreStateService } from '../lib/explore-state.service';
import {
    ExploreWayfindingService,
    routeArrows,
    WAYFINDING_MAP_BOUNDS,
    WAYFINDING_WALKWAYS,
} from '../lib/explore-wayfinding.service';

vi.mock('@placeos/ts-client', { spy: true });

/** Answer the child metadata request of the building with `items` */
const useChildren = (items: unknown) =>
    vi
        .mocked(ts_client.metadata.childrenMetadata)
        .mockResolvedValue(mockReply(items as never));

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
        ['l0', 'l1', 'm0'].includes(id)
            ? ({
                  id,
                  parent_id: id === 'm0' ? 'b2' : 'b1',
                  map_id: `/maps/${id}.svg`,
                  display_name: id === 'l1' ? 'Level 1' : 'Ground',
              } as BuildingLevel)
            : null;
    /** Place a number of metres east and north of the centre of building 1 */
    const near = (east: number, north: number): GeoPosition => ({
        lat: -27.47 + north / 111_195,
        lng: 153 + east / (111_195 * Math.cos((27.47 * Math.PI) / 180)),
    });
    // Building 2 is 100 m east of building 1
    const BUILDINGS = [
        { id: 'b1', display_name: 'North', location: '-27.47,153' },
        {
            id: 'b2',
            display_name: 'South',
            location: `-27.47,${near(100, 0).lng}`,
        },
    ] as Building[];
    /** Walkways outside for the service, set for each test */
    let walkways: Walkway[] = [];
    /** Loads the walkways for the service, set for each test */
    let loadWalkways: (signal: AbortSignal) => Promise<Walkway[]>;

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
                buildings: BUILDINGS,
                building: BUILDINGS[0],
                module: vi.fn(() => null) as never,
                binding: vi.fn(() => undefined) as never,
            }),
            MockProvider(SpacesService, { space_list: [] } as never),
            {
                provide: WAYFINDING_MAP_BOUNDS,
                useValue: (url: string) => mapBounds(url),
            },
            {
                provide: WAYFINDING_WALKWAYS,
                useValue: (_: unknown, signal: AbortSignal) =>
                    loadWalkways(signal),
            },
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        mapBounds = async () => BOUNDS;
        walkways = [];
        loadWalkways = async () => walkways;
        localStorage.removeItem('KIOSK.level');
        localStorage.removeItem('KIOSK.location');
        level.set(levelFor('l1'));
        useChildren(METADATA as never);
        spectator = createService();
    });

    afterEach(() => {
        vi.useRealTimers();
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

    /**
     * Building 1 with an exit at the east of its ground floor, and building
     * 2 with one level that has an exit at the west and a saved place, by
     * default 20 m north of the building location
     */
    function useCampus(place = near(100, 20)) {
        const exit = (id: string, x: number) =>
            ({ id, kind: 'exit', name: `Door ${id}`, x, y: 0.5 }) as const;
        const [first, ground] = METADATA;
        const details = ground.metadata.wayfinding.details;
        vi.mocked(ts_client.metadata.childrenMetadata).mockImplementation(
            async ({ id }) =>
                mockReply(
                    (id === 'b2'
                        ? [
                              {
                                  zone: { id: 'm0' },
                                  metadata: {
                                      wayfinding: {
                                          details: {
                                              ...levelData(0, [
                                                  exit('w', 0.05),
                                              ]),
                                              geo: { ...place, bearing: 0 },
                                          },
                                      },
                                  },
                              },
                          ]
                        : [
                              first,
                              {
                                  ...ground,
                                  metadata: {
                                      wayfinding: {
                                          details: {
                                              ...details,
                                              points: [
                                                  ...details.points,
                                                  exit('e', 0.95),
                                              ],
                                          },
                                      },
                                  },
                              },
                          ]) as never,
                ),
        );
    }

    it('routes to another building by its exits, with a walk outside', async () => {
        useCampus();
        // A footpath from the east door of building 1 that goes 30 m north
        // and around to the west door of building 2
        walkways = [
            {
                points: [near(9, 0), near(9, 30), near(91, 30), near(91, 20)],
            },
        ];
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'm0',
            location: { x: 0.5, y: 0.5 },
            name: 'Lobby',
        });

        expect(service.status()).toBe('ready');
        const route = service.route()!;
        expect(route.legs.map((leg) => leg.level_id)).toEqual([
            'l1',
            'l0',
            'm0',
        ]);
        expect(route.transfers.map((item) => item.kind)).toEqual([
            'stairs',
            'outdoor',
        ]);
        const texts = service.steps().map((step) => step.text);
        // Along the footpath, not straight across
        const outside = route.transfers[1];
        if (outside.kind !== 'outdoor') throw new Error('not outdoor');
        // Building 1 has the building location, building 2 its saved place
        expect(outside.path.length).toBe(4);
        outside.path.forEach((point, i) =>
            expect(geoDistance(point, walkways[0].points[i])).toBeLessThan(0.1),
        );
        expect(outside.distance_m).toBeCloseTo(30 + 82 + 10, 0);
        expect(texts).toContain('EXPLORE.WAYFINDING_STEP_OUTDOOR');
        expect(texts).toContain('EXPLORE.WAYFINDING_STEP_ENTER');
        expect(service.steps().filter((step) => step.outdoor).length).toBe(1);
        // Levels of two buildings do not stack. The outdoor map shows them.
        expect(service.stack()).toBeNull();
        const view = service.outdoor_view()!;
        expect(view.overlays.map((item) => item.map_url)).toEqual([
            '/maps/l0.svg',
            '/maps/m0.svg',
        ]);
        expect(view.lines.map((line) => !!line.dashed)).toEqual([
            false,
            false,
            true,
        ]);
        service.showOutdoor(true);
        expect(service.outdoor()).toBe(true);
        expect(service.map_covered()).toBe(true);

        // A level of the other building makes that building active
        service.showLevel('m0');
        const org = spectator.inject(OrganisationService);
        expect(org.building.id).toBe('b2');
        expect(level()?.id).toBe('m0');
        expect(service.outdoor()).toBe(false);
    });

    it('walks in a straight line when the walkways do not load in time', async () => {
        useCampus();
        // Never answers, as for a stalled request
        let aborted: AbortSignal | null = null;
        loadWalkways = (signal) => {
            aborted = signal;
            return new Promise(() => undefined);
        };
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        vi.useFakeTimers();
        const { service } = spectator;
        const done = service.directionsTo({
            level_id: 'm0',
            location: { x: 0.5, y: 0.5 },
            name: 'Lobby',
        });
        await vi.advanceTimersByTimeAsync(5000);
        await done;
        expect(service.status()).toBe('ready');
        const outside = service.route()!.transfers[1];
        expect(outside.kind === 'outdoor' && outside.straight).toBe(true);
        expect(service.steps().map((step) => step.text)).toContain(
            'EXPLORE.WAYFINDING_STEP_OUTDOOR_STRAIGHT',
        );
        // The requests that are left stop
        expect(aborted!.aborted).toBe(true);
    });

    it('loads no walkways for a building too far away for a walk', async () => {
        useCampus(near(5000, 0));
        const load = vi.fn(async () => walkways);
        loadWalkways = load;
        localStorage.setItem('KIOSK.level', 'l1');
        localStorage.setItem('KIOSK.location', 'kiosk-spot');
        const { service } = spectator;
        await service.directionsTo({
            level_id: 'm0',
            location: { x: 0.5, y: 0.5 },
            name: 'Lobby',
        });
        expect(service.status()).toBe('no-route');
        expect(load).not.toHaveBeenCalled();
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
        useChildren([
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
        useChildren([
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
        useChildren([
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
        useChildren([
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
        useChildren([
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
