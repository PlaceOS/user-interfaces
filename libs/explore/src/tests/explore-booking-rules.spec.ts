import * as ts_client from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';

import {
    bookingRulesetsFromJson,
    loadBookingRules,
} from '../lib/explore-booking-rules';

vi.mock('@placeos/ts-client', { spy: true });

describe('bookingRulesetsFromJson', () => {
    it('should keep only the rule fields with the correct type', () => {
        const [ruleset] = bookingRulesetsFromJson([
            {
                id: 'rule-1',
                name: 42,
                zone: 'bld-1',
                rules: { hidden: true, auto_approve: 'yes' },
                conditions: {
                    groups: ['staff', 7, 'admin'],
                    tags: 'not-a-list',
                    min_length: '30',
                    max_length: 'long',
                    is_before: '17:00',
                    is_after: 9,
                    is_between: [8, 18],
                    is_period: [1, 2, 3],
                },
            },
        ]);
        expect(ruleset).toEqual({
            id: 'rule-1',
            zone: 'bld-1',
            rules: { hidden: true },
            conditions: {
                groups: ['staff', 'admin'],
                min_length: 30,
                is_before: '17:00',
                is_between: [8, 18],
            },
        });
    });

    it('should give an empty zone, rules and conditions when they are missing', () => {
        expect(
            bookingRulesetsFromJson([
                {},
                'not-a-rule',
                null,
                { conditions: { is_between: [1, '2'] } },
            ]),
        ).toEqual([
            { zone: '', rules: {}, conditions: {} },
            { zone: '', rules: {}, conditions: {} },
        ]);
        expect(bookingRulesetsFromJson({ rules: {} })).toEqual([]);
        expect(bookingRulesetsFromJson(undefined)).toEqual([]);
    });
});

describe('loadBookingRules', () => {
    beforeEach(() => vi.clearAllMocks());

    it('should read the rules of the resource type from the building metadata', async () => {
        vi.mocked(ts_client.metadata.show).mockResolvedValue(
            mockReply({
                parking_booking_rules: {
                    details: [{ zone: 'bld-1', rules: { hidden: true } }],
                },
            }) as any,
        );
        await expect(loadBookingRules('bld-1', 'parking')).resolves.toEqual([
            { zone: 'bld-1', rules: { hidden: true }, conditions: {} },
        ]);
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            { id: 'bld-1', name: 'parking_booking_rules' },
            { signal: undefined },
        );
    });

    it('should give no rules when the request fails', async () => {
        vi.mocked(ts_client.metadata.show).mockResolvedValue({
            ok: false,
            error: { kind: 'network', message: 'offline' },
        });
        await expect(loadBookingRules('bld-1', 'desk')).resolves.toEqual([]);
    });
});
