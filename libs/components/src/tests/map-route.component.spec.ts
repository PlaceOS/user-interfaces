import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';

import { MapRouteComponent } from '../lib/map-route.component';

describe('MapRouteComponent', () => {
    let spectator: Spectator<MapRouteComponent>;
    const createComponent = createComponentFactory(MapRouteComponent);

    beforeEach(() => (spectator = createComponent()));

    it('draws the route through each point with a dot at the end', () => {
        spectator.setInput('points', [
            { x: 0.1, y: 0.2 },
            { x: 0.123456789, y: 0.5 },
            { x: 0.987654321, y: 0.123456789 },
        ]);

        const [casing, line, end] = spectator.queryAll('path');
        expect(line).toHaveAttribute(
            'd',
            'M0.1 0.2 L0.12346 0.5 L0.98765 0.12346',
        );
        expect(casing).toHaveAttribute('d', line.getAttribute('d'));
        expect(end).toHaveAttribute('d', 'M0.98765 0.12346h0');
        expect(line).not.toHaveClass('evacuation');
        expect(end).not.toHaveClass('evacuation');

        spectator.setInput('variant', 'evacuation');
        expect(line).toHaveClass('evacuation');
        expect(end).toHaveClass('evacuation');
    });

    it('draws a route of two points, but nothing for one point', () => {
        spectator.setInput('points', [
            { x: 0.5, y: 0.5 },
            { x: 0.6, y: 0.5 },
        ]);
        expect(spectator.queryAll('path')[1]).toHaveAttribute(
            'd',
            'M0.5 0.5 L0.6 0.5',
        );

        spectator.setInput('points', [{ x: 0.5, y: 0.5 }]);
        expect('svg').not.toExist();
    });
});
