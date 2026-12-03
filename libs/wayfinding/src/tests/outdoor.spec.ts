import { GeoPosition } from '../lib/geo';
import { OutdoorNetwork, Walkway } from '../lib/outdoor';

const LAT = -27.47;
const LNG = 153;
/** A place a number of metres east and north of a fixed point */
const at = (east: number, north: number): GeoPosition => ({
    lat: LAT + north / 111_195,
    lng: LNG + east / (111_195 * Math.cos((LAT * Math.PI) / 180)),
});
const line = (...points: [number, number][]): Walkway => ({
    points: points.map(([x, y]) => at(x, y)),
});
const end = (x: number, y: number, cost = 0) => ({
    position: at(x, y),
    cost,
});

describe('OutdoorNetwork', () => {
    it('walks along lines that share a point, and snaps exits to the nearest line', () => {
        // An L of two lines that meet at (100, 0)
        const network = OutdoorNetwork.fromWalkways([
            line([0, 0], [100, 0]),
            line([100, 0], [100, 100]),
        ]);
        const walk = network.route([end(0, -10)], [end(110, 100)])!;
        expect(walk.distance_m).toBeCloseTo(10 + 100 + 100 + 10, 0);
        expect(walk.path[0]).toEqual(at(0, -10));
        expect(walk.path[walk.path.length - 1]).toEqual(at(110, 100));
    });

    it('picks the start and goal with the lowest total cost', () => {
        const network = OutdoorNetwork.fromWalkways([line([0, 0], [200, 0])]);
        // The nearer start costs more to reach
        const walk = network.route(
            [end(100, 0, 500), end(0, 0, 0)],
            [end(200, 0, 0)],
        )!;
        expect(walk.start).toBe(1);
        expect(walk.distance_m).toBeCloseTo(200, 0);
    });

    it('joins lines cut at a tile edge, and a path that stops short of a street', () => {
        const network = OutdoorNetwork.fromWalkways([
            // Cut at the edge of two tiles, with ends 1 m apart
            { points: [at(0, 0), at(100, 0)], cut_end: true },
            { points: [at(100.5, 0.5), at(200, 0)], cut_start: true },
            // A path that ends 0.5 m short of the line, with no shared point
            line([150, 100], [150, 0.5]),
        ]);
        const walk = network.route([end(0, 0)], [end(150, 100)])!;
        expect(walk.distance_m).toBeCloseTo(250, 0);
    });

    it('walks across an area to join the paths inside it', () => {
        const network = OutdoorNetwork.fromWalkways([
            // The edge of a square, 400 m wide
            {
                points: [
                    at(0, 0),
                    at(400, 0),
                    at(400, 400),
                    at(0, 400),
                    at(0, 0),
                ],
                area: true,
            },
            // A path inside that meets nothing, with its east end too far
            // from the edge for an exit there to snap to the edge
            line([40, 200], [200, 200]),
        ]);
        const walk = network.route([end(200, 200)], [end(0, 200)])!;
        // Along the path, then straight across from its nearest point
        expect(walk.distance_m).toBeCloseTo(160 + 40, 0);
    });

    it('goes around steps for a step free route', () => {
        const network = OutdoorNetwork.fromWalkways([
            { ...line([0, 0], [100, 0]), steps: true },
            line([0, 0], [0, 50], [100, 50], [100, 0]),
        ]);
        const starts = [end(0, 0)];
        const goals = [end(100, 0)];
        expect(network.route(starts, goals)!.distance_m).toBeCloseTo(100, 0);
        expect(
            network.route(starts, goals, { avoid_steps: true })!.distance_m,
        ).toBeCloseTo(200, 0);
    });

    it('walks along one line between exits that join it', () => {
        const network = OutdoorNetwork.fromWalkways([line([0, 0], [300, 0])]);
        const walk = network.route([end(100, 10)], [end(200, 10)])!;
        expect(walk.distance_m).toBeCloseTo(10 + 100 + 10, 0);
    });

    it('has no walk between exits off the network', () => {
        const empty = OutdoorNetwork.fromWalkways([]);
        expect(empty.route([end(0, 0)], [end(50, 0)])).toBeNull();
        const far = OutdoorNetwork.fromWalkways([line([0, 500], [100, 500])]);
        expect(far.route([end(0, 0)], [end(50, 0)])).toBeNull();
    });
});
