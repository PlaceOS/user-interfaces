import { isParkingBlockout } from '@placeos/bookings';
import { Booking, RecurrenceDays } from '@placeos/common';
import { type Asset } from '@placeos/ts-client';
import { endOfDay, getUnixTime, startOfDay } from 'date-fns';
import { formatInTimeZone, fromZonedTime, toZonedTime } from 'date-fns-tz';

/**
 * Period of a bay blockout in unix seconds. `start` is 00:00 of the first
 * day and `end` is 23:59:59 of the last day, in the timezone of the bay.
 */
export interface BlockoutRange {
    start: number;
    end: number;
}

/** Existing blockout series of a bay and its period */
export interface ExistingBlockout {
    booking: Booking;
    range: BlockoutRange;
}

/**
 * Change to an existing blockout so that a new blockout can use its days.
 * `keep` holds the parts of the old period that stay. No parts means delete
 * the old blockout. Two parts means the new blockout splits the old one.
 */
export interface BlockoutChange {
    booking: Booking;
    keep: BlockoutRange[];
}

/** Every day of the week, for a daily series */
const ALL_DAYS =
    RecurrenceDays.SUNDAY |
    RecurrenceDays.MONDAY |
    RecurrenceDays.TUESDAY |
    RecurrenceDays.WEDNESDAY |
    RecurrenceDays.THURSDAY |
    RecurrenceDays.FRIDAY |
    RecurrenceDays.SATURDAY;

/** Read the wall clock time of `date` as a time in `timezone` */
function inZone(date: Date, timezone: string) {
    return timezone ? fromZonedTime(date, timezone) : date;
}

/**
 * Blockout period for the days picked in the date picker. The picker gives
 * local midnights, so use their calendar dates in the timezone of the bay.
 */
export function blockoutRange(
    start_day: number,
    end_day: number,
    timezone: string,
): BlockoutRange {
    return {
        start: getUnixTime(inZone(startOfDay(start_day), timezone)),
        end: getUnixTime(inZone(endOfDay(end_day), timezone)),
    };
}

/** Unix seconds of 23:59:59 on the day of `time` in `timezone` */
function dayEnd(time: number, timezone: string) {
    const zoned = timezone ? toZonedTime(time * 1000, timezone) : time * 1000;
    return getUnixTime(inZone(endOfDay(zoned), timezone));
}

/**
 * Booking time and recurrence fields for a blockout period. A period of
 * one day is a single all day booking. A longer period is a daily series
 * whose first instance is the first day.
 */
export function blockoutTimeFields(range: BlockoutRange, timezone: string) {
    const first_end = dayEnd(range.start, timezone);
    const recurring = first_end < range.end;
    return {
        booking_start: range.start,
        booking_end: first_end,
        all_day: true,
        timezone,
        recurrence_type: recurring ? ('daily' as const) : ('none' as const),
        recurrence_days: recurring ? ALL_DAYS : undefined,
        recurrence_interval: recurring ? 1 : undefined,
        recurrence_end: recurring ? range.end : undefined,
        extension_data: {
            blockout_start: range.start,
            blockout_end: range.end,
        },
    };
}

/**
 * Period of a blockout booking. New blockouts store it in their extension
 * data, because an instance of a series does not know the series start.
 */
export function rangeOfBlockout(booking: Booking): BlockoutRange {
    const data = booking.extension_data || {};
    const start = Number(data.blockout_start) || booking.booking_start;
    const end =
        Number(data.blockout_end) ||
        booking.recurrence_end ||
        booking.booking_end;
    return { start, end };
}

/**
 * Text of a blockout period in the timezone of the booking, such as
 * `Dec 03 - 24`, `Dec 28 - Jan 04` when the month changes, or `Dec 03`
 * for one day
 */
export function blockoutRangeLabel(booking: Booking) {
    const { start, end } = rangeOfBlockout(booking);
    const format = (time: number, pattern: string) =>
        formatInTimeZone(time * 1000, booking.timezone, pattern);
    if (format(start, 'yyyy-MM-dd') === format(end, 'yyyy-MM-dd')) {
        return format(start, 'MMM dd');
    }
    const same_month = format(start, 'yyyy-MM') === format(end, 'yyyy-MM');
    return `${format(start, 'MMM dd')} - ${format(end, same_month ? 'dd' : 'MMM dd')}`;
}

/** Whether two periods share a second */
function overlaps(a: BlockoutRange, b: BlockoutRange) {
    return a.start <= b.end && b.start <= a.end;
}

/**
 * Whether the booking stops a blockout from being free. Requests that have
 * no bay, other blockouts and bookings that are not active do not count.
 */
export function isBlockoutClash(booking: Booking, range: BlockoutRange) {
    return (
        !!booking.asset_id &&
        !booking.asset_id.startsWith('unallocated') &&
        !isParkingBlockout(booking) &&
        !booking.deleted &&
        booking.status !== 'cancelled' &&
        booking.status !== 'declined' &&
        booking.status !== 'ended' &&
        overlaps(range, {
            start: booking.booking_start,
            end: booking.booking_end - 1,
        })
    );
}

/** Key of one instance of a booking */
function instanceKey(booking: Booking) {
    return `${booking.id}:${booking.instance || ''}`;
}

/**
 * Bookings of the bay that clash with a blockout period, in order of start
 * time. Each instance of a series is a separate clash.
 */
export function blockoutClashes(
    bookings: Booking[],
    asset_id: string,
    range: BlockoutRange,
): Booking[] {
    const seen = new Set<string>();
    return bookings
        .filter((booking) => {
            if (booking.asset_id !== asset_id) return false;
            if (!isBlockoutClash(booking, range)) return false;
            const key = instanceKey(booking);
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        })
        .sort((a, b) => a.booking_start - b.booking_start);
}

