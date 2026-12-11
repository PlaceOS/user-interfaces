import { setAnnotation } from '../lib/annotations';
import { parseMap } from '../lib/shapes';
import {
    cellGroups,
    convexHull,
    coveredRuns,
    elementAt,
    flatDistance,
    flattenedView,
    multisampled,
    nearestDrawn,
    panCentre,
    renderPixelRatio,
    shapeContains,
    strokeWidth,
    textureKey,
    turnAbout,
    turnTarget,
    ViewMotion,
} from '../lib/viewer';

describe('coveredRuns', () => {
    /** An image of the size given, with opaque pixels at the points given */
    function image(width: number, height: number, points: [number, number][]) {
        const pixels = new Uint8ClampedArray(width * height * 4);
        for (const [x, y] of points) pixels[(y * width + x) * 4 + 3] = 255;
        return pixels;
    }

    it('covers nothing in an empty image', () => {
        expect(coveredRuns(image(40, 40, []), 40, 40, 4, 4)).toEqual([]);
    });

    it('covers the cell of a pixel and the cells around it, as runs', () => {
        // 10 px cells: the pixel at 25, 15 is in column 2, row 1
        const runs = coveredRuns(image(40, 40, [[25, 15]]), 40, 40, 4, 4);
        expect(runs).toEqual([
            [0, 1, 3],
            [1, 1, 3],
            [2, 1, 3],
        ]);
    });

    it('finds a single faint pixel, as thin text has', () => {
        const pixels = image(400, 400, []);
        pixels[(399 * 400 + 0) * 4 + 3] = 1;
        const runs = coveredRuns(pixels, 400, 400, 4, 4);
        expect(runs).toEqual([
            [2, 0, 1],
            [3, 0, 1],
        ]);
    });
});

describe('cellGroups', () => {
    /** A grid with the cells given covered */
    function grid(columns: number, rows: number, cells: [number, number][]) {
        const pixels = new Uint8Array(columns * rows * 4);
        for (const [column, row] of cells) {
            pixels[(row * columns + column) * 4 + 3] = 255;
        }
        return pixels;
    }

    it('finds no group in an empty grid', () => {
        expect(cellGroups(grid(10, 10, []), 10, 10, 2).boxes).toEqual([]);
    });

    it('joins marks within reach, such as the lines of a label', () => {
        // Two lines one row apart, and a label far from them
        const pixels = grid(20, 10, [
            [2, 2],
            [3, 2],
            [4, 2],
            [2, 4],
            [3, 4],
            [15, 8],
        ]);
        const { boxes, membership } = cellGroups(pixels, 20, 10, 2);
        expect(boxes).toEqual([
            [2, 2, 4, 4],
            [15, 8, 15, 8],
        ]);
        expect(membership[4 * 20 + 2]).toBe(0);
        expect(membership[8 * 20 + 15]).toBe(1);
        expect(membership[0]).toBe(-1);
    });

    it('gives each cell of an L the group, around a label inside its box', () => {
        // An L whose box holds a separate mark, which keeps its own group
        const pixels = grid(10, 10, [
            [0, 0],
            [0, 1],
            [0, 2],
            [0, 3],
            [1, 3],
            [2, 3],
            [3, 3],
            [3, 0],
        ]);
        const { boxes, membership } = cellGroups(pixels, 10, 10, 1);
        expect(boxes).toEqual([
            [0, 0, 3, 3],
            [3, 0, 3, 0],
        ]);
        expect(membership[0 * 10 + 3]).toBe(1);
        expect(membership[3 * 10 + 3]).toBe(0);
    });

    it('joins cells up to the reach apart, and no further, both ways', () => {
        for (const reach of [1, 2, 3, 4]) {
            for (const [dx, dy] of [
                [1, 0],
                [0, 1],
            ]) {
                const at = (d: number) =>
                    grid(12, 12, [
                        [0, 0],
                        [dx * d, dy * d],
                    ]);
                expect(cellGroups(at(reach), 12, 12, reach).boxes).toHaveLength(
                    1,
                );
                expect(
                    cellGroups(at(reach + 1), 12, 12, reach).boxes,
                ).toHaveLength(2);
            }
        }
    });

    it('takes the same time whatever the reach', () => {
        // A full 512 by 512 grid at a reach of 64 cells
        const pixels = new Uint8Array(512 * 512 * 4).fill(255);
        const start = performance.now();
        const { boxes } = cellGroups(pixels, 512, 512, 64);
        expect(boxes).toEqual([[0, 0, 511, 511]]);
        expect(performance.now() - start).toBeLessThan(1000);
    });

    it('keeps marks further apart than the reach in their own groups', () => {
        const pixels = grid(20, 4, [
            [1, 1],
            [5, 1],
        ]);
        expect(cellGroups(pixels, 20, 4, 3).boxes).toEqual([
            [1, 1, 1, 1],
            [5, 1, 5, 1],
        ]);
        expect(cellGroups(pixels, 20, 4, 4).boxes).toEqual([[1, 1, 5, 1]]);
    });
});

