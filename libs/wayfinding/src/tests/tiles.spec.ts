import type { VectorTile } from '@mapbox/vector-tile';
import { PbfWriter } from 'pbf';

import { OutdoorNetwork } from '../lib/outdoor';
import {
    clipToTile,
    isWalkable,
    loadWalkways,
    MAX_TILES,
    tilesFor,
    walkwaysFromTile,
} from '../lib/tiles';

/** A decoded tile with a `transportation` layer of these features */
function fakeTile(
    features: {
        type: number;
        properties: Record<string, unknown>;
        geometry: { x: number; y: number }[][];
    }[],
): VectorTile {
    return {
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
}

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

    it('finds the tiles of an area, row by row, up to a limit', () => {
        // Tile 15156, 9493 at zoom 14 covers longitudes 153.0176 to
        // 153.0396 and latitudes -27.4693 to -27.4888, in Brisbane
        expect(
            tilesFor({
                west: 153.02,
                south: -27.48,
                east: 153.03,
                north: -27.47,
            }),
        ).toEqual([{ x: 15156, y: 9493 }]);
        // Across its west and south edges
        expect(
            tilesFor({
                west: 153.017,
                south: -27.49,
                east: 153.018,
                north: -27.488,
            }),
        ).toEqual([
            { x: 15155, y: 9493 },
            { x: 15156, y: 9493 },
            { x: 15155, y: 9494 },
            { x: 15156, y: 9494 },
        ]);
        // 4 by 4 tiles is the limit, and one more column is past it
        const area = { west: 153, south: -27.53, east: 153.07, north: -27.47 };
        expect(tilesFor(area)?.length).toBe(MAX_TILES);
        expect(tilesFor({ ...area, east: 153.09 })).toBeNull();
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
        // The tile at zoom 1 whose top left is 0, 0
        const walkways = walkwaysFromTile(fakeTile(features), 1, 0, 1);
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

    it('joins a path that ends in an area that a tile edge cuts', () => {
        // A square from x 3800 to 4200 that the east edge of the tile cuts.
        // Its ring starts inside the tile, so the tile cuts it in two.
        const plaza = [
            { x: 3900, y: 1000 },
            { x: 4200, y: 1000 },
            { x: 4200, y: 1400 },
            { x: 3800, y: 1400 },
            { x: 3800, y: 1000 },
            { x: 3900, y: 1000 },
        ];
        // A path from the west that ends inside the square, near its east
        // edge, and does not share a point with it
        const path = [
            { x: 2000, y: 600 },
            { x: 4050, y: 600 },
            { x: 4050, y: 1050 },
        ];
        const tile = fakeTile([
            { type: 3, properties: { class: 'pedestrian' }, geometry: [plaza] },
            { type: 2, properties: { class: 'path' }, geometry: [path] },
        ]);
        // A tile at the equator, where a unit of the tile is about 0.6 m
        const network = OutdoorNetwork.fromWalkways(
            walkwaysFromTile(tile, 8192, 8192, 14),
        );
        const unit = 360 / 2 ** 14 / 4096;
        const place = (x: number, y: number) => ({
            position: { lat: -y * unit, lng: x * unit },
            cost: 0,
        });
        // From the west end of the path to the west edge of the square
        const walk = network.route([place(2000, 600)], [place(3790, 1200)]);
        // Along the path, to the edge, and along the edge
        expect(walk?.distance_m).toBeCloseTo(
            (2050 + 450 + 50 + 250 + 200 + 10) * unit * 111_195,
            -1,
        );
    });

    describe('loadWalkways', () => {
        // About 10 m square in Brisbane, in one tile
        const bounds = {
            west: 153.02,
            south: -27.47,
            east: 153.0201,
            north: -27.4699,
        };
        const [tile] = tilesFor(bounds)!;
        const tile_url = `https://tiles.test/14/${tile.x}/${tile.y}.pbf`;

        /** Answer the TileJSON, and the tile with `answer` */
        function useTiles(answer: () => Response) {
            const fetch = vi.fn(async (url: string) =>
                url === tile_url
                    ? answer()
                    : Response.json({
                          tiles: ['https://tiles.test/{z}/{x}/{y}.pbf'],
                          maxzoom: 14,
                      }),
            );
            vi.stubGlobal('fetch', fetch);
            return fetch;
        }

        afterEach(() => vi.unstubAllGlobals());

        it('reads the walkways of the tiles of an area', async () => {
            const fetch = useTiles(() => new Response(footpathTile()));
            const walkways = await loadWalkways(bounds);
            expect(fetch).toHaveBeenCalledWith(tile_url, expect.anything());
            expect(walkways.length).toBe(1);
            // The footpath goes from (100, 100) to (200, 100) in the tile
            const lng = (x: number) =>
                ((tile.x + x / 4096) / 2 ** 14) * 360 - 180;
            const [a, b] = walkways[0].points;
            expect(a.lng).toBeCloseTo(lng(100), 9);
            expect(b.lng).toBeCloseTo(lng(200), 9);
            expect(a.lat).toBeCloseTo(b.lat, 12);
        });

        it('fails when a tile does not load, or is too large', async () => {
            useTiles(() => new Response(null, { status: 503 }));
            await expect(loadWalkways(bounds)).rejects.toThrow('503');
            useTiles(() => new Response(new Uint8Array(4_000_001)));
            await expect(loadWalkways(bounds)).rejects.toThrow(
                'Tile too large',
            );
        });

        it('loads no tiles for an area that needs too many', async () => {
            const fetch = useTiles(() => new Response(footpathTile()));
            const area = { west: 152, south: -28, east: 154, north: -27 };
            expect(await loadWalkways(area)).toEqual([]);
            const urls = fetch.mock.calls.map(([url]) => url);
            expect(urls.filter((url) => url.endsWith('.pbf'))).toEqual([]);
        });
    });
});

/** A vector tile with one footpath in its `transportation` layer */
function footpathTile(): Uint8Array<ArrayBuffer> {
    const zigzag = (n: number) => (n << 1) ^ (n >> 31);
    const pbf = new PbfWriter();
    pbf.writeMessage(
        3,
        (_: unknown, layer: PbfWriter) => {
            layer.writeVarintField(15, 2);
            layer.writeStringField(1, 'transportation');
            layer.writeMessage(
                2,
                (__: unknown, feature: PbfWriter) => {
                    feature.writePackedVarint(2, [0, 0]);
                    feature.writeVarintField(3, 2);
                    // Move to (100, 100), then a line 100 to the right
                    feature.writePackedVarint(4, [
                        9,
                        zigzag(100),
                        zigzag(100),
                        10,
                        zigzag(100),
                        zigzag(0),
                    ]);
                },
                null,
            );
            layer.writeStringField(3, 'class');
            layer.writeMessage(
                4,
                (__: unknown, value: PbfWriter) =>
                    value.writeStringField(1, 'path'),
                null,
            );
            layer.writeVarintField(5, 4096);
        },
        null,
    );
    return new Uint8Array(pbf.finish());
}
