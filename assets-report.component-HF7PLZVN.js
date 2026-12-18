import {
  differenceInBusinessDays
} from "./chunk-WKPWFUT5.js";
import {
  ReportPageComponent,
  ReportsOptionsComponent
} from "./chunk-G6XVCYTP.js";
import {
  REMOVE_KEYS,
  ReportMetricGuideComponent
} from "./chunk-DUAFG7W7.js";
import {
  activeReportBookings,
  formatReportPercentage,
  reportBookingStatusStats,
  reportQueryOptions
} from "./chunk-D4V4O66C.js";
import "./chunk-7KL3BVGC.js";
import "./chunk-QXQ6ZSEM.js";
import "./chunk-U2OP6GQG.js";
import "./chunk-3WMHSTNE.js";
import {
  SimpleTableComponent
} from "./chunk-U766LKBZ.js";
import "./chunk-4HQB5JZM.js";
import "./chunk-C4ON5NBK.js";
import "./chunk-MSCJ4SKK.js";
import "./chunk-TRZIB4UH.js";
import "./chunk-Z4WZIJHQ.js";
import "./chunk-JH5367UE.js";
import "./chunk-V65BKEKC.js";
import "./chunk-Y2GAJUC6.js";
import {
  queryAssetGroupsExtended
} from "./chunk-E3B7GXP6.js";
import {
  queryBookings
} from "./chunk-BS7MAMOO.js";
import "./chunk-KLXVGWUN.js";
import "./chunk-7M7LUVU7.js";
import "./chunk-73VBPUSL.js";
import "./chunk-YCJCJQ24.js";
import "./chunk-6ANSKEBS.js";
import "./chunk-RXI47NSM.js";
import "./chunk-HHWB3E6W.js";
import "./chunk-RWQCBTQO.js";
import "./chunk-G5RFRVEH.js";
import "./chunk-AAQQWX2Y.js";
import "./chunk-XOJSCLOA.js";
import "./chunk-CM766L7C.js";
import "./chunk-FHAHU65C.js";
import {
  TooltipDirective
} from "./chunk-6AITLTUM.js";
import "./chunk-UXKOCYO5.js";
import "./chunk-TCXSSG3Z.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-2VRYV3XD.js";
import "./chunk-NLYVPEFE.js";
import "./chunk-7GXAYHT4.js";
import "./chunk-MAQGSQ4E.js";
import "./chunk-DOCQLF62.js";
import "./chunk-6PU2H4SP.js";
import "./chunk-7UHX37MW.js";
import "./chunk-TTB6AZFK.js";
import "./chunk-B3N2S332.js";
import {
  TranslatePipe
} from "./chunk-SEA5JNJK.js";
import {
  IconComponent
} from "./chunk-EI6ALASU.js";
import "./chunk-EEYHBZMB.js";
import {
  AsyncHandler,
  CalendarEvent,
  OrganisationService,
  SettingsService,
  getUnixTime,
  isBefore
} from "./chunk-K4US7MPE.js";
import {
  addDays,
  asset_purchase_orders_exports,
  downloadFile,
  endOfDay,
  format,
  formatDuration,
  i18n,
  isSameDay,
  jsonToCsv,
  orThrowPage,
  startOfDay,
  unique
} from "./chunk-D4WGAXOH.js";
import {
  notifyError
} from "./chunk-4DOPOL5G.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute
} from "./chunk-KUSGQA2R.js";
import {
  CommonModule,
  Component,
  DatePipe,
  Injectable,
  Input,
  computed,
  formatDate,
  inject,
  input,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction4,
  ɵɵpureFunction5,
  ɵɵpureFunction8,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-6ACOTTYN.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/reports/assets/assets-report.service.ts
var AssetsReportService = class _AssetsReportService {
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._options = signal(
      {},
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._generate = signal(
      0,
      ...ngDevMode ? [{ debugName: "_generate" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._loading.asReadonly();
    this.options = this._options.asReadonly();
    this._products = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_products" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._generate(),
      defaultValue: [],
      loader: async ({ params: gen }) => {
        if (gen <= 0)
          return [];
        const options = this._options();
        this._loading.set(true);
        try {
          return await queryAssetGroupsExtended({
            zones: (options.zones || [])?.join(",") || (this._settings.get("app.use_region") ? this._org.region?.id : "") || this._org.building?.id
          });
        } finally {
          this._loading.set(false);
        }
      }
    }));
    this.products = this._products.value;
    this._bookings = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_bookings" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._generate(),
      defaultValue: [],
      loader: async ({ params: gen, abortSignal }) => {
        if (gen <= 0)
          return [];
        const options = this._options();
        this._loading.set(true);
        const { start, end, zones } = options;
        try {
          const list = await queryBookings({
            period_start: getUnixTime(startOfDay(start || Date.now())),
            period_end: getUnixTime(endOfDay(end || start || Date.now())),
            type: "asset-request",
            include_deleted: true,
            include_checked_out: true,
            zones: (zones || [])?.join(",") || (this._settings.get("app.use_region") ? this._org.region?.id : "") || this._org.building?.id
          }, { signal: abortSignal });
          if (!list.length && !abortSignal.aborted) {
            notifyError(i18n("APP.CONCIERGE.REPORTS_LOAD_ERROR"));
          }
          return list;
        } finally {
          if (!abortSignal.aborted)
            this._loading.set(false);
        }
      }
    }));
    this.bookings = this._bookings.value;
    this.stats = computed(
      () => this._processBookingStats(this.bookings(), this.products()),
      ...ngDevMode ? [{ debugName: "stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.daily_stats = computed(
      () => {
        const options = this._options();
        const products = this.products();
        const bookings = this.bookings();
        const stats = {};
        let count = 0;
        let start = startOfDay(options.start);
        const end = endOfDay(options.end);
        while (isBefore(start, end) && count < 365) {
          const date = format(start, "yyyy-MM-dd");
          stats[date] = this._processBookingStats(bookings.filter((_) => isSameDay(_.date, start)), products);
          start = addDays(start, 1);
          count++;
        }
        return stats;
      },
      ...ngDevMode ? [{ debugName: "daily_stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._expired_items = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_expired_items" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._generate(),
      defaultValue: [],
      loader: async ({ params: gen, abortSignal }) => {
        if (gen <= 0)
          return [];
        const options = this._options();
        this._loading.set(true);
        try {
          const purchase_orders = await asset_purchase_orders_exports.query({}, { signal: abortSignal }).then(orThrowPage);
          return purchase_orders.data.filter((order) => order.expected_service_end_date < getUnixTime(options.start || Date.now()));
        } finally {
          if (!abortSignal.aborted)
            this._loading.set(false);
        }
      }
    }));
    this.expired_items = this._expired_items.value;
  }
  _processBookingStats(booking_list, products) {
    const active_bookings = activeReportBookings(booking_list);
    const booked_assets = active_bookings.map((_) => _.asset_ids?.length ? _.asset_ids : [_.asset_id]).flat();
    const unique_events = unique(active_bookings.map((_) => _.linked_event || _.linked_bookings[0]).filter((_) => _), "id").map((i) => new CalendarEvent(i));
    return __spreadProps(__spreadValues({
      events: unique_events,
      bookings: active_bookings,
      all_bookings: booking_list,
      products,
      booking_count: active_bookings.length,
      event_count: unique_events.length,
      total_booked_items: active_bookings.reduce((c, i) => c + i.asset_ids.length, 0)
    }, reportBookingStatusStats(booking_list)), {
      unique_items: products.filter((p) => p.assets.find((_) => booked_assets.includes(_.id))).length,
      products_booked: products.filter((p) => p.assets.find((_) => booked_assets.includes(_.id))).map((p) => ({
        name: p.name,
        count: p.assets.filter((_) => booked_assets.includes(_.id)).length
      }))
    });
  }
  generateReport() {
    this._generate.set(Date.now());
  }
  async downloadReport() {
    const options = this._options();
    const bookings = this.bookings();
    if (!bookings?.length)
      return;
    const is_same = isSameDay(options.start, options.end);
    const date = is_same ? format(options.start, "yyyy-MM-dd") : `${format(options.start, "yyyy-MM-dd")}-${format(options.end, "yyyy-MM-dd")}`;
    downloadFile(`report+assets+${date}.tsv`, jsonToCsv(bookings.map((booking) => {
      const b = booking.toJSON();
      const fmt_str = "MMM d, y, h:mm a";
      b.start = formatDate(b.booking_start * 1e3, fmt_str, "en");
      b.end = formatDate(b.booking_end * 1e3, fmt_str, "en");
      for (const key of REMOVE_KEYS)
        delete b[key];
      return b;
    }), "	"));
  }
  setOptions(options) {
    this._options.set(__spreadValues(__spreadValues({}, this._options()), options));
  }
  static {
    this.\u0275fac = function AssetsReportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetsReportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AssetsReportService, factory: _AssetsReportService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetsReportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// apps/concierge/src/app/reports/assets/asset-report-daily-usage.component.ts
var _c0 = (a0) => ({ key: "name", name: a0, size: "minmax(7rem, auto)", sticky: "start" });
var _c1 = (a0, a1) => ({ key: "date", name: a0, content: a1, size: "minmax(6.5rem, auto)" });
var _c2 = (a0) => ({ key: "booking_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c3 = () => ({ key: "active_count", name: "Active", size: "minmax(5rem, auto)", align: "end" });
var _c4 = (a0) => ({ key: "cancelled_count", name: "Rejected", content: a0, size: "minmax(5rem, auto)", align: "end" });
var _c5 = (a0) => ({ key: "deleted_count", name: "Cancelled", content: a0, size: "minmax(5rem, auto)", align: "end" });
var _c6 = (a0) => ({ key: "booked_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c7 = (a0) => ({ key: "asset_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c8 = (a0, a1, a2, a3, a4, a5, a6, a7) => [a0, a1, a2, a3, a4, a5, a6, a7];
function AssetReportDailyUsageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function AssetReportDailyUsageComponent_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.download());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "download");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
  }
}
function AssetReportDailyUsageComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, row_r3.date, "mediumDate"), " ");
  }
}
function AssetReportDailyUsageComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = ctx.data;
    const row_r5 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPercent(data_r4, row_r5.booking_count), " ");
  }
}
var TABLE_METRIC_GUIDE = [
  {
    label: "Booking count",
    description: "All asset request bookings for the product on the day, including active, rejected, and cancelled records."
  },
  {
    label: "Active",
    description: "Active asset request bookings for the product on the day."
  },
  {
    label: "Rejected / Cancelled",
    description: "Displayed as count and percentage of total product bookings for that day."
  },
  {
    label: "Total booked",
    description: "Number of booked asset IDs from active requests that belong to the product."
  },
  {
    label: "Assets available",
    description: "Total assets configured for the product."
  }
];
var AssetReportDailyUsageComponent = class _AssetReportDailyUsageComponent {
  constructor() {
    this._state = inject(AssetsReportService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE;
    this._daily_stats = this._state.daily_stats;
    this.daily_products = computed(
      () => {
        const days = this._daily_stats();
        let list = [];
        for (const date in days) {
          const { all_bookings, bookings, products } = days[date];
          const products_list = (products || []).map((p) => {
            const all_product_bookings = (all_bookings || bookings).filter((b) => p.assets.find(({ id }) => b.asset_ids.includes(id)));
            const product_bookings = bookings.filter((b) => p.assets.find(({ id }) => b.asset_ids.includes(id)));
            return {
              name: p.name,
              date,
              booking_count: all_product_bookings.length,
              active_count: product_bookings.length,
              cancelled_count: all_product_bookings.filter((booking) => !booking.deleted && booking.status === "cancelled").length,
              deleted_count: all_product_bookings.filter((booking) => booking.deleted).length,
              booked_count: product_bookings.reduce((acc, b) => acc + b.asset_ids.filter((asset_id) => p.assets.find(({ id }) => asset_id === id)).length, 0),
              asset_count: p.assets.length
            };
          });
          list = list.concat(products_list.filter((p) => p.booking_count > 0));
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "daily_products" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      const data = this.daily_products().map((booking) => __spreadProps(__spreadValues({}, booking), {
        date: format(booking.date, "yyyy-MM-dd HH:mm"),
        cancelled_count: formatReportPercentage(booking.cancelled_count, booking.booking_count),
        deleted_count: formatReportPercentage(booking.deleted_count, booking.booking_count)
      }));
      downloadFile("report-assets-daily-usage.csv", jsonToCsv(data));
    };
    this.formatPercent = formatReportPercentage;
  }
  static {
    this.\u0275fac = function AssetReportDailyUsageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetReportDailyUsageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssetReportDailyUsageComponent, selectors: [["asset-report-daily-usage"]], inputs: { print: [1, "print"] }, decls: 19, vars: 50, consts: [["date_template", ""], ["booking_percent_template", ""], [1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "min-w-0", "px-3", "wrap-break-word", "tabular-nums"], [1, "px-3"]], template: function AssetReportDailyUsageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "h3", 4);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, AssetReportDailyUsageComponent_Conditional_5_Template, 5, 6, "button", 5);
        \u0275\u0275element(6, "placeos-report-metric-guide", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 7);
        \u0275\u0275element(8, "simple-table", 8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, AssetReportDailyUsageComponent_ng_template_15_Template, 3, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(17, AssetReportDailyUsageComponent_ng_template_17_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const date_template_r6 = \u0275\u0275reference(16);
        const booking_percent_template_r7 = \u0275\u0275reference(18);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "APP.CONCIERGE.REPORTS_DAILY_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.daily_products())("columns", \u0275\u0275pureFunction8(41, _c8, \u0275\u0275pureFunction1(25, _c0, \u0275\u0275pipeBind1(9, 13, "FORM.NAME")), \u0275\u0275pureFunction2(27, _c1, \u0275\u0275pipeBind1(10, 15, "FORM.DATE"), date_template_r6), \u0275\u0275pureFunction1(30, _c2, \u0275\u0275pipeBind1(11, 17, "APP.CONCIERGE.REPORTS_BOOKING_COUNT_HEADER")), \u0275\u0275pureFunction0(32, _c3), \u0275\u0275pureFunction1(33, _c4, booking_percent_template_r7), \u0275\u0275pureFunction1(35, _c5, booking_percent_template_r7), \u0275\u0275pureFunction1(37, _c6, \u0275\u0275pipeBind1(12, 19, "APP.CONCIERGE.REPORTS_TOTAL_BOOKED")), \u0275\u0275pureFunction1(39, _c7, \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_ASSETS_AVAILABLE"))))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(14, 23, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
      }
    }, dependencies: [
      CommonModule,
      SimpleTableComponent,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetReportDailyUsageComponent, [{
    type: Component,
    args: [{ selector: "asset-report-daily-usage", template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_DAILY_HEADER' | translate }}
                </h3>
                @if (!print()) {
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                        (click)="download()"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                    >
                        <icon>download</icon>
                    </button>
                }
                <placeos-report-metric-guide
                    title="Table column calculations"
                    [items]="table_metric_guide"
                    [inline]="true"
                />
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="daily_products()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'FORM.NAME' | translate,
                            size: 'minmax(7rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(6.5rem, auto)',
                        },
                        {
                            key: 'booking_count',
                            name:
                                'APP.CONCIERGE.REPORTS_BOOKING_COUNT_HEADER'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'active_count',
                            name: 'Active',
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'cancelled_count',
                            name: 'Rejected',
                            content: booking_percent_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'deleted_count',
                            name: 'Cancelled',
                            content: booking_percent_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'booked_count',
                            name:
                                'APP.CONCIERGE.REPORTS_TOTAL_BOOKED'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'asset_count',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_AVAILABLE'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
            <ng-template #date_template let-row="row">
                <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                    {{ row.date | date: 'mediumDate' }}
                </span>
            </ng-template>
            <ng-template
                #booking_percent_template
                let-data="data"
                let-row="row"
            >
                <span class="px-3">
                    {{ formatPercent(data, row.booking_count) }}
                </span>
            </ng-template>
        </div>
    `, imports: [
      CommonModule,
      SimpleTableComponent,
      TranslatePipe,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssetReportDailyUsageComponent, { className: "AssetReportDailyUsageComponent", filePath: "apps/concierge/src/app/reports/assets/asset-report-daily-usage.component.ts", lineNumber: 175 });
})();

// apps/concierge/src/app/reports/assets/asset-report-expired-items.component.ts
var _c02 = (a0) => ({ key: "purchase_order_number", name: a0, size: "minmax(6.5rem, auto)", sticky: "start" });
var _c12 = (a0) => ({ key: "invoice_number", name: a0, size: "minmax(6.5rem, auto)" });
var _c22 = (a0, a1) => ({ key: "purchase_date", name: a0, content: a1, size: "minmax(6.5rem, auto)" });
var _c32 = (a0, a1) => ({ key: "expected_service_start_date", name: a0, content: a1, size: "minmax(6.5rem, auto)" });
var _c42 = (a0, a1) => ({ key: "expected_service_end_date", name: a0, content: a1, size: "minmax(6.5rem, auto)" });
var _c52 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
function AssetReportExpiredItemsComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function AssetReportExpiredItemsComponent_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.download());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "download");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
  }
}
function AssetReportExpiredItemsComponent_ng_template_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = \u0275\u0275nextContext().data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, data_r3 * 1e3, "mediumDate"), " ");
  }
}
function AssetReportExpiredItemsComponent_ng_template_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10)(1, "span", 11);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 12);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"), " ");
  }
}
function AssetReportExpiredItemsComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AssetReportExpiredItemsComponent_ng_template_15_Conditional_0_Template, 3, 4, "span", 9)(1, AssetReportExpiredItemsComponent_ng_template_15_Conditional_1_Template, 6, 3, "span", 10);
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275conditional(data_r3 ? 0 : 1);
  }
}
var TABLE_METRIC_GUIDE2 = [
  {
    label: "Purchase / invoice numbers",
    description: "Identifiers from the asset purchase order returned by the assets service."
  },
  {
    label: "Purchase date",
    description: "Purchase order purchase date, shown when available."
  },
  {
    label: "Service start / end",
    description: "Expected service dates from the purchase order. Rows are included when the expected service end date is before the report start date."
  }
];
var AssetReportExpiredItemsComponent = class _AssetReportExpiredItemsComponent {
  constructor() {
    this._state = inject(AssetsReportService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE2;
    this.expired_items = this._state.expired_items;
    this.download = async () => {
      downloadFile("report-assets-expired-items.csv", jsonToCsv(this.expired_items()));
    };
  }
  static {
    this.\u0275fac = function AssetReportExpiredItemsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetReportExpiredItemsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssetReportExpiredItemsComponent, selectors: [["asset-report-expired-items"]], inputs: { print: [1, "print"] }, decls: 17, vars: 44, consts: [["date_template", ""], [1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "min-w-0", "px-3", "wrap-break-word", "tabular-nums"], [1, "px-3", "opacity-50"], ["aria-hidden", "true"], [1, "sr-only"]], template: function AssetReportExpiredItemsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h3", 3);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, AssetReportExpiredItemsComponent_Conditional_5_Template, 5, 6, "button", 4);
        \u0275\u0275element(6, "placeos-report-metric-guide", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 6);
        \u0275\u0275element(8, "simple-table", 7);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, AssetReportExpiredItemsComponent_ng_template_15_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const date_template_r4 = \u0275\u0275reference(16);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "APP.CONCIERGE.REPORTS_ASSETS_EXPIRED_PO_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.expired_items())("columns", \u0275\u0275pureFunction5(38, _c52, \u0275\u0275pureFunction1(25, _c02, \u0275\u0275pipeBind1(9, 13, "APP.CONCIERGE.ASSETS_PURCHASE_NUMBER")), \u0275\u0275pureFunction1(27, _c12, \u0275\u0275pipeBind1(10, 15, "APP.CONCIERGE.ASSETS_PURCHASE_INVOICE")), \u0275\u0275pureFunction2(29, _c22, \u0275\u0275pipeBind1(11, 17, "APP.CONCIERGE.ASSETS_PURCHASE_DATE"), date_template_r4), \u0275\u0275pureFunction2(32, _c32, \u0275\u0275pipeBind1(12, 19, "APP.CONCIERGE.ASSETS_PURCHASE_START"), date_template_r4), \u0275\u0275pureFunction2(35, _c42, \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.ASSETS_PURCHASE_END"), date_template_r4)))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(14, 23, "APP.CONCIERGE.REPORTS_ASSETS_EXPIRED_PO_EMPTY"));
      }
    }, dependencies: [
      CommonModule,
      SimpleTableComponent,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetReportExpiredItemsComponent, [{
    type: Component,
    args: [{ selector: "asset-report-expired-items", template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{
                        'APP.CONCIERGE.REPORTS_ASSETS_EXPIRED_PO_HEADER'
                            | translate
                    }}
                </h3>
                @if (!print()) {
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                        (click)="download()"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                    >
                        <icon>download</icon>
                    </button>
                }
                <placeos-report-metric-guide
                    title="Table column calculations"
                    [items]="table_metric_guide"
                    [inline]="true"
                />
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="expired_items()"
                    [columns]="[
                        {
                            key: 'purchase_order_number',
                            name:
                                'APP.CONCIERGE.ASSETS_PURCHASE_NUMBER'
                                | translate,
                            size: 'minmax(6.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'invoice_number',
                            name:
                                'APP.CONCIERGE.ASSETS_PURCHASE_INVOICE'
                                | translate,
                            size: 'minmax(6.5rem, auto)',
                        },
                        {
                            key: 'purchase_date',
                            name:
                                'APP.CONCIERGE.ASSETS_PURCHASE_DATE'
                                | translate,
                            content: date_template,
                            size: 'minmax(6.5rem, auto)',
                        },
                        {
                            key: 'expected_service_start_date',
                            name:
                                'APP.CONCIERGE.ASSETS_PURCHASE_START'
                                | translate,
                            content: date_template,
                            size: 'minmax(6.5rem, auto)',
                        },
                        {
                            key: 'expected_service_end_date',
                            name:
                                'APP.CONCIERGE.ASSETS_PURCHASE_END' | translate,
                            content: date_template,
                            size: 'minmax(6.5rem, auto)',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_ASSETS_EXPIRED_PO_EMPTY'
                            | translate
                    "
                ></simple-table>
            </div>
            <ng-template #date_template let-data="data">
                @if (data) {
                    <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                        {{ data * 1000 | date: 'mediumDate' }}
                    </span>
                } @else {
                    <span class="px-3 opacity-50">
                        <span aria-hidden="true">&mdash;</span>
                        <span class="sr-only">
                            {{ 'COMMON.EMPTY' | translate }}
                        </span>
                    </span>
                }
            </ng-template>
        </div>
    `, imports: [
      CommonModule,
      SimpleTableComponent,
      TranslatePipe,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssetReportExpiredItemsComponent, { className: "AssetReportExpiredItemsComponent", filePath: "apps/concierge/src/app/reports/assets/asset-report-expired-items.component.ts", lineNumber: 149 });
})();

// apps/concierge/src/app/reports/assets/asset-report-overall.component.ts
var AssetReportOverallComponent = class _AssetReportOverallComponent {
  constructor() {
    this._state = inject(AssetsReportService);
    this._stats = this._state.stats;
    this._options = this._state.options;
    this.total_count = computed(
      () => this._stats().total_count || this._stats().booking_count || 0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_count = computed(
      () => this._stats().active_count || this._stats().booking_count || 0,
      ...ngDevMode ? [{ debugName: "active_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cancelled_count = computed(
      () => this._stats().cancelled_count || 0,
      ...ngDevMode ? [{ debugName: "cancelled_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deleted_count = computed(
      () => this._stats().deleted_count || 0,
      ...ngDevMode ? [{ debugName: "deleted_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.business_days = computed(
      () => {
        const { start, end } = this._options();
        return differenceInBusinessDays(endOfDay(end || Date.now()).valueOf() + 1, startOfDay(start || Date.now())) || 1;
      },
      ...ngDevMode ? [{ debugName: "business_days" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.avg_length = computed(
      () => {
        const { events } = this._stats();
        return formatDuration({
          minutes: events.reduce((count, event) => count + event.duration, 0) / (events.length || 1)
        });
      },
      ...ngDevMode ? [{ debugName: "avg_length" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function AssetReportOverallComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetReportOverallComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssetReportOverallComponent, selectors: [["asset-report-overall"]], decls: 34, vars: 15, consts: [[1, "border-base-200", "bg-base-100", "m-4", "flex", "items-center", "justify-center", "space-x-2", "rounded-sm", "border", "p-4"], [1, "flex", "flex-1", "flex-col", "items-center"], [1, "text-sm"], [1, "text-2xl"]], template: function AssetReportOverallComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h3", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(5, "p", 3);
        \u0275\u0275text(6);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(7, "div", 1)(8, "h3", 2);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(11, "p", 3);
        \u0275\u0275text(12);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(13, "div", 1)(14, "h3", 2);
        \u0275\u0275text(15, "Active");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(16, "p", 3);
        \u0275\u0275text(17);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(18, "div", 1)(19, "h3", 2);
        \u0275\u0275text(20, "Rejected");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(21, "p", 3);
        \u0275\u0275text(22);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(23, "div", 1)(24, "h3", 2);
        \u0275\u0275text(25, "Cancelled");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(26, "p", 3);
        \u0275\u0275text(27);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(28, "div", 1)(29, "h3", 2);
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(32, "p", 3);
        \u0275\u0275text(33);
        \u0275\u0275domElementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 9, "APP.CONCIERGE.REPORTS_BUSINESS_DAYS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.business_days() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, "APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.total_count() || 0);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.active_count() || 0);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.cancelled_count() || 0);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.deleted_count() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 13, "APP.CONCIERGE.REPORTS_AVERAGE_LENGTH"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.avg_length() || "0");
      }
    }, dependencies: [TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetReportOverallComponent, [{
    type: Component,
    args: [{ selector: "asset-report-overall", template: `
        <div
            class="border-base-200 bg-base-100 m-4 flex items-center justify-center space-x-2 rounded-sm border p-4"
        >
            <div class="flex flex-1 flex-col items-center">
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_BUSINESS_DAYS' | translate }}
                </h3>
                <p class="text-2xl">{{ business_days() || 0 }}</p>
            </div>
            <div class="flex flex-1 flex-col items-center">
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS' | translate }}
                </h3>
                <p class="text-2xl">{{ total_count() || 0 }}</p>
            </div>
            <div class="flex flex-1 flex-col items-center">
                <h3 class="text-sm">Active</h3>
                <p class="text-2xl">{{ active_count() || 0 }}</p>
            </div>
            <div class="flex flex-1 flex-col items-center">
                <h3 class="text-sm">Rejected</h3>
                <p class="text-2xl">{{ cancelled_count() || 0 }}</p>
            </div>
            <div class="flex flex-1 flex-col items-center">
                <h3 class="text-sm">Cancelled</h3>
                <p class="text-2xl">{{ deleted_count() || 0 }}</p>
            </div>
            <div class="flex flex-1 flex-col items-center">
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_AVERAGE_LENGTH' | translate }}
                </h3>
                <p class="text-2xl">{{ avg_length() || '0' }}</p>
            </div>
        </div>
    `, imports: [TranslatePipe] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssetReportOverallComponent, { className: "AssetReportOverallComponent", filePath: "apps/concierge/src/app/reports/assets/asset-report-overall.component.ts", lineNumber: 48 });
})();

// apps/concierge/src/app/reports/assets/asset-report-product-usage.component.ts
var _c03 = (a0) => ({ key: "name", name: a0, size: "minmax(8.5rem, auto)", sticky: "start" });
var _c13 = (a0) => ({ key: "booking_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c23 = (a0) => ({ key: "booked_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c33 = (a0) => ({ key: "asset_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c43 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
function AssetReportProductUsageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function AssetReportProductUsageComponent_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.download());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "download");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
  }
}
var TABLE_METRIC_GUIDE3 = [
  {
    label: "Bookings",
    description: "Active asset request bookings that include at least one asset from the product."
  },
  {
    label: "Assets booked",
    description: "Number of booked asset IDs across active requests that belong to the product."
  },
  {
    label: "Assets available",
    description: "Total assets configured for the product."
  }
];
var AssetReportProductUsageComponent = class _AssetReportProductUsageComponent {
  constructor() {
    this._state = inject(AssetsReportService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE3;
    this._stats = this._state.stats;
    this.products = computed(
      () => {
        const { bookings, products } = this._stats();
        return products.map((p) => {
          const product_bookings = bookings.filter((b) => p.assets.find(({ id }) => b.asset_ids.includes(id)));
          return {
            name: p.name,
            booking_count: product_bookings.length,
            booked_count: product_bookings.reduce((acc, b) => acc + b.asset_ids.filter((asset_id) => p.assets.find(({ id }) => asset_id === id)).length, 0),
            asset_count: p.assets.length
          };
        }).filter((p) => p.booking_count > 0);
      },
      ...ngDevMode ? [{ debugName: "products" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      downloadFile("report-assets-product-usage.csv", jsonToCsv(this.products()));
    };
  }
  static {
    this.\u0275fac = function AssetReportProductUsageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetReportProductUsageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssetReportProductUsageComponent, selectors: [["asset-report-product-usage"]], inputs: { print: [1, "print"] }, decls: 14, vars: 36, consts: [[1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"]], template: function AssetReportProductUsageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, AssetReportProductUsageComponent_Conditional_5_Template, 5, 6, "button", 3);
        \u0275\u0275element(6, "placeos-report-metric-guide", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 5);
        \u0275\u0275element(8, "simple-table", 6);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "APP.CONCIERGE.REPORTS_ASSETS_PRDOUCTS_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.products())("columns", \u0275\u0275pureFunction4(31, _c43, \u0275\u0275pureFunction1(23, _c03, \u0275\u0275pipeBind1(9, 13, "FORM.NAME")), \u0275\u0275pureFunction1(25, _c13, \u0275\u0275pipeBind1(10, 15, "RESOURCE.BOOKINGS")), \u0275\u0275pureFunction1(27, _c23, \u0275\u0275pipeBind1(11, 17, "APP.CONCIERGE.REPORTS_ASSETS_BOOKED")), \u0275\u0275pureFunction1(29, _c33, \u0275\u0275pipeBind1(12, 19, "APP.CONCIERGE.REPORTS_ASSETS_AVAILABLE"))))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
      }
    }, dependencies: [
      SimpleTableComponent,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetReportProductUsageComponent, [{
    type: Component,
    args: [{ selector: "asset-report-product-usage", template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{
                        'APP.CONCIERGE.REPORTS_ASSETS_PRDOUCTS_HEADER'
                            | translate
                    }}
                </h3>
                @if (!print()) {
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                        (click)="download()"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                    >
                        <icon>download</icon>
                    </button>
                }
                <placeos-report-metric-guide
                    title="Table column calculations"
                    [items]="table_metric_guide"
                    [inline]="true"
                />
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="products()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'FORM.NAME' | translate,
                            size: 'minmax(8.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'booking_count',
                            name: 'RESOURCE.BOOKINGS' | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'booked_count',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_BOOKED'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'asset_count',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_AVAILABLE'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
        </div>
    `, imports: [
      SimpleTableComponent,
      TranslatePipe,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssetReportProductUsageComponent, { className: "AssetReportProductUsageComponent", filePath: "apps/concierge/src/app/reports/assets/asset-report-product-usage.component.ts", lineNumber: 122 });
})();

// apps/concierge/src/app/reports/assets/asset-report-users.component.ts
var _c04 = (a0) => ({ key: "name", name: a0, size: "minmax(8.5rem, auto)", sticky: "start" });
var _c14 = (a0) => ({ key: "booking_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c24 = (a0) => ({ key: "asset_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c34 = (a0) => ({ key: "asset_types", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c44 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
function AssetReportUsersComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function AssetReportUsersComponent_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.download());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "download");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
  }
}
var TABLE_METRIC_GUIDE4 = [
  {
    label: "Bookings",
    description: "Linked events hosted by the user in the selected asset report period."
  },
  {
    label: "Assets booked",
    description: "Distinct asset IDs from active asset request bookings made for the user."
  },
  {
    label: "Asset types",
    description: "Distinct product names matched from the user's booked asset IDs."
  }
];
var AssetReportUsersComponent = class _AssetReportUsersComponent {
  constructor() {
    this._state = inject(AssetsReportService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE4;
    this._stats = this._state.stats;
    this.users = computed(
      () => {
        const { events, bookings, products } = this._stats();
        const data = unique(events, "host").map((user_event) => {
          const host_bookings = bookings.filter((b) => b.booked_by_email === user_event.host);
          const booked_assets = unique(host_bookings.map((_) => _.asset_ids).flat());
          const booked_products = unique(booked_assets.map((i) => products.find((p) => p.assets.find((_) => _.id === i))?.name));
          return {
            name: user_event.organiser?.name || user_event.organiser?.email || user_event.host,
            booking_count: events.filter((event) => event.host === user_event.host).length,
            asset_count: booked_assets.length,
            asset_types: booked_products.length || 0
          };
        });
        return data;
      },
      ...ngDevMode ? [{ debugName: "users" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      downloadFile("report-assets-users.csv", jsonToCsv(this.users()));
    };
  }
  static {
    this.\u0275fac = function AssetReportUsersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetReportUsersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssetReportUsersComponent, selectors: [["asset-report-users"]], inputs: { print: [1, "print"] }, decls: 14, vars: 36, consts: [[1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"]], template: function AssetReportUsersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, AssetReportUsersComponent_Conditional_5_Template, 5, 6, "button", 3);
        \u0275\u0275element(6, "placeos-report-metric-guide", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 5);
        \u0275\u0275element(8, "simple-table", 6);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "APP.CONCIERGE.REPORTS_ASSETS_REQUESTEES"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.users())("columns", \u0275\u0275pureFunction4(31, _c44, \u0275\u0275pureFunction1(23, _c04, \u0275\u0275pipeBind1(9, 13, "FORM.NAME")), \u0275\u0275pureFunction1(25, _c14, \u0275\u0275pipeBind1(10, 15, "RESOURCE.BOOKINGS")), \u0275\u0275pureFunction1(27, _c24, \u0275\u0275pipeBind1(11, 17, "APP.CONCIERGE.REPORTS_ASSETS_BOOKED")), \u0275\u0275pureFunction1(29, _c34, \u0275\u0275pipeBind1(12, 19, "APP.CONCIERGE.REPORTS_ASSETS_TYPES"))))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
      }
    }, dependencies: [
      SimpleTableComponent,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetReportUsersComponent, [{
    type: Component,
    args: [{ selector: "asset-report-users", template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_ASSETS_REQUESTEES' | translate }}
                </h3>
                @if (!print()) {
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                        (click)="download()"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                        "
                    >
                        <icon>download</icon>
                    </button>
                }
                <placeos-report-metric-guide
                    title="Table column calculations"
                    [items]="table_metric_guide"
                    [inline]="true"
                />
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="users()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'FORM.NAME' | translate,
                            size: 'minmax(8.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'booking_count',
                            name: 'RESOURCE.BOOKINGS' | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'asset_count',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_BOOKED'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'asset_types',
                            name:
                                'APP.CONCIERGE.REPORTS_ASSETS_TYPES'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
        </div>
    `, imports: [
      SimpleTableComponent,
      TranslatePipe,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssetReportUsersComponent, { className: "AssetReportUsersComponent", filePath: "apps/concierge/src/app/reports/assets/asset-report-users.component.ts", lineNumber: 120 });
})();

// apps/concierge/src/app/reports/assets/assets-report.component.ts
function AssetsReportComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "placeos-report-metric-guide", 2)(1, "asset-report-overall")(2, "asset-report-daily-usage", 3)(3, "asset-report-product-usage", 3)(4, "asset-report-users", 3)(5, "asset-report-expired-items", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("absolute", true)("items", ctx_r0.metric_guide);
    \u0275\u0275advance(2);
    \u0275\u0275property("print", ctx_r0.printing());
    \u0275\u0275advance();
    \u0275\u0275property("print", ctx_r0.printing());
    \u0275\u0275advance();
    \u0275\u0275property("print", ctx_r0.printing());
    \u0275\u0275advance();
    \u0275\u0275property("print", ctx_r0.printing());
  }
}
var METRIC_GUIDE = [
  {
    label: "Business days",
    description: "Number of business days in the selected reporting range."
  },
  {
    label: "Total bookings",
    description: "All asset request bookings returned for the selected dates and zones, including active, rejected, and cancelled records."
  },
  {
    label: "Active / Rejected / Cancelled",
    description: "Active excludes cancelled and rejected bookings. Rejected uses bookings with cancelled or rejected status. Cancelled uses bookings flagged as cancelled."
  },
  {
    label: "Average length",
    description: "Average duration of linked events for the active asset requests."
  },
  {
    label: "Total and unique booked items",
    description: "Total booked items sums asset IDs on active requests. Unique items counts product groups that contain at least one booked asset."
  },
  {
    label: "Expired items",
    description: "Purchase orders with expected service end dates before the selected report start date."
  }
];
var AssetsReportComponent = class _AssetsReportComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._state = inject(AssetsReportService);
    this._route = inject(ActivatedRoute);
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metric_guide = METRIC_GUIDE;
    this._stats = this._state.stats;
    this.total_count = computed(
      () => this._stats()?.total_booked_items || 0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._state.loading;
    this.has_data = computed(
      () => !!this.total_count(),
      ...ngDevMode ? [{ debugName: "has_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.downloadReport = () => this._state.downloadReport();
    this.generateReport = () => this._state.generateReport();
  }
  ngOnInit() {
    this.subscription("route.query", this._route.queryParamMap.subscribe((params) => this._state.setOptions(reportQueryOptions(params))));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275AssetsReportComponent_BaseFactory;
      return function AssetsReportComponent_Factory(__ngFactoryType__) {
        return (\u0275AssetsReportComponent_BaseFactory || (\u0275AssetsReportComponent_BaseFactory = \u0275\u0275getInheritedFactory(_AssetsReportComponent)))(__ngFactoryType__ || _AssetsReportComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssetsReportComponent, selectors: [["", "report-assets", ""]], features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 4, consts: [[3, "printing", "download", "generate", "loading", "has_data"], ["header", "APP.CONCIERGE.REPORTS_ASSETS_HEADER", 3, "loading", "has_data"], [3, "absolute", "items"], [3, "print"]], template: function AssetsReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "reports-options", 0);
        \u0275\u0275listener("printing", function AssetsReportComponent_Template_reports_options_printing_0_listener($event) {
          return ctx.printing.set($event);
        })("download", function AssetsReportComponent_Template_reports_options_download_0_listener() {
          return ctx.downloadReport();
        })("generate", function AssetsReportComponent_Template_reports_options_generate_0_listener() {
          return ctx.generateReport();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "report-page", 1);
        \u0275\u0275template(2, AssetsReportComponent_ng_template_2_Template, 6, 6, "ng-template");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("loading", ctx.loading())("has_data", ctx.has_data());
        \u0275\u0275advance();
        \u0275\u0275property("loading", ctx.loading())("has_data", ctx.has_data());
      }
    }, dependencies: [
      ReportPageComponent,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      AssetReportDailyUsageComponent,
      AssetReportExpiredItemsComponent,
      AssetReportOverallComponent,
      AssetReportProductUsageComponent,
      AssetReportUsersComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=assets-report.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetsReportComponent, [{
    type: Component,
    args: [{ selector: "[report-assets]", template: `
        <reports-options
            (printing)="printing.set($event)"
            [loading]="loading()"
            [has_data]="has_data()"
            (download)="downloadReport()"
            (generate)="generateReport()"
        />
        <report-page
            header="APP.CONCIERGE.REPORTS_ASSETS_HEADER"
            [loading]="loading()"
            [has_data]="has_data()"
        >
            <ng-template>
                <placeos-report-metric-guide
                    [absolute]="true"
                    [items]="metric_guide"
                />
                <asset-report-overall></asset-report-overall>
                <asset-report-daily-usage
                    [print]="printing()"
                ></asset-report-daily-usage>
                <asset-report-product-usage
                    [print]="printing()"
                ></asset-report-product-usage>
                <asset-report-users [print]="printing()"></asset-report-users>
                <asset-report-expired-items
                    [print]="printing()"
                ></asset-report-expired-items>
            </ng-template>
        </report-page>
    `, imports: [
      ReportPageComponent,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      AssetReportDailyUsageComponent,
      AssetReportExpiredItemsComponent,
      AssetReportOverallComponent,
      AssetReportProductUsageComponent,
      AssetReportUsersComponent
    ], styles: ["/* angular:styles/component:css;62f1948e80f1d37fbfc7dd0fe5a3ff76993e7e5f074002a0c62e64986fc743cb;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/assets/assets-report.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=assets-report.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssetsReportComponent, { className: "AssetsReportComponent", filePath: "apps/concierge/src/app/reports/assets/assets-report.component.ts", lineNumber: 105 });
})();
export {
  AssetsReportComponent
};
//# debugId=615f133c-76ef-563c-81db-a5d2275ccb26
//# sourceMappingURL=assets-report.component-HF7PLZVN.js.map
