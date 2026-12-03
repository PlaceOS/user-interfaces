import { GeoPosition } from './geo';
import { NavGrid } from './grid';
import { CellHeap, findPath, pathLength } from './path';
import {
    CONNECTOR_KINDS,
    LevelNavData,
    MAX_GRID_SIDE,
    NavPoint,
    NavPosition,
    SNAP_M,
} from './types';

/** Walking metres that taking stairs one floor counts as */
const STAIRS_FLOOR_COST = 10;
/** Walking metres that waiting for a lift counts as */
const LIFT_WAIT_COST = 25;
/** Walking metres that a lift moving one floor counts as */
const LIFT_FLOOR_COST = 2;
/** Cell indices of each level in a search start at a multiple of this */
const LEVEL_STRIDE = MAX_GRID_SIDE * MAX_GRID_SIDE;
/** Most levels a search can hold, so cell indices fit in 31 bits */
const MAX_LEVELS = Math.floor(2 ** 31 / LEVEL_STRIDE) - 1;

/** A level with wayfinding data */
export interface NavLevel {
    id: string;
    data: LevelNavData;
    /** The decoded grid, when the caller has it. Saves decoding `data.cells`. */
    grid?: NavGrid;
}

/** A position on a level of the building */
export interface RouteEnd {
    level_id: string;
    position: NavPosition;
}

export interface RouteOptions {
    /** Never use stairs, for step free routes */
    avoid_stairs?: boolean;
    /** Never use lifts, as in an evacuation */
    avoid_lifts?: boolean;
    /**
     * Rank walks by metres only, without the cost of walking near walls, as
     * in an evacuation, where the nearest exit is best.
     */
    by_distance?: boolean;
}

/** Walk on one level */
export interface RouteLeg {
    level_id: string;
    /** Line to walk, from start to end */
    points: NavPosition[];
    distance_m: number;
}

/** Move between levels of a building at the end of a leg */
export interface LevelTransfer {
    kind: 'lift' | 'stairs';
    name: string;
    from_level_id: string;
    to_level_id: string;
    /** Floors moved. Positive is up. */
    floors: number;
}

/** Walk outside from an exit of one building to an exit of another */
export interface OutdoorTransfer {
    kind: 'outdoor';
    /** Name of the exit to leave by */
    name: string;
    /** Name of the exit to go in by */
    to_name: string;
    from_level_id: string;
    to_level_id: string;
    /** Line to walk outside, from the exit to the other exit */
    path: GeoPosition[];
    distance_m: number;
    /** A straight line, as no walkways join the exits. Its distance is approximate. */
    straight?: boolean;
}

export type RouteTransfer = LevelTransfer | OutdoorTransfer;

export interface Route {
    legs: RouteLeg[];
    /** Transfers between the legs. One fewer than the legs. */
    transfers: RouteTransfer[];
    /** Walking distance in metres, with walks outside, without lifts and stairs */
    distance_m: number;
    /** Point the route ends at, when it was found by kind such as a fire exit */
    end_point: NavPoint | null;
}

interface Node {
    level_id: string;
    cell: number;
    position: NavPosition;
    point: NavPoint | null;
    goal: boolean;
}

/** The cells of one level in a search, made when the search gets to the level */
interface SearchLevel {
    index: number;
    grid: NavGrid;
    walk_cost: Float32Array | null;
    /** Cost to reach each cell. Float32 halves the memory of a large building. */
    cost: Float32Array;
    /** Node that the walk to each cell started from: the start, or a lift or stairs ridden to this level */
    origin: Int32Array;
    done: Uint8Array;
    /** Nodes at each cell */
    nodes: Map<number, number[]>;
    /** Positions in metres of the goals on this level, as x, y pairs */
    goal_xy: Float64Array;
    /** Positions in metres of the lifts and stairs on this level, as x, y pairs */
    exit_xy: Float64Array;
    /** Least cost from a lift or stairs on this level to a goal on another level */
    away: number;
}

/** Position in metres of the centre of a cell */
function cellMetres(grid: NavGrid, cell: number): [number, number] {
    const col = cell % grid.cols;
    const row = (cell - col) / grid.cols;
    return [(col + 0.5) * grid.cell_w, (row + 0.5) * grid.cell_h];
}

