import { NavGrid } from './grid';
import { MAX_GRID_SIDE } from './types';

/** Default cell size in metres */
export const DEFAULT_CELL_M = 0.25;

/** A point in SVG user units of the map */
export type MapPoint = readonly [number, number];

/** Something people cannot walk through, in SVG user units of the map */
export interface NavBlocker {
    /** Rings of one shape, filled together with the even-odd rule so holes cut out */
    rings: readonly (readonly MapPoint[])[];
    /** Lines, such as walls drawn as strokes */
    lines: readonly (readonly MapPoint[])[];
    /** Width of the lines in SVG user units */
    width: number;
}

export interface GenerateOptions {
    /** View box of the map */
    view_box: { x: number; y: number; width: number; height: number };
    /** SVG user units per metre */
    unit: number;
    /** Wanted cell size in metres. Larger maps get larger cells to fit `MAX_GRID_SIDE`. */
    cell_m?: number;
}

/**
 * Make the walking grid of a map. Every cell is walkable except those under
 * a blocker. Gaps in walls, such as doors, stay walkable where they are at
 * least one cell wide.
 */
export function generateGrid(
    blockers: readonly NavBlocker[],
    options: GenerateOptions,
): NavGrid {
    const { view_box, unit } = options;
    if (!(unit > 0) || !(view_box.width > 0) || !(view_box.height > 0)) {
        throw new Error('Map scale is needed to generate a wayfinding grid');
    }
    const width_m = view_box.width / unit;
    const height_m = view_box.height / unit;
    const cell_m = Math.max(
        options.cell_m || DEFAULT_CELL_M,
        Math.max(width_m, height_m) / MAX_GRID_SIDE,
    );
    const cols = Math.min(
        MAX_GRID_SIDE,
        Math.max(1, Math.round(width_m / cell_m)),
    );
    const rows = Math.min(
        MAX_GRID_SIDE,
        Math.max(1, Math.round(height_m / cell_m)),
    );
    const walkable = new Uint8Array(cols * rows).fill(1);

    // Grid space: cell (c, r) covers [c, c + 1) x [r, r + 1)
    const sx = cols / view_box.width;
    const sy = rows / view_box.height;
    const toGrid = (p: MapPoint): [number, number] => [
        (p[0] - view_box.x) * sx,
        (p[1] - view_box.y) * sy,
    ];

    for (const blocker of blockers) {
        const rings = blocker.rings
            .filter((ring) => ring.length >= 3)
            .map((ring) => ring.map(toGrid));
        if (rings.length) fillRings(rings, walkable, cols, rows);
        // At least 0.75 cells, so a thin diagonal wall leaves no gaps between cells
        const radius = Math.max(0.75, (blocker.width / 2) * Math.max(sx, sy));
        for (const line of blocker.lines) {
            const points = line.map(toGrid);
            for (let i = 1; i < points.length; i++) {
                strokeSegment(
                    points[i - 1],
                    points[i],
                    radius,
                    walkable,
                    cols,
                    rows,
                );
            }
        }
    }
    return new NavGrid(cols, rows, width_m, height_m, walkable);
}

/** Block cells whose centre is inside the rings, by scanline with the even-odd rule */
function fillRings(
    rings: readonly (readonly [number, number][])[],
    walkable: Uint8Array,
    cols: number,
    rows: number,
) {
    let min_y = Infinity;
    let max_y = -Infinity;
    for (const ring of rings) {
        for (const [, y] of ring) {
            min_y = Math.min(min_y, y);
            max_y = Math.max(max_y, y);
        }
    }
    const first = Math.max(0, Math.ceil(min_y - 0.5));
    const last = Math.min(rows - 1, Math.floor(max_y - 0.5));
    const crossings: number[] = [];
    for (let row = first; row <= last; row++) {
        const y = row + 0.5;
        crossings.length = 0;
        for (const ring of rings) {
            for (let i = 0; i < ring.length; i++) {
                const [x1, y1] = ring[i];
                const [x2, y2] = ring[(i + 1) % ring.length];
                // Edges on one side of the scan line do not cross it
                if (y1 <= y === y2 <= y) continue;
                crossings.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1));
            }
        }
        crossings.sort((a, b) => a - b);
        for (let i = 0; i + 1 < crossings.length; i += 2) {
            const from = Math.max(0, Math.ceil(crossings[i] - 0.5));
            const to = Math.min(cols - 1, Math.floor(crossings[i + 1] - 0.5));
            if (to >= from)
                walkable.fill(0, row * cols + from, row * cols + to + 1);
        }
    }
}

/** Block cells whose centre is within `radius` cells of a segment */
function strokeSegment(
    a: readonly [number, number],
    b: readonly [number, number],
    radius: number,
    walkable: Uint8Array,
    cols: number,
    rows: number,
) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length_sq = dx * dx + dy * dy;
    const radius_sq = radius * radius;
    const col_from = Math.max(0, Math.floor(Math.min(a[0], b[0]) - radius));
    const col_to = Math.min(
        cols - 1,
        Math.floor(Math.max(a[0], b[0]) + radius),
    );
    const row_from = Math.max(0, Math.floor(Math.min(a[1], b[1]) - radius));
    const row_to = Math.min(
        rows - 1,
        Math.floor(Math.max(a[1], b[1]) + radius),
    );
    for (let row = row_from; row <= row_to; row++) {
        for (let col = col_from; col <= col_to; col++) {
            const px = col + 0.5 - a[0];
            const py = row + 0.5 - a[1];
            const t = length_sq
                ? Math.max(0, Math.min(1, (px * dx + py * dy) / length_sq))
                : 0;
            const ex = px - t * dx;
            const ey = py - t * dy;
            if (ex * ex + ey * ey <= radius_sq) walkable[row * cols + col] = 0;
        }
    }
}
