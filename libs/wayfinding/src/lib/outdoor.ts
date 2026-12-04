import { GeoPosition } from './geo';
import { CellHeap } from './path';

const EARTH_M = 6_371_008.8;
const RAD = Math.PI / 180;

/** Most points in a network, to bound its memory */
export const MAX_WALKWAY_NODES = 250_000;
/** Furthest an exit can be from a walkway to join it, in metres */
export const WALKWAY_SNAP_M = 75;
/** Cut ends of walkways closer than this join, in metres. Lines cut at tile edges meet within it. */
const JOIN_M = 2;
/**
 * A dead end this close to another line joins it, in metres. Tiles drop
 * some points of a line, such as where a path meets the side of a street.
 */
const T_JOIN_M = 1;
/**
 * A junction or dead end this close to the edge of an area people walk
 * across joins the edge, in metres
 */
const AREA_EDGE_M = 8;
/** Size of the cells that index the edges, in metres */
const GRID_M = 20;
/**
 * Most parts of the network an exit joins. Paths in a park can join the
 * streets only by a way the tiles do not have, so an exit joins the nearest
 * line of each of the nearest parts.
 */
const SNAP_PARTS = 3;

/** A line people can walk along outside, such as a footpath or a street */
export interface Walkway {
    points: GeoPosition[];
    /** Steps, which a step free route does not use */
    steps?: boolean;
    /** Whether the first point is where a tile edge cut the line */
    cut_start?: boolean;
    /** Whether the last point is where a tile edge cut the line */
    cut_end?: boolean;
    /**
     * The whole edge of an area people walk across, such as a square, that
     * this line is part of. A tile cuts the edge at its sides, so `points`
     * can be only part of it. Paths that end inside the area join its edge.
     */
    area?: GeoPosition[];
}

/** An exit at the end of a walk outside */
export interface OutdoorEnd {
    position: GeoPosition;
    /**
     * Metres walked before this exit, for a start, or still to walk after
     * it, for a goal. The walk with the lowest total wins.
     */
    cost: number;
}

/** A walk outside between a start and a goal */
export interface OutdoorWalk {
    /** Index of the start in the starts given */
    start: number;
    /** Index of the goal in the goals given */
    goal: number;
    /** Line to walk, from the start to the goal */
    path: GeoPosition[];
    /** Metres walked outside */
    distance_m: number;
}

interface Edge {
    to: number;
    m: number;
    steps: boolean;
}

/**
 * Walkways outside joined into a network, for routes between buildings.
 * Lines join where they share a point, as streets do at a crossing. A
 * bridge passes over a street without a shared point, so it does not join.
 * Positions are kept as metres east and north of the first point, which is
 * exact enough over a few kilometres.
 */
export class OutdoorNetwork {
    private readonly _x: number[] = [];
    private readonly _y: number[] = [];
    private readonly _edges: Edge[][] = [];
    /** Each edge once, as pairs of node indices, to find the nearest edge */
    private readonly _segments: number[] = [];
    private readonly _segment_steps: boolean[] = [];
    private _origin: GeoPosition = { lat: 0, lng: 0 };
    private _kx = 1;
    private readonly _ky = EARTH_M * RAD;

    /** Nodes, by their position rounded to a centimetre */
    private readonly _exact = new Map<string, number>();
    /** Nodes at cut ends, by the cell of `JOIN_M` they are in */
    private readonly _cuts = new Map<string, number[]>();
    /** Edges, as indices into `_segment_steps`, by the cells of `GRID_M` they pass */
    private readonly _grid = new Map<string, number[]>();
    /** Part of the network that each node is in. Nodes of a part are joined. */
    private _part = new Int32Array(0);
    /** Edges of areas people walk across, as metres, and a node on each edge */
    private readonly _areas: {
        ring: { x: number; y: number }[];
        node: number;
    }[] = [];

    public static fromWalkways(walkways: readonly Walkway[]): OutdoorNetwork {
        const network = new OutdoorNetwork();
        const first = walkways.find((item) => item.points.length)?.points[0];
        if (first) {
            network._origin = first;
            network._kx = network._ky * Math.cos(first.lat * RAD);
        }
        for (const walkway of walkways) {
            if (!network._add(walkway)) break;
        }
        network._joinDeadEnds();
        network._joinAreas();
        network._findParts();
        return network;
    }

    /** Number of points in the network */
    public get size(): number {
        return this._x.length;
    }

