import { HashMap, randomInt } from '@placeos/common';

/** Time between two ticks of a playing recording */
const TICK_MS = 3000;

export class CaptureModule {
    status: 'playing' | 'stopped' | 'paused' = 'stopped';
    title: string;
    live: boolean = false;
    remaining: number;
    current = 0;
    next: number;
    /** Tick timer of this module. Each mock system has its own module */
    _interval: ReturnType<typeof setInterval> | null = null;

    constructor(_) {
        this.remaining = randomInt(24 * 60 * 60);
    }

    $start() {
        this.status = 'playing';
        clearInterval(this._interval);
        this._interval = setInterval(() => {
            if (this.remaining < 1) clearInterval(this._interval);
            this.remaining = this.remaining - 1;
            this.current = this.current + 1;
        }, TICK_MS);
    }

    $pause() {
        this.status = 'paused';
        clearInterval(this._interval);
    }

    $resume() {
        this.$start();
    }

    $stop() {
        this.status = 'stopped';
        this.current = 0;
        clearInterval(this._interval);
    }
}

export const createCaptureModule = (space: HashMap, overrides: HashMap = {}) =>
    new CaptureModule({ ...space, ...overrides });
