import {
    Asset,
    AssetCategory,
    AssetType,
    ControlSystem,
    GroupsCurrentGroup,
    MetadataChildren,
    MetadataInterface,
    parseResponse,
    UserAdminMetadataResponse,
    Zone,
    type Schema,
} from '@placeos/ts-client';
import {
    Booking,
    CalendarsAvailability,
    Guest,
    PlaceCalendarCalendar,
    PlaceCalendarEvent,
    PlaceCalendarUser,
} from '@placeos/ts-client/staff';
import type { Route } from '@playwright/test';

/** How the body of an endpoint holds its items */
type Shape = 'one' | 'list' | 'record' | 'nullable-record';

/**
 * Endpoints that the settings specs fake, with the ts-client 7 schema of
 * their items. ts-client 7 refuses a response without a required field, so
 * each fake is completed with the zero values of the missing fields, as the
 * unit tests do with `mockData`.
 */
const RESPONSES: [RegExp, Shape, Schema<unknown, never>][] = [
    [/^\/api\/engine\/v2\/zones$/, 'list', Zone],
    [/^\/api\/engine\/v2\/zones\/[^/]+$/, 'one', Zone],
    [/^\/api\/engine\/v2\/systems(\/with_emails)?$/, 'list', ControlSystem],
    [/^\/api\/engine\/v2\/systems\/(?!control$)[^/]+$/, 'one', ControlSystem],
    [/^\/api\/engine\/v2\/assets$/, 'list', Asset],
    [/^\/api\/engine\/v2\/asset_types$/, 'list', AssetType],
    [/^\/api\/engine\/v2\/asset_categories$/, 'list', AssetCategory],
    [/^\/api\/engine\/v2\/users\/current$/, 'one', UserAdminMetadataResponse],
    [/^\/api\/engine\/v2\/users$/, 'list', UserAdminMetadataResponse],
    [/^\/api\/engine\/v2\/users\/[^/]+$/, 'one', UserAdminMetadataResponse],
    [/^\/api\/engine\/v2\/groups\/current$/, 'list', GroupsCurrentGroup],
    [
        /^\/api\/engine\/v2\/metadata\/[^/]+\/children$/,
        'list',
        MetadataChildren,
    ],
    [
        /^\/api\/engine\/v2\/metadata\/[^/]+\/bulk$/,
        'nullable-record',
        MetadataInterface,
    ],
    [/^\/api\/engine\/v2\/metadata\/[^/]+$/, 'record', MetadataInterface],
    [/^\/api\/staff\/v1\/bookings$/, 'list', Booking],
    [/^\/api\/staff\/v1\/events$/, 'list', PlaceCalendarEvent],
    [/^\/api\/staff\/v1\/people$/, 'list', PlaceCalendarUser],
    [/^\/api\/staff\/v1\/calendars$/, 'list', PlaceCalendarCalendar],
    [
        /^\/api\/staff\/v1\/calendars\/availability$/,
        'list',
        CalendarsAvailability,
    ],
    [/^\/api\/staff\/v1\/guests$/, 'list', Guest],
] as [RegExp, Shape, Schema<unknown, never>][];

function complete(
    schema: Schema<unknown, never>,
    value: unknown,
    where: string,
) {
    const result = parseResponse(schema, value, { missing_fields: 'zero' });
    // `=== false` narrows in the unit test build, which has no strictNullChecks
    if (result.ok === false) {
        throw new Error(
            `the fake for ${where} does not match ts-client 7: ` +
                JSON.stringify(result.error),
        );
    }
    return result.value;
}

/**
 * The fake `body` of a request to `url`, completed so that ts-client 7 accepts
 * it. Bodies of other endpoints are returned as they are. Throws when a fake
 * has a field of the wrong type, so a stale fake fails where it is served.
 */
export function asV7Response(url: URL, body: unknown): unknown {
    const entry = RESPONSES.find(([path]) => path.test(url.pathname));
    if (!entry || body === null || body === undefined) return body;
    const [, shape, schema] = entry;
    const where = url.pathname;
    if (shape === 'one') return complete(schema, body, where);
    if (shape === 'list') {
        if (Array.isArray(body))
            return body.map((item) => complete(schema, item, where));
        // A create or an update of the collection gives one item
        return typeof body === 'object' ? complete(schema, body, where) : body;
    }
    if (typeof body !== 'object' || Array.isArray(body)) return body;
    return Object.fromEntries(
        Object.entries(body).map(([key, item]) => [
            key,
            shape === 'nullable-record' && item === null
                ? null
                : complete(schema, item, where),
        ]),
    );
}

/**
 * `route.fulfill` for the settings specs. A JSON response to a PlaceOS
 * endpoint is completed with `asV7Response` first.
 */
export function fulfillV7(
    route: Route,
    options: Parameters<Route['fulfill']>[0] = {},
) {
    const url = new URL(route.request().url());
    if (options.json !== undefined)
        return route.fulfill({
            ...options,
            json: asV7Response(url, options.json),
        });
    if (
        typeof options.body === 'string' &&
        options.contentType?.includes('json')
    )
        return route.fulfill({
            ...options,
            body: JSON.stringify(asV7Response(url, JSON.parse(options.body))),
        });
    return route.fulfill(options);
}
