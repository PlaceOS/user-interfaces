import {
    cronDaySlots,
    cronParts,
    DEFAULT_PLAY_PERIOD_MINUTES,
    doesCronMatchDay,
    hasPlayableScheduleMask,
    isPlayOnceSchedule,
    mediaAnimation,
    parsePlayAtLocal,
    SINGLE_PASS_TRIGGER_WINDOW_MS,
} from '@placeos/common';
import {
    type PlaylistItem,
    type PlaylistItemSchedule,
    type PlaylistSchedule,
} from '@placeos/ts-client';
import { type MediaAnimation } from '@placeos/ts-client/compat';
import { format, fromUnixTime, getUnixTime } from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import { nextCronDates } from './signage-cron.util';
import { mediaUrl, uploadUrl } from './signage-url.util';

/** Format a date as a `play_at_local` value in the viewer's timezone. */
export function formatPlayAtLocal(date: Date | number) {
    return format(date, "yyyy-MM-dd'T'HH:mm:ss");
}

/**
 * Start of a play once schedule, or null for a recurring schedule.
 * The viewer's timezone resolves `play_at_local` values.
 */
export function playOnceStart(schedule: Partial<PlaylistSchedule>) {
    if (schedule.play_at) return fromUnixTime(schedule.play_at);
    const local_time = parsePlayAtLocal(schedule.play_at_local);
    return local_time === null ? null : new Date(local_time);
}

/**
 * Default animation of a playlist. The API returns the index of the
 * animation, e.g. 0 for the default and 1 for a cut.
 *
 * The player treats the default as its own transition, not as a cut, so
 * the two must not be merged.
 */
export function playlistAnimation(playlist: {
    default_animation?: number | null;
}): MediaAnimation {
    return mediaAnimation(playlist.default_animation);
}

/** Thumbnail of a media item. Empty for an item without a thumbnail, which
 * would otherwise render as a broken image. */
export function playlistMediaThumbnailUrl(item: PlaylistItem) {
    if (!item?.thumbnail_id) return '';
    return item.id
        ? `/api/engine/v2/signage/media/${item.id}/thumbnail`
        : uploadUrl(item.thumbnail_id);
}

export function playlistMediaUrl(item: PlaylistItem) {
    return mediaUrl(item);
}

export function playlistMediaIcon(item: PlaylistItem) {
    return item?.media_type === 'video'
        ? 'video_library'
        : item?.media_type === 'webpage'
          ? 'http'
          : item?.media_type === 'plugin'
            ? 'extension'
            : 'image';
}

/** Saved item of a playlist with the media it plays */
export interface PlaylistItemEntry {
    /** Saved item id: a media id, or a schedule item id in a distribution playlist */
    id: string;
    media: PlaylistItem;
}

type PlaylistMediaList = {
    items?: readonly string[] | null;
    media?: readonly PlaylistItem[] | null;
    schedules?: readonly PlaylistItemSchedule[] | null;
};

/**
 * Saved items of a playlist that resolve to media, in saved order. Items
 * whose media cannot be found are left out. The media and schedule lists
 * can still hold removed items, so only the saved items are shown.
 */
export function playlistItemEntries(
    list: PlaylistMediaList,
): PlaylistItemEntry[] {
    const media_by_id = new Map(
        (list.media || []).map((item) => [item.id, item]),
    );
    // Distribution playlist items reference schedule item ids, not media ids
    for (const schedule of list.schedules || []) {
        if (!schedule.media?.id) continue;
        if (schedule.id) media_by_id.set(schedule.id, schedule.media);
        if (schedule.item_id) {
            media_by_id.set(schedule.item_id, schedule.media);
        }
    }
    return (list.items || []).flatMap((id) => {
        const item = media_by_id.get(id);
        return item ? [{ id, media: item }] : [];
    });
}

export function playlistMediaItems(list: PlaylistMediaList) {
    return playlistItemEntries(list).map(({ media }) => media);
}

/**
 * Media id of each saved item, in saved order. Distribution playlist items
 * are schedule item ids, so they map to the media that they schedule.
 */
export function playlistItemMediaIds(list: {
    items?: readonly string[] | null;
    schedules?: readonly PlaylistItemSchedule[] | null;
}) {
    const schedule_map = playlistItemScheduleMap(list);
    return (list.items || []).map((id) => {
        const schedule = schedule_map.get(id);
        return schedule?.media?.id || schedule?.item_id || id;
    });
}

