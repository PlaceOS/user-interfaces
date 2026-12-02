import type { Route } from '@placeos/wayfinding';

import { routeStack } from '../lib/route-stack';

/** Down the stairs from level 1 to the ground, which is twice as wide */
const ROUTE: Route = {
    legs: [
        {
            level_id: 'l1',
            points: [
                { x: 0.1, y: 0.5 },
                { x: 0.5, y: 0.5 },
            ],
            distance_m: 8,
        },
        {
            level_id: 'l0',
            points: [
                { x: 0.25, y: 0.5 },
                { x: 0.9, y: 0.2 },
            ],
            distance_m: 27,
        },
    ],
    transfers: [
        {
            kind: 'stairs',
            name: 'Stairs A',
            from_level_id: 'l1',
            to_level_id: 'l0',
            floors: -1,
        },
    ],
    distance_m: 35,
    end_point: null,
};
const LEVELS = new Map([
    ['l1', { width_m: 20, height_m: 10, floor: 1 }],
    ['l0', { width_m: 40, height_m: 10, floor: 0 }],
]);

describe('routeStack', () => {
    it('puts the stairs on each level straight above each other', () => {
        const stack = routeStack(ROUTE, LEVELS);
        const [link] = stack?.links || [];
        expect(link.transfer.name).toBe('Stairs A');
        expect(link.from.x).toBeCloseTo(link.to.x, 6);
        // Level 1 is above the ground
        expect(link.from.y).toBeLessThan(link.to.y);
    });

    it('draws the lowest level first, so higher levels cover it', () => {
        const stack = routeStack(ROUTE, LEVELS);
        expect(stack?.plates.map((plate) => plate.level_id)).toEqual([
            'l0',
            'l1',
        ]);
        expect(stack?.plates.map((plate) => plate.leg)).toEqual([1, 0]);
    });

    it('fits the view around every level', () => {
        const stack = routeStack(ROUTE, LEVELS);
        if (!stack) throw new Error('No stack');
        const { x, y, w, h } = stack.view;
        for (const plate of stack.plates) {
            for (const pair of plate.outline.split(' ')) {
                const [px, py] = pair.split(',').map(Number);
                expect(px).toBeGreaterThan(x);
                expect(px).toBeLessThan(x + w);
                expect(py).toBeGreaterThan(y);
                expect(py).toBeLessThan(y + h);
            }
        }
    });

    it('has no stack for a route on one level, or on a level not known', () => {
        const one_level = { ...ROUTE, legs: [ROUTE.legs[0]], transfers: [] };
        expect(routeStack(one_level, LEVELS)).toBeNull();
        const only_l1 = new Map([
            ['l1', { width_m: 20, height_m: 10, floor: 1 }],
        ]);
        expect(routeStack(ROUTE, only_l1)).toBeNull();
    });

    it('shows faint the levels a lift passes, at the lift', () => {
        const lift = { id: 'lift', kind: 'lift', name: 'Lift A' } as const;
        const levels = new Map([
            ['l2', { width_m: 20, height_m: 10, floor: 2 }],
            [
                'l1',
                {
                    width_m: 30,
                    height_m: 10,
                    floor: 1,
                    points: [{ ...lift, x: 0.2, y: 0.5 }],
                },
            ],
            ['l0', { width_m: 20, height_m: 10, floor: 0 }],
            // No stop for the lift here
            ['m1', { width_m: 20, height_m: 10, floor: 1 }],
        ]);
        const route: Route = {
            ...ROUTE,
            legs: [
                { ...ROUTE.legs[0], level_id: 'l2' },
                { ...ROUTE.legs[1], level_id: 'l0' },
            ],
            transfers: [
                {
                    kind: 'lift',
                    name: 'Lift A',
                    from_level_id: 'l2',
                    to_level_id: 'l0',
                    floors: -2,
                },
            ],
        };
        const stack = routeStack(route, levels);
        expect(
            stack?.plates.map((plate) => [plate.level_id, plate.leg]),
        ).toEqual([
            ['l0', 1],
            ['l1', null],
            ['l2', 0],
        ]);
        const passed = stack?.plates[1];
        expect(passed?.line).toBe('');
        // The lift on the level passed is on the line of the lift
        const [a, , c, , e] = passed?.matrix || [];
        const [link] = stack?.links || [];
        expect(a * 0.2 + c * 0.5 + e).toBeCloseTo(link.from.x, 6);
        // The end is on the last leg, not on the level passed
        const [m0, m1, m2, m3, m4, m5] = stack?.plates[0].matrix || [];
        expect(stack?.end.x).toBeCloseTo(m0 * 0.9 + m2 * 0.2 + m4, 6);
        expect(stack?.end.y).toBeCloseTo(m1 * 0.9 + m3 * 0.2 + m5, 6);
    });
});