describe('convexHull', () => {
    it('keeps the corners of a shape and drops points inside it', () => {
        const hull = convexHull([
            [0, 0],
            [4, 0],
            [2, 1],
            [4, 3],
            [0, 3],
        ]);
        expect(hull).toHaveLength(4);
        expect(hull).toEqual(
            expect.arrayContaining([
                [0, 0],
                [4, 0],
                [4, 3],
                [0, 3],
            ]),
        );
    });

    it('outlines a raised box seen from an angle as one shape', () => {
        // The floor and top faces of a box, the top seen higher up the screen
        const floor: [number, number][] = [
            [10, 20],
            [20, 15],
            [30, 20],
            [20, 25],
        ];
        const top = floor.map(([x, y]): [number, number] => [x, y - 8]);
        const hull = convexHull([...floor, ...top]);
        expect(hull).toHaveLength(6);
        expect(hull).not.toContainEqual([20, 17]);
    });
});

describe('elementAt', () => {
    const bounds = new Map([
        ['zone', { x: 0, y: 0, w: 0.5, h: 0.5 }],
        ['desk', { x: 0.1, y: 0.1, w: 0.1, h: 0.1 }],
    ]);

    it('finds the smallest element that holds the point', () => {
        expect(elementAt(bounds, { x: 0.15, y: 0.15 })).toBe('desk');
        expect(elementAt(bounds, { x: 0.4, y: 0.4 })).toBe('zone');
    });

    it('finds nothing outside every element', () => {
        expect(elementAt(bounds, { x: 0.9, y: 0.9 })).toBe('');
        expect(elementAt(undefined, { x: 0.15, y: 0.15 })).toBe('');
    });
});

