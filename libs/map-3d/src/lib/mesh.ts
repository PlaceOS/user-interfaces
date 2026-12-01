import { Box3, Ray, ShapeUtils, Vector2, Vector3 } from 'three';

import {
    effectiveAnnotation,
    isHidden,
    LINEAR_KINDS,
    Map3DKind,
} from './annotations';
import { MapShape, ParsedMap, Point2, ringArea } from './shapes';

/** A raised element: its outline in metres from the map's top left corner */
export interface Footprint {
    element: Element;
    /** Index of the shape in the parsed map */
    shape: number;
    kind: Map3DKind;
    /** Metres from the floor to the bottom */
    base: number;
    /** Metres from the floor to the top */
    top: number;
    polygons: { outer: Point2[]; holes: Point2[][] }[];
    lines: { points: Point2[]; closed: boolean; width: number }[];
}

export interface MeshRange {
    /** Index into the footprint list */
    footprint: number;
    vertex_start: number;
    vertex_count: number;
    index_start: number;
    index_count: number;
}

export interface MeshData {
    positions: Float32Array;
    uvs: Float32Array;
    colors: Float32Array;
    indices: Uint32Array;
    ranges: MeshRange[];
}

/** Where a ray meets a mesh */
export interface MeshHit {
    /** Index into the footprint list */
    footprint: number;
    distance: number;
    point: Vector3;
}

export interface MeshOptions {
    /** Map size in metres */
    width: number;
    depth: number;
    /** Metres covered by one pixel of the map texture */
    texel: number;
}

/**
 * How far each kind is lightened from the colour it is drawn in, 0 to 1.
 * Kinds left out keep their colour, as a desk does for its booking status.
 */
export const KIND_TONE: Readonly<Partial<Record<Map3DKind, number>>> = {
    wall: 0.55,
    partition: 0.55,
    seat: 0.5,
    furniture: 0.2,
};

/** Narrowest a line drawn wall is made, in metres */
const MIN_LINE_WIDTH = 0.06;
/** Shade of a top face, and of a side before the direction it faces is added */
const TOP_SHADE = 1;
const SIDE_SHADE = 0.74;
const SIDE_SHADE_RANGE = 0.14;
/** Shade multiplier where a side meets the floor */
const FLOOR_SHADE = 0.84;
/** Direction the light travels across the map (towards bottom right) */
const LIGHT: Point2 = [0.53, 0.85];

/**
 * Footprints of the elements a map raises above the floor.
 * @param unit SVG user units per metre
 */
export function footprintsOf(map: ParsedMap, unit: number): Footprint[] {
    const footprints: Footprint[] = [];
    if (!(unit > 0)) return footprints;
    const { x, y } = map.view_box;
    const scale = (point: Point2): Point2 => [
        (point[0] - x) / unit,
        (point[1] - y) / unit,
    ];
    for (const shape of map.shapes) {
        const annotation = effectiveAnnotation(shape.element);
        if (!annotation || !(annotation.height > 0)) continue;
        if (isHidden(shape.element)) continue;
        const footprint: Footprint = {
            element: shape.element,
            shape: shape.index,
            kind: annotation.kind,
            base: annotation.base,
            top: annotation.base + annotation.height,
            polygons: [],
            lines: [],
        };
        if (isSolid(shape, annotation.kind)) {
            footprint.polygons = shape.polygons.map((polygon) => ({
                outer: polygon.outer.map(scale),
                holes: polygon.holes.map((hole) => hole.map(scale)),
            }));
        } else if (shape.has_stroke && LINEAR_KINDS.has(annotation.kind)) {
            footprint.lines = shape.subpaths.map((sub) => ({
                points: sub.points.map(scale),
                closed: sub.closed,
                width: Math.max(MIN_LINE_WIDTH, shape.stroke_width / unit),
            }));
        }
        if (footprint.polygons.length || footprint.lines.length) {
            footprints.push(footprint);
        }
    }
    return footprints;
}

/**
 * Whether a shape is raised as a solid block. Outlines with no fill are
 * raised along their line when they are walls and filled in otherwise.
 */
