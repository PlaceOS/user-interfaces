import {
    addMilliseconds,
    endOfDay,
    set,
    startOfDay,
    startOfMinute,
} from 'date-fns';
import {
    formatInTimeZone,
    fromZonedTime,
    getTimezoneOffset,
    toZonedTime,
} from 'date-fns-tz';
import { padLength } from './general';

export const LOCAL_TIMEZONE =
    Intl?.DateTimeFormat()?.resolvedOptions()?.timeZone || 'Australia/Sydney';

export function localToTimezone(
    date: Date | number,
    tz: string = LOCAL_TIMEZONE,
) {
    const offset_diff =
        getTimezoneOffset(tz) - getTimezoneOffset(LOCAL_TIMEZONE);
    return addMilliseconds(date, offset_diff).valueOf();
}

/** First instant of a calendar day, even when midnight is skipped or repeated. */
export function zonedDayStart(day: string, timezone: string, offset_days = 0) {
    return zonedHourStart(day, timezone, offset_days * 24);
}

/**
 * Resolve a calendar date and clock hour without passing through the browser
 * clock. Take the first occurrence of a repeated hour. If the requested time
 * does not exist, start at the transition that skips it.
 */
export function zonedHourStart(day: string, timezone: string, hour: number) {
    const minute = 60_000;
    const wall = Date.parse(day) / minute + Math.round(hour * 60);
    const offset = (time: number) =>
        getTimezoneOffsetInMinutes(
            timezone || LOCAL_TIMEZONE,
            new Date(time * minute),
        );
    const before = offset(wall - 1440);
    const after = offset(wall + 1440);
    const first = wall - before;
    if (before === after || offset(first) === before)
        return new Date(first * minute);
    const second = wall - after;
    if (offset(second) === after) return new Date(second * minute);

    // Neither offset maps back to the requested minute. The two candidates
    // bracket a forward clock change. Find its first valid minute.
    let low = second;
    let high = first;
    while (high - low > 1) {
        const mid = Math.floor((low + high) / 2);
        if (offset(mid) === before) low = mid;
        else high = mid;
    }
    return new Date(high * minute);
}

export function startOfDayInTimezone(
    date: Date | number,
    tz: string = LOCAL_TIMEZONE,
) {
    if (!tz) return startOfDay(date).valueOf();
    return fromZonedTime(startOfDay(toZonedTime(date, tz)), tz).valueOf();
}

export function endOfDayInTimezone(
    date: Date | number,
    tz: string = LOCAL_TIMEZONE,
) {
    if (!tz) return endOfDay(date).valueOf();
    return fromZonedTime(endOfDay(toZonedTime(date, tz)), tz).valueOf();
}

const TIMEZONE_OFFSET_STRINGS: Record<string, string> = {};

export function getTimezoneOffsetString(tz: string, date = new Date()) {
    const offset = getTimezoneOffsetInMinutes(tz, date);
    const cache_key = `${tz}:${offset}`;
    if (TIMEZONE_OFFSET_STRINGS[cache_key]) {
        return TIMEZONE_OFFSET_STRINGS[cache_key];
    }
    const hours = Math.floor(Math.abs(offset) / 60);
    const minutes = Math.abs(offset) % 60;
    const output = `${offset >= 0 ? '+' : '-'}${padLength(hours, 2)}${padLength(
        minutes,
        2,
    )}`;
    TIMEZONE_OFFSET_STRINGS[cache_key] = output;
    return output;
}

