import { CalendarEvent, i18n, zonedHourStart } from '@placeos/common';
import { format } from 'date-fns';

export function isActiveRoomTimelineEvent(event: CalendarEvent): boolean {
    const state = (event as any).state;
    const status = (event as any).status;
    return (
        !event.deleted &&
        !(event as any).rejected &&
        event.type !== 'cancelled' &&
        status !== 'cancelled' &&
        status !== 'declined' &&
        state !== 'cancelled'
    );
}

interface TimelineSpace {
    id: string;
    email?: string;
}

/**
 * Group events by the spaces that they book. An event matches a space when a
 * resource or the system has the ID or email of the space. An event with
 * many rooms is in the list of each room. Each list keeps the input order.
 *
 * Builds lookup maps once, so the cost is near events + spaces + matches,
 * not spaces * events.
 */
export function groupRoomTimelineEvents(
    spaces: TimelineSpace[],
    events: CalendarEvent[],
): Record<string, CalendarEvent[]> {
    // Map keys can be undefined, which keeps the result of the old
    // `item.email === space.email` check when both emails are missing
    const by_id = new Map<unknown, number[]>();
    const by_email = new Map<unknown, number[]>();
    const add = (map: Map<unknown, number[]>, key: unknown, index: number) => {
        const list = map.get(key);
        if (!list) map.set(key, [index]);
        else if (list[list.length - 1] !== index) list.push(index);
    };
    events.forEach((event, index) => {
        for (const item of event.resources || []) {
            add(by_id, item.id, index);
            add(by_email, item.email, index);
        }
        add(by_id, event.system?.id, index);
        add(by_email, event.system?.email, index);
    });
    const event_map: Record<string, CalendarEvent[]> = {};
    for (const space of spaces) {
        const indexes = new Set([
            ...(by_id.get(space.id) || []),
            ...(by_email.get(space.email) || []),
        ]);
        event_map[space.id] = [...indexes]
            .sort((a, b) => a - b)
            .map((index) => events[index]);
    }
    return event_map;
}

/** Time range of the shown hours, as Unix milliseconds */
export interface TimelineWindow {
    start: number;
    end: number;
}

/**
 * Start and end of the shown hours on the day of `date`. When `timezone` is
 * set, the hours are in that timezone.
 */
export function timelineWindow(
    date: number,
    block_start: number,
    block_end: number,
    timezone: string,
): TimelineWindow {
    const day = format(date, 'yyyy-MM-dd');
    return {
        start: zonedHourStart(day, timezone, block_start).valueOf(),
        end: zonedHourStart(day, timezone, block_end).valueOf(),
    };
}

/** Group the active events that overlap `window` by the spaces they book. */
export function timelineEvents(
    spaces: TimelineSpace[],
    events: CalendarEvent[],
    window: TimelineWindow,
): Record<string, CalendarEvent[]> {
    return groupRoomTimelineEvents(
        spaces,
        events.filter(
            (event) =>
                isActiveRoomTimelineEvent(event) &&
                event.date_end >= window.start &&
                event.date <= window.end,
        ),
    );
}

/** Each concurrent booking needs its own track. Reuse it as soon as it ends. */
export function timelineLayout<T extends TimelineSpace>(
    spaces: T[],
    events: Record<string, CalendarEvent[]>,
    window: TimelineWindow,
) {
    let size = 0;
    const rooms = spaces.map((space) => {
        const offset = size;
        const ends: number[] = [];
        const items = [...(events[space.id] || [])]
            .filter((e) => e.date_end > window.start && e.date < window.end)
            .sort((a, b) => a.date - b.date)
            .map((event) => {
                const start = Math.max(window.start, event.date);
                const end = Math.min(window.end, event.date_end);
                const free = ends.findIndex((time) => time <= start);
                const track = free < 0 ? ends.length : free;
                ends[track] = end;
                return {
                    event,
                    track: offset + track,
                    start,
                    duration: (end - start) / 60_000,
                };
            });
        const count = Math.max(1, ends.length);
        size += count;
        return { space, offset, items, count };
    });
    return { rooms, size };
}

const HOUR_MS = 3600000;

/** Some clock changes produce a partial final hour. */
export function timelineRange(window: TimelineWindow) {
    return (
        Math.max(0, Math.min(25, (window.end - window.start) / HOUR_MS)) || 1
    );
}

/** Use elapsed hours so the grid skips or repeats a daylight-saving hour. */
export function timelineHours(window: TimelineWindow) {
    const length = Math.ceil(timelineRange(window));
    return Array.from({ length }, (_, i) => window.start + i * HOUR_MS);
}

export function timelineOffset(date: number, window: TimelineWindow): number {
    const elapsed = Math.max(0, date - window.start);
    return +((elapsed / Math.max(1, window.end - window.start)) * 100).toFixed(
        2,
    );
}

/** Length of `duration` minutes as a percent of the shown hours. */
export function timelineLength(duration: number, block_range: number): number {
    return +(
        (Math.min(block_range, duration / 60) / block_range) *
        100
    ).toFixed(2);
}

// The ticks, cards and tooltips all use the same clock on each render.
let clock: { timezone: string; format: string; formatter: Intl.DateTimeFormat };

/** Format the instant directly so a gap in the browser clock cannot shift it. */
export function timelineTime(date: number, format: string, timezone: string) {
    if (clock?.timezone !== timezone || clock?.format !== format) {
        const use_24_hours = format === 'HH:mm';
        clock = {
            timezone,
            format,
            formatter: new Intl.DateTimeFormat('en-US', {
                timeZone: timezone || undefined,
                hourCycle: use_24_hours ? 'h23' : 'h12',
                hour: use_24_hours ? '2-digit' : 'numeric',
                minute: '2-digit',
            }),
        };
    }
    return clock.formatter.format(date).replace(/\s/, ' ');
}

/** A half-hour clock change can put later ticks on the half hour. */
export function timelineHourLabel(
    hour: number,
    use_24_hours: boolean,
    timezone: string,
) {
    const label = timelineTime(
        hour,
        use_24_hours ? 'HH:mm' : 'h:mm a',
        timezone,
    );
    return use_24_hours ? label : label.replace(':00 ', ' ');
}

/** Tooltip text for a booking on the timeline. */
export function timelineTooltip(
    event: CalendarEvent,
    time_format: string,
    timezone = '',
): string {
    const time = (date: number) => timelineTime(date, time_format, timezone);
    const when = event.all_day
        ? i18n('COMMON.ALL_DAY')
        : `${time(event.date)}–${time(event.date_end)}`;
    const status = i18n(
        event.status === 'tentative'
            ? 'APP.CONCIERGE.BOOKING_STATUS_PENDING'
            : 'APP.CONCIERGE.BOOKING_STATUS_APPROVED',
    );
    return [
        event.title,
        when,
        event.organiser?.name || event.host,
        status,
    ].join(' · ');
}
