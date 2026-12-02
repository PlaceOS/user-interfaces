import {
    guessFloor,
    readWayfindingMap,
} from '../../app/map-manager/wayfinding-map';

describe('readWayfindingMap', () => {
    it('blocks walls and furniture of a 3D map, and not its spaces or seats', () => {
        const map = readWayfindingMap(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" data-3d-unit="10">' +
                '<line data-3d-kind="wall" data-3d-height="0.3" x1="0" y1="0" x2="100" y2="0" stroke="#000" stroke-width="2"/>' +
                '<rect data-3d-kind="desk" data-3d-height="0.4" x="10" y="10" width="20" height="10" fill="#fff"/>' +
                '<rect data-3d-kind="seat" data-3d-height="0.25" x="40" y="10" width="5" height="5" fill="#fff"/>' +
                '<rect data-3d-kind="space" x="0" y="50" width="50" height="50" fill="#eee"/>' +
                '</svg>',
        );
        expect(map.unit).toBe(10);
        expect(map.blockers.filter((item) => item.lines.length).length).toBe(1);
        expect(map.blockers.filter((item) => item.rings.length).length).toBe(1);
    });

    it('blocks parking bays, so routes keep to the aisles', () => {
        const map = readWayfindingMap(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" data-3d-unit="10">' +
                '<rect id="park-1" data-3d-kind="flat" x="0" y="0" width="20" height="40" fill="#0a0"/>' +
                '<rect id="park-2" data-3d-kind="flat" x="20" y="0" width="20" height="40" fill="#0a0"/>' +
                '</svg>',
            {},
            ['park-1'],
        );
        expect(map.blockers.length).toBe(1);
        expect(map.blockers[0].rings[0]).toContainEqual([20, 40]);
    });
});

describe('guessFloor', () => {
    it('reads the storey from the level name', () => {
        expect(guessFloor('Level 12')).toBe(12);
        expect(guessFloor('Ground Floor')).toBe(0);
        expect(guessFloor('Basement 2')).toBe(-2);
        expect(guessFloor('B1')).toBe(-1);
        expect(guessFloor('Mezzanine')).toBe(0);
    });
});
