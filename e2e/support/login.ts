/**
 * Driving the REAL login flow.
 *
 * This is the primary auth path for anything whose subject is authentication.
 * Injecting a synthesised token (see auth.ts) is faster, and is the right choice
 * for specs that merely need to *be* logged in — but it skips the code exchange,
 * the redirect handshake and the token-storage logic entirely, which is exactly
 * where the auth regressions have actually happened.
 *
 * One behaviour worth knowing before you assert on storage: after a normal login
 * ts-client persists ONLY `${cid}_expires_at`. The access token stays in memory
 * unless the device is marked trusted — `_storeTokenDetails` gates the
 * `setItem(access_token)` call on `isTrusted()` (ts-client/src/auth/functions.ts:1042).
 * So "the token is in localStorage" is true of a seeded storageState and false of
 * a real login. Assert on the token exchange or on `/users/current`, not on the key.
 */
import { type APIResponse, Page, expect } from '@playwright/test';
import { APP_URL, Role } from './env';

/** One request the browser made to /auth/*, as observed on the wire. */
export interface AuthRequest {
    url: string;
    method: string;
    status: number;
    postData: string | null;
}

export interface LoginResult {
    /** The token-endpoint response the browser actually received. */
    token: {
        access_token?: string;
        refresh_token?: string;
        scope?: string;
        expires_in?: number;
    };
    /**
     * Every `/auth/*` request the browser made during the login, in order.
     *
     * Captured so specs can assert on what was actually sent rather than on what
     * the SDK claims it sent. The distinction matters: a client that leaks a
     * secret, or silently drops PKCE, still returns a perfectly valid-looking
     * token, so the response alone cannot tell you the handshake was safe.
     */
    requests: AuthRequest[];
}

/**
 * Land on the app unauthenticated, follow the redirect to the login page, sign
 * in, and wait to arrive back in the app.
 *
 * We wait for the login FORM, not for a URL. Where the login page lives depends
 * on the authority's `login_url` column, which differs between stacks. A
 * cross-origin login page does not return to the app (see
 * `loginOnAppOrigin`), so the helper moves it to the app's origin first.
 */
export async function loginViaUI(page: Page, role: Role): Promise<LoginResult> {
    const requests: AuthRequest[] = [];
    page.on('response', (res) => {
        const url = res.url();
        if (!url.includes('/auth/')) return;
        const req = res.request();
        requests.push({
            url,
            method: req.method(),
            status: res.status(),
            postData: req.postData(),
        });
    });

    // Chromium can discard the body before a response listener reads it.
    // Keep the real exchange response and pass it through unchanged.
    const origin = new URL(APP_URL).origin;
    let exchange: APIResponse | undefined;
    await page.route(
        (url) => url.origin === origin && url.pathname === '/auth/oauth/token',
        async (route) => {
            exchange = await route.fetch({ maxRedirects: 0 });
            await route.fulfill({ response: exchange });
        },
        { times: 1 },
    );

    await loginOnAppOrigin(page);
    await page.goto('/#/');

    // Unauthenticated: the app must bounce to a login page — wherever it lives.
    const email = page.locator('input[type="email"]');
    await expect(
        email,
        `expected a login form after visiting the app unauthenticated, but none appeared ` +
            `(landed on ${page.url()}). Is the authority's login_url set?`,
    ).toBeVisible({ timeout: 30_000 });

    await email.fill(role.email);
    await page.locator('input[type="password"]').fill(role.password);
    await page.getByRole('button', { name: /log ?in/i }).click();

    // ...and back into the app, authenticated.
    await page.waitForURL(new RegExp(escapeRe(new URL(APP_URL).host)), {
        timeout: 30_000,
    });
    await expect(page.locator('topbar')).toBeVisible({ timeout: 30_000 });

    if (!exchange) throw new Error('Login completed without a token exchange');
    const token: LoginResult['token'] = await exchange.json();
    return { token, requests };
}

/**
 * Serve the authority's login page from the app's origin, as a deployment does.
 *
 * The seed makes `login_url` absolute (`https://localhost:9443/login?...`),
 * because ts-client 6 resolves a relative one against the authority's `domain`,
 * which has no port. The stack's login page (PlaceOS/www-core) follows only a
 * `continue` URL on its own origin, so after sign-in it sends the browser to
 * its own `/`, not back to the app on another port. The dev server proxies
 * `/login/`, `/scripts` and `/auth`, so the same page on the app's origin can
 * return to the app. Only the origin of `login_url` changes; the sign-in and
 * the code exchange stay real.
 *
 * The path gets a trailing slash because the dev server answers `/login` with
 * the app's own index page, and proxies only `/login/`.
 */
async function loginOnAppOrigin(page: Page) {
    const app = new URL(APP_URL).origin;
    await page.route(`${app}/auth/authority*`, async (route) => {
        const response = await route.fetch();
        const body = (await response.json()) as { login_url?: string };
        const login = body.login_url ? new URL(body.login_url, app) : null;
        if (login && login.origin !== app) {
            const path = login.pathname.endsWith('/')
                ? login.pathname
                : `${login.pathname}/`;
            // URL encodes `{{url}}`; ts-client needs the literal placeholder.
            body.login_url = `${app}${path}${decodeURIComponent(login.search)}`;
        }
        await route.fulfill({ response, json: body });
    });
}

function escapeRe(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
