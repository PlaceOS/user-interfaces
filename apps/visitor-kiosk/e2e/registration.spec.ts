import { expect, test } from '@playwright/test';
import {
    ACTION_TIMEOUT,
    LOAD_TIMEOUT,
    REGISTER_URL,
    navigateWithConfig,
    withSettings,
} from './test-utils';

/**
 * E2E Tests for Self-Registration
 * Tests US-REGISTER-001 to US-REGISTER-009
 */

test.describe('US-REGISTER-001: Enter Visitor Name', () => {
    test('should display registration form', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        // Wait for name input to be visible (content inside the component)
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const nameInput = page.locator('#register-name');
        await expect(nameInput).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should display name input field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const nameInput = page.locator('#register-name');
        await expect(nameInput).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to enter name', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const nameInput = page.locator('#register-name');
        await nameInput.fill('John Doe');

        await expect(nameInput).toHaveValue('John Doe');
    });
});

test.describe('US-REGISTER-002: Enter Visitor Email', () => {
    test('should display email input field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const emailInput = page.locator('#register-email');
        await expect(emailInput).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to enter email', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const emailInput = page.locator('#register-email');
        await emailInput.fill('john.doe@example.com');

        await expect(emailInput).toHaveValue('john.doe@example.com');
    });

    test('should show error for invalid email', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const emailInput = page.locator('#register-email');
        await emailInput.fill('invalid-email');
        await emailInput.blur();

        // The field error should show
        const fieldError = page.locator('app-form-field [error]').first();
        await expect(fieldError).toBeVisible();
    });
});

test.describe('US-REGISTER-003: Search for Host', () => {
    test('should display host search field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const hostField = page.locator('a-user-search-field');
        await expect(hostField).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to type in host search field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const hostInput = page.locator('a-user-search-field input');
        await hostInput.fill('Sarah');

        // Wait for search debounce
        await page.waitForTimeout(500);

        // Should show autocomplete options
        const autocompletePanel = page.locator('app-autocomplete');
        await expect(autocompletePanel).toBeAttached();
    });
});

test.describe('US-REGISTER-004: Select Host from Results', () => {
    test('should show autocomplete options when searching', async ({
        page,
    }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const hostInput = page.locator('a-user-search-field input');
        await hostInput.fill('Sarah');

        // Wait for search and results
        await page.waitForTimeout(1000);

        // Options should appear in the autocomplete panel
        await expect(page.locator('app-option').first()).toContainText('Sarah');
    });
});

test.describe('US-REGISTER-005: Enter Phone Number', () => {
    test('should display phone input field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const phoneInput = page.locator('#register-phone');
        await expect(phoneInput).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to enter phone number', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const phoneInput = page.locator('#register-phone');
        await phoneInput.fill('+61 400 000 000');

        await expect(phoneInput).toHaveValue('+61 400 000 000');
    });
});

test.describe('US-REGISTER-006: Enter Organisation', () => {
    test('should display organisation input field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const orgInput = page.locator('#register-org');
        await expect(orgInput).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to enter organisation', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const orgInput = page.locator('#register-org');
        await orgInput.fill('Test Company');

        await expect(orgInput).toHaveValue('Test Company');
    });
});

test.describe('US-REGISTER-007: Enter Reason for Visit', () => {
    test('should display reason input field', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const reasonInput = page.locator('#register-reason');
        await expect(reasonInput).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to enter reason for visit', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const reasonInput = page.locator('#register-reason');
        await reasonInput.fill('Business Meeting');

        await expect(reasonInput).toHaveValue('Business Meeting');
    });
});

test.describe('US-REGISTER-008: Submit Registration', () => {
    test('should display register button', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const registerButton = page.locator('button:has-text("Register")');
        await expect(registerButton).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to click register button', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const registerButton = page.locator('button:has-text("Register")');
        await expect(registerButton).toBeEnabled();
    });

    test('should show validation errors when submitting empty form', async ({
        page,
    }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page
            .locator('button:has-text("Register")')
            .click({ timeout: LOAD_TIMEOUT });

        // Lists every missing field
        await expect(
            page.locator('.toast-message', {
                hasText: 'Some fields are invalid.',
            }),
        ).toHaveText('Some fields are invalid. [Name, Email, Host]');
        await expect(page).toHaveURL(/#\/register/);
    });

    test('should register and check in the visitor', async ({ page }) => {
        await withSettings(page, { 'app.allow_user_photo': false });
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').fill('Jamie Visitor');
        await page.locator('#register-email').fill('jamie.visitor@example.com');
        await page.locator('a-user-search-field input').fill('Sarah');
        await page.locator('app-option').first().click();
        await page.locator('button:has-text("Register")').click();

        await expect(page).toHaveURL(/checkin\/results/, {
            timeout: LOAD_TIMEOUT,
        });
        await expect(page.locator('checkin-results h1')).toBeVisible();
    });
});

test.describe('US-REGISTER-009: Cancel Registration', () => {
    test('should navigate to welcome when cancel clicked', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page
            .locator('a[href*="welcome"]')
            .click({ timeout: LOAD_TIMEOUT });

        await expect(page).toHaveURL(/#\/welcome/);
    });
});

test.describe('Registration - Form Layout', () => {
    test('should display registration header', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const header = page.locator('h1');
        await expect(header).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should display background image', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const bgImage = page.locator('img[auth]');
        await expect(bgImage).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should display current date and time', async ({ page }) => {
        await navigateWithConfig(page, REGISTER_URL);
        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });

        const timeDisplay = page.locator('.absolute.top-4.right-4');
        await expect(timeDisplay).toBeVisible({ timeout: ACTION_TIMEOUT });
    });
});

test.describe('Registration - Responsive Layout', () => {
    test('should work on landscape orientation (1920x1080)', async ({
        page,
    }) => {
        await page.setViewportSize({ width: 1920, height: 1080 });
        await navigateWithConfig(page, REGISTER_URL);

        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('#register-name')).toBeVisible();
    });

    test('should work on portrait orientation (768x1024)', async ({ page }) => {
        await page.setViewportSize({ width: 768, height: 1024 });
        await navigateWithConfig(page, REGISTER_URL);

        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('#register-name')).toBeVisible();
    });

    test('should work on kiosk size (1080x1920)', async ({ page }) => {
        await page.setViewportSize({ width: 1080, height: 1920 });
        await navigateWithConfig(page, REGISTER_URL);

        await page.locator('#register-name').waitFor({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('#register-name')).toBeVisible();
    });
});
