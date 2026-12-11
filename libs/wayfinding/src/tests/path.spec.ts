import { generateGrid } from '../lib/generate';
import { NavGrid } from '../lib/grid';
import { findPath, pathLength } from '../lib/path';
import { NavPosition } from '../lib/types';
import { at, gridFrom } from './fixtures';

/** Whether every line of a path stays on walkable cells */
function crossesOnlyWalkable(grid: NavGrid, path: NavPosition[]) {
    for (let i = 1; i < path.length; i++) {
        for (let t = 0; t <= 1; t += 0.01) {
            const cell = grid.cellAt({
                x: path[i - 1].x + (path[i].x - path[i - 1].x) * t,
                y: path[i - 1].y + (path[i].y - path[i - 1].y) * t,
            });
            if (!grid.walkable[cell]) return false;
        }
    }
    return true;
}

describe('findPath', () => {
    it('walks straight across an open room', () => {
        const grid = gridFrom(`
            ..........
            ..........
            ..........
        `);
        const path = findPath(grid, at(grid, 0, 1), at(grid, 9, 1));
        expect(path).toEqual([at(grid, 0, 1), at(grid, 9, 1)]);
    });

    it('goes through the door in a wall', () => {
        const grid = gridFrom(`
            .....#.....
            .....#.....
            ...........
            .....#.....
            .....#.....
        `);
        const path = findPath(grid, at(grid, 1, 0), at(grid, 9, 0));
        expect(path).not.toBeNull();
        expect(crossesOnlyWalkable(grid, path!)).toBe(true);
        expect(pathLength(grid, path!)).toBeLessThan(13);
    });

    it('answers null when the end cannot be reached', () => {
        const grid = gridFrom(`
            ..#..
            ..#..
        `);
        expect(findPath(grid, at(grid, 0, 0), at(grid, 4, 0))).toBeNull();
    });

    it('joins a blocked end, such as a desk, at the nearest walkable cell', () => {
        const grid = gridFrom(`
            .....
            ...##
        `);
        const end = at(grid, 4, 1);
        const path = findPath(grid, at(grid, 0, 0), end)!;
        expect(path[path.length - 1]).toEqual(end);
        expect(grid.walkable[grid.cellAt(path[path.length - 2])]).toBe(1);
    });

    it('does not cut a blocked corner to reach the exact start and end', () => {
        const grid = gridFrom(`
            .#
            ..
        `);
        // All in walkable cells, near the blocked cell. The last two lines
        // cross the blocked cell for less than a quarter of a cell.
        const ends = [
            [0.45, 0.05, 0.95, 0.55],
            [0.41, 0.26, 0.75, 0.75],
            [0.3, 0.25, 0.75, 0.75],
        ];
        for (const [x1, y1, x2, y2] of ends) {
            const start = { x: x1, y: y1 };
            const end = { x: x2, y: y2 };
            const path = findPath(grid, start, end)!;
            expect(path[0]).toEqual(start);
            expect(path[path.length - 1]).toEqual(end);
            expect(crossesOnlyWalkable(grid, path)).toBe(true);
        }
    });
});

describe('generateGrid', () => {
    it('blocks a stroked wall and leaves its door gap walkable', () => {
        // 10 m square map at 10 units per metre, a wall across the middle with a 1 m door
        const grid = generateGrid(
            [
                {
                    rings: [],
                    lines: [
                        [
                            [0, 50],
                            [45, 50],
                        ],
                        [
                            [55, 50],
                            [100, 50],
                        ],
                    ],
                    width: 1,
                },
            ],
            { view_box: { x: 0, y: 0, width: 100, height: 100 }, unit: 10 },
        );
        expect(grid.cols).toBe(40);
        const row = Array.from(grid.walkable.slice(19 * 40, 20 * 40)).join('');
        expect(row).toBe('0'.repeat(19) + '11' + '0'.repeat(19));
        expect(
            grid.walkable.slice(10 * 40, 11 * 40).every((cell) => cell === 1),
        ).toBe(true);
        expect(
            findPath(grid, { x: 0.05, y: 0.05 }, { x: 0.05, y: 0.95 }),
        ).not.toBeNull();
    });

    it('blocks filled furniture with holes cut out', () => {
        const grid = generateGrid(
            [
                {
                    rings: [
                        [
                            [0, 0],
                            [60, 0],
                            [60, 60],
                            [0, 60],
                        ],
                        [
                            [20, 20],
                            [40, 20],
                            [40, 40],
                            [20, 40],
                        ],
                    ],
                    lines: [],
                    width: 0,
                },
            ],
            {
                view_box: { x: 0, y: 0, width: 100, height: 100 },
                unit: 10,
                cell_m: 1,
            },
        );
        expect(grid.walkable[0]).toBe(0);
        expect(grid.walkable[3 * 10 + 3]).toBe(1);
        expect(grid.walkable[8 * 10 + 8]).toBe(1);
    });

    it('needs the scale of the map', () => {
        const view_box = { x: 0, y: 0, width: 100, height: 100 };
        expect(() => generateGrid([], { view_box, unit: 0 })).toThrow(
            'Map scale',
        );
        expect(() =>
            generateGrid([], { view_box: { ...view_box, height: 0 }, unit: 1 }),
        ).toThrow('Map scale');
    });

    it('grows cells so a large map stays within the grid bounds', () => {
        const grid = generateGrid([], {
            view_box: { x: 0, y: 0, width: 5000, height: 1000 },
            unit: 1,
        });
        expect(grid.cols).toBeLessThanOrEqual(1024);
        expect(grid.cell_w).toBeGreaterThan(4.8);
    });
});