/**
 * Lower bound of the cost of the walk from a cell to a goal, for A*: the
 * straight line to a goal on the level, or the straight line to a lift or
 * stairs plus `away`. It never grows faster than a step or ride costs, so
 * the search still settles each cell at its lowest cost.
 */
function estimate(level: SearchLevel, cell: number): number {
    // As `cellMetres`, without the array, as this runs for each cell reached
    const { cols, cell_w, cell_h } = level.grid;
    const col = cell % cols;
    const x = (col + 0.5) * cell_w;
    const y = ((cell - col) / cols + 0.5) * cell_h;
    let best = Infinity;
    const goals = level.goal_xy;
    for (let i = 0; i < goals.length; i += 2) {
        const d = Math.sqrt((goals[i] - x) ** 2 + (goals[i + 1] - y) ** 2);
        if (d < best) best = d;
    }
    const exits = level.exit_xy;
    for (let i = 0; i < exits.length; i += 2) {
        const d =
            Math.sqrt((exits[i] - x) ** 2 + (exits[i + 1] - y) ** 2) +
            level.away;
        if (d < best) best = d;
    }
    return best;
}

/**
 * Wayfinding data of the levels of one building, with grids decoded on first use.
 * Routes join levels where a lift or stairs has the same name on both.
 */
export class NavBuilding {
    private _levels = new Map<string, NavLevel>();
    private _grids = new Map<string, NavGrid | null>();

    constructor(levels: readonly NavLevel[]) {
        for (const level of levels) this._levels.set(level.id, level);
    }

    public level(id: string): NavLevel | undefined {
        return this._levels.get(id);
    }

    public get levels(): NavLevel[] {
        return [...this._levels.values()];
    }

    public grid(level_id: string): NavGrid | null {
        if (!this._grids.has(level_id)) {
            const level = this._levels.get(level_id);
            this._grids.set(
                level_id,
                level ? level.grid || NavGrid.fromData(level.data) : null,
            );
        }
        return this._grids.get(level_id) || null;
    }

    /**
     * Route between two positions, on one level or across levels. The route
     * has the lowest cost: the metres walked, plus a cost for each lift or
     * stairs trip, plus a small cost for walking within `COMFORT_M` of a
     * wall. Thus a slightly longer route along the middle of a corridor can
     * win.
     * Answers `null` when there is no way, or a level has no data.
     */
    public route(from: RouteEnd, to: RouteEnd, options: RouteOptions = {}) {
        const grid = this.grid(to.level_id);
        if (!grid) return null;
        const cell = grid.nearestWalkable(to.position, SNAP_M);
        if (cell < 0) return null;
        const goal: Node = {
            level_id: to.level_id,
            cell,
            position: to.position,
            point: null,
            goal: true,
        };
        return this._search(from, [goal], options, 1)[0] ?? null;
    }

    /**
     * Routes from a position to the nearest fire exits, by stairs, never by
     * lift, nearest first. Nearest is by the metres walked, plus the cost of
     * the stairs. Answers no routes when no fire exit can be reached.
     * @param limit Most routes to give, one for each fire exit
     */
    public evacuationRoutes(from: RouteEnd, limit = 1): Route[] {
        return this._toMatches(
            from,
            (point) => point.kind === 'fire-exit',
            { avoid_lifts: true, by_distance: true },
            limit,
        );
    }

    /** Route from a position to the point that matches with the lowest cost, see `route` */
    public routeToNearest(
        from: RouteEnd,
        match: (point: NavPoint, level: NavLevel) => boolean,
        options: RouteOptions = {},
    ): Route | null {
        return this._toMatches(from, match, options, 1)[0] ?? null;
    }

    /**
     * Routes from a position to the `limit` points that match with the lowest
     * cost, lowest first, in one search. See `route`.
     */
    public routesToNearest(
        from: RouteEnd,
        match: (point: NavPoint, level: NavLevel) => boolean,
        options: RouteOptions,
        limit: number,
    ): Route[] {
        return this._toMatches(from, match, options, limit);
    }

