/**
 * Video wall layouts of zones. A `sign_layout` has rows of `0`s (empty
 * space) and `1`s (displays), one row per line. A display of the wall has a
 * `sign_sync_index`: the index of its `1`, left to right, top to bottom,
 * from 0 and skipping empty space. The UI shows index 0 as position 1. A
 * zone without a layout is a single display.
 */

/** Most rows or columns that the server accepts in a layout */
export const VIDEO_WALL_MAX_DIMENSION = 32;

/** One cell of a layout grid */
export interface VideoWallCell {
    row: number;
    column: number;
    /** Whether the cell has a display */
    display: boolean;
    /** Index of the display in the wall, or -1 for empty space */
    index: number;
}

/** A layout as a grid of cells */
export interface VideoWallGrid {
    rows: number;
    columns: number;
    cells: VideoWallCell[];
    /** Number of displays in the layout */
    displays: number;
}

/**
 * The layout with Windows line ends and the space around it removed, as the
 * server saves it. Empty when the layout is blank.
 */
export function normaliseVideoWallLayout(layout: string | null | undefined) {
    return (layout || '').replace(/\r/g, '').trim();
}

/**
 * The reason a layout is not valid, as the server checks it, or an empty
 * string for a valid layout. A blank layout is valid: a single display.
 */
export function videoWallLayoutError(layout: string | null | undefined) {
    const normalised = normaliseVideoWallLayout(layout);
    if (!normalised) return '';
    const rows = normalised.split('\n');
    if (!rows.every((row) => /^[01]+$/.test(row))) return 'characters';
    const width = rows[0].length;
    if (!rows.every((row) => row.length === width)) return 'width';
    if (
        rows.length > VIDEO_WALL_MAX_DIMENSION ||
        width > VIDEO_WALL_MAX_DIMENSION
    ) {
        return 'size';
    }
    if (!normalised.includes('1')) return 'empty';
    return '';
}

/**
 * The grid of a layout. A blank or invalid layout is a single display, as
 * the players read it.
 */
export function videoWallGrid(
    layout: string | null | undefined,
): VideoWallGrid {
    const normalised = normaliseVideoWallLayout(layout);
    const rows =
        normalised && !videoWallLayoutError(normalised)
            ? normalised.split('\n')
            : ['1'];
    const cells: VideoWallCell[] = [];
    let index = 0;
    rows.forEach((line, row) => {
        for (let column = 0; column < line.length; column++) {
            const display = line[column] === '1';
            cells.push({
                row,
                column,
                display,
                index: display ? index++ : -1,
            });
        }
    });
    return {
        rows: rows.length,
        columns: rows[0].length,
        cells,
        displays: index,
    };
}

/** Number of displays in a layout. A blank layout is one display */
export function videoWallDisplayCount(layout: string | null | undefined) {
    return videoWallGrid(layout).displays;
}

/** Whether a zone has a video wall layout */
export function isVideoWall(zone: { sign_layout?: string | null } | null) {
    return !!normaliseVideoWallLayout(zone?.sign_layout);
}

/** The layout of a grid of cells, `true` for a display */
export function videoWallLayout(grid: readonly (readonly boolean[])[]) {
    return grid
        .map((row) => row.map((display) => (display ? '1' : '0')).join(''))
        .join('\n');
}

/**
 * The cells of a layout, `true` for a display. A blank layout is one
 * display.
 */
export function videoWallCells(layout: string | null | undefined) {
    const { rows, columns, cells } = videoWallGrid(layout);
    const grid: boolean[][] = [];
    for (let row = 0; row < rows; row++) {
        grid.push(
            cells
                .slice(row * columns, (row + 1) * columns)
                .map((cell) => cell.display),
        );
    }
    return grid;
}

/**
 * The cells resized to a number of rows and columns. New cells are
 * displays, so growing a wall adds screens.
 */
export function resizeVideoWallCells(
    grid: readonly (readonly boolean[])[],
    rows: number,
    columns: number,
) {
    const size = (value: number) =>
        Math.min(VIDEO_WALL_MAX_DIMENSION, Math.max(1, Math.floor(value) || 1));
    const next_rows = size(rows);
    const next_columns = size(columns);
    const result: boolean[][] = [];
    for (let row = 0; row < next_rows; row++) {
        const cells: boolean[] = [];
        for (let column = 0; column < next_columns; column++) {
            cells.push(grid[row]?.[column] ?? true);
        }
        result.push(cells);
    }
    return result;
}
