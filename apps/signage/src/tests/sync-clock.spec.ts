import {
    parseServerTiming,
    SYNC_MIN_SAMPLES,
    SyncClock,
} from '../app/sync-clock';

describe('parseServerTiming', () => {
    it('reads the request duration and the server clock', () => {
        expect(
            parseServerTiming('proc;dur=1.250, clock;desc="1765155300000.123"'),
        ).toEqual({ proc: 1.25, clock: 1765155300000.123 });
    });

    it('accepts the metrics in any order and alongside others', () => {
        expect(
            parseServerTiming(
                'db;dur=3, clock;desc=1765155300000.5, proc;dur=0.5',
            ),
        ).toEqual({ proc: 0.5, clock: 1765155300000.5 });
    });

    it('ignores missing or malformed headers', () => {
        expect(parseServerTiming(null)).toBeNull();
        expect(parseServerTiming('')).toBeNull();
        expect(parseServerTiming('proc;dur=1')).toBeNull();
        expect(parseServerTiming('clock;desc="12"')).toBeNull();
        expect(parseServerTiming('proc;dur=-1, clock;desc="12"')).toBeNull();
        expect(parseServerTiming('proc;dur=x, clock;desc="12"')).toBeNull();
    });
});

describe('SyncClock', () => {
    let local = 1_000_000;

    beforeEach(() => {
        local = 1_000_000;
        vi.spyOn(performance, 'now').mockImplementation(
            () => local - performance.timeOrigin,
        );
    });

    afterEach(() => vi.restoreAllMocks());

    it('measures the offset from a symmetric round trip', () => {
        const clock = new SyncClock();
        // Sent at 1000, arrived at 1020; the server spent 4ms and its clock
        // read 5012 as it replied: it received at 5008, half way being 1010
        clock.addSample(1000, 1020, { proc: 4, clock: 5012 });
        expect(clock.offset).toBe(4000);
        local = 2000;
        expect(clock.now()).toBe(6000);
    });

    it('prefers the sample with the shortest round trip', () => {
        const clock = new SyncClock();
        local = 10_000;
        clock.addSample(1000, 1100, { proc: 0, clock: 6070 }); // delay 100
        clock.addSample(2000, 2010, { proc: 0, clock: 7005 }); // delay 10
        clock.addSample(3000, 3060, { proc: 0, clock: 8040 }); // delay 60
        expect(clock.offset).toBe(5000);
    });

    it('rejects samples that cannot be right', () => {
        const clock = new SyncClock();
        // The server says it took longer than the whole round trip
        expect(clock.addSample(1000, 1010, { proc: 20, clock: 5000 })).toBe(
            false,
        );
        expect(clock.sample_count).toBe(0);
    });

    it('is only trusted once it has enough samples', () => {
        const clock = new SyncClock();
        for (let i = 0; i < SYNC_MIN_SAMPLES; i++) {
            expect(clock.isSynced()).toBe(false);
            clock.addSample(i * 1000, i * 1000 + 10, {
                proc: 1,
                clock: i * 1000 + 5,
            });
        }
        expect(clock.isSynced()).toBe(true);
        clock.reset();
        expect(clock.isSynced()).toBe(false);
        expect(clock.offset).toBe(0);
    });
});
