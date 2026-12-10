import { CalendarEvent, CateringItem } from '@placeos/common';
import { AttachedResourceRuleset } from '@placeos/components';

vi.mock('@placeos/ts-client', { spy: true });

import * as ts_client from '@placeos/ts-client';
import { fromV1Mock } from '@placeos/ts-client/compat';
import {
    cateringItemAvailable,
    getCateringRulesForZone,
} from '../lib/utilities';

const makeEvent = (overrides: Record<string, unknown> = {}) =>
    ({
        resources: [],
        space: null,
        date: Date.now() + 24 * 60 * 60 * 1000,
        duration: 120,
        ext: (_: string) => undefined,
        ...overrides,
    }) as CalendarEvent;

describe('catering utilities', () => {
    beforeEach(() => vi.clearAllMocks());

    // Caching and error handling are tested with zoneRulesetLoader in components
    it('should load rules from the catering config of the zone', async () => {
        const details = [{ name: '*', rules: [] }];
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details,
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        await expect(getCateringRulesForZone('zone-a')).resolves.toEqual(
            details,
        );
        expect(ts_client.metadata.show).toHaveBeenCalledWith({
            id: 'zone-a',
            name: 'catering_config',
        });
    });

    describe('cateringItemAvailable', () => {
        it('should be available when there are no rules', () => {
            const item = new CateringItem({ category: 'Drinks' });
            expect(cateringItemAvailable(item, [], makeEvent())).toBe(true);
        });

        it('should ignore rules that do not target the item', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const rules = [
                { name: 'Snacks', rules: [['min_length', 100]] },
            ] as unknown as AttachedResourceRuleset[];
            expect(cateringItemAvailable(item, rules, makeEvent())).toBe(true);
        });

        it('should apply a wildcard rule to every item', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const passing = [
                { name: '*', rules: [['min_length', 1]] },
            ] as unknown as AttachedResourceRuleset[];
            expect(
                cateringItemAvailable(
                    item,
                    passing,
                    makeEvent({ duration: 120 }),
                ),
            ).toBe(true);
            const failing = [
                { name: '*', rules: [['min_length', 3]] },
            ] as unknown as AttachedResourceRuleset[];
            expect(
                cateringItemAvailable(
                    item,
                    failing,
                    makeEvent({ duration: 120 }),
                ),
            ).toBe(false);
        });

        it('should match rules by item category', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const rules = [
                { name: 'Drinks', rules: [['max_length', 1]] },
            ] as unknown as AttachedResourceRuleset[];
            expect(
                cateringItemAvailable(
                    item,
                    rules,
                    makeEvent({ duration: 120 }),
                ),
            ).toBe(false);
        });

        it('should match rules by item tag', () => {
            const item = new CateringItem({ tags: ['Hot'] });
            const rules = [
                { name: 'Hot', rules: [['min_length', 5]] },
            ] as unknown as AttachedResourceRuleset[];
            expect(
                cateringItemAvailable(
                    item,
                    rules,
                    makeEvent({ duration: 120 }),
                ),
            ).toBe(false);
        });

        it('should evaluate visitor_type rules against event extension data', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const rules = [
                { name: 'Drinks', rules: [['visitor_type', 'VIP']] },
            ] as AttachedResourceRuleset[];
            const vip_event = makeEvent({
                ext: (key: string) =>
                    key === 'visitor_type' ? 'VIP' : undefined,
            });
            expect(cateringItemAvailable(item, rules, vip_event)).toBe(true);
            expect(cateringItemAvailable(item, rules, makeEvent())).toBe(false);
        });

        it('should match rules by a zone of the event room', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const rules = [
                { name: 'level-1', rules: [['min_length', 5]] },
            ] as unknown as AttachedResourceRuleset[];
            const room = (zones: string[]) =>
                makeEvent({ resources: [{ zones }], duration: 120 });
            expect(cateringItemAvailable(item, rules, room(['level-1']))).toBe(
                false,
            );
            expect(cateringItemAvailable(item, rules, room(['level-2']))).toBe(
                true,
            );
        });

        it('should check how far ahead the order is made', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const hours = (count: number) =>
                makeEvent({ date: Date.now() + count * 60 * 60 * 1000 });
            const rule = (type: string) =>
                [
                    { name: '*', rules: [[type, 24]] },
                ] as unknown as AttachedResourceRuleset[];

            expect(
                cateringItemAvailable(item, rule('is_before'), hours(48)),
            ).toBe(true);
            expect(
                cateringItemAvailable(item, rule('is_before'), hours(12)),
            ).toBe(false);
            expect(
                cateringItemAvailable(item, rule('within_hours'), hours(12)),
            ).toBe(true);
            expect(
                cateringItemAvailable(item, rule('within_hours'), hours(48)),
            ).toBe(false);
        });

        it('should check the hour of day of the event', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const at = (hour: number, minute = 0) =>
                makeEvent({
                    date: new Date(2026, 0, 1, hour, minute).valueOf(),
                });
            const rule = (type: string, hour: number | string) =>
                [
                    { name: '*', rules: [[type, hour]] },
                ] as unknown as AttachedResourceRuleset[];

            expect(
                cateringItemAvailable(item, rule('after_hour', 10), at(11)),
            ).toBe(true);
            expect(
                cateringItemAvailable(item, rule('after_hour', 10), at(9)),
            ).toBe(false);
            expect(
                cateringItemAvailable(item, rule('before_hour', 12), at(9)),
            ).toBe(true);
            expect(
                cateringItemAvailable(item, rule('before_hour', 12), at(13)),
            ).toBe(false);
            // A number and the same clock time give the same result
            for (const hour of [10, '10:00']) {
                expect(
                    cateringItemAvailable(
                        item,
                        rule('after_hour', hour),
                        at(10, 30),
                    ),
                ).toBe(true);
            }
            // A fractional hour is a time of day
            expect(
                cateringItemAvailable(
                    item,
                    rule('after_hour', 10.5),
                    at(10, 15),
                ),
            ).toBe(false);
            expect(
                cateringItemAvailable(
                    item,
                    rule('after_hour', 10.5),
                    at(10, 45),
                ),
            ).toBe(true);
        });

        it('should read a clock time as the time of day of an hour rule', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const at = (hour: number, minute = 0, second = 0) =>
                makeEvent({
                    date: new Date(2026, 0, 1, hour, minute, second).valueOf(),
                });
            const rule = (type: string, time = '10:30') =>
                [
                    { name: '*', rules: [[type, time]] },
                ] as unknown as AttachedResourceRuleset[];

            expect(
                cateringItemAvailable(item, rule('after_hour'), at(10, 45)),
            ).toBe(true);
            expect(
                cateringItemAvailable(item, rule('after_hour'), at(10, 30, 30)),
            ).toBe(true);
            expect(
                cateringItemAvailable(item, rule('after_hour'), at(10)),
            ).toBe(false);
            expect(
                cateringItemAvailable(item, rule('before_hour'), at(10)),
            ).toBe(true);
            // Other rules read the value as before, not as a clock time
            const early = makeEvent({
                date: Date.now() + 4 * 60 * 60 * 1000,
            });
            expect(cateringItemAvailable(item, rule('is_before'), early)).toBe(
                true,
            );
            // A time that is not a clock time reads as before
            expect(
                cateringItemAvailable(
                    item,
                    rule('before_hour', '25:30'),
                    at(23),
                ),
            ).toBe(false);
            // A whole hour clock time is an exact cutoff too
            expect(
                cateringItemAvailable(
                    item,
                    rule('after_hour', '10:00'),
                    at(10, 15),
                ),
            ).toBe(true);
        });

        // The rules editor saves meeting lengths as text, e.g. "90 minutes"
        it('should read rule values that are saved as duration text', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const rules = [
                { name: '*', rules: [['min_length', '90 minutes']] },
            ] as unknown as AttachedResourceRuleset[];

            expect(
                cateringItemAvailable(item, rules, makeEvent({ duration: 89 })),
            ).toBe(false);
            expect(
                cateringItemAvailable(item, rules, makeEvent({ duration: 90 })),
            ).toBe(true);
        });

        it('should require all rules in a matched ruleset to pass', () => {
            const item = new CateringItem({ category: 'Drinks' });
            const rules = [
                {
                    name: 'Drinks',
                    rules: [
                        ['min_length', 1],
                        ['max_length', 1],
                    ],
                },
            ] as unknown as AttachedResourceRuleset[];
            expect(
                cateringItemAvailable(
                    item,
                    rules,
                    makeEvent({ duration: 120 }),
                ),
            ).toBe(false);
        });
    });
});
