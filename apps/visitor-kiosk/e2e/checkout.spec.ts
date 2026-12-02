import { expect, Page, test } from '@playwright/test';
import {
    CHECKOUT_SCAN_URL,
    findGuest,
    LOAD_TIMEOUT,
    navigateWithConfig,
    seedGuestBooking,
} from './test-utils';

/**
 * E2E Tests for Checkout
 * Tests US-CHECKOUT-001 to US-CHECKOUT-004
 */

/** Finds the checked in mock guest, which opens the checkout confirmation */
async function openCheckout(page: Page) {
    const now = Math.floor(Date.now() / 1000);
    await seedGuestBooking(page, { checked_in: true, checked_in_at: now - 30 });
    await findGuest(page, 'checkout');
    await expect(page).toHaveURL(/checkout\/confirm/);
}

test.describe('US-CHECKOUT-001: Initiate Checkout', () => {
    test('should use the separate checkout scan route', async ({ page }) => {
        await navigateWithConfig(page, CHECKOUT_SCAN_URL);

        await expect(page).toHaveURL(/.*checkout\/scan/);
        await expect(page.locator('[checkin-qr-scan] h1')).toContainText(
            /check-out/i,
            { timeout: LOAD_TIMEOUT },
        );
    });

    test('should open the confirmation for a checked in guest', async ({
        page,
    }) => {
        await openCheckout(page);

        await expect(page.locator('app-checkout h1')).toHaveText(
            'Check-out from building',
        );
    });

    test('should show an error for a guest that is not checked in', async ({
        page,
    }) => {
        await seedGuestBooking(page);
        await findGuest(page, 'checkout');

        await expect(page).toHaveURL(/checkout\/error/);
        await expect(page.locator('checkin-error')).toContainText(
            'You have not checked in yet.',
        );
    });
});

test.describe('US-CHECKOUT-002: View Checkout Confirmation', () => {
    test('should display checkout message or prompt', async ({ page }) => {
        await openCheckout(page);

        await expect(page.locator('app-checkout')).toContainText(
            'Would you like to check out?',
        );
    });
});

test.describe('US-CHECKOUT-003: Confirm Checkout', () => {
    test('should check out and return to welcome', async ({ page }) => {
        await openCheckout(page);
        await page
            .locator('app-checkout')
            .getByRole('button', { name: 'Check-out' })
            .click();

        await expect(page).toHaveURL(/#\/welcome/, { timeout: LOAD_TIMEOUT });
        await expect(
            page.locator('.toast-message', {
                hasText: 'Successfully checked out guest.',
            }),
        ).toBeVisible();
    });
});

test.describe('US-CHECKOUT-004: Cancel Checkout', () => {
    test('should navigate back when cancel clicked', async ({ page }) => {
        await openCheckout(page);
        await page.getByRole('button', { name: 'Cancel' }).click();

        await expect(page).toHaveURL(/#\/welcome/);
    });
});

test.describe('Checkout - Responsive Layout', () => {
    const SIZES = [
        { name: 'landscape', width: 1920, height: 1080 },
        { name: 'portrait', width: 768, height: 1024 },
    ];
    for (const size of SIZES) {
        test(`should fit the confirmation on ${size.name} (${size.width}x${size.height})`, async ({
            page,
        }) => {
            await page.setViewportSize(size);
            await openCheckout(page);

            await expect(
                page.locator('[app-checkin] app-checkout [step-card]'),
            ).toBeInViewport({ ratio: 1 });
        });
    }
});
