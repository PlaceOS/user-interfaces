import {
    LevelNavData,
    MAX_GRID_SIDE,
    NavPosition,
    SNAP_M,
    WAYFINDING_VERSION,
} from './types';

/** Clearance units per cell side. Diagonal steps add 3, so 2:3 approximates 1:√2 */
const ORTHOGONAL = 2;
const DIAGONAL = 3;
const MAX_CLEARANCE = 0xffff;

/** Paths keep this many metres from walls where there is room */
export const COMFORT_M = 0.6;
/** Extra cost per metre walked right beside a wall, falling to 0 at `COMFORT_M` */
const WALL_PENALTY = 2;

/**
 * Encode walkable cells (1) and blocked cells (0) as run lengths in base 36,
 * joined by `.`. Runs alternate and start with a blocked run, which can be 0.
 */
export function encodeCells(walkable: Uint8Array): string {
    const runs: string[] = [];
    let value = 0;
    let length = 0;
    for (let i = 0; i < walkable.length; i++) {
        const cell = walkable[i] ? 1 : 0;
        if (cell === value) {
            length++;
            continue;
        }
        runs.push(length.toString(36));
        value = cell;
        length = 1;
    }
    runs.push(length.toString(36));
    return runs.join('.');
}

/** Decode `encodeCells` output. Answers `null` when it does not hold `count` cells. */
export function decodeCells(text: string, count: number): Uint8Array | null {
    const cells = new Uint8Array(count);
    const runs = text.split('.');
    if (runs.length > count + 1) return null;
    let offset = 0;
    let value = 0;
    for (const run of runs) {
        const length = parseInt(run, 36);
        if (!Number.isInteger(length) || length < 0) return null;
        if (offset + length > count) return null;
        if (value) cells.fill(1, offset, offset + length);
        offset += length;
        value = 1 - value;
    }
    return offset === count ? cells : null;
}

/**
 * Walkable cells of one level. The grid covers the whole map, so cell
 * positions convert directly to the 0 to 1 map coordinates the viewers use.
 */
export class NavGrid {
    /** Width of a cell in metres */
    public readonly cell_w: number;
    /** Height of a cell in metres */
    public readonly cell_h: number;
    private _clearance: Uint16Array | null = null;
    private _walk_cost: Float32Array | null = null;
    private _main_area: Uint8Array | null = null;

    constructor(
        public readonly cols: number,
        public readonly rows: number,
        public readonly width_m: number,
        public readonly height_m: number,
        /** 1 for each walkable cell, row by row */
        public readonly walkable: Uint8Array,
    ) {
        if (
            !(cols > 0 && rows > 0) ||
            cols > MAX_GRID_SIDE ||
            rows > MAX_GRID_SIDE ||
            walkable.length !== cols * rows ||
            !(width_m > 0 && height_m > 0)
        ) {
            throw new Error('Wayfinding grid size is out of bounds');
        }
        this.cell_w = width_m / cols;
        this.cell_h = height_m / rows;
    }

    /** Grid of saved data, or `null` when its cells do not decode */
    public static fromData(data: LevelNavData): NavGrid | null {
        const cells = decodeCells(data.cells, data.cols * data.rows);
        if (!cells) return null;
        return new NavGrid(
            data.cols,
            data.rows,
            data.width_m,
            data.height_m,
            cells,
        );
    }

    public get size() {
        return this.cols * this.rows;
    }

    /** Index of the cell that holds a map position, clamped to the grid */
    public cellAt(position: NavPosition): number {
        const col = Math.min(
            this.cols - 1,
            Math.max(0, Math.floor(position.x * this.cols)),
        );
        const row = Math.min(
            this.rows - 1,
            Math.max(0, Math.floor(position.y * this.rows)),
        );
        return row * this.cols + col;
    }

    /** Map position of the centre of a cell */
    public centre(cell: number): NavPosition {
        return {
            x: ((cell % this.cols) + 0.5) / this.cols,
            y: (Math.floor(cell / this.cols) + 0.5) / this.rows,
        };
    }