    /** Routes to the `limit` points that match with the lowest cost, lowest first */
    private _toMatches(
        from: RouteEnd,
        match: (point: NavPoint, level: NavLevel) => boolean,
        options: RouteOptions,
        limit: number,
    ): Route[] {
        const goals: Node[] = [];
        for (const level of this._levels.values()) {
            for (const point of level.data.points) {
                if (!match(point, level)) continue;
                const node = this._pointNode(level, point);
                if (node) goals.push({ ...node, goal: true });
            }
        }
        return goals.length ? this._search(from, goals, options, limit) : [];
    }

    private _pointNode(level: NavLevel, point: NavPoint): Node | null {
        const grid = this.grid(level.id);
        const cell = grid ? grid.nearestWalkable(point, SNAP_M) : -1;
        if (cell < 0) return null;
        return {
            level_id: level.id,
            cell,
            position: point,
            point,
            goal: false,
        };
    }

    /** Cost of a ride over a number of floors, `Infinity` when not usable */
    private _ride(
        kind: 'lift' | 'stairs',
        floors: number,
        options: RouteOptions,
    ): number {
        if (kind === 'lift') {
            return options.avoid_lifts
                ? Infinity
                : LIFT_WAIT_COST + LIFT_FLOOR_COST * floors;
        }
        return options.avoid_stairs
            ? Infinity
            : STAIRS_FLOOR_COST * Math.max(1, floors);
    }

    private _usable(point: NavPoint, options: RouteOptions): boolean {
        if (!CONNECTOR_KINDS.has(point.kind) || !point.name) return false;
        if (point.kind === 'stairs' && options.avoid_stairs) return false;
        if (point.kind === 'lift' && options.avoid_lifts) return false;
        return true;
    }

