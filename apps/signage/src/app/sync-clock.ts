/**
 * Server clock estimate for synchronised (video wall) playback.
 *
 * Every display response carries a `Server-Timing` header:
 * `proc;dur=<ms handling the request>, clock;desc="<server unix ms>"`. With
 * the local time the request was sent and the response arrived, each poll is
 * an NTP style sample of the offset between this device and the server. Every
 * display in a wall estimates the same server clock, so they agree on what
 * should be on screen without talking to each other.
 *
 * Local time is read from the monotonic `performance` clock, so the device
 * clock being stepped (by NTP, or by hand) does not move playback.
 */

/** A single offset measurement */
export interface ClockSample {
    /** Server minus local time, in milliseconds */
    offset: number;
    /** Network round trip, excluding the time the server spent on it */
    delay: number;
    /** Local time the sample was taken */
    at: number;
}

/** Server-Timing values of a display response */
export interface ServerTiming {
    /** Time the server spent handling the request, in milliseconds */
    proc: number;
    /** Server time as the response was sent, in unix milliseconds */
    clock: number;
}

/** Samples kept; polls run every minute so this covers about ten minutes */
const MAX_SAMPLES = 10;
/**
 * Error assumed to build up in a sample as it ages, as a fraction of its age
 * (100 ppm, well above a typical crystal). An old sample with a short round
 * trip loses to a fresh one with a slightly longer one.
 */
const AGE_PENALTY = 1e-4;
/** Samples needed before the estimate is trusted */
export const SYNC_MIN_SAMPLES = 3;
/**
 * Age, in milliseconds, after which a sample is no longer used. The device
 * clock drifts without new samples, so a display that has none this recent
 * is no longer in step with its wall.
 */
export const SYNC_MAX_SAMPLE_AGE = 20 * 60 * 1000;

/** Local time in unix milliseconds, from the monotonic clock */
export function localNow() {
    return performance.timeOrigin + performance.now();
}

/** Reads the `proc` and `clock` metrics of a `Server-Timing` header */
export function parseServerTiming(header: string | null): ServerTiming | null {
    if (!header) return null;
    let proc = NaN;
    let clock = NaN;
    for (const metric of header.split(',')) {
        const [name, ...params] = metric.split(';').map((_) => _.trim());
        for (const param of params) {
            const [key, raw = ''] = param.split('=').map((_) => _.trim());
            const value = parseFloat(raw.replace(/^"|"$/g, ''));
            if (name === 'proc' && key === 'dur') proc = value;
            if (name === 'clock' && key === 'desc') clock = value;
        }
    }
    if (!Number.isFinite(proc) || !Number.isFinite(clock) || proc < 0) {
        return null;
    }
    return { proc, clock };
}

export class SyncClock {
    private _samples: ClockSample[] = [];
    private _offset = 0;
    /** The sample the offset comes from */
    private _selected: ClockSample | null = null;

    /** Number of samples currently held */
    public get sample_count() {
        return this._samples.length;
    }

    /** Current estimate of server minus local time, in milliseconds */
    public get offset() {
        this._refresh(localNow());
        return this._offset;
    }

    /** Whether there are enough recent samples to trust the estimate */
    public isSynced() {
        return this._recent(localNow()).length >= SYNC_MIN_SAMPLES;
    }

    /** Server time now, in unix milliseconds */
    public now() {
        const now = localNow();
        this._refresh(now);
        return now + this._offset;
    }

    /**
     * Record a request sent at local time `sent` whose response arrived at
     * `received`, both from `localNow()`. Returns whether it was accepted.
     */
    public addSample(sent: number, received: number, timing: ServerTiming) {
        const delay = received - sent - timing.proc;
        // Clock values that run backwards or a round trip shorter than the
        // server's own handling time cannot be right
        if (!Number.isFinite(delay) || delay < 0) return false;
        const server_received = timing.clock - timing.proc;
        const offset = (server_received - sent + (timing.clock - received)) / 2;
        // After a long outage, only samples taken since then are used
        this._samples = this._recent(received);
        this._samples.push({ offset, delay, at: received });
        if (this._samples.length > MAX_SAMPLES) this._samples.shift();
        this._select(received);
        return true;
    }

    /** Forget every sample, e.g. when the display changes */
    public reset() {
        this._samples = [];
        this._offset = 0;
        this._selected = null;
    }

    private _recent(now: number) {
        return this._samples.filter(
            (sample) => now - sample.at < SYNC_MAX_SAMPLE_AGE,
        );
    }

    /** Diagnostics snapshot */
    public state() {
        const offset = this.offset;
        const best = this._selected;
        return {
            synced: this.isSynced(),
            offset_ms: Math.round(offset * 1000) / 1000,
            best_delay_ms: best ? Math.round(best.delay * 1000) / 1000 : null,
            samples: this._samples.length,
        };
    }

    /**
     * Take the offset from the recent sample least likely to be wrong. Half
     * the round trip bounds the error of a sample, so the one with the
     * shortest round trip wins, with older samples penalised for the drift
     * since they were taken. With no recent sample the offset is kept, but
     * the clock is not trusted.
     */
    private _select(now: number) {
        const recent = this._recent(now);
        this._selected = recent.length
            ? recent.reduce((best, sample) =>
                  this._score(sample, now) < this._score(best, now)
                      ? sample
                      : best,
              )
            : null;
        if (this._selected) this._offset = this._selected.offset;
    }

    /** The sample in use can expire between polls: choose again when it does */
    private _refresh(now: number) {
        if (this._selected && now - this._selected.at >= SYNC_MAX_SAMPLE_AGE) {
            this._select(now);
        }
    }

    private _score(sample: ClockSample, now: number) {
        return sample.delay + (now - sample.at) * AGE_PENALTY;
    }
}

/** The clock shared by the signage service and the synced player */
export const sync_clock = new SyncClock();
