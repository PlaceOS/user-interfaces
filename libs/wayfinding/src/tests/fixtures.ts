import { NavGrid } from '../lib/grid';
import { LevelNavData, NavPoint } from '../lib/types';

/**
 * A grid drawn as text, one line per row: `#` is blocked, any other
 * character is walkable. Each cell is `cell_m` metres square.
 */
export function gridFrom(art: string, cell_m = 1): NavGrid {
    const lines = art
        .trim()
        .split('\n')
        .map((line) => line.trim());
    const cols = lines[0].length;
    const walkable = new Uint8Array(cols * lines.length);
    lines.forEach((line, row) => {
        for (let col = 0; col < cols; col++) {
            walkable[row * cols + col] = line[col] === '#' ? 0 : 1;
        }
    });
    return new NavGrid(
        cols,
        lines.length,
        cols * cell_m,
        lines.length * cell_m,
        walkable,
    );
}

/** Map position of the centre of a cell */
export function at(grid: NavGrid, col: number, row: number) {
    return { x: (col + 0.5) / grid.cols, y: (row + 0.5) / grid.rows };
}

/** Level data drawn as text, with points placed at cells */
export function levelFrom(
    art: string,
    floor: number,
    points: (Omit<NavPoint, 'x' | 'y'> & { col: number; row: number })[] = [],
): LevelNavData {
    const grid = gridFrom(art);
    return grid.toData(
        floor,
        points.map(({ col, row, ...point }) => ({
            ...point,
            ...at(grid, col, row),
        })),
    );
}
