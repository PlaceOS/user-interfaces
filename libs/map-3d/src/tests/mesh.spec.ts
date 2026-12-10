import { Ray, Vector3 } from 'three';

import { setAnnotation, setMapUnit } from '../lib/annotations';
import {
    buildMesh,
    footprintsOf,
    intersectMesh,
    MeshData,
    rangeBounds,
    segmentsMeet,
    simplifyClosedRing,
    simplifyFootprint,
} from '../lib/mesh';
import { parseMap, Point2 } from '../lib/shapes';

const MAP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 20 100 50">
    <rect id="block" x="20" y="30" width="20" height="10" fill="#fff"/>
    <path id="ring" fill-rule="evenodd" fill="#ccc" d="M50 30 h30 v30 h-30 z M60 40 h10 v10 h-10 z"/>
    <line id="wall" x1="10" y1="20" x2="110" y2="20" stroke="#000" stroke-width="2"/>
    <rect id="outline" x="90" y="50" width="10" height="10" fill="none" stroke="#000"/>
    <rect id="pane" x="20" y="60" width="20" height="2" fill="#9cf"/>
</svg>`;

function setup() {
    const map = parseMap(MAP);
    setMapUnit(map.svg, 10);
    const set = (id: string, kind: Parameters<typeof setAnnotation>[1]) =>
        setAnnotation(map.svg.querySelector(`#${id}`)!, kind);
    return { map, set };
}

