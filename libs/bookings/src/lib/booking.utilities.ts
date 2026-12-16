import {
    Booking,
    CalendarEvent,
    fromEventRecurrence,
    jsonRecord,
    jsonText,
    OrganisationService,
    Point,
    type RequestOptions,
    toBookingRecurrence,
    unique,
} from '@placeos/common';
import { type Asset, type JsonValue } from '@placeos/ts-client';
import {
    queryLockerAssetsForZones,
    queryLockerBankAssetsForZones,
} from 'libs/assets/src/lib/locker-assets.fn';
import { getMapDetails } from 'libs/components/src/lib/map-viewer.class';
import { Locker, LockerBank } from './locker.class';

/**
 * JSON value of a field that holds JSON as text, such as the `tags` of the
 * `other_data` of an asset. A value that is not text stays as it is
 */
function parseJsonText(value: JsonValue | undefined): JsonValue {
    if (typeof value !== 'string') return value ?? null;
    if (!value) return null;
    try {
        return JSON.parse(value);
    } catch {
        return null;
    }
}

/** List of strings from a JSON text field, or `fallback` */
function parseStringList(
    value: JsonValue | undefined,
    fallback: string[] = [],
): string[] {
    const list = parseJsonText(value);
    return Array.isArray(list)
        ? list.filter((_): _ is string => typeof _ === 'string')
        : fallback;
}

/** Pair of numbers from a JSON text field, or `fallback` */
function parseNumberPair(
    value: JsonValue | undefined,
    fallback: [number, number],
): [number, number] {
    const list = parseJsonText(value);
    if (!Array.isArray(list) || list.length < 2) return fallback;
    const [first, second] = list;
    return typeof first === 'number' && typeof second === 'number'
        ? [first, second]
        : fallback;
}

/**
 * Value of `extension_data.request_type` on a parking booking that blocks out
 * a bay. Concierge staff make these bookings directly on the parking space.
 */
export const PARKING_BLOCKOUT_TYPE = 'blockout';

/**
 * Whether the booking blocks out a parking bay. Schedules, reports and
 * clash counts must not treat these bookings as real parking.
 */
export function isParkingBlockout(
    booking?: Pick<Booking, 'extension_data'> | null,
): boolean {
    return booking?.extension_data?.request_type === PARKING_BLOCKOUT_TYPE;
}

export type ParkingRequestStatus = 'pending' | 'approval_required' | 'waitlist';

/**
 * Status of an unresolved parking request.
 * Unapproved manual requests need approval; non-manual requests are only
 * waitlisted when the backend marks their process state accordingly.
 */
export function parkingRequestStatus(
    booking?: Pick<Booking, 'approved' | 'process_state' | 'extension_data'>,
): ParkingRequestStatus {
    const requires_manual_approval =
        !!booking?.extension_data?.requires_manual_approval;
    if (booking?.approved !== false) return 'pending';
    if (requires_manual_approval) return 'approval_required';
    if (booking.process_state === 'wait_list') return 'waitlist';
    return 'pending';
}

/**
 * Build a locker bank from its asset. The bank starts with no lockers.
 * `loadLockersForScope` adds them later, from a separate query.
 */
export function lockerBankFromAsset(asset: Asset): LockerBank {
    const data = jsonRecord(asset.other_data);
    return {
        id: asset.id,
        map_id: asset.map_id || jsonText(data.map_id),
        level_id: asset.zone_id,
        name: asset.identifier || jsonText(data.name),
        height: Number(data.height) || 3,
        notes: asset.notes || '',
        zones: [...(asset.zones || [asset.zone_id].filter((_) => _))],
        tags: parseStringList(data.tags),
        images: parseStringList(data.images),
        lockers: [],
    };
}

