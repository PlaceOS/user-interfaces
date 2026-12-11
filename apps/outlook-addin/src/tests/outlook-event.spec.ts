import {
    bookingMatchesWindow,
    bookingWindow,
    formatEventPeriod,
    localTimezoneLabel,
    OutlookEvent,
    roomStateFromResponse,
    roomWindow,
} from '../app/calendar/outlook-event';

const HOUR = 60 * 60 * 1000;
const START = new Date(2026, 9, 1, 9, 0).valueOf();
const MIDNIGHT = new Date(2026, 9, 1).valueOf();

function event(details: Partial<OutlookEvent> = {}): OutlookEvent {
    return {
        subject: 'Working from London office',
        start: START,
        end: START + 3 * HOUR,
        all_day: false,
        is_recurring: false,
        room_emails: [],
        item_id: '',
        ...details,
    };
}

describe('bookingWindow', () => {
    it('uses the exact Outlook interval for a timed event', () => {
        expect(bookingWindow(event()).window).toEqual({
            date: START,
            duration: 180,
            all_day: false,
        });
    });

    it('books the whole day when Outlook reports All day', () => {
        const all_day = event({
            start: MIDNIGHT,
            end: MIDNIGHT + 24 * HOUR,
            all_day: true,
        });
        expect(bookingWindow(all_day).window).toEqual({
            date: MIDNIGHT,
            duration: 24 * 60,
            all_day: true,
        });
    });

    it('does not infer All day from a full-day interval', () => {
        const unknown = event({
            start: MIDNIGHT,
            end: MIDNIGHT + 24 * HOUR,
            all_day: null,
        });
        expect(bookingWindow(unknown).window?.all_day).toBe(false);
    });

    it('blocks multi-day all-day and recurring events with a reason', () => {
        const multi_day = event({
            start: MIDNIGHT,
            end: MIDNIGHT + 48 * HOUR,
            all_day: true,
        });
        expect(bookingWindow(multi_day).window).toBeNull();
        expect(bookingWindow(multi_day).reason).toContain('multi-day');
        expect(bookingWindow(event({ is_recurring: true })).window).toBeNull();
    });
});

describe('roomWindow', () => {
    it('uses the full span of an all-day event', () => {
        const all_day = event({
            start: MIDNIGHT,
            end: MIDNIGHT + 24 * HOUR,
            all_day: true,
        });
        expect(roomWindow(all_day).window).toEqual({
            date: MIDNIGHT,
            duration: 24 * 60,
            all_day: false,
        });
    });

    it('rejects an event that does not end after it starts', () => {
        expect(roomWindow(event({ end: START - HOUR })).window).toBeNull();
        expect(roomWindow(event({ end: START })).window).toBeNull();
    });
});

describe('bookingMatchesWindow', () => {
    const timed = { date: START, duration: 180, all_day: false };

    it('detects a changed event time', () => {
        expect(bookingMatchesWindow(timed, timed)).toBe(true);
        expect(
            bookingMatchesWindow(timed, { ...timed, date: START + HOUR }),
        ).toBe(false);
        expect(bookingMatchesWindow(timed, { ...timed, duration: 60 })).toBe(
            false,
        );
    });

    it('matches an all-day booking on the same day, whatever the site hours', () => {
        const booking = { date: START - HOUR, duration: 600, all_day: true };
        const window = { date: MIDNIGHT, duration: 24 * 60, all_day: true };
        expect(bookingMatchesWindow(booking, window)).toBe(true);
        expect(bookingMatchesWindow(timed, window)).toBe(false);
    });
});

describe('roomStateFromResponse', () => {
    it('maps Exchange responses to room states', () => {
        expect(roomStateFromResponse(undefined)).toBe('selected');
        expect(roomStateFromResponse('needsAction')).toBe('pending');
        expect(roomStateFromResponse('tentative')).toBe('pending');
        expect(roomStateFromResponse('accepted')).toBe('confirmed');
        expect(roomStateFromResponse('declined')).toBe('declined');
    });
});

describe('formatEventPeriod', () => {
    const format = (details: Partial<OutlookEvent>) =>
        formatEventPeriod(event(details), 'en-GB');

    it('shows a timed event on one day', () => {
        expect(format({})).toBe('Thu 1 Oct · 09:00–12:00');
    });

    it('shows both days of a timed event that ends on the next day', () => {
        const start = MIDNIGHT + 22 * HOUR;
        expect(format({ start, end: start + 3 * HOUR })).toBe(
            'Thu 1 Oct 22:00 – Fri 2 Oct 01:00',
        );
    });

    it('does not count the end midnight as a day of an all-day event', () => {
        const all_day = { start: MIDNIGHT, all_day: true };
        expect(format({ ...all_day, end: MIDNIGHT + 24 * HOUR })).toBe(
            'Thu 1 Oct · All day',
        );
        expect(format({ ...all_day, end: MIDNIGHT + 48 * HOUR })).toBe(
            'Thu 1 Oct – Fri 2 Oct · All day',
        );
    });
});

describe('localTimezoneLabel', () => {
    afterEach(() => vi.restoreAllMocks());

    /** Set the time zone that the runtime reports */
    const useZone = (timeZone: string) =>
        vi
            .spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions')
            .mockReturnValue({ timeZone } as Intl.ResolvedDateTimeFormatOptions);

    it('shows the city of the local time zone', () => {
        useZone('America/New_York');
        expect(localTimezoneLabel()).toBe('New York');

        useZone('America/Argentina/Buenos_Aires');
        expect(localTimezoneLabel()).toBe('Buenos Aires');

        useZone('UTC');
        expect(localTimezoneLabel()).toBe('UTC');
    });
});
