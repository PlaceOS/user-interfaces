import {
    detectMap3D,
    DetectOptions,
    effectiveAnnotation,
    LINEAR_KINDS,
    Map3DKind,
    mapUnit,
    parseMap,
    ViewBox,
} from '@placeos/map-3d';
import { MapPoint, NavBlocker } from '@placeos/wayfinding';

/** Kinds people cannot walk through. Seats move, so they do not block. */
const BLOCKING_KINDS: ReadonlySet<Map3DKind> = new Set([
    'wall',
    'glass',
    'partition',
    'desk',
    'furniture',
]);

/** What a map holds for making its wayfinding grid */
export interface WayfindingMap {
    view_box: ViewBox;
    /** SVG user units per metre, from the 3D view or worked out by detection */
    unit: number;
    blockers: NavBlocker[];
}

/**
 * Read the walls and furniture of a map. A map with a 3D view uses its
 * annotations, others are detected as for a conversion to 3D.
 * @param blocked_ids Elements people do not walk across, such as parking
 * bays, where cars stand. Routes go around them.
 */
export function readWayfindingMap(
    svg_text: string,
    options: DetectOptions = {},
    blocked_ids: readonly string[] = [],
): WayfindingMap {
    const blocked = new Set(blocked_ids);
    const map = parseMap(svg_text);
    let unit = mapUnit(map.svg);
    if (!unit) unit = detectMap3D(map, options).unit;
    const blockers: NavBlocker[] = [];
    for (const shape of map.shapes) {
        const id = shape.element.closest('[id]')?.getAttribute('id') || '';
        if (blocked.has(id)) {
            for (const polygon of shape.polygons) {
                blockers.push({
                    rings: [polygon.outer, ...polygon.holes] as MapPoint[][],
                    lines: [],
                    width: 0,
                });
            }
            continue;
        }
        const kind = effectiveAnnotation(shape.element)?.kind;
        if (!kind || !BLOCKING_KINDS.has(kind)) continue;
        const filled = shape.has_fill || !LINEAR_KINDS.has(kind);
        const lines = shape.subpaths.map((sub) =>
            sub.closed ? [...sub.points, sub.points[0]] : sub.points,
        );
        if (filled && shape.polygons.length) {
            for (const polygon of shape.polygons) {
                blockers.push({
                    rings: [polygon.outer, ...polygon.holes] as MapPoint[][],
                    lines: [],
                    width: 0,
                });
            }
        }
        if (shape.has_stroke || !filled || !shape.polygons.length) {
            blockers.push({
                rings: [],
                lines: lines as MapPoint[][],
                width: shape.stroke_width,
            });
        }
    }
    return { view_box: map.view_box, unit, blockers };
}

/** Storey of a level, read from the number in its name, or 0 */
export function guessFloor(name: string): number {
    const lower = name.toLowerCase();
    if (/\b(ground|lobby)\b|^g$|\bg\b/.test(lower)) return 0;
    const basement = /\b(basement|b)\s*(\d+)/.exec(lower);
    if (basement) return -parseInt(basement[2], 10);
    const number = /-?\d+/.exec(lower);
    return number ? parseInt(number[0], 10) : 0;
}