describe('footprintsOf', () => {
    it('scales raised elements to metres from the top left of the map', () => {
        const { map, set } = setup();
        set('block', { kind: 'desk', height: 0.7, base: 0.1 });
        const [footprint] = footprintsOf(map, 10);
        expect(footprint.kind).toBe('desk');
        expect(footprint.base).toBeCloseTo(0.1);
        expect(footprint.top).toBeCloseTo(0.8);
        const xs = footprint.polygons[0].outer.map((p) => p[0]);
        const zs = footprint.polygons[0].outer.map((p) => p[1]);
        expect(Math.min(...xs)).toBeCloseTo(1);
        expect(Math.max(...xs)).toBeCloseTo(3);
        expect(Math.min(...zs)).toBeCloseTo(1);
        expect(Math.max(...zs)).toBeCloseTo(2);
    });

    it('skips flat elements and maps with no scale', () => {
        const { map, set } = setup();
        set('block', { kind: 'flat' });
        set('ring', { kind: 'label' });
        expect(footprintsOf(map, 10)).toEqual([]);
        set('block', { kind: 'desk' });
        expect(footprintsOf(map, 0)).toEqual([]);
    });

    it('keeps the hole of a ring', () => {
        const { map, set } = setup();
        set('ring', { kind: 'furniture' });
        const [footprint] = footprintsOf(map, 10);
        expect(footprint.polygons).toHaveLength(1);
        expect(footprint.polygons[0].holes).toHaveLength(1);
    });

    it('raises a wall drawn as a line along the line', () => {
        const { map, set } = setup();
        set('wall', { kind: 'wall' });
        const [footprint] = footprintsOf(map, 10);
        expect(footprint.polygons).toHaveLength(0);
        expect(footprint.lines[0].width).toBeCloseTo(0.2);
        expect(footprint.lines[0].points).toHaveLength(2);
    });

    it('makes a wall drawn with a hairline wide enough to see', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <line id="wall" x1="0" y1="10" x2="100" y2="10" stroke="#000" stroke-width="0.1"/>
        </svg>`);
        setAnnotation(map.svg.querySelector('#wall')!, { kind: 'wall' });
        // 0.1 units at 10 units a metre is 1 cm
        expect(footprintsOf(map, 10)[0].lines[0].width).toBeCloseTo(0.06);
    });

    it('fills an outline that is furniture and follows one that is a wall', () => {
        const { map, set } = setup();
        set('outline', { kind: 'furniture' });
        expect(footprintsOf(map, 10)[0].polygons).toHaveLength(1);
        set('outline', { kind: 'wall' });
        const [wall] = footprintsOf(map, 10);
        expect(wall.polygons).toHaveLength(0);
        expect(wall.lines[0].closed).toBe(true);
    });
});

describe('buildMesh', () => {
    const options = { width: 10, depth: 5, texel: 0.01 };

    it('builds a top and four sides for a block', () => {
        const { map, set } = setup();
        set('block', { kind: 'desk', height: 0.7 });
        const { solid, glass } = buildMesh(footprintsOf(map, 10), options);
        // Top: 2 triangles. Sides: 4 quads of 2 triangles
        expect(solid.indices.length).toBe((2 + 8) * 3);
        expect(glass.indices.length).toBe(0);
        const heights = new Set<number>();
        for (let i = 1; i < solid.positions.length; i += 3) {
            heights.add(Math.round(solid.positions[i] * 100) / 100);
        }
        expect([...heights].sort()).toEqual([0, 0.7]);
        expect(Math.max(...solid.uvs)).toBeLessThanOrEqual(1);
        expect(Math.min(...solid.uvs)).toBeGreaterThanOrEqual(0);
    });

    it('leaves out detail finer than a pixel of the map texture', () => {
        // A seat half a metre across, with corners rounded at 5 cm
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <rect id="seat" x="10" y="10" width="5" height="5" rx="0.5" fill="#888"/>
        </svg>`);
        setMapUnit(map.svg, 10);
        setAnnotation(map.svg.querySelector('#seat')!, {
            kind: 'seat',
            height: 0.45,
        });
        const footprints = footprintsOf(map, 10);
        const fine = buildMesh(footprints, { ...options, texel: 0.001 });
        const coarse = buildMesh(footprints, { ...options, texel: 0.02 });
        expect(coarse.solid.indices.length).toBeLessThan(
            fine.solid.indices.length / 2,
        );
        // Still a block with its corners cut, not a box
        expect(coarse.solid.indices.length).toBeGreaterThan((2 + 8) * 3);
    });

    it('keeps the outline of a wall, which it simplifies for a desk', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <rect id="wall" x="10" y="10" width="20" height="0.6" rx="0.2" fill="#333"/>
        </svg>`);
        setMapUnit(map.svg, 10);
        const element = map.svg.querySelector('#wall')!;
        const mesh = (kind: 'wall' | 'desk', texel: number) => {
            setAnnotation(element, { kind });
            return buildMesh(footprintsOf(map, 10), { ...options, texel }).solid
                .indices.length;
        };
        expect(mesh('wall', 0.015)).toBe(mesh('wall', 0.001));
        expect(mesh('desk', 0.015)).toBeLessThan(mesh('desk', 0.001));
    });

    it('keeps the corners of a block at any texture size', () => {
        const { map, set } = setup();
        set('block', { kind: 'desk', height: 0.7 });
        const { solid } = buildMesh(footprintsOf(map, 10), {
            ...options,
            texel: 0.5,
        });
        expect(solid.indices.length).toBe((2 + 8) * 3);
    });

    it('winds tops to face up and sides to face out', () => {
        const { map, set } = setup();
        set('block', { kind: 'desk', height: 0.7 });
        set('wall', { kind: 'wall', height: 2.4 });
        const footprints = footprintsOf(map, 10);
        const { solid } = buildMesh(footprints, options);
        const { positions: p, indices } = solid;
        const at = (i: number) =>
            new Vector3(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
        for (const range of solid.ranges) {
            const footprint = footprints[range.footprint];
            // Middle of the footprint, on the floor
            const points = [
                ...footprint.polygons.flatMap((polygon) => polygon.outer),
                ...footprint.lines.flatMap((line) => line.points),
            ];
            const centre = new Vector3(
                points.reduce((sum, [x]) => sum + x, 0) / points.length,
                0,
                points.reduce((sum, [, z]) => sum + z, 0) / points.length,
            );
            const end = range.index_start + range.index_count;
            for (let i = range.index_start; i < end; i += 3) {
                const [a, b, c] = [
                    at(indices[i]),
                    at(indices[i + 1]),
                    at(indices[i + 2]),
                ];
                const normal = b.clone().sub(a).cross(c.clone().sub(a));
                if (Math.abs(normal.y) > 1e-9) {
                    expect(normal.y).toBeGreaterThan(0);
                    continue;
                }
                const middle = a.clone().add(b).add(c).divideScalar(3);
                const out = middle.sub(centre).setY(0);
                expect(normal.dot(out)).toBeGreaterThan(0);
            }
        }
    });

    it('winds the sides of a hole to face into it', () => {
        const { map, set } = setup();
        set('ring', { kind: 'furniture', height: 1 });
        const { solid } = buildMesh(footprintsOf(map, 10), options);
        const { positions: p, indices } = solid;
        const at = (i: number) =>
            new Vector3(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
        // The ring and its hole both have their middle at 5.5 m, 2.5 m
        const centre = new Vector3(5.5, 0, 2.5);
        let inner = 0;
        for (let i = 0; i < indices.length; i += 3) {
            const [a, b, c] = [
                at(indices[i]),
                at(indices[i + 1]),
                at(indices[i + 2]),
            ];
            const normal = b.clone().sub(a).cross(c.clone().sub(a));
            if (Math.abs(normal.y) > 1e-9) continue;
            const out = a.clone().add(b).add(c).divideScalar(3).sub(centre);
            out.setY(0);
            // The hole is a metre across, the ring three
            if (out.length() < 1) {
                inner++;
                expect(normal.dot(out)).toBeLessThan(0);
            } else {
                expect(normal.dot(out)).toBeGreaterThan(0);
            }
        }
        expect(inner).toBe(8);
    });

    it('shades sides darker than tops', () => {
        const { map, set } = setup();
        set('block', { kind: 'desk', height: 0.7 });
        const { solid } = buildMesh(footprintsOf(map, 10), options);
        const shades = new Set<number>();
        for (let i = 0; i < solid.colors.length; i += 3) {
            shades.add(solid.colors[i]);
        }
        expect(Math.max(...shades)).toBe(1);
        expect(Math.min(...shades)).toBeLessThan(0.75);
    });

    it('carries the tone of each kind in the green channel', () => {
        const tones = (kind: 'wall' | 'desk' | 'glass') => {
            const { map, set } = setup();
            set('block', { kind, height: 0.7 });
            const meshes = buildMesh(footprintsOf(map, 10), options);
            const { colors } = kind === 'glass' ? meshes.glass : meshes.solid;
            const values = new Set<number>();
            for (let i = 0; i < colors.length; i += 3) {
                values.add(Math.round(colors[i + 1] * 100) / 100);
            }
            return [...values];
        };
        expect(tones('wall')).toEqual([0.55]);
        expect(tones('desk')).toEqual([0]);
        // Glass keeps a plain grey shade for a material that multiplies by it
        expect(Math.max(...tones('glass'))).toBe(1);
    });

    it('puts glass in its own mesh', () => {
        const { map, set } = setup();
        set('pane', { kind: 'glass' });
        set('block', { kind: 'desk' });
        const { solid, glass } = buildMesh(footprintsOf(map, 10), options);
        expect(solid.ranges).toHaveLength(1);
        expect(glass.ranges).toHaveLength(1);
        expect(glass.indices.length).toBeGreaterThan(0);
    });

    it('keeps every block when a map has more than its first buffers hold', () => {
        // 60 blocks of 20 vertices each, more than the 1024 first allowed
        const rects = Array.from(
            { length: 60 },
            (_, i) =>
                `<rect x="${(i % 10) * 10}" y="${Math.floor(i / 10) * 10}" width="5" height="5" fill="#fff"/>`,
        ).join('');
        const map = parseMap(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60">${rects}</svg>`,
        );
        setAnnotation(map.svg, { kind: 'desk', height: 0.7 });
        const { solid } = buildMesh(footprintsOf(map, 10), {
            ...options,
            depth: 6,
        });
        expect(solid.ranges).toHaveLength(60);
        expect(solid.positions.length).toBe(60 * 20 * 3);
        const bounds = rangeBounds(solid);
        const box = (range: number) =>
            [...bounds.slice(range * 6, range * 6 + 6)].map(
                (n) => +n.toFixed(3),
            );
        expect(box(0)).toEqual([0, 0, 0, 0.5, 0.7, 0.5]);
        expect(box(59)).toEqual([9, 0, 5, 9.5, 0.7, 5.5]);
    });

    it('leaves the area of a bookable space on the floor', () => {
        const { map, set } = setup();
        set('block', { kind: 'space' });
        expect(footprintsOf(map, 10)).toEqual([]);
    });
});

