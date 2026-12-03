import { expect, Page, test } from '@playwright/test';
import {
    ACTION_TIMEOUT,
    CHECKIN_SCAN_URL,
    CHECKIN_URL,
    findGuest,
    LOAD_TIMEOUT,
    MOCK_GUEST_EMAIL,
    navigateWithConfig,
    seedGuestBooking,
    withSettings,
} from './test-utils';

/**
 * E2E Tests for Check-In Flow
 * Tests US-CHECKIN-001 to US-CHECKIN-024.
 * The photo step (US-CHECKIN-014 to 017) is in checkin-photo.spec.ts.
 */

/** Induction settings that add the induction step before the details */
const INDUCTION_SETTINGS = {
    'app.induction_enabled': true,
    'app.induction_details': 'Wear your visitor pass at all times.',
};

/**
 * Opens the details step of the check-in for the mock guest.
 * `settings` are debug overrides of `app.*` settings.
 */
async function openGuestDetails(
    page: Page,
    settings: Record<string, unknown> = {},
) {
    await seedGuestBooking(page);
    await withSettings(page, settings);
    await findGuest(page, 'checkin');
    await expect(page).toHaveURL(/checkin\/details/);
}

/**
 * Checks in the mock guest and opens the results step. The photo step is off,
 * unless `settings` turn it on.
 */
async function openResults(page: Page, settings: Record<string, unknown> = {}) {
    await openGuestDetails(page, {
        'app.allow_user_photo': false,
        ...settings,
    });
    await page.locator('button[next]').click();
    await expect(page).toHaveURL(/checkin\/results/, {
        timeout: LOAD_TIMEOUT,
    });
}

test.describe('US-CHECKIN-001: Scan QR Code to Check In', () => {
    test('should display QR scan component', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });

        await expect(page.locator('[checkin-qr-scan]')).toBeAttached();
    });
});

test.describe('US-CHECKIN-002: View Camera Preview for Scanning', () => {
    test('should have video element for camera feed', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });
        await page.waitForTimeout(1000);

        const videoElement = page.locator('video#qr-stream');
        await expect(videoElement).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should show camera unavailable message when no camera', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });

        // Camera unavailable fallback icon should be in the DOM
        const cameraOffIcon = page.locator('icon:has-text("videocam_off")');
        await expect(cameraOffIcon).toBeAttached();
    });
});

test.describe('US-CHECKIN-003: Handle Invalid QR Code', () => {
    test('should have close button to return to welcome', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });

        const closeButton = page.locator('a[href*="welcome"]');
        await expect(closeButton).toBeVisible({ timeout: ACTION_TIMEOUT });
        await closeButton.click();
        await expect(page).toHaveURL(/#\/welcome/);
    });
});

test.describe('US-CHECKIN-004: Enter Email to Check In', () => {
    test('should display email input field', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });
        await page.waitForTimeout(1000);

        const emailInput = page.locator('input[type="email"]');
        await expect(emailInput).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should display find details button', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });
        await page.waitForTimeout(1000);

        const findButton = page.locator('button[btn]');
        await expect(findButton).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be able to type email in input field', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        await page
            .locator('[checkin-qr-scan]')
            .waitFor({ state: 'attached', timeout: LOAD_TIMEOUT });
        await page.waitForTimeout(1000);

        const emailInput = page.locator('input[type="email"]');
        await emailInput.fill(MOCK_GUEST_EMAIL);

        await expect(emailInput).toHaveValue(MOCK_GUEST_EMAIL);
    });
});

test.describe('US-CHECKIN-005: Validate Email Format', () => {
    test('should show an error for an invalid email', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_SCAN_URL);
        const emailInput = page.locator('input[type="email"]');
        await emailInput.fill('invalid');
        await page.locator('[checkin-qr-scan] button[btn]').click();

        await expect(page.locator('#email-error')).toHaveText(
            'Invalid email address',
        );
        await expect(emailInput).toHaveAttribute('aria-invalid', 'true');
        await expect(page).toHaveURL(/checkin\/scan/);

        // A change to the email removes the error
        await emailInput.fill(MOCK_GUEST_EMAIL);
        await expect(page.locator('#email-error')).toHaveText('');
    });
});

