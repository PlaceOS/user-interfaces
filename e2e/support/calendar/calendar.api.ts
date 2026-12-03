import { APIRequestContext } from '@playwright/test';
import { STAFF_API, asList, getJson } from '../api';
import { BACKEND_URL } from '../env';
import { CALENDAR_TENANT_NAME } from './calendar.env';

/**
 * Was the stack under test seeded with a working Microsoft 365 tenant?
 *
 * Calendar-backed specs skip when this is false. Reads the tenant row the seed
 * wrote, so it answers for the stack, not for this process's env. Needs an
 * admin `api`: staff-api lists tenants to admins only.
 *
 * A row with credentials that Microsoft refuses, for example placeholders
 * from a seed run without the real `E2E_O365_*` values, makes every calendar
 * and directory call fail with HTTP 500. One directory read tells that apart.
 */
export async function calendarBacked(api: APIRequestContext): Promise<boolean> {
    const tenants = asList<{ domain?: string; name?: string }>(
        await getJson(api, `${STAFF_API}/tenants`),
    );
    const domain = new URL(BACKEND_URL).hostname;
    const seeded =
        tenants.find((t) => t.domain === domain)?.name === CALENDAR_TENANT_NAME;
    if (!seeded) return false;
    const res = await api.get(`${STAFF_API}/people`, { params: { q: 'a' } });
    if (res.ok()) return true;
    console.warn(
        `The Microsoft 365 tenant row exists, but a directory read gives ` +
            `HTTP ${res.status()}. Its credentials do not work: seed the stack ` +
            'again with the real E2E_O365_* values. Calendar specs skip.',
    );
    return false;
}
