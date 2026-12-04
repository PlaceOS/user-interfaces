import type {
    LevelTransfer,
    NavPoint,
    NavPosition,
    Route,
} from '@placeos/wayfinding';

/** Turn of each level in the overview, in radians */
const TURN = (30 * Math.PI) / 180;
/** Height of a level on screen, against its depth, as seen from an angle */
const SQUASH = 0.5;
/** Space between levels, against the tallest level on screen */
const LEVEL_GAP = 0.8;
/** Space around the drawing, against its largest side */
const PAD = 0.04;

/** What the overview needs to know about a level */
export interface StackLevel {
    width_m: number;
    height_m: number;
    floor: number;
    /** Lifts and stairs, to place the levels a transfer passes */
    points?: readonly NavPoint[];
}

/** SVG matrix `[a, b, c, d, e, f]` from map fractions (0 to 1) to the drawing */
export type StackMatrix = readonly [
    number,
    number,
    number,
    number,
    number,
    number,
];

/** One leg of the route, on its level */
export interface StackPlate {
    /** Index of the leg in the route. Nothing for a level a lift or stairs passes. */
    leg: number | null;
    level_id: string;
    matrix: StackMatrix;
    /** Outline of the level, as SVG polygon points in the drawing */
    outline: string;
    /** Route on the level, as an SVG path in the drawing. Empty for a level passed. */
    line: string;
    /** Left corner of the level, where its name goes */
    corner: NavPosition;
}

/** Lift or stairs between two legs */
export interface StackLink {
    from: NavPosition;
    to: NavPosition;
    transfer: LevelTransfer;
}

/** A route over many levels, drawn as a stack of the levels it goes through */
export interface RouteStack {
    /** Lowest level first, so a higher level draws over a lower one */
    plates: StackPlate[];
    links: StackLink[];
    start: NavPosition;
    end: NavPosition;
    /** SVG view box of the drawing */
    view: { x: number; y: number; w: number; h: number };
}

/**
 * Lay out the levels of a route as a stack, seen from an angle. Each level
 * moves so that where the route leaves it is straight above or below where
 * the route arrives on the next, so the lifts and stairs are upright lines.
 * Levels go up in floor order. A lift or stairs that goes past levels
 * shows them too, faint and without a route; other floors leave no gap.
 * @returns Nothing for a route on one level, with a level not known, or
 * through more than one building
 */
