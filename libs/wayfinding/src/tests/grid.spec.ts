import { decodeCells, encodeCells, NavGrid } from '../lib/grid';
import { MAX_POINTS, parseLevelNavData } from '../lib/types';
import { at, gridFrom } from './fixtures';

describe('cell encoding', () => {
    it('round trips walkable and blocked runs', () => {
        const cells = new Uint8Array([1, 1, 0, 0, 0, 1, 0, 1, 1, 1]);
        const text = encodeCells(cells);
        expect(text).toBe('0.2.3.1.1.3');
        expect(decodeCells(text, cells.length)).toEqual(cells);
    });

    it('rejects text that does not hold the expected number of cells', () => {
        expect(decodeCells('0.2.3', 4)).toBeNull();
        expect(decodeCells('0.2.3', 6)).toBeNull();
        expect(decodeCells('0.x', 1)).toBeNull();
    });
});

describe('parseLevelNavData', () => {
    it('keeps valid data and drops invalid points', () => {
        const data = gridFrom('...\n...').toData(2, [
            { id: 'a', kind: 'lift', name: ' Lift A ', x: 0.5, y: 0.5 },
        ]);
        const parsed = parseLevelNavData({
            ...data,
            points: [
                ...data.points,
                { kind: 'lift', x: 2, y: 0 },
                null,
                // Valid JSON that is not text, which must not throw
                { id: 'b', kind: 'lift', name: { toString: null }, x: 0, y: 0 },
            ],
        });
        expect(parsed?.points).toEqual([
            { id: 'a', kind: 'lift', name: 'Lift A', x: 0.5, y: 0.5 },
        ]);
        expect(parsed?.floor).toBe(2);
    });

    it('keeps the map URL, rounds the floor and caps the points', () => {
        const point = { id: 'a', kind: 'exit', name: 'A', x: 0, y: 0 };
        const data = {
            ...gridFrom('...').toData(0, []),
            floor: 1.6,
            map_id: 'https://maps.test/level-1.svg',
            points: Array(MAX_POINTS + 10).fill(point),
        };
        const parsed = parseLevelNavData(data);
        expect(parsed?.map_id).toBe(data.map_id);
        expect(parsed?.floor).toBe(2);
        expect(parsed?.points.length).toBe(MAX_POINTS);
        expect(parseLevelNavData({ ...data, map_id: 5 })).not.toHaveProperty(
            'map_id',
        );
    });

    it('rejects data with sizes out of bounds', () => {
        const data = gridFrom('...').toData(0, []);
        expect(parseLevelNavData({ ...data, cols: 5000 })).toBeNull();
        expect(parseLevelNavData({ ...data, cols: 2.5 })).toBeNull();
        expect(parseLevelNavData({ ...data, cells: null })).toBeNull();
        expect(parseLevelNavData({ ...data, version: 2 })).toBeNull();
        expect(parseLevelNavData('nope')).toBeNull();
    });
});

describe('NavGrid', () => {
    it('throws on a grid larger than the bounds', () => {
        expect(
            () => new NavGrid(2000, 1, 1, 1, new Uint8Array(2000)),
        ).toThrow();
    });

    it('measures clearance from walls and the grid edge', () => {
        const grid = gridFrom(`
            .....
            .....
            ..#..
        `);
        const clearance = grid.clearance();
        expect(clearance[2 * 5 + 2]).toBe(0);
        expect(clearance[1 * 5 + 2]).toBe(2);
        expect(clearance[0]).toBe(2);
    });

    it('finds the nearest walkable cell to a blocked position', () => {
        const grid = gridFrom(`
            ###..
            ###..
            ###..
        `);
        expect(grid.nearestWalkable(at(grid, 0, 1))).toBe(1 * 5 + 3);
        expect(grid.nearestWalkable(at(grid, 2, 1))).toBe(1 * 5 + 3);
        expect(grid.nearestWalkable(at(grid, 0, 1), 1)).toBe(-1);
    });

    it('blocks the open area outside a building, and stops at its door', () => {
        // Open ground at the top, a building below with a 1 m door in its wall
        const grid = gridFrom(
            `
            ..........
            ..........
            ..........
            ..........
            ..........
            ..........
            ..........
            ####..####
            ..........
            ..........
            `,
            0.5,
        );
        // The map edge counts as open, so a click beside it works
        expect(grid.blockArea(at(grid, 5, 0))).toBeGreaterThan(50);
        // All the outside is blocked
        for (let i = 0; i < 7 * 10; i++) expect(grid.walkable[i]).toBe(0);
        // The door and the inside stay walkable
        for (let i = 7 * 10 + 4; i < 7 * 10 + 6; i++) {
            expect(grid.walkable[i]).toBe(1);
        }
        for (let i = 8 * 10; i < 10 * 10; i++) expect(grid.walkable[i]).toBe(1);
    });

    it('does not block from a narrow place', () => {
        const grid = gridFrom(`
            ##.##
            ##.##
        `);
        expect(grid.blockArea(at(grid, 2, 0))).toBe(0);
        expect(grid.walkable[2]).toBe(1);
    });

    it('finds the largest joined walkable area', () => {
        // A closed room at the right, cut off by a wall
        const grid = gridFrom(`
            ....#..
            ....#..
            ....#..
        `);
        expect(grid.inMainArea(at(grid, 0, 0))).toBe(true);
        expect(grid.inMainArea(at(grid, 6, 1), 0)).toBe(false);
        // Opening the wall joins the room
        grid.paint(at(grid, 4, 1), 0.4, true);
        expect(grid.inMainArea(at(grid, 6, 1), 0)).toBe(true);
    });
});
