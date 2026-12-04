import type { VectorTile } from '@mapbox/vector-tile';
import { GeoPosition } from './geo';
import { Walkway } from './outdoor';

/** TileJSON of the OpenFreeMap tiles, in the OpenMapTiles schema */
export const WALKWAY_TILES_URL = 'https://tiles.openfreemap.org/planet';
/** Zoom of the tiles read. The most detailed zoom of OpenMapTiles has every path. */
const ZOOM = 14;
/** Most tiles read for one area. A tile at zoom 14 is 2.4 km wide at the equator, less away from it. */
export const MAX_TILES = 16;

/** An area on the earth, in degrees */
export interface GeoBounds {
    west: number;
    south: number;
    east: number;
    north: number;
}

interface TilePoint {
    x: number;
    y: number;
}

/** Classes of the `transportation` layer that people walk along */
const WALK_CLASSES: ReadonlySet<string> = new Set([
    'trunk',
    'primary',
    'secondary',
    'tertiary',
    'minor',
    'service',
    'track',
    'path',
    'pedestrian',
    'pier',
]);
const FOOT_ALLOWED: ReadonlySet<unknown> = new Set([
    'yes',
    'designated',
    'permissive',
]);

/** Whether people can walk along a feature of the `transportation` layer */
export function isWalkable(
    properties: Readonly<Record<string, unknown>>,
): boolean {
    if (!WALK_CLASSES.has(`${properties['class']}`)) return false;
    // Slip roads of large roads
    if (properties['ramp'] === 1) return false;
    const foot = properties['foot'];
    if (foot === 'no') return false;
    return properties['access'] !== 'no' || FOOT_ALLOWED.has(foot);
}

/** Tiles at a zoom that cover an area, or `null` when more than `MAX_TILES` */
export function tilesFor(
    bounds: GeoBounds,
    zoom = ZOOM,
): { x: number; y: number }[] | null {
    const [x0, y0] = tileOf({ lat: bounds.north, lng: bounds.west }, zoom);
    const [x1, y1] = tileOf({ lat: bounds.south, lng: bounds.east }, zoom);
    const cols = x1 - x0 + 1;
    const rows = y1 - y0 + 1;
    if (cols < 1 || rows < 1 || cols * rows > MAX_TILES) return null;
    const tiles: { x: number; y: number }[] = [];
    for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) tiles.push({ x, y });
    }
    return tiles;
}

/** Tile that holds a place, as column and row */
function tileOf(position: GeoPosition, zoom: number): [number, number] {
    const n = 2 ** zoom;
    const lat = (Math.max(-85, Math.min(85, position.lat)) * Math.PI) / 180;
    const x = ((position.lng + 180) / 360) * n;
    const y =
        ((1 - Math.log(Math.tan(lat) + 1 / Math.cos(lat)) / Math.PI) / 2) * n;
    const last = n - 1;
    return [
        Math.max(0, Math.min(last, Math.floor(x))),
        Math.max(0, Math.min(last, Math.floor(y))),
    ];
}

/**
 * Parts of a line inside a tile, from 0 to `extent` on each axis. Tiles
 * hold lines a little past their edges, so each tile cuts its lines at its
 * edges and the network joins the cut ends of the tiles next to it.
 */
export function clipToTile(
    points: readonly TilePoint[],
    extent: number,
): { points: TilePoint[]; cut_start: boolean; cut_end: boolean }[] {
    const pieces: {
        points: TilePoint[];
        cut_start: boolean;
        cut_end: boolean;
    }[] = [];
    let current: (typeof pieces)[number] | null = null;
    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const range = clipSegment(a, b, extent);
        if (!range) {
            if (current) pieces.push(current);
            current = null;
            continue;
        }
        const [t0, t1] = range;
        const at = (t: number) => ({
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
        });
        if (!current) {
            current = { points: [at(t0)], cut_start: t0 > 0, cut_end: false };
        }
        current.points.push(at(t1));
        if (t1 < 1) {
            current.cut_end = true;
            pieces.push(current);
            current = null;
        }
    }
    if (current) pieces.push(current);
    return pieces.filter((piece) => piece.points.length > 1);
}

/** Part of a segment inside the tile, as fractions along it (Liang-Barsky) */
function clipSegment(
    a: TilePoint,
    b: TilePoint,
    extent: number,
): [number, number] | null {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    let t0 = 0;
    let t1 = 1;
    const sides: [number, number][] = [
        [-dx, a.x],
        [dx, extent - a.x],
        [-dy, a.y],
        [dy, extent - a.y],
    ];
    for (const [p, q] of sides) {
        if (p === 0) {
            if (q < 0) return null;
            continue;
        }
        const t = q / p;
        if (p < 0) t0 = Math.max(t0, t);
        else t1 = Math.min(t1, t);
        if (t0 > t1) return null;
    }
    return [t0, t1];
}