export function routeStack(
    route: Route,
    levels: ReadonlyMap<string, StackLevel>,
): RouteStack | null {
    const { legs } = route;
    if (legs.length < 2) return null;
    // Levels of other buildings do not stack, the outdoor map shows them
    const transfers: LevelTransfer[] = [];
    for (const transfer of route.transfers) {
        if (transfer.kind === 'outdoor') return null;
        transfers.push(transfer);
    }
    const sizes: StackLevel[] = [];
    for (const leg of legs) {
        const size = levels.get(leg.level_id);
        if (!size || !leg.points.length) return null;
        sizes.push(size);
    }

    // Plan position of each level in metres, joined at the transfers
    const offsets: NavPosition[] = [{ x: 0, y: 0 }];
    for (let i = 1; i < legs.length; i++) {
        const leave = legs[i - 1].points[legs[i - 1].points.length - 1];
        const arrive = legs[i].points[0];
        offsets.push({
            x:
                offsets[i - 1].x +
                leave.x * sizes[i - 1].width_m -
                arrive.x * sizes[i].width_m,
            y:
                offsets[i - 1].y +
                leave.y * sizes[i - 1].height_m -
                arrive.y * sizes[i].height_m,
        });
    }

    // A level placed in the stack: a leg of the route, or a level passed
    interface Placed {
        level_id: string;
        size: StackLevel;
        offset: NavPosition;
        leg: number | null;
    }
    const placed: Placed[] = legs.map((leg, i) => ({
        level_id: leg.level_id,
        size: sizes[i],
        offset: offsets[i],
        leg: i,
    }));
    const on_route = new Set(legs.map((leg) => leg.level_id));
    for (let i = 0; i < legs.length - 1 && i < transfers.length; i++) {
        const transfer = transfers[i];
        const low = Math.min(sizes[i].floor, sizes[i + 1].floor);
        const high = Math.max(sizes[i].floor, sizes[i + 1].floor);
        if (high - low < 2) continue;
        // Where the transfer is, in the plan of the stack
        const leave = legs[i].points[legs[i].points.length - 1];
        const at = {
            x: offsets[i].x + leave.x * sizes[i].width_m,
            y: offsets[i].y + leave.y * sizes[i].height_m,
        };
        for (const [level_id, size] of levels) {
            if (size.floor <= low || size.floor >= high) continue;
            if (on_route.has(level_id)) continue;
            const point = size.points?.find(
                (p) => p.kind === transfer.kind && p.name === transfer.name,
            );
            // Only levels the lift or stairs stops at
            if (!point) continue;
            on_route.add(level_id);
            placed.push({
                level_id,
                size,
                offset: {
                    x: at.x - point.x * size.width_m,
                    y: at.y - point.y * size.height_m,
                },
                leg: null,
            });
        }
    }

    const cos = Math.cos(TURN);
    const sin = Math.sin(TURN);
    const tallest = Math.max(
        ...placed.map(
            ({ size }) => SQUASH * (size.width_m * sin + size.height_m * cos),
        ),
    );
    const floors = [...new Set(placed.map(({ size }) => size.floor))].sort(
        (a, b) => a - b,
    );
    const matrixOf = ({ size, offset }: Placed): StackMatrix => {
        const { x, y } = offset;
        const lift = floors.indexOf(size.floor) * tallest * LEVEL_GAP;
        return [
            size.width_m * cos,
            SQUASH * size.width_m * sin,
            -size.height_m * sin,
            SQUASH * size.height_m * cos,
            x * cos - y * sin,
            SQUASH * (x * sin + y * cos) - lift,
        ];
    };
    const matrices = placed.map(matrixOf);

    const all: NavPosition[] = [];
    const plates = placed.map((item, i): StackPlate => {
        const m = matrices[i];
        const corners = [
            { x: 0, y: 0 },
            { x: 1, y: 0 },
            { x: 1, y: 1 },
            { x: 0, y: 1 },
        ].map((p) => apply(m, p));
        all.push(...corners);
        const points = item.leg === null ? [] : legs[item.leg].points;
        return {
            leg: item.leg,
            level_id: item.level_id,
            matrix: m,
            outline: corners
                .map((p) => `${round(p.x)},${round(p.y)}`)
                .join(' '),
            line: points
                .map((p, j) => {
                    const at = apply(m, p);
                    return `${j ? 'L' : 'M'}${round(at.x)} ${round(at.y)}`;
                })
                .join(' '),
            corner: corners.reduce((a, b) => (b.x < a.x ? b : a)),
        };
    });

    const links = transfers
        .slice(0, legs.length - 1)
        .map((transfer, i): StackLink => {
            const leave = legs[i].points[legs[i].points.length - 1];
            return {
                from: apply(matrices[i], leave),
                to: apply(matrices[i + 1], legs[i + 1].points[0]),
                transfer,
            };
        });

    const min_x = Math.min(...all.map((p) => p.x));
    const max_x = Math.max(...all.map((p) => p.x));
    const min_y = Math.min(...all.map((p) => p.y));
    const max_y = Math.max(...all.map((p) => p.y));
    const pad = Math.max(max_x - min_x, max_y - min_y) * PAD;

    const first = legs[0].points[0];
    const last_leg = legs[legs.length - 1];
    return {
        plates: plates
            .map((plate, i) => ({ plate, floor: placed[i].size.floor }))
            .sort((a, b) => a.floor - b.floor)
            .map(({ plate }) => plate),
        links,
        start: apply(matrices[0], first),
        // Levels passed come after the legs in `matrices`
        end: apply(
            matrices[legs.length - 1],
            last_leg.points[last_leg.points.length - 1],
        ),
        view: {
            x: min_x - pad,
            y: min_y - pad,
            w: max_x - min_x + pad * 2,
            h: max_y - min_y + pad * 2,
        },
    };
}

function apply(m: StackMatrix, p: NavPosition): NavPosition {
    return {
        x: m[0] * p.x + m[2] * p.y + m[4],
        y: m[1] * p.x + m[3] * p.y + m[5],
    };
}

function round(value: number) {
    return Math.round(value * 1000) / 1000;
}
