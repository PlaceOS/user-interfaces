import { COMFORT_M, NavGrid } from './grid';
import { NavPosition } from './types';

/** Min-heap of cell indices by cost, in typed arrays. Duplicates are skipped when popped. */
export class CellHeap {
    private _cells = new Int32Array(1024);
    private _costs = new Float64Array(1024);
    public size = 0;

    public push(cell: number, cost: number) {
        if (this.size === this._cells.length) {
            const cells = new Int32Array(this.size * 2);
            const costs = new Float64Array(this.size * 2);
            cells.set(this._cells);
            costs.set(this._costs);
            this._cells = cells;
            this._costs = costs;
        }
        const cells = this._cells;
        const costs = this._costs;
        let i = this.size++;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (costs[parent] <= cost) break;
            cells[i] = cells[parent];
            costs[i] = costs[parent];
            i = parent;
        }
        cells[i] = cell;
        costs[i] = cost;
    }

    /** Remove and answer the cell with the lowest cost */
    public pop(): number {
        const cells = this._cells;
        const costs = this._costs;
        const top = cells[0];
        const size = --this.size;
        if (!size) return top;
        const last_cell = cells[size];
        const last_cost = costs[size];
        let i = 0;
        while (true) {
            const left = i * 2 + 1;
            if (left >= size) break;
            const right = left + 1;
            const child =
                right < size && costs[right] < costs[left] ? right : left;
            if (costs[child] >= last_cost) break;
            cells[i] = cells[child];
            costs[i] = costs[child];
            i = child;
        }
        cells[i] = last_cell;
        costs[i] = last_cost;
        return top;
    }
}

/** Result of a search from one cell */
export interface GridSearch {
    /** Cost in metres to reach each cell. Infinity where not reached. */
    cost: Float64Array;
    /** Cell each cell was reached from, -1 for the start and cells not reached */
    from: Int32Array;
}

/**
 * Lowest cost walk over the grid from a start cell. Moves go to the 8
 * neighbours of a cell, but not across the corner of a blocked cell. Moving
 * close to walls costs more, so paths keep to the middle of corridors.
 *
 * With `goal`, runs A* and stops on reaching it. Without, runs Dijkstra and
 * stops once every cell in `targets` has its lowest cost, or every cell is reached.
 * With `by_distance`, the cost is the metres walked only.
 */
export function searchGrid(
    grid: NavGrid,
    start: number,
    options: {
        goal?: number;
        targets?: readonly number[];
        by_distance?: boolean;
    } = {},
): GridSearch {
    const { cols, rows, walkable, cell_w, cell_h } = grid;
    const size = grid.size;
    const cost = new Float64Array(size).fill(Infinity);
    const from = new Int32Array(size).fill(-1);
    const done = new Uint8Array(size);
    const walk_cost = options.by_distance ? null : grid.walkCost();
    const diagonal_m = Math.hypot(cell_w, cell_h);
    const { goal } = options;
    const targets = new Set(options.targets || []);
    let remaining = targets.size;
    const goal_col = goal !== undefined ? goal % cols : 0;
    const goal_row = goal !== undefined ? Math.floor(goal / cols) : 0;

    // Straight line metres to the goal. Hot, so it allocates nothing.
    const heuristic = (cell: number) => {
        if (goal === undefined) return 0;
        const col = cell % cols;
        const row = (cell - col) / cols;
        return Math.hypot((col - goal_col) * cell_w, (row - goal_row) * cell_h);
    };

    if (start < 0 || start >= size || !walkable[start]) return { cost, from };
    const heap = new CellHeap();
    cost[start] = 0;
    heap.push(start, heuristic(start));
    // Each cell is settled once and pushes at most 8 entries
    let budget = size * 8 + 1;
    while (heap.size && budget-- > 0) {
        const cell = heap.pop();
        if (done[cell]) continue;
        done[cell] = 1;
        if (cell === goal) break;
        if (remaining && targets.has(cell) && --remaining <= 0) break;
        const col = cell % cols;
        const row = (cell - col) / cols;
        for (let dy = -1; dy <= 1; dy++) {
            const r = row + dy;
            if (r < 0 || r >= rows) continue;
            for (let dx = -1; dx <= 1; dx++) {
                if (!dx && !dy) continue;
                const c = col + dx;
                if (c < 0 || c >= cols) continue;
                // `NavBuilding._search` in route.ts has a copy of this step
                const next = r * cols + c;
                if (!walkable[next] || done[next]) continue;
                if (dx && dy) {
                    // No cutting past the corner of a blocked cell
                    if (!walkable[row * cols + c] || !walkable[r * cols + col])
                        continue;
                }
                const step = dx && dy ? diagonal_m : dx ? cell_w : cell_h;
                const next_cost =
                    cost[cell] + step * (walk_cost ? walk_cost[next] : 1);
                if (next_cost < cost[next]) {
                    cost[next] = next_cost;
                    from[next] = cell;
                    heap.push(next, next_cost + heuristic(next));
                }
            }
        }
    }
    return { cost, from };
}

/** Cells from the start of a search to a cell, or `[]` when it was not reached */
export function cellsTo(search: GridSearch, cell: number): number[] {
    if (!Number.isFinite(search.cost[cell])) return [];
    const cells: number[] = [];
    // A path visits each cell at most once
    for (
        let current = cell;
        current >= 0 && cells.length <= search.from.length;
        current = search.from[current]
    ) {
        cells.push(current);
    }
    return cells.reverse();
}

