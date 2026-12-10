import { effectiveAnnotation, KIND_ATTR, mapUnit } from '../lib/annotations';
import { detectMap3D, kindFromName } from '../lib/detect';
import { parseMap } from '../lib/shapes';
import { SMALL_MAP, UNNAMED_MAP } from './fixtures';

describe('kindFromName', () => {
    it.each([
        ['Walls', 'wall'],
        ['skeleton', 'wall'],
        ['extra_room_stroke', 'wall'],
        ['closed_area_furniature', 'furniture'],
        ['Furn', 'furniture'],
        ['furnaiture_2', 'furniture'],
        ['fuirnature', 'furniture'],
        ['future_state', null],
        ['Signages', 'label'],
        ['storage_plants_3_', 'furniture'],
        ['collaboration_spare_table', 'desk'],
        ['table-01.001', 'desk'],
        ['chairs', 'seat'],
        ['room_ids_name', 'label'],
        ['signage-2-3', 'label'],
        ['area-G.01-status', 'flat'],
        ['higlights', 'flat'],
        ['GlassPartitions', 'glass'],
        ['Layer_12', null],
        ['', null],
    ])('reads %s as %s', (name, kind) => {
        expect(kindFromName(name)).toBe(kind);
    });
});

describe('detectMap3D', () => {
    const kindOf = (svg: Element, selector: string) =>
        effectiveAnnotation(svg.querySelector(selector)!)?.kind || 'flat';

    it('classifies the layers of a named map', () => {
        const map = parseMap(SMALL_MAP);
        const result = detectMap3D(map);
        expect(kindOf(map.svg, '#walls line')).toBe('wall');
        expect(kindOf(map.svg, '#walls polyline')).toBe('wall');
        expect(kindOf(map.svg, '#table-1')).toBe('desk');
        expect(kindOf(map.svg, '#chairs circle')).toBe('seat');
        expect(kindOf(map.svg, '#floor')).toBe('flat');
        expect(kindOf(map.svg, '#area-1-status')).toBe('space');
        expect(kindOf(map.svg, 'text')).toBe('label');
        expect(result.counts.wall).toBe(2);
        expect(result.counts.desk).toBe(3);
        expect(result.counts.seat).toBe(4);
    });

    it('leaves shadows and open detail lines of furniture flat', () => {
        const map = parseMap(SMALL_MAP);
        detectMap3D(map);
        expect(kindOf(map.svg, '.shadow')).toBe('flat');
        expect(kindOf(map.svg, '#detail')).toBe('flat');
    });

    it('moves a solid mark drawn over a raised element to the label layer', () => {
        const map = parseMap(SMALL_MAP);
        detectMap3D(map);
        expect(kindOf(map.svg, '#glyph')).toBe('label');
    });

    it('makes the marks against the edge of a desk chairs, not labels', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <g id="Desk">
                <rect x="100" y="50" width="40" height="20" fill="#fff"/>
                <rect x="200" y="50" width="40" height="20" fill="#fff"/>
            </g>
            <g id="Layer_15">
                <rect id="chair-1" x="110" y="66" width="8" height="8" fill="#9cf"/>
                <rect id="chair-2" x="250" y="150" width="8" height="8" fill="#9cf"/>
            </g>
            <path id="letter" d="M115 55 h4 v6 h-4 z" fill="#06a"/>
        </svg>`);
        detectMap3D(map);
        expect(kindOf(map.svg, '#chair-1')).toBe('seat');
        expect(kindOf(map.svg, '#chair-2')).toBe('seat');
        expect(kindOf(map.svg, '#letter')).toBe('label');
    });

    it('tells areas painted over furniture from the marks on it', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <rect id="table-1" x="100" y="50" width="20" height="10" fill="#fff"/>
            <rect id="table-2" x="300" y="50" width="20" height="10" fill="#fff"/>
            <rect id="tint" x="90" y="40" width="50" height="40" fill="#fc0" fill-opacity="0.2"/>
            <rect id="patch" x="290" y="40" width="50" height="40" fill="#eda"/>
            <rect id="dot" x="105" y="52" width="6" height="6" fill="#111"/>
        </svg>`);
        const result = detectMap3D(map);
        expect(kindOf(map.svg, '#table-1')).toBe('desk');
        expect(kindOf(map.svg, '#tint')).toBe('space');
        expect(kindOf(map.svg, '#patch')).toBe('flat');
        expect(kindOf(map.svg, '#dot')).toBe('label');
        expect(result.counts.space).toBe(1);
    });

    it('leaves a tint behind a label, and the line around it, on the floor', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <g id="icons">
                <rect id="tint" x="100" y="50" width="30" height="36" fill="#06a" opacity="0.2"/>
                <polyline id="frame" points="108,49 99,49 99,87 131,87 131,49 122,49" fill="none" stroke="#06a"/>
                <circle id="badge" cx="115" cy="62" r="6" fill="#06a"/>
                <path id="glyph" d="M113 60 h4 v4 h-4 z" fill="#fff"/>
                <path id="line" d="M300 60 h40" fill="none" stroke="#06a"/>
                <rect id="ghost" x="300" y="100" width="10" height="10" fill="#06a" opacity="0.2"/>
            </g>
        </svg>`);
        detectMap3D(map);
        expect(kindOf(map.svg, '#tint')).toBe('flat');
        expect(kindOf(map.svg, '#frame')).toBe('flat');
        expect(kindOf(map.svg, '#badge')).toBe('label');
        expect(kindOf(map.svg, '#glyph')).toBe('label');
        expect(kindOf(map.svg, '#line')).toBe('label');
        expect(kindOf(map.svg, '#ghost')).toBe('label');
    });

    it('raises lines drawn in a label layer with the pen of the walls', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <g id="walls"><path d="M0 0 h400" fill="none" stroke="#06a" stroke-width="2"/></g>
            <g id="icons">
                <path id="outline" d="M100 50 h80 v60 h-80 z" fill="none" stroke="#06a" stroke-width="2"/>
                <circle id="badge" cx="140" cy="80" r="6" fill="#06a"/>
                <path id="arrow" d="M137 80 h6" fill="none" stroke="#fff" stroke-width="2"/>
            </g>
        </svg>`);
        detectMap3D(map);
        expect(kindOf(map.svg, '#outline')).toBe('wall');
        expect(kindOf(map.svg, '#badge')).toBe('label');
        expect(kindOf(map.svg, '#arrow')).toBe('label');
    });

    it('keeps a group named for its room inside a label layer as labels', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <g id="room id names">
                <g id="Focus Room"><path id="letter" d="M20 20 h4 v6 h-4 z" fill="#06a"/></g>
                <rect id="area-entry" x="100" y="20" width="30" height="20" fill="#06a"/>
            </g>
            <g id="Meeting Room"><rect id="area" x="200" y="20" width="50" height="40" fill="#eee"/></g>
        </svg>`);
        detectMap3D(map);
        expect(kindOf(map.svg, '#letter')).toBe('label');
        expect(kindOf(map.svg, '#area-entry')).toBe('flat');
        expect(kindOf(map.svg, '#area')).toBe('flat');
    });

    it('moves text on the floor in a layer with no telling name to the label layer', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <rect id="table-1" x="100" y="50" width="40" height="20" fill="#fff"/>
            <g id="names"><path d="M110 55 h4 v6 h-4 z" fill="#06a"/></g>
            <g id="Layer_11">
                <path id="letter-1" d="M300 150 h4 v6 h-4 z" fill="#06a"/>
                <path id="letter-2" d="M306 150 h4 v6 h-4 z" fill="#06a"/>
            </g>
            <g id="Layer_12">
                <path id="dot" d="M300 20 h4 v6 h-4 z" fill="#c00"/>
            </g>
            <g id="Layer_13">
                <path id="outlined" d="M200 150 h4 v6 h-4 z" fill="#06a" stroke="#000"/>
            </g>
            <g id="door_6"><rect id="door-gap" x="200" y="20" width="4" height="20" fill="#06a"/></g>
        </svg>`);
        detectMap3D(map);
        expect(kindOf(map.svg, '#letter-1')).toBe('label');
        expect(kindOf(map.svg, '#letter-2')).toBe('label');
        expect(kindOf(map.svg, '#dot')).toBe('flat');
        expect(kindOf(map.svg, '#outlined')).toBe('flat');
        expect(kindOf(map.svg, '#door-gap')).toBe('flat');
    });

    it('annotates a group once when everything in it is one kind', () => {
        const map = parseMap(SMALL_MAP);
        detectMap3D(map);
        expect(map.svg.querySelector('#chairs')!.getAttribute(KIND_ATTR)).toBe(
            'seat',
        );
        for (const chair of Array.from(
            map.svg.querySelectorAll('#chairs circle'),
        )) {
            expect(chair.hasAttribute(KIND_ATTR)).toBe(false);
        }
    });

    it('uses the IDs PlaceOS knows over the names on the map', () => {
        const map = parseMap(SMALL_MAP);
        detectMap3D(map, {
            desk_ids: ['area-1-status'],
            area_ids: ['table-1'],
        });
        expect(kindOf(map.svg, '#table-1')).toBe('flat');
        expect(kindOf(map.svg, '#table-2')).toBe('desk');
    });

    it('marks the area of a bookable room as a space', () => {
        const map = parseMap(SMALL_MAP);
        const result = detectMap3D(map, {
            space_ids: ['table-3'],
            area_ids: ['table-2'],
        });
        expect(kindOf(map.svg, '#area-1-status')).toBe('space');
        expect(kindOf(map.svg, '#table-3')).toBe('space');
        expect(kindOf(map.svg, '#table-2')).toBe('flat');
        expect(kindOf(map.svg, '#glyph')).toBe('label');
        expect(result.counts.space).toBe(2);
    });

    it('sets a scale that gives a believable building', () => {
        const map = parseMap(SMALL_MAP);
        const result = detectMap3D(map);
        expect(result.unit_source).toBe('seats');
        expect(mapUnit(map.svg)).toBeCloseTo(result.unit, 3);
        const width = map.view_box.width / result.unit;
        expect(width).toBeGreaterThan(8);
        expect(width).toBeLessThan(120);
    });

    it('sets the scale from desks, counting the parts of one desk once', () => {
        // Each desk is 40 units long: one rect, and two desks of two halves
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <rect id="table-1" x="20" y="20" width="40" height="20" fill="#fff"/>
            <g id="desk-2">
                <rect x="120" y="20" width="20" height="20" fill="#fff"/>
                <rect x="140" y="20" width="20" height="20" fill="#fff"/>
            </g>
            <g id="desk-3">
                <rect x="220" y="20" width="20" height="20" fill="#fff"/>
                <rect x="240" y="20" width="20" height="20" fill="#fff"/>
            </g>
        </svg>`);
        const result = detectMap3D(map);
        expect(result.unit_source).toBe('desks');
        // Between the scale of a 1.6 m desk and that of a 45 m wide map
        expect(result.unit).toBeCloseTo(Math.sqrt((40 / 1.6) * (400 / 45)));
        // Two desks of four rects are too few to measure
        map.svg.querySelector('#table-1')!.remove();
        expect(
            detectMap3D(
                parseMap(new XMLSerializer().serializeToString(map.svg)),
            ).unit_source,
        ).toBe('size');
    });

    it('leaves a fill that covers most of the map in a wall layer flat', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
            <g id="walls">
                <rect id="slab" x="0" y="0" width="400" height="200" fill="#ccc"/>
                <line id="rule" x1="0" y1="100" x2="400" y2="100" stroke="#333" stroke-width="4"/>
            </g>
        </svg>`);
        detectMap3D(map);
        expect(kindOf(map.svg, '#slab')).toBe('flat');
        expect(kindOf(map.svg, '#rule')).toBe('wall');
    });

    it('measures the building from its walls, not the whole drawing', () => {
        const map =
            parseMap(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
            <g id="walls" fill="none" stroke="#333" stroke-width="2">
                <path d="M20 20H120V120H20Z"/>
                <path d="M70 20V120"/>
            </g>
            <text x="300" y="390">Title block</text>
        </svg>`);
        const result = detectMap3D(map);
        expect(result.unit_source).toBe('size');
        expect(100 / result.unit).toBeCloseTo(45, 0);
    });

    it('finds walls by line weight when nothing is named', () => {
        const map = parseMap(UNNAMED_MAP);
        const result = detectMap3D(map);
        expect(result.counts.wall).toBe(4);
        expect(result.unit_source).toBe('size');
    });

    it('replaces the annotations of an earlier run', () => {
        const map = parseMap(SMALL_MAP);
        detectMap3D(map);
        map.svg.querySelector('#floor')!.setAttribute(KIND_ATTR, 'wall');
        detectMap3D(map);
        expect(kindOf(map.svg, '#floor')).toBe('flat');
    });
});