export function lockerFromAsset(asset: Asset, banks: LockerBank[]): Locker {
    const data = jsonRecord(asset.other_data);
    const bank_id = asset.parent_id || '';
    const bank = banks.find((_) => _.id === bank_id);
    return {
        id: asset.id,
        bank_id,
        map_id: asset.map_id || jsonText(data.map_id),
        assigned_to: asset.assigned_to || jsonText(data.assigned_to),
        assigned_name: asset.assigned_name || jsonText(data.assigned_name),
        name: asset.identifier || jsonText(data.name),
        accessible: data.accessible === 'true',
        bookable: asset.bookable !== false,
        position: parseNumberPair(data.position, [0, 0]),
        size: parseNumberPair(data.size, [1, 1]),
        bank,
        zone: bank?.zone,
        features: asset.features
            ? [...asset.features]
            : parseStringList(data.features),
    };
}

const visitorGroupMemberName = (booking: Booking) => {
    const member = (booking.extension_data?.group_members || []).find(
        (item) => item?.email === booking.asset_id,
    );
    const name = `${member?.name || ''}`.trim();
    return name || '';
};

const visitorAttendeeName = (booking: Booking) => {
    const attendee =
        (booking.attendees || []).find(
            (item) => item?.email === booking.asset_id,
        ) || booking.attendees?.[0];
    const name = `${attendee?.name || ''}`.trim();
    return name || '';
};

/** Readable name from an email address, e.g. `jane.doe@x.com` → `Jane Doe`.
 * Values without an `@` are returned unchanged. */
