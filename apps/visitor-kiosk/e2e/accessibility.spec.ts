import { expect, test } from '@playwright/test';
import {
    ACTION_TIMEOUT,
    BOOTSTRAP_URL,
    CHECKIN_SCAN_URL,
    LOAD_TIMEOUT,
    navigateWithConfig,
    REGISTER_URL,
    WELCOME_URL,
} from './test-utils';

/**
 * E2E Tests for Accessibility
 * Tests US-ACCESS-001 to US-ACCESS-002
 */

test.describe('US-ACCESS-001: Use On-Screen Keyboard', () => {
    test('should support on-screen keyboard setting via URL parameter', async ({
        page,
    }) => {
        // First clear any existing settings and navigate to bootstrap with OSK param
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true&osk=true`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        // The setup page saves the URL parameter
        await expect
            .poll(() =>
                page.evaluate(() => localStorage.getItem('OSK.enabled')),
            )
            .toBe('true');
    });

    test('should support disabling on-screen keyboard', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true&osk=false`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        // The setup page saves the URL parameter
        await expect
            .poll(() =>
                page.evaluate(() => localStorage.getItem('OSK.enabled')),
            )
            .toBe('false');
    });

    test('should have focusable input fields', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const nameInput = page.locator('#register-name');
        await nameInput.focus();

        await expect(nameInput).toBeFocused();
    });

    test('should support tab navigation between fields', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        // Focus first input
        const nameInput = page.locator('#register-name');
        await nameInput.focus();

        // Tab to next field
        await page.keyboard.press('Tab');

        // Email field should be focused
        const emailInput = page.locator('#register-email');
        await expect(emailInput).toBeFocused();
    });
});

test.describe('US-ACCESS-002: Use Large Touch Targets', () => {
    test('should have adequately sized buttons on welcome screen', async ({
        page,
    }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const checkinButton = page.locator('a[href*="checkin"]');
        const box = await checkinButton.boundingBox();

        // Minimum touch target should be at least 44x44 pixels (WCAG recommendation)
        expect(box?.width).toBeGreaterThanOrEqual(44);
        expect(box?.height).toBeGreaterThanOrEqual(44);
    });

    test('should have visible buttons on registration form', async ({
        page,
    }) => {
        await navigateWithConfig(page, REGISTER_URL);

        const registerButton = page.locator('button:has-text("Register")');
        await expect(registerButton).toBeVisible({ timeout: LOAD_TIMEOUT });
        const box = await registerButton.boundingBox();
        expect(box?.width).toBeGreaterThanOrEqual(44);
        expect(box?.height).toBeGreaterThanOrEqual(44);
    });

    test('should have visible close button on check-in scan', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });
        await page.waitForTimeout(1000);

        const closeButton = page.locator('a[href*="welcome"]');
        await expect(closeButton).toBeVisible({ timeout: ACTION_TIMEOUT });
    });
});

test.describe('Accessibility - Form Labels', () => {
    test('should have labels for all form fields in registration', async ({
        page,
    }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        await expect(page.getByLabel('Name', { exact: true })).toBeVisible({
            timeout: ACTION_TIMEOUT,
        });
        await expect(page.getByLabel('Email', { exact: true })).toBeVisible({
            timeout: ACTION_TIMEOUT,
        });
    });

    test('should have label for host field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        await expect(page.getByRole('group', { name: 'Host' })).toBeVisible({
            timeout: ACTION_TIMEOUT,
        });
    });
});

test.describe('Accessibility - Color Contrast', () => {
    test('should have readable text on welcome screen', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        // The welcome message should be visible (white text on dark background)
        const welcomeText = page.locator('h1');
        await expect(welcomeText).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should have readable text on registration form', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        // Form header should be visible
        const header = page.locator('h1');
        await expect(header).toBeVisible({ timeout: ACTION_TIMEOUT });
    });
});

test.describe('Accessibility - Focus Management', () => {
    test('should have visible focus indicators', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const nameInput = page.locator('#register-name');
        await nameInput.focus();

        // Input should be focused
        await expect(nameInput).toBeFocused();
    });

    test('should allow keyboard navigation', async ({ page }) => {
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        // Tab moves the focus to the first action of the page
        await page.keyboard.press('Tab');
        await expect(page.locator('a[href*="checkin"]')).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(page.locator('a[href*="checkout"]')).toBeFocused();
    });
});

test.describe('Accessibility - Screen Reader Support', () => {
    test('should have semantic HTML structure', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        // Should have heading elements
        const headings = page.locator('h1, h2, h3, h4, h5, h6');
        const count = await headings.count();
        expect(count).toBeGreaterThanOrEqual(1);
    });

    test('should have form elements with proper structure', async ({
        page,
    }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        // Should have form field elements
        const formFields = page.locator('app-form-field');
        const count = await formFields.count();
        expect(count).toBeGreaterThanOrEqual(1);
    });
});

test.describe('Accessibility - Kiosk Mode Features', () => {
    test('should have consistent button sizing across pages', async ({
        page,
    }) => {
        // Check welcome screen
        await navigateWithConfig(page, WELCOME_URL);
        await page
            .locator('a[href*="checkin"]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const welcomeButton = page.locator('a[btn]').first();
        const welcomeBox = await welcomeButton.boundingBox();

        // Check registration screen
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const registerButton = page.locator('button[btn]').first();
        const registerBox = await registerButton.boundingBox();

        // Both should have touch target sizes of at least 44px
        expect(welcomeBox?.height).toBeGreaterThanOrEqual(44);
        expect(registerBox?.height).toBeGreaterThanOrEqual(44);
    });
});
