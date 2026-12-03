import { expect, Page } from '@playwright/test';

/**
 * Shared test utilities for visitor-kiosk e2e tests
 */

export const LOAD_TIMEOUT = 30000;
export const ACTION_TIMEOUT = 10000;

// URLs - these are relative hash routes
export const WELCOME_URL = '/#/welcome';
export const REGISTER_URL = '/#/register';
export const BOOTSTRAP_URL = '/#/bootstrap';
export const CHECKIN_URL = '/#/checkin';
export const CHECKIN_SCAN_URL = '/#/checkin/scan';
export const CHECKIN_DETAILS_URL = '/#/checkin/details';
export const CHECKIN_PHOTO_URL = '/#/checkin/photo';
export const CHECKIN_PREFERENCES_URL = '/#/checkin/preferences';
export const CHECKIN_RESULTS_URL = '/#/checkin/results';
export const CHECKIN_INDUCTION_URL = '/#/checkin/induction';
export const CHECKIN_ERROR_URL = '/#/checkin/error';
export const CHECKOUT_URL = '/#/checkout/confirm';
export const CHECKOUT_SCAN_URL = '/#/checkout/scan';
export const EXPLORE_URL = '/#/explore';

// Email of the first mock guest (Jennifer Adams) in libs/mocks users.data.ts.
// The mock data makes the domain from the company name.
export const MOCK_GUEST_EMAIL = 'jennifer.adams@techaustrali.com';

/**
 * Sets up the kiosk configuration in localStorage so that the app
 * doesn't redirect to the bootstrap page.
 */
export async function setupKioskConfig(page: Page): Promise<void> {
    await page.evaluate(() => {
        localStorage.setItem('KIOSK.building', 'bld-01');
        localStorage.setItem('KIOSK.level', 'bld-01_lvl-1');
        localStorage.setItem('KIOSK.orientation', 'north');
    });
}

/**
 * Clears the kiosk configuration from localStorage
 */
export async function clearKioskConfig(page: Page): Promise<void> {
    // First go to bootstrap page with clear parameter to clear config
    await page.goto('/#/bootstrap?mock=true&clear=true');
    await page.waitForTimeout(1000);
}

/**
 * Navigates to a page with mock mode enabled and kiosk configuration pre-set.
 * This mimics how the kiosk would work when already bootstrapped.
 */
export async function navigateWithConfig(
    page: Page,
    url: string,
): Promise<void> {
    // First, go to bootstrap to establish the app on the correct origin
    await page.goto('/#/bootstrap?mock=true');
    await page.waitForTimeout(500);

    // Set the localStorage configuration
    await page.evaluate(() => {
        localStorage.setItem('KIOSK.building', 'bld-01');
        localStorage.setItem('KIOSK.level', 'bld-01_lvl-1');
        localStorage.setItem('KIOSK.orientation', 'north');
    });

    // Now navigate to the target URL with mock mode
    const fullUrl = url.includes('?') ? `${url}&mock=true` : `${url}?mock=true`;
    await page.goto(fullUrl);

    // Wait a bit for the page to render
    await page.waitForTimeout(500);
}

/**
 * Waits for the app to be ready after navigation.
 * The GlobalLoadingComponent shows a loading overlay until auth is complete.
 */
export async function waitForAppReady(page: Page): Promise<void> {
    // Wait for the loading overlay to disappear
    await page
        .locator('[loader]')
        .waitFor({ state: 'hidden', timeout: LOAD_TIMEOUT })
        .catch(() => {});
    await page.waitForLoadState('networkidle');
}

/**
 * Before each page load, sets debug overrides of `app.*` settings, such as
 * `{ 'app.allow_pass_number': true }`. Call before the first navigation.
 */
export async function withSettings(
    page: Page,
    settings: Record<string, unknown>,
): Promise<void> {
    await page.addInitScript((settings) => {
        localStorage.setItem(
            'PLACEOS.setting_overrides',
            JSON.stringify(settings),
        );
    }, settings);
}

/**
 * Before each page load, adds a visitor booking for the mock guest that
 * started a minute ago, so an email lookup finds it. `changes` replace fields
 * of the booking. Call before the first navigation.
 */
export async function seedGuestBooking(
    page: Page,
    changes: Record<string, unknown> = {},
): Promise<void> {
    await page.addInitScript(
        ({ email, changes }) => {
            // Keeps the mock data of this browser session, see libs/mocks
            document.cookie = 'placeos_mock_session=1;path=/;samesite=strict';
            const now = Math.floor(Date.now() / 1000);
            const booking = {
                id: 'e2e-checkin-visitor',
                booking_type: 'visitor',
                type: 'visitor',
                asset_id: email,
                asset_ids: [email],
                asset_name: 'Jennifer Adams',
                title: 'E2E check-in visit',
                booking_start: now - 60,
                booking_end: now + 3600,
                event_start: now - 60,
                event_end: now + 3600,
                timezone: 'Australia/Sydney',
                user_id: 'e2e-host',
                user_name: 'E2E Host',
                user_email: 'e2e.host@place.tech',
                attendees: [],
                zones: ['bld-01', 'bld-01_lvl-1'],
                approved: true,
                rejected: false,
                checked_in: false,
                deleted: false,
                extension_data: {},
                ...changes,
            };
            localStorage.setItem(
                'PLACEOS.mock.bookings',
                JSON.stringify({ changed: [booking], removed: [] }),
            );
        },
        { email: MOCK_GUEST_EMAIL, changes },
    );
}

/** Looks up `email` on the scan page of the check-in or checkout flow */
export async function findGuest(
    page: Page,
    flow: 'checkin' | 'checkout',
    email = MOCK_GUEST_EMAIL,
): Promise<void> {
    await navigateWithConfig(
        page,
        flow === 'checkin' ? CHECKIN_SCAN_URL : CHECKOUT_SCAN_URL,
    );
    await page.locator('input[type="email"]').fill(email);
    await page.locator('[checkin-qr-scan] button[btn]').click();
    await expect(page).not.toHaveURL(/\/scan/, { timeout: LOAD_TIMEOUT });
}