export function getTimezoneOffsetInMinutes(timeZone, date = new Date()) {
    const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour12: false,
        timeZoneName: 'shortOffset',
    };
    let formatter: Intl.DateTimeFormat;
    try {
        // The parser below expects the English GMT prefix and ASCII digits.
        formatter = new Intl.DateTimeFormat('en-US', options);
    } catch (e) {
        if (e instanceof RangeError) {
            return getTimezoneOffset(timeZone, date) / 60 / 1000;
        }
        throw e;
    }
    const parts = formatter.formatToParts(date);

    // Find the timeZoneName part which contains the GMT offset
    const tzOffsetPart = parts.find((part) => part.type === 'timeZoneName');
    const tzOffsetString = tzOffsetPart ? tzOffsetPart.value : 'GMT';

    // Match the offset from the string (e.g., "GMT+0530")
    const offsetMatch = tzOffsetString.match(
        /GMT([+-])(\d{1,2})(?::?(\d{2}))?/,
    );
    if (!offsetMatch) {
        return 0; // If no match, assume UTC (offset 0)
    }

    const sign = offsetMatch[1] === '+' ? 1 : -1;
    const hours = parseInt(offsetMatch[2], 10);
    const minutes = offsetMatch[3] ? parseInt(offsetMatch[3], 10) : 0;

    return sign * (hours * 60 + minutes);
}

export function getTimezoneDifferenceInHours(
    src_tz: string,
    dest_tz: string = LOCAL_TIMEZONE,
    date: Date = new Date(),
) {
    const offset1 = getTimezoneOffsetInMinutes(src_tz, date);
    const offset2 = getTimezoneOffsetInMinutes(dest_tz, date);

    // Calculate the difference in hours
    return (offset1 - offset2) / 60;
}

/**
 * Get the hours and minutes of a date as they appear in a target timezone.
 * Returns { hours, minutes } in the wall-clock time of the given timezone.
 */
export function getTimeInTimezone(
    date: Date | number,
    tz?: string,
): { hours: number; minutes: number } {
    if (!tz) {
        const d = new Date(date);
        return { hours: d.getHours(), minutes: d.getMinutes() };
    }
    const [hours, minutes] = formatTimeInTimezone(date, tz)
        .split(':')
        .map(Number);
    return { hours, minutes };
}

/**
 * Get noon, in `to_tz`, of the calendar day that `date` falls on in `from_tz`.
 * Use it to move a picked day to another timezone. Midnight in one timezone
 * can be the previous day in another.
 */
export function sameDayInTimezone(
    date: Date | number,
    from_tz: string,
    to_tz: string,
): number {
    const day = toZonedTime(date, from_tz || LOCAL_TIMEZONE);
    const noon = set(day, {
        hours: 12,
        minutes: 0,
        seconds: 0,
        milliseconds: 0,
    });
    return fromZonedTime(noon, to_tz || LOCAL_TIMEZONE).valueOf();
}

// Reuse one formatter while building a menu of times for the same zone.
let clock: { zone: string; formatter: Intl.DateTimeFormat };

/**
 * Format a date's time as 'HH:mm' in a target timezone.
 * If no timezone is provided, uses the local timezone.
 */
export function formatTimeInTimezone(date: Date | number, tz?: string): string {
    if (!tz) {
        const local = new Date(date);
        return `${padLength(local.getHours(), 2)}:${padLength(local.getMinutes(), 2)}`;
    }
    // A browser-local Date cannot represent times in the browser's DST gap.
    if (clock?.zone !== tz) {
        clock = {
            zone: tz,
            formatter: new Intl.DateTimeFormat('en-GB', {
                timeZone: tz,
                hourCycle: 'h23',
                hour: '2-digit',
                minute: '2-digit',
            }),
        };
    }
    return clock.formatter.format(date);
}

/**
 * Set hours and minutes on a date, interpreting them as wall-clock time in the
 * given timezone, and return the resulting UTC epoch milliseconds.
 * If no timezone is provided, interprets in local timezone.
 */
export function setTimeInTimezone(
    date: Date | number,
    hours: number,
    minutes: number,
    tz?: string,
): number {
    if (!tz) {
        const d = set(new Date(date), { hours, minutes });
        return startOfMinute(d).valueOf();
    }
    const day = formatInTimeZone(date, tz, 'yyyy-MM-dd');
    return zonedHourStart(day, tz, hours + minutes / 60).valueOf();
}
