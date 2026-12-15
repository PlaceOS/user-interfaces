import { clearToasts, SettingsService, toasts } from '@placeos/common';
import {
    bookingStart,
    buildingDayEnd,
    buildingDayStart,
} from '../../app/ui/building-time';

describe('building day', () => {
    const utc = (iso: string) => new Date(iso).valueOf();

    it.each([
        ['Pacific/Auckland', '2035-05-19', 9, '2035-05-18T21:00:00Z'],
        ['America/Santiago', '2027-09-05', 0, '2027-09-05T04:00:00Z'],
        ['Asia/Tokyo', '2027-03-14', 2, '2027-03-13T17:00:00Z'],
    ] as const)(
        'opens at the first valid time in %s on %s',
        (timezone, day, opening, expected) => {
            const settings = {
                get: (key: string) =>
                    key.endsWith('bookable_hours')
                        ? { start: opening, end: 17 }
                        : true,
            } as unknown as SettingsService;
            vi.useFakeTimers({ toFake: ['Date'] });
            try {
                vi.setSystemTime(utc('2027-01-15T12:00:00Z'));
                const selected = new Date(day + 'T12:00:00').valueOf();
                expect(
                    bookingStart(selected, 'events', settings, timezone),
                ).toBe(utc(expected));
            } finally {
                vi.useRealTimers();
            }
        },
    );

    it('keeps the last slot when a shorter custom duration fits', () => {
        const settings = {
            get: (key: string) =>
                ({
                    'app.events.use_building_timezone': true,
                    'app.events.bookable_hours': { start: 9, end: 17 },
                    'app.events.min_duration': 30,
                    'app.events.custom_duration_options': [15],
                })[key],
        } as unknown as SettingsService;
        vi.useFakeTimers();
        try {
            vi.setSystemTime(new Date('2035-05-19T04:41:00Z'));
            expect(
                bookingStart(
                    new Date(2035, 4, 19).valueOf(),
                    'events',
                    settings,
                    'Pacific/Auckland',
                ),
            ).toBe(utc('2035-05-19T04:45:00Z'));
        } finally {
            vi.useRealTimers();
        }
    });

    it('warns before moving past a fully elapsed building day', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2035-05-19T05:01:00Z'));
        clearToasts();
        try {
            const settings = {
                get: (key: string) =>
                    key.endsWith('bookable_hours')
                        ? { start: 9, end: 17 }
                        : key.endsWith('min_duration')
                          ? 30
                          : key.endsWith('use_building_timezone'),
            } as unknown as SettingsService;
            const start = bookingStart(
                new Date(2035, 4, 19).valueOf(),
                'events',
                settings,
                'Pacific/Auckland',
            );
            expect(start).toBe(utc('2035-05-19T21:00:00Z'));
            expect(toasts()).toHaveLength(1);
        } finally {
            clearToasts();
            vi.useRealTimers();
        }
    });

    it('uses the building offset of the selected date', () => {
        // New York is UTC-5 in January and UTC-4 in July
        expect(
            buildingDayStart(
                new Date(2026, 0, 15),
                'America/New_York',
            ).valueOf(),
        ).toBe(utc('2026-01-15T05:00:00Z'));
        expect(
            buildingDayStart(
                new Date(2026, 6, 15),
                'America/New_York',
            ).valueOf(),
        ).toBe(utc('2026-07-15T04:00:00Z'));
    });

    it('ends the day just before the next day starts', () => {
        // Santiago repeats 23:00 on 4 April 2026, so the day has 25 hours
        expect(
            buildingDayEnd(
                new Date(2026, 3, 4, 12),
                'America/Santiago',
            ).valueOf(),
        ).toBe(utc('2026-04-05T03:59:59.999Z'));
    });

    it('starts a day at its first moment when midnight is skipped', () => {
        // Santiago moves 00:00 to 01:00 on 6 September 2026
        expect(
            buildingDayStart(
                new Date(2026, 8, 6, 12),
                'America/Santiago',
            ).valueOf(),
        ).toBe(utc('2026-09-06T04:00:00Z'));
        expect(
            buildingDayEnd(
                new Date(2026, 8, 5, 12),
                'America/Santiago',
            ).valueOf(),
        ).toBe(utc('2026-09-06T03:59:59.999Z'));
    });

    it('starts a day at its first midnight when midnight repeats', () => {
        // Havana moves 01:00 back to 00:00 on 1 November 2026
        expect(
            buildingDayStart(
                new Date(2026, 10, 1, 12),
                'America/Havana',
            ).valueOf(),
        ).toBe(utc('2026-11-01T04:00:00Z'));
    });

    it('uses the browser day without a timezone', () => {
        const date = new Date(2026, 6, 15, 9);
        expect(buildingDayStart(date, '')).toEqual(new Date(2026, 6, 15));
        expect(buildingDayEnd(date, '')).toEqual(
            new Date(2026, 6, 15, 23, 59, 59, 999),
        );
    });
});
