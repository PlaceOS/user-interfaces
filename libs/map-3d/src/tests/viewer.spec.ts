import { setAnnotation } from '../lib/annotations';
import {
    coveredRuns,
    multisampled,
    nearestDrawn,
    panCentre,
    renderPixelRatio,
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
