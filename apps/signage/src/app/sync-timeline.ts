import { MediaAnimation } from '@placeos/ts-client/compat';
import { isMediaValid } from './media-helpers';
import { MediaPlayerItem } from './types';

/**
 * Synchronised (video wall) playback, as pure functions of the shared clock.
 *
 * Every display in a wall receives the same playlist and the same start time
 * (`effective_at`). Each works out on its own which item is on screen at any
 * moment, so they agree without coordinating:
 *
 *     position = (now - origin) mod (total duration of the playable items)
 */

/** The `sync` block of a display response, for a display in a video wall */
export interface SyncInfo {
    /** Zone describing the wall */
    zone_id: string;
    /** Wall grid, one string per row: `1` is a display, `0` empty space */
    layout: string[];
    /** This display's index among the `1`s, row by row */
    index: number;
    /** This display's cell in the grid */
    column: number;
    row: number;
    /** Size of the grid */
    columns: number;
    rows: number;
    /** When the timeline of this payload starts, in server unix ms */
    effective_at: number;
}

/** What should be on screen at a moment of the timeline */
export interface TimelineSlot {
    item: MediaPlayerItem;
    /** Index of the item in the playable list */
    index: number;
    /** Shared time the item started, in unix ms */
    started_at: number;
    /** Shared time the item ends and the next one starts */
    ends_at: number;
    /** The item that plays after this one */
    next: MediaPlayerItem;
}

/** The `sync` block of a display, or null when it isn't part of a wall */
export function parseSync(value: unknown): SyncInfo | null {
    if (!value || typeof value !== 'object') return null;
    const sync = value as Record<string, unknown>;
    const numbers = [
        'index',
        'column',
        'row',
        'columns',
        'rows',
        'effective_at',
    ] as const;
    if (numbers.some((key) => !Number.isFinite(sync[key]))) return null;
    if (typeof sync.zone_id !== 'string' || !Array.isArray(sync.layout)) {
        return null;
    }
    if ((sync.columns as number) < 1 || (sync.rows as number) < 1) return null;
    return {
        zone_id: sync.zone_id,
        layout: sync.layout.filter((row) => typeof row === 'string'),
        index: sync.index as number,
        column: sync.column as number,
        row: sync.row as number,
        columns: sync.columns as number,
        rows: sync.rows as number,
        effective_at: sync.effective_at as number,
    };
}

/** Whether the player shows `item` in an image element */
export function isImageItem(item: MediaPlayerItem) {
    return item.type === 'image' || item.type === 'external_image';
}

/**
 * Whether an item can be part of a synchronised timeline: its length must be
 * known ahead of time. Play-through plugins end when they report it, so every
 * display would end them at a different time.
 */
export function isSyncPlayable(item: MediaPlayerItem) {
    if (!item?.id || !(item.duration > 0)) return false;
    switch (item.type) {
        case 'image':
        case 'external_image':
        case 'video':
        case 'webpage':
            return true;
        case 'plugin':
            return (
                !!item.plugin && item.plugin.playback_type !== 'playsthrough'
            );
        default:
            return false;
    }
}

/**
 * The transition a synchronised display uses. Slides would cross panel
 * edges at different times, so only cut and cross fade are supported, and
 * anything else becomes a cross fade.
 */
export function syncAnimation(animation: MediaAnimation) {
    return animation === MediaAnimation.Cut
        ? MediaAnimation.Cut
        : MediaAnimation.CrossFade;
}

/** Items of `playlist` that can play on a wall at `now` */
export function playableItems(playlist: MediaPlayerItem[], now: number) {
    return (playlist || []).filter(
        (item) => isSyncPlayable(item) && isMediaValid(item, now),
    );
}

/**
 * What is on screen at `now` for a timeline of `items` that started at
 * `origin`. Null before the timeline starts or when nothing can play.
 */
export function resolveTimeline(
    items: MediaPlayerItem[],
    origin: number,
    now: number,
): TimelineSlot | null {
    if (!items.length || now < origin) return null;
    const total = items.reduce((sum, item) => sum + item.duration, 0);
    if (!(total > 0)) return null;
    let position = (now - origin) % total;
    const cycle_start = now - position;
    let started_at = cycle_start;
    for (let index = 0; index < items.length; index++) {
        const item = items[index];
        if (position < item.duration) {
            return {
                item,
                index,
                started_at,
                ends_at: started_at + item.duration,
                next: items[(index + 1) % items.length],
            };
        }
        position -= item.duration;
        started_at += item.duration;
    }
    return null;
}

/** Total duration of one pass through `items` */
export function timelineLength(items: MediaPlayerItem[]) {
    return items.reduce((sum, item) => sum + item.duration, 0);
}

/**
 * What a synchronised display shows when it can't keep in step with the rest
 * of the wall: the first image of the playlist, which needs neither a clock
 * nor the network to show. Null means a black screen.
 */
export function fallbackItem(playlist: MediaPlayerItem[], now: number) {
    const images = (playlist || []).filter(
        (item) => item?.id && isImageItem(item),
    );
    return images.find((item) => isMediaValid(item, now)) || null;
}

/** A 32 bit hash of `value`, to seed the shuffle */
function hashString(value: string) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) {
        hash ^= value.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

/** A deterministic random number generator (mulberry32) */
function seededRandom(seed: number) {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * A shuffled order of `length` indexes that is the same on every display
 * given the same `seed`, so a random playlist plays in one order on a wall.
 */
export function seededOrder(length: number, seed: string) {
    const random = seededRandom(hashString(seed));
    const order = Array.from({ length }, (_, index) => index);
    for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
}