export function isSolid(shape: MapShape, kind: Map3DKind): boolean {
    if (!shape.polygons.length) return false;
    if (shape.has_fill) return true;
    return !LINEAR_KINDS.has(kind) && shape.subpaths.every((_) => _.closed);
}

/** Vertices and indices written straight into typed arrays that grow as needed */
class MeshBuilder {
    public ranges: MeshRange[] = [];
    public vertex_count = 0;
    public index_count = 0;
    private _positions = new Float32Array(3 * 1024);
    private _uvs = new Float32Array(2 * 1024);
    private _colors = new Float32Array(3 * 1024);
    private _indices = new Uint32Array(3 * 1024);
    /**
     * Tone of the vertices added next, kept in the green channel of their
     * colour. `null` writes the shade there, for a material that multiplies
     * by the whole colour.
     */
    public tone: number | null = null;

    constructor(private _options: MeshOptions) {}

    /** Add a vertex. `x` and `z` are metres on the map, `u` and `v` where its colour is read. */
    public vertex(
        x: number,
        y: number,
        z: number,
        shade: number,
        u = x,
        v = z,
    ): number {
        const index = this.vertex_count;
        if (index * 3 + 3 > this._positions.length) {
            this._positions = grown(this._positions);
            this._uvs = grown(this._uvs);
            this._colors = grown(this._colors);
        }
        this._positions[index * 3] = x;
        this._positions[index * 3 + 1] = y;
        this._positions[index * 3 + 2] = z;
        this._uvs[index * 2] = u / this._options.width;
        this._uvs[index * 2 + 1] = 1 - v / this._options.depth;
        this._colors[index * 3] = shade;
        this._colors[index * 3 + 1] = this.tone ?? shade;
        this._colors[index * 3 + 2] = shade;
        this.vertex_count++;
        return index;
    }

    /** Add a triangle of the vertices at three indices */
    public triangle(a: number, b: number, c: number) {
        if (this.index_count + 3 > this._indices.length) {
            this._indices = grown(this._indices);
        }
        this._indices[this.index_count++] = a;
        this._indices[this.index_count++] = b;
        this._indices[this.index_count++] = c;
    }

    /**
     * Add a flat triangle wound to face up, as only the side of a face
     * towards the camera is drawn and a top is seen from above.
     */
    public topTriangle(a: number, b: number, c: number) {
        const p = this._positions;
        const [ax, az] = [p[a * 3], p[a * 3 + 2]];
        const up =
            (p[b * 3 + 2] - az) * (p[c * 3] - ax) -
            (p[b * 3] - ax) * (p[c * 3 + 2] - az);
        if (up < 0) this.triangle(a, c, b);
        else this.triangle(a, b, c);
    }

    /** A vertical face from a to b, lit by the direction it faces, `normal`. */
    public side(
        a: Point2,
        b: Point2,
        normal: Point2,
        base: number,
        top: number,
        colour_a: Point2,
        colour_b: Point2,
    ) {
        const facing = -(normal[0] * LIGHT[0] + normal[1] * LIGHT[1]);
        const shade = SIDE_SHADE + SIDE_SHADE_RANGE * facing;
        const low = base > 0 ? shade : shade * FLOOR_SHADE;
        const v0 = this.vertex(a[0], base, a[1], low, colour_a[0], colour_a[1]);
        const v1 = this.vertex(b[0], base, b[1], low, colour_b[0], colour_b[1]);
        const v2 = this.vertex(
            b[0],
            top,
            b[1],
            shade,
            colour_b[0],
            colour_b[1],
        );
        const v3 = this.vertex(
            a[0],
            top,
            a[1],
            shade,
            colour_a[0],
            colour_a[1],
        );
        // Wound to face the way `normal` points, as only that side is drawn
        const outward = (a[1] - b[1]) * normal[0] + (b[0] - a[0]) * normal[1];
        if (outward < 0) {
            this.triangle(v0, v2, v1);
            this.triangle(v0, v3, v2);
        } else {
            this.triangle(v0, v1, v2);
            this.triangle(v0, v2, v3);
        }
    }

