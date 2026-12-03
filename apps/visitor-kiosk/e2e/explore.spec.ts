import { expect, test } from '@playwright/test';
import {
    EXPLORE_URL,
    LOAD_TIMEOUT,
    navigateWithConfig,
    WELCOME_URL,
} from './test-utils';

/**
 * E2E Tests for Map Exploration
 * Tests US-EXPLORE-001 to US-EXPLORE-003
 */

test.describe('US-EXPLORE-001: View Building Floor Map', () => {
    test('should display explore module content', async ({ page }) => {
        await navigateWithConfig(page, EXPLORE_URL);

        await expect(page).toHaveURL(/#\/explore/);
        await expect(page.locator('[app-explore] [topbar]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should be accessible from welcome screen', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="explore"]')
            .click({ timeout: LOAD_TIMEOUT });

        await expect(page).toHaveURL(/#\/explore/);
        await expect(page.locator('[app-explore]')).toBeVisible();
    });
});

test.describe('US-EXPLORE-002: Pan and Zoom Map', () => {
    test('should display map container', async ({ page }) => {
        await navigateWithConfig(page, EXPLORE_URL);

        await expect(page.locator('[app-explore] dynamic-map')).toBeAttached({
            timeout: LOAD_TIMEOUT,
        });
    });
});

test.describe('US-EXPLORE-003: Return to Welcome from Map', () => {
    test('should navigate back to welcome from the logo', async ({ page }) => {
        await navigateWithConfig(page, EXPLORE_URL);
        await page
            .locator('[app-explore] [topbar] a')
            .first()
            .click({ timeout: LOAD_TIMEOUT });

        // The root route opens the welcome page of a set up kiosk
        await expect(page).toHaveURL(/#\/welcome/, { timeout: LOAD_TIMEOUT });
    });
});

test.describe('Explore - Responsive Layout', () => {
    const SIZES = [
        { name: 'landscape', width: 1920, height: 1080 },
        { name: 'portrait', width: 768, height: 1024 },
        { name: 'kiosk', width: 1080, height: 1920 },
    ];
    for (const size of SIZES) {
        test(`should fill the screen on ${size.name} (${size.width}x${size.height})`, async ({
            page,
        }) => {
            await page.setViewportSize(size);
            await navigateWithConfig(page, EXPLORE_URL);

            const explore = page.locator('[app-explore]');
            await expect(explore).toBeVisible({ timeout: LOAD_TIMEOUT });
            const box = await explore.boundingBox();
            expect(box?.width).toBe(size.width);
        });
    }
});

test.describe('Explore - With Search Type Parameter', () => {
    test('should open explore with a route parameter', async ({ page }) => {
        await navigateWithConfig(page, `${EXPLORE_URL}/lvl-1`);

        await expect(page).toHaveURL(/#\/explore\/lvl-1/);
        await expect(page.locator('[app-explore]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });
});