    /**
     * Shortest walk from one of the starts to one of the goals, counting
     * the cost of each. An exit joins the nearest line of each of the
     * `SNAP_PARTS` nearest parts of the network within `WALKWAY_SNAP_M`, by
     * a straight walk. Answers `null` when no goal can be reached.
     */
    public route(
        starts: readonly OutdoorEnd[],
        goals: readonly OutdoorEnd[],
        options: { avoid_steps?: boolean } = {},
    ): OutdoorWalk | null {
        if (!starts.length || !goals.length || !this.size) return null;
        const avoid = !!options.avoid_steps;
        // Nodes for the search: the network, then the exits and the points
        // where they join the network. Extra edges are kept apart, so the
        // network does not change.
        const xs = [...this._x];
        const ys = [...this._y];
        const extra = new Map<number, Edge[]>();
        const link = (a: number, b: number, steps = false) => {
            const m = Math.hypot(xs[a] - xs[b], ys[a] - ys[b]);
            for (const [from, to] of [
                [a, b],
                [b, a],
            ]) {
                const list = extra.get(from) || [];
                list.push({ to, m, steps });
                extra.set(from, list);
            }
        };
        const addNode = (x: number, y: number) => {
            xs.push(x);
            ys.push(y);
            return xs.length - 1;
        };
        /** Points where exits join each edge, by edge index */
        const snaps = new Map<
            number,
            { at: number; t: number; a: number; b: number; steps: boolean }[]
        >();
        const exitNode = (end: OutdoorEnd) => {
            const [x, y] = this._toLocal(end.position);
            const node = addNode(x, y);
            for (const snap of this._nearestParts(x, y, avoid)) {
                const at = addNode(snap.x, snap.y);
                link(node, at);
                const list = snaps.get(snap.index) || [];
                list.push({ ...snap, at });
                snaps.set(snap.index, list);
            }
            return node;
        };
        const start_nodes = starts.map(exitNode);
        const goal_nodes = goals.map(exitNode);
        // Join the points on each edge in order along it, so that exits on
        // one edge reach each other along it
        for (const list of snaps.values()) {
            list.sort((p, q) => p.t - q.t);
            const { a, b, steps } = list[0];
            const chain = [a, ...list.map((snap) => snap.at), b];
            for (let i = 1; i < chain.length; i++) {
                link(chain[i - 1], chain[i], steps);
            }
        }

        const total = xs.length;
        // One node past the others stands for "arrived", reached from each
        // goal at its cost
        const sink = total;
        const goal_of = new Map(goal_nodes.map((node, i) => [node, i]));
        const cost = new Float64Array(total + 1).fill(Infinity);
        const previous = new Int32Array(total + 1).fill(-1);
        const done = new Uint8Array(total + 1);
        const goal_xy = goal_nodes.map((node, i) => [
            xs[node],
            ys[node],
            goals[i].cost,
        ]);
        /** Lowest cost to arrive from a node, for A*: straight to a goal, and its cost */
        const estimate = (node: number) => {
            if (node === sink) return 0;
            let best = Infinity;
            for (const [gx, gy, gc] of goal_xy) {
                const d = Math.hypot(gx - xs[node], gy - ys[node]) + gc;
                if (d < best) best = d;
            }
            return best;
        };
        const heap = new CellHeap();
        start_nodes.forEach((node, i) => {
            if (starts[i].cost < cost[node]) {
                cost[node] = starts[i].cost;
                heap.push(node, cost[node] + estimate(node));
            }
        });
        // Each node is settled once, and each edge pushes at most once
        let budget = total * 2 + this._segments.length + extra.size * 4 + 8;
        while (heap.size && budget-- > 0) {
            const node = heap.pop();
            if (done[node]) continue;
            done[node] = 1;
            if (node === sink) break;
            const here = cost[node];
            const goal = goal_of.get(node);
            if (goal !== undefined) {
                const arrive = here + goals[goal].cost;
                if (arrive < cost[sink]) {
                    cost[sink] = arrive;
                    previous[sink] = node;
                    heap.push(sink, arrive);
                }
            }
            const relax = (edges: readonly Edge[]) => {
                for (const edge of edges) {
                    if (avoid && edge.steps) continue;
                    if (done[edge.to]) continue;
                    const next = here + edge.m;
                    if (next >= cost[edge.to]) continue;
                    cost[edge.to] = next;
                    previous[edge.to] = node;
                    heap.push(edge.to, next + estimate(edge.to));
                }
            };
            if (node < this._edges.length) relax(this._edges[node]);
            relax(extra.get(node) || []);
        }
        if (!done[sink]) return null;
        const chain: number[] = [];
        for (
            let node = previous[sink];
            node >= 0 && chain.length <= total;
            node = previous[node]
        ) {
            chain.push(node);
        }
        chain.reverse();
        const start = start_nodes.indexOf(chain[0]);
        const goal = goal_of.get(chain[chain.length - 1]) ?? -1;
        if (start < 0 || goal < 0) return null;
        // Joins can put two nodes at one place. Keep one point of each.
        const path = chain
            .filter(
                (node, i) =>
                    i === 0 ||
                    Math.hypot(
                        xs[node] - xs[chain[i - 1]],
                        ys[node] - ys[chain[i - 1]],
                    ) >= 0.01,
            )
            .map((node) => this._toGeo(xs[node], ys[node]));
        return {
            start,
            goal,
            path,
            distance_m: cost[sink] - starts[start].cost - goals[goal].cost,
        };
    }

