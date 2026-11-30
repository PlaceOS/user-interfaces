import {
  TranslatePipe
} from "./chunk-WUSUELB2.js";
import {
  LiveAnnouncer
} from "./chunk-VCWQKJEP.js";
import {
  OrganisationService
} from "./chunk-GAGHIF2X.js";
import {
  Ia,
  LocaleService,
  Ra,
  SettingsService,
  Space,
  Ua,
  addDays,
  i18n,
  predictableRandomInt
} from "./chunk-B2NKFDQH.js";
import {
  Component,
  DatePipe,
  DestroyRef,
  Directive,
  ElementRef,
  Injectable,
  Injector,
  Input,
  Pipe,
  afterNextRender,
  catchError,
  from,
  inject,
  input,
  map,
  of,
  setClassMetadata,
  shareReplay,
  signal,
  tap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵdirectiveInject,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-BEBUXNQQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/date-fns/subDays.js
function subDays(date, amount, options) {
  return addDays(date, -amount, options);
}

// libs/events/src/lib/space.pipe.ts
var MAX_CACHED_SPACES = 5e3;
var MAX_FAILED_LOOKUPS = 500;
var FAILED_LOOKUP_TTL = 30 * 1e3;
var SPACE_CACHE = /* @__PURE__ */ new Map();
var SPACE_BY_ID = /* @__PURE__ */ new Map();
var SPACE_BY_EMAIL = /* @__PURE__ */ new Map();
var SPACE_REQUESTS = /* @__PURE__ */ new Map();
var FAILED_LOOKUPS = /* @__PURE__ */ new Map();
var EMPTY_SPACE = new Space({ email: "empty.space@place.os" });
function cacheSpace(space) {
  const cache_key = space.id || space.email;
  if (!cache_key)
    return;
  if (SPACE_CACHE.has(cache_key))
    SPACE_CACHE.delete(cache_key);
  SPACE_CACHE.set(cache_key, space);
  if (space.id)
    SPACE_BY_ID.set(space.id, space);
  if (space.email)
    SPACE_BY_EMAIL.set(space.email, space);
  while (SPACE_CACHE.size > MAX_CACHED_SPACES) {
    const oldest_key = SPACE_CACHE.keys().next().value;
    if (!oldest_key)
      break;
    const oldest = SPACE_CACHE.get(oldest_key);
    SPACE_CACHE.delete(oldest_key);
    if (oldest?.id && SPACE_BY_ID.get(oldest.id) === oldest) {
      SPACE_BY_ID.delete(oldest.id);
    }
    if (oldest?.email && SPACE_BY_EMAIL.get(oldest.email) === oldest) {
      SPACE_BY_EMAIL.delete(oldest.email);
    }
  }
}
function cachedSpace(space_id) {
  return SPACE_BY_ID.get(space_id) || SPACE_BY_EMAIL.get(space_id);
}
function rememberFailedLookup(space_id) {
  FAILED_LOOKUPS.delete(space_id);
  FAILED_LOOKUPS.set(space_id, Date.now() + FAILED_LOOKUP_TTL);
  while (FAILED_LOOKUPS.size > MAX_FAILED_LOOKUPS) {
    const oldest_id = FAILED_LOOKUPS.keys().next().value;
    if (!oldest_id)
      break;
    FAILED_LOOKUPS.delete(oldest_id);
  }
}
function updateSpaceList(space_list) {
  for (const space of space_list)
    cacheSpace(space);
}
var _org_service = null;
var SpacePipe = class _SpacePipe {
  get org() {
    return _org_service;
  }
  set org(value) {
    _org_service = value;
  }
  constructor(org = null) {
    if (org)
      this.org = org;
  }
  /** Get details of the space with the given ID or email address. */
  async transform(space_id) {
    if (this.org)
      await this.org.waitUntilInitialised();
    if (!space_id)
      return EMPTY_SPACE;
    const cached = cachedSpace(space_id);
    if (cached)
      return cached;
    const retry_after = FAILED_LOOKUPS.get(space_id) || 0;
    if (retry_after > Date.now())
      return EMPTY_SPACE;
    FAILED_LOOKUPS.delete(space_id);
    const pending = SPACE_REQUESTS.get(space_id);
    if (pending)
      return pending;
    const request = this._loadSpace(space_id).finally(() => SPACE_REQUESTS.delete(space_id));
    SPACE_REQUESTS.set(space_id, request);
    return request;
  }
  get(space_id) {
    return cachedSpace(space_id) || EMPTY_SPACE;
  }
  updateSpaceList(space_list) {
    updateSpaceList(space_list);
  }
  async _loadSpace(space_id) {
    if (!space_id.includes("@")) {
      const system = await Ua(space_id).catch(() => null);
      if (system)
        return this._cacheSystem(system);
    }
    const systems = (await Ia({ in: space_id }).catch(() => ({
      data: []
    }))).data;
    if (systems.length === 1)
      return this._cacheSystem(systems[0]);
    rememberFailedLookup(space_id);
    return EMPTY_SPACE;
  }
  _cacheSystem(system) {
    const space = new Space(__spreadProps(__spreadValues({}, system), {
      zones: [...system.zones || []],
      images: [...system.images || []],
      camera_snapshot_urls: [...system.camera_snapshot_urls || []],
      level: this.org?.levelWithID([...system.zones || []])
    }));
    cacheSpace(space);
    return space;
  }
  static {
    this.\u0275fac = function SpacePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SpacePipe)(\u0275\u0275directiveInject(OrganisationService, 16));
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "space", type: _SpacePipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacePipe, [{
    type: Pipe,
    args: [{
      name: "space"
    }]
  }], () => [{ type: OrganisationService }], null);
})();