    public build(): MeshData {
        const vertices = this.vertex_count;
        return {
            positions: this._positions.slice(0, vertices * 3),
            uvs: this._uvs.slice(0, vertices * 2),
            colors: this._colors.slice(0, vertices * 3),
            indices: this._indices.slice(0, this.index_count),
            ranges: this.ranges,
        };
    }
}

/** A typed array twice the size, holding the same values */
function grown<T extends Float32Array | Uint32Array>(array: T): T {
    const next = new (array.constructor as new (length: number) => T)(
        array.length * 2,
    );
    next.set(array);
    return next;
}

function addPolygon(
    builder: MeshBuilder,
    polygon: { outer: Point2[]; holes: Point2[][] },
    base: number,
    top: number,
    texel: number,
) {
    const { outer, holes } = polygon;
    if (outer.length < 3) return;
    const first = builder.vertex_count;
    for (const ring of [outer, ...holes]) {
        for (const [x, z] of ring) builder.vertex(x, top, z, TOP_SHADE);
    }
    const faces = ShapeUtils.triangulateShape(
        outer.map(([x, z]) => new Vector2(x, z)),
        holes.map((hole) => hole.map(([x, z]) => new Vector2(x, z))),
    );
    for (const [a, b, c] of faces) {
        builder.topTriangle(first + a, first + b, first + c);
    }
    [outer, ...holes].forEach((ring, ring_index) => {
        // Normals point away from the solid: out of the outer ring, into holes
        const direction =
            Math.sign(ringArea(ring) || 1) * (ring_index === 0 ? 1 : -1);
        for (let i = 0; i < ring.length; i++) {
            const a = ring[i];
            const b = ring[(i + 1) % ring.length];
            const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
            if (!length) continue;
            const normal: Point2 = [
                (direction * (b[1] - a[1])) / length,
                (-direction * (b[0] - a[0])) / length,
            ];
            const inset = (point: Point2): Point2 => [
                point[0] - normal[0] * texel,
                point[1] - normal[1] * texel,
            ];
            builder.side(a, b, normal, base, top, inset(a), inset(b));
        }
    });
}

function addLine(
    builder: MeshBuilder,
    line: { points: Point2[]; closed: boolean; width: number },
    base: number,
    top: number,
) {
    const half = line.width / 2;
    const count = line.points.length;
    const segments = line.closed ? count : count - 1;
    for (let i = 0; i < segments; i++) {
        const a = line.points[i];
        const b = line.points[(i + 1) % count];
        const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (!length) continue;
        const along: Point2 = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
        const across: Point2 = [-along[1], along[0]];
        // Each segment runs half a width past its ends so corners are filled
        const start: Point2 = [a[0] - along[0] * half, a[1] - along[1] * half];
        const end: Point2 = [b[0] + along[0] * half, b[1] + along[1] * half];
        const corner = (point: Point2, side: number): Point2 => [
            point[0] + across[0] * half * side,
            point[1] + across[1] * half * side,
        ];
        const corners = [
            corner(start, 1),
            corner(end, 1),
            corner(end, -1),
            corner(start, -1),
        ];
        const first = builder.vertex_count;
        for (const [x, z] of corners) builder.vertex(x, top, z, TOP_SHADE);
        builder.topTriangle(first, first + 1, first + 2);
        builder.topTriangle(first, first + 2, first + 3);
        // Sides take their colour from the centre of the line
        builder.side(corners[0], corners[1], across, base, top, a, b);
        builder.side(
            corners[2],
            corners[3],
            [-across[0], -across[1]],
            base,
            top,
            b,
            a,
        );
        builder.side(corners[1], corners[2], along, base, top, b, b);
        builder.side(
            corners[3],
            corners[0],
            [-along[0], -along[1]],
            base,
            top,
            a,
            a,
        );
    }
}

/**
 * Kinds whose outlines are simplified: things whose drawings carry detail
 * finer than the map texture, such as the curves of a seat. Walls, glass
 * and partitions keep theirs, as they are thin and long.
 */
const SIMPLIFIED_KINDS: ReadonlySet<Map3DKind> = new Set([
    'desk',
    'seat',
    'furniture',
]);
/** Most points a simplified footprint can have and still be checked for crossings */
const MAX_CHECKED_POINTS = 512;
/** Metres apart that points count as touching when checking for crossings */
const NEAR = 1e-9;

