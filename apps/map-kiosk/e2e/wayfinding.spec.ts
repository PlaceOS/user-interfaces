import { expect, test } from '@playwright/test';
import { openLevel, seedWayfinding } from '../../../e2e/support/wayfinding';

/**
 * Evacuation routes on a kiosk, with wayfinding data seeded into the mocks.
 * The kiosk is in the Cisco Room, at the left of the ground floor.
 */

const GROUND = 'bld-01_lvl-G';
const LEVELS = {
    [GROUND]: openLevel(0, 61.6, 26.5, [
        { id: 'near', kind: 'fire-exit', name: 'Front exit', x: 0.02, y: 0.5 },
        { id: 'far', kind: 'fire-exit', name: 'Back exit', x: 0.98, y: 0.3 },
    ]),
};

test('the kiosk shows the route to the nearest fire exit', async ({
    context,
    page,
    baseURL,
}) => {
    await seedWayfinding(context, baseURL!, LEVELS, {
        level_id: GROUND,
        location: 'area-G.01-status',
    });
    await page.goto('/#/explore?mock=true');

    await page
        .getByRole('button', { name: 'Evacuation route' })
        .click({ timeout: 30_000 });

    const panel = page.getByRole('region', { name: 'Directions' });
    await expect(
        panel.getByRole('heading', { name: 'Nearest fire exit' }),
    ).toBeVisible();
    await expect(panel.locator('[summary]')).toHaveText(/\d+ m, about \d+ min/);
    await expect(panel.getByText('Arrive at Front exit')).toBeVisible();
    // The route to the further fire exit shows too, faded
    await expect(
        page.locator('svg[aria-hidden="true"] > g[opacity]'),
    ).toHaveCount(1);
});