test.describe('US-CHECKIN-006: Handle No Booking Found', () => {
    test('should navigate to error page when no booking found', async ({
        page,
    }) => {
        await findGuest(page, 'checkin', 'nonexistent@example.com');

        await expect(page).toHaveURL(/checkin\/error/);
        await expect(page.locator('checkin-error h1')).toHaveText(
            'Please see reception.',
        );
    });
});

test.describe('US-CHECKIN-007: View Induction Information', () => {
    test('should show the induction before the details', async ({ page }) => {
        await seedGuestBooking(page);
        await withSettings(page, INDUCTION_SETTINGS);
        await findGuest(page, 'checkin');

        await expect(page).toHaveURL(/checkin\/induction/);
        await expect(page.locator('[checkin-induction]')).toContainText(
            'Wear your visitor pass at all times.',
        );
    });
});

test.describe('US-CHECKIN-008: Accept Induction Terms', () => {
    test('should continue to details after the guest agrees', async ({
        page,
    }) => {
        await seedGuestBooking(page);
        await withSettings(page, INDUCTION_SETTINGS);
        await findGuest(page, 'checkin');

        const accept = page.getByRole('button', { name: 'Accept' });
        await expect(accept).toBeDisabled();
        await page.getByRole('checkbox', { name: 'I agree' }).check();
        await expect(accept).toBeEnabled();
        await accept.click();

        await expect(page).toHaveURL(/checkin\/details/);
    });
});

test.describe('US-CHECKIN-009: Decline Induction', () => {
    test('should show the error page after the guest declines', async ({
        page,
    }) => {
        await seedGuestBooking(page);
        await withSettings(page, INDUCTION_SETTINGS);
        await findGuest(page, 'checkin');

        await page.getByRole('button', { name: 'Decline' }).click();

        await expect(page).toHaveURL(/checkin\/error/);
        await expect(page.locator('checkin-error')).toContainText(
            'You have declined the induction.',
        );
    });
});

test.describe('US-CHECKIN-010: View Pre-filled Visitor Details', () => {
    test('should fill the form from the guest booking', async ({ page }) => {
        await openGuestDetails(page);

        await expect(page.locator('#details-name')).toHaveValue(
            'Jennifer Adams',
        );
        await expect(page.locator('#details-email')).toHaveValue(
            MOCK_GUEST_EMAIL,
        );
    });
});

test.describe('US-CHECKIN-011: Edit Visitor Details', () => {
    test('should have editable phone field', async ({ page }) => {
        await openGuestDetails(page);

        const phoneInput = page.locator('#details-phone');
        // Filled from the guest record of the mock data
        await expect(phoneInput).toHaveValue(/^\+61 /, {
            timeout: LOAD_TIMEOUT,
        });
        await phoneInput.fill('+61 400 000 000');
        await expect(phoneInput).toHaveValue('+61 400 000 000');
    });
});

test.describe('US-CHECKIN-012: View Host Information', () => {
    test('should show the host of the booking', async ({ page }) => {
        await openGuestDetails(page);

        const host = page.locator('[checkin-details] [field]').first();
        await expect(host).toContainText('Host');
        await expect(host).toContainText('E2E Host');
    });
});