/**
 * Whether a straight line between two positions crosses only walkable cells
 * with at least `min_clearance` (half cells) of room. Checks each cell that
 * the line crosses. A line through the exact corner of cells needs both
 * cells beside the corner.
 */
function lineOfSight(
    grid: NavGrid,
    a: NavPosition,
    b: NavPosition,
    min_clearance: number,
): boolean {
    const { cols, rows } = grid;
    const clearance = grid.clearance();
    const open = (col: number, row: number) =>
        col >= 0 &&
        col < cols &&
        row >= 0 &&
        row < rows &&
        clearance[row * cols + col] >= min_clearance;
    // In cells, from the start
    const x = a.x * cols;
    const y = a.y * rows;
    const dx = b.x * cols - x;
    const dy = b.y * rows - y;
    let col = Math.min(cols - 1, Math.floor(x));
    let row = Math.min(rows - 1, Math.floor(y));
    const end_col = Math.min(cols - 1, Math.floor(x + dx));
    const end_row = Math.min(rows - 1, Math.floor(y + dy));
    const step_col = Math.sign(dx);
    const step_row = Math.sign(dy);
    // Part of the line to cross one cell, and to reach the next cell edge
    const t_col = step_col ? 1 / Math.abs(dx) : Infinity;
    const t_row = step_row ? 1 / Math.abs(dy) : Infinity;
    let next_col = step_col
        ? (step_col > 0 ? col + 1 - x : x - col) * t_col
        : Infinity;
    let next_row = step_row
        ? (step_row > 0 ? row + 1 - y : y - row) * t_row
        : Infinity;
    if (!open(col, row)) return false;
    // Each move goes to the next column or row, so the moves are bounded
    let moves = Math.abs(end_col - col) + Math.abs(end_row - row);
    while (moves > 0) {
        if (Math.abs(next_col - next_row) < 1e-9 && moves > 1) {
            if (!open(col + step_col, row) || !open(col, row + step_row)) {
                return false;
            }
            col += step_col;
            row += step_row;
            next_col += t_col;
            next_row += t_row;
            moves -= 2;
        } else if (next_col < next_row) {
            col += step_col;
            next_col += t_col;
            moves--;
        } else {
            row += step_row;
            next_row += t_row;
            moves--;
        }
        if (!open(col, row)) return false;
    }
    return true;
}

/**
 * Straighten a path of cells into as few lines as it can. A line may not
 * pass closer to a wall than the path it replaces did, so paths through
 * doors stay in the door.
 */
export function smoothPath(
    grid: NavGrid,
    cells: readonly number[],
): NavPosition[] {
    if (!cells.length) return [];
    const clearance = grid.clearance();
    // Lines need no more room than `COMFORT_M`, in half cells
    const comfort = Math.ceil(
        (COMFORT_M / Math.min(grid.cell_w, grid.cell_h)) * 2,
    );
    const points = cells.map((cell) => grid.centre(cell));
    const out: NavPosition[] = [points[0]];
    let anchor = 0;
    while (anchor < points.length - 1) {
        let next = anchor + 1;
        let lowest = Math.min(clearance[cells[anchor]], clearance[cells[next]]);
        // Extend the line from the anchor while it stays clear, and stop at
        // the first point it cannot reach
        for (let j = anchor + 2; j < points.length; j++) {
            const room = Math.min(lowest, clearance[cells[j]]);
            if (
                !lineOfSight(
                    grid,
                    points[anchor],
                    points[j],
                    Math.min(comfort, room),
                )
            ) {
                break;
            }
            lowest = room;
            next = j;
        }
        out.push(points[next]);
        anchor = next;
    }
    return out;
}

/** Length in metres of a line through positions */
export function pathLength(
    grid: NavGrid,
    points: readonly NavPosition[],
): number {
    let total = 0;
    for (let i = 1; i < points.length; i++) {
        total += grid.metres(points[i - 1], points[i]);
    }
    return total;
}

/**
 * The walking path between two positions on one level, from the exact
 * start to the exact end. Positions off the walkable cells, such as a desk,
 * join the path at the nearest walkable cell. Answers `null` when there is
 * no way through. With `by_distance`, see `searchGrid`.
 */
export function findPath(
    grid: NavGrid,
    start: NavPosition,
    end: NavPosition,
    by_distance = false,
): NavPosition[] | null {
    const from = grid.nearestWalkable(start);
    const to = grid.nearestWalkable(end);
    if (from < 0 || to < 0) return null;
    const search = searchGrid(grid, from, { goal: to, by_distance });
    const cells = cellsTo(search, to);
    if (!cells.length) return null;
    const points = smoothPath(grid, cells);
    if (points.length === 1) points.push(points[0]);
    // Start and end exactly where asked. The centre of the end cell stays
    // when the position is off the walkable cells, or when the shorter line
    // from the position would cut a blocked corner.
    if (from === grid.cellAt(start) && lineOfSight(grid, start, points[1], 1)) {
        points[0] = start;
    } else {
        points.unshift(start);
    }
    const last = points.length - 1;
    if (
        to === grid.cellAt(end) &&
        lineOfSight(grid, points[last - 1], end, 1)
    ) {
        points[last] = end;
    } else {
        points.push(end);
    }
    return points;
}