/** Text of a bay, such as its number */
export function bayLabel(space: Asset) {
    return space.identifier || space.name || space.id;
}

/**
 * Bays in order of clash count, then bay number. Numbers in the labels sort
 * by value, so bay 9 comes before bay 10.
 */
export function sortBaysByClashes(
    spaces: Asset[],
    counts: Record<string, number>,
): Asset[] {
    return [...spaces].sort(
        (a, b) =>
            (counts[a.id] || 0) - (counts[b.id] || 0) ||
            bayLabel(a).localeCompare(bayLabel(b), undefined, {
                numeric: true,
                sensitivity: 'base',
            }),
    );
}

/** Whether `search` starts at the start of a word in `label`. Case is ignored. */
export function matchesWordStart(label: string, search: string) {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    const text = label.toLowerCase();
    return [...text.matchAll(/[a-z0-9]+/g)].some((word) =>
        text.startsWith(term, word.index),
    );
}

/**
 * Blockout series of the bay, each once. `exclude_id` leaves out the
 * blockout that the user edits.
 */
export function existingBlockouts(
    bookings: Booking[],
    asset_id: string,
    exclude_id = '',
): ExistingBlockout[] {
    const seen = new Set<string>();
    const list: ExistingBlockout[] = [];
    for (const booking of bookings) {
        if (
            booking.asset_id !== asset_id ||
            !isParkingBlockout(booking) ||
            booking.deleted ||
            booking.status === 'cancelled' ||
            booking.id === exclude_id ||
            seen.has(booking.id)
        ) {
            continue;
        }
        seen.add(booking.id);
        list.push({ booking, range: rangeOfBlockout(booking) });
    }
    return list;
}

/**
 * Changes to existing blockouts that give their days in `next` to the new
 * blockout. The days of the old blockouts outside `next` stay blocked.
 */
export function blockoutChanges(
    existing: ExistingBlockout[],
    next: BlockoutRange,
): BlockoutChange[] {
    const changes: BlockoutChange[] = [];
    for (const { booking, range } of existing) {
        if (!overlaps(range, next)) continue;
        const keep: BlockoutRange[] = [];
        if (range.start < next.start) {
            keep.push({ start: range.start, end: next.start - 1 });
        }
        if (range.end > next.end) {
            keep.push({ start: next.end + 1, end: range.end });
        }
        changes.push({ booking, keep });
    }
    return changes;
}

/** What a blockout save writes, from `save()` of the blockout modal */
export interface BlockoutPlan {
    /** Bookings to move to the wait list, from `blockoutClashes` */
    clashes: Booking[];
    /** Old blockouts to shrink or split, from `blockoutChanges` */
    changes: BlockoutChange[];
    range: BlockoutRange;
    timezone: string;
    /** ID of the blockout that the user edits, if any */
    editing_id?: string;
    /** Blockout booking for a period. No reason uses the reason of the form. */
    blockout(range: BlockoutRange, reason?: string): Booking;
}

/** API calls of a blockout save. Tests give fakes. */
export interface BlockoutWrites {
    /** `ParkingApproval.move_to_waitlist` with these arguments */
    moveToWaitlist(args: (string | number)[]): Promise<unknown>;
    create(booking: Booking): Promise<Booking>;
    update(id: string, data: Partial<Booking>): Promise<Booking>;
    approve(id: string): Promise<unknown>;
    remove(id: string): Promise<unknown>;
}

/**
 * Save a blockout. The writes go in this order, because the bay cannot have
 * two bookings at one time:
 * 1. Move each clash to the wait list. An instance of a series moves alone.
 * 2. Shrink, split or remove the old blockouts that share days.
 * 3. Create the blockout, or update the blockout that the user edits.
 * Each saved blockout is then approved, so that the bay shows as taken.
 */
export async function saveBlockout(plan: BlockoutPlan, writes: BlockoutWrites) {
    for (const { id, instance } of plan.clashes) {
        await writes.moveToWaitlist(instance ? [id, instance] : [id]);
    }
    for (const change of plan.changes) {
        await keepParts(change, plan, writes);
    }
    const blockout = plan.blockout(plan.range);
    const saved = plan.editing_id
        ? await writes.update(plan.editing_id, blockout)
        : await writes.create(blockout);
    await approveSaved(saved, writes);
}

/**
 * Shrink an old blockout to the parts that stay. Removes it when no part
 * stays. The second part of a split becomes a new blockout. If that fails,
 * the old blockout gets back its full period.
 */
async function keepParts(
    { booking, keep }: BlockoutChange,
    plan: BlockoutPlan,
    writes: BlockoutWrites,
) {
    const [first, second] = keep;
    if (!first) {
        await writes.remove(booking.id);
        return;
    }
    const setRange = (range: BlockoutRange) => {
        const time = blockoutTimeFields(range, plan.timezone);
        return writes.update(booking.id, {
            ...time,
            extension_data: {
                ...booking.extension_data,
                ...time.extension_data,
            },
        });
    };
    await setRange(first);
    if (!second) return;
    const part = plan.blockout(second, booking.extension_data?.reason || '');
    const saved = await writes.create(part).catch(async (e) => {
        await setRange(rangeOfBlockout(booking));
        throw e;
    });
    // A part that is not approved still holds the bay. Edit approves it.
    await approveSaved(saved, writes);
}

async function approveSaved(saved: Booking, writes: BlockoutWrites) {
    if (saved?.id && saved.status !== 'approved') {
        await writes.approve(saved.id);
    }
}
