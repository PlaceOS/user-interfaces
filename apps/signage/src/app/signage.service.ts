import { computed, inject, Injectable, signal } from '@angular/core';
import {
    API_PATH,
    AsyncHandler,
    cleanObject,
    DEFAULT_PLAY_PERIOD_MINUTES,
    getModule,
    hasPlayableScheduleMask,
    isPlayOnceSchedule,
    mediaAnimation,
    MINUTES,
    parsePlayAtLocal,
    placeFetch,
    randomInt,
    scoped_log,
    SECONDS,
    shuffleArray,
    SINGLE_PASS_TRIGGER_WINDOW_MS,
    withTimeout,
} from '@placeos/common';
import {
    type PlaylistSchedule as ApiPlaylistSchedule,
    type Playlist,
    signage,
    signage_plugins,
    type SignagePlugin,
    type SignageTemplateMapping,
} from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import {
    getLastCronRunTimestampInRange,
    getNextCronRunTimestampInRange,
} from './cron-helpers';
import { MediaCacheService } from './media-cache.service';
import {
    isMediaValid,
    mockTimeState,
    setTimeSource,
    time,
    validateMedia,
} from './media-helpers';
import { type DisplayMedia, displayMedia, displayPlugin } from './signage-data';
import { localNow, parseServerTiming, sync_clock } from './sync-clock';
import { parseSync, seededOrder } from './sync-timeline';
import { MediaPlayerItem } from './types';
import { recordHeartbeat, watchdogState } from './watchdog';

/** Base interval for re-evaluating time-based playlist schedules */
const SCHEDULE_TICK_MS = 15 * SECONDS;
/** Shortest schedule re-evaluation delay when debug time is fast-forwarding */
const MIN_SCHEDULE_TICK_MS = 250;

const DISPLAY_KEY = 'PlaceOS.SIGNAGE.display_details';

/**
 * Synchronised (video wall) displays evaluate schedules on a shared grid of
 * this spacing, at the grid instant, so every display in a wall sees a
 * schedule open or close at the same moment, however its timers drift.
 */
const SYNC_SCHEDULE_GRID_MS = SCHEDULE_TICK_MS;
/** How long after a grid instant a synchronised display re-evaluates */
const SYNC_TICK_LEAD_MS = 20;
/**
 * How long a synchronised display keeps playing in step after it last reached
 * the backend. Its clock drifts without new samples, so after this it falls
 * back to a static item rather than drift out of step with the wall.
 */
export const SYNC_OFFLINE_LIMIT_MS = 20 * MINUTES;
/** Spacing of the extra polls that sync the clock when a wall display starts */
const SYNC_BURST_INTERVAL_MS = 2 * SECONDS;
/** Most extra polls taken to sync the clock in a row */
const SYNC_BURST_MAX = 6;
/** Longest delay `setTimeout` supports */
const MAX_TIMEOUT_MS = 2 ** 31 - 1;

/** Server time rounded down to the synchronised schedule grid */
function syncScheduleTime() {
    const now = sync_clock.now();
    return now - (now % SYNC_SCHEDULE_GRID_MS);
}

export interface MediaEvent {
    type: 'media_count' | 'playlist_count' | 'playlist_through';
    ref_id: string;
}

export interface PlaylistOverride {
    ends_at: number;
    playlist: MediaPlayerItem[];
    /**
     * When the scheduled runs of the override started. Synchronised displays
     * play the override from this time, so it is in step across the wall.
     */
    starts_at?: number;
    schedule_keys?: string[];
    /** When the last of its scheduled runs stops being detected as active */
    schedule_window_end?: number;
}

interface SignageMetrics {
    play_through_counts: Record<string, number>;
    playlist_counts: Record<string, number>;
    media_counts: Record<string, number>;
}

/**
 * Background schedules join normal playback; takeover schedules override it.
 * `single-pass` is the subset of takeovers that play once (`play_period` 0).
 */
type ScheduleKind = 'background' | 'takeover' | 'single-pass';

/** A playlist schedule from the API, which can omit any field */
type PlaylistSchedule = Partial<ApiPlaylistSchedule>;

interface ActivePlaylistSchedule {
    playlist: Playlist;
    schedule: PlaylistSchedule;
    starts_at: number;
    /** End of the window in which this run counts as active */
    ends_at: number;
    /** When the run's media stops being valid; 0 means it never expires */
    expires_at: number;
    key: string;
}

/** Raw display details as the API returns them */
interface DisplayPayload {
    readonly id?: string;
    readonly [key: string]: unknown;
}

/** HTTP validators of a display response */
interface DisplayValidators {
    etag: string;
    last_modified: string;
}

interface DisplayFetch {
    payload: DisplayPayload;
    /** Validators of the response; null when the backend could not be reached */
    validators: DisplayValidators | null;
}

interface PlaylistMediaReference {
    id: string;
    playlist_id: string;
    valid_from: number;
    valid_until: number;
}

function emptyMetrics(): SignageMetrics {
    return { play_through_counts: {}, playlist_counts: {}, media_counts: {} };
}

const EMPTY_METRICS = JSON.stringify(emptyMetrics());
const METRIC_TYPES: readonly (keyof SignageMetrics)[] = [
    'play_through_counts',
    'playlist_counts',
    'media_counts',
];

/** How far ahead media for a not-yet-active scheduled playlist is downloaded */
const MEDIA_CACHE_LOOK_AHEAD_SECONDS = 24 * 60 * 60;
/** Minimum delay between recovery downloads of a single missing media file */
const MEDIA_RECOVERY_INTERVAL_MS = 15 * SECONDS;
/** How often the display details are re-fetched from the backend */
const POLL_INTERVAL_MS = 1 * MINUTES;
/** Longest a single display fetch may run before it is abandoned */
const DISPLAY_FETCH_TIMEOUT_MS = 30 * SECONDS;
/** How long without a poll attempt before the poll timer is rebuilt */
const POLL_WATCHDOG_MS = 3 * MINUTES;
/** First delay before retrying a media cache sync that had failures */
const CACHE_RETRY_BASE_MS = 15 * SECONDS;
/** Ceiling for the media cache retry backoff */
const CACHE_RETRY_MAX_MS = 5 * MINUTES;
/**
 * Longest a URL resolution waits on the cache. Under the player's own cap, so
 * a download that is still running is left to finish in the background while
 * the item plays from the server.
 */
const MEDIA_CACHE_WAIT_MS = 20 * SECONDS;
/** How long a media cache sync may run before another is allowed to start */
const MEDIA_SYNC_TIMEOUT_MS = 30 * MINUTES;
const log = scoped_log('Signage');

/** Render a timestamp for diagnostics output; 0 reads as never */
function asTime(value: number) {
    return value ? new Date(value).toISOString() : 'never';
}

function mediaSummary(item: MediaPlayerItem) {
    return {
        id: item.id,
        name: item.name,
        type: item.type,
        playlist: item.playlist_name || item.playlist,
        duration_ms: item.duration,
        url: item.url,
        cached: item.isCached ? item.isCached() : null,
        loading: item.isLoading ? item.isLoading() : null,
        valid_from: asTime((item.valid_from || 0) * 1000),
        valid_until: asTime((item.valid_until || 0) * 1000),
        validity: item.validity,
        invalid_reason: validateMedia(item) || null,
    };
}

