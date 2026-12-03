import { i18n } from '@placeos/common';
import type {
    DirectionStep,
    RouteTransfer,
    TurnDirection,
} from '@placeos/wayfinding';

const TURN_KEYS: Readonly<Record<TurnDirection, string>> = {
    'slight-left': 'EXPLORE.WAYFINDING_TURN_SLIGHT_LEFT',
    left: 'EXPLORE.WAYFINDING_TURN_LEFT',
    'sharp-left': 'EXPLORE.WAYFINDING_TURN_SHARP_LEFT',
    'slight-right': 'EXPLORE.WAYFINDING_TURN_SLIGHT_RIGHT',
    right: 'EXPLORE.WAYFINDING_TURN_RIGHT',
    'sharp-right': 'EXPLORE.WAYFINDING_TURN_SHARP_RIGHT',
};

const TRANSFER_ICONS: Readonly<Record<RouteTransfer['kind'], string>> = {
    lift: 'elevator',
    stairs: 'stairs',
    outdoor: 'exit_to_app',
};

/** Icon of each step, for lists of directions */
export function directionIcon(step: DirectionStep): string {
    switch (step.kind) {
        case 'depart':
            return 'directions_walk';
        case 'arrive':
            return 'flag';
        case 'transfer':
            return TRANSFER_ICONS[step.transfer.kind];
        case 'turn':
            return step.direction.endsWith('left') ? 'turn_left' : 'turn_right';
    }
}

/** Walking distance, rounded to what people can judge */
export function distanceText(metres: number): string {
    const rounded =
        metres < 10
            ? Math.max(1, Math.round(metres))
            : Math.round(metres / 5) * 5;
    return i18n('EXPLORE.WAYFINDING_METRES', { count: rounded });
}

/**
 * Text of each step of a route.
 * `level_name` names a level by its ID. `destination` names the end.
 * `building_name` names the building of a level, for walks between buildings.
 */
export function directionTexts(
    steps: readonly DirectionStep[],
    level_name: (id: string) => string,
    destination = '',
    building_name: (level_id: string) => string = () => '',
): string[] {
    return steps.map((step, index) => {
        const distance = distanceText(step.distance_m);
        const previous = steps[index - 1];
        switch (step.kind) {
            case 'depart':
                if (previous?.kind !== 'transfer') {
                    return i18n('EXPLORE.WAYFINDING_STEP_START', { distance });
                }
                return previous.transfer.kind === 'outdoor'
                    ? i18n('EXPLORE.WAYFINDING_STEP_ENTER', {
                          name: previous.transfer.to_name,
                          distance,
                      })
                    : i18n('EXPLORE.WAYFINDING_STEP_LEAVE', {
                          name: previous.transfer.name,
                          distance,
                      });
            case 'turn': {
                const turn = i18n(TURN_KEYS[step.direction]);
                return step.landmark
                    ? i18n('EXPLORE.WAYFINDING_STEP_TURN_AT', {
                          turn,
                          landmark: step.landmark,
                          distance,
                      })
                    : i18n('EXPLORE.WAYFINDING_STEP_TURN', { turn, distance });
            }
            case 'transfer': {
                if (step.transfer.kind === 'outdoor') {
                    const key = step.transfer.straight
                        ? 'EXPLORE.WAYFINDING_STEP_OUTDOOR_STRAIGHT'
                        : 'EXPLORE.WAYFINDING_STEP_OUTDOOR';
                    return i18n(key, {
                        name: step.transfer.name,
                        distance,
                        building: building_name(step.transfer.to_level_id),
                    });
                }
                const { floors, name, to_level_id } = step.transfer;
                const key =
                    floors > 0
                        ? 'EXPLORE.WAYFINDING_STEP_UP'
                        : floors < 0
                          ? 'EXPLORE.WAYFINDING_STEP_DOWN'
                          : 'EXPLORE.WAYFINDING_STEP_ACROSS';
                return i18n(key, { name, level: level_name(to_level_id) });
            }
            case 'arrive':
                return destination
                    ? i18n('EXPLORE.WAYFINDING_STEP_ARRIVE_AT', {
                          name: destination,
                      })
                    : i18n('EXPLORE.WAYFINDING_STEP_ARRIVE');
        }
    });
}
