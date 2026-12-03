import { routeDirections, turnDirection } from '../lib/directions';
import { findPath, pathLength } from '../lib/path';
import { NavBuilding } from '../lib/route';
import { at, gridFrom, levelFrom } from './fixtures';

// Two floors joined by a lift at the left and stairs at the right. The
// ground floor has a corridor down the right.
const GROUND = levelFrom(
    `
    ...........
    ...........
    #########..
    #########..
    ...........
    `,
    0,
    [
        { id: 'l', kind: 'lift', name: 'Lift A', col: 0, row: 1 },
        { id: 's', kind: 'stairs', name: 'Stairs 1', col: 10, row: 1 },
        { id: 'f', kind: 'fire-exit', name: 'North exit', col: 10, row: 0 },
    ],
);
const FIRST = levelFrom(
    `
    ...........
    ...........
    ...........
    `,
    1,
    [
        { id: 'l', kind: 'lift', name: 'lift a', col: 0, row: 1 },
        { id: 's', kind: 'stairs', name: 'Stairs 1', col: 10, row: 1 },
    ],
);

function building() {
    return new NavBuilding([
        { id: 'g', data: GROUND },
        { id: '1', data: FIRST },
    ]);
}

const sizes = new Map([
    ['g', GROUND],
    ['1', FIRST],
]);

describe('NavBuilding', () => {
    it('routes on one level without changing level', () => {
        const route = building().route(
            { level_id: '1', position: { x: 0.2, y: 0.5 } },
            { level_id: '1', position: { x: 0.8, y: 0.5 } },
        )!;
        expect(route.legs.length).toBe(1);
        expect(route.transfers).toEqual([]);
        expect(route.distance_m).toBeCloseTo(6.6, 1);
    });

    it('takes the nearer stairs down, and the lift when stairs are avoided', () => {
        const from = { level_id: '1', position: { x: 0.85, y: 0.5 } };
        const to = { level_id: 'g', position: { x: 0.8, y: 0.5 } };
        const route = building().route(from, to)!;
        expect(route.transfers).toEqual([
            {
                kind: 'stairs',
                name: 'Stairs 1',
                from_level_id: '1',
                to_level_id: 'g',
                floors: -1,
            },
        ]);
        const step_free = building().route(from, to, { avoid_stairs: true })!;
        expect(step_free.transfers[0].kind).toBe('lift');
        expect(step_free.legs.map((leg) => leg.level_id)).toEqual(['1', 'g']);
    });

    it('evacuates to the nearest fire exit by stairs, never by lift', () => {
        const [route] = building().evacuationRoutes({
            level_id: '1',
            position: { x: 0.05, y: 0.5 },
        });
        expect(route.end_point?.name).toBe('North exit');
        expect(route.transfers.map((item) => item.kind)).toEqual(['stairs']);
    });

    it('gives routes to the nearest fire exits, nearest first', () => {
        const exit = (id: string, col: number) => ({
            id,
            kind: 'fire-exit' as const,
            name: id,
            col,
            row: 0,
        });
        const level = new NavBuilding([
            {
                id: 'g',
                data: levelFrom(`\n${'.'.repeat(40)}\n`, 0, [
                    exit('Far', 39),
                    exit('Near', 2),
                    exit('Middle', 20),
                    exit('Next', 10),
                ]),
            },
        ]);
        const from = { level_id: 'g', position: { x: 5.5 / 40, y: 0.5 } };
        const routes = level.evacuationRoutes(from, 3);
        expect(routes.map((route) => route.end_point?.name)).toEqual([
            'Near',
            'Next',
            'Middle',
        ]);
    });

    it('evacuates by the stairs when the lift is nearer', () => {
        // The lift is beside the start and the stairs are 38 m away
        const row = '.'.repeat(40);
        const art = `\n${row}\n${row}\n${row}\n`;
        const evacuation = new NavBuilding([
            {
                id: '1',
                data: levelFrom(art, 1, [
                    { id: 's', kind: 'stairs', name: 'S', col: 0, row: 1 },
                    { id: 'l', kind: 'lift', name: 'L', col: 39, row: 1 },
                ]),
            },
            {
                id: 'g',
                data: levelFrom(art, 0, [
                    {
                        id: 'a',
                        kind: 'fire-exit',
                        name: 'By lift',
                        col: 38,
                        row: 1,
                    },
                    { id: 's', kind: 'stairs', name: 'S', col: 0, row: 1 },
                    { id: 'l', kind: 'lift', name: 'L', col: 39, row: 1 },
                    {
                        id: 'b',
                        kind: 'fire-exit',
                        name: 'By stairs',
                        col: 1,
                        row: 1,
                    },
                ]),
            },
        ]);
        const from = { level_id: '1', position: { x: 38.5 / 40, y: 0.5 } };
        const is_exit = (point: { kind: string }) => point.kind === 'fire-exit';
        // With lifts, the exit by the lift costs least
        expect(evacuation.routeToNearest(from, is_exit)?.end_point?.name).toBe(
            'By lift',
        );
        const [route] = evacuation.evacuationRoutes(from);
        expect(route.end_point?.name).toBe('By stairs');
        expect(route.transfers.map((item) => item.kind)).toEqual(['stairs']);
    });

    it('evacuates to the nearest exit by metres, even down a narrow corridor', () => {
        // 0.25 m cells. Exit A is 3 m away down a corridor one cell wide.
        // Exit B is 3.75 m away across an open room.
        const wall = '#'.repeat(11) + '.'.repeat(19);
        const art = [...Array(4).fill(wall), '.'.repeat(30)];
        const grid = gridFrom(
            [...art, ...Array(4).fill(wall)].join('\n'),
            0.25,
        );
        const exit = (name: string, col: number) => ({
            id: name,
            kind: 'fire-exit' as const,
            name,
            ...at(grid, col, 4),
        });
        const level = new NavBuilding([
            {
                id: 'g',
                data: grid.toData(0, [exit('A', 0), exit('B', 27)]),
            },
        ]);
        const from = { level_id: 'g', position: at(grid, 12, 4) };
        const is_exit = (point: { kind: string }) => point.kind === 'fire-exit';
        // The corridor costs more to walk, as it is near the walls
        expect(level.routeToNearest(from, is_exit)?.end_point?.name).toBe('B');
        expect(level.evacuationRoutes(from)[0].end_point?.name).toBe('A');
    });

    it('walks the shortest way to the exit, also past a wall', () => {
        // 0.25 m cells, with a short wall between the start and the exit.
        // Away from the wall, the walk would be 2.62 m in place of 2.24 m.
        const open = '.............';
        const wall = '......#......';
        const art = [open, open, open, wall, wall, wall, open, open, open];
        const grid = gridFrom(art.join('\n'), 0.25);
        const exit = at(grid, 10, 4);
        const level = new NavBuilding([
            {
                id: 'g',
                data: grid.toData(0, [
                    { id: 'e', kind: 'fire-exit', name: 'E', ...exit },
                ]),
            },
        ]);
        const start = { level_id: 'g', position: at(grid, 2, 4) };
        const shortest = findPath(grid, start.position, exit, true)!;
        const [route] = level.evacuationRoutes(start);
        expect(route.distance_m).toBeCloseTo(pathLength(grid, shortest), 5);
    });

    it('answers null when there is no way to the end', () => {
        const alone = new NavBuilding([{ id: '1', data: FIRST }]);
        expect(
            alone.route(
                { level_id: '1', position: { x: 0.5, y: 0.5 } },
                { level_id: 'g', position: { x: 0.5, y: 0.5 } },
            ),
        ).toBeNull();
        expect(
            alone.evacuationRoutes({
                level_id: '1',
                position: { x: 0.5, y: 0.5 },
            }),
        ).toEqual([]);
    });
});

