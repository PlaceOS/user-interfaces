import { expect, Locator, Page, test } from '@playwright/test';

/**
 * E2E Tests for Kiosk Bootstrap & Configuration
 * Tests US-BOOTSTRAP-001 to US-BOOTSTRAP-006
 */

const BOOTSTRAP_URL = '/#/bootstrap';
const LOAD_TIMEOUT = 30000;
const ACTION_TIMEOUT = 10000;

/** Building select of the setup form. The region select also has `building`. */
function buildingSelect(page: Page) {
    return page.getByRole('combobox', {
        name: 'Select a building from the dropdown below',
    });
}

/** Finish button of the setup form */
function finishButton(page: Page) {
    return page.locator('[bootstrap] button[btn]');
}

/** Opens `select` and picks its first option */
async function selectFirstOption(page: Page, select: Locator) {
    await select.click({ timeout: LOAD_TIMEOUT });
    await page.locator('app-option').first().click();
}

test.describe('US-BOOTSTRAP-001: Select Building Region', () => {
    test.beforeEach(async ({ page }) => {
        // Clear any existing configuration
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.waitForTimeout(1000);
    });

    test('should display bootstrap screen', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);

        const bootstrap = page.locator('[bootstrap] [form]');
        await expect(bootstrap).toBeVisible({ timeout: LOAD_TIMEOUT });
    });

    test('should display region selector when multiple regions exist', async ({
        page,
    }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);

        // The mock data has two regions
        await expect(
            page.getByRole('combobox', {
                name: 'Select a region from the dropdown below',
            }),
        ).toBeVisible({ timeout: LOAD_TIMEOUT });
    });
});

test.describe('US-BOOTSTRAP-002: Select Building', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.waitForTimeout(1000);
    });

    test('should list the buildings of the region', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await buildingSelect(page).click({ timeout: LOAD_TIMEOUT });

        await expect(page.locator('app-option')).toContainText([
            'Innovation Hub',
            'Executive Center',
            'Creative Campus',
        ]);
    });
});

test.describe('US-BOOTSTRAP-003: Select Floor Level', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.waitForTimeout(1000);
    });

    test('should display level selector after building is selected', async ({
        page,
    }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await expect(buildingSelect(page)).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
        await expect(page.locator('app-select[level]')).toHaveCount(0);

        await selectFirstOption(page, buildingSelect(page));

        await expect(page.locator('app-select[level]')).toBeVisible();
    });
});

test.describe('US-BOOTSTRAP-004: Set Map Orientation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.waitForTimeout(1000);
    });

    test('should hide orientation selector for a building without orientations', async ({
        page,
    }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await selectFirstOption(page, buildingSelect(page));
        await selectFirstOption(page, page.locator('app-select[level]'));

        // The mock buildings have no orientations
        await expect(finishButton(page)).toBeEnabled();
        await expect(page.locator('#bootstrap-orientation-label')).toHaveCount(
            0,
        );
    });
});

test.describe('US-BOOTSTRAP-005: Save Kiosk Configuration', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.waitForTimeout(1000);
    });

    test('should display finish setup button', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const finishButton = page.locator(
            'button:has-text("Finish Setup"), button:has-text("Finish")',
        );
        await expect(finishButton).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should disable finish button when no selection made', async ({
        page,
    }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const finishButton = page.locator(
            'button:has-text("Finish Setup"), button:has-text("Finish")',
        );
        await expect(finishButton).toBeDisabled();
    });

    test('should save the location and open welcome on finish', async ({
        page,
    }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await selectFirstOption(page, buildingSelect(page));
        await selectFirstOption(page, page.locator('app-select[level]'));
        await expect(finishButton(page)).toBeEnabled();
        await finishButton(page).click();

        await expect(page).toHaveURL(/#\/welcome/);
        expect(
            await page.evaluate(() => localStorage.getItem('KIOSK.level')),
        ).toBe('bld-01_lvl-G');
    });
});

test.describe('US-BOOTSTRAP-006: Clear Kiosk Configuration', () => {
    test('should clear configuration when clear parameter is provided', async ({
        page,
    }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&level=bld-01_lvl-1`);
        await expect(page).toHaveURL(/#\/welcome/, { timeout: LOAD_TIMEOUT });

        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);

        await expect(page.locator('[bootstrap] [form]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
        expect(
            await page.evaluate(() => localStorage.getItem('KIOSK.level')),
        ).toBeNull();
    });
});

test.describe('Bootstrap - Auto Configuration', () => {
    test('should auto-configure when level parameter is provided', async ({
        page,
    }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.goto(`${BOOTSTRAP_URL}?mock=true&level=bld-01_lvl-1`);

        await expect(page).toHaveURL(/#\/welcome/, { timeout: LOAD_TIMEOUT });
        expect(
            await page.evaluate(() => localStorage.getItem('KIOSK.level')),
        ).toBe('bld-01_lvl-1');
    });

    test('should stay on setup for an unknown level', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.goto(`${BOOTSTRAP_URL}?mock=true&level=no-such-level`);

        await expect(finishButton(page)).toBeDisabled({
            timeout: LOAD_TIMEOUT,
        });
        await expect(page).toHaveURL(/#\/bootstrap/);
    });
});

test.describe('Bootstrap - Form Layout', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.waitForTimeout(1000);
    });

    test('should display bootstrap header', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const header = page.locator('header');
        await expect(header).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should display form container', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const form = page.locator('[form]');
        await expect(form).toBeVisible({ timeout: ACTION_TIMEOUT });
    });

    test('should be centered on screen', async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);
        await page
            .locator('[bootstrap] [form]')
            .waitFor({ timeout: LOAD_TIMEOUT });

        const container = page.locator('[bootstrap] [form].mx-auto');
        await expect(container).toBeVisible({ timeout: ACTION_TIMEOUT });
    });
});

test.describe('Bootstrap - Responsive Layout', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(`${BOOTSTRAP_URL}?mock=true&clear=true`);
        await page.waitForTimeout(1000);
    });

    test('should work on large desktop viewport (1920x1080)', async ({
        page,
    }) => {
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);

        await expect(page.locator('[bootstrap] [form]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should work on tablet viewport (768x1024)', async ({ page }) => {
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);

        await expect(page.locator('[bootstrap] [form]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should work on mobile viewport (375x667)', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);

        await expect(page.locator('[bootstrap] [form]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });

    test('should work on kiosk viewport (1080x1920)', async ({ page }) => {
        await page.setViewportSize({ width: 1080, height: 1920 });
        await page.goto(`${BOOTSTRAP_URL}?mock=true`);

        await expect(page.locator('[bootstrap] [form]')).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
    });
});