/**
 * Apply a new order of the shown playlist items to the saved item ids.
 * Items that are not shown keep their position, e.g. items without media
 * or items that another user added. Each saved item is used once, so an id
 * that the saved list no longer has is not added back, and repeated items
 * keep their count.
 * @param item_ids Saved item ids of the playlist
 * @param ordered_ids Ids of the shown items, in the new order
 */
export function reorderPlaylistItemIds(
    item_ids: readonly string[],
    ordered_ids: readonly string[],
) {
    const available = new Map<string, number>();
    for (const id of item_ids) available.set(id, (available.get(id) || 0) + 1);
    const ordered = ordered_ids.filter((id) => {
        const count = available.get(id) || 0;
        if (count) available.set(id, count - 1);
        return count > 0;
    });
    // Slots of the shown items, which take the new order
    const shown = new Map<string, number>();
    for (const id of ordered) shown.set(id, (shown.get(id) || 0) + 1);
    let next_index = 0;
    return item_ids.map((id) => {
        const count = shown.get(id) || 0;
        if (!count) return id;
        shown.set(id, count - 1);
        return ordered[next_index++];
    });
}

export function playlistMediaIds(list: PlaylistMediaList) {
    return playlistMediaItems(list).map((item) => item.id);
}

export function playlistItemScheduleMap(list: {
    schedules?: readonly PlaylistItemSchedule[] | null;
}) {
    const map = new Map<string, PlaylistItemSchedule>();
    for (const item of list.schedules || []) {
        if (item.id) map.set(item.id, item);
        if (item.item_id) map.set(item.item_id, item);
        if (item.media?.id) map.set(item.media.id, item);
    }
    return map;
}

/**
 * Play length of a schedule in minutes. A schedule without one plays all
 * day. A length of 0 plays the playlist once.
 */
export function playPeriodMinutes(schedule: Partial<PlaylistSchedule>) {
    return Number.isFinite(schedule.play_period)
        ? Math.max(0, schedule.play_period || 0)
        : DEFAULT_PLAY_PERIOD_MINUTES;
}

/** Play time in milliseconds when no other value is set. Matches the signage player. */
const DEFAULT_PLAY_TIME_MS = 15 * 1000;

/**
 * Time in milliseconds to play each item once. Uses the same fallbacks as
 * the signage player: item play time, video length, playlist default, then
 * 15 seconds. Item schedules are not applied.
 * @param items Media items of the playlist
 * @param default_duration Playlist default play time in milliseconds
 */
export function playlistLoopDuration(
    items: readonly Pick<PlaylistItem, 'play_time' | 'video_length'>[],
    default_duration = 0,
) {
    return items.reduce(
        (total, item) =>
            total +
            (item.play_time ||
                item.video_length ||
                default_duration ||
                DEFAULT_PLAY_TIME_MS),
        0,
    );
}

export function playlistScheduleExpiryTooltip(
    schedule: Partial<PlaylistSchedule>,
) {
    return schedule.valid_until
        ? fromUnixTime(schedule.valid_until).toLocaleString()
        : '';
}

/**
 * End of a schedule in Unix seconds, or 0 when it has no end. A play once
 * schedule ends after its play period, or at its end date when that is sooner.
 * A single pass (period 0) ends when the player can no longer start it.
 */
function scheduleEnd(schedule: Partial<PlaylistSchedule>) {
    const start = playOnceStart(schedule);
    const period_seconds =
        playPeriodMinutes(schedule) * 60 ||
        SINGLE_PASS_TRIGGER_WINDOW_MS / 1000;
    const once_end = start ? getUnixTime(start) + period_seconds : 0;
    const ends = [schedule.valid_until || 0, once_end].filter((end) => end);
    return ends.length ? Math.min(...ends) : 0;
}

/** Whether a media item is past its end date. Players skip expired media. */
export function isMediaExpired(
    item: { valid_until?: number | null },
    now = Date.now(),
) {
    return !!item.valid_until && item.valid_until * 1000 < now;
}

/**
 * When a playlist stopped playing, in Unix seconds: its own end date, or the
 * last schedule end when every schedule has ended. 0 while it can play.
 */
export function playlistExpiredAt(
    playlist: {
        valid_until?: number | null;
        schedules?: readonly Partial<PlaylistSchedule>[] | null;
    },
    now = Date.now(),
) {
    if (playlist.valid_until && playlist.valid_until * 1000 < now) {
        return playlist.valid_until;
    }
    const ends = (playlist.schedules || []).map(scheduleEnd);
    if (!ends.length || ends.some((end) => !end || end * 1000 >= now)) {
        return 0;
    }
    return Math.max(...ends);
}

/**
 * When a playlist stops playing, in Unix seconds: the earlier of its own end
 * date and the end of its last schedule, or 0 when it never ends.
 */