test.describe('US-CHECKIN-013: Enter Pass Number', () => {
    test('should have pass number field when enabled', async ({ page }) => {
        await openGuestDetails(page, { 'app.allow_pass_number': true });

        const passInput = page.locator('#details-pass');
        await expect(passInput).toBeVisible({ timeout: LOAD_TIMEOUT });
        await passInput.fill('PASS-042');
        await expect(passInput).toHaveValue('PASS-042');
    });

    test('should hide pass number field when disabled', async ({ page }) => {
        await openGuestDetails(page, { 'app.allow_pass_number': false });

        await expect(page.locator('#details-phone')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
        await expect(page.locator('#details-pass')).toHaveCount(0);
    });
});

/** Beverage settings for a booking that has no linked meeting */
const BEVERAGE_SETTINGS = {
    'app.allow_beverages': true,
    'app.standalone_visitor_location': 'bld-01',
};

test.describe('US-CHECKIN-018: View Beverage Options', () => {
    test('should open the beverage step from the results', async ({ page }) => {
        await openResults(page, BEVERAGE_SETTINGS);
        await page.getByRole('button', { name: 'Beverages' }).click();

        await expect(page).toHaveURL(/checkin\/preferences/);
        await expect(page.locator('checkin-preferences h1')).toHaveText(
            'Would you like a drink?',
            { timeout: LOAD_TIMEOUT },
        );
    });
});

test.describe('US-CHECKIN-019: Select Beverage Preference', () => {
    test('should list the drinks of the building menu', async ({ page }) => {
        await openResults(page, BEVERAGE_SETTINGS);
        await page.getByRole('button', { name: 'Beverages' }).click();
        await page
            .locator('checkin-preferences app-select')
            .click({ timeout: LOAD_TIMEOUT });

        // Only items with a drink tag are on the menu
        const options = page.locator('app-option');
        await expect(options).toHaveText(['Coffee Service']);
        await options.first().click();
        await expect(
            page.locator('checkin-preferences button[btn]'),
        ).toHaveText('Save');
    });
});

test.describe('US-CHECKIN-020: Skip Beverage Selection', () => {
    test('should return to welcome without a drink', async ({ page }) => {
        await openResults(page, BEVERAGE_SETTINGS);
        await page.getByRole('button', { name: 'Beverages' }).click();

        const next = page.locator('checkin-preferences button[btn]');
        await expect(next).toHaveText('Next', { timeout: LOAD_TIMEOUT });
        await next.click();

        await expect(page).toHaveURL(/#\/welcome/);
    });
});

test.describe('US-CHECKIN-021: View Check-In Confirmation', () => {
    test('should show the checked in message', async ({ page }) => {
        await openResults(page);

        await expect(page.locator('checkin-results h1')).toHaveText(
            'You are checked in!',
        );
    });
});

test.describe('US-CHECKIN-022: View Meeting Details on Confirmation', () => {
    test('should name the host of the meeting', async ({ page }) => {
        await openResults(page);

        await expect(page.locator('checkin-results')).toContainText(
            'E2E Host has been notified',
        );
    });
});

test.describe('US-CHECKIN-023: Print Visitor Label', () => {
    test('should have print label button by default', async ({ page }) => {
        await openResults(page);

        await expect(
            page.getByRole('button', { name: 'Print Label' }),
        ).toBeVisible();
    });

    test('should hide print label button when disabled', async ({ page }) => {
        await openResults(page, { 'app.allow_printing_label': false });

        await expect(page.getByRole('button', { name: 'Done' })).toBeVisible();
        await expect(
            page.getByRole('button', { name: 'Print Label' }),
        ).toHaveCount(0);
    });
});

test.describe('US-CHECKIN-024: Return to Welcome Screen', () => {
    test('should navigate back to welcome from results', async ({ page }) => {
        await openResults(page);
        await page.getByRole('button', { name: 'Done' }).click();

        await expect(page).toHaveURL(/#\/welcome/);
    });
});

test.describe('Check-In Flow - Layout', () => {
    test('should open the scan step in the check-in container', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKIN_URL);

        await expect(page).toHaveURL(/checkin\/scan/);
        await expect(
            page.locator('[app-checkin] [checkin-qr-scan] [step-card]'),
        ).toBeVisible({ timeout: LOAD_TIMEOUT });
    });

    test('should display time in header area', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_URL);

        // Date and time, such as "2 Dec 2026 4:05 pm"
        await expect(page.locator('[app-checkin] .absolute.top-4')).toHaveText(
            /\d{4}\s+\d{1,2}:\d{2}/,
            { timeout: LOAD_TIMEOUT },
        );
    });
});
