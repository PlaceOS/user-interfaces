import { routeDirections, turnDirection } from '../lib/directions';
import { NavBuilding } from '../lib/route';
import { levelFrom } from './fixtures';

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
        const route = building().evacuationRoute({
            level_id: '1',
            position: { x: 0.05, y: 0.5 },
        })!;
        expect(route.end_point?.name).toBe('North exit');
        expect(route.transfers.map((item) => item.kind)).toEqual(['stairs']);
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
            alone.evacuationRoute({
                level_id: '1',
                position: { x: 0.5, y: 0.5 },
            }),
        ).toBeNull();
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