    /**
     * A* over the cells of all levels at once. A lift or stairs joins its
     * cell to the same lift or stairs on the other levels. The search stops
     * at the `limit`th goal, and `estimate` keeps it to cells that can be on
     * a route that costs less. Levels get their cells when the search first
     * gets to them, at 9 bytes for each cell.
     * Answers routes to the first `limit` goals it reaches, lowest cost first.
     */
    private _search(
        from: RouteEnd,
        goals: Node[],
        options: RouteOptions,
        limit: number,
    ): Route[] {
        const start_grid = this.grid(from.level_id);
        const start_cell =
            start_grid?.nearestWalkable(from.position, SNAP_M) ?? -1;
        if (start_cell < 0 || this._levels.size > MAX_LEVELS) return [];
        const nodes: Node[] = [
            {
                level_id: from.level_id,
                cell: start_cell,
                position: from.position,
                point: null,
                goal: false,
            },
            ...goals,
        ];
        /** Connectors by kind and name, to find where each one leads */
        const connectors = new Map<string, number[]>();
        for (const level of this._levels.values()) {
            for (const point of level.data.points) {
                if (!this._usable(point, options)) continue;
                const node = this._pointNode(level, point);
                if (!node) continue;
                const key = `${point.kind}:${point.name.toLowerCase()}`;
                const list = connectors.get(key) || [];
                list.push(nodes.length);
                connectors.set(key, list);
                nodes.push(node);
            }
        }

        // For the A* estimate: the least walk to a goal on each level that has
        // goals, from a lift or stairs there
        const floorOf = (level_id: string) =>
            this._levels.get(level_id)?.data.floor ?? 0;
        const arrive = new Map<string, number>();
        for (const goal of goals) {
            for (const node of nodes) {
                if (node.goal || !node.point) continue;
                if (node.level_id !== goal.level_id) continue;
                const grid = this.grid(goal.level_id) as NavGrid;
                const [gx, gy] = cellMetres(grid, goal.cell);
                const [nx, ny] = cellMetres(grid, node.cell);
                const walk = Math.hypot(gx - nx, gy - ny);
                if (walk < (arrive.get(goal.level_id) ?? Infinity)) {
                    arrive.set(goal.level_id, walk);
                }
            }
        }
        const metresOf = (grid: NavGrid, list: Node[]) =>
            Float64Array.from(
                list.flatMap((node) => cellMetres(grid, node.cell)),
            );

        const levels = new Map<string, SearchLevel>();
        const by_index: SearchLevel[] = [];
        const searchLevel = (level_id: string): SearchLevel | null => {
            const known = levels.get(level_id);
            if (known) return known;
            const grid = this.grid(level_id);
            if (!grid) return null;
            const at = new Map<number, number[]>();
            nodes.forEach((node, i) => {
                if (node.level_id !== level_id) return;
                at.set(node.cell, [...(at.get(node.cell) || []), i]);
            });
            const here = nodes.filter((node) => node.level_id === level_id);
            let away = Infinity;
            for (const [goal_level, walk] of arrive) {
                if (goal_level === level_id) continue;
                const floors = Math.abs(
                    floorOf(goal_level) - floorOf(level_id),
                );
                const ride = Math.min(
                    this._ride('lift', floors, options),
                    this._ride('stairs', floors, options),
                );
                away = Math.min(away, ride + walk);
            }
            const level: SearchLevel = {
                index: by_index.length,
                grid,
                walk_cost: options.by_distance ? null : grid.walkCost(),
                cost: new Float32Array(grid.size).fill(Infinity),
                origin: new Int32Array(grid.size).fill(-1),
                done: new Uint8Array(grid.size),
                nodes: at,
                goal_xy: metresOf(
                    grid,
                    here.filter((node) => node.goal),
                ),
                exit_xy: Number.isFinite(away)
                    ? metresOf(
                          grid,
                          here.filter((node) => !node.goal && node.point),
                      )
                    : new Float64Array(0),
                away,
            };
            levels.set(level_id, level);
            by_index.push(level);
            return level;
        };
        const heap = new CellHeap();
        const reach = (
            level: SearchLevel,
            cell: number,
            cost: number,
            origin: number,
        ): boolean => {
            const rounded = Math.fround(cost);
            if (level.done[cell] || rounded >= level.cost[cell]) return false;
            const left = estimate(level, cell);
            // No goal can be reached from here
            if (left === Infinity) return false;
            level.cost[cell] = rounded;
            level.origin[cell] = origin;
            heap.push(level.index * LEVEL_STRIDE + cell, rounded + left);
            return true;
        };
        /** Node before each node on its route */
        const previous = new Int32Array(nodes.length).fill(-1);
        /** For a node reached by a lift or stairs, the node it was ridden from */
        const ridden_from = new Int32Array(nodes.length).fill(-1);
        reach(searchLevel(from.level_id) as SearchLevel, start_cell, 0, 0);

        const found: number[] = [];
        // Each cell is settled once and pushes at most 8 steps and one ride
        // for each lift and stairs
        let budget = nodes.length * nodes.length + 1;
        for (const level of this._levels.values()) {
            budget += (this.grid(level.id)?.size ?? 0) * 8;
        }
        while (heap.size && found.length < limit && budget-- > 0) {
            const index = heap.pop();
            const level = by_index[Math.floor(index / LEVEL_STRIDE)];
            const cell = index % LEVEL_STRIDE;
            if (level.done[cell]) continue;
            level.done[cell] = 1;
            const here = level.cost[cell];
            const origin = level.origin[cell];
            for (const i of level.nodes.get(cell) || []) {
                previous[i] = i === origin ? ridden_from[i] : origin;
                const node = nodes[i];
                if (node.goal) {
                    found.push(i);
                    continue;
                }
                // Ride to the same lift or stairs on other levels. A node
                // that was ridden to does not ride on, as that never costs less.
                const point = node.point;
                if (i === origin || !point || !this._usable(point, options)) {
                    continue;
                }
                const key = `${point.kind}:${point.name.toLowerCase()}`;
                const floor = this._levels.get(node.level_id)?.data.floor ?? 0;
                for (const j of connectors.get(key) || []) {
                    const other = nodes[j];
                    if (other.level_id === node.level_id) continue;
                    const target = searchLevel(other.level_id);
                    if (!target) continue;
                    const floors = Math.abs(
                        (this._levels.get(other.level_id)?.data.floor ?? 0) -
                            floor,
                    );
                    const ride = this._ride(
                        point.kind as LevelTransfer['kind'],
                        floors,
                        options,
                    );
                    if (reach(target, other.cell, here + ride, j)) {
                        ridden_from[j] = i;
                    }
                }
            }
            // Walk to the 8 neighbours, as `searchGrid` does. Inline, as a
            // helper function made the search twice as slow.
            const { cols, rows, walkable, cell_w, cell_h } = level.grid;
            const { walk_cost, cost, done } = level;
            const base = level.index * LEVEL_STRIDE;
            const diagonal_m = Math.hypot(cell_w, cell_h);
            const col = cell % cols;
            const row = (cell - col) / cols;
            for (let dy = -1; dy <= 1; dy++) {
                const r = row + dy;
                if (r < 0 || r >= rows) continue;
                for (let dx = -1; dx <= 1; dx++) {
                    if (!dx && !dy) continue;
                    const c = col + dx;
                    if (c < 0 || c >= cols) continue;
                    const next = r * cols + c;
                    if (!walkable[next]) continue;
                    // No cutting past the corner of a blocked cell
                    if (
                        dx &&
                        dy &&
                        (!walkable[row * cols + c] || !walkable[r * cols + col])
                    ) {
                        continue;
                    }
                    if (done[next]) continue;
                    const step = dx && dy ? diagonal_m : dx ? cell_w : cell_h;
                    const next_cost = Math.fround(
                        here + step * (walk_cost ? walk_cost[next] : 1),
                    );
                    if (next_cost >= cost[next]) continue;
                    const left = estimate(level, next);
                    if (left === Infinity) continue;
                    cost[next] = next_cost;
                    level.origin[next] = origin;
                    heap.push(base + next, next_cost + left);
                }
            }
        }
        return found.flatMap((goal) => {
            const chain: number[] = [];
            for (
                let i = goal;
                i >= 0 && chain.length <= nodes.length;
                i = previous[i]
            ) {
                chain.push(i);
            }
            chain.reverse();
            const route = this._build(
                chain.map((i) => nodes[i]),
                !!options.by_distance,
            );
            return route ? [route] : [];
        });
    }