    /** Add a walkway. Answers `false` when the network is full. */
    private _add(walkway: Walkway): boolean {
        const { points } = walkway;
        let last = -1;
        let first = -1;
        for (let i = 0; i < points.length; i++) {
            if (this._x.length >= MAX_WALKWAY_NODES) return false;
            const cut =
                (i === 0 && !!walkway.cut_start) ||
                (i === points.length - 1 && !!walkway.cut_end);
            const node = this._node(points[i], cut);
            if (last >= 0 && node !== last) {
                this._link(last, node, !!walkway.steps);
            }
            if (first < 0) first = node;
            last = node;
        }
        if (walkway.area && first >= 0) {
            this._areas.push({
                node: first,
                ring: walkway.area.map((point) => {
                    const [x, y] = this._toLocal(point);
                    return { x, y };
                }),
            });
        }
        return true;
    }

    /**
     * The node at a position. Points at the same place are one node. A cut
     * end also joins a cut end within `JOIN_M`, from the next tile.
     */
    private _node(position: GeoPosition, cut: boolean): number {
        const [x, y] = this._toLocal(position);
        const key = `${Math.round(x * 100)}:${Math.round(y * 100)}`;
        const known = this._exact.get(key);
        if (known !== undefined) return known;
        const cx = Math.floor(x / JOIN_M);
        const cy = Math.floor(y / JOIN_M);
        if (cut) {
            for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {
                    for (const node of this._cuts.get(
                        `${cx + dx}:${cy + dy}`,
                    ) || []) {
                        if (
                            Math.hypot(this._x[node] - x, this._y[node] - y) <=
                            JOIN_M
                        ) {
                            return node;
                        }
                    }
                }
            }
        }
        const node = this._x.length;
        this._x.push(x);
        this._y.push(y);
        this._edges.push([]);
        this._exact.set(key, node);
        if (cut) {
            const cell = `${cx}:${cy}`;
            this._cuts.set(cell, [...(this._cuts.get(cell) || []), node]);
        }
        return node;
    }

    private _link(a: number, b: number, steps: boolean) {
        const m = Math.hypot(this._x[a] - this._x[b], this._y[a] - this._y[b]);
        this._edges[a].push({ to: b, m, steps });
        this._edges[b].push({ to: a, m, steps });
        const index = this._segment_steps.length;
        this._segments.push(a, b);
        this._segment_steps.push(steps);
        const [c0, r0] = this._cell(
            Math.min(this._x[a], this._x[b]),
            Math.min(this._y[a], this._y[b]),
        );
        const [c1, r1] = this._cell(
            Math.max(this._x[a], this._x[b]),
            Math.max(this._y[a], this._y[b]),
        );
        for (let c = c0; c <= c1; c++) {
            for (let r = r0; r <= r1; r++) {
                const key = `${c}:${r}`;
                const list = this._grid.get(key);
                if (list) list.push(index);
                else this._grid.set(key, [index]);
            }
        }
    }

    /**
     * Join paths at an area people walk across, such as a square, to the
     * edge of the area by a straight walk, as the edge is open:
     * - each dead end inside it, as paths often end inside a square
     * - each junction or dead end within `AREA_EDGE_M` of its edge, as where
     *   a footpath runs beside the edge of a park
     * - the nearest point of each other part of the network inside it, as
     *   for the edge of a plaza inside a park
     */
    private _joinAreas() {
        if (!this._areas.length) return;
        this._findParts();
        const joins: { node: number; x: number; y: number }[] = [];
        for (const area of this._areas) {
            const { ring } = area;
            const ring_part = this._part[area.node];
            const xs = ring.map((p) => p.x);
            const ys = ring.map((p) => p.y);
            /** Nearest node inside of each other part, by part */
            const by_part = new Map<
                number,
                (typeof joins)[number] & { d: number }
            >();
            const seen = new Set<number>();
            this._eachSegmentIn(
                Math.min(...xs) - AREA_EDGE_M,
                Math.min(...ys) - AREA_EDGE_M,
                Math.max(...xs) + AREA_EDGE_M,
                Math.max(...ys) + AREA_EDGE_M,
                (index) => {
                    for (const node of [
                        this._segments[index * 2],
                        this._segments[index * 2 + 1],
                    ]) {
                        if (seen.has(node)) continue;
                        seen.add(node);
                        const x = this._x[node];
                        const y = this._y[node];
                        const near = nearestOnRing(ring, x, y);
                        // On the edge already
                        if (near.d < 0.01) continue;
                        const join = { node, x: near.x, y: near.y, d: near.d };
                        const degree = this._edges[node].length;
                        const inside = insideRing(ring, x, y);
                        if (
                            (degree !== 2 && near.d <= AREA_EDGE_M) ||
                            (degree === 1 && inside)
                        ) {
                            joins.push(join);
                            continue;
                        }
                        const part = this._part[node];
                        if (!inside || part === ring_part) continue;
                        const known = by_part.get(part);
                        if (!known || join.d < known.d) by_part.set(part, join);
                    }
                },
            );
            joins.push(...by_part.values());
        }
        for (const join of joins) {
            if (this._x.length >= MAX_WALKWAY_NODES) return;
            const near = this._nearestSegment(join.x, join.y, false, 0.01);
            if (!near || near.a === join.node || near.b === join.node) continue;
            this._link(join.node, this._split(near), false);
        }
    }

    /** Label the parts of the network, for `_nearestParts` */
    private _findParts() {
        const part = new Int32Array(this._x.length).fill(-1);
        let count = 0;
        for (let start = 0; start < part.length; start++) {
            if (part[start] >= 0) continue;
            part[start] = count;
            // Each node goes on the stack once, so this ends
            const stack = [start];
            while (stack.length) {
                const node = stack.pop() as number;
                for (const edge of this._edges[node]) {
                    if (part[edge.to] >= 0) continue;
                    part[edge.to] = count;
                    stack.push(edge.to);
                }
            }
            count++;
        }
        this._part = part;
    }

    /**
     * Nearest point on a line of each of the `SNAP_PARTS` nearest parts of
     * the network within `WALKWAY_SNAP_M`, nearest first
     */
    private _nearestParts(x: number, y: number, avoid_steps: boolean) {
        const by_part = new Map<
            number,
            NonNullable<ReturnType<OutdoorNetwork['_nearestSegment']>> & {
                d: number;
            }
        >();
        this._eachSegmentNear(x, y, WALKWAY_SNAP_M, (index) => {
            if (avoid_steps && this._segment_steps[index]) return;
            const near = this._project(index, x, y);
            if (near.d > WALKWAY_SNAP_M) return;
            const part = this._part[near.a] ?? -1;
            const known = by_part.get(part);
            if (!known || near.d < known.d) by_part.set(part, near);
        });
        return [...by_part.values()]
            .sort((a, b) => a.d - b.d)
            .slice(0, SNAP_PARTS);
    }

    /** Call `visit` once for each edge in the cells within `within` of a point */
    private _eachSegmentNear(
        x: number,
        y: number,
        within: number,
        visit: (index: number) => void,
    ) {
        this._eachSegmentIn(
            x - within,
            y - within,
            x + within,
            y + within,
            visit,
        );
    }

    /** Call `visit` once for each edge in the cells of a box */
    private _eachSegmentIn(
        x0: number,
        y0: number,
        x1: number,
        y1: number,
        visit: (index: number) => void,
    ) {
        const [c0, r0] = this._cell(x0, y0);
        const [c1, r1] = this._cell(x1, y1);
        const seen = new Set<number>();
        for (let c = c0; c <= c1; c++) {
            for (let r = r0; r <= r1; r++) {
                for (const index of this._grid.get(`${c}:${r}`) || []) {
                    if (seen.has(index)) continue;
                    seen.add(index);
                    visit(index);
                }
            }
        }
    }

    /** Nearest point to a point on an edge, and its distance */
    private _project(index: number, x: number, y: number) {
        const a = this._segments[index * 2];
        const b = this._segments[index * 2 + 1];
        const ax = this._x[a];
        const ay = this._y[a];
        const dx = this._x[b] - ax;
        const dy = this._y[b] - ay;
        const length = dx * dx + dy * dy;
        const t = length
            ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length))
            : 0;
        const px = ax + dx * t;
        const py = ay + dy * t;
        return {
            x: px,
            y: py,
            t,
            index,
            a,
            b,
            steps: this._segment_steps[index],
            d: Math.hypot(px - x, py - y),
        };
    }

    /**
     * Split an edge at a point on it, and answer the new node there. The
     * edge keeps its index for its first part, and its grid cells, which
     * hold the first part too.
     */
    private _split(near: ReturnType<OutdoorNetwork['_project']>): number {
        const { a, b, index, steps } = near;
        if (near.x === this._x[a] && near.y === this._y[a]) return a;
        if (near.x === this._x[b] && near.y === this._y[b]) return b;
        const at = this._x.length;
        this._x.push(near.x);
        this._y.push(near.y);
        this._edges.push([]);
        const m = Math.hypot(this._x[a] - near.x, this._y[a] - near.y);
        const forward = this._edges[a].find((edge) => edge.to === b);
        if (forward) {
            forward.to = at;
            forward.m = m;
        }
        const back = this._edges[b].findIndex((edge) => edge.to === a);
        if (back >= 0) this._edges[b].splice(back, 1);
        this._edges[at].push({ to: a, m, steps });
        this._segments[index * 2 + 1] = at;
        this._link(at, b, steps);
        return at;
    }

    private _cell(x: number, y: number): [number, number] {
        return [Math.floor(x / GRID_M), Math.floor(y / GRID_M)];
    }

    /**
     * Join each dead end to a line that passes within `T_JOIN_M`, at the
     * nearest point on it. Tiles leave out the shared point of some
     * junctions, which splits the network without this.
     */
    private _joinDeadEnds() {
        const ends: number[] = [];
        for (let node = 0; node < this._edges.length; node++) {
            if (this._edges[node].length === 1) ends.push(node);
        }
        for (const node of ends) {
            if (this._x.length >= MAX_WALKWAY_NODES) return;
            const near = this._nearestSegment(
                this._x[node],
                this._y[node],
                false,
                T_JOIN_M,
                node,
            );
            if (!near) continue;
            this._link(node, this._split(near), false);
        }
    }

    /**
     * Nearest point on an edge within a distance, and the ends of the edge
     * @param skip A node whose edges do not count
     */
    private _nearestSegment(
        x: number,
        y: number,
        avoid_steps: boolean,
        within: number,
        skip = -1,
    ) {
        let best: ReturnType<OutdoorNetwork['_project']> | null = null;
        this._eachSegmentNear(x, y, within, (index) => {
            if (avoid_steps && this._segment_steps[index]) return;
            const near = this._project(index, x, y);
            if (near.a === skip || near.b === skip || near.d > within) return;
            if (!best || near.d < best.d) best = near;
        });
        return best as ReturnType<OutdoorNetwork['_project']> | null;
    }

    private _toLocal(position: GeoPosition): [number, number] {
        return [
            (position.lng - this._origin.lng) * this._kx,
            (position.lat - this._origin.lat) * this._ky,
        ];
    }

    private _toGeo(x: number, y: number): GeoPosition {
        return {
            lat: this._origin.lat + y / this._ky,
            lng: this._origin.lng + x / this._kx,
        };
    }
}