export function playlistEndsAt(playlist: {
    valid_until?: number | null;
    schedules?: readonly Partial<PlaylistSchedule>[] | null;
}) {
    const schedules_end = playlistExpiredAt(
        { schedules: playlist.schedules },
        Number.MAX_SAFE_INTEGER,
    );
    const ends = [playlist.valid_until || 0, schedules_end].filter((_) => _);
    return ends.length ? Math.min(...ends) : 0;
}

/** Status badge of a playlist in a list. Null when it needs no badge. */
export type PlaylistStatus =
    | 'expired'
    | 'pending'
    | 'awaiting_approval'
    | 'awaiting_review'
    | null;

/**
 * Status of a playlist for list badges. Expiry uses `playlistExpiredAt`, so
 * lists agree with the content report.
 * @param approvals Approval state by playlist ID. A playlist that is not in
 * it has no approval state, e.g. it does not need approval.
 * @param requests Whether approval was requested, by playlist ID
 */
export function playlistStatus(
    playlist: {
        id: string;
        valid_from?: number | null;
        valid_until?: number | null;
        schedules?: readonly Partial<PlaylistSchedule>[] | null;
    },
    approvals: Record<string, boolean>,
    requests: Record<string, boolean>,
    now = Date.now(),
): PlaylistStatus {
    if (playlistExpiredAt(playlist, now)) return 'expired';
    if (playlist.valid_from && playlist.valid_from * 1000 > now) {
        return 'pending';
    }
    if (!(playlist.id in approvals) || approvals[playlist.id]) return null;
    return requests[playlist.id] ? 'awaiting_review' : 'awaiting_approval';
}

/**
 * Count cron instances from valid_from, before applying the repeating mask.
 * Cache complete days so successive preview times do not recount the past.
 * Call this filter only for timestamps that match the schedule.
 */
export function createScheduleMaskFilter(
    schedule: Partial<PlaylistSchedule>,
    timezone?: string,
): (date: Date) => boolean {
    const mask = schedule.mask || '';
    const size = mask.length;
    const anchor = (schedule.valid_from || 0) * 1000;
    // As in the player: without a mask, nothing plays before valid_from
    if (!size) return (date) => !anchor || date.getTime() >= anchor;
    if (!hasPlayableScheduleMask(schedule)) return () => false;
    if (isPlayOnceSchedule(schedule))
        return (date) => date.getTime() >= anchor && mask[0] === '1';
    const parts = cronParts(schedule.play_cron || '0 0 * * *');
    if (!parts) return () => false;
    const slots = cronDaySlots(parts);
    if (!slots.length) return () => false;
    const wallTime = (date: Date) =>
        timezone ? toZonedTime(date, timezone) : new Date(date);
    const instant = (date: Date) =>
        timezone ? fromZonedTime(date, timezone) : new Date(date);
    const first_day = wallTime(new Date(anchor));
    first_day.setHours(0, 0, 0, 0);
    let cursor = new Date(first_day);
    let preceding = 0;
    let cached_day = NaN;
    let cached_times: number[] = [];
    const countBefore = (day: Date, before: number) => {
        if (!doesCronMatchDay(parts, day)) return 0;
        const next_day = new Date(day);
        next_day.setDate(next_day.getDate() + 1);
        const start = instant(day).getTime();
        const end = instant(next_day).getTime();
        // Normal complete days need no per-minute timezone conversion.
        if (start >= anchor && end <= before && end - start === 86_400_000)
            return slots.length;
        if (cached_day !== day.getTime()) {
            cached_day = day.getTime();
            cached_times = [];
            for (const slot of slots) {
                const wall = new Date(day);
                wall.setHours(0, slot, 0, 0);
                const time = instant(wall);
                if (
                    time.getTime() >= anchor &&
                    wallTime(time).getTime() === wall.getTime()
                ) {
                    cached_times.push(time.getTime());
                }
            }
            cached_times.sort((left, right) => left - right);
        }
        let lower = 0;
        let upper = cached_times.length;
        while (lower < upper) {
            const middle = Math.floor((lower + upper) / 2);
            if (cached_times[middle] < before) lower = middle + 1;
            else upper = middle;
        }
        return lower;
    };
    return (date) => {
        const time = date.getTime();
        if (!Number.isFinite(time) || time < anchor) return false;
        const day = wallTime(date);
        day.setHours(0, 0, 0, 0);
        if (day < cursor) {
            cursor = new Date(first_day);
            preceding = 0;
        }
        for (; cursor < day; cursor.setDate(cursor.getDate() + 1)) {
            preceding = (preceding + countBefore(cursor, Infinity)) % size;
        }
        const index = (preceding + countBefore(day, time)) % size;
        return mask[index] === '1';
    };
}

