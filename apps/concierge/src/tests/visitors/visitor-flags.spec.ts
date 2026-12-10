import { Booking, SettingsService } from '@placeos/common';

import { showVisitorFlag } from '../../app/visitors/visitor-flags';

describe('showVisitorFlag', () => {
    /** Settings that give `true` only for the keys in `on` */
    const settingsWith = (...on: string[]) =>
        ({
            get: (key: string) => on.includes(key),
        }) as unknown as SettingsService;
    const booking = (extension_data: Record<string, unknown>) =>
        new Booking({ extension_data });

    it.each([
        ['international', 'app.visitors.allow_international'],
        ['international', 'app.events.allow_international'],
        [
            'visitor_internal_or_external',
            'app.visitors.allow_visitor_internal_or_external',
        ],
        [
            'visitor_internal_or_external',
            'app.events.allow_attendee_internal_or_external',
        ],
    ] as const)('should show the %s column when %s is on', (flag, key) => {
        expect(showVisitorFlag(settingsWith(key), [], flag)).toBe(true);
    });

    it('should show the international column only when a listed booking is international', () => {
        const local = [booking({}), booking({ international: false })];

        expect(showVisitorFlag(settingsWith(), local, 'international')).toBe(
            false,
        );
        expect(
            showVisitorFlag(
                settingsWith(),
                [...local, booking({ international: true })],
                'international',
            ),
        ).toBe(true);
    });

    it('should show the internal or external column only for an external visitor', () => {
        const flag = 'visitor_internal_or_external';

        expect(
            showVisitorFlag(
                settingsWith(),
                [booking({ visitor_internal_or_external: 'internal' })],
                flag,
            ),
        ).toBe(false);
        expect(
            showVisitorFlag(
                settingsWith(),
                [booking({ visitor_internal_or_external: 'external' })],
                flag,
            ),
        ).toBe(true);
    });

    it('should not use the setting of the other flag', () => {
        const settings = settingsWith('app.visitors.allow_international');

        expect(
            showVisitorFlag(settings, [], 'visitor_internal_or_external'),
        ).toBe(false);
    });
});
