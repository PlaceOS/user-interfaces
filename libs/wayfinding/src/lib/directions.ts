import { Route, RouteTransfer } from './route';
import { NavPosition } from './types';

/** Bends of less than this many degrees are not turns */
const STRAIGHT_DEG = 30;
const SLIGHT_DEG = 60;
const SHARP_DEG = 135;
/** Path wobbles smaller than this many metres are ignored */
const SIMPLIFY_M = 1.5;
/** Furthest a landmark can be from a turn, in metres */
const LANDMARK_M = 4;

export type TurnDirection =
    | 'slight-left'
    | 'left'
    | 'sharp-left'
    | 'slight-right'
    | 'right'
    | 'sharp-right';

/** A named place to mention in directions, such as a room */
export interface Landmark extends NavPosition {
    level_id: string;
    name: string;
}

interface StepBase {
    level_id: string;
    /** Where the step happens */
    position: NavPosition;
    /** Metres to walk after the step, before the next one */
    distance_m: number;
}

/** Start walking, at the start of the route or after leaving a lift or stairs */
export interface DepartStep extends StepBase {
    kind: 'depart';
}

export interface TurnStep extends StepBase {
    kind: 'turn';
    direction: TurnDirection;
    /** Named place beside the turn, when there is one */
    landmark: string | null;
}

/**
 * Take a lift or stairs to another level, or walk outside to another
 * building. A walk outside has its metres in `distance_m`.
 */
export interface TransferStep extends StepBase {
    kind: 'transfer';
    transfer: RouteTransfer;
}

export interface ArriveStep extends StepBase {
    kind: 'arrive';
}

export type DirectionStep = DepartStep | TurnStep | TransferStep | ArriveStep;

/** Map size in metres of each level, to measure distances and angles */
export type LevelSizes = ReadonlyMap<
    string,
    { width_m: number; height_m: number }
>;

type Metres = [number, number];

/**
 * Indices of the points to keep, without the points that bend the line less
 * than `tolerance` metres (Douglas-Peucker)
 */
function simplify(points: readonly Metres[], tolerance: number): number[] {
    if (points.length < 3) return points.map((_, i) => i);
    const keep = new Uint8Array(points.length);
    keep[0] = keep[points.length - 1] = 1;
    // Explicit stack. Each range splits into two smaller ones, so it ends.
    const stack: [number, number][] = [[0, points.length - 1]];
    while (stack.length) {
        const [first, last] = stack.pop() as [number, number];
        const [ax, ay] = points[first];
        const [bx, by] = points[last];
        const length = Math.hypot(bx - ax, by - ay) || 1;
        let furthest = -1;
        let furthest_d = tolerance;
        for (let i = first + 1; i < last; i++) {
            const [px, py] = points[i];
            const d =
                Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) /
                length;
            if (d > furthest_d) {
                furthest = i;
                furthest_d = d;
            }
        }
        if (furthest < 0) continue;
        keep[furthest] = 1;
        stack.push([first, furthest], [furthest, last]);
    }
    return points.flatMap((_, i) => (keep[i] ? [i] : []));
}

/** Direction of a turn from one heading to the next, or `null` for straight on */
export function turnDirection(
    a: readonly [number, number],
    b: readonly [number, number],
): TurnDirection | null {
    const angle =
        (Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) *
            180) /
        Math.PI;
    const size = Math.abs(angle);
    if (size < STRAIGHT_DEG) return null;
    // Map y points down, so a clockwise turn on screen is a right turn
    const side = angle > 0 ? 'right' : 'left';
    if (size < SLIGHT_DEG) return `slight-${side}`;
    if (size > SHARP_DEG) return `sharp-${side}`;
    return side;
}

function nearestLandmark(
    landmarks: readonly Landmark[],
    level_id: string,
    at: Metres,
    size: { width_m: number; height_m: number },
): string | null {
    let best: string | null = null;
    let best_m = LANDMARK_M;
    for (const item of landmarks) {
        if (item.level_id !== level_id || !item.name) continue;
        const distance = Math.hypot(
            item.x * size.width_m - at[0],
            item.y * size.height_m - at[1],
        );
        if (distance <= best_m) {
            best = item.name;
            best_m = distance;
        }
    }
    return best;
}

/**
 * Step by step directions for a route: where to start, each turn with a
 * nearby landmark, each lift or stairs, and the arrival.
 */
export function routeDirections(
    route: Route,
    sizes: LevelSizes,
    landmarks: readonly Landmark[] = [],
): DirectionStep[] {
    const steps: DirectionStep[] = [];
    route.legs.forEach((leg, index) => {
        const size = sizes.get(leg.level_id) || { width_m: 1, height_m: 1 };
        const toMetres = (p: NavPosition): Metres => [
            p.x * size.width_m,
            p.y * size.height_m,
        ];
        const toPosition = (p: Metres): NavPosition => ({
            x: p[0] / size.width_m,
            y: p[1] / size.height_m,
        });
        const line = leg.points.map(toMetres);
        // Metres walked to each point of the line
        const walked = [0];
        for (let i = 1; i < line.length; i++) {
            walked.push(
                walked[i - 1] +
                    Math.hypot(
                        line[i][0] - line[i - 1][0],
                        line[i][1] - line[i - 1][1],
                    ),
            );
        }
        const kept = simplify(line, SIMPLIFY_M);
        const points = kept.map((i) => line[i]);
        const segment = (i: number): Metres => [
            points[i + 1][0] - points[i][0],
            points[i + 1][1] - points[i][1],
        ];
        // Along the line, as the small bends that are not steps are walked too
        const length = (i: number) => walked[kept[i + 1]] - walked[kept[i]];

        let current: DirectionStep = {
            kind: 'depart',
            level_id: leg.level_id,
            position: toPosition(points[0]),
            distance_m: points.length > 1 ? length(0) : 0,
        };
        steps.push(current);
        for (let i = 1; i < points.length - 1; i++) {
            const direction = turnDirection(segment(i - 1), segment(i));
            if (!direction) {
                current.distance_m += length(i);
                continue;
            }
            current = {
                kind: 'turn',
                direction,
                landmark: nearestLandmark(
                    landmarks,
                    leg.level_id,
                    points[i],
                    size,
                ),
                level_id: leg.level_id,
                position: toPosition(points[i]),
                distance_m: length(i),
            };
            steps.push(current);
        }
        const end = toPosition(points[points.length - 1]);
        const transfer = route.transfers[index];
        steps.push(
            transfer
                ? {
                      kind: 'transfer',
                      transfer,
                      level_id: leg.level_id,
                      position: end,
                      distance_m:
                          transfer.kind === 'outdoor' ? transfer.distance_m : 0,
                  }
                : {
                      kind: 'arrive',
                      level_id: leg.level_id,
                      position: end,
                      distance_m: 0,
                  },
        );
    });
    return steps;
}
