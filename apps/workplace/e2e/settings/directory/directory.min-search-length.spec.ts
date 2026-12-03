import type { Page } from '@playwright/test';
import { useSettings } from '../../../../../e2e/support/desk/desk.settings';
import {
    APP_URL,
    BACKEND_URL,
    assertLocalOnly,
} from '../../../../../e2e/support/env';
import { expect } from '../../../../../e2e/support/fixtures';
import { READ_ONLY_SETTINGS } from '../../local/wpa-settings-readonly-legacy.fixture';
import { type Audit, test } from '../support/settings-harness';
import { fulfillV7 } from '../support/v7-fixtures';

// Setting: users.min_search_length (docs/settings/workplace.md).
// Coverage: 1 unique setting, 2 scenarios.
// Consumers: directory/user-list.component.ts:
// min_search_length gates its 400ms search (`query.length < min` -> no
// search); show_avatars (show_image) gates a-user-avatar.
// searchStaff (users/staff.fn.ts) GETs people?q=...&fields=... and maps a raw array.
const QUERY = 'DraftDirectory';
const PERSON = {
    id: 'e2e-settings-directory-person',
    name: 'Settings Directory Person',
    email: 'settings-directory@example.invalid',
};
const ORIGINS = new Set([new URL(APP_URL).origin, new URL(BACKEND_URL).origin]);

// DirectoryUserList, Topbar and FooterMenu require HTTP only. Chat is disabled
// and user controls are never opened, so every PlaceOS WebSocket fails the test.
test.use({ auditSockets: 'block-all' });

async function openDirectory(
    page: Page,
    overrides: Record<string, unknown>,
    audit: Audit,
) {
    assertLocalOnly(APP_URL, BACKEND_URL);
    await page.setViewportSize({ width: 1440, height: 1000 });
    const requests: string[] = [];
    await page.route(
        (url) =>
            ORIGINS.has(url.origin) &&
            url.pathname === '/api/staff/v1/people' &&
            !!url.searchParams.get('q') &&
            (QUERY.startsWith(url.searchParams.get('q')!) ||
                url.searchParams.get('q')!.startsWith(QUERY)),
        async (route) => {
            // Non-GET methods continue to the read-only guard, which blocks them.
            if (route.request().method() !== 'GET') return route.fallback();
            const url = new URL(route.request().url());
            // Recorded before any check, so an unexpected lookup is never hidden.
            requests.push(url.searchParams.get('q')!);
            if (
                url.searchParams.get('fields') !==
                'id,name,email,username,organisation,department'
            ) {
                audit.monitoring_errors.push(
                    `people fixture: unexpected fields ${url.searchParams.get('fields')}`,
                );
                return route.fallback();
            }
            await fulfillV7(route, { json: [PERSON] });
        },
    );
    const settings = {
        ...READ_ONLY_SETTINGS,
        'app.chat.enabled': false,
        'app.auto_release': { resources: [] },
        'app.schedule.event_sources': ['api'],
        'app.users.min_search_length': 3,
        'app.users.show_avatars': false,
        // Control: guest exclusion (staff.fn.ts searchStaff) adds `unmapped`
        // to the people fields when on, and it defaults to on. Held off so the
        // lookup is the plain directory search the fixture answers.
        'app.staff_search_exclude_guests': false,
        ...overrides,
    };
    await useSettings(page, settings);
    await page.goto('/#/directory');
    const root = page.locator('[a-directory-user-list]');
    await expect(root).toBeVisible();
    // GlobalLoading uses [loader] until initialisationComplete(), including
    // initialization failures caught internally rather than raised as pageerror.
    await expect(page.locator('global-loading')).toHaveCount(1);
    await expect(page.locator('global-loading [loader]')).toHaveCount(0);
    await expect(
        page.locator('global-loading [initialisation-error]'),
    ).toHaveCount(0);
    // The only input in the directory search field (user-list.component.ts).
    // The placeholder is translated and its wording changed, so it is not used.
    const input = root.locator('app-form-field[overlay] input');
    await expect(input).toBeVisible();
    for (const [key, value] of Object.entries(settings)) {
        await expect
            .poll(() =>
                page.evaluate(
                    (key) =>
                        (
                            window as Window & {
                                setting?: (key: string) => unknown;
                            }
                        ).setting?.(key),
                    key,
                ),
            )
            .toEqual(value);
    }
    return { root, input, requests };
}

for (const minimum of [QUERY.length, QUERY.length + 1]) {
    test(`users.min_search_length ${minimum} gates directory lookup at its boundary`, async ({
        staffPage,
        audit,
    }) => {
        await staffPage.clock.install();
        const { root, input, requests } = await openDirectory(
            staffPage,
            { 'app.users.min_search_length': minimum },
            audit,
        );
        await staffPage.clock.pauseAt(
            new Date((await staffPage.evaluate(() => Date.now())) + 1000),
        );
        const short = QUERY.slice(0, minimum - 1);
        await input.fill(short);
        // Advance past the 400ms debounce so the below-minimum decision has
        // actually run; absence is then not a transient check.
        await staffPage.clock.runFor(500);
        await expect(root.locator('div[user]')).toHaveCount(0);
        // Below-minimum empty state: the template shows arrow_upward only when
        // the search is shorter than min_search_length (close otherwise).
        await expect(
            root.locator('main icon', { hasText: /^\s*arrow_upward\s*$/ }),
        ).toHaveCount(1);
        await expect(
            root.locator('main icon', { hasText: /^\s*close\s*$/ }),
        ).toHaveCount(0);
        expect(requests).toEqual([]);
        // Zoneless change detection is timer-scheduled, so a paused clock would
        // freeze rendering once the lookup resolves. Resume real time first.
        await staffPage.clock.resume();
        const full = QUERY.padEnd(minimum, 'X');
        await input.fill(full);
        await expect(root.locator('div[user]')).toHaveCount(1);
        await expect(root.locator('div[user] .name')).toHaveText(PERSON.name);
        // Exactly one lookup, for the at-minimum query: any below-minimum
        // lookup would have been recorded first.
        expect(requests).toEqual([full]);
    });
}
