/** Name of the zone metadata entry that holds the wayfinding data of a level */
export const WAYFINDING_METADATA = 'wayfinding';

export const WAYFINDING_VERSION = 1;

/** Largest number of cells along one side of a grid */
export const MAX_GRID_SIDE = 1024;
/** Largest number of points on one level */
export const MAX_POINTS = 256;
/** Longest name of a point */
export const MAX_NAME_LENGTH = 64;
/** Furthest a route start, end or point can be from a walkable cell, in metres */
export const SNAP_M = 5;

/** Map coordinates as fractions of the map width and height, from 0 to 1 */
export interface NavPosition {
    x: number;
    y: number;
}

/** Place of the centre of a level map on the earth */
export interface MapPlacement {
    /** Latitude of the centre of the map, in degrees */
    lat: number;
    /** Longitude of the centre of the map, in degrees */
    lng: number;
    /** Degrees clockwise from north that the top of the map points to */
    bearing: number;
}

export const POINT_KINDS = ['exit', 'fire-exit', 'lift', 'stairs'] as const;
export type NavPointKind = (typeof POINT_KINDS)[number];

/** Kinds that join levels. Points of the same kind and name join. */
export const CONNECTOR_KINDS: ReadonlySet<NavPointKind> = new Set([
    'lift',
    'stairs',
]);

/** An exit, or a lift or stairs that joins this level to others */
export interface NavPoint extends NavPosition {
    id: string;
    kind: NavPointKind;
    /**
     * Shown in directions. Lifts and stairs with the same name on two levels
     * of a building are joined.
     */
    name: string;
}

/** Wayfinding data of one level, as saved in its zone metadata */
export interface LevelNavData {
    version: typeof WAYFINDING_VERSION;
    /** Storey, used to order levels. 0 is the ground floor, below it is negative */
    floor: number;
    /** Width of the map in metres */
    width_m: number;
    /** Height of the map in metres */
    height_m: number;
    cols: number;
    rows: number;
    /** Run lengths of the grid, row by row, from a blocked run. See `encodeCells` */
    cells: string;
    points: NavPoint[];
    /**
     * URL of the map that the grid was made from. Apps leave out a level
     * whose map changed after the grid was made, as walls and exits can
     * have moved. Only making the grid again changes it.
     */
    map_id?: string;
    /**
     * Place of the map on the earth. Routes between buildings go out by the
     * exits of levels that have a place. Without it, apps use the location
     * of the building, with the top of the map to the north.
     */
    geo?: MapPlacement;
}

export function isPointKind(value: unknown): value is NavPointKind {
    return POINT_KINDS.includes(value as NavPointKind);
}

function finite(value: unknown, min: number, max: number): number | null {
    return typeof value === 'number' &&
        Number.isFinite(value) &&
        value >= min &&
        value <= max
        ? value
        : null;
}

/** Check a map placement. Answers `null` when it is not usable. */
export function parsePlacement(value: unknown): MapPlacement | null {
    if (!value || typeof value !== 'object') return null;
    const item = value as Record<string, unknown>;
    const lat = finite(item['lat'], -90, 90);
    const lng = finite(item['lng'], -180, 180);
    const bearing = finite(item['bearing'] ?? 0, -360, 360);
    if (lat === null || lng === null || bearing === null) return null;
    return { lat, lng, bearing };
}

function parsePoint(value: unknown): NavPoint | null {
    if (!value || typeof value !== 'object') return null;
    const item = value as Record<string, unknown>;
    const x = finite(item['x'], 0, 1);
    const y = finite(item['y'], 0, 1);
    const { kind, id, name } = item;
    if (
        x === null ||
        y === null ||
        !isPointKind(kind) ||
        typeof id !== 'string' ||
        typeof name !== 'string'
    ) {
        return null;
    }
    return {
        id: id.slice(0, MAX_NAME_LENGTH),
        kind,
        name: name.trim().slice(0, MAX_NAME_LENGTH),
        x,
        y,
    };
}

/**
 * Check data read from zone metadata. Answers `null` when it is not usable
 * wayfinding data, so a bad save cannot break the apps that read it.
 */
export function parseLevelNavData(value: unknown): LevelNavData | null {
    if (!value || typeof value !== 'object') return null;
    const data = value as Record<string, unknown>;
    if (data['version'] !== WAYFINDING_VERSION) return null;
    const cols = finite(data['cols'], 1, MAX_GRID_SIDE);
    const rows = finite(data['rows'], 1, MAX_GRID_SIDE);
    const width_m = finite(data['width_m'], 0.01, 1e5);
    const height_m = finite(data['height_m'], 0.01, 1e5);
    const floor = finite(data['floor'], -1000, 1000);
    if (
        cols === null ||
        rows === null ||
        width_m === null ||
        height_m === null ||
        floor === null ||
        !Number.isInteger(cols) ||
        !Number.isInteger(rows) ||
        typeof data['cells'] !== 'string'
    ) {
        return null;
    }
    const geo = parsePlacement(data['geo']);
    const points = Array.isArray(data['points'])
        ? data['points']
              .slice(0, MAX_POINTS)
              .map(parsePoint)
              .filter((point): point is NavPoint => !!point)
        : [];
    return {
        version: WAYFINDING_VERSION,
        floor: Math.round(floor),
        width_m,
        height_m,
        cols,
        rows,
        cells: data['cells'],
        points,
        ...(typeof data['map_id'] === 'string'
            ? { map_id: data['map_id'] }
            : {}),
        ...(geo ? { geo } : {}),
    };
}
