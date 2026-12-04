import { MapPlacement, NavPosition } from './types';

/** Mean radius of the earth in metres */
const EARTH_M = 6_371_008.8;
const RAD = Math.PI / 180;

/** A place on the earth, in degrees */
export interface GeoPosition {
    lat: number;
    lng: number;
}

/** Width and height in metres of a level map */
export interface MapSize {
    width_m: number;
    height_m: number;
}

/**
 * Read a building location, `"lat,lng"` in degrees. Answers `null` for a
 * location that is not set: empty, `0,0` or out of range.
 */
export function parseLatLng(
    text: string | null | undefined,
): GeoPosition | null {
    const parts = (text || '').split(',');
    if (parts.length !== 2) return null;
    const [lat, lng] = parts.map((part) => (part.trim() ? Number(part) : NaN));
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
    if (lat === 0 && lng === 0) return null;
    return { lat, lng };
}

/**
 * Place on the earth of a position on a level map. The map is flat, which
 * is exact enough over the size of a building.
 */
export function mapToGeo(
    position: NavPosition,
    size: MapSize,
    placement: MapPlacement,
): GeoPosition {
    // Metres right of and above the centre of the map
    const right = (position.x - 0.5) * size.width_m;
    const up = (0.5 - position.y) * size.height_m;
    const turn = placement.bearing * RAD;
    const east = right * Math.cos(turn) + up * Math.sin(turn);
    const north = up * Math.cos(turn) - right * Math.sin(turn);
    return {
        lat: placement.lat + north / EARTH_M / RAD,
        lng:
            placement.lng +
            east / (EARTH_M * Math.cos(placement.lat * RAD)) / RAD,
    };
}

/**
 * Corners of a level map on the earth: top left, top right, bottom right
 * and bottom left, as an image source of a map library wants them
 */
export function mapCorners(
    size: MapSize,
    placement: MapPlacement,
): [GeoPosition, GeoPosition, GeoPosition, GeoPosition] {
    const corner = (x: number, y: number) =>
        mapToGeo({ x, y }, size, placement);
    return [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)];
}

/** Metres between two places on the earth, along its surface */
export function geoDistance(a: GeoPosition, b: GeoPosition): number {
    const d_lat = (b.lat - a.lat) * RAD;
    const d_lng = (b.lng - a.lng) * RAD;
    const h =
        Math.sin(d_lat / 2) ** 2 +
        Math.cos(a.lat * RAD) *
            Math.cos(b.lat * RAD) *
            Math.sin(d_lng / 2) ** 2;
    return 2 * EARTH_M * Math.asin(Math.min(1, Math.sqrt(h)));
}
