import { campusRoute, MAX_OUTDOOR_M, withinWalk } from '../lib/campus';
import { geoDistance, GeoPosition, mapToGeo } from '../lib/geo';
import { OutdoorNetwork } from '../lib/outdoor';
import { NavBuilding, reverseRoute } from '../lib/route';
import { LevelNavData, MapPlacement } from '../lib/types';
import { levelFrom } from './fixtures';

// A ground floor 11 m by 3 m with an exit at each end, and a first floor
// joined by stairs at the left
function ground(geo?: MapPlacement): LevelNavData {
    const data = levelFrom(
        `
        ...........
        ...........
        ...........
        `,
        0,
        [
            { id: 'w', kind: 'exit', name: 'West door', col: 0, row: 1 },
            { id: 'e', kind: 'exit', name: 'East door', col: 10, row: 1 },
            { id: 's', kind: 'stairs', name: 'Stairs', col: 1, row: 1 },
        ],
    );
    return geo ? { ...data, geo } : data;
}
const FIRST = levelFrom(
    `
    ...........
    ...........
    ...........
    `,
    1,
    [{ id: 's', kind: 'stairs', name: 'Stairs', col: 1, row: 1 }],
);

/** Metres east of a place, as degrees of longitude there */
const east = (lat: number, metres: number) =>
    metres / (111_195 * Math.cos((lat * Math.PI) / 180));
const LAT = -27.47;
const A: MapPlacement = { lat: LAT, lng: 153, bearing: 0 };
// 100 m east of A
const B: MapPlacement = { lat: LAT, lng: 153 + east(LAT, 100), bearing: 0 };

const left = { x: 0.2, y: 0.5 };

describe('campusRoute', () => {
    it('leaves by the nearest exit, walks outside, and goes in by the nearest exit', () => {
        const from = new NavBuilding([
            { id: 'a0', data: ground(A) },
            { id: 'a1', data: FIRST },
        ]);
        const to = new NavBuilding([
            { id: 'b0', data: ground(B) },
            { id: 'b1', data: FIRST },
        ]);
        const route = campusRoute(
            from,
            { level_id: 'a1', position: left },
            to,
            { level_id: 'b1', position: left },
        )!;
        expect(route.legs.map((leg) => leg.level_id)).toEqual([
            'a1',
            'a0',
            'b0',
            'b1',
        ]);
        expect(route.transfers.map((item) => item.kind)).toEqual([
            'stairs',
            'outdoor',
            'stairs',
        ]);
        const outside = route.transfers[1];
        if (outside.kind !== 'outdoor') throw new Error('not outdoor');
        // B is to the east, so out of the east door and in by the west door
        expect(outside.name).toBe('East door');
        expect(outside.to_name).toBe('West door');
        expect(outside.from_level_id).toBe('a0');
        expect(outside.to_level_id).toBe('b0');
        expect(outside.distance_m).toBeCloseTo(90, 0);
        // Up the stairs in B, as the route in is the reverse of the route out
        const up = route.transfers[2];
        expect(up.kind === 'stairs' && up.floors).toBe(1);
        const walked = route.legs.reduce((sum, leg) => sum + leg.distance_m, 0);
        expect(route.distance_m).toBeCloseTo(walked + outside.distance_m, 6);
        expect(route.end_point).toBeNull();
        // The legs meet the walk outside at the doors
        const out_leg = route.legs[1];
        const exit = mapToGeo(
            out_leg.points[out_leg.points.length - 1],
            ground(),
            A,
        );
        expect(geoDistance(exit, outside.path[0])).toBeLessThan(0.01);
    });

    it('walks along the walkways of a network between the exits', () => {
        const from = new NavBuilding([{ id: 'a0', data: ground(A) }]);
        const to = new NavBuilding([{ id: 'b0', data: ground(B) }]);
        const door = (placement: MapPlacement, id: string) => {
            const data = ground(placement);
            const point = data.points.find((item) => item.id === id)!;
            return mapToGeo(point, data, placement);
        };
        const north = (p: GeoPosition) => ({ ...p, lat: p.lat + 20 / 111_195 });
        // A footpath 20 m north of the doors, from the east door of A to the
        // west door of B
        const east_a = door(A, 'e');
        const west_b = door(B, 'w');
        const network = OutdoorNetwork.fromWalkways([
            { points: [east_a, north(east_a), north(west_b), west_b] },
        ]);
        const start = { level_id: 'a0', position: left };
        const end = { level_id: 'b0', position: left };
        const route = campusRoute(from, start, to, end, {}, network)!;
        const outside = route.transfers[0];
        if (outside.kind !== 'outdoor') throw new Error('not outdoor');
        expect(outside.path).toEqual([
            east_a,
            north(east_a),
            north(west_b),
            west_b,
        ]);
        const across = geoDistance(east_a, west_b);
        expect(outside.distance_m).toBeCloseTo(across + 40, 1);

        // A network that does not join the exits walks in a straight line
        const apart = OutdoorNetwork.fromWalkways([]);
        const straight = campusRoute(from, start, to, end, {}, apart)!;
        const line = straight.transfers[0];
        expect(line.kind === 'outdoor' && line.path).toEqual([east_a, west_b]);
        expect(line.kind === 'outdoor' && line.straight).toBe(true);
        expect(outside.straight).toBeUndefined();
    });

    it('has no route without a placed exit, or past the longest walk outside', () => {
        const placed = new NavBuilding([{ id: 'a0', data: ground(A) }]);
        const unplaced = new NavBuilding([{ id: 'b0', data: ground() }]);
        const start = { level_id: 'a0', position: left };
        const end = { level_id: 'b0', position: left };
        expect(campusRoute(placed, start, unplaced, end)).toBeNull();

        const far = {
            ...B,
            lng: 153 + east(LAT, MAX_OUTDOOR_M + 100),
        };
        const distant = new NavBuilding([{ id: 'b0', data: ground(far) }]);
        expect(campusRoute(placed, start, distant, end)).toBeNull();
    });
});