    /** Distance in metres between two map positions */
    public metres(a: NavPosition, b: NavPosition): number {
        return Math.hypot(
            (a.x - b.x) * this.width_m,
            (a.y - b.y) * this.height_m,
        );
    }

    /**
     * Distance from each cell to the nearest blocked cell or grid edge, in
     * half cells. Blocked cells are 0. Worked out once, on first use.
     */
    public clearance(): Uint16Array {
        if (!this._clearance) this._clearance = this._chamfer(true);
        return this._clearance;
    }

    /**
     * Chamfer distance from each cell to the nearest blocked cell, in half
     * cells. With `edge_blocked`, outside the grid counts as blocked.
     */
    private _chamfer(edge_blocked: boolean): Uint16Array {
        const { cols, rows, walkable } = this;
        const out = new Uint16Array(this.size);
        for (let i = 0; i < out.length; i++) {
            out[i] = walkable[i] ? MAX_CLEARANCE : 0;
        }
        // Two pass chamfer transform
        const edge = (col: number, row: number) =>
            col < 0 || row < 0 || col >= cols || row >= rows;
        const relax = (i: number, col: number, row: number, cost: number) => {
            if (!edge_blocked && edge(col, row)) return;
            const value = edge(col, row) ? 0 : out[row * cols + col];
            if (value + cost < out[i]) out[i] = value + cost;
        };
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const i = row * cols + col;
                if (!out[i]) continue;
                relax(i, col - 1, row, ORTHOGONAL);
                relax(i, col, row - 1, ORTHOGONAL);
                relax(i, col - 1, row - 1, DIAGONAL);
                relax(i, col + 1, row - 1, DIAGONAL);
            }
        }
        for (let row = rows - 1; row >= 0; row--) {
            for (let col = cols - 1; col >= 0; col--) {
                const i = row * cols + col;
                if (!out[i]) continue;
                relax(i, col + 1, row, ORTHOGONAL);
                relax(i, col, row + 1, ORTHOGONAL);
                relax(i, col + 1, row + 1, DIAGONAL);
                relax(i, col - 1, row + 1, DIAGONAL);
            }
        }
        return out;
    }

    /**
     * Cost of each metre walked into each cell: 1 in the open, up to
     * `1 + WALL_PENALTY` beside a wall. Worked out once, on first use.
     */
    public walkCost(): Float32Array {
        if (this._walk_cost) return this._walk_cost;
        const clearance = this.clearance();
        const unit = Math.min(this.cell_w, this.cell_h) / ORTHOGONAL;
        const out = new Float32Array(this.size);
        for (let i = 0; i < out.length; i++) {
            const clear_m = clearance[i] * unit;
            out[i] =
                clear_m >= COMFORT_M
                    ? 1
                    : 1 + WALL_PENALTY * (1 - clear_m / COMFORT_M);
        }
        this._walk_cost = out;
        return out;
    }

    /** Clearance of a cell in metres */
    public clearanceMetres(cell: number): number {
        return (
            (this.clearance()[cell] / ORTHOGONAL) *
            Math.min(this.cell_w, this.cell_h)
        );
    }

    /**
     * The walkable cell nearest a position, searched in square rings out to
     * `max_m` metres. Answers -1 when there is none that close.
     */
    public nearestWalkable(position: NavPosition, max_m = SNAP_M): number {
        const start = this.cellAt(position);
        if (this.walkable[start]) return start;
        const col0 = start % this.cols;
        const row0 = Math.floor(start / this.cols);
        const max_ring = Math.min(
            Math.max(this.cols, this.rows),
            Math.ceil(max_m / Math.min(this.cell_w, this.cell_h)),
        );
        let best = -1;
        let best_m = Infinity;
        for (let ring = 1; ring <= max_ring; ring++) {
            // A cell in a later ring is at least this far away
            const ring_m = (ring - 1) * Math.min(this.cell_w, this.cell_h);
            if (best >= 0 && ring_m > best_m) break;
            for (let row = row0 - ring; row <= row0 + ring; row++) {
                if (row < 0 || row >= this.rows) continue;
                const step =
                    row === row0 - ring || row === row0 + ring ? 1 : ring * 2;
                for (let col = col0 - ring; col <= col0 + ring; col += step) {
                    if (col < 0 || col >= this.cols) continue;
                    const cell = row * this.cols + col;
                    if (!this.walkable[cell]) continue;
                    const distance = this.metres(position, this.centre(cell));
                    if (distance < best_m && distance <= max_m) {
                        best = cell;
                        best_m = distance;
                    }
                }
            }
        }
        return best;
    }

    /** Set cells in a circle around a position, for painting corrections */
    public paint(position: NavPosition, radius_m: number, walkable: boolean) {
        const col0 = position.x * this.cols;
        const row0 = position.y * this.rows;
        const rx = radius_m / this.cell_w;
        const ry = radius_m / this.cell_h;
        const value = walkable ? 1 : 0;
        for (
            let row = Math.max(0, Math.floor(row0 - ry));
            row <= Math.min(this.rows - 1, Math.floor(row0 + ry));
            row++
        ) {
            for (
                let col = Math.max(0, Math.floor(col0 - rx));
                col <= Math.min(this.cols - 1, Math.floor(col0 + rx));
                col++
            ) {
                const dx = (col + 0.5 - col0) / rx;
                const dy = (row + 0.5 - row0) / ry;
                if (dx * dx + dy * dy <= 1) {
                    this.walkable[row * this.cols + col] = value;
                }
            }
        }
        this._clearCaches();
    }

    /**
     * Block the open area around a position, such as the outside of a
     * building. The area is every place a circle `gap_m` wide can reach
     * from the position, so it does not go through doors or other narrower
     * gaps. Map edges count as open, as the outside often runs off the map.
     * Answers the number of cells blocked, 0 when the position has less room
     * than `gap_m`.
     */
    public blockArea(position: NavPosition, gap_m = 2): number {
        const { cols, rows, size, walkable } = this;
        const start = this.cellAt(position);
        const clearance = this._chamfer(false);
        // Clearance is in half cells, to the middle of the nearest blocked
        // cell. A gap `n` cells wide has `n + 1` at its middle.
        const needed =
            Math.ceil(gap_m / Math.min(this.cell_w, this.cell_h)) + 1;
        if (!walkable[start] || clearance[start] < needed) return 0;
        const next = new Int32Array(4);
        const sides = new Int32Array(4);

        // Cells where the circle fits, joined to the start
        const region = new Uint8Array(size);
        const queue = new Int32Array(size);
        let head = 0;
        let tail = 0;
        region[start] = 1;
        queue[tail++] = start;
        // Each cell is queued at most once, as it is marked when queued
        while (head < tail) {
            const cell = queue[head++];
            this._sides(cell, next);
            for (const other of next) {
                if (other < 0 || region[other] || clearance[other] < needed) {
                    continue;
                }
                region[other] = 1;
                queue[tail++] = other;
            }
        }

        // Grow out to the walls. Each new cell must be inside the circle of
        // the region cell it grew from, so growth stops at door jambs. The
        // circle is made smaller as chamfer clearance can be up to 6% long,
        // and by half a cell, to stay off the edges of blocked cells.
        const chamfer_error = DIAGONAL / (ORTHOGONAL * Math.SQRT2);
        const root = new Int32Array(size);
        for (let i = 0; i < tail; i++) root[queue[i]] = queue[i];
        head = 0;
        // Each cell is queued at most once, as it is marked when queued
        while (head < tail) {
            const cell = queue[head++];
            const centre = root[cell];
            const radius = clearance[centre] / chamfer_error - 1;
            const centre_col = centre % cols;
            const centre_row = (centre - centre_col) / cols;
            const col = cell % cols;
            const row = (cell - col) / cols;
            for (let dy = -1; dy <= 1; dy++) {
                const r = row + dy;
                if (r < 0 || r >= rows) continue;
                for (let dx = -1; dx <= 1; dx++) {
                    const c = col + dx;
                    if (c < 0 || c >= cols) continue;
                    const other = r * cols + c;
                    if (region[other] || !walkable[other]) continue;
                    // Distance in half cells, as clearance is
                    const x = (c - centre_col) * ORTHOGONAL;
                    const y = (r - centre_row) * ORTHOGONAL;
                    if (x * x + y * y >= radius * radius) continue;
                    region[other] = 1;
                    root[other] = centre;
                    queue[tail++] = other;
                }
            }
        }

        // Block single walkable cells left in corners, with no open side
        const open = (cell: number) => walkable[cell] && !region[cell];
        const grown = tail;
        for (let i = 0; i < grown; i++) {
            const cell = queue[i];
            this._sides(cell, next);
            for (const speck of next) {
                if (speck < 0 || !open(speck)) continue;
                this._sides(speck, sides);
                if (sides.some((side) => side >= 0 && open(side))) continue;
                region[speck] = 1;
                queue[tail++] = speck;
            }
        }

        for (let i = 0; i < tail; i++) walkable[queue[i]] = 0;
        this._clearCaches();
        return tail;
    }

    /**
     * 1 for each cell of the largest joined walkable area, 0 for the others.
     * Places outside it, such as a closed room or the steps of stairs drawn
     * as lines, cannot be reached from most of the level. Worked out once,
     * on first use.
     */
    public mainArea(): Uint8Array {
        if (this._main_area) return this._main_area;
        const { size, walkable } = this;
        // Label each joined area. Routes do not cut corners, so joined
        // means joined by a side.
        const label = new Int32Array(size);
        const queue = new Int32Array(size);
        const sides = new Int32Array(4);
        let best_label = 0;
        let best_size = 0;
        let next_label = 0;
        for (let first = 0; first < size; first++) {
            if (!walkable[first] || label[first]) continue;
            next_label++;
            let head = 0;
            let tail = 0;
            label[first] = next_label;
            queue[tail++] = first;
            // Each cell is queued at most once, as it is labelled when queued
            while (head < tail) {
                this._sides(queue[head++], sides);
                for (const other of sides) {
                    if (other < 0 || !walkable[other] || label[other]) continue;
                    label[other] = next_label;
                    queue[tail++] = other;
                }
            }
            if (tail > best_size) {
                best_size = tail;
                best_label = next_label;
            }
        }
        const out = new Uint8Array(size);
        for (let i = 0; i < size; i++) out[i] = label[i] === best_label ? 1 : 0;
        this._main_area = out;
        return out;
    }

    /**
     * True when a position, snapped to the grid as routes snap it, is in
     * the largest joined walkable area.
     */
    public inMainArea(position: NavPosition, snap_m = SNAP_M): boolean {
        const cell = this.nearestWalkable(position, snap_m);
        return cell >= 0 && this.mainArea()[cell] === 1;
    }

    private _clearCaches() {
        this._clearance = null;
        this._walk_cost = null;
        this._main_area = null;
    }

    /** Write the 4 cells beside a cell to `out`, -1 where off the map */
    private _sides(cell: number, out: Int32Array): Int32Array {
        const { cols, size } = this;
        const col = cell % cols;
        out[0] = col > 0 ? cell - 1 : -1;
        out[1] = col < cols - 1 ? cell + 1 : -1;
        out[2] = cell >= cols ? cell - cols : -1;
        out[3] = cell < size - cols ? cell + cols : -1;
        return out;
    }

    /** Data to save, with the given points and floor */
    public toData(floor: number, points: LevelNavData['points']): LevelNavData {
        return {
            version: WAYFINDING_VERSION,
            floor,
            width_m: this.width_m,
            height_m: this.height_m,
            cols: this.cols,
            rows: this.rows,
            cells: encodeCells(this.walkable),
            points,
        };
    }
}
