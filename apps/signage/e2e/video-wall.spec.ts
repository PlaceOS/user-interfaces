import { expect, test } from '@playwright/test';
import {
    LOAD_TIMEOUT,
    MOCK_SYSTEM_ID,
    SIGNAGE_SYSTEM_URL,
    mockDisplay,
    navigateWithConfig,
} from './test-utils';

/** The mock display as the right hand panel of a two panel video wall */
function mockWallDisplay() {
    return {
        ...mockDisplay(),
        sync: {
            zone_id: 'zone-wall',
            layout: ['11'],
            index: 1,
            column: 1,
            row: 0,
            columns: 2,
            rows: 1,
            effective_at: Date.now() - 60_000,
        },
    };
}

test.describe('Video wall playback', () => {
    test('keeps regular displays on the media players', async ({ page }) => {
        await navigateWithConfig(page, SIGNAGE_SYSTEM_URL(MOCK_SYSTEM_ID));

        await expect(page.locator('media-player').first()).toBeVisible({
            timeout: LOAD_TIMEOUT,
        });
        await expect(page.locator('synced-player')).toHaveCount(0);
    });

    test('shows the first image while it cannot keep in step with the wall', async ({
        page,
    }) => {
        // The mock backend gives the player no server clock, so it can
        // never be sure it is in step with the other displays
        await navigateWithConfig(page, SIGNAGE_SYSTEM_URL(MOCK_SYSTEM_ID), {
            display_details: mockWallDisplay(),
        });

        const player = page.locator('synced-player');
        await expect(player).toBeVisible({ timeout: LOAD_TIMEOUT });
        await expect(page.locator('media-player')).toHaveCount(0);

        // Laid out over the whole wall, offset to the right hand panel
        const canvas = page.getByTestId('wall-canvas');
        await expect(canvas).toHaveAttribute('style', /width: 200%/);
        await expect(canvas).toHaveAttribute('style', /left: -100%/);

        // The first image is on screen; nothing that needs timing plays
        await expect(
            player.locator(
                '[data-testid^="layer-"][style*="opacity: 1"] img[src]',
            ),
        ).toHaveCount(1, { timeout: LOAD_TIMEOUT });
        await expect(player.locator('video[src]')).toHaveCount(0);
        await expect(player.locator('iframe[src]')).toHaveCount(0);
    });
});
