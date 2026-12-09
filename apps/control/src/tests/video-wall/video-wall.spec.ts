import {
    placeWallWindows,
    VIDEO_WALL_MAX_WINDOWS,
    wallPresets,
} from '../../app/video-wall/video-wall';

describe('placeWallWindows', () => {
    it('should give window positions in percent of the wall size', () => {
        const windows = placeWallWindows({
            width: 4000,
            height: 2000,
            windows: {
                Out1: { top: 0, left: 1000, width: 2000, height: 500 },
                Out2: {
                    top: 500,
                    left: 0,
                    width: 1000,
                    height: 1500,
                    z_index: 3,
                },
            },
        });
        expect(windows).toEqual([
            { id: 'Out1', top: 0, left: 25, width: 50, height: 25, z_index: 0 },
            { id: 'Out2', top: 25, left: 0, width: 25, height: 75, z_index: 3 },
        ]);
    });

    it('should give no windows for a wall without a usable size', () => {
        const windows = { Out1: { top: 0, left: 0, width: 1, height: 1 } };
        expect(placeWallWindows(null)).toEqual([]);
        expect(placeWallWindows({ width: 0, height: 10, windows })).toEqual([]);
        expect(placeWallWindows({ width: 10, height: -1, windows })).toEqual(
            [],
        );
    });

    it('should limit the number of windows', () => {
        const windows = {};
        for (let i = 0; i < VIDEO_WALL_MAX_WINDOWS + 10; i++) {
            windows[`Out${i}`] = { top: 0, left: 0, width: 1, height: 1 };
        }
        expect(placeWallWindows({ width: 1, height: 1, windows })).toHaveLength(
            VIDEO_WALL_MAX_WINDOWS,
        );
    });
});

describe('wallPresets', () => {
    it('should list the presets, with the ID as the name when it has none', () => {
        expect(
            wallPresets({
                width: 1,
                height: 1,
                presets: { quad: 'Quad', single: '' },
            }),
        ).toEqual([
            { id: 'quad', name: 'Quad' },
            { id: 'single', name: 'single' },
        ]);
        expect(wallPresets(null)).toEqual([]);
    });
});
