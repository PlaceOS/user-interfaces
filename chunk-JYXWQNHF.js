import {
  queryLockerAssetsForZones,
  queryLockerBankAssetsForZones
} from "./chunk-2DFTTPJS.js";
import {
  getMapDetails
} from "./chunk-CXHIIUD7.js";
import {
  Booking,
  fromEventRecurrence,
  jsonRecord,
  jsonText,
  toBookingRecurrence
} from "./chunk-6XO5YIE2.js";
import {
  unique
} from "./chunk-J2RLNL3F.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/bookings/src/lib/booking.utilities.ts
function parseJsonText(value) {
  if (typeof value !== "string")
    return value ?? null;
  if (!value)
    return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
function parseStringList(value, fallback = []) {
  const list = parseJsonText(value);
  return Array.isArray(list) ? list.filter((_) => typeof _ === "string") : fallback;
}
function parseNumberPair(value, fallback) {
  const list = parseJsonText(value);
  if (!Array.isArray(list) || list.length < 2)
    return fallback;
  const [first, second] = list;
  return typeof first === "number" && typeof second === "number" ? [first, second] : fallback;
}
var PARKING_BLOCKOUT_TYPE = "blockout";
function isParkingBlockout(booking) {
  return booking?.extension_data?.request_type === PARKING_BLOCKOUT_TYPE;
}
function parkingRequestStatus(booking) {
  const requires_manual_approval = !!booking?.extension_data?.requires_manual_approval;
  if (booking?.approved !== false)
    return "pending";
  if (requires_manual_approval)
    return "approval_required";
  if (booking.process_state === "wait_list")
    return "waitlist";
  return "pending";
}
function lockerBankFromAsset(asset) {
  const data = jsonRecord(asset.other_data);
  return {
    id: asset.id,
    map_id: asset.map_id || jsonText(data.map_id),
    level_id: asset.zone_id,
    name: asset.identifier || jsonText(data.name),
    height: Number(data.height) || 3,
    notes: asset.notes || "",
    zones: [...asset.zones || [asset.zone_id].filter((_) => _)],
    tags: parseStringList(data.tags),
    images: parseStringList(data.images),
    lockers: []
  };
}
function lockerFromAsset(asset, banks) {
  const data = jsonRecord(asset.other_data);
  const bank_id = asset.parent_id || "";
  const bank = banks.find((_) => _.id === bank_id);
  return {
    id: asset.id,
    bank_id,
    map_id: asset.map_id || jsonText(data.map_id),
    assigned_to: asset.assigned_to || jsonText(data.assigned_to),
    assigned_name: asset.assigned_name || jsonText(data.assigned_name),
    name: asset.identifier || jsonText(data.name),
    accessible: data.accessible === "true",
    bookable: asset.bookable !== false,
    position: parseNumberPair(data.position, [0, 0]),
    size: parseNumberPair(data.size, [1, 1]),
    bank,
    zone: bank?.zone,
    features: asset.features ? [...asset.features] : parseStringList(data.features)
  };
}
async function findNearbyFeature(map_url, centered_at, desk_ids = []) {
  const details = await getMapDetails(map_url);
  const centerOf = (id) => {
    const bounds = details.element_bounds.get(id);
    return bounds ? { x: bounds.x + bounds.w / 2, y: bounds.y + bounds.h / 2 } : null;
  };
  const point = (typeof centered_at === "string" ? centerOf(centered_at) : centered_at) || { x: 0.5, y: 0.5 };
  let dist = 10;
  let closest = "";
  for (const desk of desk_ids) {
    const { x, y } = centerOf(desk) || { x: 2, y: 2 };
    const d = Math.sqrt((x - point.x) * (x - point.x) + (y - point.y) * (y - point.y));
    if (d < dist) {
      dist = d;
      closest = desk;
    }
  }
  return closest;
}
function newBookingFromCalendarEvent(event) {
  const date = event.date || event.event_start * 1e3;
  const duration = event.duration ?? (event.event_end - event.event_start) / 60;
  const recurrence = event.recurrence?.pattern ? toBookingRecurrence(fromEventRecurrence(event.recurrence), date) : {};
  const rooms = [event.system, ...event.resources || []].filter((_) => !!_?.id);
  const { system_id } = event;
  const asset_ids = unique([...rooms.map((_) => _.id), system_id].filter((_) => !!_));
  return new Booking(__spreadProps(__spreadValues({
    id: event.id,
    user_id: event.organiser?.id || event.host,
    user_email: event.host,
    user_name: event.organiser?.name || event.host,
    // An empty title uses the booking type default.
    title: event.title || void 0,
    date,
    duration,
    all_day: event.all_day,
    timezone: event.timezone,
    asset_id: asset_ids[0],
    asset_ids,
    asset_name: event.system?.display_name || event.system?.name,
    zones: unique(rooms.flatMap((_) => _.zones || [])),
    booking_type: "room",
    approved: event.status === "approved"
  }, recurrence), {
    extension_data: __spreadValues({}, event)
  }));
}
async function loadLockerBanksForScope(org, scope_id, options = {}) {
  if (!scope_id)
    return [];
  const assets = await queryLockerBankAssetsForZones([scope_id], options).catch(() => []);
  const banks = assets.map(lockerBankFromAsset);
  for (const bank of banks) {
    bank.zone = org.levelWithID(bank.zones || []);
  }
  return banks;
}
async function loadLockersForScope(org, scope_id, banks, options = {}) {
  if (!scope_id)
    return [];
  const assets = await queryLockerAssetsForZones([scope_id], options).catch(() => []);
  const lockers = assets.map((_) => lockerFromAsset(_, banks));
  for (const bank of banks) {
    const parent = __spreadProps(__spreadValues({}, bank), { lockers: [] });
    bank.lockers = lockers.filter((_) => _.bank_id === bank.id).map((_) => __spreadProps(__spreadValues({}, _), { bank: parent }));
  }
  return lockers.filter((_) => _.bank);
}
async function loadLockerResources(org, scope_id, options = {}) {
  const banks = await loadLockerBanksForScope(org, scope_id, options);
  if (options.signal?.aborted)
    return [];
  return loadLockersForScope(org, scope_id, banks, options);
}

export {
  PARKING_BLOCKOUT_TYPE,
  isParkingBlockout,
  parkingRequestStatus,
  lockerBankFromAsset,
  lockerFromAsset,
  findNearbyFeature,
  newBookingFromCalendarEvent,
  loadLockerBanksForScope,
  loadLockersForScope,
  loadLockerResources
};
//# debugId=b80ca5f2-cfae-5d7c-a098-1380f4ca7132
//# sourceMappingURL=chunk-JYXWQNHF.js.map
