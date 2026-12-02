import { expect, test } from '@playwright/test';
import {
    CHECKIN_ERROR_URL,
    findGuest,
    LOAD_TIMEOUT,
    navigateWithConfig,
    seedGuestBooking,
} from './test-utils';

/**
 * E2E Tests for Error Handling
 * Tests US-ERROR-001 to US-ERROR-003.
 * The error for an email without a booking is in checkin.spec.ts
 * (US-CHECKIN-006).
 */

test.describe('US-ERROR-001: View Error Message', () => {
    test('should display error component', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_ERROR_URL);

        await expect(page).toHaveURL(/checkin\/error/);
        await expect(page.locator('checkin-error h1')).toHaveText(
            'Please see reception.',
            { timeout: LOAD_TIMEOUT },
        );
    });

    test('should display helpful instructions', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_ERROR_URL);

        await expect(page.locator('checkin-error')).toContainText(
            'Our staff at reception will assist you.',
            { timeout: LOAD_TIMEOUT },
        );
    });
});

test.describe('US-ERROR-002: View Declined Booking Message', () => {
    test('should show the error page for a rejected booking', async ({
        page,
    }) => {
        await seedGuestBooking(page, { approved: false, rejected: true });
        await findGuest(page, 'checkin');

        await expect(page).toHaveURL(/checkin\/error/);
        await expect(page.locator('checkin-error')).toContainText(
            'Your meeting has been rejected.',
        );
    });
});

test.describe('US-ERROR-003: Return to Welcome After Error', () => {
    test('should navigate to welcome when done is clicked', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKIN_ERROR_URL);
        await page
            .locator('checkin-error')
            .getByRole('link', { name: 'Done' })
            .click({ timeout: LOAD_TIMEOUT });

        await expect(page).toHaveURL(/#\/welcome/);
    });

    test('should return to the scan step on retry', async ({ page }) => {
        await navigateWithConfig(page, CHECKIN_ERROR_URL);
        await page
            .locator('checkin-error')
            .getByRole('link', { name: 'Retry' })
            .click({ timeout: LOAD_TIMEOUT });

        await expect(page).toHaveURL(/checkin\/scan/);
    });
});

test.describe('Error - Layout', () => {
    test('should display error card within checkin container', async ({
        page,
    }) => {
        await navigateWithConfig(page, CHECKIN_ERROR_URL);

        await expect(
            page.locator('[app-checkin] checkin-error [step-card]'),
        ).toBeVisible({ timeout: LOAD_TIMEOUT });
    });
});

test.describe('Error - Responsive Layout', () => {
    const SIZES = [
        { name: 'landscape', width: 1920, height: 1080 },
        { name: 'portrait', width: 768, height: 1024 },
        { name: 'kiosk', width: 1080, height: 1920 },
    ];
    for (const size of SIZES) {
        test(`should fit the error card on ${size.name} (${size.width}x${size.height})`, async ({
            page,
        }) => {
            await page.setViewportSize(size);
            await navigateWithConfig(page, CHECKIN_ERROR_URL);

            await expect(
                page.locator('checkin-error [step-card]'),
            ).toBeInViewport({ ratio: 1, timeout: LOAD_TIMEOUT });
        });
    }
});
