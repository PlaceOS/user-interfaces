import { geoDistance, mapCorners, mapToGeo, parseLatLng } from '../lib/geo';
import { parseLevelNavData } from '../lib/types';
import { levelFrom } from './fixtures';

const SIZE = { width_m: 100, height_m: 50 };
const CENTRE = { lat: -27.47, lng: 153.02 };

describe('geo', () => {
    it('reads building locations, and leaves out ones that are not set', () => {
        expect(parseLatLng('-27.47, 153.02')).toEqual(CENTRE);
        expect(parseLatLng('0,0')).toBeNull();
        expect(parseLatLng('')).toBeNull();
        expect(parseLatLng('91,0')).toBeNull();
        expect(parseLatLng('a,b')).toBeNull();
    });

    it('measures metres along the earth', () => {
        const north = { lat: CENTRE.lat + 1, lng: CENTRE.lng };
        expect(geoDistance(CENTRE, north)).toBeCloseTo(111_195, -1);
    });

    it('places map positions by the centre and bearing of the map', () => {
        const north_up = { ...CENTRE, bearing: 0 };
        expect(mapToGeo({ x: 0.5, y: 0.5 }, SIZE, north_up)).toEqual(CENTRE);
        const right = mapToGeo({ x: 1, y: 0.5 }, SIZE, north_up);
        expect(right.lat).toBeCloseTo(CENTRE.lat, 9);
        expect(right.lng).toBeGreaterThan(CENTRE.lng);
        expect(geoDistance(CENTRE, right)).toBeCloseTo(50, 1);

        // With the top of the map to the east, the right side is to the south
        const east_up = { ...CENTRE, bearing: 90 };
        const top = mapToGeo({ x: 0.5, y: 0 }, SIZE, east_up);
        expect(top.lng).toBeGreaterThan(CENTRE.lng);
        expect(top.lat).toBeCloseTo(CENTRE.lat, 9);
        const side = mapToGeo({ x: 1, y: 0.5 }, SIZE, east_up);
        expect(side.lat).toBeLessThan(CENTRE.lat);
    });

    it('gives the corners of a map, clockwise from the top left', () => {
        const [tl, tr, br, bl] = mapCorners(SIZE, { ...CENTRE, bearing: 0 });
        expect(tl.lng).toBeLessThan(tr.lng);
        expect(tr.lat).toBeGreaterThan(br.lat);
        expect(geoDistance(tl, tr)).toBeCloseTo(100, 1);
        expect(geoDistance(tl, bl)).toBeCloseTo(50, 1);
    });

    it('keeps a usable placement of a level, and drops a bad one', () => {
        const data = levelFrom('...', 0);
        const geo = { ...CENTRE, bearing: 30 };
        expect(parseLevelNavData({ ...data, geo })?.geo).toEqual(geo);
        expect(
            parseLevelNavData({ ...data, geo: { lat: 'x', lng: 1 } })?.geo,
        ).toBeUndefined();
    });
});
