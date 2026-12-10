import { Booking } from '../lib/types/booking.class';

describe('Booking', () => {
    it('derives the window from date/duration', () => {
        const date = 1_700_000_000_000; // ms
        const booking = new Booking({ date, duration: 60 });
        expect(booking.booking_start).toBe(Math.floor(date / 1000));
        expect(booking.booking_end).toBe(Math.floor(date / 1000) + 60 * 60);
        expect(booking.booking_end).toBeGreaterThan(booking.booking_start);
    });

    it('never inverts the window when a stale booking_end is paired with a fresh date', () => {
        // Fresh `date` but a stale `booking_end` that predates it and no duration.
        // Previously the constructor paired the fresh start with the stale end.
        const date = 1_700_000_000_000; // ms
        const booking = new Booking({
            date,
            booking_start: 1, // stale
            booking_end: 2, // stale, well before `date`
        });
        expect(booking.booking_start).toBe(Math.floor(date / 1000));
        expect(booking.booking_end).toBeGreaterThan(booking.booking_start);
    });

    it('uses booking_start/booking_end when no date is provided', () => {
        const booking = new Booking({
            booking_start: 1_700_000_000,
            booking_end: 1_700_003_600,
        });
        expect(booking.booking_start).toBe(1_700_000_000);
        expect(booking.booking_end).toBe(1_700_003_600);
    });

    it('shows 12 hour bookings as all day, but not parking shifts', () => {
        const duration = 13 * 60;
        const desk = new Booking({ booking_type: 'desk', duration });
        const parking = new Booking({ booking_type: 'parking', duration });
        expect(desk.is_all_day).toBe(true);
        expect(parking.is_all_day).toBe(false);
        expect(
            new Booking({ booking_type: 'parking', duration: 18 * 60 })
                .is_all_day,
        ).toBe(true);
    });

    it('retains server-provided booking history without serialising it', () => {
        const booking = new Booking({
            history: [
                { state: 'reserved', time: 1_700_000_000, source: 'desktop' },
                { state: 'checked_in', time: 1_700_000_600 },
            ],
        });

        expect(booking.history).toEqual([
            { state: 'reserved', time: 1_700_000_000, source: 'desktop' },
            { state: 'checked_in', time: 1_700_000_600 },
        ]);
        expect(booking.toJSON()).not.toHaveProperty('history');
    });

    it('should resolve the status with cancelled, declined and ended first', () => {
        const date = Date.now() + 60 * 60 * 1000;
        const past = Date.now() - 2 * 60 * 60 * 1000;

        expect(
            new Booking({ date: past, deleted: true, rejected: true }).status,
        ).toBe('cancelled');
        expect(new Booking({ date, status: 'cancelled' }).status).toBe(
            'cancelled',
        );
        expect(
            new Booking({ date: past, rejected: true, approved: true }).status,
        ).toBe('declined');
        expect(new Booking({ date, status: 'declined' }).status).toBe(
            'declined',
        );
        expect(
            new Booking({ date: past, duration: 60, approved: true }).status,
        ).toBe('ended');
        expect(
            new Booking({ date, approved: true, checked_out_at: 1 }).status,
        ).toBe('ended');
        expect(new Booking({ date, approved: true }).status).toBe('approved');
        expect(new Booking({ date }).status).toBe('tentative');
    });

    it('should use the visitor name as the asset name of visitor bookings', () => {
        const extension_data = { visitor_name: 'Jane Guest', name: 'Room 1' };

        expect(
            new Booking({ booking_type: 'visitor', extension_data }).asset_name,
        ).toBe('Jane Guest');
        expect(
            new Booking({ booking_type: 'desk', extension_data }).asset_name,
        ).toBe('Room 1');
    });

    it('should leave local fields and empty zones out of the JSON', () => {
        const json = new Booking({
            date: 1_700_000_000_000,
            duration: 60,
            zones: ['zone-1', ''],
        }).toJSON();

        expect(json.zones).toEqual(['zone-1']);
        expect(
            new Booking({ id: 'bkn-1', parent_id: 'bkn-0' }).toJSON(),
        ).toMatchObject({ id: 'bkn-1', parent_id: 'bkn-0' });
        expect(json.booking_start).toBe(1_700_000_000);
        for (const key of [
            'id',
            'parent_id',
            'date',
            'duration',
            'created_at',
            'process_state',
        ]) {
            expect(json).not.toHaveProperty(key);
        }
    });

    describe('state', () => {
        const date = new Date(2024, 0, 10, 10, 0).valueOf();
        const minute = 60 * 1000;
        const booking = new Booking({ date, duration: 60 });

        afterEach(() => vi.useRealTimers());

        it.each([
            [-16, 'future'],
            [-15, 'upcoming'],
            [0, 'started'],
            [15, 'in_progress'],
            [60, 'done'],
        ])('should be %i minutes from the start: %s', (offset, state) => {
            vi.useFakeTimers({ now: date + offset * minute });

            expect(booking.state).toBe(state);
        });

        it('should be done after the end or after check out', () => {
            const checked_out = new Booking({
                date,
                duration: 60,
                checked_out_at: (date + 40 * minute) / 1000,
            });
            vi.useFakeTimers({ now: date + 30 * minute });

            expect(booking.is_done).toBe(false);
            expect(checked_out.is_done).toBe(false);

            vi.setSystemTime(date + 45 * minute);
            expect(booking.is_done).toBe(false);
            expect(checked_out.is_done).toBe(true);

            vi.setSystemTime(date + 61 * minute);
            expect(booking.is_done).toBe(true);
        });
    });
});