function distanceToSegment(point: Point2, a: Point2, b: Point2): number {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length = dx * dx + dy * dy;
    const t = length
        ? Math.max(
              0,
              Math.min(
                  1,
                  ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / length,
              ),
          )
        : 0;
    return Math.hypot(point[0] - (a[0] + dx * t), point[1] - (a[1] + dy * t));
}

/**
 * A closed ring with the points taken out that lie within `tolerance` of
 * the line that replaces them (Douglas–Peucker). Every point of the ring
 * stays within `tolerance` of the result.
 */
export function simplifyClosedRing(
    ring: readonly Point2[],
    tolerance: number,
): Point2[] {
    const count = ring.length;
    if (count <= 3) return [...ring];
    // Split the ring at its first point and the point farthest from it
    let far = 0;
    let far_distance = -1;
    for (let i = 1; i < count; i++) {
        const distance = Math.hypot(
            ring[i][0] - ring[0][0],
            ring[i][1] - ring[0][1],
        );
        if (distance > far_distance) [far, far_distance] = [i, distance];
    }
    const keep = new Array<boolean>(count).fill(false);
    keep[0] = keep[far] = true;
    // Ends of each run to simplify, with `count` standing for the first point
    const runs: [number, number][] = [
        [0, far],
        [far, count],
    ];
    while (runs.length) {
        const [first, last] = runs.pop()!;
        const a = ring[first % count];
        const b = ring[last % count];
        let worst = -1;
        let worst_distance = tolerance;
        for (let i = first + 1; i < last; i++) {
            const distance = distanceToSegment(ring[i], a, b);
            if (distance > worst_distance)
                [worst, worst_distance] = [i, distance];
        }
        if (worst < 0) continue;
        keep[worst] = true;
        runs.push([first, worst], [worst, last]);
    }
    return ring.filter((_, i) => keep[i]);
}

/**
 * Whether segments ab and cd meet, including where they touch or overlap.
 * Segments near enough to each other that rounding could hide which side
 * one is on of the other count as meeting, so the answer can only be a
 * crossing that is not there, never a crossing missed.
 */
export function segmentsMeet(
    a: Point2,
    b: Point2,
    c: Point2,
    d: Point2,
): boolean {
    if (
        Math.min(a[0], b[0]) - NEAR > Math.max(c[0], d[0]) ||
        Math.min(c[0], d[0]) - NEAR > Math.max(a[0], b[0]) ||
        Math.min(a[1], b[1]) - NEAR > Math.max(c[1], d[1]) ||
        Math.min(c[1], d[1]) - NEAR > Math.max(a[1], b[1])
    ) {
        return false;
    }
    // Which side of pq r is on, or 0 when too near the line to be sure
    const side = (p: Point2, q: Point2, r: Point2) => {
        const cross =
            (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
        const scale =
            Math.hypot(q[0] - p[0], q[1] - p[1]) *
            Math.hypot(r[0] - p[0], r[1] - p[1]);
        return Math.abs(cross) <= scale * 1e-9 ? 0 : Math.sign(cross);
    };
    const d1 = side(c, d, a);
    const d2 = side(c, d, b);
    const d3 = side(a, b, c);
    const d4 = side(a, b, d);
    if (!d1 || !d2 || !d3 || !d4) return true;
    return d1 !== d2 && d3 !== d4;
}

/**
 * Whether no edge of any of the rings meets another, but where neighbouring
 * edges of a ring join.
 */
function ringsSimple(rings: readonly Point2[][]): boolean {
    const edges: {
        a: Point2;
        b: Point2;
        ring: number;
        index: number;
        box: number[];
    }[] = [];
    rings.forEach((ring, r) => {
        for (let i = 0; i < ring.length; i++) {
            const a = ring[i];
            const b = ring[(i + 1) % ring.length];
            edges.push({
                a,
                b,
                ring: r,
                index: i,
                box: [
                    Math.min(a[0], b[0]) - NEAR,
                    Math.min(a[1], b[1]) - NEAR,
                    Math.max(a[0], b[0]) + NEAR,
                    Math.max(a[1], b[1]) + NEAR,
                ],
            });
        }
    });
    for (let i = 0; i < edges.length; i++) {
        const first = edges[i];
        const length = rings[first.ring].length;
        for (let j = i + 1; j < edges.length; j++) {
            const second = edges[j];
            // Edges whose boxes are apart cannot meet
            if (
                first.box[0] > second.box[2] ||
                second.box[0] > first.box[2] ||
                first.box[1] > second.box[3] ||
                second.box[1] > first.box[3]
            ) {
                continue;
            }
            if (first.ring === second.ring) {
                const gap = Math.abs(first.index - second.index);
                if (gap === 1 || gap === length - 1) {
                    // Neighbours share a corner, and must not run back along
                    // each other from it
                    const [shared, own_first, own_second] =
                        first.b === second.a
                            ? [first.b, first.a, second.b]
                            : [first.a, first.b, second.a];
                    if (
                        onSegment(own_first, shared, own_second) ||
                        onSegment(own_second, shared, own_first)
                    ) {
                        return false;
                    }
                    continue;
                }
            }
            if (segmentsMeet(first.a, first.b, second.a, second.b)) {
                return false;
            }
        }
    }
    return true;
}

/** Whether point p lies on segment ab, near enough */
function onSegment(p: Point2, a: Point2, b: Point2): boolean {
    return distanceToSegment(p, a, b) <= NEAR;
}

function pointInRing(point: Point2, ring: readonly Point2[]): boolean {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (
            yi > point[1] !== yj > point[1] &&
            point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi
        ) {
            inside = !inside;
        }
    }
    return inside;
}

