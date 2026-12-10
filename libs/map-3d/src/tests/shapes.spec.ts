import { parseMap, parseViewBox, Point2, simplifyRing } from '../lib/shapes';

function root(markup: string): Element {
    return new DOMParser().parseFromString(markup, 'image/svg+xml')
        .documentElement;
}

describe('parseViewBox', () => {
    it('reads the view box', () => {
        expect(
            parseViewBox(root('<svg viewBox="10,20 300 150"></svg>')),
        ).toEqual({ x: 10, y: 20, width: 300, height: 150 });
    });

    it('uses the width and height when the view box has no size', () => {
        expect(
            parseViewBox(
                root('<svg viewBox="0 0 0 0" width="80" height="40"></svg>'),
            ),
        ).toEqual({ x: 0, y: 0, width: 80, height: 40 });
        expect(parseViewBox(root('<svg></svg>'))).toEqual({
            x: 0,
            y: 0,
            width: 1,
            height: 1,
        });
    });
});

describe('simplifyRing', () => {
    it('drops points on a straight run', () => {
        const ring: Point2[] = [
            [0, 0],
            [5, 0],
            [10, 0],
            [10, 10],
            [0, 10],
        ];
        expect(simplifyRing(ring, true, 0.01)).toEqual([
            [0, 0],
            [10, 0],
            [10, 10],
            [0, 10],
        ]);
    });

    it('drops points nearer than the tolerance to the last one kept', () => {
        expect(
            simplifyRing(
                [
                    [0, 0],
                    [0, 0.001],
                ],
                false,
                0.01,
            ),
        ).toEqual([[0, 0]]);
    });

    it('keeps the ends of an open line', () => {
        const line: Point2[] = [
            [0, 0],
            [5, 0],
            [10, 0],
        ];
        expect(simplifyRing(line, false, 0.01)).toEqual([
            [0, 0],
            [10, 0],
        ]);
    });
});

describe('parseMap', () => {
    const MAP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <clipPath id="clip"><rect id="in-clip" width="10" height="10" fill="#000"/></clipPath>
        <g display="none"><rect id="in-hidden" width="10" height="10" fill="#000"/></g>
        <rect id="unpainted" width="10" height="10" fill="none"/>
        <line id="line" x1="0" y1="50" x2="100" y2="50" fill="#000" stroke="#000"/>
        <path id="ring" fill-rule="evenodd" fill="#ccc" d="M10 10 h40 v40 h-40 z M20 20 h10 v10 h-10 z"/>
        <g opacity="0.8">
            <g opacity="0.5" transform="scale(2)">
                <rect id="scaled" x="30" y="30" width="5" height="5" fill="none" stroke="#000" stroke-width="3" opacity="0.5"/>
            </g>
        </g>
    </svg>`;
    const shapeOf = (id: string) =>
        parseMap(MAP).shapes.find((shape) => shape.element.id === id)!;

    it('leaves out what is never painted', () => {
        expect(parseMap(MAP).shapes.map((shape) => shape.element.id)).toEqual([
            'line',
            'ring',
            'scaled',
        ]);
    });

    it('never fills a line', () => {
        const line = shapeOf('line');
        expect(line.has_fill).toBe(false);
        expect(line.has_stroke).toBe(true);
        expect(line.length).toBeCloseTo(100);
    });

    it('takes the area of a hole off its ring', () => {
        const ring = shapeOf('ring');
        expect(ring.area).toBeCloseTo(40 * 40 - 10 * 10);
        expect(ring.bbox).toEqual([10, 10, 50, 50]);
    });

    it('scales the stroke and multiplies the opacity of the groups around it', () => {
        const scaled = shapeOf('scaled');
        expect(scaled.stroke_width).toBeCloseTo(6);
        expect(scaled.opacity).toBeCloseTo(0.8 * 0.5 * 0.5);
        expect(scaled.bbox).toEqual([60, 60, 70, 70]);
    });
});