/** Points round a circle, from angle 0 the way the angle turns */
function circle(radius: number, count: number, [x, y]: Point2 = [0, 0]) {
    return Array.from({ length: count }, (_, i): Point2 => {
        const angle = (i / count) * Math.PI * 2;
        return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
}

function distanceToRing(point: Point2, ring: readonly Point2[]) {
    let best = Infinity;
    for (let i = 0; i < ring.length; i++) {
        const a = ring[i];
        const b = ring[(i + 1) % ring.length];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const t = Math.max(
            0,
            Math.min(
                1,
                ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) /
                    (dx * dx + dy * dy),
            ),
        );
        best = Math.min(
            best,
            Math.hypot(point[0] - a[0] - dx * t, point[1] - a[1] - dy * t),
        );
    }
    return best;
}

describe('simplifyClosedRing', () => {
    it('keeps every point within the tolerance of the result', () => {
        const ring = circle(0.25, 64);
        const simplified = simplifyClosedRing(ring, 0.01);
        expect(simplified.length).toBeLessThan(ring.length / 2);
        expect(simplified.length).toBeGreaterThanOrEqual(8);
        for (const point of ring) {
            expect(distanceToRing(point, simplified)).toBeLessThanOrEqual(
                0.01 + 1e-9,
            );
        }
    });

    it('keeps the corners of a square', () => {
        const square: Point2[] = [
            [0, 0],
            [0.5, 0],
            [1, 0],
            [1, 1],
            [0, 1],
        ];
        expect(simplifyClosedRing(square, 0.1)).toEqual([
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
        ]);
    });
});

describe('segmentsMeet', () => {
    it('finds segments that cross or touch', () => {
        expect(segmentsMeet([0, 0], [2, 2], [0, 2], [2, 0])).toBe(true);
        expect(segmentsMeet([0, 0], [2, 0], [1, 0], [1, 1])).toBe(true);
        expect(segmentsMeet([0, 0], [2, 0], [1, 0], [3, 0])).toBe(true);
    });

    it('leaves segments apart', () => {
        expect(segmentsMeet([0, 0], [1, 0], [0, 1], [1, 1])).toBe(false);
        expect(segmentsMeet([0, 0], [1, 0], [2, 0], [3, 0])).toBe(false);
        expect(segmentsMeet([0, 0], [1, 1], [1, 0], [1.4, 0.5])).toBe(false);
    });

    it('counts a crossing too shallow for rounding to tell as meeting', () => {
        expect(
            segmentsMeet([0, 1], [10, 1], [4.9, 1 - 1e-11], [5, 1 + 1e-11]),
        ).toBe(true);
    });
});

describe('simplifyFootprint', () => {
    const square = (points: Point2[]) => ({ outer: points, holes: [] });

    it('keeps a footprint that would collapse', () => {
        // A 2 m by 6 cm strip, at a tolerance wider than the strip
        const polygons = [
            square([
                [0, 0],
                [1, 0],
                [2, 0],
                [2, 0.06],
                [1, 0.06],
                [0, 0.06],
            ]),
        ];
        expect(simplifyFootprint(polygons, 0.07)).toBe(polygons);
    });

    it('keeps a footprint whose hole the simplified outline would cut', () => {
        // A 4 cm bump on the top edge, with a hole in the bump that starts
        // below the edge
        const polygons = [
            {
                outer: [
                    [0, 0],
                    [10, 0],
                    [10, 1],
                    [6, 1],
                    [5, 1.04],
                    [4, 1],
                    [0, 1],
                ] as Point2[],
                holes: [
                    [
                        [4.9, 0.99],
                        [5, 1.02],
                        [5.1, 0.99],
                    ] as Point2[],
                ],
            },
        ];
        expect(simplifyFootprint(polygons, 0.05)).toBe(polygons);
    });

    it('keeps a footprint whose sliver of a hole the outline would run through', () => {
        // A 4 cm bump along most of the top edge, with a hole 6 m long and
        // a few nanometres thick across the line the simplified edge takes:
        // too shallow a crossing for rounding to tell which side it is on
        const polygons = [
            {
                outer: [
                    [0, 0],
                    [10, 0],
                    [10, 1],
                    [9, 1],
                    [5, 1.04],
                    [1, 1],
                    [0, 1],
                ] as Point2[],
                holes: [
                    [
                        [2, 1 - 1e-9],
                        [5, 1 + 1e-9],
                        [8, 1 - 1e-9],
                    ] as Point2[],
                ],
            },
        ];
        expect(simplifyFootprint(polygons, 0.05)).toBe(polygons);
    });

    it('keeps a footprint whose parts the simplified outline would join', () => {
        // A 4 cm notch in the right edge, with a separate part in the notch
        const polygons = [
            square([
                [0, 0],
                [1, 0],
                [1, 0.4],
                [0.96, 0.5],
                [1, 0.6],
                [1, 1],
                [0, 1],
            ]),
            square([
                [0.97, 0.48],
                [0.99, 0.5],
                [0.97, 0.52],
            ]),
        ];
        expect(simplifyFootprint(polygons, 0.05)).toBe(polygons);
        // Alone, the notched part is simplified
        expect(simplifyFootprint([polygons[0]], 0.05)[0].outer).toHaveLength(4);
    });

    it('simplifies a footprint with a hole well inside it', () => {
        const polygons = [
            { outer: circle(1, 64), holes: [circle(0.3, 32).reverse()] },
        ];
        const [result] = simplifyFootprint(polygons, 0.02);
        expect(result).not.toBe(polygons[0]);
        expect(result.outer.length).toBeLessThan(64);
        expect(result.holes).toHaveLength(1);
        expect(result.holes[0].length).toBeLessThan(32);
    });

    it('keeps a ring that would run back along itself', () => {
        // Dropping the point below the bottom edge leaves that edge and the
        // next running back along each other, which no other edge meets
        const polygons = [
            square([
                [0, 0],
                [0.04, -0.005],
                [0.1, 0],
                [0.05, 5e-10],
                [0.05, 1],
            ]),
        ];
        expect(simplifyFootprint(polygons, 0.01)).toBe(polygons);
    });
});

describe('intersectMesh', () => {
    const options = { width: 10, depth: 5, texel: 0.01 };

    function meshOf(
        annotations: Record<string, Parameters<typeof setAnnotation>[1]>,
    ) {
        const { map, set } = setup();
        for (const [id, kind] of Object.entries(annotations)) set(id, kind);
        const { solid } = buildMesh(footprintsOf(map, 10), options);
        return { solid, bounds: rangeBounds(solid) };
    }

    const down = (x: number, z: number) =>
        new Ray(new Vector3(x, 10, z), new Vector3(0, -1, 0));

    it('boxes each footprint', () => {
        const { bounds } = meshOf({ block: { kind: 'desk', height: 0.7 } });
        // The block is 1 to 3 m across and 1 to 2 m down the map
        expect([...bounds].map((n) => +n.toFixed(3))).toEqual([
            1, 0, 1, 3, 0.7, 2,
        ]);
    });

    it('hits the top of the footprint under the ray', () => {
        const { solid, bounds } = meshOf({
            block: { kind: 'desk', height: 0.7 },
            ring: { kind: 'furniture', height: 1 },
        });
        const desk = intersectMesh(down(2, 1.5), solid, bounds);
        expect(desk?.footprint).toBe(0);
        expect(desk?.point.y).toBeCloseTo(0.7);
        expect(desk?.distance).toBeCloseTo(9.3);
        expect(intersectMesh(down(4.5, 1.5), solid, bounds)?.footprint).toBe(1);
    });

    it('misses the hole of a footprint and the floor around it', () => {
        const { solid, bounds } = meshOf({
            ring: { kind: 'furniture', height: 1 },
        });
        // The ring's hole is 5 to 6 m across and 2 to 3 m down
        expect(intersectMesh(down(5.5, 2.5), solid, bounds)).toBeNull();
        expect(intersectMesh(down(9, 4.5), solid, bounds)).toBeNull();
    });

    it('tests a footprint the ray starts in before one farther along', () => {
        // Upright triangles across the x axis, at x = 1 and x = 10 for the
        // second footprint and at x = 3 for the first
        const upright = (x: number) => [x, -1, -1, x, 1, -1, x, 0, 1];
        const mesh: MeshData = {
            positions: new Float32Array([
                ...upright(3),
                ...upright(1),
                ...upright(10),
            ]),
            uvs: new Float32Array(18),
            colors: new Float32Array(27),
            indices: new Uint32Array([0, 1, 2, 3, 4, 5, 6, 7, 8]),
            ranges: [
                {
                    footprint: 0,
                    vertex_start: 0,
                    vertex_count: 3,
                    index_start: 0,
                    index_count: 3,
                },
                {
                    footprint: 1,
                    vertex_start: 3,
                    vertex_count: 6,
                    index_start: 3,
                    index_count: 6,
                },
            ],
        };
        // The ray starts in the box of the second footprint, which it leaves
        // at x = 10, beyond the first footprint
        const ray = new Ray(new Vector3(0, 0, 0), new Vector3(1, 0, 0));
        const hit = intersectMesh(ray, mesh, rangeBounds(mesh));
        expect(hit?.footprint).toBe(1);
        expect(hit?.point.x).toBeCloseTo(1);
    });

    it('hits a top from below only when both sides count', () => {
        const { solid, bounds } = meshOf({
            block: { kind: 'desk', height: 0.7, base: 0.5 },
        });
        const up = new Ray(new Vector3(2, 0, 1.5), new Vector3(0, 1, 0));
        // From below, the ray meets the inside of the sides and the top
        expect(intersectMesh(up, solid, bounds, true)).not.toBeNull();
        expect(intersectMesh(up, solid, bounds, false)).toBeNull();
        expect(
            intersectMesh(down(2, 1.5), solid, bounds, false),
        ).not.toBeNull();
    });

    it('takes the nearest of two footprints along the ray', () => {
        const { solid, bounds } = meshOf({
            block: { kind: 'desk', height: 0.7 },
            ring: { kind: 'furniture', height: 1 },
        });
        // Level with the floor, from the left: the block comes first
        const across = new Ray(new Vector3(0, 0.5, 1.5), new Vector3(1, 0, 0));
        const hit = intersectMesh(across, solid, bounds);
        expect(hit?.footprint).toBe(0);
        expect(hit?.point.x).toBeCloseTo(1);
    });
});
