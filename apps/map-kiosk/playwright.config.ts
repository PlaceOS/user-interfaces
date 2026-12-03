import { nxE2EPreset } from '@nx/playwright/preset';
import { defineConfig, devices } from '@playwright/test';

import { workspaceRoot } from '@nx/devkit';

import { BACKEND_URL, assertLocalOnly } from '../../e2e/support/env';

// The specs run in mock mode, but the dev server still proxies the API.
// Point it at the local backend, never at the shared dev deployment.
assertLocalOnly(BACKEND_URL);

const baseURL = process.env['BASE_URL'] || 'http://localhost:4206';

export default defineConfig({
    ...nxE2EPreset(__filename, { testDir: './e2e' }),
    reporter: [
        ['list'],
        [
            'html',
            { outputFolder: '../../reports/e2e/map-kiosk', open: 'never' },
        ],
    ],
    use: {
        baseURL,
        trace: 'on-first-retry',
    },
    webServer: {
        command: 'bunx nx serve map-kiosk --port=4206',
        url: 'http://localhost:4206',
        reuseExistingServer: !process.env.CI,
        cwd: workspaceRoot,
        timeout: 120000,
        env: {
            PLACE_PROXY_DOMAIN: new URL(BACKEND_URL).host,
            PLACE_PROXY_SECURE: String(
                new URL(BACKEND_URL).protocol === 'https:',
            ),
            PLACE_PROXY_VALID_SSL: 'false',
        },
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