type Polygon = { outer: Point2[]; holes: Point2[][] };

/**
 * The polygons of a footprint with the detail of less than `tolerance`
 * taken out, as the map texture shows no finer detail on their tops. They
 * are returned as they were when simplifying would change their shape more
 * than that: when a ring collapses or turns the other way, when any rings
 * meet, or when a ring moves into or out of another.
 */
export function simplifyFootprint(
    polygons: readonly Polygon[],
    tolerance: number,
): readonly Polygon[] {
    if (!(tolerance > 0) || !polygons.length) return polygons;
    const rings = polygons.flatMap((polygon) => [
        polygon.outer,
        ...polygon.holes,
    ]);
    const simplified = rings.map((ring) => simplifyClosedRing(ring, tolerance));
    const before = rings.reduce((sum, ring) => sum + ring.length, 0);
    const after = simplified.reduce((sum, ring) => sum + ring.length, 0);
    if (after === before || after > MAX_CHECKED_POINTS) return polygons;
    for (let i = 0; i < rings.length; i++) {
        const area = ringArea(simplified[i]);
        if (simplified[i].length < 3 || !area) return polygons;
        if (Math.sign(area) !== Math.sign(ringArea(rings[i]))) return polygons;
    }
    if (!ringsSimple(simplified)) return polygons;
    // With no rings meeting, one point of a ring tells whether it is inside
    // another. Each ring must be inside the same rings as before.
    for (let i = 0; i < rings.length; i++) {
        for (let j = 0; j < rings.length; j++) {
            if (i === j) continue;
            if (
                pointInRing(simplified[i][0], simplified[j]) !==
                pointInRing(simplified[i][0], rings[j])
            ) {
                return polygons;
            }
        }
    }
    let next = 0;
    return polygons.map((polygon) => ({
        outer: simplified[next++],
        holes: polygon.holes.map(() => simplified[next++]),
    }));
}

/**
 * Triangles for the raised elements of a map. Glass is returned apart from
 * the rest so it can be drawn see-through. The outlines of small things are
 * simplified to the size of one pixel of the map texture, `options.texel`.
 */
