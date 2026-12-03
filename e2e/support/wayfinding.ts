import type { BrowserContext } from '@playwright/test';
import type {
    LevelNavData,
    NavPoint,
} from '../../libs/wayfinding/src/lib/types';

/**
 * Wayfinding data for the mock apps, which have none by default. The data
 * goes into the mock metadata store before the app starts, as if a Concierge
 * user had saved it. No backend is used.
 */

/** Where a kiosk is, as its setup screen keeps it */
export interface KioskPlace {
    level_id: string;
    /** Map element ID */
    location: string;
}

/**
 * Level data with every cell walkable, about two cells for each metre.
 * Routes are straight lines, which is enough for the specs: the path finding
 * has unit tests in `libs/wayfinding`.
 */
export function openLevel(
    floor: number,
    width_m: number,
    height_m: number,
    points: NavPoint[],
): LevelNavData {
    const cols = Math.ceil(width_m * 2);
    const rows = Math.ceil(height_m * 2);
    return {
        version: 1,
        floor,
        width_m,
        height_m,
        cols,
        rows,
        // A blocked run of 0, then one walkable run. See `encodeCells`.
        cells: `0.${(cols * rows).toString(36)}`,
        points,
    };
}

/**
 * Turn on wayfinding in a mock app and give it the level data, by level ID.
 * The data replaces the default mock metadata, which Explore does not use.
 * With `kiosk`, the app is a kiosk at that place, so directions start there.
 *
 * Call before the first navigation of the context.
 */
export async function seedWayfinding(
    context: BrowserContext,
    app_url: string,
    levels: Record<string, LevelNavData>,
    kiosk?: KioskPlace,
) {
    // Without this cookie, the mocks remove the stored data as from an
    // earlier browser session. See `startMockSession` in libs/mocks.
    await context.addCookies([
        { name: 'placeos_mock_session', value: '1', url: app_url },
    ]);
    const metadata = Object.fromEntries(
        Object.entries(levels).map(([id, details]) => [
            id,
            { wayfinding: { name: 'wayfinding', details } },
        ]),
    );
    await context.addInitScript(
        ({ metadata, kiosk }) => {
            localStorage.setItem('mock', 'true');
            localStorage.setItem(
                'PLACEOS.setting_overrides',
                JSON.stringify({ 'app.explore.wayfinding': true }),
            );
            localStorage.setItem(
                'PLACEOS.mock.metadata',
                JSON.stringify(metadata),
            );
            if (kiosk) {
                localStorage.setItem('KIOSK.level', kiosk.level_id);
                localStorage.setItem('KIOSK.location', kiosk.location);
            }
        },
        { metadata, kiosk },
    );
}
