import { Booking } from '@placeos/common';
import { type Asset } from '@placeos/ts-client';
import {
    blockoutChanges,
    blockoutClashes,
    blockoutRange,
    blockoutRangeLabel,
    blockoutTimeFields,
    existingBlockouts,
    matchesWordStart,
    sortBaysByClashes,
} from '../../app/parking/parking-blockout.utilities';

const TZ = 'Australia/Perth';
/** Unix seconds of a wall clock time in Perth (UTC+8, no daylight saving) */
const perth = (iso: string) => new Date(`${iso}+08:00`).valueOf() / 1000;
/** Local midnight of a date, as the date picker gives it */
const day = (y: number, m: number, d: number) =>
    new Date(y, m - 1, d).valueOf();

const booking = (data: Partial<Booking> & Record<string, unknown>) =>
    new Booking({ status: 'approved', approved: true, ...data } as never);

const blockout = (id: string, start: string, end: string) =>
    booking({
        id,
        asset_id: 'bay-1',
        booking_start: perth(`${start}T00:00:00`),
        booking_end: perth(`${start}T23:59:59`),
        timezone: TZ,
        extension_data: {
            request_type: 'blockout',
            blockout_start: perth(`${start}T00:00:00`),
            blockout_end: perth(`${end}T23:59:59`),
        },
    });

describe('blockoutRange', () => {
    it('covers whole picked days in the bay timezone', () => {
        expect(blockoutRange(day(2030, 12, 3), day(2030, 12, 5), TZ)).toEqual({
            start: perth('2030-12-03T00:00:00'),
            end: perth('2030-12-05T23:59:59'),
        });
    });
});

describe('blockoutTimeFields', () => {
    it('makes one all day booking for a single day', () => {
        const range = blockoutRange(day(2030, 12, 3), day(2030, 12, 3), TZ);
        const fields = blockoutTimeFields(range, TZ);
        expect(fields.recurrence_type).toBe('none');
        expect(fields.booking_end).toBe(perth('2030-12-03T23:59:59'));
        expect(fields.all_day).toBe(true);
    });

    it('makes a daily series to the last day for a longer period', () => {
        const range = blockoutRange(day(2030, 12, 3), day(2030, 12, 9), TZ);
        const fields = blockoutTimeFields(range, TZ);
        expect(fields.recurrence_type).toBe('daily');
        expect(fields.recurrence_days).toBe(127);
        expect(fields.booking_start).toBe(perth('2030-12-03T00:00:00'));
        expect(fields.booking_end).toBe(perth('2030-12-03T23:59:59'));
        expect(fields.recurrence_end).toBe(perth('2030-12-09T23:59:59'));
    });
});

describe('blockoutClashes', () => {
    const range = {
        start: perth('2030-12-03T00:00:00'),
        end: perth('2030-12-05T23:59:59'),
    };
    const at = (id: string, start: string, extra = {}) =>
        booking({
            id,
            asset_id: 'bay-1',
            booking_start: perth(start),
            booking_end: perth(start) + 3600,
            ...extra,
        });

    it('lists active bookings of the bay in order of start time', () => {
        const list = [
            at('late', '2030-12-05T09:00:00'),
            at('early', '2030-12-03T09:00:00'),
            at('other-bay', '2030-12-04T09:00:00', { asset_id: 'bay-2' }),
            at('outside', '2030-12-06T09:00:00'),
            at('cancelled', '2030-12-04T09:00:00', { deleted: true }),
            at('declined', '2030-12-04T09:00:00', { rejected: true }),
            blockout('old-blockout', '2030-12-04', '2030-12-04'),
        ];
        expect(blockoutClashes(list, 'bay-1', range).map((b) => b.id)).toEqual([
            'early',
            'late',
        ]);
    });

    it('counts each instance of a series', () => {
        const list = [
            at('series', '2030-12-03T09:00:00', { instance: 1 }),
            at('series', '2030-12-04T09:00:00', { instance: 2 }),
            at('series', '2030-12-04T09:00:00', { instance: 2 }),
        ];
        expect(blockoutClashes(list, 'bay-1', range)).toHaveLength(2);
    });
});

describe('sortBaysByClashes', () => {
    it('puts free bays first, then sorts by bay number', () => {
        const bays = ['10', '9', '2', '1'].map(
            (identifier) => ({ id: `bay-${identifier}`, identifier }) as Asset,
        );
        const sorted = sortBaysByClashes(bays, { 'bay-1': 2, 'bay-10': 1 });
        expect(sorted.map((b) => b.identifier)).toEqual(['2', '9', '10', '1']);
    });
});

describe('matchesWordStart', () => {
    it('matches the start of any word', () => {
        expect(matchesWordStart('Level 2 Bay 180', '18')).toBe(true);
        expect(matchesWordStart('Level 2 Bay 180', 'bay')).toBe(true);
        expect(matchesWordStart('Level 2 Bay 180', '80')).toBe(false);
        expect(matchesWordStart('Level 2 Bay 180', 'bay 18')).toBe(true);
    });
});

describe('blockoutChanges', () => {
    const next = {
        start: perth('2030-12-10T00:00:00'),
        end: perth('2030-12-15T23:59:59'),
    };
    const changesFor = (start: string, end: string) =>
        blockoutChanges(
            existingBlockouts([blockout('old', start, end)], 'bay-1'),
            next,
        );

    it('leaves blockouts on other days alone', () => {
        expect(changesFor('2030-12-01', '2030-12-09')).toEqual([]);
    });

    it('removes a blockout inside the new period', () => {
        expect(changesFor('2030-12-11', '2030-12-12')[0].keep).toEqual([]);
    });

    it('keeps the days before and after the new period', () => {
        expect(changesFor('2030-12-08', '2030-12-20')[0].keep).toEqual([
            {
                start: perth('2030-12-08T00:00:00'),
                end: perth('2030-12-09T23:59:59'),
            },
            {
                start: perth('2030-12-16T00:00:00'),
                end: perth('2030-12-20T23:59:59'),
            },
        ]);
    });

    it('does not change the blockout that the user edits', () => {
        const list = [blockout('old', '2030-12-08', '2030-12-20')];
        expect(existingBlockouts(list, 'bay-1', 'old')).toEqual([]);
    });
});

describe('blockoutRangeLabel', () => {
    it('shows the month once when the series stays in one month', () => {
        expect(
            blockoutRangeLabel(blockout('old', '2030-12-08', '2030-12-20')),
        ).toBe('Dec 08 - 20');
    });

    it('shows both months when the series crosses a month', () => {
        expect(
            blockoutRangeLabel(blockout('old', '2030-12-28', '2031-01-04')),
        ).toBe('Dec 28 - Jan 04');
    });

    it('shows one date for a single day', () => {
        expect(
            blockoutRangeLabel(blockout('old', '2030-12-08', '2030-12-08')),
        ).toBe('Dec 08');
    });
});
