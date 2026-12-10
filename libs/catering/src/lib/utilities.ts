import { CalendarEvent, CateringItem, stringToMinutes } from '@placeos/common';
import {
    AttachedResourceRule,
    AttachedResourceRuleset,
    zoneRulesetLoader,
} from '@placeos/components';
import { isAfter, isBefore, setHours, subMinutes } from 'date-fns';

/** Catering rulesets for the zone, cached per zone */
export const getCateringRulesForZone = zoneRulesetLoader('catering_config');

/** Minutes of the day of a clock time rule value such as `"10:30"`, or null */
function clockMinutes(value: AttachedResourceRule[1]): number | null {
    if (typeof value !== 'string') return null;
    const clock = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(value.trim());
    return clock ? +clock[1] * 60 + +clock[2] : null;
}

/** Minutes of the day of the local clock time of `date` */
function minutesOfDay(date: Date) {
    const seconds = date.getSeconds() + date.getMilliseconds() / 1000;
    return date.getHours() * 60 + date.getMinutes() + seconds / 60;
}

export function cateringItemAvailable(
    item: CateringItem,
    rules: AttachedResourceRuleset[],
    event: CalendarEvent,
) {
    let is_available = true;
    const now = Date.now();
    for (const rule of rules) {
        if (
            item.category === rule.name ||
            item.tags.includes(rule.name) ||
            event.resources.find((_) => _.zones.includes(rule.name)) ||
            event.space?.zones.includes(rule.name) ||
            rule.name === '*'
        ) {
            let matches = 0;
            for (const [type, value] of rule.rules) {
                const date = new Date(event.date);
                const v =
                    typeof value === 'string'
                        ? stringToMinutes(value)
                        : +value * 60;
                // A clock time applies only to hour of day rules
                const clock =
                    type === 'after_hour' || type === 'before_hour'
                        ? clockMinutes(value)
                        : null;
                switch (type) {
                    case 'is_before':
                        matches += isBefore(now, subMinutes(date, v)) ? 1 : 0;
                        break;
                    case 'within_hours':
                        matches += isAfter(now, subMinutes(date, v)) ? 1 : 0;
                        break;
                    case 'after_hour':
                        matches += (
                            clock === null
                                ? isAfter(date, setHours(date, v / 60))
                                : minutesOfDay(date) > clock
                        )
                            ? 1
                            : 0;
                        break;
                    case 'before_hour':
                        matches += (
                            clock === null
                                ? isBefore(date, setHours(date, v / 60))
                                : minutesOfDay(date) < clock
                        )
                            ? 1
                            : 0;
                        break;
                    case 'min_length':
                        matches += event.duration >= v ? 1 : 0;
                        break;
                    case 'max_length':
                        matches += event.duration <= v ? 1 : 0;
                        break;
                    case 'visitor_type':
                        matches += event.ext('visitor_type') === value ? 1 : 0;
                        break;
                    default:
                        matches += 1;
                }
            }
            is_available = matches >= rule.rules.length;
        }
        if (!is_available) return false;
    }
    return is_available;
}