export const formatEmailName = (value: string) => {
    if (!value.includes('@')) return value;
    const [local_part] = value.split('@');
    const formatted_local = local_part
        .replace(/[._-]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (!formatted_local) return value;
    return formatted_local.replace(/\b\w/g, (char) => char.toUpperCase());
};

export const visitorDisplayNameFor = (booking: Booking) => {
    const asset_id = `${booking?.asset_id || ''}`.trim();
    const group_member_name = visitorGroupMemberName(booking);
    if (group_member_name) return group_member_name;
    const attendee_name = visitorAttendeeName(booking);
    if (attendee_name) return attendee_name;
    const asset_name = `${
        booking?.extension_data?.visitor_name || booking?.asset_name || ''
    }`.trim();
    const reason_values = [
        `${booking?.title || ''}`.trim().toLowerCase(),
        `${booking?.description || ''}`.trim().toLowerCase(),
    ].filter((_) => !!_);
    if (
        asset_name &&
        asset_name.toLowerCase() !== asset_id.toLowerCase() &&
        !reason_values.includes(asset_name.toLowerCase())
    ) {
        return asset_name;
    }
    return formatEmailName(asset_id || asset_name || 'Visitor');
};

/**
 * Location text shown for a booking/event: `<resource> - <level>`, falling back
 * to whichever part is available. Shared by the booking card and workplace
 * schedule week/day views so they all read the same. Set `hide_parking_space`
 * from `parking.hide_selected_space` to show only the level of parking bookings.
 */
export function bookingLocationString(
    booking: Booking | CalendarEvent,
    org: OrganisationService,
    hide_parking_space = false,
): string {
    let location = '';
    let level_name = '';

    if (booking instanceof Booking) {
        location =
            booking.booking_type === 'visitor'
                ? booking.extension_data?.location || ''
                : booking.location || booking.asset_name || '';
        // Unallocated parking has no space yet; hide the raw `unallocated-*`
        // asset id that the location/asset name can fall back to.
        if (location.startsWith('unallocated')) location = '';
        if (hide_parking_space && booking.booking_type === 'parking') {
            location = '';
        }
        const level = org.levelWithID(booking.zones);
        level_name = level?.display_name || level?.name || '';
    } else {
        location =
            booking.location ||
            booking.space?.display_name ||
            booking.space?.name ||
            booking.system?.name ||
            '';
        const system_level = org.levelWithID([
            ...(booking.system?.zones || []),
        ]);
        level_name =
            booking.space?.level?.display_name ||
            booking.space?.level?.name ||
            system_level?.display_name ||
            system_level?.name ||
            '';
    }

    if (location && level_name) {
        return `${location} - ${level_name}`;
    }
    return location || level_name || '';
}

export async function findNearbyFeature(
    map_url: string,
    centered_at: Point | string,
    desk_ids: string[] = [],
): Promise<string> {
    const details = await getMapDetails(map_url);
    const centerOf = (id: string) => {
        const bounds = details.element_bounds.get(id);
        return bounds
            ? { x: bounds.x + bounds.w / 2, y: bounds.y + bounds.h / 2 }
            : null;
    };
    const point = (typeof centered_at === 'string'
        ? centerOf(centered_at)
        : centered_at) || { x: 0.5, y: 0.5 };
    let dist = 10;
    let closest = '';
    for (const desk of desk_ids) {
        const { x, y } = centerOf(desk) || { x: 2, y: 2 };
        const d = Math.sqrt(
            (x - point.x) * (x - point.x) + (y - point.y) * (y - point.y),
        );
        if (d < dist) {
            dist = d;
            closest = desk;
        }
    }
    return closest;
}

/** Convert an event form value into a native room booking that holds every selected room. */
export function newBookingFromCalendarEvent(event: CalendarEvent) {
    const date = event.date || event.event_start * 1000;
    // Serialized events omit duration and store their start/end in seconds.
    const duration =
        event.duration ?? (event.event_end - event.event_start) / 60;
    const recurrence = event.recurrence?.pattern
        ? toBookingRecurrence(fromEventRecurrence(event.recurrence), date)
        : {};
    const rooms = [event.system, ...(event.resources || [])].filter(
        (_) => !!_?.id,
    );
    // Serialized events store the primary room as `system_id`.
    const { system_id } = event as CalendarEvent & { system_id?: string };
    const asset_ids = unique(
        [...rooms.map((_) => _.id), system_id].filter((_) => !!_),
    );
    return new Booking({
        id: event.id,
        user_id: event.organiser?.id || event.host,
        user_email: event.host,
        user_name: event.organiser?.name || event.host,
        // An empty title uses the booking type default.
        title: event.title || undefined,
        date,
        duration,
        all_day: event.all_day,
        timezone: event.timezone,
        asset_id: asset_ids[0],
        asset_ids,
        asset_name: event.system?.display_name || event.system?.name,
        zones: unique(rooms.flatMap((_) => _.zones || [])),
        booking_type: 'room',
        approved: event.status === 'approved',
        ...recurrence,
        extension_data: {
            ...event,
        },
    });
}

/** Load locker banks for a single zone scope. `options.signal` aborts it */
export async function loadLockerBanksForScope(
    org: OrganisationService,
    scope_id: string,
    options: RequestOptions = {},
): Promise<LockerBank[]> {
    if (!scope_id) return [];
    const assets = await queryLockerBankAssetsForZones(
        [scope_id],
        options,
    ).catch(() => []);
    const banks = assets.map(lockerBankFromAsset);
    for (const bank of banks) {
        bank.zone = org.levelWithID(bank.zones || []) as any;
    }
    return banks;
}

/**
 * Load lockers for a single zone scope, attaching them to their banks.
 * `options.signal` aborts the request.
 */
export async function loadLockersForScope(
    org: OrganisationService,
    scope_id: string,
    banks: LockerBank[],
    options: RequestOptions = {},
): Promise<Locker[]> {
    if (!scope_id) return [];
    const assets = await queryLockerAssetsForZones([scope_id], options).catch(
        () => [],
    );
    const lockers = assets.map((_) => lockerFromAsset(_, banks));
    for (const bank of banks) {
        // Lockers listed under a bank carry a copy of the bank without its
        // list: the booking model is walked recursively and must stay acyclic
        const parent = { ...bank, lockers: [] as Locker[] };
        bank.lockers = lockers
            .filter((_) => _.bank_id === bank.id)
            .map((_) => ({ ..._, bank: parent }));
    }
    return lockers.filter((_) => _.bank);
}

/**
 * Load all locker resources for a single zone scope. `options.signal` aborts
 * the requests.
 */
export async function loadLockerResources(
    org: OrganisationService,
    scope_id: string,
    options: RequestOptions = {},
): Promise<Locker[]> {
    const banks = await loadLockerBanksForScope(org, scope_id, options);
    if (options.signal?.aborted) return [];
    return loadLockersForScope(org, scope_id, banks, options);
}
