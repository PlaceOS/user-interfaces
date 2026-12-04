import {
  multipleSpacesEnabled,
  newCalendarEventFromBooking
} from "./chunk-O4C7QCJI.js";
import {
  assetAvailable,
  getAssetRulesForZone
} from "./chunk-OMDB7GQA.js";
import {
  getMapDetails
} from "./chunk-J476N3GY.js";
import {
  PaymentsService
} from "./chunk-4U2GRJEC.js";
import {
  queryLockerAssetsForZones,
  queryLockerBankAssetsForZones
} from "./chunk-OPMGZXXE.js";
import {
  eventSpaceIds,
  findEventClashes,
  queryCalendarAvailability,
  queryCalendars,
  querySpaceAvailability,
  querySpaceFreeBusy,
  removeEvent,
  saveEvent
} from "./chunk-5HSAWPWK.js";
import {
  queryAssetCategories,
  queryGroupAvailability,
  validateAssetRequestsForResource
} from "./chunk-YZ3IWSYV.js";
import {
  createBookingsForEvent,
  queryResourceAvailability,
  removeBooking,
  saveBooking
} from "./chunk-2JUKINMP.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-KWEZX3IX.js";
import {
  requestSpacesForZone
} from "./chunk-7JVH6K65.js";
import {
  SpacePipe
} from "./chunk-X4KFT7UA.js";
import {
  DIALOG_DATA,
  Dialog,
  DialogRef
} from "./chunk-AZJ7RNJD.js";
import {
  disabled,
  form,
  required,
  validate
} from "./chunk-GWEFG47A.js";
import {
  TranslatePipe
} from "./chunk-BWI54VB4.js";
import {
  IconComponent
} from "./chunk-SLQ3T2H6.js";
import {
  SafePipe
} from "./chunk-QXI2NTUS.js";
import {
  AssetRequest,
  AsyncHandler,
  Booking,
  CalendarEvent,
  CateringOrder,
  DEFAULT_SETTINGS,
  ExternalCateringService,
  OrganisationService,
  SETTING_KEYS,
  SettingsService,
  Space,
  User,
  currentUser,
  currentUserCanApprove,
  currentUserIsLoaded,
  currentUserLoaded,
  filterResourcesFromRules,
  firstValueWhere,
  fromEventRecurrence,
  getUnixTime,
  isAfter,
  isEmptyUser,
  isJsonArray,
  jsonEqual,
  jsonRecord,
  jsonText,
  readAttendeeFlags,
  rulesForResource,
  setDefaultCreator,
  toBookingRecurrence,
  toQueryString,
  user_group_names
} from "./chunk-E4IY4CEC.js";
import {
  LOCAL_TIMEZONE,
  addDays,
  addMinutes,
  errorMessage,
  flatten,
  format,
  getAllDayTimeRange,
  getInvalidSignalFields,
  getItemWithKeys,
  getTimeInTimezone,
  guardModelUndefinedWrites,
  i18n,
  isWithinBookableHours,
  localToTimezone,
  log,
  metadata_exports,
  onFieldChange,
  orThrow,
  sameDayInTimezone,
  setupFormTimeSync,
  startOfDay,
  startOfMinute,
  toDate,
  unique,
  users_exports
} from "./chunk-NWTPQOKH.js";
import {
  notifyError,
  notifyWarn
} from "./chunk-ICWHD4I6.js";
import {
  NavigationEnd,
  Router
} from "./chunk-U2IFAY3G.js";
import {
  Component,
  DatePipe,
  EventEmitter,
  Injectable,
  Injector,
  Output,
  computed,
  debounced,
  effect,
  first,
  firstValueFrom,
  inject,
  linkedSignal,
  map,
  resource,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-BKC3Q4R6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/date-fns/endOfMinute.js
function endOfMinute(date, options) {
  const _date = toDate(date, options?.in);
  _date.setSeconds(59, 999);
  return _date;
}

// libs/assets/src/lib/asset-state.service.ts
function assetOptionsMatch(a, b) {
  const keys = Array.from(/* @__PURE__ */ new Set([
    ...Object.keys(a),
    ...Object.keys(b)
  ]));
  return keys.every((key) => Object.is(a[key], b[key]));
}
var AssetStateService = class _AssetStateService {
  constructor() {
    this._org = inject(OrganisationService);
    this._settings_service = inject(SettingsService);
    this._injector = inject(Injector);
    this._options = signal(
      { date: Date.now() },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._search = signal(
      "",
      ...ngDevMode ? [{ debugName: "_search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._category = signal(
      [],
      ...ngDevMode ? [{ debugName: "_category" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._rules = signal(
      [],
      ...ngDevMode ? [{ debugName: "_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._available_groups = signal(
      [],
      ...ngDevMode ? [{ debugName: "_available_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._category_list = signal(
      [],
      ...ngDevMode ? [{ debugName: "_category_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._settings = signal(
      {},
      ...ngDevMode ? [{ debugName: "_settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_requested = false;
    this._network_consumed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_network_consumed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._category_list_request = null;
    this._options_debounced = debounced(this._options, 300, {
      injector: this._injector,
      equal: assetOptionsMatch
    });
    this._requests_ready = computed(
      () => {
        const building = this._org.active_building();
        const overrides = this._settings_service.overrides();
        return this._network_consumed() && this._assetsEnabled() && this._org.initialised() && !!building?.id && overrides.length >= (this._org.settings?.length || 0) + 2;
      },
      ...ngDevMode ? [{ debugName: "_requests_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._building_id = computed(
      () => this._requests_ready() ? this._org.active_building()?.id || "" : "",
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load_params = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_load_params" } : (
      /* istanbul ignore next */
      {}
    )), {
      source: () => ({
        building_id: this._building_id(),
        pending: this._options_debounced.isLoading(),
        options: this._options_debounced.value()
      }),
      computation: ({ building_id, pending, options }, previous) => {
        if (!building_id || !options)
          return void 0;
        if (pending)
          return previous?.value;
        const { zone, zone_id, date, duration, ignore } = options;
        return {
          building_id,
          zone: zone || zone_id || building_id,
          date,
          duration,
          ignore
        };
      },
      equal: jsonEqual
    }));
    this.search = this._search.asReadonly();
    this.category = this._category.asReadonly();
    this.options = this._options.asReadonly();
    this.loading = this._loading.asReadonly();
    this.rules = computed(
      () => {
        this._requestNetwork();
        return this._rules();
      },
      ...ngDevMode ? [{ debugName: "rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.available_groups = computed(
      () => {
        this._requestNetwork();
        return this._available_groups();
      },
      ...ngDevMode ? [{ debugName: "available_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.category_list = computed(
      () => {
        this._requestNetwork();
        return this._category_list();
      },
      ...ngDevMode ? [{ debugName: "category_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.visible_category_ids = computed(
      () => this._category_list().map((item) => item.id),
      ...ngDevMode ? [{ debugName: "visible_category_ids" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filtered_assets = computed(
      () => {
        this._requestNetwork();
        const search = this._search().toLowerCase();
        const category = this._category();
        const visible_categories = this.visible_category_ids();
        const assets = this._available_groups();
        const rules = this._rules();
        const { date, duration, resources } = this._options();
        const event = new CalendarEvent({ date, duration, resources });
        return assets.filter((_) => _.assets?.length && visible_categories.includes(_.category_id) && (!category.length || category.includes(_.category_id)) && ((_.name || "").toLowerCase().includes(search) || (_.description || "").toLowerCase().includes(search)) && assetAvailable(_, rules, event));
      },
      ...ngDevMode ? [{ debugName: "filtered_assets" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.settings = computed(
      () => {
        this._requestNetwork();
        return this._settings();
      },
      ...ngDevMode ? [{ debugName: "settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled_rooms = computed(
      () => {
        this._requestNetwork();
        return this._settings().disabled_rooms || [];
      },
      ...ngDevMode ? [{ debugName: "disabled_rooms" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect((onCleanup) => {
      const params = this._load_params();
      if (!params)
        return;
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      untracked(() => {
        this._loadRules(params.zone, controller.signal);
        this._loadAvailableGroups(params, controller.signal);
      });
    });
    effect((onCleanup) => {
      const building_id = this._building_id();
      if (!building_id)
        return;
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      untracked(() => {
        this._loadSettings(building_id, controller.signal);
        this._loadCategories();
      });
    });
    effect(() => {
      const visible_ids = this.visible_category_ids();
      const selected_categories = this._category();
      const valid_categories = selected_categories.filter((item) => visible_ids.includes(item));
      if (valid_categories.length !== selected_categories.length) {
        this._category.set(valid_categories);
      }
    });
  }
  _requestNetwork() {
    if (this._network_requested)
      return;
    this._network_requested = true;
    queueMicrotask(() => this._network_consumed.set(true));
  }
  _assetsEnabled() {
    return this._settings_service.get("app.has_assets") !== false;
  }
  setSearch(value) {
    this._search.set(`${value}`);
  }
  toggleCategory(value) {
    const categories = untracked(this._category);
    if (categories.includes(value)) {
      this._category.set(categories.filter((_) => _ !== value));
    } else {
      this._category.set([...categories, value]);
    }
  }
  getOptions() {
    return this._options();
  }
  setOptions(options) {
    const current = untracked(this._options);
    const next = __spreadValues(__spreadValues({}, current), options);
    if (assetOptionsMatch(current, next)) {
      return;
    }
    this._options.set(next);
  }
  _appendLoading(value) {
    this._loading.set(this._loading() + value);
  }
  _removeLoading(value) {
    this._loading.set(this._loading().split(value).join(""));
  }
  /** Load the asset rules of the zone. The rules are cached per zone */
  async _loadRules(zone_id, signal2) {
    this._appendLoading("[Rules]");
    const rules = await getAssetRulesForZone(zone_id);
    this._removeLoading("[Rules]");
    if (!signal2.aborted)
      this._rules.set(rules);
  }
  /** Load the asset groups that are free for the period. `signal` aborts it */
  async _loadAvailableGroups({ zone, date, duration, ignore }, signal2) {
    const query = {
      zones: zone,
      period_start: getUnixTime(startOfMinute(date)),
      period_end: getUnixTime(endOfMinute(addMinutes(date, duration || 30))),
      type: "asset-request",
      rejected: false
    };
    this._appendLoading("[Availability]");
    const list = await queryGroupAvailability(query, ignore, {
      signal: signal2
    }).catch((e) => {
      if (!signal2.aborted)
        console.error(e);
      return [];
    });
    this._removeLoading("[Availability]");
    if (signal2.aborted)
      return;
    const sorted_list = list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    this._available_groups.set(sorted_list);
  }
  async _loadCategories() {
    if (this._category_list_request)
      return this._category_list_request;
    this._category_list_request = queryAssetCategories().then((categories) => {
      this._category_list.set([...categories.data].sort((a, b) => (a.name || "").localeCompare(b.name || "")).filter((c) => !c.hidden));
      return categories;
    }).finally(() => this._category_list_request = null);
    return this._category_list_request;
  }
  /** Load the asset settings of the building. `signal` aborts it */
  async _loadSettings(building_id, signal2) {
    const settings = await metadata_exports.show({ id: building_id, name: "assets-settings" }, { signal: signal2 }).then(orThrow).then((data) => data["assets-settings"]).then((metadata) => jsonRecord(metadata?.details)).catch(() => ({}));
    if (!signal2.aborted)
      this._settings.set(settings);
  }
  static {
    this.\u0275fac = function AssetStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AssetStateService, factory: _AssetStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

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
  const [first2, second] = list;
  return typeof first2 === "number" && typeof second === "number" ? [first2, second] : fallback;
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

// libs/payments/src/lib/payment-line-items.ts
var PAYABLE_BOOKING_TYPES = {
  desk: "desk",
  parking: "parking",
  locker: "locker",
  room: "room"
};
function bookingLineItems(booking) {
  const resource_type = PAYABLE_BOOKING_TYPES[booking.type];
  if (!resource_type)
    return [];
  return booking.resources.filter((resource2) => !!resource2?.id).map((resource2) => ({
    resource_type,
    resource_id: resource2.id,
    zone_id: resource2.zone_id,
    name: resource2.name || resource2.id,
    start: Math.floor(booking.date / 1e3),
    duration: booking.duration,
    quantity: 1
  }));
}
function cateringLineItems(orders, zone_id) {
  return orders.flatMap((order) => order.items.filter((item) => item.quantity > 0).map((item) => ({
    resource_type: "catering",
    resource_id: item.id,
    zone_id,
    name: item.name,
    quantity: item.quantity,
    option_ids: item.option_list.map((option) => option.id)
  })));
}

// libs/events/src/lib/calendar.service.ts
var CalendarService = class _CalendarService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._calendars = signal(
      [],
      ...ngDevMode ? [{ debugName: "_calendars" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._calendars_request = null;
    this.calendar_list = this._calendars.asReadonly();
    this.query = () => queryCalendars();
    this.freeBusy = (q) => querySpaceFreeBusy(q, this._org);
    this.availability = (q) => queryCalendarAvailability(q);
    this._waitForOrg();
  }
  async init() {
    if (this._settings.get("app.events.use_bookings"))
      return;
    this._initialised.next(true);
  }
  get calendars() {
    return this._calendars();
  }
  async loadCalendars() {
    if (this._calendars().length)
      return;
    this._calendars_request = this._calendars_request || queryCalendars().then((list) => this._calendars.set(list)).catch((error) => {
      log("CalendarService", "Failed to load calendars", error, "warn");
    }).finally(() => this._calendars_request = null);
    await this._calendars_request;
  }
  _waitForOrg() {
    const check = () => {
      if (this._org.initialised())
        return this.init();
      this.timeout("init", check, 100);
    };
    check();
  }
  static {
    this.\u0275fac = function CalendarService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CalendarService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CalendarService, factory: _CalendarService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CalendarService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/events/src/lib/event-form.ts
function withAttendeeFlags(attendees, flags) {
  if (!flags)
    return attendees;
  return attendees.map((user) => {
    const stored = flags[(user.email || "").toLowerCase()];
    if (!stored)
      return user;
    return new User(__spreadProps(__spreadValues({}, user), {
      extension_data: __spreadValues(__spreadValues({}, user.extension_data), readAttendeeFlags(stored))
    }));
  });
}
function attendeeFlagsFrom(attendees) {
  const flags = {};
  for (const attendee of attendees || []) {
    const email = (attendee.email || "").toLowerCase();
    if (!email)
      continue;
    const entry = readAttendeeFlags(attendee.extension_data || {});
    if (Object.keys(entry).length)
      flags[email] = entry;
  }
  return flags;
}
function eventFormValue(event = new CalendarEvent()) {
  return {
    id: event.id || "",
    ical_uid: event.ical_uid || "",
    host: event.host || event.organiser?.email || currentUser()?.email || "",
    organiser: event.organiser || { email: event.host || "" },
    creator: event.creator || currentUser()?.email || "",
    calendar: event.calendar || "",
    attendees: withAttendeeFlags(event.attendees || [], event.extension_data?.attendee_flags),
    resources: event.resources || [],
    title: event.title || "",
    body: event.body || "",
    private: event.private ?? false,
    date: event.date ?? 0,
    duration: event.duration ?? 0,
    all_day: event.all_day ?? false,
    date_end: event.date_end ?? 0,
    recurring: event.recurring ?? false,
    recurrence: event.recurrence ?? null,
    recurring_event_id: event.recurring_event_id || "",
    master: event.master ?? null,
    attachments: event.attachments ?? null,
    catering: event.extension_data?.catering || [],
    catering_notes: event.extension_data?.catering?.[0]?.notes || "",
    catering_charge_code: event.extension_data?.catering?.[0]?.charge_code || "",
    setup_time: event.setup_time || 0,
    breakdown_time: event.breakdown_time || 0,
    assets: event.extension_data?.assets || [],
    visitor_type: event.extension_data?.visitor_type ?? null,
    location: event.location || "",
    visibility: event.visibility || "normal",
    needs_space: true,
    needs_parking: event.extension_data?.needs_parking || false,
    event_type: event.extension_data?.event_type || "",
    category: event.extension_data?.category || "",
    tags: event.extension_data?.tags || [],
    update_master: false,
    system: event.system ?? null,
    attendance_type: event.extension_data?.attendance_type || "ONSITE",
    timezone: event.timezone || LOCAL_TIMEZONE,
    shared_event: event.extension_data?.shared_event || false,
    view_access: event.extension_data?.view_access || "OPEN",
    images: event.extension_data?.images || [],
    featured: event.extension_data?.featured || false,
    meeting_provider: event.meeting_provider || null
  };
}
function generateEventForm(event = new CalendarEvent(), settings, injector) {
  if (!event)
    event = new CalendarEvent();
  const lock_start_time = signal(
    !!event.id && (event.state === "started" || event.state === "in_progress"),
    ...ngDevMode ? [{ debugName: "lock_start_time" }] : (
      /* istanbul ignore next */
      []
    )
  );
  const has_id = !!event.id;
  const notes_required = () => !!(settings?.get("app.events.catering_notes_required") || settings?.value("require_catering_notes"));
  const model = signal(
    eventFormValue(event),
    ...ngDevMode ? [{ debugName: "model" }] : (
      /* istanbul ignore next */
      []
    )
  );
  guardModelUndefinedWrites(model, eventFormValue(new CalendarEvent()));
  const event_form = form(model, (p) => {
    required(p.host);
    required(p.date);
    validate(p.duration, ({ value, valueOf }) => {
      const date = valueOf(p.date);
      return date && isAfter(Date.now(), addMinutes(date, value())) ? { kind: "duration" } : void 0;
    });
    required(p.catering_notes, {
      when: ({ valueOf }) => !!valueOf(p.catering)?.length && notes_required()
    });
    disabled(p.host, { when: () => has_id });
    disabled(p.organiser, { when: () => has_id });
    disabled(p.date, { when: () => lock_start_time() });
    disabled(p.assets, {
      when: ({ valueOf }) => !valueOf(p.resources)?.length
    });
    disabled(p.duration, {
      when: ({ valueOf }) => !!valueOf(p.all_day)
    });
  }, { injector });
  onFieldChange(model, (v) => v.organiser, (organiser) => (
    // Coalesce to '' so the `host` sub-field is never removed from the
    // FieldTree (an undefined value breaks its `required`/`[formField]`).
    model.update((m) => __spreadProps(__spreadValues({}, m), {
      host: organiser?.email ?? ""
    }))
  ), injector);
  onFieldChange(model, (v) => v.resources, (resources) => model.update((m) => __spreadProps(__spreadValues({}, m), {
    system: resources?.length ? resources[0] : null
  })), injector);
  onFieldChange(model, (v) => v.date, (date) => {
    const recurrence = model().recurrence;
    if (!recurrence?.pattern)
      return;
    if (recurrence._pattern !== "custom_display" && recurrence._pattern !== "none") {
      model.update((m) => __spreadProps(__spreadValues({}, m), {
        recurrence: __spreadProps(__spreadValues({}, m.recurrence), {
          days_of_week: [new Date(date).getDay()]
        })
      }));
    }
  }, injector);
  const setCateringTime = () => {
    const value = model();
    if (!value.catering?.length || !value.date)
      return;
    const event2 = {
      date: value.all_day ? startOfDay(value.date) : value.date,
      duration: value.all_day ? 24 * 60 : value.duration
    };
    if (value.catering.every((order) => +order.event?.date === +event2.date && order.event?.duration === event2.duration))
      return;
    model.update((m) => __spreadProps(__spreadValues({}, m), {
      catering: (m.catering || []).map((order) => __spreadProps(__spreadValues({}, order), {
        event: event2
      }))
    }));
  };
  onFieldChange(model, (v) => v.catering, setCateringTime, injector);
  const time_sync = setupFormTimeSync(model, { on_time_change: setCateringTime }, injector);
  return { model, form: event_form, time_sync, lock_start_time };
}

// libs/events/src/lib/event-form-changes.ts
var IGNORED_DETAIL_FIELDS = [
  "attendees",
  "body",
  "system",
  "date_end",
  "organiser",
  "recurrence",
  "resources"
];
function normaliseEventBody(body) {
  const template = document.createElement("template");
  template.innerHTML = body || "";
  const serialise = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || "").replace(/\u200b/g, "");
    }
    if (node.nodeType !== Node.ELEMENT_NODE)
      return "";
    const element = node;
    if (element.tagName === "BR")
      return "\n";
    const content = [...element.childNodes].map(serialise).join("");
    if (element.tagName === "DIV" || element.tagName === "P") {
      return `
${content}
`;
    }
    const tag = element.tagName.toLowerCase();
    const attributes = [...element.attributes].sort((a, b) => a.name.localeCompare(b.name)).map(({ name, value }) => ` ${name}="${value}"`).join("");
    return `<${tag}${attributes}>${content}</${tag}>`;
  };
  return [...template.content.childNodes].map(serialise).join("").replace(/[ \t]+\n|\n[ \t]+/g, "\n").replace(/\n+/g, "\n").trim();
}
function attendeeEmails(value) {
  return value.attendees.map((_) => (_.email || _).toLowerCase());
}
function eventDetailsKey(value) {
  const details = Object.entries(value).filter(([key]) => !IGNORED_DETAIL_FIELDS.includes(key));
  const recurrence = value.recurrence;
  details.push(["body", normaliseEventBody(value.body)]);
  details.push(["host_email", value.organiser?.email || ""]);
  details.push([
    "recurrence",
    recurrence?.pattern && recurrence?._pattern !== "none" ? [
      recurrence.pattern,
      recurrence.interval || 1,
      [...recurrence.days_of_week || []].sort(),
      recurrence.nth_of_month || null,
      recurrence.start || null,
      recurrence.end || null,
      recurrence.occurrences || null
    ] : null
  ]);
  details.push([
    "space_ids",
    (value.resources || []).map((_) => (_.email || _.id || "").toLowerCase()).sort()
  ]);
  details.sort(([a], [b]) => a > b ? 1 : -1);
  return JSON.stringify(details);
}

// libs/events/src/lib/calendar-links.ts
function formatUTC(date) {
  const utc_date = localToTimezone(date, "UTC");
  return `${format(utc_date, "yyyyMMdd")}T${format(utc_date, "HHmmss")}Z`;
}
function formatAllDay(date) {
  return `${format(date, "yyyyMMdd")}`;
}
function escapeText(text) {
  return (text || "").replace(/\\|;|,|\n/g, (match) => {
    switch (match) {
      case "\\":
        return "\\\\";
      case ";":
        return "\\;";
      case ",":
        return "\\,";
      case "\n":
        return "\\n";
      default:
        return match;
    }
  });
}
function generateCalendarFileLink(event) {
  if (!event)
    return "data:text/calendar;charset=utf8,";
  const chunks = [];
  const description = escapeText(`${event.body || ""}${event.id ? "\n\n[ID|" + event.id + "]" : ""}`);
  const location = escapeText(`${event.location}`);
  chunks.push(["BEGIN", "VCALENDAR"]);
  chunks.push(["VERSION", "2.0"]);
  chunks.push(["BEGIN", "VEVENT"]);
  chunks.push(["UID", `${event.id || "uid-" + Date.now()}`]);
  chunks.push(["DTSTAMP", formatUTC(/* @__PURE__ */ new Date())]);
  if (event.meeting_url) {
    chunks.push(["URL", `${event.meeting_url}`]);
  }
  if (event.all_day) {
    chunks.push(["DTSTART;VALUE=DATE", formatAllDay(event.date)]);
    chunks.push(["DTEND;VALUE=DATE", formatAllDay(addDays(event.date, 1))]);
  } else {
    chunks.push(["DTSTART", formatUTC(event.date)]);
    chunks.push([
      "DTEND",
      formatUTC(addMinutes(event.date, event.duration || 60))
    ]);
  }
  chunks.push(["SUMMARY", escapeText(event.title)]);
  chunks.push(["DESCRIPTION", description]);
  chunks.push(["LOCATION", location]);
  const hostEmail = event.host || event.user_email || `no-reply@place.tech`;
  const hostName = event.organiser?.name || hostEmail.split("@")[0] || "Staff";
  chunks.push([
    "ORGANIZER",
    `CN=${escapeText(hostName)}:mailto:${hostEmail}`
  ]);
  chunks.push(["END", "VEVENT"]);
  chunks.push(["END", "VCALENDAR"]);
  const content = chunks.map(([key, value]) => `${key}:${value}`).join("\r\n");
  const url_data = encodeURIComponent(content);
  return `data:text/calendar;charset=utf8,${url_data}`;
}
function generateGoogleCalendarLink(event) {
  const fmt = event.all_day ? formatAllDay : formatUTC;
  const details = {
    action: "TEMPLATE",
    text: event.title,
    details: `${event.body || ""}${event.id ? "\n\n[ID|" + event.id + "]" : ""}`,
    location: event.location,
    trp: false,
    dates: `${fmt(event.date)}/${fmt(addMinutes(event.date, event.duration ?? 60))}`
  };
  const emails = (event.attendees || []).map((_) => _.email || _);
  const resources = ((event.resources?.length ? event.resources : null) || [event.system]).map((_) => _?.email || _);
  if (emails.length || resources.length)
    details.add = unique([...emails, ...resources]).filter((_) => !!_).join(",");
  return `https://calendar.google.com/calendar/render?${toQueryString(details)}`;
}
function dateToISO(date) {
  return `${format(date, "yyyy-MM-dd")}T${format(date, "HH:mm:ss")}`;
}
function generateMicrosoftCalendarLink(event, type = "office", _status = "free") {
  if (!event.date)
    event.date = Date.now();
  const data = {
    // path: '/calendar/deeplink/compose',
    // rru: 'addevent',
    startdt: dateToISO(event.date),
    enddt: dateToISO(addMinutes(event.date, event.duration ?? 60)),
    subject: event.title,
    body: `${event.body || ""}${event.id ? "\n\n\n[ID|" + event.id + "]" : ""}`,
    location: event.location,
    allday: event.all_day ?? false
    // availability: status,
    // freebusy: status,
  };
  if (event.all_day)
    delete data.enddt;
  const emails = (event.attendees || []).map((_) => _.email || _);
  const resources = ((event.resources?.length ? event.resources : null) || [event.system]).map((_) => _?.email || _);
  if (emails.length || resources.length)
    data.to = unique([...emails, ...resources]).filter((_) => !!_).join(",");
  return type === "office" ? `https://outlook.office.com/calendar/deeplink/compose?${toQueryString(data)}` : `https://outlook.live.com/calendar/deeplink/compose?${toQueryString(data)}`;
}

// libs/events/src/lib/event-link-modal.component.ts
var EventLinkModalComponent = class _EventLinkModalComponent {
  constructor() {
    this._event = inject(DIALOG_DATA);
    this._dialog = inject(DialogRef);
    this.outlook_link = generateMicrosoftCalendarLink(this._event);
    this.google_link = generateGoogleCalendarLink(this._event);
    this.ical_link = generateCalendarFileLink(this._event);
    this.has_actioned = signal(
      false,
      ...ngDevMode ? [{ debugName: "has_actioned" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  close() {
    if (!this.has_actioned()) {
      return notifyError("You need to select a calendar option to finish creating this booking");
    }
    this._dialog.close(true);
  }
  static {
    this.\u0275fac = function EventLinkModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EventLinkModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventLinkModalComponent, selectors: [["event-link-modal"]], decls: 28, vars: 25, consts: [[1, "w-full", "p-4", "pb-2"], [1, "relative", "flex", "flex-col", "items-center", "space-y-4", "p-4"], ["btn", "", "ripple", "", "target", "_blank", "rel", "noopener noreferer", 1, "inverse", "flex", "w-64", "items-center", "space-x-2", "rounded-sm", "p-2", "pr-4", 3, "click", "href"], ["src", "assets/icons/outlook.svg", 1, "w-6"], ["src", "assets/icons/gcal.svg", 1, "w-6"], [1, "text-xl"], ["btn", "", "ripple", "", 1, "w-64", 3, "click"], ["icon", "", "ripple", "", 1, "absolute", "top-2", "right-0", 3, "appDialogClose"]], template: function EventLinkModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275text(1);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 1)(4, "a", 2);
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_a_click_4_listener() {
          return ctx.has_actioned.set(true);
        });
        \u0275\u0275element(5, "img", 3);
        \u0275\u0275elementStart(6, "span");
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "a", 2);
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_a_click_9_listener() {
          return ctx.has_actioned.set(true);
        });
        \u0275\u0275element(10, "img", 4);
        \u0275\u0275elementStart(11, "span");
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "a", 2);
        \u0275\u0275pipe(15, "safe");
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_a_click_14_listener() {
          return ctx.has_actioned.set(true);
        });
        \u0275\u0275elementStart(16, "icon", 5);
        \u0275\u0275text(17, "download");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "span");
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "button", 6);
        \u0275\u0275listener("click", function EventLinkModalComponent_Template_button_click_21_listener() {
          return ctx.close();
        });
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "button", 7);
        \u0275\u0275pipe(25, "translate");
        \u0275\u0275elementStart(26, "icon");
        \u0275\u0275text(27, "close");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 10, "BOOKINGS.LINK_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("href", ctx.outlook_link, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 12, "BOOKINGS.LINK_OUTLOOK"));
        \u0275\u0275advance(2);
        \u0275\u0275property("href", ctx.google_link, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, "BOOKINGS.LINK_GOOGLE"));
        \u0275\u0275advance(2);
        \u0275\u0275property("href", \u0275\u0275pipeBind2(15, 16, ctx.ical_link, "url"), \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 19, "BOOKINGS.LINK_ICAL"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 21, "COMMON.CLOSE"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("appDialogClose", ctx.has_actioned());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(25, 23, "COMMON.CLOSE"));
      }
    }, dependencies: [IconComponent, DialogCloseDirective, TranslatePipe, SafePipe], styles: ["\n[_nghost-%COMP%] {\n  position: relative;\n}\n/*# sourceMappingURL=event-link-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventLinkModalComponent, [{
    type: Component,
    args: [{ selector: "event-link-modal", template: `
        <div class="w-full p-4 pb-2">
            {{ 'BOOKINGS.LINK_HEADER' | translate }}
        </div>
        <div class="relative flex flex-col items-center space-y-4 p-4">
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="outlook_link"
                target="_blank"
                rel="noopener noreferer"
                (click)="has_actioned.set(true)"
            >
                <img src="assets/icons/outlook.svg" class="w-6" />
                <span>{{ 'BOOKINGS.LINK_OUTLOOK' | translate }}</span>
            </a>
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="google_link"
                target="_blank"
                rel="noopener noreferer"
                (click)="has_actioned.set(true)"
            >
                <img src="assets/icons/gcal.svg" class="w-6" />
                <span>{{ 'BOOKINGS.LINK_GOOGLE' | translate }}</span>
            </a>
            <a
                btn
                ripple
                class="inverse flex w-64 items-center space-x-2 rounded-sm p-2 pr-4"
                [href]="ical_link | safe: 'url'"
                target="_blank"
                rel="noopener noreferer"
                (click)="has_actioned.set(true)"
            >
                <icon class="text-xl">download</icon>
                <span>{{ 'BOOKINGS.LINK_ICAL' | translate }}</span>
            </a>
            <button class="w-64" btn ripple (click)="close()">
                {{ 'COMMON.CLOSE' | translate }}
            </button>
        </div>
        <button
            [attr.aria-label]="'COMMON.CLOSE' | translate"
            icon
            ripple
            [appDialogClose]="has_actioned()"
            class="absolute top-2 right-0"
        >
            <icon>close</icon>
        </button>
    `, imports: [IconComponent, TranslatePipe, DialogCloseDirective, SafePipe], styles: ["/* angular:styles/component:css;726748c2414197d0b1210ead97f5552a150ccdc9b0475e0053e8ed5e76b597ad;/home/runner/work/user-interfaces/user-interfaces/libs/events/src/lib/event-link-modal.component.ts */\n:host {\n  position: relative;\n}\n/*# sourceMappingURL=event-link-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventLinkModalComponent, { className: "EventLinkModalComponent", filePath: "libs/events/src/lib/event-link-modal.component.ts", lineNumber: 80 });
})();

// libs/components/src/lib/recurring-clash-modal.component.ts
var _forTrack0 = ($index, $item) => $item.booking_start;
function RecurringClashModalComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 10)(1, "td", 15);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 15);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const clash_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, clash_r1.booking_start * 1e3, "EEE, MMM d, yyyy"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(6, 6, clash_r1.booking_start * 1e3, ctx_r1.time_format()), " - ", \u0275\u0275pipeBind2(7, 9, clash_r1.booking_end * 1e3, ctx_r1.time_format()), " ");
  }
}
async function openRecurringClashModal(data, dialog) {
  const ref = dialog.open(RecurringClashModalComponent, {
    data
  });
  const confirmed = ref.componentInstance.event.pipe(first((_) => _.reason === "done"), map(() => ({ reason: "done" })));
  const result = await Promise.race([
    firstValueFrom(confirmed),
    firstValueFrom(ref.closed)
  ]);
  return { reason: result?.reason ?? null };
}
var RecurringClashModalComponent = class _RecurringClashModalComponent {
  constructor() {
    this.event = new EventEmitter();
    this._data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this.time_format = inject(SettingsService).time_format_signal;
  }
  get clashes() {
    return this._data.clashes || [];
  }
  onConfirm() {
    this.event.emit({ reason: "done" });
    this._dialog_ref.close({ reason: "done" });
  }
  static {
    this.\u0275fac = function RecurringClashModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RecurringClashModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RecurringClashModalComponent, selectors: [["placeos-recurring-clash-modal"]], outputs: { event: "event" }, decls: 35, vars: 21, consts: [[1, "relative"], [1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "h-14", "w-[calc(100%-1rem)]", "min-w-[20rem]", "rounded-sm", "border-none", "p-2"], ["appDialogTitle", "", 1, "px-2", "text-xl", "font-medium"], [1, "flex", "max-h-[60vh]", "w-full", "max-w-[calc(100vw-2rem)]", "flex-col", "items-center", "space-y-4", "overflow-auto", "px-4", "py-2", "sm:max-w-md"], [1, "border-base-200", "bg-warning", "text-warning-content", "flex", "items-center", "space-x-2", "rounded-xl", "border", "p-2", "shadow-sm"], [1, "text-5xl"], [1, "border-base-300", "bg-base-100", "max-h-48", "w-full", "overflow-auto", "rounded-sm", "border"], [1, "w-full", "text-sm"], [1, "bg-base-200", "sticky", "top-0"], [1, "p-2", "text-left"], [1, "border-base-300", "border-t"], [1, "text-base-content/70", "text-center", "text-xs"], [1, "bg-base-200", "sticky", "bottom-0", "m-2", "flex", "items-center", "justify-center", "space-x-2", "rounded-sm", "border-none", "p-2"], ["btn", "", "ripple", "", "appDialogClose", "", 1, "inverse", "bg-base-100", "flex-1"], ["btn", "", "ripple", "", 1, "flex-1", 3, "click"], [1, "p-2"]], template: function RecurringClashModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "main", 3)(6, "div", 4)(7, "icon", 5);
        \u0275\u0275text(8, "warning");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 6)(13, "table", 7)(14, "thead", 8)(15, "tr")(16, "th", 9);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "th", 9);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "tbody");
        \u0275\u0275repeaterCreate(23, RecurringClashModalComponent_For_24_Template, 8, 12, "tr", 10, _forTrack0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(25, "p", 11);
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "footer", 12)(29, "button", 13);
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "button", 14);
        \u0275\u0275listener("click", function RecurringClashModalComponent_Template_button_click_32_listener() {
          return ctx.onConfirm();
        });
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "translate");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, "BOOKINGS.RECURRING_CLASHES_TITLE"), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 9, "BOOKINGS.RECURRING_CLASHES_MSG"), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 11, "FORM.DATE"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 13, "COMMON.TIME"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.clashes);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 15, "BOOKINGS.RECURRING_CLASHES_CONFIRM"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 17, "COMMON.CANCEL"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 19, "BOOKINGS.CONTINUE_BOOKING"), " ");
      }
    }, dependencies: [
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      TranslatePipe,
      DatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RecurringClashModalComponent, [{
    type: Component,
    args: [{
      selector: "placeos-recurring-clash-modal",
      template: `
        <div class="relative">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 h-14 w-[calc(100%-1rem)] min-w-[20rem] rounded-sm border-none p-2"
            >
                <h2 appDialogTitle class="px-2 text-xl font-medium">
                    {{ 'BOOKINGS.RECURRING_CLASHES_TITLE' | translate }}
                </h2>
            </header>
            <main
                class="flex max-h-[60vh] w-full max-w-[calc(100vw-2rem)] flex-col items-center space-y-4 overflow-auto px-4 py-2 sm:max-w-md"
            >
                <div
                    class="border-base-200 bg-warning text-warning-content flex items-center space-x-2 rounded-xl border p-2 shadow-sm"
                >
                    <icon class="text-5xl">warning</icon>
                    <p>
                        {{ 'BOOKINGS.RECURRING_CLASHES_MSG' | translate }}
                    </p>
                </div>
                <div
                    class="border-base-300 bg-base-100 max-h-48 w-full overflow-auto rounded-sm border"
                >
                    <table class="w-full text-sm">
                        <thead class="bg-base-200 sticky top-0">
                            <tr>
                                <th class="p-2 text-left">
                                    {{ 'FORM.DATE' | translate }}
                                </th>
                                <th class="p-2 text-left">
                                    {{ 'COMMON.TIME' | translate }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            @for (clash of clashes; track clash.booking_start) {
                                <tr class="border-base-300 border-t">
                                    <td class="p-2">
                                        {{
                                            clash.booking_start * 1000
                                                | date: 'EEE, MMM d, yyyy'
                                        }}
                                    </td>
                                    <td class="p-2">
                                        {{
                                            clash.booking_start * 1000
                                                | date: time_format()
                                        }}
                                        -
                                        {{
                                            clash.booking_end * 1000
                                                | date: time_format()
                                        }}
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
                <p class="text-base-content/70 text-center text-xs">
                    {{ 'BOOKINGS.RECURRING_CLASHES_CONFIRM' | translate }}
                </p>
            </main>
            <footer
                class="bg-base-200 sticky bottom-0 m-2 flex items-center justify-center space-x-2 rounded-sm border-none p-2"
            >
                <button
                    btn
                    ripple
                    class="inverse bg-base-100 flex-1"
                    appDialogClose
                >
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button btn ripple class="flex-1" (click)="onConfirm()">
                    {{ 'BOOKINGS.CONTINUE_BOOKING' | translate }}
                </button>
            </footer>
        </div>
    `,
      imports: [
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        TranslatePipe,
        DatePipe
      ]
    }]
  }], null, { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RecurringClashModalComponent, { className: "RecurringClashModalComponent", filePath: "libs/components/src/lib/recurring-clash-modal.component.ts", lineNumber: 128 });
})();

// libs/events/src/lib/event-save.fn.ts
function isBookingRuleset(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function bookingRulesets(details) {
  if (!isJsonArray(details))
    return [];
  const list = [];
  for (const item of details) {
    if (isBookingRuleset(item))
      list.push(item);
  }
  return list;
}
function spaceNames(spaces) {
  return spaces.map((_) => _.display_name || _.name || _.email).join(", ");
}
async function checkSpacesAvailable(spaces, date, duration, { ignore, event, book_internal }) {
  if (!spaces?.length)
    return true;
  const id_list = spaces.map((_) => _.id);
  const response = await (book_internal ? queryResourceAvailability(id_list, date, duration, ignore) : querySpaceAvailability(id_list, date, duration, eventSpaceIds(event), void 0, [event?.date, event?.duration]));
  const unavailable = spaces.filter((_, i) => !response[i]);
  if (unavailable.length) {
    throw i18n(unavailable.length > 1 ? "CALENDAR_EVENT.SPACES_UNAVAILABLE" : "CALENDAR_EVENT.SPACE_UNAVAILABLE", { spaces: spaceNames(unavailable) });
  }
  return true;
}
async function checkSpaceRules(org, spaces, { date, duration, host }, rules) {
  const building_rules = __spreadValues({}, rules);
  const buildings = await org.loadBuildingsForZones(spaces.map((space) => space.zones));
  for (const space of spaces) {
    const bld = buildings.find((b) => space.zones.includes(b.id));
    if (!bld || building_rules[bld.id])
      continue;
    const metadata = await metadata_exports.show({ id: bld.id, name: "room_booking_rules" }).then(orThrow).then((data) => data["room_booking_rules"]).catch(() => null);
    building_rules[bld.id] = bookingRulesets(metadata?.details);
  }
  const space_rules = spaces.map((space) => {
    const bld = buildings.find((b) => space.zones.includes(b.id));
    return rulesForResource({ date, duration, host, resource: space }, building_rules[bld?.id]);
  });
  const hidden = spaces.filter((_, i) => space_rules[i]?.hidden);
  if (hidden.length) {
    throw i18n("CALENDAR_EVENT.SPACE_BOOKING_RULES_HIDDEN", { spaces: spaceNames(hidden) }, hidden.length);
  }
  return true;
}
function buildingSetting(org, key, building) {
  const keys = key.split(".");
  const override_keys = keys[0] === "app" ? keys.slice(1) : keys;
  const overrides = [
    org.buildingSettings(building.id),
    org.regionSettings(building.parent_id),
    ...org.settings || []
  ];
  for (const override of overrides) {
    const value = getItemWithKeys(override_keys, override);
    if (value != null)
      return value;
  }
  return getItemWithKeys(keys, DEFAULT_SETTINGS);
}
async function checkBuildingBookableHours(org, settings, spaces, date, date_end, organiser_timezone) {
  const buildings = await org.loadBuildingsForZones(spaces.map((space) => space.zones));
  await Promise.all(buildings.map((building) => org.loadBuildingData(building)));
  const policies = buildings.length ? buildings.map((building) => ({
    hours: buildingSetting(org, "app.events.bookable_hours", building),
    timezone: building.timezone || organiser_timezone
  })) : [
    {
      hours: settings.get("app.events.bookable_hours"),
      timezone: organiser_timezone
    }
  ];
  for (const { hours, timezone } of policies) {
    if (!hours)
      continue;
    const { hours: end_hour, minutes: end_minute } = getTimeInTimezone(date_end, timezone);
    const end_minutes = end_hour * 60 + end_minute;
    const end_is_valid = end_minutes >= hours.start * 60 && end_minutes <= hours.end * 60;
    if (!isWithinBookableHours(date, hours, timezone) || !end_is_valid) {
      throw i18n("FORM.BOOKABLE_HOURS_ERROR");
    }
  }
}
async function checkRecurringClashes(event, settings, dialog) {
  if (!event.recurring) {
    return true;
  }
  const clashes = await findEventClashes(event, {
    include_clash_time: true
  });
  if (!clashes?.length) {
    return true;
  }
  const sorted_clashes = [...clashes].sort((a, b) => a.booking_start - b.booking_start);
  const event_start_unix = Math.floor(event.date / 1e3);
  const first_clash = sorted_clashes[0];
  const is_first_instance_clash = first_clash.booking_start === event_start_unix;
  if (is_first_instance_clash) {
    throw i18n("CALENDAR_EVENT.FIRST_INSTANCE_CLASH");
  }
  const allow_clashes = settings.get("app.events.allow_recurring_instance_clashes") ?? false;
  if (!allow_clashes) {
    throw i18n("CALENDAR_EVENT.RECURRING_CLASHES_NOT_ALLOWED", {
      count: clashes.length
    });
  }
  const result = await openRecurringClashModal({ clashes: sorted_clashes }, dialog);
  if (result?.reason !== "done") {
    throw "User cancelled";
  }
  return true;
}
function eventSaveQuery(event, value, spaces, options) {
  const query = event.id ? {
    system_id: event?.resources[0]?.id || event?.system?.id || spaces[0]?.id
  } : {};
  if (options.notify_new_attendees_only)
    query.notify_existing_attendees = false;
  const user_email = currentUser()?.email?.toLowerCase() || "";
  const source_calendar = event.calendar || event.host || event.creator || value.calendar || value.creator;
  const target_calendar = value.host || value.creator;
  const query_calendar = event.id ? source_calendar : target_calendar;
  const owner_fields = event.id ? [event.host, event.creator, event.calendar] : [value.host, value.creator, value.calendar];
  const is_owner = owner_fields.some((_) => _?.toLowerCase?.() === user_email);
  if ((is_owner && !options.ignore_owner || options.force_calendar) && query_calendar)
    query.calendar = query_calendar;
  return query;
}
function isPermissionError(error) {
  const api_error = error;
  const nested = api_error?.error;
  const status = api_error?.status || typeof nested === "object" && nested?.status;
  if (status === 403)
    return true;
  const message = errorMessage(error).toLowerCase();
  return /forbidden|permission|authori[sz]ed|not permitted/.test(message);
}

// libs/events/src/lib/event-form.service.ts
var BOOKING_URLS = ["book/rooms", "book/spaces", "book/meeting"];
var Tags;
(function(Tags2) {
  Tags2["Availability"] = "AVAILABILITY";
  Tags2["BookingRules"] = "BOOKING_RULES";
  Tags2["ListingRooms"] = "LIST_ROOMS";
  Tags2["PostBooking"] = "MAKING_BOOKING";
})(Tags || (Tags = {}));
var EventFormService = class _EventFormService extends AsyncHandler {
  get timezone() {
    if (multipleSpacesEnabled(this._settings)) {
      return this._model?.()?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    }
    return this._settings.get("app.events.use_building_timezone") ? this._org.building?.timezone || "" : "";
  }
  _startNetwork() {
    this._network_requested = true;
    this._network_consumed.set(true);
  }
  /**
   * Stop the space, rule and availability loads when the user leaves the
   * booking flows. Opening or loading a form starts them again. Calls that
   * wait for the loads keep them active until they resolve.
   */
  releaseNetwork() {
    this._network_consumed.set(false);
  }
  /** Keep the loads active while `work` runs */
  async _holdNetwork(work) {
    this._network_holds.update((count) => count + 1);
    try {
      return await work();
    } finally {
      this._network_holds.update((count) => count - 1);
    }
  }
  /** Load the space list again after a failure */
  reloadSpaces() {
    this._spaces_resource.reload();
  }
  loadLastSuccess() {
    const event = new CalendarEvent(JSON.parse(sessionStorage?.getItem("PLACEOS.last_modified_event") || "{}"));
    this.last_success.set(event);
    return event;
  }
  get form() {
    return this._form;
  }
  get model() {
    return this._model;
  }
  get event() {
    return this._event();
  }
  get is_multiday() {
    return this._event()?.duration > 24 * 60;
  }
  get favorite_spaces() {
    return this._settings.get(SETTING_KEYS.FAVORITE_ROOMS) || [];
  }
  get book_internal() {
    return this._settings.get("app.events.use_bookings") === true;
  }
  get lone_space() {
    return this._settings.get("app.events.no_space_resource");
  }
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._external_catering = inject(ExternalCateringService);
    this._payments = inject(PaymentsService);
    this._router = inject(Router);
    this._assets = inject(AssetStateService);
    this._calendar = inject(CalendarService);
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
    this._view = signal(
      "form",
      ...ngDevMode ? [{ debugName: "_view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._options = signal(
      {
        date: Date.now(),
        zones: []
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._filters = signal(
      {
        capacity: -1,
        features: []
      },
      ...ngDevMode ? [{ debugName: "_filters" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._event = signal(
      new CalendarEvent(),
      ...ngDevMode ? [{ debugName: "_event" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_requested = false;
    this._network_consumed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_network_consumed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_holds = signal(
      0,
      ...ngDevMode ? [{ debugName: "_network_holds" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._network_active = computed(
      () => this._network_consumed() || this._network_holds() > 0,
      ...ngDevMode ? [{ debugName: "_network_active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_requests = /* @__PURE__ */ new Map();
    this._loaded_space_lists = signal(
      {},
      ...ngDevMode ? [{ debugName: "_loaded_space_lists" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loaded_space_lists = this._loaded_space_lists.asReadonly();
    this._form_ref = generateEventForm(void 0, this._settings, this._injector);
    this._form = this._form_ref.form;
    this._model = this._form_ref.model;
    this._initial_attendees = [];
    this._initial_event_details = "";
    this._space_pipe = new SpacePipe();
    this.notify_new_attendees_only = signal(
      false,
      ...ngDevMode ? [{ debugName: "notify_new_attendees_only" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_notify_new_attendees_only = computed(
      () => {
        const model = this._model();
        if (!model.id)
          return false;
        const attendee_emails = attendeeEmails(model);
        return this._initial_attendees.every((_) => attendee_emails.includes(_)) && attendee_emails.some((_) => !this._initial_attendees.includes(_)) && eventDetailsKey(model) === this._initial_event_details;
      },
      ...ngDevMode ? [{ debugName: "can_notify_new_attendees_only" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.removeLoadingTag = (t) => this._loading.set(this._loading().replace(`[${t}]`, "").trim());
    this.addLoadingTag = (t) => t ? this._loading.set(`${this._loading().replace(`[${t}]`, "")}[${t}]`.trim()) : "";
    this._overflow = (id = "") => id ? this._settings.get(`app.events.overflow.${id}`) || {} : {
      setup: this._settings.get(`app.events.setup`) || 0,
      breakdown: this._settings.get(`app.events.breakdown`) || 0
    };
    this._host = (host, space) => this._settings.get("app.events.force_host") || (this._settings.get("app.events.room_as_host") ? space : "") || host;
    this._requests_ready = computed(
      () => {
        const region = this._org.active_region();
        const building = this._org.active_building();
        const overrides = this._settings.overrides();
        const required_overrides = (this._org.settings?.length || 0) + 2;
        return this._org.initialised() && (!this._org.regions.length || !!region?.id) && !!building?.id && overrides.length >= required_overrides;
      },
      ...ngDevMode ? [{ debugName: "_requests_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._loading.asReadonly();
    this.view = this._view.asReadonly();
    this.options = this._options.asReadonly();
    this.filters = this._filters.asReadonly();
    this.last_success = signal(
      null,
      ...ngDevMode ? [{ debugName: "last_success" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._building_ids = computed(() => this._org.building_list().map((bld) => bld.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_building_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._booking_rules_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => {
        if (!this._network_active() || !this._requests_ready()) {
          return void 0;
        }
        const ids = this._building_ids();
        return ids.length ? ids : void 0;
      },
      loader: ({ params: ids, abortSignal }) => {
        this.addLoadingTag(Tags.BookingRules);
        return Promise.all(ids.map((id) => metadata_exports.show({ id, name: "room_booking_rules" }, { signal: abortSignal }).then(orThrow).then((data) => data["room_booking_rules"]).then((_) => ({
          id,
          details: bookingRulesets(_?.details)
        })).catch(() => ({ id, details: [] })))).then((building_rules) => {
          const mapping = {};
          for (const rules of building_rules) {
            mapping[rules.id] = rules.details;
          }
          return mapping;
        }).finally(() => this.removeLoadingTag(Tags.BookingRules));
      }
    }));
    this.booking_rules = computed(
      () => {
        return this._booking_rules_resource.value() ?? {};
      },
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_zone = computed(
      () => {
        const zone = this._settings.get("app.use_region") ? this._org.active_region() : this._org.active_building();
        return zone?.id || "";
      },
      ...ngDevMode ? [{ debugName: "_space_zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_zone_debounced = debounced(this._space_zone, 300, {
      injector: this._injector,
      equal: Object.is
    });
    this._spaces_failed = signal(
      false,
      ...ngDevMode ? [{ debugName: "_spaces_failed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.spaces_load_failed = this._spaces_failed.asReadonly();
    this._spaces_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._network_active() && this._requests_ready() ? this._space_zone_debounced.value() || void 0 : void 0,
      loader: ({ params: zone_id }) => {
        this.addLoadingTag(Tags.ListingRooms);
        return this._requestSpaces(zone_id).then((list) => {
          const spaces = list.filter((_) => _.bookable && _.email && !_.room_booking_url);
          this._loaded_space_lists.update((loaded) => __spreadProps(__spreadValues({}, loaded), {
            [zone_id]: spaces
          }));
          this._spaces_failed.set(false);
          return { zone_id, spaces };
        }).catch(() => {
          this._spaces_failed.set(true);
          return null;
        }).finally(() => this.removeLoadingTag(Tags.ListingRooms));
      }
    }));
    this.loaded_space_zone = computed(
      () => this._spaces_resource.value()?.zone_id || "",
      ...ngDevMode ? [{ debugName: "loaded_space_zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.spaces = computed(
      () => {
        return this._spaces_resource.value()?.spaces ?? [];
      },
      ...ngDevMode ? [{ debugName: "spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = computed(
      () => unique(flatten(this.spaces().map((_) => _.features))),
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._room_alerts_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_room_alerts_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._network_active() && this._requests_ready() ? this._org.organisation?.id || void 0 : void 0,
      loader: ({ params: id, abortSignal }) => metadata_exports.show({ id, name: "room_alerts" }, { signal: abortSignal }).then(orThrow).then((data) => data["room_alerts"]).then((r) => r.details).catch(() => ({}))
    }));
    this.room_alerts = computed(
      () => {
        return this._room_alerts_resource.value() ?? {};
      },
      ...ngDevMode ? [{ debugName: "room_alerts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filtered_spaces = computed(
      () => {
        if (!this._org.initialised())
          return [];
        let list = this.spaces();
        if (!list.length)
          return list;
        const filters = this._filters();
        let zones = this._options().zones;
        if (!zones?.length) {
          zones = this._settings.get("app.use_region") ? [this._org.region.id] : [this._org.building.id];
        }
        if (zones.length) {
          list = list.filter((space) => zones.find((id) => space.zones.includes(id)));
        }
        if (filters.show_fav) {
          list = list.filter(({ id }) => this.favorite_spaces.includes(id));
        }
        if (filters.capacity > 0) {
          const max = filters.capacity_max > 0 ? filters.capacity_max : Infinity;
          list = list.filter(({ capacity }) => capacity < 0 || capacity >= filters.capacity && capacity <= max);
        }
        if (filters.features) {
          list = list.filter(({ features }) => filters.features.every((f) => features.includes(f)));
        }
        return list.sort((a, b) => {
          const cap_diff = (a.capacity || 0) - (b.capacity || 0);
          if (cap_diff !== 0)
            return cap_diff;
          return (a.display_name || a.name).localeCompare(b.display_name || b.name);
        });
      },
      ...ngDevMode ? [{ debugName: "filtered_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._available_params = computed(() => ({
      spaces: this.filtered_spaces(),
      rules: this.booking_rules(),
      // Booking rules can depend on the current user's groups
      groups: user_group_names(),
      event: this._event(),
      options: this._options()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_available_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: (a, b) => a.event === b.event && a.spaces.length === b.spaces.length && a.spaces.every((space, i) => space === b.spaces[i]) && jsonEqual([a.rules, a.groups, a.options], [b.rules, b.groups, b.options]) }));
    this._available_params_debounced = debounced(this._available_params, 300, { injector: this._injector, equal: Object.is });
    this._available_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_available_resource" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => {
        if (!this._network_active() || !this._requests_ready()) {
          return void 0;
        }
        if (this._spaces_resource.isLoading() || this._booking_rules_resource.isLoading()) {
          return void 0;
        }
        return this._available_params_debounced.value();
      },
      loader: ({ params: { spaces, rules, event, options }, abortSignal }) => {
        if (!spaces.length)
          return Promise.resolve([]);
        this.addLoadingTag(Tags.Availability);
        return this._computeAvailableSpaces(spaces, rules, event, options, abortSignal).catch(() => []).finally(() => this.removeLoadingTag(Tags.Availability));
      }
    }));
    this.available_spaces = computed(
      () => {
        return this._available_resource.value() ?? [];
      },
      ...ngDevMode ? [{ debugName: "available_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unavailable_resources = computed(
      () => {
        if (this.loading() || this._spaces_failed())
          return [];
        const filtered = new Set(this.filtered_spaces().map(({ id }) => id));
        const available = new Set(this.available_spaces().map(({ id }) => id));
        return (this._model().resources || []).filter(({ id }) => filtered.has(id) && !available.has(id));
      },
      ...ngDevMode ? [{ debugName: "unavailable_resources" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_pipe.org = this._org;
    effect(() => {
      const overrides = this._settings.overrides();
      if (overrides?.length)
        this._applyDurationSettings();
    });
    this.init();
  }
  async init() {
    await currentUserLoaded();
    setDefaultCreator(currentUser());
    onFieldChange(this._model, (v) => v.date, (date) => this.setOptions({ date }), this._injector);
    onFieldChange(this._model, (v) => v.duration, (duration) => this.setOptions({ duration }), this._injector);
    onFieldChange(this._model, (v) => v.all_day, (all_day) => this.setOptions({ all_day }), this._injector);
    this.subscription("router.events", this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd && !BOOKING_URLS.some((_) => event.url.includes(_))) {
        this.clearForm();
      }
    }));
    const previous = {};
    effect(() => {
      const { date: raw_date, duration: raw_duration } = this._model();
      if (raw_date && raw_date !== previous["date"] || raw_duration && raw_duration !== previous["duration"]) {
        this._assets.setOptions({
          date: raw_date,
          duration: raw_duration
        });
        previous["date"] = raw_date;
        previous["duration"] = raw_duration;
      }
      this.storeForm();
    }, { injector: this._injector });
    this.loadLastSuccess();
  }
  /** Push the current building's duration and bookable-hours settings into the time sync. */
  _applyDurationSettings() {
    const handle = this._form_ref.time_sync;
    const period = this._settings.get("app.events.all_day_period");
    handle?.updateOptions({
      min_duration: this._settings.get("app.events.min_duration") ?? 30,
      max_duration: this._settings.get("app.events.max_duration") ?? 0,
      default_duration: this._settings.get("app.events.default_duration") ?? 60,
      custom_duration_options: this._settings.get("app.events.custom_duration_options") ?? [],
      bookable_hours: this._settings.get("app.events.bookable_hours") ?? null,
      timezone: this.timezone,
      all_day_start: period?.start,
      all_day_end: period?.end
    });
  }
  _allDayTimeRange(date, timezone = this.timezone) {
    const period = this._settings.get("app.events.all_day_period");
    return getAllDayTimeRange(date, timezone, period?.start, period?.end);
  }
  /** Resolve the bookable space list for the given zone */
  _requestSpaces(zone_id) {
    if (!zone_id)
      return Promise.resolve([]);
    const existing = this._space_requests.get(zone_id);
    if (existing)
      return existing;
    const request = new Promise((resolve, reject) => {
      requestSpacesForZone(zone_id).subscribe({
        next: (list) => resolve(list || []),
        error: (e) => reject(e)
      });
    }).finally(() => this._space_requests.delete(zone_id));
    this._space_requests.set(zone_id, request);
    return request;
  }
  /** Availability of the spaces `ids`. `signal` aborts the request */
  _queryAvailability(ids, date, duration, ignore, event, signal2) {
    return this.book_internal ? queryResourceAvailability(ids, date, duration, ignore[0], void 0, { signal: signal2 }) : querySpaceAvailability(ids, date, duration, ignore, void 0, [event?.date, event?.duration], { signal: signal2 });
  }
  /** Filter the given spaces down to those available for the selection */
  async _computeAvailableSpaces(spaces, rules, event, { date, duration, all_day }, signal2) {
    const period = all_day ? this._allDayTimeRange(date) : { date, duration };
    spaces = filterResourcesFromRules(spaces, {
      date: period.date,
      duration: period.duration,
      resource: null,
      host: currentUser()
    }, rules[this._org.building?.id] || []);
    const ignore = eventSpaceIds(event);
    const availability = await this._queryAvailability(spaces.map(({ id }) => id), period.date || 60, period.duration || 60, ignore, event, signal2);
    let list = spaces.filter((_, i) => availability[i]);
    list = filterResourcesFromRules(list, {
      date: period.date,
      duration: period.duration,
      resource: null,
      host: currentUser()
    }, rules[this._org.building?.id] || []);
    return list;
  }
  /** Resolve once the given resource has finished loading */
  _whenSettled(ref) {
    return firstValueWhere(ref.isLoading, (loading) => !loading, this._injector);
  }
  /** Resolve with the spaces available to book once the list has loaded */
  async listAvailableSpaces() {
    this._startNetwork();
    return this._holdNetwork(async () => {
      await this._whenSettled(this._available_resource);
      return this.available_spaces();
    });
  }
  setView(value) {
    this.timeout("set_view", () => this._view.set(value), 50);
  }
  setFilters(filters) {
    this._filters.set(__spreadValues(__spreadValues({}, this._filters()), filters));
  }
  setOptions(options) {
    this._options.set(__spreadValues(__spreadValues({}, this._options()), options));
  }
  newForm(event = new CalendarEvent()) {
    this._resetForm(event, true);
  }
  /**
   * Reset the form to `event`. Set `start_network` to start the space, rule
   * and availability loads. When the user is not loaded, the reset waits
   * for the user and keeps the same choice.
   */
  _resetForm(event, start_network) {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this._resetForm(event, start_network));
      return;
    }
    if (start_network)
      this._startNetwork();
    this._calendar.loadCalendars();
    this._loading.set("");
    const lock_start_time = !!event.id && (event.state === "started" || event.state === "in_progress");
    this._form_ref.lock_start_time.set(lock_start_time);
    const value = eventFormValue(event);
    this.notify_new_attendees_only.set(false);
    value.assets = (event.extension_data.assets || []).map((_) => new AssetRequest(__spreadProps(__spreadValues({}, _), { event })));
    this._model.set(value);
    this._form().reset();
    this._applyDurationSettings();
    this._setInitialEvent(this._model());
    this._event.set(event.id ? event : new CalendarEvent());
    if (!event.id) {
      sessionStorage.removeItem("PLACEOS.event");
      return;
    }
    sessionStorage.setItem("PLACEOS.event", JSON.stringify(event?.toJSON() || {}));
  }
  /**
   * Start a new form with the given values set. The values are saved at
   * once, so `loadForm` restores them when the form page loads. Use this to
   * open the form from another page with a field already filled in.
   */
  newFormWith(values) {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.newFormWith(values));
      return;
    }
    this.newForm();
    this._model.update((m) => __spreadValues(__spreadValues({}, m), values));
    sessionStorage.setItem("PLACEOS.event_form", JSON.stringify(this._model()));
  }
  resetForm() {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.resetForm());
      return;
    }
    this._model.set(eventFormValue(this._event() || new CalendarEvent()));
    this._form().reset();
  }
  storeForm() {
    this.timeout("store", () => {
      sessionStorage.setItem("PLACEOS.event_form", JSON.stringify(this._model() || {}));
    });
  }
  loadForm() {
    if (!currentUserIsLoaded()) {
      currentUserLoaded().then(() => this.loadForm());
      return;
    }
    this._startNetwork();
    this._calendar.loadCalendars();
    const event_data = JSON.parse(sessionStorage.getItem("PLACEOS.event") || "{}");
    const event = new CalendarEvent(event_data);
    this._event.set(event);
    const initial_value = eventFormValue(event);
    initial_value.assets = (event.extension_data.assets || []).map((_) => new AssetRequest(__spreadProps(__spreadValues({}, _), { event })));
    this._setInitialEvent(initial_value);
    this.notify_new_attendees_only.set(false);
    const form_data = JSON.parse(sessionStorage.getItem("PLACEOS.event_form") || "{}");
    this._model.update((m) => __spreadValues(__spreadValues(__spreadValues({}, m), initial_value), form_data));
  }
  /**
   * Reset the form and its stored state. This does not start the loads: a
   * flow can clear the form while the user leaves it.
   */
  clearForm() {
    sessionStorage.removeItem("PLACEOS.event");
    sessionStorage.removeItem("PLACEOS.event_form");
    this._resetForm(new CalendarEvent(), false);
  }
  openEventLinkModal(force = false) {
    this._form().markAsTouched();
    if (!this._form().valid() && !force)
      return;
    const event = new CalendarEvent(__spreadProps(__spreadValues({}, this._model()), {
      assets: []
    }));
    const ref = this._dialog.open(EventLinkModalComponent, { data: event });
    ref.closed.subscribe((d) => d ? this._router.navigate(["/"]) : "");
  }
  cancelPostForm() {
  }
  async postForm(force = false, ignore_space_check = [], ignore_owner = false, force_calendar = false) {
    await currentUserLoaded();
    const notify_new_attendees_only = this.notify_new_attendees_only() && this.can_notify_new_attendees_only();
    if (isEmptyUser({ email: this._model().host })) {
      this._model.update((m) => __spreadProps(__spreadValues({}, m), { host: currentUser().email }));
    }
    if (isEmptyUser({ email: this._model().creator })) {
      this._model.update((m) => __spreadProps(__spreadValues({}, m), { creator: currentUser().email }));
    }
    this._form().markAsTouched();
    if (this._form().invalid() && !force) {
      throw i18n("FORM.INVALID_FIELDS", {
        field_list: getInvalidSignalFields(this._form, this._model).join(", ")
      });
    }
    const on_error = (e) => {
      this.removeLoadingTag(Tags.PostBooking);
      throw e;
    };
    this.addLoadingTag(Tags.PostBooking);
    let payment = null;
    try {
      const event = this._event();
      const space_list = this._model().resources || [];
      let spaces = space_list.filter((_) => !ignore_space_check.includes(_.id));
      const recurr = this._model().recurrence;
      const raw_value = this._model();
      this._model.update((m) => __spreadProps(__spreadValues({}, m), {
        recurring: recurr?._pattern && recurr?._pattern !== "none"
      }));
      if (!this._model().recurring) {
        this._model.update((m) => __spreadProps(__spreadValues({}, m), { recurrence: null }));
      }
      const changed_spaces = spaces.filter((_) => !event.resources.find((s) => s.id === _.id));
      const resources_changed = !!changed_spaces.length || event.resources.some((space) => !spaces.some((_) => _.id === space.id));
      const ignored_emails = ignore_space_check.map((_) => _.toLowerCase());
      const isIgnored = (space) => ignored_emails.includes(space.email?.toLowerCase());
      const rooms = spaces.filter((_) => !isIgnored(_));
      const organiser_timezone = await this._organiserTimezone(rooms.length ? rooms : spaces, raw_value.timezone);
      const has_date_changed = !event.id || event.date !== raw_value.date;
      const all_day_date = has_date_changed ? sameDayInTimezone(raw_value.date, this.timezone, organiser_timezone) : raw_value.date;
      const all_day_period = raw_value.all_day ? this._allDayTimeRange(all_day_date, organiser_timezone) : {
        date: raw_value.date,
        duration: raw_value.duration,
        date_end: raw_value.date_end
      };
      const has_time_changed = !event.id || event.date !== raw_value.date || event.duration !== raw_value.duration;
      this._model.update((m) => __spreadProps(__spreadValues({}, m), {
        timezone: organiser_timezone
      }));
      await this._checkBuildingBookableHours(spaces, all_day_period.date, all_day_period.date_end || all_day_period.date + all_day_period.duration * 60 * 1e3, organiser_timezone);
      if (spaces.length && (has_time_changed || resources_changed)) {
        const date = raw_value.all_day ? all_day_period.date : raw_value.date;
        const duration = raw_value.all_day ? all_day_period.duration : raw_value.duration;
        const availability_candidates = (has_time_changed ? spaces : changed_spaces).filter((_) => !isIgnored(_));
        if (availability_candidates.length) {
          const availability_spaces = await Promise.all(availability_candidates.map((space) => this._space_pipe.transform(space.email)));
          await this._checkResourcesAvailable(availability_spaces, date, duration, event.ical_uid || event.id || "").catch(on_error);
        }
        await this._checkResourceRules(spaces, date, duration, this._host(this._model().host, spaces[0]?.email)).catch(on_error);
      } else if (!space_list.length && this.lone_space) {
        spaces = [await this._space_pipe.transform(this.lone_space)];
        this._model.update((m) => __spreadProps(__spreadValues({}, m), { resources: spaces }));
      }
      if (this._model().recurring && spaces.length) {
        await this._checkRecurringClashes(new CalendarEvent(__spreadProps(__spreadValues({}, this._model()), {
          date: all_day_period.date,
          duration: all_day_period.duration,
          date_end: all_day_period.date_end,
          resources: spaces
        }))).catch(on_error);
      }
      const valid_attendee = (user) => !isEmptyUser(user) && !!user.email.split("@")[0].trim();
      this._model.update((m) => {
        const organiser = valid_attendee(m.organiser) ? m.organiser : m.host === currentUser().email ? currentUser() : new User({ email: m.host });
        return __spreadProps(__spreadValues({}, m), {
          organiser,
          attendees: unique([...m.attendees, organiser].filter(valid_attendee), "email")
        });
      });
      if (!spaces.length && this._model().attendees.find((_) => _.is_external)) {
        this.removeLoadingTag(Tags.PostBooking);
        throw i18n("CALENDAR_EVENT.SPACE_EXTERNALS_ERROR");
      }
      const { setup, breakdown } = this._overflowTimes(spaces);
      this._model.update((m) => __spreadProps(__spreadValues({}, m), {
        setup_time: setup,
        breakdown_time: breakdown
      }));
      for (const order of this._model().catering || []) {
        order.notes = this._model().catering_notes;
        order.charge_code = this._model().catering_charge_code;
      }
      const query = eventSaveQuery(event, raw_value, spaces, {
        notify_new_attendees_only,
        ignore_owner,
        force_calendar
      });
      const processed_assets = (this._model().assets || []).map((_) => new AssetRequest(_).toJSON());
      const host = this._host(this._model().host, spaces[0]?.email);
      const ext = {
        department: this._model().organiser?.department || currentUser()?.department
      };
      if (this._model().host !== host)
        ext.host_override = this._model().host;
      const attendee_flags = attendeeFlagsFrom(this._model().attendees);
      if (Object.keys(attendee_flags).length)
        ext.attendee_flags = attendee_flags;
      const value = this._model();
      const charged_rooms = spaces.filter((_) => !isIgnored(_));
      if (!event.id) {
        payment = await this._takePayment(charged_rooms, all_day_period);
      }
      const payment_id = payment?.id || event.extension_data?.payment_id;
      if (payment_id)
        ext.payment_id = payment_id;
      let created_event = await this._performBooking(new CalendarEvent(__spreadProps(__spreadValues({}, this._model()), {
        date: all_day_period.date,
        duration: all_day_period.duration,
        date_end: all_day_period.date_end,
        old_system: event?.system,
        system: null,
        host,
        title: this._model().title || "Space Booking",
        attendees: this._model().attendees.map((_) => {
          const v = __spreadValues({}, _);
          delete v.visit_expected;
          delete v.extension_data;
          return v;
        }),
        assets: processed_assets,
        extension_data: ext
      })), query).catch(on_error);
      const date_end = all_day_period.date_end || all_day_period.date + all_day_period.duration * 60 * 1e3;
      const saved_resources = created_event.resources || [];
      const resolved_resources = this._resolveResourceResponses(space_list, saved_resources);
      const failed_resources = resolved_resources.filter((_) => _.response_status === "declined");
      const booked_resources = resolved_resources.filter((_) => _.response_status !== "declined");
      spaces = booked_resources;
      created_event = new CalendarEvent(__spreadProps(__spreadValues({}, created_event), {
        event_start: Math.floor(all_day_period.date / 1e3),
        event_end: Math.floor(date_end / 1e3),
        date: all_day_period.date,
        duration: all_day_period.duration,
        date_end,
        resources: booked_resources
      }));
      const charged_responses = this._resolveResourceResponses(charged_rooms, saved_resources);
      const declined_ids = charged_responses.filter((_) => _.response_status === "declined").map((_) => _.id);
      const released = !!payment && charged_responses.length > 0 && declined_ids.length === charged_responses.length;
      if (payment && released) {
        const id = payment.id;
        await this._payments.cancel(payment).then(() => notifyWarn(i18n("PAYMENTS.ROOMS_DECLINED")), (e) => notifyError(i18n("PAYMENTS.RELEASE_FAILED", {
          id,
          error: errorMessage(e) || e
        })));
        payment = null;
      }
      if (failed_resources.length) {
        notifyWarn(i18n(failed_resources.length > 1 ? "CALENDAR_EVENT.SPACES_UNAVAILABLE" : "CALENDAR_EVENT.SPACE_UNAVAILABLE", { spaces: spaceNames(failed_resources) }));
      }
      const domain = (currentUser()?.email || "@").split("@")[1];
      const visitors = this._model().attendees.filter((user) => user.is_external && user.email !== event.host && !user.email.includes(domain) && user.visit_expected);
      if (visitors.length || event.id) {
        await createBookingsForEvent(created_event, "visitor", visitors).catch((e) => this._removeBookingAfterError(!event.id, created_event, false, e));
      }
      const is_new_booking = !event.id;
      if (this._model().catering?.length && !released) {
        let submit_catering = null;
        if (this._external_catering.enabled) {
          if (is_new_booking) {
            submit_catering = this._external_catering.placeOrders(created_event, this._model().catering).then((placed) => {
              const orders = placed.map(({ order, reference }) => {
                const data = typeof order.toJSON === "function" ? order.toJSON() : __spreadValues({}, order);
                return __spreadProps(__spreadValues({}, data), {
                  external_reference: reference
                });
              });
              if (!orders.length)
                return;
              return createBookingsForEvent(created_event, "catering-order", orders);
            });
          }
        } else {
          submit_catering = createBookingsForEvent(created_event, "catering-order", this._model().catering);
        }
        await submit_catering?.catch((e) => this._removeBookingAfterError(is_new_booking, created_event, false, e));
      }
      const assets = this._model().assets || event.extension_data.assets || [];
      if (assets.length) {
        try {
          const requests = await validateAssetRequestsForResource(created_event, {
            date: all_day_period.date,
            duration: all_day_period.duration,
            host: value.host,
            all_day: value.all_day,
            location_name: spaces[0]?.display_name || spaces[0]?.name || "",
            location_id: spaces[0]?.id || "",
            zones: unique([
              this._org.organisation.id,
              this._org.region?.id,
              this._org.building?.id,
              ...spaces[0]?.zones || []
            ]).filter((_) => !!_),
            reset_state: has_time_changed
          }, assets, changed_spaces.length > 0 || has_time_changed);
          if (!requests)
            throw i18n("BOOKINGS.ASSETS_INVALID_ERROR");
          await requests();
        } catch (e) {
          await this._removeBookingAfterError(!event.id, created_event, true, e);
        }
      }
      if (payment) {
        await this._payments.capture(payment, { type: "event", id: created_event.id }, declined_ids).catch((e) => notifyError(i18n("PAYMENTS.CAPTURE_FAILED", {
          error: errorMessage(e) || e
        })));
      }
      this.clearForm();
      sessionStorage.setItem("PLACEOS.last_modified_event", JSON.stringify(created_event.toJSON()));
      this.last_success.set(created_event);
      return created_event;
    } catch (e) {
      const error = payment ? await this._payments.release(payment, e) : e;
      this.removeLoadingTag(Tags.PostBooking);
      if (isPermissionError(e))
        this._clearSavedHostChange();
      throw error;
    }
  }
  /**
   * Ask the user to pay for the rooms and catering of a new event when
   * payments are enabled. Resolves `null` when the event has no price.
   * Throws when the user cancels. External catering is not charged, as the
   * driver cannot price it.
   */
  async _takePayment(rooms, period) {
    if (!this._payments.can_checkout)
      return null;
    const catering = this._external_catering.enabled ? [] : (this._model().catering || []).map((_) => new CateringOrder(_));
    const result = await this._payments.checkout({
      description: this._model().title || i18n("PAYMENTS.ROOM_BOOKING"),
      items: [
        ...bookingLineItems({
          type: "room",
          date: period.date,
          duration: period.duration,
          resources: rooms.map((room) => ({
            id: room.id,
            name: room.display_name || room.name,
            zone_id: room.level?.id
          }))
        }),
        ...cateringLineItems(catering, this._org.building?.id || "")
      ]
    });
    if (result.status === "cancelled") {
      throw i18n("PAYMENTS.PAYMENT_CANCELLED");
    }
    return result.status === "paid" ? result.payment : null;
  }
  _clearSavedHostChange() {
    const user = currentUser();
    if (!user)
      return;
    const host_data = {
      host: user.email,
      organiser: user,
      creator: user.email,
      calendar: user.email
    };
    this._model.update((m) => __spreadValues(__spreadValues({}, m), host_data));
    const saved_form = JSON.parse(sessionStorage.getItem("PLACEOS.event_form") || "{}");
    sessionStorage.setItem("PLACEOS.event_form", JSON.stringify(__spreadValues(__spreadValues({}, saved_form), host_data)));
  }
  /** Throw when any of the spaces is booked for the period. */
  _checkResourcesAvailable(spaces, date, duration, ignore) {
    return checkSpacesAvailable(spaces, date, duration, {
      ignore,
      event: this._event(),
      book_internal: this.book_internal
    });
  }
  _resolveResourceResponses(requested, saved) {
    const require_saved_resource = requested.length > 1;
    return requested.map((space) => {
      const response = saved.find((_) => _.email && _.email === space.email || _.id && _.id === space.id);
      return new Space(__spreadProps(__spreadValues({}, space), {
        response_status: response?.response_status || (response || !require_saved_resource ? space.response_status : "declined")
      }));
    });
  }
  /**
   * Timezone to save with the event. With building timezones on, the
   * building of the event's rooms decides it before the active building.
   */
  async _organiserTimezone(spaces, fallback) {
    if (spaces.length && !multipleSpacesEnabled(this._settings) && this._settings.get("app.events.use_building_timezone")) {
      const [building] = await this._org.loadBuildingsForZones(spaces.map((space) => space.zones || []));
      if (building?.timezone)
        return building.timezone;
    }
    return this.timezone || fallback;
  }
  /** Check the event instant against every selected building's local hours. */
  _checkBuildingBookableHours(spaces, date, date_end, organiser_timezone) {
    return checkBuildingBookableHours(this._org, this._settings, spaces, date, date_end, organiser_timezone);
  }
  /** Throw when the booking rules hide any of the spaces from the host. */
  async _checkResourceRules(spaces, date, duration, host) {
    const user = await this._bookingRulesHost(host);
    await this._whenSettled(this._booking_rules_resource);
    return checkSpaceRules(this._org, spaces, { date, duration, host: new User(user) }, this.booking_rules());
  }
  /**
   * The user whose groups the booking rules check. Another host is read
   * from the engine users API, because only the engine user has the
   * PlaceOS groups that the rule conditions name.
   */
  async _bookingRulesHost(host) {
    const current_user = currentUser();
    if (this._settings.get("app.events.force_current_user_for_booking_rules") === true || host === current_user.email) {
      return current_user;
    }
    return users_exports.show({ id: host }).then(orThrow).catch(() => ({ email: host, name: host }));
  }
  /** Check for clashing events in a recurring event series. */
  _checkRecurringClashes(event) {
    return checkRecurringClashes(event, this._settings, this._dialog);
  }
  /** Largest setup and breakdown times of the form, defaults and spaces. */
  _overflowTimes(spaces) {
    const default_oflow = this._overflow();
    let [setup, breakdown] = [
      this._model().setup_time || default_oflow.setup,
      this._model().breakdown_time || default_oflow.breakdown
    ];
    for (const space of spaces) {
      const overflow = this._overflow(space.id);
      setup = Math.max(overflow.setup || 0, setup);
      breakdown = Math.max(overflow.breakdown || 0, breakdown);
    }
    return { setup, breakdown };
  }
  async _performBooking(event, query) {
    this._updateVisitorList(event.attendees);
    const old_system = event.old_system?.id || event.old_system?.email || event.resources[0]?.email;
    const system_id = event.system?.id || event.system?.email || event.resources[0]?.email;
    if (old_system !== system_id) {
      const old_room = [
        old_system,
        event.old_system?.email?.toLowerCase()
      ];
      event.attendees = event.attendees.filter((_) => !old_room.includes(_.id) && !old_room.includes(_.email.toLowerCase()));
    }
    return this.book_internal ? saveBooking(newBookingFromCalendarEvent(__spreadProps(__spreadValues({}, event.toJSON()), {
      // Native recurrence needs weekday indices and millisecond dates.
      recurrence: event.recurrence,
      status: this._settings.get("app.bookings.no_approval") === true && currentUserCanApprove() ? "approved" : "tentative"
    }))).then((_) => newCalendarEventFromBooking(_)) : saveEvent(event, query);
  }
  /** Snapshot the loaded event to detect edits that only add attendees. */
  _setInitialEvent(value) {
    this._initial_attendees = attendeeEmails(value);
    this._initial_event_details = eventDetailsKey(value);
  }
  async _removeBookingAfterError(is_new, event, assets = false, e) {
    if (is_new) {
      await (event.from_bookings ? removeBooking(event.id) : removeEvent(event.id, event.resources.length ? {
        calendar: this._model().host || currentUser()?.email,
        system_id: event.resources[0].id
      } : {}));
      throw e?.status === 409 ? i18n("BOOKINGS.ASSETS_CLASH_ERROR") : i18n("CALENDAR_EVENT.ASSETS_ERROR");
    } else if (assets) {
      throw i18n("CALENDAR_EVENT.ASSETS_PARTIAL_ERROR", {
        error: errorMessage(e) || e
      });
    }
    this.removeLoadingTag(Tags.PostBooking);
    throw e;
  }
  _updateVisitorList(attendees) {
    const visitors = attendees.filter((user) => user.is_external);
    if (!visitors?.length)
      return;
    const old_visitors = this._settings.get("visitor-invitees") || [];
    const emails = visitors.map((_) => _.email.toLowerCase());
    this._settings.saveUserSetting("visitor-invitees", unique([
      ...old_visitors.filter((_) => typeof _ === "string" && !emails.includes(_.split("|")[0].toLowerCase())),
      ...visitors.map((_) => `${_.email}|${_.name}|${_.organisation}`)
    ]));
  }
  static {
    this.\u0275fac = function EventFormService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EventFormService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EventFormService, factory: _EventFormService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventFormService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  AssetStateService,
  parkingRequestStatus,
  lockerBankFromAsset,
  lockerFromAsset,
  findNearbyFeature,
  loadLockerBanksForScope,
  loadLockersForScope,
  loadLockerResources,
  bookingLineItems,
  CalendarService,
  generateCalendarFileLink,
  generateGoogleCalendarLink,
  generateMicrosoftCalendarLink,
  openRecurringClashModal,
  EventFormService
};
//# debugId=15f65132-1327-5829-ae7d-980894a4b1cf
//# sourceMappingURL=chunk-TKFMCI2P.js.map
