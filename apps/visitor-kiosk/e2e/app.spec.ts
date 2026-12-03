import { expect, test } from '@playwright/test';
import {
    BOOTSTRAP_URL,
    CHECKIN_DETAILS_URL,
    CHECKIN_RESULTS_URL,
    CHECKIN_SCAN_URL,
    CHECKOUT_URL,
    clearKioskConfig,
    LOAD_TIMEOUT,
    navigateWithConfig,
    REGISTER_URL,
    WELCOME_URL,
} from './test-utils';

/**
 * Visitor Kiosk - Smoke Tests
 * Basic application initialization and navigation tests
 */

test.describe('Visitor Kiosk - Application Initialization', () => {
    test('should initialize the application', async ({ page }) => {
        await page.goto('/?mock=true');
        await expect(page.locator('app-root')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should redirect to bootstrap by default when no config', async ({
        page,
    }) => {
        await clearKioskConfig(page);
        await page.goto('/?mock=true');

        // The redirect waits for the app to start, which can take a few seconds
        await expect(page).toHaveURL(/#\/bootstrap/, {
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should load with mock mode enabled', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await expect(page.locator('app-root')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });
});

test.describe('Visitor Kiosk - Route Navigation', () => {
    test('should navigate to welcome page', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('a[href*="checkin"]')).toBeVisible();
    });

    test('should navigate to bootstrap page', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('[bootstrap] [form]')).toBeVisible();
    });

    test('should navigate to register page', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('#register-name')).toBeVisible();
    });

    test('should navigate to check-in scan page', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });
        await expect(page.locator('[checkin-qr-scan]')).toBeAttached();
    });

    // Steps after the scan need a guest, so they return to the scan step
    test('should return from check-in details to scan without a guest', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKIN_DETAILS_URL);
        await expect(page).toHaveURL(/#\/checkin\/scan/, {
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should return from check-in results to scan without a guest', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKIN_RESULTS_URL);
        await expect(page).toHaveURL(/#\/checkin\/scan/, {
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should return from checkout confirm to scan without a guest', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKOUT_URL);
        await expect(page).toHaveURL(/#\/checkout\/scan/, {
            timeout: LOAD_TIMEOUT,
        });
    });
});

test.describe('Visitor Kiosk - Core User Flows', () => {
    test('should allow navigation from welcome to check-in', async ({
        page,
    }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const checkinButton = page.locator('a[href*="checkin"]');
        await checkinButton.click();

        await expect(page).toHaveURL(/#\/checkin\/scan/);
    });
});
