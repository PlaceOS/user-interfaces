import { expect, Page, test } from '@playwright/test';

test.use({ serviceWorkers: 'block' });

const now = new Date('2027-01-01T10:00:00Z');
const epoch = now.getTime() / 1000;
const contact = 'visits@example.org';

interface InvitationOptions {
    /** Open a calendar event invitation instead of a VIP booking */
    guest?: boolean;
    /** The guest already confirmed this appointment */
    confirmed?: boolean;
    /** The building confirmation settings fail to load */
    settings_error?: boolean;
}

async function openInvitation(
    page: Page,
    minutes: number,
    { guest, confirmed, settings_error }: InvitationOptions = {},
) {
    await page.clock.setFixedTime(now);
    const start = epoch + minutes * 60;
    const booking = {
        id: '42',
        booking_type: 'vip-visitor',
        asset_id: 'vip@example.org',
        asset_name: 'Guest Name',
        extension_data: { vip_confirmed: !!confirmed },
        user_email: 'host@example.org',
        booking_start: start,
        booking_end: start + 3600,
        zones: ['zone-building'],
    };
    const profile = {
        id: 'guest-1',
        name: 'Guest Name',
        email: 'vip@example.org',
        organisation: 'Example',
    };
    const writes: string[] = [];
    await page.route('**/auth/authority*', (route) =>
        route.fulfill({
            json: {
                id: 'authority-test',
                domain: 'localhost',
                version: '2.0.0',
                config: { org_zone: 'zone-org' },
            },
        }),
    );
    await page.route('**/api/**', (route) => {
        const { pathname, searchParams } = new URL(route.request().url());
        if (route.request().method() !== 'GET') writes.push(pathname);
        if (pathname.endsWith('/bookings/42'))
            return route.fulfill({ json: booking });
        if (pathname.includes('/guests/'))
            return route.fulfill({ json: profile });
        if (pathname.endsWith('/events/event-1'))
            return route.fulfill({
                json: {
                    id: 'event-1',
                    event_start: start,
                    event_end: start + 3600,
                    host: 'host@example.org',
                    extension_data: confirmed
                        ? { [`guest_confirmed_${profile.id}`]: true }
                        : {},
                },
            });
        if (
            pathname.endsWith('/metadata/zone-building') &&
            searchParams.get('name') === 'enrolment_app'
        )
            return route.fulfill(
                settings_error
                    ? { status: 500, json: {} }
                    : {
                          json: {
                              enrolment_app: {
                                  details: {
                                      confirmation: {
                                          closes_before_minutes: 60,
                                          closed_message:
                                              'Confirmation closed. Call reception on 1234.',
                                          change_request_email: contact,
                                      },
                                  },
                              },
                          },
                      },
            );
        if (pathname.endsWith('/zones')) {
            const tag = searchParams.get('tags') || 'org';
            return route.fulfill({
                json: [
                    {
                        id: 'zone-' + tag,
                        name: tag,
                        tags: [tag],
                        parent_id:
                            tag === 'level' ? 'zone-building' : 'zone-org',
                    },
                ],
            });
        }
        if (pathname.endsWith('/users/current'))
            return route.fulfill({ json: profile });
        return route.fulfill({ json: {} });
    });
    const data = {
        exp: start + 3600,
        sub: profile.email,
        scope: ['guest', 'metadata'],
        u: {
            e: profile.email,
            b: guest ? undefined : '42',
            r: guest
                ? ['event-1', 'sys-room', 'zone-building']
                : ['42', 'zone-building'],
        },
    };
    const payload = Buffer.from(JSON.stringify(data)).toString('base64url');
    await page.goto(
        '/#/' +
            (guest ? 'guest' : '') +
            '?uid=eyJhbGciOiJSUzI1NiJ9.' +
            payload +
            '.fixture',
    );
    await expect(
        page.getByRole('link', { name: 'Request a change' }),
    ).toHaveAttribute(
        'href',
        settings_error
            ? /^mailto:host@example\.org\?/
            : /^mailto:visits@example\.org\?/,
    );
    return writes;
}

