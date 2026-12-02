import { expect, test } from '@playwright/test';
import {
    ACTION_TIMEOUT,
    LOAD_TIMEOUT,
    WELCOME_URL,
    navigateWithConfig,
    withSettings,
} from './test-utils';

/**
 * E2E Tests for Welcome Screen
 * Tests US-WELCOME-001 to US-WELCOME-007
 */

test.describe('US-WELCOME-001: View Welcome Screen', () => {
    test('should display welcome screen with background image', async ({
        page,
    }) => {
        await navigateWithConfig(page, WELCOME_URL);
        // Wait for check-in link to be visible (uses href in DOM, not routerLink)
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        // Should have background image
        const bgImage = page.locator('img[auth]');
        await expect(bgImage).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should display check-in button', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const checkinButton = page.locator('a[href*="checkin"]');
        await expect(checkinButton).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should display a separate check-out button', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);

        const checkoutButton = page.locator('a[href*="checkout"]');
        await expect(checkoutButton).toBeVisible({ timeout: ACTION_TIMEOUT });
        await expect(checkoutButton).toContainText(/check-out/i);
    });

    test('should display building graphic', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const buildingImg = page.locator('img[src*="building.webp"]');
        await expect(buildingImg).toBeVisible({ timeout: ACTION_TIMEOUT });
    });
});

test.describe('US-WELCOME-002: View Current Date and Time', () => {
    test('should display current date and time', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        // Time display is in absolute positioned div at top right
        const timeDisplay = page.locator('.absolute.top-4.right-4');
        await expect(timeDisplay).toBeVisible({ timeout: ACTION_TIMEOUT });
    });
});

test.describe('US-WELCOME-003: Access Check-In', () => {
    test('should have visible check-in button', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const checkinButton = page.locator('a[href*="checkin"]');
        await expect(checkinButton).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should navigate to check-in when button is clicked', async ({
        page,
    }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const checkinButton = page.locator('a[href*="checkin"]');
        await checkinButton.click();

        await expect(page).toHaveURL(/#\/checkin\/scan/, {
            timeout: ACTION_TIMEOUT,
        });
    });

    test('should navigate to the separate checkout flow', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);

        await page.locator('a[href*="checkout"]').click();

        await expect(page).toHaveURL(/.*checkout\/scan/, {
            timeout: ACTION_TIMEOUT,
        });
        await expect(page.locator('[checkin-qr-scan] h1')).toContainText(
            /check-out/i,
            { timeout: LOAD_TIMEOUT },
        );
    });
});

test.describe('US-WELCOME-004: Access Self-Registration', () => {
    test('should navigate to register when button is clicked', async ({
        page,
    }) => {
        // Self-registration is on in the default settings
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="register"]')
            .click({ timeout: LOAD_TIMEOUT });

        await expect(page).toHaveURL(/#\/register/, {
            timeout: ACTION_TIMEOUT,
        });
    });

    test('should hide register button when self-registration is off', async ({
        page,
    }) => {
        await withSettings(page, { 'app.allow_self_registration': false });
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        await expect(page.locator('a[href*="register"]')).toHaveCount(0);
    });
});

test.describe('US-WELCOME-005: Access Building Map', () => {
    test('should display explore button when level is configured', async ({
        page,
    }) => {
        await navigateWithConfig(page, WELCOME_URL);

        await expect(page.locator('a[href*="explore"]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });
});

/** Language button of the welcome page */
const LANGUAGE_BUTTON = 'app-welcome button.absolute.top-4.left-4';

test.describe('US-WELCOME-006: Change Kiosk Language', () => {
    test('should open language menu when language button is clicked', async ({
        page,
    }) => {
        // The default settings have more than one locale
        await navigateWithConfig(page, WELCOME_URL);
        await page.locator(LANGUAGE_BUTTON).click({ timeout: LOAD_TIMEOUT });

        await expect(page.getByRole('menu')).toBeVisible();
    });

    test('should hide language button with one locale', async ({ page }) => {
        await withSettings(page, {
            'app.locales': [
                { id: 'en-AU', name: 'LANGUAGE.ENGLISH', local: 'English' },
            ],
        });
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        await expect(page.locator(LANGUAGE_BUTTON)).toHaveCount(0);
    });
});

test.describe('US-WELCOME-007: View Available Languages', () => {
    test('should display list of available languages in menu', async ({
        page,
    }) => {
        await withSettings(page, {
            'app.locales': [
                { id: 'en-AU', name: 'LANGUAGE.ENGLISH', local: 'English' },
                { id: 'fr', name: 'LANGUAGE.FRENCH', local: 'Français' },
            ],
        });
        await navigateWithConfig(page, WELCOME_URL);
        await page.locator(LANGUAGE_BUTTON).click({ timeout: LOAD_TIMEOUT });

        const items = page.getByRole('menuitem');
        await expect(items).toHaveCount(2);
        await expect(items.nth(1)).toContainText('Français');
    });
});

test.describe('Welcome Screen - Responsive Layout', () => {
    test('should adapt to landscape orientation (1920x1080)', async ({
        page,
    }) => {
        await page.setViewportSize({ width: 1920, height: 1080 });
        await navigateWithConfig(page, WELCOME_URL);

        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('a[href*="checkin"]')).toBeVisible();
    });

    test('should adapt to portrait orientation (768x1024)', async ({
        page,
    }) => {
        await page.setViewportSize({ width: 768, height: 1024 });
        await navigateWithConfig(page, WELCOME_URL);

        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('a[href*="checkin"]')).toBeVisible();
    });

    test('should adapt to kiosk size (1080x1920)', async ({ page }) => {
        await page.setViewportSize({ width: 1080, height: 1920 });
        await navigateWithConfig(page, WELCOME_URL);

        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('a[href*="checkin"]')).toBeVisible();
    });
});
