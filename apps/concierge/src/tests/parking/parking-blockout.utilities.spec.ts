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
    saveBlockout,
    sortBaysByClashes,
    type BlockoutPlan,
    type BlockoutRange,
    type BlockoutWrites,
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

describe('saveBlockout', () => {
    const range = {
        start: perth('2030-12-03T00:00:00'),
        end: perth('2030-12-05T23:59:59'),
    };
    /** Order of the API calls */
    let calls: string[];
    let writes: BlockoutWrites;
    let created: Booking[];

    const plan = (data: Partial<BlockoutPlan>): BlockoutPlan => ({
        clashes: [],
        changes: [],
        range,
        timezone: TZ,
        blockout: (period: BlockoutRange) =>
            booking({ asset_id: 'bay-1', ...blockoutTimeFields(period, TZ) }),
        ...data,
    });
    /** Changes for an old blockout of bay-1 from 1 to 10 Dec */
    const splitOld = () =>
        blockoutChanges(
            existingBlockouts(
                [blockout('old', '2030-12-01', '2030-12-10')],
                'bay-1',
            ),
            range,
        );

    beforeEach(() => {
        calls = [];
        created = [];
        writes = {
            moveToWaitlist: vi.fn(async (args) =>
                calls.push(`waitlist:${args.join(',')}`),
            ),
            create: vi.fn(async (data: Booking) => {
                created.push(data);
                calls.push(`create:new-${created.length}`);
                return booking({
                    id: `new-${created.length}`,
                    status: 'tentative',
                    approved: false,
                });
            }),
            update: vi.fn(async (id: string) => {
                calls.push(`update:${id}`);
                return booking({ id, status: 'tentative', approved: false });
            }),
            approve: vi.fn(async (id: string) => calls.push(`approve:${id}`)),
            remove: vi.fn(async (id: string) => calls.push(`remove:${id}`)),
        };
    });

    it('moves each clash to the wait list before it creates the blockout', async () => {
        const clashes = [
            booking({ id: 'single' }),
            booking({ id: 'series', instance: 3 }),
        ];

        await saveBlockout(plan({ clashes }), writes);

        expect(calls).toEqual([
            'waitlist:single',
            'waitlist:series,3',
            'create:new-1',
            'approve:new-1',
        ]);
    });

    it('splits an old blockout around the new period', async () => {
        await saveBlockout(plan({ changes: splitOld() }), writes);

        expect(calls).toEqual([
            'update:old',
            'create:new-1',
            'approve:new-1',
            'create:new-2',
            'approve:new-2',
        ]);
        // The old blockout keeps 1 to 2 Dec. The new part has 6 to 10 Dec.
        expect(vi.mocked(writes.update).mock.calls[0][1]).toMatchObject({
            recurrence_end: perth('2030-12-02T23:59:59'),
        });
        expect(created[0]).toMatchObject({
            booking_start: perth('2030-12-06T00:00:00'),
            recurrence_end: perth('2030-12-10T23:59:59'),
        });
    });

    it('gives the old blockout back its days when the second part fails', async () => {
        vi.mocked(writes.create).mockRejectedValueOnce(new Error('Failed'));

        await expect(
            saveBlockout(plan({ changes: splitOld() }), writes),
        ).rejects.toThrow('Failed');

        expect(calls).toEqual(['update:old', 'update:old']);
        expect(vi.mocked(writes.update).mock.calls[1][1]).toMatchObject({
            booking_start: perth('2030-12-01T00:00:00'),
            recurrence_end: perth('2030-12-10T23:59:59'),
        });
    });

    it('updates the blockout that the user edits', async () => {
        await saveBlockout(plan({ editing_id: 'edited' }), writes);

        expect(calls).toEqual(['update:edited', 'approve:edited']);
    });
});