function signageDisplayIDFromURL(url = '') {
    if (!url) return '';
    try {
        const parsed_url = new URL(url, location.href);
        const route = parsed_url.hash?.startsWith('#/')
            ? parsed_url.hash.slice(1)
            : parsed_url.pathname;
        const match = route.match(/(?:^|\/)signage\/([^/?#]+)/);
        return match ? decodeURIComponent(match[1]) : '';
    } catch {
        return '';
    }
}

function isNestedPlayerWindow() {
    try {
        return window.self !== window.top;
    } catch {
        return true;
    }
}

function isDisplayPayload(value: unknown): value is DisplayPayload {
    return !!value && typeof value === 'object';
}

function displayCacheKey(id: string) {
    return `${DISPLAY_KEY}.${id}`;
}

/** Path of the display details, `GET /api/engine/v2/signage/{system_id}` */
function displayRequestPath(
    id: string,
    query_params: Record<string, boolean | string>,
) {
    const query_string = Object.entries(query_params)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&');
    return `${API_PATH}/signage/${encodeURIComponent(id)}${query_string ? `?${query_string}` : ''}`;
}

function playlistSchedules(playlist: Playlist): readonly PlaylistSchedule[] {
    return playlist.schedules || [];
}

function playlistPlayPeriodMinutes(schedule: PlaylistSchedule) {
    return Number.isFinite(schedule.play_period)
        ? Math.max(0, schedule.play_period)
        : DEFAULT_PLAY_PERIOD_MINUTES;
}

function parsePlayAtTimestamp(value: number) {
    if (!Number.isFinite(value) || value <= 0) return 0;
    // The API carries play_at in seconds; the player works in milliseconds
    return value * 1000;
}

/**
 * Start of a play once schedule in milliseconds; 0 when not valid. The
 * display's timezone resolves `play_at_local` values.
 */
function playOnceTimestamp(schedule: PlaylistSchedule) {
    return schedule.play_at
        ? parsePlayAtTimestamp(schedule.play_at)
        : (parsePlayAtLocal(schedule.play_at_local) ?? 0);
}

function parseValidUntilTimestamp(value: number | undefined) {
    if (!Number.isFinite(value) || !value || value <= 0) return 0;
    return value * 1000;
}

function capScheduleEnd(value: number, valid_until: number) {
    if (!valid_until) return value;
    return value ? Math.min(value, valid_until) : valid_until;
}

function scheduledPlaylistEnd(starts_at: number, period_minutes: number) {
    return period_minutes
        ? starts_at + period_minutes * 60 * 1000
        : starts_at + SINGLE_PASS_TRIGGER_WINDOW_MS;
}

/**
 * When the media of a scheduled run stops being valid. Single-pass runs
 * (period 0) play through once and are ended by the player, so their media
 * never expires on a timer; the short trigger window used to detect them is
 * not a playback duration.
 */
function scheduledPlaylistExpiry(starts_at: number, period_minutes: number) {
    return period_minutes ? starts_at + period_minutes * 60 * 1000 : 0;
}

function scheduledPlaylistWindow(schedule: PlaylistSchedule, now = time()) {
    const period_minutes = playlistPlayPeriodMinutes(schedule);
    const window_seconds = period_minutes * 60;
    const valid_until = parseValidUntilTimestamp(schedule.valid_until);
    if (!hasPlayableScheduleMask(schedule)) return null;
    if (valid_until && now > valid_until) return null;
    if (isPlayOnceSchedule(schedule)) {
        const starts_at = playOnceTimestamp(schedule);
        if (
            !starts_at ||
            starts_at < (schedule.valid_from || 0) * 1000 ||
            (schedule.mask && schedule.mask[0] !== '1')
        )
            return null;
        const ends_at = capScheduleEnd(
            scheduledPlaylistEnd(starts_at, period_minutes),
            valid_until,
        );
        const expires_at = capScheduleEnd(
            scheduledPlaylistExpiry(starts_at, period_minutes),
            valid_until,
        );
        return now >= starts_at && now <= ends_at
            ? { starts_at, ends_at, expires_at }
            : null;
    }
    if (schedule.play_cron?.trim()) {
        try {
            // Walk backwards from now so a schedule that fires more often than
            // its play period is long resolves to the run that is currently
            // playing, not the oldest run still inside the search window.
            const last = getLastCronRunTimestampInRange(
                schedule.play_cron,
                Math.max(window_seconds, 30),
                now,
                schedule,
            );
            if (!last) return null;
            const starts_at = last * 1000;
            const ends_at = capScheduleEnd(
                scheduledPlaylistEnd(starts_at, period_minutes),
                valid_until,
            );
            const expires_at = capScheduleEnd(
                scheduledPlaylistExpiry(starts_at, period_minutes),
                valid_until,
            );
            return now <= ends_at ? { starts_at, ends_at, expires_at } : null;
        } catch {
            return null;
        }
    }
    return null;
}

function isScheduleKind(schedule: PlaylistSchedule, kind?: ScheduleKind) {
    if (!kind) return true;
    if (kind === 'background') return !schedule.play_takeover;
    if (!schedule.play_takeover) return false;
    return kind === 'takeover' || playlistPlayPeriodMinutes(schedule) === 0;
}

/** Schedules of a playlist active at `now`, limited to `kind` when given */
function activePlaylistSchedules(
    playlist: Playlist,
    now = time(),
    kind?: ScheduleKind,
) {
    return playlistSchedules(playlist)
        .map((schedule, index) => {
            if (!isScheduleKind(schedule, kind)) return null;
            const window = scheduledPlaylistWindow(schedule, now);
            return window
                ? {
                      playlist,
                      schedule,
                      ...window,
                      key:
                          scheduleKeyPrefix(playlist.id, index) +
                          window.starts_at,
                  }
                : null;
        })
        .filter((_) => !!_) as ActivePlaylistSchedule[];
}

function activePlaylistSchedule(
    playlist: Playlist,
    now = time(),
    kind?: ScheduleKind,
) {
    return activePlaylistSchedules(playlist, now, kind)[0];
}

/** Start of the keys for every run of one schedule of a playlist */
function scheduleKeyPrefix(playlist_id: string, index: number) {
    return `${playlist_id}:${index}:`;
}

/**
 * When a schedule next starts, if that is within `horizon_seconds` of now.
 * Returns 0 when the schedule has no upcoming run inside the horizon.
 */
function nextScheduledPlaylistStart(
    schedule: PlaylistSchedule,
    now: number,
    horizon_seconds: number,
) {
    const valid_until = parseValidUntilTimestamp(schedule.valid_until);
    if (!hasPlayableScheduleMask(schedule)) return 0;
    if (valid_until && now > valid_until) return 0;
    if (isPlayOnceSchedule(schedule)) {
        const starts_at = playOnceTimestamp(schedule);
        if (
            !starts_at ||
            starts_at <= now ||
            starts_at < (schedule.valid_from || 0) * 1000 ||
            (schedule.mask && schedule.mask[0] !== '1')
        )
            return 0;
        if (valid_until && starts_at > valid_until) return 0;
        return starts_at <= now + horizon_seconds * 1000 ? starts_at : 0;
    }
    if (schedule.play_cron?.trim()) {
        try {
            const next = getNextCronRunTimestampInRange(
                schedule.play_cron,
                horizon_seconds,
                now,
                schedule,
            );
            const starts_at = next ? next * 1000 : 0;
            return valid_until && starts_at > valid_until ? 0 : starts_at;
        } catch {
            return 0;
        }
    }
    return 0;
}

function playlistStartsWithin(
    playlist: Playlist,
    now: number,
    horizon_seconds: number,
) {
    return playlistSchedules(playlist).some((schedule) =>
        nextScheduledPlaylistStart(schedule, now, horizon_seconds),
    );
}

/** Media of each display payload by id, built once per payload */
const MEDIA_BY_ID = new WeakMap<DisplayMedia[], Map<string, DisplayMedia>>();

/**
 * The media item with `id`. Playlists are rebuilt several times on every
 * schedule tick, so a scan of the whole list per item adds up on displays
 * with a lot of media.
 */
function findMedia(media: DisplayMedia[], id: string) {
    let by_id = MEDIA_BY_ID.get(media);
    if (!by_id) {
        by_id = new Map();
        // The first item with an id wins, as with a scan of the list
        for (const item of media) {
            if (!by_id.has(item.id)) by_id.set(item.id, item);
        }
        MEDIA_BY_ID.set(media, by_id);
    }
    return by_id.get(id);
}

function templateMappingCreatedAt(mapping: SignageTemplateMapping) {
    const created_at = Date.parse(mapping.created_at);
    return Number.isFinite(created_at) ? created_at : 0;
}

@Injectable({
    providedIn: 'root',
})
export class SignageService extends AsyncHandler {
    private _media_cache = inject(MediaCacheService);

    public readonly debug = signal(false);
    public readonly playing_id = signal('');
    /** Active display system id */
    private readonly _display = signal('');
    /** Resolved display details for the active system */
    private readonly _display_data = signal<any>(null);
    /** Counter incremented on the schedule timer to re-evaluate time windows */
    private readonly _tick = signal(0);
    /** Pending schedule tick; see `_scheduleTick` */
    private _schedule_tick_timer?: ReturnType<typeof setTimeout>;
    private _display_signature = '';
    /** Validators from the last display response that was applied */
    private _etag = '';
    private _last_modified = '';
    /** Signature of the media set the cache was last synced against */
    private _media_signature = '';
    /** Whether a media cache sync is currently running */
    private _media_sync_in_flight = false;
    /** Wall-clock time the running media cache sync started */
    private _media_sync_started = 0;
    /** Whether a sync was asked for while one was already running */
    private _media_sync_queued = false;
    /** Consecutive media cache syncs that reported download failures */
    private _cache_retry_attempt = 0;
    /** Whether a display poll is currently running */
    private _poll_in_flight = false;
    /** Wall-clock time the last poll attempt started */
    private _last_poll_attempt = 0;
    /** Wall-clock time the last poll got an answer from the backend */
    private _last_poll_success = 0;
    /** Wall-clock time of the last recovery download, keyed by media URL */
    private _media_recovery = new Map<string, number>();
    private _playlists: Playlist[] = [];
    private _last_playlist: MediaPlayerItem[] = [];
    private _last_override_playlists: string[] = [];
    private _metrics = emptyMetrics();
    /** Scheduled runs that have played, with when each can be forgotten */
    private _completed_schedule_overrides = new Map<string, number>();
    /**
     * A display payload for a video wall held until its timeline starts, so
     * every display in the wall changes content at the same moment
     */
    private _pending_display: any = null;
    /** Extra polls taken in a row to sync the clock */
    private _sync_burst_count = 0;
    /** Shuffled order of each random playlist and the media list it is for */
    private _shuffles = new Map<
        string,
        { signature: string; order: number[] }
    >();

    public readonly override_playlist = signal<PlaylistOverride>({
        ends_at: 0,
        playlist: [],
    });

    /** Resolved display details for the active system */
    public readonly display = this._display_data.asReadonly();

    /** Video wall details when this display is part of one, otherwise null */
    public readonly sync = computed(() =>
        parseSync(this._display_data()?.sync),
    );

    /** Active mappings, defaults first and then schedules by start and creation time. */
    public readonly active_templates = computed<SignageTemplateMapping[]>(
        () => {
            this._tick();
            const mappings: SignageTemplateMapping[] =
                this._display_data()?.template_schedules;
            if (!Array.isArray(mappings)) return [];
            const defaults = mappings.filter(
                (mapping) => mapping?.template_id && !mapping.schedule,
            );
            const scheduled = mappings
                .map((mapping, index) => {
                    if (!mapping?.template_id || !mapping.schedule) return null;
                    const window = scheduledPlaylistWindow(mapping.schedule);
                    return window
                        ? { mapping, index, starts_at: window.starts_at }
                        : null;
                })
                .filter((item) => !!item)
                .sort(
                    (a, b) =>
                        a.starts_at - b.starts_at ||
                        templateMappingCreatedAt(a.mapping) -
                            templateMappingCreatedAt(b.mapping) ||
                        b.index - a.index,
                );
            return [...defaults, ...scheduled.map(({ mapping }) => mapping)];
        },
        {
            equal: (previous, current) =>
                previous.length === current.length &&
                previous.every((mapping, index) => mapping === current[index]),
        },
    );

    public readonly playlist = computed<MediaPlayerItem[]>(() => {
        this._tick();
        const item = this._display_data();
        try {
            if (!item?.id || !item.playlist_mappings?.[item.id]) {
                return this._last_playlist;
            }
            const playlists = this._mappedPlaylistIds(item);
            this._setActivePlaylistConfigs(item, playlists);
            const media = this._getPlaylistMedia(
                item,
                playlists,
                (p) => this._isBackgroundPlaylist(p),
                'background',
            );
            this._last_playlist = media;
            return media;
        } catch (e) {
            log.error(
                'Failed to build playlist; keeping last known playlist.',
                e,
            );
            return this._last_playlist;
        }
    });

    public readonly override_playlists = computed<string[]>(() => {
        const item = this._display_data();
        try {
            if (!item?.id || !item.playlist_mappings?.[item.id]) {
                return this._last_override_playlists;
            }
            const playlists = this._mappedPlaylistIds(item);
            this._setActivePlaylistConfigs(item, playlists);
            const filtered = playlists.filter((id) =>
                this._isOverridePlaylist(item, id),
            );
            this._last_override_playlists = filtered;
            return filtered;
        } catch (e) {
            log.error('Failed to build override playlists.', e);
            return this._last_override_playlists;
        }
    });

    public setDisplay(system_id: string) {
        if (system_id !== this._display()) {
            this._etag = '';
            this._last_modified = '';
            this._clearPendingDisplay();
        }
        this._display.set(system_id);
        this._poll();
        // Re-arm the schedule timer so its cadence reflects the current debug
        // time speed (fast-forwarding shortens the re-evaluation interval).
        this._scheduleTick();
    }

    constructor() {
        super();
        this._last_poll_attempt = Date.now();
        this._startPolling();
        this.interval('metrics', () => this._postMetrics(), 10 * MINUTES);
        this._scheduleTick();
    }

    protected override destroy() {
        clearTimeout(this._schedule_tick_timer);
        this._schedule_tick_timer = undefined;
        super.destroy();
    }

    private _startPolling() {
        this.interval('poll', () => this._poll(), POLL_INTERVAL_MS);
    }

    /**
     * Runs one poll of the display details. Nothing here is allowed to stop
     * future polls: errors are logged rather than thrown, a single attempt is
     * bounded by the fetch timeout, and an attempt that somehow outlives that
     * is abandoned instead of blocking the slot forever.
     */
    private async _poll() {
        const now = Date.now();
        if (this._poll_in_flight) {
            if (now - this._last_poll_attempt < DISPLAY_FETCH_TIMEOUT_MS * 2) {
                return;
            }
            log.warn('Previous display poll never finished. Starting another.');
        }
        this._poll_in_flight = true;
        this._last_poll_attempt = now;
        recordHeartbeat('poll');
        try {
            const reached_backend = await this._reloadDisplay();
            if (reached_backend) {
                this._last_poll_success = Date.now();
                this._syncClockBurst();
            }
        } catch (e) {
            log.error('Display poll failed.', e);
        } finally {
            this._poll_in_flight = false;
        }
    }

    /**
     * Rebuilds the poll timer if it has stopped firing. Runs from the schedule
     * tick, which is a separate timer chain, so the two cannot fail together.
     */
    private _checkPollHealth() {
        if (!this._display()) return;
        if (Date.now() - this._last_poll_attempt < POLL_WATCHDOG_MS) return;
        log.error('Display polling has stopped. Restarting it.', {
            last_attempt: this._last_poll_attempt,
            last_success: this._last_poll_success,
        });
        this._poll_in_flight = false;
        this._startPolling();
        this._poll();
    }

    /**
     * Re-fetch the active display details and refresh derived player state.
     * Returns whether the backend answered.
     */
    private async _reloadDisplay() {
        const id = this._display();
        if (!id) return false;
        const result = await this._fetchDisplay(id);
        // Not modified since the last response that was applied
        if (result === null) return true;
        const { payload, validators } = result;
        const payload_json = JSON.stringify(payload);
        const display_signature = `${id}:${payload_json}`;
        if (
            display_signature === this._display_signature &&
            this._display_data()
        ) {
            this._setValidators(validators);
            return !!validators;
        }
        // Saved only when it changes. A backend that answers every poll in
        // full would otherwise rewrite the same payload once a minute.
        if (payload.id === id) this._saveOfflineDisplay(id, payload_json);
        const display = this._parseDisplay(payload);
        display.plugins = await withTimeout(
            this._resolveDisplayPlugins(display),
            DISPLAY_FETCH_TIMEOUT_MS,
            'Display plugin request timed out',
        ).catch((e) => {
            log.warn('Failed to resolve display plugins.', e);
            return display.plugins || [];
        });
        if (!this._deferSyncedDisplay(display)) this._applyDisplay(display);
        // Recorded last. Marking the payload as handled before the work above
        // completes would make every later poll skip whatever did not finish,
        // leaving the display stuck until its configuration changed again.
        // The validators too: sent early, they would get a 304 for the
        // payload that failed, and it would never be applied.
        this._display_signature = display_signature;
        this._setValidators(validators);
        return !!validators;
    }

    /** Show `display`, and bring everything derived from it up to date */
    private _applyDisplay(display: any) {
        this._clearPendingDisplay();
        for (const id of this._shuffles.keys()) {
            if (!display.playlist_config?.[id]) this._shuffles.delete(id);
        }
        const was_synced = !!this.sync();
        const synced = !!parseSync(display.sync);
        // Wall displays evaluate schedules on the shared server clock
        setTimeSource(synced ? syncScheduleTime : null);
        this._display_data.set(display);
        try {
            this._bindTriggers(display);
        } catch (e) {
            // Trigger binding needs a live connection to the module, so it can
            // fail independently of everything else here.
            log.error('Failed to bind display triggers.', e);
        }
        this._syncMediaCache(display);
        this._checkScheduledOverrides(display, this.override_playlists());
        // Align the schedule timer with the grid, or release it from it
        if (synced || was_synced) this._scheduleTick();
    }

    /**
     * Hold a new payload for a video wall until its timeline starts. The
     * displays of a wall poll at different times, so applying it on arrival
     * would change their content at different times. Returns whether it was
     * held. Only a display already playing a wall timeline holds one: with
     * nothing on screen there is nothing to keep in step.
     */
    private _deferSyncedDisplay(display: any) {
        const next = parseSync(display.sync);
        if (!next || !this.sync() || !sync_clock.isSynced()) return false;
        if (this._display_data()?.id !== display.id) return false;
        const wait = next.effective_at - sync_clock.now();
        if (wait <= 0) return false;
        log.debug(`Holding the new wall timeline for ${Math.round(wait)}ms.`);
        this._pending_display = display;
        this.timeout(
            'sync-pending',
            () => this._applyDisplay(display),
            Math.min(wait, MAX_TIMEOUT_MS),
        );
        return true;
    }

    private _clearPendingDisplay() {
        this.clearTimeout('sync-pending');
        this._pending_display = null;
    }

    /**
     * Whether a video wall display can play in step with the rest of the
     * wall: its clock is synced and it reached the backend recently. A wall
     * display that started without the backend, or lost it for longer than
     * `SYNC_OFFLINE_LIMIT_MS`, shows a static item instead.
     */
    public syncReady(now = Date.now()) {
        return (
            sync_clock.isSynced() &&
            this._last_poll_success > 0 &&
            now - this._last_poll_success < SYNC_OFFLINE_LIMIT_MS
        );
    }

    /** Server time now, as every display of a wall sees it */
    public syncNow() {
        return sync_clock.now();
    }

    /**
     * Poll again shortly while a wall display's clock has too few samples,
     * so it joins the wall seconds after starting rather than minutes.
     */
    private _syncClockBurst() {
        if (!this.sync() || sync_clock.isSynced()) {
            this._sync_burst_count = 0;
            return;
        }
        if (this._sync_burst_count >= SYNC_BURST_MAX) return;
        this._sync_burst_count++;
        this.timeout('sync-burst', () => this._poll(), SYNC_BURST_INTERVAL_MS);
    }

    /** Record the server clock reading of a display response */
    private _recordClockSample(headers: Headers, sent: number) {
        const received = localNow();
        try {
            const timing = parseServerTiming(headers.get('server-timing'));
            if (timing) sync_clock.addSample(sent, received, timing);
        } catch (e) {
            log.warn('Unable to read the server clock.', e);
        }
    }

    /** Keep the validators to send with the next request, if there are any */
    private _setValidators(validators: DisplayValidators | null) {
        if (!validators) return;
        this._etag = validators.etag;
        this._last_modified = validators.last_modified;
    }

    /**
     * Fetch the display details. Falls back to the copy saved for offline use
     * when the backend cannot be reached. Returns null when the backend reports
     * the details have not changed.
     */
    private async _fetchDisplay(id: string): Promise<DisplayFetch | null> {
        const query_params = cleanObject(
            {
                preview: this.debug() || undefined,
                item_id: this.playing_id(),
            },
            [undefined, null, ''],
        ) as Record<string, boolean | string>;
        const headers: Record<string, string> = {};
        if (this._etag) headers['If-None-Match'] = this._etag;
        if (this._last_modified) {
            headers['If-Modified-Since'] = this._last_modified;
        }
        // The generated `signage.display` cannot send the validators, and its
        // schema (`ControlSystem`) removes the playlist fields of the reply.
        // A timeout cancels the request, so late requests do not pile up.
        const controller = new AbortController();
        const request = async () => {
            const sent = localNow();
            const response = await placeFetch(
                displayRequestPath(id, query_params),
                { headers, cache: 'no-store', signal: controller.signal },
            );
            if (response.headers) {
                this._recordClockSample(response.headers, sent);
            }
            if (response.status === 304) return null;
            if (!response.ok) {
                throw new Error(`Display request failed: ${response.status}`);
            }
            const body: unknown = await response.json();
            return { body, headers: response.headers };
        };

        // A request that never settles would otherwise leave the poll waiting
        // forever, so it is abandoned and retried on the next interval.
        let payload: DisplayPayload | null = null;
        let validators: DisplayValidators | null = null;
        try {
            const response = await withTimeout(
                request(),
                DISPLAY_FETCH_TIMEOUT_MS,
                'Display request timed out',
                () => controller.abort(),
            );
            if (!response) return null;
            if (isDisplayPayload(response.body)) {
                payload = response.body;
                validators = {
                    etag: response.headers.get('etag') || '',
                    last_modified: response.headers.get('last-modified') || '',
                };
            }
        } catch (e) {
            log.warn('Failed to fetch display details.', e);
        }
        if (!payload) payload = this._offlineDisplay(id);
        return { payload, validators };
    }

    /** Keep the display details for offline use */
    private _saveOfflineDisplay(id: string, payload_json: string) {
        // Best effort: a full storage must not stop the display updating
        try {
            localStorage.setItem(displayCacheKey(id), payload_json);
        } catch (e) {
            log.warn('Unable to save display details for offline use.', e);
        }
    }

    /** The display details saved for offline use; empty when there are none */
    private _offlineDisplay(id: string): DisplayPayload {
        try {
            const saved: unknown = JSON.parse(
                localStorage.getItem(displayCacheKey(id)) ||
                    localStorage.getItem(DISPLAY_KEY) ||
                    'null',
            );
            return isDisplayPayload(saved) && saved.id === id ? saved : {};
        } catch (e) {
            log.warn('Unable to read saved display details.', e);
            return {};
        }
    }

    /**
     * Binds the trigger variables of `display`. A binding that the new
     * configuration still has is kept: a new binding has no value, so a held
     * trigger would turn true again and replay its playlist.
     */
    private _bindTriggers(display: any) {
        const names = Object.keys(display.playlist_mappings || {})
            .filter((_) => _.startsWith('trig-'))
            .map((id) => ({ id, name: `trigger_listen-${display.id}-${id}` }));
        const wanted = new Set(names.map((_) => _.name));
        for (const name of Object.keys(this._subscriptions)) {
            if (name.startsWith('trigger_') && !wanted.has(name)) {
                this.unsub(name);
            }
        }
        const mod = getModule(display.id, '_TRIGGER__1');
        for (const { id, name } of names) {
            if (this.hasSubscription(name)) continue;
            const binding = mod.variable(id);
            // Fire only when the value turns truthy. A trigger resetting to
            // false must not fire. A new binding does not know the value
            // yet, so its first value is the start state: a held trigger
            // does not fire.
            let known = binding.value() !== undefined;
            let active = !!binding.value();
            this.subscription(
                name,
                binding.subscribe((value) => {
                    const was_active = active;
                    active = !!value;
                    if (!known) {
                        known = true;
                        return;
                    }
                    if (active && !was_active) this._handleTrigger(id);
                }),
            );
        }
    }

    /**
     * Re-evaluate time-based schedules on a recurring timer, speeding up when
     * debug time is fast-forwarding so scheduled playlists activate on time.
     * Calling it again replaces the pending tick, so there is only ever one
     * timer chain.
     *
     * The timer is held here, not with `this.timeout`: that forgets a timer
     * once its callback returns, which loses the timer the callback re-arms,
     * so a later call could not replace it and would start a second chain.
     */
    private _scheduleTick() {
        const { active, speed } = mockTimeState();
        const effective_speed = active && speed > 1 ? speed : 1;
        const delay =
            this.sync() && !active
                ? this._syncTickDelay()
                : Math.max(
                      MIN_SCHEDULE_TICK_MS,
                      Math.min(
                          SCHEDULE_TICK_MS,
                          SCHEDULE_TICK_MS / effective_speed,
                      ),
                  );
        clearTimeout(this._schedule_tick_timer);
        this._schedule_tick_timer = setTimeout(() => {
            try {
                recordHeartbeat('schedule');
                this._checkPollHealth();
                this._tick.update((_) => _ + 1);
                const display = this._display_data();
                if (display) {
                    this._checkScheduledOverrides(
                        display,
                        this.override_playlists(),
                    );
                    this._checkMediaCache(display);
                }
            } catch (e) {
                log.error('Failed to evaluate playlist schedules.', e);
            } finally {
                // Always re-arm; a single bad pass must not stop the player
                // evaluating schedules for the rest of its uptime.
                this._scheduleTick();
            }
        }, delay);
    }

    /**
     * Delay to just after the next instant of the shared schedule grid, so
     * every display of a wall re-evaluates its schedules together
     */
    private _syncTickDelay() {
        const now = sync_clock.now();
        return (
            SYNC_SCHEDULE_GRID_MS -
            (now % SYNC_SCHEDULE_GRID_MS) +
            SYNC_TICK_LEAD_MS
        );
    }

    /** Force an immediate display refresh. Exposed for diagnostics. */
    public refresh() {
        return this._poll();
    }

    /** Snapshot of the player's scheduling and caching state, for diagnostics */
    public diagnostics() {
        const display = this._display_data();
        const override = this.override_playlist();
        return {
            display_id: this._display(),
            display_name: display?.name || '',
            debug: this.debug(),
            playing_id: this.playing_id(),
            poll: {
                interval_ms: POLL_INTERVAL_MS,
                in_flight: this._poll_in_flight,
                last_attempt: asTime(this._last_poll_attempt),
                last_success: asTime(this._last_poll_success),
                next_due: asTime(this._last_poll_attempt + POLL_INTERVAL_MS),
            },
            schedule: {
                tick_interval_ms: SCHEDULE_TICK_MS,
                mock_time: mockTimeState(),
                now: asTime(time()),
            },
            playlists: {
                mapped: display?.playlist_mappings?.[display?.id]
                    ? this._mappedPlaylistIds(display)
                    : [],
                active: this._activePlaylistSummary(display),
                takeover: {
                    ends_at: asTime(override.ends_at),
                    schedule_keys: override.schedule_keys || [],
                    media: override.playlist.map(mediaSummary),
                },
            },
            active_media: this.playlist().map(mediaSummary),
            upcoming_schedules: this._upcomingSchedules(display),
            media_cache: {
                ...this._media_cache.cacheState(this._display()),
                sync_in_flight: this._media_sync_in_flight,
                sync_started: asTime(this._media_sync_started),
                sync_queued: this._media_sync_queued,
                failed_sync_attempts: this._cache_retry_attempt,
            },
            media_signature: this._media_signature,
            sync: this._syncSummary(),
            watchdog: watchdogState(),
        };
    }

    private _syncSummary() {
        const sync = this.sync();
        if (!sync) return null;
        const pending = parseSync(this._pending_display?.sync);
        return {
            ...sync,
            effective_at: asTime(sync.effective_at),
            ready: this.syncReady(),
            server_now: asTime(sync_clock.now()),
            clock: sync_clock.state(),
            pending_effective_at: pending ? asTime(pending.effective_at) : null,
            offline_limit_ms: SYNC_OFFLINE_LIMIT_MS,
        };
    }

    private _activePlaylistSummary(display: any) {
        if (!display?.playlist_mappings?.[display.id]) return [];
        const now = time();
        return this._mappedPlaylistIds(display)
            .map((id) => this._playlistConfig(display, id)?.[0])
            .filter((_) => !!_)
            .map((playlist) => {
                // A running takeover outranks a background schedule active
                // at the same time, as it does in playback.
                const active =
                    activePlaylistSchedule(playlist, now, 'takeover') ||
                    activePlaylistSchedule(playlist, now);
                return {
                    id: playlist.id,
                    name: playlist.name,
                    enabled: !!playlist.enabled,
                    scheduled: !!playlistSchedules(playlist).length,
                    active: !playlistSchedules(playlist).length || !!active,
                    takeover: !!active?.schedule?.play_takeover,
                    started_at: asTime(active?.starts_at || 0),
                    expires_at: asTime(active?.expires_at || 0),
                };
            });
    }

    /** Every upcoming scheduled run within the next month, soonest first */
    private _upcomingSchedules(display: any) {
        if (!display?.playlist_mappings?.[display.id]) return [];
        const now = time();
        const horizon = 31 * 24 * 60 * 60;
        const entries = [];
        for (const id of this._mappedPlaylistIds(display)) {
            const playlist = this._playlistConfig(display, id)?.[0];
            if (!playlist?.enabled) continue;
            playlistSchedules(playlist).forEach((schedule, index) => {
                const starts_at = nextScheduledPlaylistStart(
                    schedule,
                    now,
                    horizon,
                );
                if (!starts_at) return;
                const period = playlistPlayPeriodMinutes(schedule);
                entries.push({
                    playlist_id: playlist.id,
                    playlist_name: playlist.name,
                    schedule_index: index,
                    takeover: !!schedule.play_takeover,
                    play_cron: schedule.play_cron || '',
                    play_at: asTime(
                        parsePlayAtTimestamp(schedule.play_at || 0),
                    ),
                    play_at_local: schedule.play_at_local || '',
                    period_minutes: period,
                    starts_at: asTime(starts_at),
                    ends_at: period
                        ? asTime(starts_at + period * 60 * 1000)
                        : 'single pass',
                });
            });
        }
        return entries.sort((a, b) => a.starts_at.localeCompare(b.starts_at));
    }

    public setPlaylistOverride(media: MediaPlayerItem[], ends_at = 0) {
        this.override_playlist.set({ playlist: media, ends_at });
    }

    public clearPlaylistOverride() {
        const { schedule_keys, schedule_window_end } = this.override_playlist();
        // Remembered until the run can no longer be detected, so it does not
        // play again. Scheduled overrides always record that time; the default
        // play period is only a fallback.
        const forget_after =
            schedule_window_end ||
            time() + DEFAULT_PLAY_PERIOD_MINUTES * MINUTES;
        for (const key of schedule_keys || []) {
            this._completed_schedule_overrides.set(key, forget_after);
        }
        this.override_playlist.set({ playlist: [], ends_at: 0 });
    }

    public async storeMetricEvent(event: MediaEvent) {
        if (event.type === 'media_count') {
            this._incrementMetric(this._metrics.media_counts, event.ref_id);
        } else {
            const playlist = this._playlists.find(
                ({ id }) => id === event.ref_id,
            );
            if (!playlist || !playlist?.random) {
                if (event.type === 'playlist_through') {
                    this._incrementMetric(
                        this._metrics.play_through_counts,
                        event.ref_id,
                    );
                } else if (event.type === 'playlist_count') {
                    this._incrementMetric(
                        this._metrics.playlist_counts,
                        event.ref_id,
                    );
                }
            }
        }
    }

    private _postMetrics() {
        this.timeout('post-metrics', () => this._sendMetrics(), randomInt(60));
    }

    /**
     * Post the counts recorded so far. Counting continues into a new set while
     * the post is in flight; if the post fails, its counts are added back so
     * the next attempt sends them.
     */
    private async _sendMetrics() {
        if (EMPTY_METRICS === JSON.stringify(this._metrics)) return;
        const metrics = this._metrics;
        this._metrics = emptyMetrics();
        const display_id = this._display();
        try {
            await signage
                .updateMetrics({ system_id: display_id, body: metrics })
                .then(orThrow);
            log.debug('Posted metrics:', metrics);
        } catch (e) {
            log.warn('Failed to post metrics. Retrying later.', e);
            for (const type of METRIC_TYPES) {
                for (const [ref_id, count] of Object.entries(metrics[type])) {
                    this._metrics[type][ref_id] =
                        (this._metrics[type][ref_id] || 0) + count;
                }
            }
        }
    }

    private _mappedPlaylistIds(display: any) {
        let playlists: string[] = [...display.playlist_mappings[display.id]];
        for (const zone of display.zones || []) {
            if (!display.playlist_mappings[zone]) continue;
            playlists = playlists.concat(display.playlist_mappings[zone]);
        }
        return playlists;
    }

    private _setActivePlaylistConfigs(display: any, playlist_ids: string[]) {
        this._playlists = playlist_ids
            .map((id) => display.playlist_config?.[id]?.[0])
            .filter((_) => !!_);
    }

    /** Whether a playlist currently belongs in normal playback */
    private _isBackgroundPlaylist(playlist: Playlist, now = time()) {
        return (
            playlist.enabled &&
            (!playlistSchedules(playlist).length ||
                activePlaylistSchedules(playlist, now, 'background').length > 0)
        );
    }

    private _isOverridePlaylist(display: unknown, id: string) {
        const playlist = this._playlistConfig(display, id)?.[0];
        return (
            playlist?.enabled &&
            playlistSchedules(playlist).some(
                (schedule) => schedule.play_takeover,
            )
        );
    }

    /**
     * Re-sync the media cache when the set of media the display needs has
     * changed. The display payload does not change when a schedule opens or
     * closes - the clock does - so this runs off the schedule tick.
     */
    private _checkMediaCache(display: any) {
        if (!display?.id || this._mediaSyncInFlight()) return;
        if (this._mediaSignature(display) === this._media_signature) return;
        this._syncMediaCache(display);
    }

    /**
     * Whether a sync is still running. One that has run for far longer than
     * any sync should is treated as lost rather than allowed to block every
     * later sync for the rest of the player's uptime.
     */
    private _mediaSyncInFlight() {
        if (!this._media_sync_in_flight) return false;
        if (Date.now() - this._media_sync_started < MEDIA_SYNC_TIMEOUT_MS) {
            return true;
        }
        log.warn('Previous media cache sync never finished. Starting another.');
        return false;
    }

    private _mediaSignature(display: any) {
        // Sorted, because only the set of files matters here. Comparing the raw
        // order would report a change whenever a random playlist reshuffles
        // and re-run the whole cache sync, which reads every cached file back
        // out of IndexedDB.
        const media = [...this._activeCacheableMediaURLs(display)].sort();
        return `${display.id}:${media.join('|')}`;
    }

    private async _syncMediaCache(display: any) {
        if (!display?.id) return;
        // Caching staggers its downloads, so a sync can outlive the tick that
        // started it. Overlapping runs would duplicate that work, so a sync
        // asked for in the meantime runs once the current one finishes.
        if (this._mediaSyncInFlight()) {
            this._media_sync_queued = true;
            return;
        }
        this._media_signature = this._mediaSignature(display);
        this._media_sync_in_flight = true;
        this._media_sync_started = Date.now();
        this._media_sync_queued = false;
        try {
            const cache_owner = display.id || '';
            const media = this._activeCacheableMediaURLs(display);
            const known_media = this._cacheableMediaURLs(display);
            const has_failures = await this._media_cache.requestFilesToCache(
                media,
                cache_owner,
                { prune_other_owners: !this._isNestedPlayerWindow() },
            );
            // Listed after caching, which can evict files: releasing a file
            // that is already gone fails and only adds noise to the log.
            const extra_media = this._media_cache
                .availableFiles(cache_owner)
                .filter((url) => !known_media.includes(url));
            for (const item of extra_media) {
                Promise.resolve(
                    this._media_cache.invalidateFile(item, cache_owner),
                ).catch((e) =>
                    log.warn('Unable to release cached media.', item, e),
                );
            }
            if (has_failures) {
                this._scheduleCacheRetry();
            } else {
                this._cache_retry_attempt = 0;
            }
        } catch (e) {
            // Nothing in the cache is allowed to stop future syncs; treat a
            // sync that blew up like one whose downloads failed.
            log.error('Media cache sync failed.', e);
            this._scheduleCacheRetry();
        } finally {
            this._media_sync_in_flight = false;
            if (this._media_sync_queued) {
                this._media_sync_queued = false;
                this._syncMediaCache(this._display_data());
            }
        }
    }

    /**
     * Retry after a delay so a transient failure can recover, backing off as
     * failures continue. Without this an offline player retried every download
     * every fifteen seconds for as long as it was offline, which is the one
     * situation where none of them can work.
     */
    private _scheduleCacheRetry() {
        this._cache_retry_attempt++;
        const delay = Math.min(
            CACHE_RETRY_BASE_MS * 2 ** (this._cache_retry_attempt - 1),
            CACHE_RETRY_MAX_MS,
        );
        log.debug(`Retrying media cache in ${delay}ms.`);
        this.timeout(
            'retry_cache',
            () => this._syncMediaCache(this._display_data()),
            delay,
        );
    }

    private _activeCacheableMediaURLs(display: any) {
        if (!display?.id || !display.playlist_mappings?.[display.id]) {
            return this._cacheableMediaURLs(display);
        }
        const now = time();
        const playlists = this._mappedPlaylistIds(display);
        const active_media = [
            ...this._getPlaylistMedia(
                display,
                playlists,
                (p) => this._isBackgroundPlaylist(p, now),
                'background',
            ),
            ...this._getPlaylistMedia(
                display,
                playlists,
                (p) =>
                    p.enabled &&
                    activePlaylistSchedules(p, now, 'takeover').length > 0,
                'takeover',
            ),
        ];
        // Media for playlists that start later is downloaded ahead of time, so
        // a display with nothing scheduled overnight still has the morning's
        // content on disk when its schedule opens.
        const upcoming_media = this._getPlaylistMedia(
            display,
            playlists,
            (p) =>
                p.enabled &&
                playlistStartsWithin(p, now, MEDIA_CACHE_LOOK_AHEAD_SECONDS),
        );
        // Active media is listed first so it outranks look-ahead media when the
        // cache is over budget and has to evict files.
        const urls = [...active_media, ...upcoming_media]
            .filter(({ type }) => type !== 'webpage' && type !== 'plugin')
            .map(({ url }) => url)
            .filter((_) => !!_) as string[];
        return [...new Set(urls)];
    }

    private _cacheableMediaURLs(display: any) {
        return (display.playlist_media || [])
            .filter((item) => {
                const type = item.media_type || item.type;
                return type !== 'webpage' && type !== 'plugin';
            })
            .map((item) => item.media_url)
            .filter((_) => !!_);
    }

    /**
     * Start, update or end the scheduled takeover. Runs on every display
     * change and schedule tick.
     *
     * Single-pass runs play alone, ahead of timed runs. The player ends an
     * override either at `ends_at` or after one pass, never both, so the two
     * kinds cannot share one. A timed run is detected across its whole play
     * period, so it starts or continues once the single pass is done, and still
     * ends at its scheduled time.
     */
    private _checkScheduledOverrides(display: unknown, playlist_ids: string[]) {
        const active = this._activeOverrideSchedules(display, playlist_ids);
        const held = this._heldSinglePassRuns(display, playlist_ids);
        const single_pass = active.filter(
            ({ schedule }) => playlistPlayPeriodMinutes(schedule) === 0,
        );
        const has_single_pass = held.length > 0 || single_pass.length > 0;
        const runs = [
            ...held,
            ...(has_single_pass ? single_pass : active).map(
                ({ key, playlist }) => ({ key, playlist_id: playlist.id }),
            ),
        ].filter(
            (run, index, list) =>
                list.findIndex(({ key }) => key === run.key) === index,
        );
        if (!runs.length) {
            if (this.override_playlist().schedule_keys?.length) {
                this.override_playlist.set({ playlist: [], ends_at: 0 });
            }
            return;
        }
        const keys = runs.map(({ key }) => key);
        if (this._isCurrentOverride(keys)) return;
        // A playlist can also have a timed takeover active; its window must
        // not expire the media of a single pass
        const media = this._getPlaylistMedia(
            display,
            [...new Set(runs.map(({ playlist_id }) => playlist_id))],
            () => true,
            has_single_pass ? 'single-pass' : 'takeover',
        );
        const ends_at = has_single_pass
            ? 0
            : Math.max(...active.map(({ ends_at }) => ends_at));
        // Held runs come from the current override, so its window end is kept
        const schedule_window_end = Math.max(
            this.override_playlist().schedule_window_end || 0,
            ...(has_single_pass ? single_pass : active).map(
                ({ ends_at }) => ends_at,
            ),
        );
        // Held runs started with the current override
        const starts_at = Math.max(
            held.length ? this.override_playlist().starts_at || 0 : 0,
            ...(has_single_pass ? single_pass : active).map(
                ({ starts_at }) => starts_at,
            ),
        );
        log.debug('Setting override playlist', media, ends_at);
        this.override_playlist.set({
            playlist: media,
            ends_at,
            starts_at,
            schedule_keys: keys,
            schedule_window_end,
        });
    }

    /**
     * Active takeover schedules that have something to show. A run whose media
     * is all outside its validity window is left out: it would pause normal
     * playback behind a blank override for its whole play period.
     */
    private _activeOverrideSchedules(display: unknown, playlist_ids: string[]) {
        const now = time();
        // A key names one run, which is never detected again once its window
        // has passed. Until then it is kept, even while its playlist is
        // missing from the display, so that restoring it does not replay it.
        for (const [key, forget_after] of this._completed_schedule_overrides) {
            if (forget_after < now) {
                this._completed_schedule_overrides.delete(key);
            }
        }
        return (
            playlist_ids
                .map((id) => this._playlistConfig(display, id)?.[0])
                .filter((_) => !!_)
                // Detect across each schedule's full play period (like `play_at` and
                // the background playlist) so an in-progress cron takeover is picked
                // up even if the display booted/ticked after it fired. Single-pass
                // (period 0) schedules still resolve to a short ~30s window.
                .flatMap((playlist) =>
                    activePlaylistSchedules(playlist, now, 'takeover'),
                )
                .filter(
                    ({ key, playlist }) =>
                        !this._completed_schedule_overrides.has(key) &&
                        this._hasValidTakeoverMedia(display, playlist.id),
                )
        );
    }

    /**
     * Single-pass runs in the current override that should keep playing. A
     * single-pass run is only detected inside its short trigger window, so
     * after that it is held until the player reports a full pass
     * (`playlist_through`). The hold ends early when its playlist is removed,
     * disabled, no longer a single-pass takeover, or has no valid media.
     */
    private _heldSinglePassRuns(display: unknown, playlist_ids: string[]) {
        const keys = this.override_playlist().schedule_keys || [];
        return keys
            .map((key) => ({
                key,
                playlist_id: playlist_ids.find((id) => {
                    const playlist = this._playlistConfig(display, id)?.[0];
                    return (
                        !!playlist &&
                        playlistSchedules(playlist).some(
                            (schedule, index) =>
                                key.startsWith(scheduleKeyPrefix(id, index)) &&
                                schedule.play_takeover &&
                                playlistPlayPeriodMinutes(schedule) === 0,
                        )
                    );
                }),
            }))
            .filter(
                ({ playlist_id }) =>
                    !!playlist_id &&
                    this._hasValidTakeoverMedia(display, playlist_id),
            );
    }

    private _hasValidTakeoverMedia(display: unknown, playlist_id: string) {
        return this._getPlaylistMedia(
            display,
            [playlist_id],
            () => true,
            'takeover',
        ).some((item) => isMediaValid(item));
    }

    /** Whether the current override is made of exactly these runs */
    private _isCurrentOverride(keys: string[]) {
        const existing_keys = this.override_playlist().schedule_keys || [];
        return (
            existing_keys.length === keys.length &&
            keys.every((key) => existing_keys.includes(key))
        );
    }

    private _incrementMetric(metrics: Record<string, number>, ref_id: string) {
        metrics[ref_id] = (metrics[ref_id] || 0) + 1;
    }

    /**
     * Media items for the given playlists. `kind` picks which active schedule
     * limits each playlist's validity window; any active schedule when unset.
     */
    private _getPlaylistMedia(
        display: any,
        playlists: string[],
        filter_fn: (item: Playlist) => boolean = () => true,
        kind?: ScheduleKind,
    ): MediaPlayerItem[] {
        const plugins: SignagePlugin[] = display.plugins || [];
        const playlist_media = this._playlistMediaReferences(
            display,
            playlists,
            filter_fn,
            kind,
        );
        return playlist_media
            .map((media) =>
                this._createMediaPlayerItem(display, media, plugins),
            )
            .filter((_) => !!_);
    }

    /**
     * Build the parsed display. Returns a new object rather than mutating the
     * response: `_display_signature` is taken from the raw response, so parsing
     * in place would make an unchanged payload compare as changed on the next
     * poll and force a full reload every time.
     */
    private _parseDisplay(value: any) {
        log.debug('Display updated.');
        const source = value || {};
        try {
            return {
                ...source,
                playlist_media:
                    source.playlist_media?.map((_) => displayMedia(_)) || [],
                plugins: source.plugins?.map((_) => displayPlugin(_)) || [],
            };
        } catch (e) {
            log.error('Failed to parse display media.', e);
            return {
                ...source,
                playlist_media: source.playlist_media || [],
                plugins: source.plugins || [],
            };
        }
    }

    private _resolveDisplayPlugins(display: any) {
        const display_plugins = display?.plugins || [];
        const plugin_ids = display?.playlist_media
            ?.filter((media: DisplayMedia) => media.media_type === 'plugin')
            .map((media: DisplayMedia) => media.plugin_id)
            .filter((id: string) => !!id);
        const unresolved_plugin = plugin_ids?.some(
            (id: string) =>
                !display_plugins.find(
                    (plugin: SignagePlugin) => plugin.id === id && plugin.uri,
                ),
        );
        if (!unresolved_plugin) return Promise.resolve(display_plugins);
        return signage_plugins
            .query({ limit: 500 })
            .then(orThrowPage)
            .catch(() => ({ data: [] }))
            .then((result) => {
                const plugins = new Map<string, SignagePlugin>();
                for (const plugin of result.data || []) {
                    if (plugin?.id)
                        plugins.set(plugin.id, displayPlugin(plugin));
                }
                for (const plugin of display_plugins) {
                    if (plugin?.id) plugins.set(plugin.id, plugin);
                }
                return [...plugins.values()];
            });
    }

    private _playlistConfig(display: any, id: string) {
        return display.playlist_config?.[id] as
            | [Playlist, string[]]
            | undefined;
    }

    private _playlistMediaReferences(
        display: unknown,
        playlists: string[],
        filter_fn: (item: Playlist) => boolean,
        kind?: ScheduleKind,
    ): PlaylistMediaReference[] {
        return playlists
            .map((id) => {
                const config = this._playlistConfig(display, id);
                if (!config) return [];
                const [playlist, media_list] = config;
                if (!playlist || !filter_fn(playlist)) return [];
                const [valid_from, valid_until] = this._playlistValidityWindow(
                    playlist,
                    kind,
                );
                const media = media_list.map((media_id) => ({
                    id: media_id,
                    playlist_id: id,
                    valid_from,
                    valid_until,
                }));
                return playlist.random
                    ? this._shuffledMedia(id, media, display)
                    : media;
            })
            .flat();
    }

    /**
     * Shuffled order of a random playlist. The order is kept until the
     * playlist's media list changes: the playlist is rebuilt on every schedule
     * tick, and a new order each time would restart the item on screen.
     */
    private _shuffledMedia<T extends { id: string }>(
        playlist_id: string,
        media: T[],
        display?: any,
    ) {
        // Every display of a wall must shuffle into the same order, so wall
        // displays seed the shuffle from what they share: the timeline start
        const sync = parseSync(display?.sync);
        const media_ids = media.map(({ id }) => id).join('|');
        const signature = sync
            ? `${sync.effective_at}:${media_ids}`
            : media_ids;
        let shuffle = this._shuffles.get(playlist_id);
        if (shuffle?.signature !== signature) {
            const order: number[] = sync
                ? seededOrder(media.length, `${playlist_id}:${signature}`)
                : shuffleArray(media.map((_, index) => index));
            shuffle = { signature, order };
            this._shuffles.set(playlist_id, shuffle);
        }
        return shuffle.order.map((index) => media[index]);
    }

    private _playlistValidityWindow(playlist: Playlist, kind?: ScheduleKind) {
        const schedule = activePlaylistSchedule(playlist, time(), kind);
        const schedule_start = schedule
            ? Math.floor(schedule.starts_at / 1000)
            : 0;
        // `expires_at` rather than `ends_at`: a single-pass run's short trigger
        // window only exists to detect the run, and must not expire its media.
        const schedule_end = schedule?.expires_at
            ? Math.ceil(schedule.expires_at / 1000)
            : 0;
        const valid_from =
            playlist?.valid_from && schedule_start
                ? Math.max(playlist.valid_from, schedule_start)
                : playlist?.valid_from || schedule_start;
        const valid_until =
            playlist?.valid_until && schedule_end
                ? Math.min(playlist.valid_until, schedule_end)
                : playlist?.valid_until || schedule_end;
        return [valid_from, valid_until];
    }

    private _createMediaPlayerItem(
        display: any,
        reference: PlaylistMediaReference,
        plugins: SignagePlugin[],
    ) {
        const { id, playlist_id, valid_from, valid_until } = reference;
        const media_ref = findMedia(display.playlist_media, id);
        if (!media_ref) return null;
        if (!this._canEmbedMedia(display, media_ref)) return null;
        const playlist: Playlist | undefined = this._playlistConfig(
            display,
            playlist_id,
        )?.[0];
        const is_plugin = media_ref.media_type === 'plugin';
        const plugin = is_plugin
            ? plugins.find((_) => _.id === media_ref.plugin_id)
            : undefined;
        const media_valid_from = media_ref.valid_from || 0;
        const media_valid_until = media_ref.valid_until || 0;
        const final_valid_from =
            valid_from && media_valid_from
                ? Math.max(valid_from, media_valid_from)
                : media_valid_from || valid_from;
        const final_valid_until =
            valid_until && media_valid_until
                ? Math.min(valid_until, media_valid_until)
                : media_valid_until || valid_until;
        return {
            id,
            url: media_ref.media_url,
            name: media_ref.name,
            animation: mediaAnimation(
                media_ref.animation || playlist?.default_animation,
            ),
            playlist: playlist_id || '',
            playlist_name: playlist?.name || '',
            type: media_ref.media_type,
            start_time: media_ref.start_time || 0,
            duration:
                media_ref.play_time ||
                media_ref.video_length ||
                playlist?.default_duration ||
                15 * 1000,
            valid_from: final_valid_from,
            valid_until: final_valid_until,
            validity: {
                valid_from_source: this._validFromSource(
                    valid_from,
                    media_valid_from,
                    final_valid_from,
                ),
                valid_until_source: this._validUntilSource(
                    valid_until,
                    media_valid_until,
                    final_valid_until,
                ),
            },
            plugin,
            plugin_params: is_plugin
                ? {
                      ...(plugin?.defaults || {}),
                      ...(media_ref.plugin_params || {}),
                  }
                : undefined,
            getURL: () => this._mediaURL(media_ref, plugin),
            isLoading:
                media_ref.media_type === 'webpage' || is_plugin
                    ? () => false
                    : () =>
                          this._media_cache.isLoadingFile(media_ref.media_url),
            isCached:
                media_ref.media_type === 'webpage' || is_plugin
                    ? () => false
                    : () => this._media_cache.isCachedFile(media_ref.media_url),
        } as MediaPlayerItem;
    }

    private _validFromSource(
        playlist_valid_from: number,
        media_valid_from: number,
        final_valid_from: number,
    ): 'playlist' | 'media' | 'playlist_media' | undefined {
        if (!final_valid_from) return undefined;
        if (
            playlist_valid_from === final_valid_from &&
            media_valid_from === final_valid_from
        )
            return 'playlist_media';
        if (media_valid_from === final_valid_from) return 'media';
        if (playlist_valid_from === final_valid_from) return 'playlist';
        return undefined;
    }

    private _validUntilSource(
        playlist_valid_until: number,
        media_valid_until: number,
        final_valid_until: number,
    ): 'playlist' | 'media' | 'playlist_media' | undefined {
        if (!final_valid_until) return undefined;
        if (
            playlist_valid_until === final_valid_until &&
            media_valid_until === final_valid_until
        )
            return 'playlist_media';
        if (media_valid_until === final_valid_until) return 'media';
        if (playlist_valid_until === final_valid_until) return 'playlist';
        return undefined;
    }

    private _canEmbedMedia(display: any, media: DisplayMedia) {
        const embedded_display_id = signageDisplayIDFromURL(media.media_url);
        if (!embedded_display_id) return true;
        if (embedded_display_id === display.id) {
            log.warn(
                'Skipped signage media embedded with the same display ID.',
                media.id,
                embedded_display_id,
            );
            return false;
        }
        if (this._isNestedPlayerWindow()) {
            log.warn(
                'Skipped nested signage media inside an embedded player.',
                media.id,
                embedded_display_id,
            );
            return false;
        }
        return true;
    }

    private _isNestedPlayerWindow() {
        return isNestedPlayerWindow();
    }

    /**
     * Resolve what the player should load for a media item. The cache is
     * preferred, a missing file is fetched, and if neither produces a file the
     * item plays straight from the server: whatever is wrong with the cache,
     * the screen must not stay blank while it is sorted out.
     */
    private async _mediaURL(media: DisplayMedia, plugin?: SignagePlugin) {
        if (media.media_type === 'webpage' || media.media_type === 'plugin') {
            return media.media_url || plugin?.uri;
        }
        const url = media.media_url;
        if (!url) return '';
        // One budget for the whole resolution, so the player always hears
        // back inside its own wait cap however the cache is behaving.
        const deadline = Date.now() + MEDIA_CACHE_WAIT_MS;
        let file = await this._media_cache
            .getFile(url, MEDIA_CACHE_WAIT_MS)
            .catch((_) => null);
        // The cache has no usable copy of this file, so the player would sit on
        // an unresolvable URL forever. Ask for it now instead of waiting for
        // the next cache sync, which may never come.
        if (!file && this._shouldRecoverMedia(url)) {
            log.warn('Media missing from the cache. Requesting it now.', url);
            file = await this._media_cache
                .fetchFile(
                    url,
                    this._display(),
                    Math.max(0, deadline - Date.now()),
                )
                .catch((_) => null);
        }
        if (file) {
            try {
                return URL.createObjectURL(file);
            } catch (e) {
                log.warn('Unable to create a URL for cached media.', url, e);
            }
        }
        log.warn('Playing media directly from the server.', url);
        return this._media_cache.directURL(url);
    }

    /**
     * Rate limits recovery downloads. The player re-resolves the URL of an
     * item whenever it fails to load, which would otherwise hammer the network
     * while the server is unreachable.
     * Uses wall-clock time so debug time fast-forwarding cannot shorten it.
     */
    private _shouldRecoverMedia(url: string) {
        if (!url) return false;
        const now = Date.now();
        const last_attempt = this._media_recovery.get(url) || 0;
        if (now - last_attempt < MEDIA_RECOVERY_INTERVAL_MS) return false;
        this._media_recovery.set(url, now);
        return true;
    }

    private async _handleTrigger(id: string) {
        const display = this._display_data();
        if (!display?.playlist_mappings) return;
        // A trigger fires on one display, at no time the rest of its wall
        // could know in advance, so it would put the wall out of step
        if (parseSync(display.sync)) {
            log.debug(`Ignored trigger ${id} on a video wall display.`);
            return;
        }
        if (this.override_playlist().playlist?.length > 0) return;
        const playlists = [...display.playlist_mappings[id]];
        const media = this._getPlaylistMedia(
            display,
            playlists,
            (p) => p.enabled,
        );
        if (media.length <= 0) return;
        log.debug(`Handled trigger ${id}`, media);
        this.setPlaylistOverride(media);
    }
}