// libs/catering/src/lib/catering-order-details.ts
var SPACE_PIPE = new SpacePipe();
function orderLocation(order) {
  const space = order.space || order.event?.system || SPACE_PIPE.get(order.system_id || order.event?.extension_data.system_id);
  return order.event?.location || space?.display_name || space?.name || "";
}
function orderHost(order) {
  return order.event?.organiser?.name || order.event?.host || order.event?.organiser?.email || "";
}
function orderItemsText(order) {
  return order.items.map((item) => {
    const options = item.option_list.map((o) => o.name).join(", ");
    return `${item.quantity}\xD7 ${item.name}${options ? ` (${options})` : ""}`;
  }).join("; ");
}
function orderLevelFinder(org) {
  return (order) => {
    const space = order.space || order.event?.system;
    const level = org.levelWithID([...space?.zones || []]) || space?.level;
    if (!level?.id)
      return null;
    return { id: level.id, name: level.display_name || level.name };
  };
}

// libs/components/src/lib/controls/progress-bar.component.ts
var ProgressBarComponent = class _ProgressBarComponent {
  constructor() {
    this.label = input(
      void 0,
      ...ngDevMode ? [{ debugName: "label" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Read on each check, as translations can load after the first render */
  get default_label() {
    return i18n("COMMON.LOADING");
  }
  static {
    this.\u0275fac = function ProgressBarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProgressBarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProgressBarComponent, selectors: [["app-progress-bar"]], hostAttrs: ["role", "progressbar"], hostVars: 1, hostBindings: function ProgressBarComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-label", ctx.label() || ctx.default_label);
      }
    }, inputs: { label: [1, "label"] }, decls: 1, vars: 0, consts: [[1, "progress-loop"]], template: function ProgressBarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 0);
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProgressBarComponent, [{
    type: Component,
    args: [{
      selector: "app-progress-bar",
      template: `<div class="progress-loop"></div>`,
      host: {
        role: "progressbar",
        "[attr.aria-label]": "label() || default_label"
      }
    }]
  }], null, { label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProgressBarComponent, { className: "ProgressBarComponent", filePath: "libs/components/src/lib/controls/progress-bar.component.ts", lineNumber: 15 });
})();

// libs/catering/src/lib/catering-order-dockets.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function CateringOrderDocketsComponent_For_1_For_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", ctx_r1.optionNames(item_r1), ") ");
  }
}
function CateringOrderDocketsComponent_For_1_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li")(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, CateringOrderDocketsComponent_For_1_For_15_Conditional_4_Template, 2, 1, "span", 9);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r1.quantity, "\xD7");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r1.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.option_list.length ? 4 : -1);
  }
}
function CateringOrderDocketsComponent_For_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 6)(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const order_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "FORM.NOTES"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", order_r3.notes, " ");
  }
}
function CateringOrderDocketsComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "article", 0)(1, "div", 1)(2, "div", 2);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "div", 3);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(7, "div", 4)(8, "div");
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "div");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(13, "ul", 5);
    \u0275\u0275repeaterCreate(14, CateringOrderDocketsComponent_For_1_For_15_Template, 5, 3, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(16, CateringOrderDocketsComponent_For_1_Conditional_16_Template, 5, 4, "p", 6);
    \u0275\u0275domElementStart(17, "div", 7)(18, "div");
    \u0275\u0275text(19);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "div");
    \u0275\u0275text(21);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(22, "div");
    \u0275\u0275text(23);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const order_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 8, order_r3.deliver_at, ctx_r1.time_format()), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.location(order_r3));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.host(order_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 11, order_r3.deliver_at, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(order_r3.items);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(order_r3.notes ? 16 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(order_r3.caterer);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(order_r3.charge_code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(order_r3.invoice_number);
  }
}
var CateringDocketsService = class _CateringDocketsService {
  constructor() {
    this._orders = signal(
      [],
      ...ngDevMode ? [{ debugName: "_orders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.orders = this._orders.asReadonly();
  }
  /** Print one docket for each order */
  print(orders) {
    this._orders.set(orders);
    setTimeout(() => window.print(), 100);
  }
  static {
    this.\u0275fac = function CateringDocketsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CateringDocketsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CateringDocketsService, factory: _CateringDocketsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CateringDocketsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var CateringOrderDocketsComponent = class _CateringOrderDocketsComponent {
  constructor() {
    this._dockets = inject(CateringDocketsService);
    this._settings = inject(SettingsService);
    this.orders = this._dockets.orders;
    this.time_format = this._settings.time_format_signal;
    this.location = orderLocation;
    this.host = orderHost;
  }
  optionNames(item) {
    return item.option_list.map((option) => option.name).join(", ");
  }
  static {
    this.\u0275fac = function CateringOrderDocketsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CateringOrderDocketsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CateringOrderDocketsComponent, selectors: [["catering-order-dockets"]], hostAttrs: [1, "hidden", "print:block"], decls: 2, vars: 0, consts: [["docket", "", 1, "break-after-page", "p-4", "text-black"], [1, "flex", "items-baseline", "justify-between", "border-b", "pb-2"], [1, "text-3xl", "font-bold"], [1, "text-xl"], [1, "flex", "justify-between", "py-2", "text-sm"], [1, "my-2", "space-y-1", "text-lg"], [1, "border", "p-2", "whitespace-pre-line"], [1, "mt-2", "flex", "justify-between", "text-xs"], [1, "font-bold"], [1, "text-sm"]], template: function CateringOrderDocketsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275repeaterCreate(0, CateringOrderDocketsComponent_For_1_Template, 24, 14, "article", 0, _forTrack0);
      }
      if (rf & 2) {
        \u0275\u0275repeater(ctx.orders());
      }
    }, dependencies: [DatePipe, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CateringOrderDocketsComponent, [{
    type: Component,
    args: [{
      selector: "catering-order-dockets",
      host: { class: "hidden print:block" },
      template: `
        @for (order of orders(); track order.id) {
            <article docket class="break-after-page p-4 text-black">
                <div class="flex items-baseline justify-between border-b pb-2">
                    <div class="text-3xl font-bold">
                        {{ order.deliver_at | date: time_format() }}
                    </div>
                    <div class="text-xl">{{ location(order) }}</div>
                </div>
                <div class="flex justify-between py-2 text-sm">
                    <div>{{ host(order) }}</div>
                    <div>{{ order.deliver_at | date: 'mediumDate' }}</div>
                </div>
                <ul class="my-2 space-y-1 text-lg">
                    @for (item of order.items; track $index) {
                        <li>
                            <span class="font-bold">{{ item.quantity }}\xD7</span>
                            {{ item.name }}
                            @if (item.option_list.length) {
                                <span class="text-sm">
                                    ({{ optionNames(item) }})
                                </span>
                            }
                        </li>
                    }
                </ul>
                @if (order.notes) {
                    <p class="border p-2 whitespace-pre-line">
                        <span class="font-bold">
                            {{ 'FORM.NOTES' | translate }}:
                        </span>
                        {{ order.notes }}
                    </p>
                }
                <div class="mt-2 flex justify-between text-xs">
                    <div>{{ order.caterer }}</div>
                    <div>{{ order.charge_code }}</div>
                    <div>{{ order.invoice_number }}</div>
                </div>
            </article>
        }
    `,
      imports: [DatePipe, TranslatePipe]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CateringOrderDocketsComponent, { className: "CateringOrderDocketsComponent", filePath: "libs/catering/src/lib/catering-order-dockets.component.ts", lineNumber: 77 });
})();

// libs/components/src/lib/announce.directive.ts
var AnnounceDirective = class _AnnounceDirective {
  constructor() {
    const el = inject(ElementRef).nativeElement;
    const announcer = inject(LiveAnnouncer);
    const locale = inject(LocaleService);
    const injector = inject(Injector);
    const destroy_ref = inject(DestroyRef);
    let last_text = "";
    const announceText = () => {
      const text = el.textContent?.trim() ?? "";
      if (!text || text === last_text)
        return;
      last_text = text;
      announcer.announce(text, "polite");
    };
    afterNextRender(async () => {
      await locale.loaded();
      if (destroy_ref.destroyed)
        return;
      afterNextRender(announceText, { injector });
      const observer = new MutationObserver(announceText);
      observer.observe(el, {
        characterData: true,
        childList: true,
        subtree: true
      });
      destroy_ref.onDestroy(() => observer.disconnect());
    });
  }
  static {
    this.\u0275fac = function AnnounceDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnnounceDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AnnounceDirective, selectors: [["", "announce", ""]] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnounceDirective, [{
    type: Directive,
    args: [{ selector: "[announce]" }]
  }], () => [], null);
})();

// libs/users/src/lib/user.utilities.ts
var USER_DOMAIN = "@place.tech";

// libs/events/src/lib/space.utilities.ts
var SPACE_LIST_REQUESTS = {};
function requestSpacesForZone(id) {
  if (!id)
    return of([]);
  if (SPACE_LIST_REQUESTS[id])
    return SPACE_LIST_REQUESTS[id];
  SPACE_LIST_REQUESTS[id] = from(Ra({
    zone_id: id,
    limit: 500,
    signage: false
  })).pipe(
    map((_) => (_.data || []).map((_2) => new Space(_2))),
    tap((_) => updateSpaceList(_)),
    // Drop a failed request so that a retry queries the API again
    catchError((e) => {
      delete SPACE_LIST_REQUESTS[id];
      return throwError(() => e);
    }),
    shareReplay(1)
  );
  return SPACE_LIST_REQUESTS[id];
}
var SPACE_COUNT = 0;
function generateMockSpace(overrides = {}) {
  const id = `space-${SPACE_COUNT++}`;
  const name = `Test Space ${SPACE_COUNT}`;
  const linked = predictableRandomInt(99999) % 2 === 0 && SPACE_COUNT > 1;
  const space = __spreadValues({
    id,
    name,
    long_name: `${name} with an long name`,
    map_id: `${SPACE_COUNT}`,
    capacity: predictableRandomInt(21, 1) * 2,
    email: `${name.toLowerCase().split(" ").join(".")}@${USER_DOMAIN}`,
    type: "",
    searchable: predictableRandomInt(99999) % 2 === 0,
    controlable: predictableRandomInt(99999) % 2 === 0,
    bookable: predictableRandomInt(99999) % 2 === 0,
    cost_hour: predictableRandomInt(300) * 100,
    setup: predictableRandomInt(6) * 5,
    breakdown: predictableRandomInt(6) * 5,
    zones: ["zone_lvl-0"],
    support_url: `/control/#/panel/${id}`,
    bookings: [],
    //Array(10).fill(0).map(i => generateMockBooking()),
    linked_rooms: linked ? [`space-${predictableRandomInt(SPACE_COUNT - 1)}`] : [],
    image: ""
  }, overrides);
  if (space["configurations"] && space["configurations"].length > 0) {
    space["configurations"].forEach((config) => config.capacity = predictableRandomInt(space.capacity) + 1);
    space["configurations"][0].capacity = space.capacity;
  }
  return space;
}

export {
  subDays,
  SpacePipe,
  orderLocation,
  orderHost,
  orderItemsText,
  orderLevelFinder,
  AnnounceDirective,
  requestSpacesForZone,
  generateMockSpace,
  ProgressBarComponent,
  CateringDocketsService,
  CateringOrderDocketsComponent
};
//# debugId=4127242b-5489-5242-bfbd-d31a16497d90
//# sourceMappingURL=chunk-3J63XVWR.js.map