describe('routeDirections', () => {
    it('names turns by the side of the walker, with y pointing down the map', () => {
        // Walk east, then south: on screen that is a right turn
        expect(turnDirection([1, 0], [0, 1])).toBe('right');
        expect(turnDirection([1, 0], [0, -1])).toBe('left');
        expect(turnDirection([1, 0], [1, 0.1])).toBeNull();
        expect(turnDirection([1, 0], [1, 1])).toBe('slight-right');
    });

    it('measures a step along the line, with its small bends', () => {
        // 4.5 m east, a 1 m bend, then 4.5 m east, on a 10 m square level
        const points = [
            { x: 0, y: 0 },
            { x: 0.45, y: 0 },
            { x: 0.45, y: 0.1 },
            { x: 0.9, y: 0.1 },
        ];
        const route = {
            legs: [{ level_id: '1', points, distance_m: 10 }],
            transfers: [],
            distance_m: 10,
            end_point: null,
        };
        const steps = routeDirections(
            route,
            new Map([['1', { width_m: 10, height_m: 10 }]]),
        );
        expect(steps.map((step) => step.kind)).toEqual(['depart', 'arrive']);
        expect(steps[0].distance_m).toBeCloseTo(10, 5);
    });

    it('lists the depart, turns with landmarks, transfer and arrival', () => {
        const route = building().route(
            { level_id: '1', position: { x: 0.85, y: 0.5 } },
            { level_id: 'g', position: { x: 0.1, y: 0.9 } },
        )!;
        const steps = routeDirections(route, sizes, [
            { level_id: 'g', name: 'Reception', x: 0.95, y: 0.95 },
            { level_id: 'g', name: 'Far away', x: 0.1, y: 0.1 },
        ]);
        expect(steps.map((step) => step.kind)).toEqual([
            'depart',
            'transfer',
            'depart',
            'turn',
            'arrive',
        ]);
        const turn = steps[3];
        expect(turn.kind === 'turn' && turn.direction).toBe('right');
        expect(turn.kind === 'turn' && turn.landmark).toBe('Reception');
    });
});