export function buildMesh(
    footprints: readonly Footprint[],
    options: MeshOptions,
): {
    solid: MeshData;
    glass: MeshData;
    /** Outlines drawn for the footprints that were simplified, by index */
    simplified: Map<number, readonly Polygon[]>;
} {
    const solid = new MeshBuilder(options);
    const glass = new MeshBuilder(options);
    const simplified = new Map<number, readonly Polygon[]>();
    footprints.forEach((footprint, index) => {
        const builder = footprint.kind === 'glass' ? glass : solid;
        if (builder === solid) solid.tone = KIND_TONE[footprint.kind] ?? 0;
        const vertex_start = builder.vertex_count;
        const index_start = builder.index_count;
        let polygons: readonly Polygon[] = footprint.polygons;
        if (SIMPLIFIED_KINDS.has(footprint.kind)) {
            polygons = simplifyFootprint(polygons, options.texel);
            if (polygons !== footprint.polygons)
                simplified.set(index, polygons);
        }
        for (const polygon of polygons) {
            try {
                addPolygon(
                    builder,
                    polygon,
                    footprint.base,
                    footprint.top,
                    options.texel,
                );
            } catch {
                // A polygon that cannot be triangulated is left flat
            }
        }
        for (const line of footprint.lines) {
            addLine(builder, line, footprint.base, footprint.top);
        }
        builder.ranges.push({
            footprint: index,
            vertex_start,
            vertex_count: builder.vertex_count - vertex_start,
            index_start,
            index_count: builder.index_count - index_start,
        });
    });
    return { solid: solid.build(), glass: glass.build(), simplified };
}

/**
 * Box around each range of a mesh, as six numbers a range: the lowest x, y
 * and z, then the highest.
 */
export function rangeBounds(mesh: MeshData): Float64Array {
    const bounds = new Float64Array(mesh.ranges.length * 6);
    const { positions } = mesh;
    mesh.ranges.forEach((range, index) => {
        const box = [
            Infinity,
            Infinity,
            Infinity,
            -Infinity,
            -Infinity,
            -Infinity,
        ];
        const end = range.vertex_start + range.vertex_count;
        for (let vertex = range.vertex_start; vertex < end; vertex++) {
            for (let axis = 0; axis < 3; axis++) {
                const value = positions[vertex * 3 + axis];
                if (value < box[axis]) box[axis] = value;
                if (value > box[axis + 3]) box[axis + 3] = value;
            }
        }
        bounds.set(box, index * 6);
    });
    return bounds;
}

const _box = new Box3();
const _a = new Vector3();
const _b = new Vector3();
const _c = new Vector3();
const _point = new Vector3();

/**
 * The nearest point where a ray meets a mesh. Only the triangles of ranges
 * whose box the ray passes through nearer than the best hit so far are
 * tested.
 * @param bounds Boxes of the mesh's ranges, from `rangeBounds`
 * @param both_sides Whether a triangle is hit from behind as well, for a
 * mesh drawn from both sides
 */
export function intersectMesh(
    ray: Ray,
    mesh: MeshData,
    bounds: Float64Array,
    both_sides = true,
): MeshHit | null {
    const { positions, indices, ranges } = mesh;
    let best: MeshHit | null = null;
    for (let index = 0; index < ranges.length; index++) {
        const range = ranges[index];
        if (!range.index_count) continue;
        const offset = index * 6;
        _box.min.set(bounds[offset], bounds[offset + 1], bounds[offset + 2]);
        _box.max.set(
            bounds[offset + 3],
            bounds[offset + 4],
            bounds[offset + 5],
        );
        // A ray that starts in the box enters it at its start
        let entry = 0;
        if (!_box.containsPoint(ray.origin)) {
            if (!ray.intersectBox(_box, _point)) continue;
            entry = ray.origin.distanceTo(_point);
        }
        if (best && entry > best.distance) continue;
        const end = range.index_start + range.index_count;
        for (let i = range.index_start; i < end; i += 3) {
            _a.fromArray(positions, indices[i] * 3);
            _b.fromArray(positions, indices[i + 1] * 3);
            _c.fromArray(positions, indices[i + 2] * 3);
            if (!ray.intersectTriangle(_a, _b, _c, !both_sides, _point)) {
                continue;
            }
            const distance = ray.origin.distanceTo(_point);
            if (best && distance >= best.distance) continue;
            best = {
                footprint: range.footprint,
                distance,
                point: _point.clone(),
            };
        }
    }
    return best;
}