    /** Turn the nodes a search passed into legs and transfers, by the same cost */
    private _build(chain: Node[], by_distance: boolean): Route | null {
        const legs: RouteLeg[] = [];
        const transfers: LevelTransfer[] = [];
        let leg: RouteLeg | null = null;
        for (let i = 0; i < chain.length; i++) {
            const node = chain[i];
            const before = chain[i - 1];
            if (!leg || !before) {
                leg = {
                    level_id: node.level_id,
                    points: [node.position],
                    distance_m: 0,
                };
                legs.push(leg);
                continue;
            }
            if (before.level_id !== node.level_id) {
                const point = before.point as NavPoint;
                transfers.push({
                    kind: point.kind as LevelTransfer['kind'],
                    name: point.name,
                    from_level_id: before.level_id,
                    to_level_id: node.level_id,
                    floors:
                        (this._levels.get(node.level_id)?.data.floor ?? 0) -
                        (this._levels.get(before.level_id)?.data.floor ?? 0),
                });
                leg = {
                    level_id: node.level_id,
                    points: [node.position],
                    distance_m: 0,
                };
                legs.push(leg);
                continue;
            }
            const grid = this.grid(node.level_id);
            const path = grid
                ? findPath(grid, before.position, node.position, by_distance)
                : null;
            if (!grid || !path) return null;
            leg.points.push(...path.slice(1));
            leg.distance_m = pathLength(grid, leg.points);
        }
        const last = chain[chain.length - 1];
        return {
            legs,
            transfers,
            distance_m: legs.reduce((sum, item) => sum + item.distance_m, 0),
            end_point: last?.point || null,
        };
    }
}

/**
 * The same route walked the other way. Lifts and stairs cost the same both
 * ways, so a route from a place to an exit gives the route in by that exit.
 * The reversed route has no end point.
 */
export function reverseRoute(route: Route): Route {
    return {
        legs: [...route.legs].reverse().map((leg) => ({
            ...leg,
            points: [...leg.points].reverse(),
        })),
        transfers: [...route.transfers].reverse().map((transfer) =>
            transfer.kind === 'outdoor'
                ? {
                      ...transfer,
                      name: transfer.to_name,
                      to_name: transfer.name,
                      from_level_id: transfer.to_level_id,
                      to_level_id: transfer.from_level_id,
                      path: [...transfer.path].reverse(),
                  }
                : {
                      ...transfer,
                      from_level_id: transfer.to_level_id,
                      to_level_id: transfer.from_level_id,
                      floors: -transfer.floors,
                  },
        ),
        distance_m: route.distance_m,
        end_point: null,
    };
}