describe('withinWalk', () => {
    const placed = (lng: number) =>
        new NavBuilding([{ id: 'x', data: ground({ ...A, lng }) }]);

    it('measures between the sides of the plans, not their centres', () => {
        const a = placed(153);
        expect(withinWalk(a, placed(153 + east(LAT, 100)))).toBe(true);
        // The centres are past `MAX_OUTDOOR_M`, but the plans are closer.
        // Each plan reaches 5.7 m from its centre, so only both together
        // cover the 8 m.
        const edge = placed(153 + east(LAT, MAX_OUTDOOR_M + 8));
        expect(withinWalk(a, edge)).toBe(true);
        const far = placed(153 + east(LAT, MAX_OUTDOOR_M + 100));
        expect(withinWalk(a, far)).toBe(false);
    });

    it('needs a level with a place in each building', () => {
        const unplaced = new NavBuilding([{ id: 'x', data: ground() }]);
        expect(withinWalk(placed(153), unplaced)).toBe(false);
        expect(withinWalk(unplaced, placed(153))).toBe(false);
    });
});

describe('reverseRoute', () => {
    it('walks the legs back and turns the transfers around', () => {
        const building = new NavBuilding([
            { id: 'a0', data: ground() },
            { id: 'a1', data: FIRST },
        ]);
        const route = building.route(
            { level_id: 'a1', position: left },
            { level_id: 'a0', position: { x: 0.9, y: 0.5 } },
        )!;
        const back = reverseRoute(route);
        expect(back.legs.map((leg) => leg.level_id)).toEqual(['a0', 'a1']);
        expect(back.legs[0].points[0]).toEqual(
            route.legs[1].points[route.legs[1].points.length - 1],
        );
        expect(back.transfers).toEqual([
            {
                kind: 'stairs',
                name: 'Stairs',
                from_level_id: 'a0',
                to_level_id: 'a1',
                floors: 1,
            },
        ]);
    });
});