/** Place on the earth of a point of a tile */
function tileToGeo(
    point: TilePoint,
    extent: number,
    x: number,
    y: number,
    zoom: number,
): GeoPosition {
    const n = 2 ** zoom;
    const lng = ((x + point.x / extent) / n) * 360 - 180;
    const merc = Math.PI * (1 - (2 * (y + point.y / extent)) / n);
    return { lat: (Math.atan(Math.sinh(merc)) * 180) / Math.PI, lng };
}

/**
 * Walkways of a decoded tile: the walkable lines of its `transportation`
 * layer, and the edges of pedestrian areas such as squares
 */
export function walkwaysFromTile(
    tile: VectorTile,
    x: number,
    y: number,
    zoom: number,
): Walkway[] {
    const layer = tile.layers['transportation'];
    if (!layer) return [];
    const walkways: Walkway[] = [];
    for (let i = 0; i < layer.length; i++) {
        const feature = layer.feature(i);
        // 2 is a line, 3 is an area
        if (feature.type !== 2 && feature.type !== 3) continue;
        if (!isWalkable(feature.properties)) continue;
        const steps = feature.properties['subclass'] === 'steps';
        const toGeo = (p: TilePoint) => tileToGeo(p, layer.extent, x, y, zoom);
        for (const line of feature.loadGeometry()) {
            // The whole edge of an area, for the test of what is inside it.
            // The tile has it only a little past its sides. Only the first
            // piece keeps it, so each path joins the edge once.
            let area = feature.type === 3 ? line.map(toGeo) : undefined;
            for (const piece of clipToTile(line, layer.extent)) {
                walkways.push({
                    points: piece.points.map(toGeo),
                    steps,
                    cut_start: piece.cut_start,
                    cut_end: piece.cut_end,
                    ...(area ? { area } : {}),
                });
                area = undefined;
            }
        }
    }
    return walkways;
}

/**
 * URL template and most detailed zoom of the tiles, kept once loaded. Each
 * load uses the signal of its caller, so one route that stops does not
 * stop another.
 */
let source: { url: string; zoom: number } | null = null;

async function tileSource(signal?: AbortSignal) {
    if (source) return source;
    const response = await fetch(WALKWAY_TILES_URL, { signal });
    if (!response.ok) throw new Error(`${response.status}`);
    const json: { tiles?: string[]; maxzoom?: number } = await response.json();
    const url = json.tiles?.[0];
    if (!url) throw new Error('No tiles');
    source = { url, zoom: Math.min(ZOOM, json.maxzoom ?? ZOOM) };
    return source;
}

/** Most bytes in one tile. A tile with walkways is about 150 kB. */
const MAX_TILE_BYTES = 4_000_000;

/**
 * Walkways in an area, read from the OpenFreeMap vector tiles. Answers no
 * walkways when the area needs more than `MAX_TILES` tiles. Fails when a
 * tile does not load or is larger than `MAX_TILE_BYTES`, as a network with
 * gaps gives wrong walks. The tile decoders load on first use.
 */
export async function loadWalkways(
    bounds: GeoBounds,
    signal?: AbortSignal,
): Promise<Walkway[]> {
    const { url, zoom } = await tileSource(signal);
    const tiles = tilesFor(bounds, zoom);
    if (!tiles) return [];
    const [{ VectorTile }, { PbfReader }, buffers] = await Promise.all([
        import('@mapbox/vector-tile'),
        import('pbf'),
        Promise.all(
            tiles.map(async ({ x, y }) => {
                const response = await fetch(
                    url
                        .replace('{z}', `${zoom}`)
                        .replace('{x}', `${x}`)
                        .replace('{y}', `${y}`),
                    { signal },
                );
                if (!response.ok) throw new Error(`${response.status}`);
                const buffer = await response.arrayBuffer();
                if (buffer.byteLength > MAX_TILE_BYTES) {
                    throw new Error('Tile too large');
                }
                return buffer;
            }),
        ),
    ]);
    signal?.throwIfAborted();
    return tiles.flatMap(({ x, y }, i) =>
        walkwaysFromTile(
            new VectorTile(new PbfReader(new Uint8Array(buffers[i]))),
            x,
            y,
            zoom,
        ),
    );
}