describe('shapeContains', () => {
    const { shapes } =
        parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path id="ring" fill-rule="evenodd" fill="#ccc" d="M10 10 h40 v40 h-40 z M20 20 h10 v10 h-10 z"/>
        <rect id="outline" x="60" y="10" width="20" height="20" fill="none" stroke="#000" stroke-width="2"/>
    </svg>`);
    const [ring, outline] = shapes;

    it('holds a point in a fill but not in its hole', () => {
        expect(shapeContains(ring, 15, 15, 0)).toBe(true);
        expect(shapeContains(ring, 25, 25, 0)).toBe(false);
    });

    it('does not reach past the edge of a fill with no stroke', () => {
        expect(shapeContains(ring, 50.5, 30, 1)).toBe(false);
    });

    it('holds a point on a stroke to half its width and the tolerance', () => {
        // The right edge is at x = 80: half the stroke is 1, the tolerance 0.5
        expect(shapeContains(outline, 78.5, 20, 0.5)).toBe(true);
        expect(shapeContains(outline, 78.4, 20, 0.5)).toBe(false);
    });

    it('leaves the inside of an outline with no fill', () => {
        expect(shapeContains(outline, 70, 20, 0.5)).toBe(false);
    });
});

describe('nearestDrawn', () => {
    // A box 1 to 2 m across, up to 1 m high, 1 to 2 m down the map
    const box = new Float64Array([1, 0, 1, 2, 1, 2]);

    it('is the height above the floor with nothing raised near', () => {
        expect(nearestDrawn({ x: 10, y: 3, z: 10 }, [box])).toBe(3);
    });

    it('is the distance to the nearest raised box', () => {
        expect(nearestDrawn({ x: 2.5, y: 1, z: 1.5 }, [box])).toBeCloseTo(0.5);
        expect(nearestDrawn({ x: 1.5, y: 1.2, z: 1.5 }, [box])).toBeCloseTo(
            0.2,
        );
    });

    it('is nothing inside a box, and skips an empty one', () => {
        expect(nearestDrawn({ x: 1.5, y: 0.5, z: 1.5 }, [box])).toBe(0);
        const empty = new Float64Array([
            Infinity,
            Infinity,
            Infinity,
            -Infinity,
            -Infinity,
            -Infinity,
        ]);
        expect(nearestDrawn({ x: 1.5, y: 2, z: 1.5 }, [empty])).toBe(2);
    });
});

describe('textureKey', () => {
    function setup() {
        const svg = new DOMParser().parseFromString(
            `<svg xmlns="http://www.w3.org/2000/svg">
                <rect id="desk"/>
                <g id="room"><rect id="table"/></g>
            </svg>`,
            'image/svg+xml',
        ).documentElement;
        const $ = (id: string) => svg.querySelector(`#${id}`)!;
        return { svg, $ };
    }

    it('stays the same when a height or a raised kind changes', () => {
        const { svg, $ } = setup();
        setAnnotation($('desk'), { kind: 'desk', height: 0.7 });
        const key = textureKey(svg);
        setAnnotation($('desk'), { kind: 'seat', height: 0.45 });
        expect(textureKey(svg)).toBe(key);
    });

    it('changes when an element becomes a label or a space', () => {
        const { svg, $ } = setup();
        const key = textureKey(svg);
        setAnnotation($('room'), { kind: 'space' });
        const space = textureKey(svg);
        expect(space).not.toBe(key);
        setAnnotation($('room'), { kind: 'label' });
        expect(textureKey(svg)).not.toBe(space);
    });

    it('changes when an element inside a space takes its own kind', () => {
        const { svg, $ } = setup();
        setAnnotation($('room'), { kind: 'space' });
        const key = textureKey(svg);
        setAnnotation($('table'), { kind: 'desk', height: 0.7 });
        const desk = textureKey(svg);
        expect(desk).not.toBe(key);
        // Its height does not change what the floor shows
        setAnnotation($('table'), { kind: 'desk', height: 0.9 });
        expect(textureKey(svg)).toBe(desk);
    });

    it('changes when any element is annotated, which shows it in the floor', () => {
        const { svg, $ } = setup();
        const key = textureKey(svg);
        // The floor layer shows an annotated group whatever its own styles say
        setAnnotation($('room'), { kind: 'flat' });
        expect(textureKey(svg)).not.toBe(key);
    });

    it('counts every value when styles refer to the annotations', () => {
        const { svg, $ } = setup();
        setAnnotation($('desk'), { kind: 'desk', height: 0.7 });
        const key = textureKey(svg, true);
        setAnnotation($('desk'), { kind: 'desk', height: 0.9 });
        expect(textureKey(svg, true)).not.toBe(key);
        expect(textureKey(svg, false)).not.toBe(key);
    });

    it('counts the scale and lone values when styles refer to them', () => {
        const { svg, $ } = setup();
        const key = textureKey(svg, true);
        svg.setAttribute('data-3d-unit', '20');
        const scaled = textureKey(svg, true);
        expect(scaled).not.toBe(key);
        $('desk').setAttribute('data-3d-height', '2');
        expect(textureKey(svg, true)).not.toBe(scaled);
    });

    it('changes when an element is hidden', () => {
        const { svg, $ } = setup();
        const key = textureKey(svg);
        $('desk').setAttribute('data-3d-hidden', '');
        expect(textureKey(svg)).not.toBe(key);
    });
});

