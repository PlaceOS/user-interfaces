import type { DirectionStep, RouteTransfer } from '@placeos/wayfinding';
import {
    LocaleService,
    setTranslationService,
} from 'libs/common/src/lib/locale.service';

import {
    directionIcon,
    directionTexts,
    distanceText,
} from '../lib/wayfinding-steps';

/**
 * Shows each translation as `KEY(name=value|name=value)`, so the tests can
 * read the keys and the names of the values that the locale files use
 */
const translations = {
    get: (key: string, args: Record<string, unknown> = {}) => {
        const name = key.replace('EXPLORE.WAYFINDING_', '');
        const values = Object.entries(args).map(([k, v]) => `${k}=${v}`);
        return values.length ? `${name}(${values.join('|')})` : name;
    },
} as Pick<LocaleService, 'get'> as LocaleService;

const at = { level_id: 'L1', position: { x: 0, y: 0 } };
const depart = (distance_m = 0): DirectionStep => ({
    ...at,
    kind: 'depart',
    distance_m,
});
const arrive: DirectionStep = { ...at, kind: 'arrive', distance_m: 0 };
const transfer = (route: RouteTransfer, distance_m = 0): DirectionStep => ({
    ...at,
    kind: 'transfer',
    transfer: route,
    distance_m,
});
const levels = (
    kind: 'lift' | 'stairs',
    name: string,
    floors: number,
    to_level_id: string,
): RouteTransfer => ({
    kind,
    name,
    floors,
    from_level_id: 'L1',
    to_level_id,
});
const outdoor = (straight: boolean): RouteTransfer => ({
    kind: 'outdoor',
    name: 'North exit',
    to_name: 'Lobby door',
    from_level_id: 'L1',
    to_level_id: 'B2-L1',
    path: [],
    distance_m: 80,
    straight,
});

describe('wayfinding steps', () => {
    beforeEach(() => setTranslationService(translations));
    afterEach(() => setTranslationService(undefined));

    it('rounds walks under 10 metres to the metre and longer walks to 5 metres', () => {
        expect(distanceText(0.2)).toBe('METRES(count=1)');
        expect(distanceText(7.4)).toBe('METRES(count=7)');
        expect(distanceText(7.6)).toBe('METRES(count=8)');
        expect(distanceText(12.4)).toBe('METRES(count=10)');
        expect(distanceText(12.6)).toBe('METRES(count=15)');
    });

    it('names each turn direction and gives it the icon of its side', () => {
        const directions = [
            'slight-left',
            'left',
            'sharp-left',
            'slight-right',
            'right',
            'sharp-right',
        ] as const;
        const turns: DirectionStep[] = directions.map((direction) => ({
            ...at,
            kind: 'turn',
            direction,
            landmark: null,
            distance_m: 3,
        }));

        expect(directionTexts(turns, () => '')).toEqual([
            'STEP_TURN(turn=TURN_SLIGHT_LEFT|distance=METRES(count=3))',
            'STEP_TURN(turn=TURN_LEFT|distance=METRES(count=3))',
            'STEP_TURN(turn=TURN_SHARP_LEFT|distance=METRES(count=3))',
            'STEP_TURN(turn=TURN_SLIGHT_RIGHT|distance=METRES(count=3))',
            'STEP_TURN(turn=TURN_RIGHT|distance=METRES(count=3))',
            'STEP_TURN(turn=TURN_SHARP_RIGHT|distance=METRES(count=3))',
        ]);
        expect(turns.map(directionIcon)).toEqual([
            'turn_left',
            'turn_left',
            'turn_left',
            'turn_right',
            'turn_right',
            'turn_right',
        ]);
    });

    it('describes turns, level changes and the arrival', () => {
        const steps: DirectionStep[] = [
            depart(12.4),
            {
                ...at,
                kind: 'turn',
                direction: 'left',
                landmark: 'Kitchen',
                distance_m: 7.6,
            },
            {
                ...at,
                kind: 'turn',
                direction: 'sharp-right',
                landmark: null,
                distance_m: 3,
            },
            transfer(levels('lift', 'Lift A', 2, 'L3')),
            depart(5),
            transfer(levels('stairs', 'Stair 1', -1, 'L2')),
            transfer(levels('lift', 'Bridge', 0, 'L2-east')),
            arrive,
        ];
        const level_name = (id: string) => `Level ${id}`;

        expect(directionTexts(steps, level_name, 'Room 1')).toEqual([
            'STEP_START(distance=METRES(count=10))',
            'STEP_TURN_AT(turn=TURN_LEFT|landmark=Kitchen|distance=METRES(count=8))',
            'STEP_TURN(turn=TURN_SHARP_RIGHT|distance=METRES(count=3))',
            'STEP_UP(name=Lift A|level=Level L3)',
            'STEP_LEAVE(name=Lift A|distance=METRES(count=5))',
            'STEP_DOWN(name=Stair 1|level=Level L2)',
            'STEP_ACROSS(name=Bridge|level=Level L2-east)',
            'STEP_ARRIVE_AT(name=Room 1)',
        ]);
        expect(steps.map(directionIcon)).toEqual([
            'directions_walk',
            'turn_left',
            'turn_right',
            'elevator',
            'directions_walk',
            'stairs',
            'elevator',
            'flag',
        ]);
    });

    it('describes a walk outside to another building', () => {
        const building = (level_id: string) => `Building of ${level_id}`;
        const texts = (straight: boolean) =>
            directionTexts(
                [depart(), transfer(outdoor(straight), 80), depart(4), arrive],
                () => '',
                '',
                building,
            );

        expect(texts(false)).toEqual([
            'STEP_START(distance=METRES(count=1))',
            'STEP_OUTDOOR(name=North exit|distance=METRES(count=80)|building=Building of B2-L1)',
            'STEP_ENTER(name=Lobby door|distance=METRES(count=4))',
            'STEP_ARRIVE',
        ]);
        expect(texts(true)[1]).toBe(
            'STEP_OUTDOOR_STRAIGHT(name=North exit|distance=METRES(count=80)|building=Building of B2-L1)',
        );
        expect(directionIcon(transfer(outdoor(false)))).toBe('exit_to_app');
    });
});
