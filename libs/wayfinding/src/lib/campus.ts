import { geoDistance, GeoPosition, mapToGeo } from './geo';
import { OutdoorNetwork } from './outdoor';
import {
    NavBuilding,
    OutdoorTransfer,
    reverseRoute,
    Route,
    RouteEnd,
    RouteOptions,
} from './route';
import { NavPoint } from './types';

/** Most exits of each building that a route between buildings compares */
export const MAX_CAMPUS_EXITS = 16;
/**
 * Furthest apart two exits can be in a straight line for a walk between
 * them, in metres. A walk along the walkways can be longer.
 */
export const MAX_OUTDOOR_M = 3000;

/**
 * Whether two buildings can be near enough for a walk between them: a level
 * of each, with a place on the earth, has a part at most `MAX_OUTDOOR_M`
 * from a part of the other. Exits are on the plans, so when this is false,
 * `campusRoute` has no route. Use it before loading the walkways.
 */
export function withinWalk(a: NavBuilding, b: NavBuilding): boolean {
    /** Centre and half the diagonal of each plan with a place */
    const plans = (building: NavBuilding) =>
        building.levels.flatMap(({ data }) =>
            data.geo
                ? [
                      {
                          geo: data.geo,
                          r: Math.hypot(data.width_m, data.height_m) / 2,
                      },
                  ]
                : [],
        );
    const others = plans(b);
    return plans(a).some((one) =>
        others.some(
            (other) =>
                geoDistance(one.geo, other.geo) - one.r - other.r <=
                MAX_OUTDOOR_M,
        ),
    );
}

/** Route from a place in a building to one of its exits */
interface ExitRoute {
    route: Route;
    exit: NavPoint;
    level_id: string;
    geo: GeoPosition;
}

/**
 * Routes from a place to the nearest exits of its building, in one search.
 * Only exits on a level with a place on the earth count.
 */
function exitRoutes(
    building: NavBuilding,
    from: RouteEnd,
    options: RouteOptions,
): ExitRoute[] {
    const routes = building.routesToNearest(
        from,
        (point, level) => point.kind === 'exit' && !!level.data.geo,
        options,
        MAX_CAMPUS_EXITS,
    );
    return routes.flatMap((route) => {
        const exit = route.end_point;
        const level_id = route.legs[route.legs.length - 1]?.level_id || '';
        const data = building.level(level_id)?.data;
        if (!exit || !data?.geo) return [];
        return [{ route, exit, level_id, geo: mapToGeo(exit, data, data.geo) }];
    });
}

/**
 * Route between places in two buildings: out of the first by an exit, a
 * walk outside, and in to the second by an exit. The pair of exits with the
 * shortest walk in all wins. Only exits on levels with a place on the earth
 * (`LevelNavData.geo`) count.
 * The walk outside follows the walkways of `network` when it has one. Else
 * it is a straight line.
 * Answers `null` when a building has no exit that can be reached, or each
 * walk outside is longer than `MAX_OUTDOOR_M` in a straight line.
 */
export function campusRoute(
    from_building: NavBuilding,
    from: RouteEnd,
    to_building: NavBuilding,
    to: RouteEnd,
    options: RouteOptions = {},
    network: OutdoorNetwork | null = null,
): Route | null {
    const outs = exitRoutes(from_building, from, options);
    if (!outs.length) return null;
    // Routes from the place to the exits, which reverse to the routes in
    const ins = exitRoutes(to_building, to, options);
    const along = network && walkAlong(network, outs, ins, options);
    const walk = along || straightWalk(outs, ins);
    if (!walk) return null;
    const { out, path, outside_m } = walk;
    const inward = reverseRoute(walk.in.route);
    const transfer: OutdoorTransfer = {
        kind: 'outdoor',
        name: out.exit.name,
        to_name: walk.in.exit.name,
        from_level_id: out.level_id,
        to_level_id: walk.in.level_id,
        path,
        distance_m: outside_m,
        ...(along ? {} : { straight: true }),
    };
    return {
        legs: [...out.route.legs, ...inward.legs],
        transfers: [...out.route.transfers, transfer, ...inward.transfers],
        distance_m: out.route.distance_m + outside_m + walk.in.route.distance_m,
        end_point: null,
    };
}

interface Walk {
    out: ExitRoute;
    in: ExitRoute;
    path: GeoPosition[];
    outside_m: number;
}

/** Best pair of exits with a straight walk between them */
function straightWalk(outs: ExitRoute[], ins: ExitRoute[]): Walk | null {
    let best: Walk | null = null;
    let best_m = Infinity;
    for (const out of outs) {
        for (const into of ins) {
            const outside_m = geoDistance(out.geo, into.geo);
            if (outside_m > MAX_OUTDOOR_M) continue;
            const total =
                out.route.distance_m + outside_m + into.route.distance_m;
            if (total < best_m) {
                best = { out, in: into, path: [out.geo, into.geo], outside_m };
                best_m = total;
            }
        }
    }
    return best;
}

/**
 * Best pair of exits with a walk along the walkways between them, in one
 * search, or `null` when the walkways do not join them
 */
function walkAlong(
    network: OutdoorNetwork,
    outs: ExitRoute[],
    ins: ExitRoute[],
    options: RouteOptions,
): Walk | null {
    // Only exits within reach of an exit of the other building
    const near = (exit: ExitRoute, others: ExitRoute[]) =>
        others.some(
            (other) => geoDistance(exit.geo, other.geo) <= MAX_OUTDOOR_M,
        );
    const starts = outs.filter((out) => near(out, ins));
    const goals = ins.filter((into) => near(into, outs));
    const walk = network.route(
        starts.map((out) => ({
            position: out.geo,
            cost: out.route.distance_m,
        })),
        goals.map((into) => ({
            position: into.geo,
            cost: into.route.distance_m,
        })),
        { avoid_steps: options.avoid_stairs },
    );
    if (!walk) return null;
    return {
        out: starts[walk.start],
        in: goals[walk.goal],
        path: walk.path,
        outside_m: walk.distance_m,
    };
}