/** Whether a point is inside a closed ring (even-odd rule) */
function insideRing(
    ring: readonly { x: number; y: number }[],
    x: number,
    y: number,
): boolean {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const a = ring[i];
        const b = ring[j];
        if (
            a.y > y !== b.y > y &&
            x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x
        ) {
            inside = !inside;
        }
    }
    return inside;
}

/** Nearest point to a point on the edge of a ring, and its distance */
function nearestOnRing(
    ring: readonly { x: number; y: number }[],
    x: number,
    y: number,
): { x: number; y: number; d: number } {
    let best = { x: ring[0].x, y: ring[0].y, d: Infinity };
    for (let i = 1; i < ring.length; i++) {
        const near = nearestOnSegment(ring[i - 1], ring[i], x, y);
        if (near.d < best.d) best = near;
    }
    return best;
}

/** Nearest point to a point on a segment, and its distance */
function nearestOnSegment(
    a: { x: number; y: number },
    b: { x: number; y: number },
    x: number,
    y: number,
): { x: number; y: number; d: number } {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = dx * dx + dy * dy;
    const t = length
        ? Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / length))
        : 0;
    const px = a.x + dx * t;
    const py = a.y + dy * t;
    return { x: px, y: py, d: Math.hypot(px - x, py - y) };
}
