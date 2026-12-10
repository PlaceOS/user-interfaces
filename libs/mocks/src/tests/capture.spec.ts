import { CaptureModule } from '../lib/realtime/capture';

describe('mock Capture module', () => {
    /** Time between two ticks of a playing module */
    const TICK_MS = 3000;

    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('should keep a timer for each module', () => {
        const first = new CaptureModule({});
        const second = new CaptureModule({});
        const remaining = second.remaining;
        first.$start();
        second.$start();

        first.$pause();
        vi.advanceTimersByTime(TICK_MS);

        expect(second.remaining).toBe(remaining - 1);
        expect(second.current).toBe(1);
    });

    it('should stop all ticks after a resume while playing', () => {
        const mod = new CaptureModule({});
        mod.$start();
        mod.$resume();
        mod.$stop();
        const remaining = mod.remaining;

        vi.advanceTimersByTime(TICK_MS);

        expect(mod.remaining).toBe(remaining);
    });
});
