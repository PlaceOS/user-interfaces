import {
    type BookableHoursRange,
    getNextBookableTime,
    i18n,
    notifyWarn,
    type SettingsService,
    zonedDayStart,
} from '@placeos/common';
import {
    addMinutes,
    endOfDay,
    format,
    roundToNearestMinutes,
    set,
    startOfDay,
} from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import { meetingDateLimit } from 'libs/events/src/lib/utilities';

/**
 * First moment of the calendar day of `date` in a building's timezone. The
 * day is the date that the browser shows, e.g. a day picked in a calendar.
 * Without a timezone, returns the browser's start of that day.
 */
export function buildingDayStart(date: Date | number, timezone?: string) {
    if (!timezone) return startOfDay(date);
    return zonedDayStart(format(date, 'yyyy-MM-dd'), timezone);
}

/**
 * Last moment of the calendar day of `date` in a building's timezone, just
 * before the next day starts, so a repeated hour at the end of the day is in
 * it. Without a timezone, returns the browser's end of that day.
 */
export function buildingDayEnd(date: Date | number, timezone?: string) {
    if (!timezone) return endOfDay(date);
    return new Date(
        zonedDayStart(format(date, 'yyyy-MM-dd'), timezone, 1).valueOf() - 1,
    );
}

/** A calendar can show later dates than the meeting form allows. */
export function checkMeetingDate(
    date: number,
    settings: SettingsService,
    timezone = '',
) {
    const limit = meetingDateLimit(
        settings.get<number>('app.events.allowed_future_days') ?? 180,
        timezone,
    );
    if (date <= limit) return true;
    notifyWarn(
        i18n('APP.CONCIERGE.MEETING_DATE_LIMIT', {
            date: new Intl.DateTimeFormat(undefined, {
                timeZone: timezone || undefined,
                dateStyle: 'long',
            }).format(limit),
        }),
    );
    return false;
}

/** Seed a future booking at opening time in the timezone of its form. */
export function bookingStart(
    day: number | undefined,
    type: 'events' | 'desks' | 'visitors',
    settings: SettingsService,
    building_timezone = '',
) {
    const setting = <T>(name: string) =>
        settings.get<T>(`app.${type}.${name}`) ??
        (type === 'events'
            ? undefined
            : settings.get<T>(`app.bookings.${name}`));
    const timezone = setting<boolean>('use_building_timezone')
        ? building_timezone
        : '';
    const next = roundToNearestMinutes(addMinutes(Date.now(), 3), {
        nearestTo: 5,
    });
    if (!day) return next.valueOf();
    const now = timezone ? toZonedTime(Date.now(), timezone) : new Date();
    const hours = setting<BookableHoursRange>('bookable_hours');
    if (startOfDay(day) <= startOfDay(now)) {
        const custom = setting<number[]>('custom_duration_options');
        const durations = (Array.isArray(custom) ? custom : [])
            .map((duration) => Math.round(duration))
            .filter((duration) => duration > 0);
        const slot =
            getNextBookableTime(
                hours,
                next.valueOf(),
                timezone,
                Math.min(setting<number>('min_duration') ?? 30, ...durations),
            ) ?? next.valueOf();
        const local_slot = timezone
            ? toZonedTime(slot, timezone)
            : new Date(slot);
        if (hours && startOfDay(day) < startOfDay(local_slot)) {
            notifyWarn(i18n('COMMON.BOOKABLE_HOURS_ERROR'));
        }
        return slot;
    }
    const clock = timezone ? toZonedTime(next, timezone) : next;
    const start = hours?.start;
    const local = set(day, {
        hours: start == null ? clock.getHours() : Math.floor(start),
        minutes:
            start == null ? clock.getMinutes() : Math.round((start % 1) * 60),
        seconds: 0,
        milliseconds: 0,
    });
    return timezone
        ? fromZonedTime(local, timezone).valueOf()
        : local.valueOf();
}
