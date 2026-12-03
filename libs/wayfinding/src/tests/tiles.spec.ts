import type { VectorTile } from '@mapbox/vector-tile';

import {
    clipToTile,
    isWalkable,
    MAX_TILES,
    tilesFor,
    walkwaysFromTile,
} from '../lib/tiles';

describe('tiles', () => {
    it('knows which features people walk along', () => {
        expect(isWalkable({ class: 'path', subclass: 'footway' })).toBe(true);
        expect(isWalkable({ class: 'minor' })).toBe(true);
        expect(isWalkable({ class: 'motorway' })).toBe(false);
        expect(isWalkable({ class: 'rail' })).toBe(false);
        expect(isWalkable({ class: 'primary', ramp: 1 })).toBe(false);
        expect(isWalkable({ class: 'path', foot: 'no' })).toBe(false);
        expect(isWalkable({ class: 'service', access: 'no' })).toBe(false);
        expect(
            isWalkable({ class: 'service', access: 'no', foot: 'yes' }),
        ).toBe(true);
    });

    it('finds the tiles of an area, up to a limit', () => {
        // About 1 km square in Brisbane, at zoom 14
        const tiles = tilesFor({
            west: 153.02,
            south: -27.475,
            east: 153.03,
            north: -27.465,
        })!;
        expect(tiles.length).toBeGreaterThan(0);
        expect(tiles.length).toBeLessThanOrEqual(MAX_TILES);
        expect(
            tilesFor({ west: 152, south: -28, east: 154, north: -27 }),
        ).toBeNull();
    });

    it('cuts lines at the tile edges, and marks the cut ends', () => {
        const pieces = clipToTile(
            [
                { x: -10, y: 50 },
                { x: 50, y: 50 },
                { x: 50, y: 150 },
                { x: 50, y: 90 },
            ],
            100,
        );
        expect(pieces).toEqual([
            {
                points: [
                    { x: 0, y: 50 },
                    { x: 50, y: 50 },
                    { x: 50, y: 100 },
                ],
                cut_start: true,
                cut_end: true,
            },
            {
                points: [
                    { x: 50, y: 100 },
                    { x: 50, y: 90 },
                ],
                cut_start: true,
                cut_end: false,
            },
        ]);
    });

    it('reads walkways from a tile, with steps and areas', () => {
        const features = [
            {
                type: 2,
                properties: { class: 'path', subclass: 'steps' },
                geometry: [
                    [
                        { x: 0, y: 0 },
                        { x: 4096, y: 4096 },
                    ],
                ],
            },
            {
                type: 3,
                properties: { class: 'path', subclass: 'pedestrian' },
                geometry: [
                    [
                        { x: 10, y: 10 },
                        { x: 20, y: 10 },
                        { x: 10, y: 10 },
                    ],
                ],
            },
            {
                type: 2,
                properties: { class: 'motorway' },
                geometry: [
                    [
                        { x: 0, y: 0 },
                        { x: 10, y: 0 },
                    ],
                ],
            },
        ];
        const tile = {
            layers: {
                transportation: {
                    length: features.length,
                    extent: 4096,
                    feature: (i: number) => ({
                        ...features[i],
                        loadGeometry: () => features[i].geometry,
                    }),
                },
            },
        } as unknown as VectorTile;
        // The tile at zoom 1 whose top left is 0, 0
        const walkways = walkwaysFromTile(tile, 1, 0, 1);
        expect(walkways.map((item) => [!!item.steps, !!item.area])).toEqual([
            [true, false],
            [false, true],
        ]);
        const [steps] = walkways;
        expect(steps.points[0].lng).toBeCloseTo(0, 9);
        expect(steps.points[0].lat).toBeCloseTo(85.0511, 3);
        expect(steps.points[1].lng).toBeCloseTo(180, 9);
        expect(steps.points[1].lat).toBeCloseTo(0, 9);
    });
});
