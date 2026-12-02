import { expect, Page, test } from '@playwright/test';
import { findGuest, LOAD_TIMEOUT, seedGuestBooking } from './test-utils';

/**
 * E2E Tests for the photo step of the check-in
 * Tests US-CHECKIN-014 to US-CHECKIN-017
 */

// Chromium gives a fake camera, so the guest can take a photo
test.use({
    launchOptions: {
        args: [
            '--use-fake-device-for-media-stream',
            '--use-fake-ui-for-media-stream',
        ],
    },
    permissions: ['camera'],
});

/** Confirms the details of the mock guest, which opens the photo step */
async function openPhoto(page: Page) {
    await seedGuestBooking(page);
    await findGuest(page, 'checkin');
    await page.locator('button[next]').click();
    await expect(page).toHaveURL(/checkin\/photo/, { timeout: LOAD_TIMEOUT });
}

test.describe('US-CHECKIN-014: View Camera for Photo Capture', () => {
    test('should show the camera after the details', async ({ page }) => {
        await openPhoto(page);

        await expect(page.locator('checkin-photo h1')).toHaveText(
            'Take a photo to continue',
        );
        await expect(page.locator('a-take-photo video')).toBeVisible();
    });
});

test.describe('US-CHECKIN-015: Take Visitor Photo', () => {
    test('should show the photo actions after a photo', async ({ page }) => {
        await openPhoto(page);
        const take = page.getByRole('button', { name: 'Take Photo' });
        await expect(take).toBeEnabled({ timeout: LOAD_TIMEOUT });
        await take.click();

        await expect(
            page.getByRole('button', { name: 'Retake' }),
        ).toBeVisible();
        await page.getByRole('button', { name: 'Accept' }).click();
        await expect(page).toHaveURL(/checkin\/results/);
    });
});

test.describe('US-CHECKIN-016: Retake Photo', () => {
    test('should return to the camera on retake', async ({ page }) => {
        await openPhoto(page);
        const take = page.getByRole('button', { name: 'Take Photo' });
        await expect(take).toBeEnabled({ timeout: LOAD_TIMEOUT });
        await take.click();
        await page.getByRole('button', { name: 'Retake' }).click();

        await expect(take).toBeVisible();
        await expect(page.getByRole('button', { name: 'Retake' })).toHaveCount(
            0,
        );
    });
});

test.describe('US-CHECKIN-017: Skip Photo Capture', () => {
    test('should open the results on skip', async ({ page }) => {
        await openPhoto(page);
        await page.getByRole('button', { name: 'Skip' }).click();

        await expect(page).toHaveURL(/checkin\/results/);
    });
});
