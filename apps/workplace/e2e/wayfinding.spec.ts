import type { Page } from '@playwright/test';
import { openLevel, seedWayfinding } from '../../../e2e/support/wayfinding';
import { expect, test } from './fixtures';

/**
 * Directions on the Explore map, with wayfinding data seeded into the mocks.
 * Stairs A joins the ground floor and Level 1 of the first mock building.
 */

const GROUND = 'bld-01_lvl-G';
const LEVEL_1 = 'bld-01_lvl-1';
const STAIRS = { kind: 'stairs', name: 'Stairs A', x: 0.2, y: 0.5 } as const;
const LEVELS = {
    [GROUND]: openLevel(0, 61.6, 26.5, [
        { id: 'g-stairs', ...STAIRS },
        { id: 'g-exit', kind: 'exit', name: 'Front door', x: 0.02, y: 0.5 },
    ]),
    [LEVEL_1]: openLevel(1, 31.7, 11.4, [{ id: '1-stairs', ...STAIRS }]),
};
/** The Studio, on Level 1 */
const STUDIO_URL =
    '/#/explore?mock=true&level=bld-01_lvl-1&locate=area-1.04-status&name=The%20Studio';
const LOAD_TIMEOUT = 30_000;

function directionsPanel(page: Page) {
    return page.getByRole('region', { name: 'Directions' });
}

/** Open the Studio on the map and ask for directions to it */
async function directionsToStudio(page: Page) {
    await page.goto(STUDIO_URL);
    // Not by name: the booking pill can also have a "Directions" button
    await page
        .locator('explore-map-view button[directions]')
        .click({ timeout: LOAD_TIMEOUT });
    return directionsPanel(page);
}

test.describe('Wayfinding directions', () => {
    test('gives directions from the kiosk to a place on another level', async ({
        context,
        page,
        baseURL,
    }) => {
        await seedWayfinding(context, baseURL!, LEVELS, {
            level_id: GROUND,
            location: 'area-G.01-status',
        });
        const panel = await directionsToStudio(page);

        await expect(
            panel.getByRole('heading', { name: 'The Studio' }),
        ).toBeVisible();
        await expect(panel.locator('[summary]')).toHaveText(
            /\d+ m, about \d+ min/,
        );
        await expect(
            panel.getByText('Take Stairs A up to Level 1'),
        ).toBeVisible();
        // The steps are in one group for each level, and the map shows the
        // level of the first group, with the route drawn on it
        await expect(panel.locator('button[level]')).toHaveText([
            /Ground Floor/,
            /Level 1/,
        ]);
        await expect(
            panel.getByRole('button', { name: /Ground Floor/ }),
        ).toHaveAttribute('aria-pressed', 'true');
        const route_lines = page.locator(
            'explore-map-view svg[aria-hidden="true"] path',
        );
        await expect(route_lines).not.toHaveCount(0);

        await panel.getByRole('button', { name: 'Overview of levels' }).click();
        await expect(page.locator('explore-route-overview')).toBeVisible();

        await panel.getByRole('button', { name: 'Close' }).click();
        await expect(panel).toBeHidden();
        await expect(page.locator('explore-route-overview')).toBeHidden();
        await expect(route_lines).toHaveCount(0);
        // The map goes back to the level of the Studio
        await expect(page.locator('explore-map-controls')).toContainText(
            'Level 1',
        );
    });

    test('starts from a point that the user picks with the keyboard', async ({
        context,
        page,
        baseURL,
    }) => {
        await seedWayfinding(context, baseURL!, LEVELS, {
            level_id: GROUND,
            location: 'area-G.01-status',
        });
        const panel = await directionsToStudio(page);
        await expect(panel.locator('[summary]')).toBeVisible();

        await panel.getByRole('button', { name: 'Change start' }).click();
        await expect(
            panel.getByText('Tap the map where you are now.'),
        ).toBeVisible();
        // The route showed the ground floor, so its points are in the list
        const start = panel.getByRole('combobox', { name: 'Or start from' });
        await start.focus();
        await page.keyboard.press('Enter');
        await page.getByRole('option', { name: 'Stairs A' }).focus();
        await page.keyboard.press('Enter');

        await expect(panel.locator('[summary]')).toBeVisible();
        await expect(
            panel.getByText('Take Stairs A up to Level 1'),
        ).toBeVisible();
        // The list went with the choice, so focus moves to the panel
        await expect(panel).toBeFocused();
    });

    test('the booking pill gives directions to the booking', async ({
        context,
        page,
        baseURL,
    }) => {
        // The mock bookings are from 7am to 6pm of today, and the pill shows
        // only for a booking that is not done
        const morning = new Date();
        morning.setHours(10, 0, 0, 0);
        await page.clock.install({ time: morning });
        await seedWayfinding(context, baseURL!, LEVELS);
        await page.goto('/#/explore?mock=true');

        const pill = page.locator('[name="upcoming-booking-map-pill"]');
        await pill
            .locator('button[booking-location]')
            .click({ timeout: LOAD_TIMEOUT });

        // The booking can be anywhere in the mock data, so this checks that
        // the directions open, not the route
        await expect(directionsPanel(page)).toBeVisible();
        await expect(pill).toBeHidden();
    });
});
