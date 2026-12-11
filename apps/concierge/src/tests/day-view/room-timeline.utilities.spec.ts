import { CalendarEvent, Space } from '@placeos/common';
import { format, setHours, startOfDay } from 'date-fns';
import { fromZonedTime } from 'date-fns-tz';

import {
    groupRoomTimelineEvents,
    isActiveRoomTimelineEvent,
    timelineEvents,
    timelineLength,
    timelineOffset,
    timelineWindow,
} from '../../app/day-view/room-timeline.utilities';

describe('room-timeline.utilities', () => {
    describe('isActiveRoomTimelineEvent', () => {
        const base = () => ({
            deleted: false,
            rejected: false,
            type: 'internal',
            status: 'confirmed',
            state: 'active',
        });

        it('should return true for a normal active event', () => {
            expect(isActiveRoomTimelineEvent(base() as any)).toBe(true);
        });

        it('should return false when the event is deleted', () => {
            expect(
                isActiveRoomTimelineEvent({ ...base(), deleted: true } as any),
            ).toBe(false);
        });

        it('should return false when the event is rejected', () => {
            expect(
                isActiveRoomTimelineEvent({ ...base(), rejected: true } as any),
            ).toBe(false);
        });

        it('should return false when the type is cancelled', () => {
            expect(
                isActiveRoomTimelineEvent({
                    ...base(),
                    type: 'cancelled',
                } as any),
            ).toBe(false);
        });

        it('should return false when the status is cancelled or declined', () => {
            expect(
                isActiveRoomTimelineEvent({
                    ...base(),
                    status: 'cancelled',
                } as any),
            ).toBe(false);
            expect(
                isActiveRoomTimelineEvent({
                    ...base(),
                    status: 'declined',
                } as any),
            ).toBe(false);
        });

        it('should return false when the state is cancelled', () => {
            expect(
                isActiveRoomTimelineEvent({
                    ...base(),
                    state: 'cancelled',
                } as any),
            ).toBe(false);
        });
    });

    describe('groupRoomTimelineEvents', () => {
        it('should match by resource or system ID and email, in input order', () => {
            const multi = {
                id: 'e1',
                resources: [
                    { id: 'r1', email: 'r1@x' },
                    { id: 'other', email: 'r2@x' },
                ],
            };
            const by_system = {
                id: 'e2',
                resources: [],
                system: { id: 'r2', email: 'sys@x' },
            };
            const unrelated = {
                id: 'e3',
                resources: [{ id: 'r9', email: 'r9@x' }],
                system: { id: 'r9', email: 'r9@x' },
            };
            const map = groupRoomTimelineEvents(
                [
                    { id: 'r1', email: 'r1@x' },
                    { id: 'r2', email: 'r2@x' },
                    { id: 'r3', email: 'r3@x' },
                ],
                [multi, by_system, unrelated] as any,
            );

            expect(map['r1'].map((e) => e.id)).toEqual(['e1']);
            expect(map['r2'].map((e) => e.id)).toEqual(['e1', 'e2']);
            expect(map['r3']).toEqual([]);
        });
    });

    describe('timelineEvents', () => {
        const HOUR = 60 * 60 * 1000;
        const window = { start: 10 * HOUR, end: 18 * HOUR };
        const event = (id: string, start: number, end: number) =>
            new CalendarEvent({
                id,
                date: start,
                duration: (end - start) / 60_000,
                resources: [new Space({ id: 'sp1', email: 'sp1@x' })],
            });

        it('should keep events that overlap the window, edges included', () => {
            const map = timelineEvents(
                [{ id: 'sp1', email: 'sp1@x' }],
                [
                    event('before', 8 * HOUR, 9 * HOUR),
                    event('ends-at-start', 9 * HOUR, 10 * HOUR),
                    event('inside', 12 * HOUR, 13 * HOUR),
                    event('starts-at-end', 18 * HOUR, 19 * HOUR),
                    event('after', 19 * HOUR, 20 * HOUR),
                ],
                window,
            );

            expect(map['sp1'].map((e) => e.id)).toEqual([
                'ends-at-start',
                'inside',
                'starts-at-end',
            ]);
        });
    });

    describe('timelineOffset and timelineLength', () => {
        const day = startOfDay(Date.now()).valueOf();

        it('should clamp a start before the shown hours to zero', () => {
            const before = setHours(day, 7).valueOf();
            expect(timelineOffset(before, day, 9, 8, '')).toBe(0);
            expect(
                timelineOffset(setHours(day, 13).valueOf(), day, 9, 8, ''),
            ).toBe(50);
        });

        describe('with a building timezone', () => {
            const original_timezone = process.env.TZ;

            afterEach(() => {
                vi.useRealTimers();
                if (original_timezone === undefined) delete process.env.TZ;
                else process.env.TZ = original_timezone;
            });

            it('should keep a half hour difference between host and building', () => {
                // Sydney is UTC+10 and Adelaide is UTC+9:30 in July
                process.env.TZ = 'Australia/Sydney';
                const shown_day = Date.parse('2026-07-14T14:00:00Z');
                // 13:00 in Adelaide, 4 of the 8 hours after 09:00 Adelaide
                const date = Date.parse('2026-07-15T03:30:00Z');
                expect(
                    timelineOffset(date, shown_day, 9, 8, 'Australia/Adelaide'),
                ).toBe(50);
            });

            it('should use the timezone offset of the shown day', () => {
                // Sydney is UTC+10 today (July) and UTC+11 on the shown day
                process.env.TZ = 'UTC';
                vi.useFakeTimers({ toFake: ['Date'] });
                vi.setSystemTime(Date.parse('2026-07-15T00:00:00Z'));
                const shown_day = Date.parse('2026-01-15T00:00:00Z');
                // 13:00 in Sydney, 4 of the 8 hours after 09:00 Sydney
                const date = Date.parse('2026-01-15T02:00:00Z');
                expect(
                    timelineOffset(date, shown_day, 9, 8, 'Australia/Sydney'),
                ).toBe(50);
            });
        });

        it('should cap a length longer than the shown hours at 100 percent', () => {
            expect(timelineLength(120, 8)).toBe(25);
            expect(timelineLength(24 * 60, 8)).toBe(100);
        });
    });

    describe('in the building timezone', () => {
        // Noon on a day with no daylight saving change in common host zones,
        // as the helper takes the offset at the current time
        const now = new Date(2026, 5, 15, 12);
        const day = startOfDay(now).valueOf();

        beforeEach(() => {
            vi.useFakeTimers({ toFake: ['Date'] });
            vi.setSystemTime(now);
        });

        afterEach(() => vi.useRealTimers());

        /** `time` on the date of `day`, as wall-clock time in `timezone` */
        const at = (time: string, timezone: string) =>
            fromZonedTime(
                `${format(day, 'yyyy-MM-dd')}T${time}:00`,
                timezone,
            ).valueOf();

        // Two zones far apart, so one differs from the local zone of the
        // test. Neither has daylight saving, so the offset is the same all day.
        it.each(['America/Phoenix', 'Asia/Tokyo'])(
            'should show the hours of the day in %s',
            (timezone) => {
                expect(timelineWindow(day, 8, 18, timezone)).toEqual({
                    start: at('08:00', timezone),
                    end: at('18:00', timezone),
                });
            },
        );
    });
});
