import { NavGrid } from './grid';
import { findPath, pathLength, searchGrid } from './path';
import {
    CONNECTOR_KINDS,
    LevelNavData,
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
/** Most levels a search expands, to bound the work on large buildings */
const MAX_EXPANSIONS = 2048;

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

/** Move between levels at the end of a leg */
export interface RouteTransfer {
    kind: 'lift' | 'stairs';
    name: string;
    from_level_id: string;
    to_level_id: string;
    /** Floors moved. Positive is up. */
    floors: number;
}

export interface Route {
    legs: RouteLeg[];
    /** Transfers between the legs. One fewer than the legs. */
    transfers: RouteTransfer[];
    /** Walking distance in metres, without the transfers */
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

    private _usable(point: NavPoint, options: RouteOptions): boolean {
        if (!CONNECTOR_KINDS.has(point.kind) || !point.name) return false;
        if (point.kind === 'stairs' && options.avoid_stairs) return false;
        if (point.kind === 'lift' && options.avoid_lifts) return false;
        return true;
    }

    /**
     * Dijkstra over the start, goals, and lifts and stairs of every level.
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
        if (start_cell < 0) return [];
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
        const by_level = new Map<string, number[]>();
        nodes.forEach((node, i) => {
            const list = by_level.get(node.level_id) || [];
            list.push(i);
            by_level.set(node.level_id, list);
        });

        const cost = new Array<number>(nodes.length).fill(Infinity);
        const previous = new Array<number>(nodes.length).fill(-1);
        const done = new Array<boolean>(nodes.length).fill(false);
        cost[0] = 0;
        const found: number[] = [];
        for (
            let step = 0;
            step < Math.min(nodes.length, MAX_EXPANSIONS);
            step++
        ) {
            let current = -1;
            for (let i = 0; i < nodes.length; i++) {
                if (
                    !done[i] &&
                    cost[i] < Infinity &&
                    (current < 0 || cost[i] < cost[current])
                ) {
                    current = i;
                }
            }
            if (current < 0) break;
            done[current] = true;
            const node = nodes[current];
            // A route ends at a goal, so the search does not go on from it
            if (node.goal) {
                found.push(current);
                if (found.length >= limit) break;
                continue;
            }
            const relax = (next: number, extra: number) => {
                if (cost[current] + extra < cost[next]) {
                    cost[next] = cost[current] + extra;
                    previous[next] = current;
                }
            };
            // Walk to the other nodes on this level
            const grid = this.grid(node.level_id);
            const others = (by_level.get(node.level_id) || []).filter(
                (i) => i !== current && !done[i],
            );
            if (grid && others.length) {
                const search = searchGrid(grid, node.cell, {
                    targets: others.map((i) => nodes[i].cell),
                    by_distance: options.by_distance,
                });
                for (const i of others) {
                    const walk = search.cost[nodes[i].cell];
                    if (Number.isFinite(walk)) relax(i, walk);
                }
            }
            // Ride to the same lift or stairs on other levels
            const point = node.point;
            if (point && this._usable(point, options)) {
                const key = `${point.kind}:${point.name.toLowerCase()}`;
                const floor = this._levels.get(node.level_id)?.data.floor ?? 0;
                for (const i of connectors.get(key) || []) {
                    const other = nodes[i];
                    if (done[i] || other.level_id === node.level_id) continue;
                    const floors = Math.abs(
                        (this._levels.get(other.level_id)?.data.floor ?? 0) -
                            floor,
                    );
                    relax(
                        i,
                        point.kind === 'lift'
                            ? LIFT_WAIT_COST + LIFT_FLOOR_COST * floors
                            : STAIRS_FLOOR_COST * Math.max(1, floors),
                    );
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
        const transfers: RouteTransfer[] = [];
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
                    kind: point.kind as RouteTransfer['kind'],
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