/**
 * Date and time of a play, e.g. "Mon, Jan 5, 9:00 AM".
 * @param timeZone IANA timezone. The viewer's timezone when not set.
 * @param hour12 12 hour clock when true, 24 hour when false. The viewer's locale decides when not set.
 */
export function formatPlayDateTime(
    date: Date,
    timeZone?: string,
    hour12?: boolean,
) {
    return date.toLocaleString(undefined, {
        timeZone,
        hour12,
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}

function formatPlayTime(date: Date, timeZone?: string) {
    return date.toLocaleTimeString(undefined, {
        timeZone,
        hour: 'numeric',
        minute: '2-digit',
    });
}

/**
 * Last second of a play. Adds elapsed time, as the player does, so a play
 * across a daylight saving change keeps its length. A play period of 0 plays
 * the playlist once, so it ends at its start.
 */
export function playEndTime(start: Date, duration_minutes: number) {
    const duration = Math.max(0, duration_minutes || 0);
    return new Date(
        start.getTime() + duration * 60_000 - (duration > 0 ? 1000 : 0),
    );
}

/**
 * Time range of a play. The end shows only its time when the play ends on
 * the day it starts.
 * @param timeZone IANA timezone. The viewer's timezone when not set.
 */
export function formatPlayDateTimeRange(
    start: Date,
    duration_minutes: number,
    timeZone?: string,
) {
    const end = playEndTime(start, duration_minutes);
    const day = (date: Date) =>
        (timeZone ? toZonedTime(date, timeZone) : date).toDateString();
    const end_text =
        day(start) === day(end)
            ? formatPlayTime(end, timeZone)
            : formatPlayDateTime(end, timeZone);
    return `${formatPlayDateTime(start, timeZone)} – ${end_text}`;
}

interface PlaySession {
    start: Date;
    period: number;
}

/** Next plays of one schedule, inside its validity window and mask. */
function nextSchedulePlays(
    schedule: Partial<PlaylistSchedule>,
    count: number,
    now: number,
): PlaySession[] {
    const period = playPeriodMinutes(schedule);
    if (isPlayOnceSchedule(schedule)) {
        const start = playOnceStart(schedule);
        if (!start) return [];
        const end = playEndTime(start, period);
        const play_at = getUnixTime(start);
        const outside_valid_window =
            (!!schedule.valid_until && play_at > schedule.valid_until) ||
            (!!schedule.valid_from && play_at < schedule.valid_from);
        return end.getTime() >= now &&
            !outside_valid_window &&
            createScheduleMaskFilter(schedule)(start)
            ? [{ start, period }]
            : [];
    }
    if (!hasPlayableScheduleMask(schedule)) return [];
    return nextCronDates(schedule.play_cron || '0 0 * * *', {
        from: Math.max(now + 1, (schedule.valid_from || 0) * 1000),
        until: schedule.valid_until ? schedule.valid_until * 1000 : undefined,
        count,
        allows: createScheduleMaskFilter(schedule),
    }).map((start) => ({ start, period }));
}

/**
 * Time in milliseconds when the schedules next play, from `now`. A play that
 * is under way plays at `now`. Null when no play is left.
 */
export function playlistNextPlayTime(
    schedules: readonly Partial<PlaylistSchedule>[],
    now = Date.now(),
): number | null {
    let next = Infinity;
    for (const schedule of schedules) {
        // Search back one play period, so a play that is under way is found.
        // One-off plays already count until they end.
        const from = isPlayOnceSchedule(schedule)
            ? now
            : now - playPeriodMinutes(schedule) * 60_000;
        const [play] = nextSchedulePlays(schedule, 1, from);
        if (play) next = Math.min(next, Math.max(play.start.getTime(), now));
    }
    return Number.isFinite(next) ? next : null;
}

/** Time ranges of the next plays of all the schedules, earliest first. */
export function playlistNextPlayLabels(
    schedules: readonly Partial<PlaylistSchedule>[],
    count = 5,
    now = Date.now(),
) {
    return schedules
        .flatMap((schedule) => nextSchedulePlays(schedule, count, now))
        .sort((a, b) => a.start.getTime() - b.start.getTime())
        .slice(0, count)
        .map(({ start, period }) => formatPlayDateTimeRange(start, period));
}

/** Time ranges of the next plays of one schedule. */
export function playlistScheduleNextPlayLabels(
    schedule: Partial<PlaylistSchedule>,
    count = 5,
) {
    return playlistNextPlayLabels([schedule], count);
}
