import {
    isVideoWall,
    normaliseVideoWallLayout,
    resizeVideoWallCells,
    videoWallCells,
    videoWallDisplayCount,
    videoWallGrid,
    videoWallLayout,
    videoWallLayoutError,
} from '../../app/shared/video-wall.util';

describe('video wall layouts', () => {
    it('reads a blank layout as a single display', () => {
        for (const layout of [null, undefined, '', ' \n ']) {
            expect(videoWallDisplayCount(layout)).toBe(1);
            expect(isVideoWall({ sign_layout: layout })).toBe(false);
        }
        expect(isVideoWall(null)).toBe(false);
    });

    it('numbers the displays left to right, top to bottom', () => {
        const grid = videoWallGrid('111\n010\n111');

        expect(grid.rows).toBe(3);
        expect(grid.columns).toBe(3);
        expect(grid.displays).toBe(7);
        expect(grid.cells.map((cell) => cell.index)).toEqual([
            0, 1, 2, -1, 3, -1, 4, 5, 6,
        ]);
        expect(grid.cells[4]).toEqual({
            row: 1,
            column: 1,
            display: true,
            index: 3,
        });
    });

    it('normalises line ends and surrounding space as the server does', () => {
        expect(normaliseVideoWallLayout('\r\n11\r\n11\r\n')).toBe('11\n11');
        expect(videoWallDisplayCount('11\r\n11')).toBe(4);
    });

    it('checks layouts as the server does', () => {
        expect(videoWallLayoutError('11\n11')).toBe('');
        expect(videoWallLayoutError('')).toBe('');
        expect(videoWallLayoutError('12')).toBe('characters');
        expect(videoWallLayoutError('11\n1')).toBe('width');
        expect(videoWallLayoutError('00\n00')).toBe('empty');
        expect(videoWallLayoutError('1'.repeat(33))).toBe('size');
        expect(videoWallLayoutError(Array(33).fill('1').join('\n'))).toBe(
            'size',
        );
    });

    it('reads an invalid layout as a single display', () => {
        expect(videoWallGrid('11\n1').displays).toBe(1);
    });

    it('converts between layouts and cells', () => {
        const cells = videoWallCells('10\n01');

        expect(cells).toEqual([
            [true, false],
            [false, true],
        ]);
        expect(videoWallLayout(cells)).toBe('10\n01');
    });

    it('resizes cells within the allowed size, adding displays', () => {
        const cells = [[true, false]];

        expect(resizeVideoWallCells(cells, 2, 3)).toEqual([
            [true, false, true],
            [true, true, true],
        ]);
        expect(resizeVideoWallCells(cells, 0, 1)).toEqual([[true]]);
        const large = resizeVideoWallCells(cells, 50, 50);
        expect(large.length).toBe(32);
        expect(large[0].length).toBe(32);
    });
});