test('confirms an edited VIP appointment weeks in advance with one booking update', async ({
    page,
}) => {
    const writes = await openInvitation(page, 21 * 24 * 60);
    await page.getByPlaceholder('Enter full name').fill('Edited Guest');
    const patch = page.waitForRequest(
        (r) => r.method() === 'PATCH' && r.url().endsWith('/bookings/42'),
    );
    await page.getByRole('button', { name: 'Confirm appointment' }).click();
    expect((await patch).postDataJSON().extension_data).toMatchObject({
        vip_full_name: 'Edited Guest',
        vip_confirmed: true,
    });
    await expect(
        page.getByText('Your appointment is confirmed.'),
    ).toBeVisible();
    expect(writes).toEqual(['/api/staff/v1/bookings/42']);
});

test('accepts unchanged details at the exact deadline', async ({ page }) => {
    const writes = await openInvitation(page, 60);
    await page.getByRole('button', { name: 'Confirm appointment' }).click();
    await expect(
        page.getByText('Your appointment is confirmed.'),
    ).toBeVisible();
    expect(writes).toEqual(['/api/staff/v1/bookings/42']);
});

test('keeps the form open with the configured deadline message and a change link', async ({
    page,
}) => {
    const writes = await openInvitation(page, 59);
    await page.getByRole('button', { name: 'Confirm appointment' }).click();
    await expect(
        page.getByText('Confirmation closed. Call reception on 1234.'),
    ).toBeVisible();
    await expect(
        page.getByRole('link', { name: 'Request a change' }),
    ).toBeVisible();
    expect(writes).toEqual([]);
});

test('shows a rejected submission and preserves edits for retry', async ({
    page,
}) => {
    await openInvitation(page, 240);
    await page.getByPlaceholder('Enter full name').fill('Still Here');
    await page.route(
        '**/bookings/42',
        (route) =>
            route.fulfill({
                status: 405,
                json: { error: 'This appointment has been cancelled.' },
            }),
        { times: 1 },
    );
    await page.getByRole('button', { name: 'Confirm appointment' }).click();
    await expect(
        page.getByText('This appointment has been cancelled.'),
    ).toBeVisible();
    await expect(page.getByPlaceholder('Enter full name')).toHaveValue(
        'Still Here',
    );
    await page.getByRole('button', { name: 'OK', exact: true }).click();
    await page.getByRole('button', { name: 'Confirm appointment' }).click();
    await expect(
        page.getByText('Your appointment is confirmed.'),
    ).toBeVisible();
});

test('a calendar guest confirms the appointment without checking in', async ({
    page,
}) => {
    const writes = await openInvitation(page, 240, { guest: true });
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Confirm appointment' }).click();
    await expect(
        page.getByText('Your appointment is confirmed.'),
    ).toBeVisible();
    expect(writes).toEqual([
        '/api/staff/v1/guests/guest-1',
        '/api/staff/v1/events/event-1/metadata/sys-room',
    ]);
});

test('a calendar guest who already confirmed sees the confirmation again', async ({
    page,
}) => {
    const writes = await openInvitation(page, 240, {
        guest: true,
        confirmed: true,
    });
    await expect(
        page.getByText('Your appointment is confirmed.'),
    ).toBeVisible();
    await expect(
        page.getByRole('button', { name: 'Confirm appointment' }),
    ).toHaveCount(0);
    expect(writes).toEqual([]);
});

test('a confirmed VIP can request a change after the deadline without resubmitting', async ({
    page,
}) => {
    const writes = await openInvitation(page, 30, { confirmed: true });
    await expect(
        page.getByText('Your appointment is confirmed.'),
    ).toBeVisible();
    await expect(
        page.getByRole('button', { name: 'Confirm appointment' }),
    ).toHaveCount(0);
    expect(writes).toEqual([]);
});

test('requests a change from the host when the settings do not load', async ({
    page,
}) => {
    // openInvitation checks that the change link goes to the host
    await openInvitation(page, 240, { settings_error: true });
});
