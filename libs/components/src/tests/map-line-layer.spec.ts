import { MapLineLayer } from '../lib/map-line-layer';

describe('MapLineLayer', () => {
    it('draws a line in screen pixels, with a gap where a point is out of view', () => {
        const layer = new MapLineLayer(false);
        layer.setLines([
            {
                points: [
                    { x: 0, y: 0 },
                    { x: 0.5, y: 0 },
                    { x: 1, y: 0 },
                    { x: 1, y: 1 },
                ],
                color: 'red',
            },
        ]);
        // The third point is behind the camera
        layer.draw((point) =>
            point.x === 1 && point.y === 0
                ? null
                : { x: point.x * 100, y: point.y * 100 },
        );
        const [casing, line, end] = Array.from(
            layer.element.querySelectorAll('path'),
        );
        expect(line.getAttribute('d')).toBe('M0 0L50 0M100 100');
        expect(casing.getAttribute('d')).toBe(line.getAttribute('d'));
        expect(end.getAttribute('d')).toBe('M100 100h0');
        expect(line.style.stroke).toBe('red');
    });
});