describe('ViewMotion', () => {
    let settled = 0;
    let motion: ViewMotion;

    beforeEach(() => {
        vi.useFakeTimers();
        settled = 0;
        motion = new ViewMotion(() => settled++, 150);
    });

    afterEach(() => {
        motion.dispose();
        vi.useRealTimers();
    });

    it('leaves a single move still', () => {
        motion.frame(1000);
        expect(motion.moving).toBe(false);
        vi.advanceTimersByTime(500);
        expect(settled).toBe(0);
    });

    it('moves while frames follow each other, then settles once', () => {
        motion.frame(1000);
        motion.frame(1016);
        expect(motion.moving).toBe(true);
        vi.advanceTimersByTime(100);
        motion.frame(1116);
        expect(motion.moving).toBe(true);
        // The timer starts again from the last frame
        vi.advanceTimersByTime(100);
        expect(settled).toBe(0);
        vi.advanceTimersByTime(50);
        expect(motion.moving).toBe(false);
        expect(settled).toBe(1);
    });

    it('treats a move after a pause as a single move', () => {
        motion.frame(1000);
        motion.frame(1016);
        // A late timer has not run yet when the next move is drawn
        motion.frame(1300);
        expect(motion.moving).toBe(false);
        vi.advanceTimersByTime(500);
        expect(settled).toBe(0);
    });

    it('does not settle once disposed', () => {
        motion.frame(1000);
        motion.frame(1016);
        motion.dispose();
        vi.advanceTimersByTime(500);
        expect(motion.moving).toBe(false);
        expect(settled).toBe(0);
    });
});

describe('renderPixelRatio', () => {
    it('draws at the screen resolution, up to 2', () => {
        expect(renderPixelRatio(1)).toBe(1);
        expect(renderPixelRatio(1.5)).toBe(1.5);
        expect(renderPixelRatio(3)).toBe(2);
    });

    it('treats an unknown screen resolution as 1', () => {
        expect(renderPixelRatio(0)).toBe(1);
    });
});

describe('multisampled', () => {
    it('smooths edges on a screen whose pixels show them', () => {
        expect(multisampled(1)).toBe(true);
        expect(multisampled(1.25)).toBe(true);
        expect(multisampled(0)).toBe(true);
    });

    it('leaves a high resolution screen to smooth them itself', () => {
        expect(multisampled(1.5)).toBe(false);
        expect(multisampled(2)).toBe(false);
        expect(multisampled(3)).toBe(false);
    });
});

describe('turnTarget', () => {
    it('turns a free view by the angle asked for', () => {
        expect(turnTarget(10, 45, false)).toBe(55);
        expect(turnTarget(10, -45, false)).toBe(-35);
    });

    it('turns an isometric view from one corner to the next', () => {
        expect(turnTarget(45, 45, true)).toBe(135);
        expect(turnTarget(45, -45, true)).toBe(-45);
        expect(turnTarget(-135, 90, true)).toBe(-45);
    });

    it('turns an isometric view between corners to the next one that way', () => {
        expect(turnTarget(60, 45, true)).toBe(135);
        expect(turnTarget(60, -45, true)).toBe(45);
        expect(turnTarget(-10, -45, true)).toBe(-45);
    });
});

describe('turnAbout', () => {
    it('keeps the centre where it is', () => {
        expect(turnAbout([5, 5], [5, 5], 90)).toEqual([5, 5]);
    });

    it('carries a point round the centre with the view', () => {
        const [x, z] = turnAbout([6, 5], [5, 5], 90);
        expect(x).toBeCloseTo(5);
        expect(z).toBeCloseTo(6);
        const [back_x, back_z] = turnAbout([x, z], [5, 5], -90);
        expect(back_x).toBeCloseTo(6);
        expect(back_z).toBeCloseTo(5);
    });
});

describe('panCentre', () => {
    const centre = { x: 0.5, y: 0.5 };

    it('pans along the screen of a view turned a quarter', () => {
        const right = panCentre(centre, 1, 90, 1, 1, 0);
        expect(right.x).toBeCloseTo(0.5);
        expect(right.y).toBeCloseTo(0.6);
        const up = panCentre(centre, 1, 90, 1, 0, -1);
        expect(up.x).toBeCloseTo(0.6);
        expect(up.y).toBeCloseTo(0.5);
    });

    it('pans straight across the screen of a wide map turned to an angle', () => {
        // A map twice as wide as it is deep, turned 45 degrees
        const { x, y } = panCentre(centre, 1, 45, 2, 1, 0);
        // In map units, the move is along the screen's right: 45 degrees
        expect((y - 0.5) / 2 / (x - 0.5)).toBeCloseTo(1);
    });
});

describe('strokeWidth', () => {
    /** An image of the size given, with opaque pixels in the boxes given */
    function image(
        width: number,
        height: number,
        boxes: [number, number, number, number][],
    ) {
        const pixels = new Uint8ClampedArray(width * height * 4);
        for (const [left, top, right, bottom] of boxes) {
            for (let y = top; y < bottom; y++) {
                for (let x = left; x < right; x++) {
                    pixels[(y * width + x) * 4 + 3] = 255;
                }
            }
        }
        return pixels;
    }

    it('is 0 for an empty image', () => {
        expect(strokeWidth(image(10, 10, []), 10, 10)).toBe(0);
    });

    it('measures upright and level strokes alike', () => {
        expect(strokeWidth(image(20, 20, [[5, 0, 8, 20]]), 20, 20)).toBe(3);
        expect(strokeWidth(image(20, 20, [[0, 5, 20, 8]]), 20, 20)).toBe(3);
    });

    it('counts the bars of a letter for little', () => {
        // A T: a bar 2 pixels deep over a stem 2 pixels wide
        const t = image(20, 20, [
            [0, 0, 20, 2],
            [9, 2, 11, 20],
        ]);
        expect(strokeWidth(t, 20, 20)).toBeLessThan(4);
    });

    it('ignores faint pixels', () => {
        const pixels = image(10, 10, [[2, 0, 4, 10]]);
        pixels[(5 * 10 + 6) * 4 + 3] = 100;
        expect(strokeWidth(pixels, 10, 10)).toBe(2);
    });
});

describe('flatDistance', () => {
    it('puts the camera where the map is as tall on screen as its drawing', () => {
        // A 20 m deep map drawn 400 px tall in a view 800 px tall
        const distance = flatDistance(20, 800, 30, 400);
        // The view then shows 40 m from top to bottom
        const shown = 2 * distance * Math.tan((15 * Math.PI) / 180);
        expect(shown).toBeCloseTo(40, 6);
    });

    it('comes closer as the drawing is zoomed in', () => {
        expect(flatDistance(20, 800, 30, 800)).toBeCloseTo(
            flatDistance(20, 800, 30, 400) / 2,
            6,
        );
    });
});

describe('flattenedView', () => {
    const view = { tilt: 48, bearing: 90, distance: 100 };

    it('is the 3D view when the map is not flat', () => {
        expect(flattenedView(view, 60, 0)).toEqual(view);
    });

    it('looks straight down with no turn when the map is flat', () => {
        const flat = flattenedView(view, 60, 1);
        expect(flat.tilt).toBe(0);
        expect(flat.bearing).toBe(0);
        expect(flat.distance).toBeCloseTo(60, 6);
    });

    it('is between the two part of the way', () => {
        const half = flattenedView(view, 60, 0.5);
        expect(half.tilt).toBeCloseTo(24, 6);
        expect(half.bearing).toBeCloseTo(45, 6);
        expect(half.distance).toBeGreaterThan(60);
        expect(half.distance).toBeLessThan(100);
    });

    it('turns back the short way round', () => {
        expect(
            flattenedView({ ...view, bearing: 315 }, 60, 0.5).bearing,
        ).toBeCloseTo(-22.5, 6);
    });
});
