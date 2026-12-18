import {
  DurationPipe
} from "./chunk-GIG377GF.js";
import {
  differenceInBusinessDays
} from "./chunk-WKPWFUT5.js";
import {
  ArcElement,
  CategoryScale,
  Chart,
  LineController,
  LineElement,
  LinearScale,
  PieController,
  PointElement,
  plugin_legend,
  plugin_tooltip
} from "./chunk-KJOUMDH2.js";
import {
  ReportPageComponent,
  ReportsOptionsComponent
} from "./chunk-G6XVCYTP.js";
import {
  REMOVE_KEYS,
  ReportMetricGuideComponent,
  ReportsStateService,
  reportUsesRegion
} from "./chunk-DUAFG7W7.js";
import {
  activeReportBookings,
  formatReportPercentage,
  noShowReportBookings,
  reportBookingStatus,
  reportBookingStatusStats,
  reportQueryOptions,
  reportStatusColor
} from "./chunk-D4V4O66C.js";
import "./chunk-7KL3BVGC.js";
import "./chunk-QXQ6ZSEM.js";
import "./chunk-U2OP6GQG.js";
import "./chunk-3WMHSTNE.js";
import {
  SimpleTableComponent
} from "./chunk-U766LKBZ.js";
import {
  parse
} from "./chunk-OLN7MVB6.js";
import "./chunk-4HQB5JZM.js";
import "./chunk-C4ON5NBK.js";
import "./chunk-MSCJ4SKK.js";
import "./chunk-TRZIB4UH.js";
import "./chunk-Z4WZIJHQ.js";
import "./chunk-JH5367UE.js";
import "./chunk-V65BKEKC.js";
import "./chunk-Y2GAJUC6.js";
import "./chunk-E3B7GXP6.js";
import "./chunk-BS7MAMOO.js";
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
  OrganisationService,
  SettingsService
} from "./chunk-K4US7MPE.js";
import {
  assets_exports,
  downloadFile,
  endOfDay,
  format,
  formatDuration,
  i18n,
  isSameDay,
  jsonToCsv,
  orThrow,
  startOfDay,
  toZonedTime,
  unique
} from "./chunk-D4WGAXOH.js";
import "./chunk-4DOPOL5G.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute
} from "./chunk-KUSGQA2R.js";
import {
  AsyncPipe,
  CommonModule,
  Component,
  DatePipe,
  Injectable,
  Input,
  NgTemplateOutlet,
  Pipe,
  ViewChild,
  computed,
  effect,
  formatDate,
  inject,
  input,
  linkedSignal,
  resource,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction8,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuerySignal
} from "./chunk-6ACOTTYN.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/assets/src/lib/parking-space.pipe.ts
var PARKING_SPACE_LIST = [];
var EMPTY_PARKING_SPACE = {};
var UNALLOCATED_PARKING_SPACE = {
  identifier: "Unallocated"
};
var ParkingSpacePipe = class _ParkingSpacePipe {
  /**
   * Resolve a parking space asset_id into its Asset
   * @param asset_id ID of the parking space asset
   */
  async transform(asset_id) {
    if (!asset_id)
      return EMPTY_PARKING_SPACE;
    if (asset_id.startsWith("unallocated"))
      return UNALLOCATED_PARKING_SPACE;
    const cached = PARKING_SPACE_LIST.find(({ id }) => id === asset_id);
    if (cached)
      return cached;
    const space = await assets_exports.show({ id: asset_id }).then(orThrow).catch(() => null);
    if (space) {
      PARKING_SPACE_LIST.push(space);
      return space;
    }
    return EMPTY_PARKING_SPACE;
  }
  static {
    this.\u0275fac = function ParkingSpacePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingSpacePipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "parkingSpace", type: _ParkingSpacePipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingSpacePipe, [{
    type: Pipe,
    args: [{
      name: "parkingSpace"
    }]
  }], null, null);
})();

// apps/concierge/src/app/reports/parking/parking-report.service.ts
var ParkingReportService = class _ParkingReportService {
  constructor() {
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._report = inject(ReportsStateService);
    this._options = signal(
      {},
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._report.loading;
    this.options = this._options.asReadonly();
    this.bookings = computed(
      () => this._report.bookings(),
      ...ngDevMode ? [{ debugName: "bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.daily_stats = computed(
      () => {
        const bookings = this.bookings();
        const days = {};
        for (const booking of bookings) {
          const date = this.formatBookingDate(booking.date, "yyyy-MM-dd");
          if (!days[date]) {
            days[date] = {
              date: booking.date,
              bookings: []
            };
          }
          days[date].bookings.push(booking);
        }
        return days;
      },
      ...ngDevMode ? [{ debugName: "daily_stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._params = computed(() => {
      const use_region = this.use_region;
      const building = this._org.active_building();
      const region = this._org.active_region();
      let zones = (this._options().zones || []).filter((z) => z !== -1 && z !== "All");
      if (!zones.length) {
        zones = (use_region ? this._org.levelsForRegion(region) : this._org.levelsForBuilding(building)).filter((_) => _.tags.includes("parking")).map((_) => _.id);
      }
      return {
        zones,
        scope_id: use_region ? region?.id : building?.id,
        version: this._report.inventory_version()
      };
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: (a, b) => JSON.stringify(a) === JSON.stringify(b) }));
    this._counts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_counts" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._params(),
      defaultValue: {},
      loader: async ({ params: { zones, scope_id } }) => {
        if (!zones.length || !scope_id)
          return {};
        const spaces = await this._report.queryParkingSpaces(scope_id).catch(() => []);
        const list = zones.map((z) => [
          z,
          spaces.filter((space) => space.zones?.includes(z)).length
        ]);
        const mapping = {};
        list.forEach(([id, count]) => mapping[id] = Math.max(count || 0, 1));
        return mapping;
      }
    }));
    this.counts = this._counts.value;
  }
  /** Whether the parking report covers the active region */
  get use_region() {
    return reportUsesRegion(this._settings, "parking");
  }
  get timezone() {
    return this._settings.get("app.parking.use_building_timezone") ?? this._settings.get("app.bookings.use_building_timezone") ? this._org.building?.timezone || "" : "";
  }
  get time_format() {
    return this._settings.time_format;
  }
  formatBookingDate(date, format_string) {
    return format(this.timezone ? toZonedTime(date, this.timezone) : date, format_string);
  }
  setOptions(options) {
    this._options.set(__spreadValues(__spreadValues({}, this._options()), options));
    this._report.setOptions(__spreadProps(__spreadValues({}, options), { type: "parking" }));
  }
  generateReport() {
    this._report.setOptions({ type: "parking" });
    this._report.generateReport();
  }
  async downloadReport() {
    const options = this._options();
    const bookings = this.bookings();
    if (!bookings?.length)
      return;
    const start = Number.isFinite(options.start) ? options.start : bookings[0].date;
    const end = Number.isFinite(options.end) ? options.end : start;
    const is_same = isSameDay(start, end);
    const date = is_same ? format(start, "yyyy-MM-dd") : `${format(start, "yyyy-MM-dd")}-${format(end, "yyyy-MM-dd")}`;
    downloadFile(`report+parking+${date}.csv`, jsonToCsv(bookings.map((booking) => {
      const b = booking.toJSON();
      const fmt_str = "MMM d, y, h:mm a";
      b.start = formatDate(b.booking_start * 1e3, fmt_str, "en");
      b.end = formatDate(b.booking_end * 1e3, fmt_str, "en");
      for (const key of REMOVE_KEYS)
        delete b[key];
      return b;
    })));
  }
  static {
    this.\u0275fac = function ParkingReportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingReportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ParkingReportService, factory: _ParkingReportService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingReportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// apps/concierge/src/app/reports/parking/parking-report-charts.component.ts
var _c0 = ["dailyChart"];
var _c1 = ["levelChart"];
var LEVEL_COLORS = [
  "rgb(59, 130, 246)",
  "rgb(16, 185, 129)",
  "rgb(245, 158, 11)",
  "rgb(239, 68, 68)",
  "rgb(139, 92, 246)",
  "rgb(236, 72, 153)",
  "rgb(20, 184, 166)",
  "rgb(249, 115, 22)"
];
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, PieController, ArcElement, plugin_tooltip, plugin_legend);
var ParkingReportChartsComponent = class _ParkingReportChartsComponent extends AsyncHandler {
  constructor() {
    super();
    this._state = inject(ParkingReportService);
    this._org = inject(OrganisationService);
    this._bookings = this._state.bookings;
    this._counts = this._state.counts;
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.levels = computed(
      () => {
        const counts = this._counts();
        let zones = Object.keys(counts);
        if (!zones.length) {
          zones = (this._state.use_region ? this._org.levelsForRegion() : this._org.levelsForBuilding()).filter((_) => _.tags.includes("parking")).map((_) => _.id);
        }
        return zones;
      },
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.daily_data = computed(
      () => {
        const bookings = activeReportBookings(this._bookings());
        const levels = this.levels();
        const dates = unique(bookings.map((b) => format(b.date, "yyyy-MM-dd"))).sort();
        const series = levels.map((level) => ({
          level,
          data: dates.map((date) => bookings.filter((b) => format(b.date, "yyyy-MM-dd") === date && b.zones?.includes(level)).length)
        }));
        return { dates, series };
      },
      ...ngDevMode ? [{ debugName: "daily_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level_counts = computed(
      () => {
        const bookings = activeReportBookings(this._bookings());
        return this.levels().map((level) => ({
          level,
          count: bookings.filter((b) => b.zones?.includes(level)).length
        }));
      },
      ...ngDevMode ? [{ debugName: "level_counts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._daily_chart_el = viewChild(
      "dailyChart",
      ...ngDevMode ? [{ debugName: "_daily_chart_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level_chart_el = viewChild(
      "levelChart",
      ...ngDevMode ? [{ debugName: "_level_chart_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._day_chart = null;
    this._level_chart = null;
    effect(() => {
      this.daily_data();
      this.level_counts();
      this.print();
      this._daily_chart_el();
      this._level_chart_el();
      this.timeout("update", () => this.updateCharts(), 50);
    });
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._day_chart?.destroy();
    this._level_chart?.destroy();
  }
  updateCharts() {
    this.timeout("update_charts", () => {
      this.updateDailyChart(this.daily_data());
      this.updateLevelChart(this.level_counts());
    }, 50);
  }
  levelName(id) {
    const level = this._org.levelWithID([id]);
    return level?.display_name || level?.name || "";
  }
  updateDailyChart({ dates, series }) {
    const el = this._daily_chart_el()?.nativeElement;
    if (!el)
      return;
    this._day_chart?.destroy();
    this._day_chart = new Chart(el, {
      type: "line",
      data: {
        labels: dates.map((_) => format(parse(_, "yyyy-MM-dd", Date.now()), "dd MMM")),
        datasets: series.map((s, i) => ({
          label: this.levelName(s.level),
          data: s.data,
          borderColor: LEVEL_COLORS[i % LEVEL_COLORS.length],
          backgroundColor: LEVEL_COLORS[i % LEVEL_COLORS.length],
          fill: false,
          tension: 0.3
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: this.print() ? false : void 0,
        plugins: {
          legend: { display: true, position: "bottom" }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
  updateLevelChart(level_counts) {
    const el = this._level_chart_el()?.nativeElement;
    if (!el)
      return;
    const list = level_counts.map((_, i) => __spreadProps(__spreadValues({}, _), {
      color: LEVEL_COLORS[i % LEVEL_COLORS.length]
    })).filter((_) => _.count > 0);
    const labels = list.map((_) => this.levelName(_.level));
    const data = list.map((_) => _.count);
    this._level_chart?.destroy();
    this._level_chart = new Chart(el, {
      type: "pie",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: list.map((_) => _.color)
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: this.print() ? false : void 0,
        plugins: {
          legend: {
            position: "right"
          }
        }
      }
    });
  }
  static {
    this.\u0275fac = function ParkingReportChartsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingReportChartsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParkingReportChartsComponent, selectors: [["parking-report-charts"]], viewQuery: function ParkingReportChartsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._daily_chart_el, _c0, 5)(ctx._level_chart_el, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { print: [1, "print"] }, features: [\u0275\u0275InheritDefinitionFeature], decls: 17, vars: 14, consts: [["dailyChart", ""], ["levelChart", ""], [1, "flex", "w-full", "items-center", "space-x-4", "px-4", 3, "resize"], [1, "border-base-300", "bg-base-100", "h-72", "w-1/2", "flex-1", "rounded-sm", "border", "shadow"], [1, "border-base-200", "border-b", "p-4", "text-xl", "font-bold"], [1, "mx-auto", "h-56", "w-full", "max-w-full", "p-2"], ["role", "img"], [1, "mx-auto", "h-56", "w-[24rem]", "max-w-full", "p-2"]], template: function ParkingReportChartsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 2);
        \u0275\u0275domListener("resize", function ParkingReportChartsComponent_Template_div_resize_0_listener() {
          return ctx.updateCharts();
        }, \u0275\u0275resolveWindow);
        \u0275\u0275domElementStart(1, "div", 3)(2, "div", 4);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(5, "div", 5);
        \u0275\u0275domElement(6, "canvas", 6, 0);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(9, "div", 3)(10, "div", 4);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(13, "div", 7);
        \u0275\u0275domElement(14, "canvas", 6, 1);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275domElementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("is-print", ctx.print());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "APP.CONCIERGE.REPORTS_ACTIVE_BOOKINGS_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 8, "APP.CONCIERGE.REPORTS_ACTIVE_BOOKINGS_HEADER"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 10, "APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(16, 12, "APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER"));
      }
    }, dependencies: [TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.is-print[_ngcontent-%COMP%]   canvas[_ngcontent-%COMP%] {\n  width: 20rem !important;\n}\n/*# sourceMappingURL=parking-report-charts.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingReportChartsComponent, [{
    type: Component,
    args: [{ selector: "parking-report-charts", template: `
        <div
            class="flex w-full items-center space-x-4 px-4"
            [class.is-print]="print()"
            (window:resize)="updateCharts()"
        >
            <div
                class="border-base-300 bg-base-100 h-72 w-1/2 flex-1 rounded-sm border shadow"
            >
                <div class="border-base-200 border-b p-4 text-xl font-bold">
                    {{
                        'APP.CONCIERGE.REPORTS_ACTIVE_BOOKINGS_HEADER'
                            | translate
                    }}
                </div>
                <div class="mx-auto h-56 w-full max-w-full p-2">
                    <canvas
                        #dailyChart
                        role="img"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_ACTIVE_BOOKINGS_HEADER'
                                | translate
                        "
                    ></canvas>
                </div>
            </div>
            <div
                class="border-base-300 bg-base-100 h-72 w-1/2 flex-1 rounded-sm border shadow"
            >
                <div class="border-base-200 border-b p-4 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER' | translate }}
                </div>
                <div class="mx-auto h-56 w-[24rem] max-w-full p-2">
                    <canvas
                        #levelChart
                        role="img"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER'
                                | translate
                        "
                    ></canvas>
                </div>
            </div>
        </div>
    `, imports: [TranslatePipe], styles: ["/* angular:styles/component:css;777ee74eb31c02bd97ad1617c574db4ec143388923951c9989316a8995b2a4d6;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/parking/parking-report-charts.component.ts */\n:host {\n  display: block;\n}\n.is-print canvas {\n  width: 20rem !important;\n}\n/*# sourceMappingURL=parking-report-charts.component.css.map */\n"] }]
  }], () => [], { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }], _daily_chart_el: [{ type: ViewChild, args: ["dailyChart", { isSignal: true }] }], _level_chart_el: [{ type: ViewChild, args: ["levelChart", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParkingReportChartsComponent, { className: "ParkingReportChartsComponent", filePath: "apps/concierge/src/app/reports/parking/parking-report-charts.component.ts", lineNumber: 112 });
})();

// apps/concierge/src/app/reports/parking/parking-report-daily-usage.component.ts
var _c02 = (a0, a1) => ({ key: "date", name: a0, content: a1, size: "minmax(6.5rem, auto)", sticky: "start" });
var _c12 = (a0) => ({ key: "booking_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c2 = (a0) => ({ key: "host_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c3 = () => ({ key: "active_count", name: "Active", size: "minmax(5rem, auto)", align: "end" });
var _c4 = (a0) => ({ key: "cancelled_count", name: "Rejected", content: a0, size: "minmax(5rem, auto)", align: "end" });
var _c5 = (a0) => ({ key: "deleted_count", name: "Cancelled", content: a0, size: "minmax(5rem, auto)", align: "end" });
var _c6 = (a0, a1) => ({ key: "no_show_count", name: a0, content: a1, size: "minmax(5rem, auto)", align: "end" });
var _c7 = (a0) => ({ key: "booked_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c8 = (a0, a1, a2, a3, a4, a5, a6, a7) => [a0, a1, a2, a3, a4, a5, a6, a7];
function ParkingReportDailyUsageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function ParkingReportDailyUsageComponent_Conditional_5_Template_button_click_0_listener() {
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
function ParkingReportDailyUsageComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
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
function ParkingReportDailyUsageComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = ctx.data;
    const row_r5 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPercent(data_r4, row_r5.booked_count), " ");
  }
}
function ParkingReportDailyUsageComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r6 = ctx.data;
    const row_r7 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPercent(data_r6, row_r7.active_count), " ");
  }
}
var TABLE_METRIC_GUIDE = [
  {
    label: "Unique",
    description: "Number of distinct parking asset IDs booked on the day."
  },
  {
    label: "Host count",
    description: "Number of distinct booking user emails on the day."
  },
  {
    label: "Active",
    description: "Bookings on the day that are not deleted and not cancelled."
  },
  {
    label: "Rejected / Cancelled",
    description: "Displayed as count and percentage of total bookings for that day."
  },
  {
    label: "No shows",
    description: "Active bookings on the day that ended without a check-in; shown as count and percentage of active bookings."
  },
  {
    label: "Booking count",
    description: "Total parking bookings recorded for the day."
  }
];
var ParkingReportDailyUsageComponent = class _ParkingReportDailyUsageComponent {
  constructor() {
    this._state = inject(ParkingReportService);
    this._daily_stats = this._state.daily_stats;
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE;
    this.daily_stats = computed(
      () => {
        const days = this._daily_stats();
        const list = [];
        for (const date in days) {
          list.push({
            date,
            booking_count: unique(days[date].bookings, "asset_id").length,
            host_count: unique(days[date].bookings, "user_email").length,
            active_count: days[date].bookings.filter((booking) => !booking.deleted && booking.status !== "cancelled").length,
            cancelled_count: days[date].bookings.filter((booking) => !booking.deleted && booking.status === "cancelled").length,
            deleted_count: days[date].bookings.filter((booking) => booking.deleted).length,
            no_show_count: noShowReportBookings(days[date].bookings).length,
            booked_count: days[date].bookings.length
          });
        }
        list.sort((a, b) => a.date.localeCompare(b.date));
        return list;
      },
      ...ngDevMode ? [{ debugName: "daily_stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      const data = this.daily_stats().map((booking) => __spreadProps(__spreadValues({}, booking), {
        cancelled_count: formatReportPercentage(booking.cancelled_count, booking.booked_count),
        deleted_count: formatReportPercentage(booking.deleted_count, booking.booked_count),
        no_show_count: formatReportPercentage(booking.no_show_count, booking.active_count)
      }));
      downloadFile("report-parking-daily-usage.csv", jsonToCsv(data));
    };
    this.formatPercent = formatReportPercentage;
  }
  static {
    this.\u0275fac = function ParkingReportDailyUsageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingReportDailyUsageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParkingReportDailyUsageComponent, selectors: [["parking-report-daily-usage"]], inputs: { print: [1, "print"] }, decls: 21, vars: 51, consts: [["date_template", ""], ["booking_percent_template", ""], ["no_show_percent_template", ""], [1, "border-base-300", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border", "shadow"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "min-w-0", "px-3", "wrap-break-word", "tabular-nums"], [1, "px-3"]], template: function ParkingReportDailyUsageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "h3", 5);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, ParkingReportDailyUsageComponent_Conditional_5_Template, 5, 6, "button", 6);
        \u0275\u0275element(6, "placeos-report-metric-guide", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 8);
        \u0275\u0275element(8, "simple-table", 9);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, ParkingReportDailyUsageComponent_ng_template_15_Template, 3, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(17, ParkingReportDailyUsageComponent_ng_template_17_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(19, ParkingReportDailyUsageComponent_ng_template_19_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const date_template_r8 = \u0275\u0275reference(16);
        const booking_percent_template_r9 = \u0275\u0275reference(18);
        const no_show_percent_template_r10 = \u0275\u0275reference(20);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "APP.CONCIERGE.REPORTS_DAILY_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.daily_stats())("columns", \u0275\u0275pureFunction8(42, _c8, \u0275\u0275pureFunction2(25, _c02, \u0275\u0275pipeBind1(9, 13, "FORM.DATE"), date_template_r8), \u0275\u0275pureFunction1(28, _c12, \u0275\u0275pipeBind1(10, 15, "APP.CONCIERGE.REPORTS_UNIQUE_HEADER")), \u0275\u0275pureFunction1(30, _c2, \u0275\u0275pipeBind1(11, 17, "APP.CONCIERGE.REPORTS_HOST_COUNT_HEADER")), \u0275\u0275pureFunction0(32, _c3), \u0275\u0275pureFunction1(33, _c4, booking_percent_template_r9), \u0275\u0275pureFunction1(35, _c5, booking_percent_template_r9), \u0275\u0275pureFunction2(37, _c6, \u0275\u0275pipeBind1(12, 19, "APP.CONCIERGE.REPORTS_NO_SHOWS"), no_show_percent_template_r10), \u0275\u0275pureFunction1(40, _c7, \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_BOOKING_COUNT_HEADER"))))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(14, 23, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingReportDailyUsageComponent, [{
    type: Component,
    args: [{ selector: "parking-report-daily-usage", template: `
        <div
            class="border-base-300 bg-base-100 m-4 overflow-hidden rounded-sm border shadow"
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
                    [data]="daily_stats()"
                    [columns]="[
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(6.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'booking_count',
                            name:
                                'APP.CONCIERGE.REPORTS_UNIQUE_HEADER'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'host_count',
                            name:
                                'APP.CONCIERGE.REPORTS_HOST_COUNT_HEADER'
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
                            key: 'no_show_count',
                            name: 'APP.CONCIERGE.REPORTS_NO_SHOWS' | translate,
                            content: no_show_percent_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'booked_count',
                            name:
                                'APP.CONCIERGE.REPORTS_BOOKING_COUNT_HEADER'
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
                    {{ formatPercent(data, row.booked_count) }}
                </span>
            </ng-template>
            <ng-template
                #no_show_percent_template
                let-data="data"
                let-row="row"
            >
                <span class="px-3">
                    {{ formatPercent(data, row.active_count) }}
                </span>
            </ng-template>
        </div>
    `, imports: [
      CommonModule,
      TranslatePipe,
      SimpleTableComponent,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParkingReportDailyUsageComponent, { className: "ParkingReportDailyUsageComponent", filePath: "apps/concierge/src/app/reports/parking/parking-report-daily-usage.component.ts", lineNumber: 191 });
})();

// apps/concierge/src/app/reports/parking/parking-report-list.component.ts
var _c03 = (a0, a1) => ({ key: "asset_id", name: a0, content: a1, size: "minmax(4.75rem, auto)", sticky: "start" });
var _c13 = (a0, a1) => ({ key: "date", name: a0, content: a1, size: "minmax(7rem, auto)" });
var _c22 = (a0, a1) => ({ key: "duration", name: a0, content: a1, size: "minmax(4.75rem, auto)", align: "end" });
var _c32 = (a0) => ({ key: "host", name: a0, size: "minmax(5.5rem, auto)" });
var _c42 = (a0) => ({ key: "plate_number", name: a0, size: "minmax(6rem, auto)" });
var _c52 = (a0) => ({ key: "checked_in", name: a0, size: "minmax(5.5rem, auto)" });
var _c62 = (a0, a1) => ({ key: "checked_in_at", name: a0, content: a1, size: "minmax(5.5rem, auto)" });
var _c72 = (a0, a1) => ({ key: "status", name: a0, content: a1, size: "minmax(6.5rem, auto)" });
var _c82 = (a0, a1, a2, a3, a4, a5, a6, a7) => [a0, a1, a2, a3, a4, a5, a6, a7];
function ParkingReportListComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function ParkingReportListComponent_Conditional_4_Template_button_click_0_listener() {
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
function ParkingReportListComponent_ng_template_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "parkingSpace");
    \u0275\u0275pipe(3, "async");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const id_r3 = \u0275\u0275nextContext().data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, \u0275\u0275pipeBind1(2, 1, id_r3))?.identifier || id_r3, " ");
  }
}
function ParkingReportListComponent_ng_template_17_Conditional_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ParkingReportListComponent_ng_template_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ParkingReportListComponent_ng_template_17_Conditional_1_ng_container_0_Template, 1, 0, "ng-container", 15);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const empty_template_r4 = \u0275\u0275reference(28);
    \u0275\u0275property("ngTemplateOutlet", empty_template_r4);
  }
}
function ParkingReportListComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ParkingReportListComponent_ng_template_17_Conditional_0_Template, 4, 5, "span", 14)(1, ParkingReportListComponent_ng_template_17_Conditional_1_Template, 1, 1, "ng-container");
  }
  if (rf & 2) {
    const id_r3 = ctx.data;
    \u0275\u0275conditional(id_r3 ? 0 : 1);
  }
}
function ParkingReportListComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16)(1, "span", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 18);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(3, 3, row_r5.date, "mediumDate", ctx_r1.timezone), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind3(6, 7, row_r5.date, ctx_r1.time_format, ctx_r1.timezone), " \u2013 ", \u0275\u0275pipeBind3(7, 11, row_r5.date_end, ctx_r1.time_format, ctx_r1.timezone), " ");
  }
}
function ParkingReportListComponent_ng_template_21_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 1, row_r6.checked_in_at * 1e3, "shortTime", ctx_r1.timezone), " ");
  }
}
function ParkingReportListComponent_ng_template_21_Conditional_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ParkingReportListComponent_ng_template_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ParkingReportListComponent_ng_template_21_Conditional_1_ng_container_0_Template, 1, 0, "ng-container", 15);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const empty_template_r4 = \u0275\u0275reference(28);
    \u0275\u0275property("ngTemplateOutlet", empty_template_r4);
  }
}
function ParkingReportListComponent_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ParkingReportListComponent_ng_template_21_Conditional_0_Template, 3, 5, "span", 19)(1, ParkingReportListComponent_ng_template_21_Conditional_1_Template, 1, 1, "ng-container");
  }
  if (rf & 2) {
    const row_r6 = ctx.row;
    \u0275\u0275conditional(row_r6.checked_in_at ? 0 : 1);
  }
}
function ParkingReportListComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "duration");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, row_r7.duration, true), " ");
  }
}
function ParkingReportListComponent_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21)(1, "span", 22);
    \u0275\u0275element(2, "span", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const status_r8 = ctx.data;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%chip", ctx_r1.statusColor(status_r8));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", status_r8, " ");
  }
}
function ParkingReportListComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24)(1, "span", 25);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 26);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"));
  }
}
var TABLE_METRIC_GUIDE2 = [
  {
    label: "Bay number",
    description: "Resolves the booking asset ID to the parking space identifier."
  },
  {
    label: "Duration",
    description: "Formats the actual booked duration in hours and minutes."
  },
  {
    label: "Reserved for",
    description: "Booking user name, falling back to user email."
  },
  {
    label: "Checked in",
    description: "True when the booking checked-in flag is set."
  },
  {
    label: "Checked-in at",
    description: "Time the booking was checked in; empty when no check-in has been recorded."
  },
  {
    label: "Status",
    description: "Cancelled bookings show Cancelled; rejected bookings show Rejected; otherwise the booking status is shown, defaulting to tentative."
  }
];
var ParkingReportListComponent = class _ParkingReportListComponent {
  constructor() {
    this._state = inject(ParkingReportService);
    this._bookings = this._state.bookings;
    this._parking_space = new ParkingSpacePipe();
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE2;
    this.statusColor = reportStatusColor;
    this.parking_bookings = computed(
      () => {
        const list = [];
        for (const booking of this._bookings()) {
          list.push({
            asset_id: booking.asset_id,
            date: booking.date,
            date_end: booking.date_end || booking.booking_end * 1e3,
            duration: booking.duration,
            all_day: booking.all_day,
            host: booking.user_name || booking.user_email,
            plate_number: booking.extension_data?.plate_number || "",
            checked_in: i18n(booking.checked_in ? "COMMON.YES" : "COMMON.NO"),
            checked_in_at: booking.checked_in_at ? booking.checked_in_at : 0,
            status: reportBookingStatus(booking),
            self_registered: i18n(booking.extension_data?.self_registered ? "COMMON.YES" : "COMMON.NO")
          });
        }
        list.sort((a, b) => a.date - b.date);
        return list;
      },
      ...ngDevMode ? [{ debugName: "parking_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      const data = this.parking_bookings();
      for (const bkn of data) {
        bkn.date = this._state.formatBookingDate(bkn.date, "yyyy-MM-dd HH:mm");
        bkn.checked_in_at = bkn.checked_in_at ? this._state.formatBookingDate(bkn.checked_in_at * 1e3, "yyyy-MM-dd HH:mm") : "";
      }
      const rows = await Promise.all(data.map(async (bkn) => ({
        bay_number: await this._bayNumber(bkn.asset_id),
        date: bkn.date,
        duration: bkn.duration,
        all_day: bkn.all_day,
        host: bkn.host,
        plate_number: bkn.plate_number,
        checked_in: bkn.checked_in,
        checked_in_at: bkn.checked_in_at,
        status: bkn.status,
        self_registered: bkn.self_registered
      })));
      downloadFile("report-parking-daily-usage.csv", jsonToCsv(rows));
    };
  }
  get timezone() {
    return this._state.timezone;
  }
  get time_format() {
    return this._state.time_format;
  }
  async _bayNumber(asset_id) {
    if (!asset_id)
      return "";
    const space = await this._parking_space.transform(asset_id);
    return space.identifier || asset_id;
  }
  static {
    this.\u0275fac = function ParkingReportListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingReportListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParkingReportListComponent, selectors: [["parking-report-list"]], inputs: { print: [1, "print"] }, decls: 29, vars: 58, consts: [["bay_template", ""], ["date_template", ""], ["checked_in_at_template", ""], ["duration_template", ""], ["status_template", ""], ["empty_template", ""], [1, "border-base-300", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border", "shadow"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "min-w-0", "px-3", "py-1", "wrap-break-word"], [4, "ngTemplateOutlet"], [1, "flex", "min-w-0", "flex-wrap", "items-baseline", "gap-x-2", "px-3", "py-1", "tabular-nums"], [1, "whitespace-nowrap"], [1, "text-xs", "whitespace-nowrap", "opacity-60"], [1, "min-w-0", "px-3", "wrap-break-word", "tabular-nums"], [1, "min-w-0", "px-3", "wrap-break-word"], [1, "min-w-0", "px-3"], ["status-chip", "", 1, "capitalize"], ["dot", "", "aria-hidden", "true"], [1, "px-3", "opacity-50"], ["aria-hidden", "true"], [1, "sr-only"]], template: function ParkingReportListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "h3", 8);
        \u0275\u0275text(3, "Parking Bookings");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, ParkingReportListComponent_Conditional_4_Template, 5, 6, "button", 9);
        \u0275\u0275element(5, "placeos-report-metric-guide", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 11);
        \u0275\u0275element(7, "simple-table", 12);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(17, ParkingReportListComponent_ng_template_17_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(19, ParkingReportListComponent_ng_template_19_Template, 8, 15, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(21, ParkingReportListComponent_ng_template_21_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(23, ParkingReportListComponent_ng_template_23_Template, 3, 4, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(25, ParkingReportListComponent_ng_template_25_Template, 4, 3, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(27, ParkingReportListComponent_ng_template_27_Template, 6, 3, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const bay_template_r9 = \u0275\u0275reference(18);
        const date_template_r10 = \u0275\u0275reference(20);
        const checked_in_at_template_r11 = \u0275\u0275reference(22);
        const duration_template_r12 = \u0275\u0275reference(24);
        const status_template_r13 = \u0275\u0275reference(26);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(!ctx.print() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.parking_bookings())("columns", \u0275\u0275pureFunction8(49, _c82, \u0275\u0275pureFunction2(28, _c03, \u0275\u0275pipeBind1(8, 10, "APP.CONCIERGE.PARKING_BAY_NUMBER"), bay_template_r9), \u0275\u0275pureFunction2(31, _c13, \u0275\u0275pipeBind1(9, 12, "FORM.DATE"), date_template_r10), \u0275\u0275pureFunction2(34, _c22, \u0275\u0275pipeBind1(10, 14, "FORM.DURATION"), duration_template_r12), \u0275\u0275pureFunction1(37, _c32, \u0275\u0275pipeBind1(11, 16, "APP.CONCIERGE.PARKING_RESERVED_FOR")), \u0275\u0275pureFunction1(39, _c42, \u0275\u0275pipeBind1(12, 18, "BOOKINGS.PARKING_PLATE_NUMBER")), \u0275\u0275pureFunction1(41, _c52, \u0275\u0275pipeBind1(13, 20, "COMMON.CHECKED_IN")), \u0275\u0275pureFunction2(43, _c62, \u0275\u0275pipeBind1(14, 22, "COMMON.CHECKED_IN_AT"), checked_in_at_template_r11), \u0275\u0275pureFunction2(46, _c72, \u0275\u0275pipeBind1(15, 24, "COMMON.STATUS"), status_template_r13)))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(16, 26, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
      }
    }, dependencies: [
      CommonModule,
      NgTemplateOutlet,
      SimpleTableComponent,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      AsyncPipe,
      DatePipe,
      DurationPipe,
      TranslatePipe,
      ParkingSpacePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingReportListComponent, [{
    type: Component,
    args: [{ selector: "parking-report-list", template: `
        <div
            class="border-base-300 bg-base-100 m-4 overflow-hidden rounded-sm border shadow"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">Parking Bookings</h3>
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
                    [data]="parking_bookings()"
                    [columns]="[
                        {
                            key: 'asset_id',
                            name:
                                'APP.CONCIERGE.PARKING_BAY_NUMBER' | translate,
                            content: bay_template,
                            size: 'minmax(4.75rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(7rem, auto)',
                        },
                        {
                            key: 'duration',
                            name: 'FORM.DURATION' | translate,
                            content: duration_template,
                            size: 'minmax(4.75rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'host',
                            name:
                                'APP.CONCIERGE.PARKING_RESERVED_FOR'
                                | translate,
                            size: 'minmax(5.5rem, auto)',
                        },
                        {
                            key: 'plate_number',
                            name: 'BOOKINGS.PARKING_PLATE_NUMBER' | translate,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'checked_in',
                            name: 'COMMON.CHECKED_IN' | translate,
                            size: 'minmax(5.5rem, auto)',
                        },
                        {
                            key: 'checked_in_at',
                            name: 'COMMON.CHECKED_IN_AT' | translate,
                            content: checked_in_at_template,
                            size: 'minmax(5.5rem, auto)',
                        },
                        {
                            key: 'status',
                            name: 'COMMON.STATUS' | translate,
                            content: status_template,
                            size: 'minmax(6.5rem, auto)',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
            <!-- A report shows each value in full, so long values wrap -->
            <ng-template #bay_template let-id="data">
                @if (id) {
                    <span class="min-w-0 px-3 py-1 wrap-break-word">
                        {{ (id | parkingSpace | async)?.identifier || id }}
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <ng-template #date_template let-row="row">
                <span
                    class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 py-1 tabular-nums"
                >
                    <span class="whitespace-nowrap">
                        {{ row.date | date: 'mediumDate' : timezone }}
                    </span>
                    <span class="text-xs whitespace-nowrap opacity-60">
                        {{ row.date | date: time_format : timezone }} &ndash;
                        {{ row.date_end | date: time_format : timezone }}
                    </span>
                </span>
            </ng-template>
            <ng-template #checked_in_at_template let-row="row">
                @if (row.checked_in_at) {
                    <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                        {{
                            row.checked_in_at * 1000
                                | date: 'shortTime' : timezone
                        }}
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <ng-template #duration_template let-row="row">
                <span class="min-w-0 px-3 wrap-break-word">
                    {{ row.duration | duration: true }}
                </span>
            </ng-template>
            <ng-template #status_template let-status="data">
                <span class="min-w-0 px-3">
                    <span
                        status-chip
                        class="capitalize"
                        [style.--chip]="statusColor(status)"
                    >
                        <span dot aria-hidden="true"></span>
                        {{ status }}
                    </span>
                </span>
            </ng-template>
            <!-- Matches the table's own empty cell -->
            <ng-template #empty_template>
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            </ng-template>
        </div>
    `, imports: [
      CommonModule,
      SimpleTableComponent,
      DurationPipe,
      TranslatePipe,
      ParkingSpacePipe,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParkingReportListComponent, { className: "ParkingReportListComponent", filePath: "apps/concierge/src/app/reports/parking/parking-report-list.component.ts", lineNumber: 220 });
})();

// apps/concierge/src/app/reports/parking/parking-report-no-shows.component.ts
var _c04 = (a0, a1) => ({ key: "host", name: a0, content: a1, size: "minmax(8.5rem, auto)", sticky: "start" });
var _c14 = (a0) => ({ key: "count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c23 = (a0, a1) => [a0, a1];
function ParkingReportNoShowsComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function ParkingReportNoShowsComponent_Conditional_5_Template_button_click_0_listener() {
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
function ParkingReportNoShowsComponent_ng_template_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r3.email, " ");
  }
}
function ParkingReportNoShowsComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10)(1, "span", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ParkingReportNoShowsComponent_ng_template_11_Conditional_3_Template, 2, 1, "span", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r3.host);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r3.email && row_r3.email !== row_r3.host ? 3 : -1);
  }
}
function ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const incident_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", incident_r4.location, " ");
  }
}
function ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_13_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_13_ng_container_0_Template, 1, 0, "ng-container", 21);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(3);
    const empty_template_r5 = \u0275\u0275reference(16);
    \u0275\u0275property("ngTemplateOutlet", empty_template_r5);
  }
}
function ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const bay_r6 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", bay_r6, " ");
  }
}
function ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_16_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_16_ng_container_0_Template, 1, 0, "ng-container", 21);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(3);
    const empty_template_r5 = \u0275\u0275reference(16);
    \u0275\u0275property("ngTemplateOutlet", empty_template_r5);
  }
}
function ParkingReportNoShowsComponent_ng_template_13_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "parkingSpace");
    \u0275\u0275pipe(2, "async");
    \u0275\u0275elementStart(3, "tr")(4, "td", 18);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementStart(7, "span", 19);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 20);
    \u0275\u0275conditionalCreate(12, ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_12_Template, 1, 1)(13, ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_13_Template, 1, 1, "ng-container");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 20);
    \u0275\u0275conditionalCreate(15, ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_15_Template, 1, 1)(16, ParkingReportNoShowsComponent_ng_template_13_For_15_Conditional_16_Template, 1, 1, "ng-container");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const incident_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    const bay_r7 = \u0275\u0275storeLet(\u0275\u0275pipeBind1(2, 7, \u0275\u0275pipeBind1(1, 5, incident_r4.asset_id))?.identifier || incident_r4.asset_id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(6, 10, incident_r4.date, "mediumDate", ctx_r1.timezone), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind3(9, 14, incident_r4.date, ctx_r1.time_format, ctx_r1.timezone), " \u2013 ", \u0275\u0275pipeBind3(10, 18, incident_r4.date_end, ctx_r1.time_format, ctx_r1.timezone), " ");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(incident_r4.location ? 12 : 13);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(bay_r7 ? 15 : 16);
  }
}
function ParkingReportNoShowsComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "table", 14)(2, "thead", 15)(3, "tr")(4, "th", 16);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 16);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 16);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "tbody", 17);
    \u0275\u0275repeaterCreate(14, ParkingReportNoShowsComponent_ng_template_13_For_15_Template, 17, 22, "tr", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r8 = ctx.row;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 3, "FORM.DATE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "COMMON.LOCATION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 7, "APP.CONCIERGE.PARKING_BAY_NUMBER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(row_r8.incidents);
  }
}
function ParkingReportNoShowsComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22)(1, "span", 23);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 24);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"));
  }
}
var ParkingReportNoShowsComponent = class _ParkingReportNoShowsComponent {
  constructor() {
    this._state = inject(ParkingReportService);
    this._org = inject(OrganisationService);
    this._bookings = this._state.bookings;
    this._parking_space = new ParkingSpacePipe();
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.no_shows = computed(
      () => {
        const list = noShowReportBookings(this._bookings()).map((booking, index) => {
          const level = this._org.levelWithID(booking.zones || []);
          const building = this._org.find(level?.parent_id);
          const email = booking.user_email?.trim().toLowerCase() || "";
          return {
            user_key: email ? `email:${email}` : booking.user_id ? `id:${booking.user_id}` : `booking:${index}`,
            email,
            host: booking.user_name || email || booking.user_id,
            date: booking.date,
            date_end: booking.date_end || booking.booking_end * 1e3,
            location: [
              building?.display_name || building?.name,
              level?.display_name || level?.name
            ].filter(Boolean).join(", "),
            asset_id: booking.asset_id
          };
        });
        list.sort((a, b) => a.date - b.date);
        return list;
      },
      ...ngDevMode ? [{ debugName: "no_shows" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user_no_shows = computed(
      () => {
        const incidents = this.no_shows();
        const users = /* @__PURE__ */ new Map();
        for (const incident of incidents) {
          const user = users.get(incident.user_key) || {
            id: incident.user_key,
            host: incident.host,
            email: incident.email,
            count: 0,
            incidents: []
          };
          user.incidents.push(incident);
          user.count += 1;
          users.set(incident.user_key, user);
        }
        return [...users.values()].sort((a, b) => b.count - a.count);
      },
      ...ngDevMode ? [{ debugName: "user_no_shows" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.expanded = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "expanded" } : (
      /* istanbul ignore next */
      {}
    )), {
      source: this.user_no_shows,
      computation: () => ({})
    }));
    this.show_children = computed(
      () => this.print() ? Object.fromEntries(this.user_no_shows().map((row) => [row.id, true])) : this.expanded(),
      ...ngDevMode ? [{ debugName: "show_children" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      const rows = await Promise.all(this.user_no_shows().map(async (row) => ({
        host: row.host,
        email: row.email,
        no_show_count: row.count,
        incidents: (await Promise.all(row.incidents.map(async (incident) => [
          this._state.formatBookingDate(incident.date, "yyyy-MM-dd HH:mm"),
          this._state.formatBookingDate(incident.date_end, "yyyy-MM-dd HH:mm"),
          incident.location,
          await this._bayNumber(incident.asset_id)
        ].join(" | ")))).join("\n")
      })));
      downloadFile("report-parking-no-shows.csv", jsonToCsv(rows));
    };
  }
  get timezone() {
    return this._state.timezone;
  }
  get time_format() {
    return this._state.time_format;
  }
  async _bayNumber(asset_id) {
    if (!asset_id)
      return "";
    const space = await this._parking_space.transform(asset_id);
    return space.identifier || asset_id;
  }
  static {
    this.\u0275fac = function ParkingReportNoShowsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingReportNoShowsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParkingReportNoShowsComponent, selectors: [["parking-report-no-shows"]], inputs: { print: [1, "print"] }, decls: 17, vars: 28, consts: [["host_template", ""], ["incidents_template", ""], ["empty_template", ""], [1, "border-base-300", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border", "shadow"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], [1, "overflow-x-auto", "print:overflow-visible"], [1, "text-sm", 3, "show_childrenChange", "bordered", "wrap", "data", "columns", "sortable", "child_template", "expand_children", "show_children", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "flex", "min-w-0", "flex-wrap", "items-baseline", "gap-x-2", "px-3"], [1, "min-w-0", "wrap-break-word"], [1, "min-w-0", "text-xs", "wrap-break-word", "opacity-60"], [1, "bg-base-200/40", "py-1", "pr-3", "pl-8"], [1, "w-full", "text-left"], [1, "text-xs", "font-medium", "opacity-60"], ["scope", "col", 1, "px-3", "py-1"], [1, "divide-base-200", "divide-y"], [1, "px-3", "py-1", "whitespace-nowrap", "tabular-nums"], [1, "ml-2", "text-xs", "opacity-60"], [1, "px-3", "py-1"], [4, "ngTemplateOutlet"], [1, "opacity-50"], ["aria-hidden", "true"], [1, "sr-only"]], template: function ParkingReportNoShowsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "h3", 5);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, ParkingReportNoShowsComponent_Conditional_5_Template, 5, 6, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 7)(7, "simple-table", 8);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275listener("show_childrenChange", function ParkingReportNoShowsComponent_Template_simple_table_show_childrenChange_7_listener($event) {
          return ctx.expanded.set($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(11, ParkingReportNoShowsComponent_ng_template_11_Template, 4, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(13, ParkingReportNoShowsComponent_ng_template_13_Template, 16, 9, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(15, ParkingReportNoShowsComponent_ng_template_15_Template, 6, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const host_template_r9 = \u0275\u0275reference(12);
        const incidents_template_r10 = \u0275\u0275reference(14);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 12, "APP.CONCIERGE.REPORTS_NO_SHOWS"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.user_no_shows())("columns", \u0275\u0275pureFunction2(25, _c23, \u0275\u0275pureFunction2(20, _c04, \u0275\u0275pipeBind1(8, 14, "APP.CONCIERGE.PARKING_RESERVED_FOR"), host_template_r9), \u0275\u0275pureFunction1(23, _c14, \u0275\u0275pipeBind1(9, 16, "APP.CONCIERGE.REPORTS_NO_SHOWS"))))("sortable", true)("child_template", incidents_template_r10)("expand_children", !ctx.print())("show_children", ctx.show_children())("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(10, 18, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
      }
    }, dependencies: [
      CommonModule,
      NgTemplateOutlet,
      SimpleTableComponent,
      IconComponent,
      TooltipDirective,
      AsyncPipe,
      DatePipe,
      TranslatePipe,
      ParkingSpacePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingReportNoShowsComponent, [{
    type: Component,
    args: [{ selector: "parking-report-no-shows", template: `
        <div
            class="border-base-300 bg-base-100 m-4 overflow-hidden rounded-sm border shadow"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_NO_SHOWS' | translate }}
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
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto print:overflow-visible">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="user_no_shows()"
                    [columns]="[
                        {
                            key: 'host',
                            name:
                                'APP.CONCIERGE.PARKING_RESERVED_FOR'
                                | translate,
                            content: host_template,
                            size: 'minmax(8.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'count',
                            name: 'APP.CONCIERGE.REPORTS_NO_SHOWS' | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [child_template]="incidents_template"
                    [expand_children]="!print()"
                    [show_children]="show_children()"
                    (show_childrenChange)="expanded.set($event)"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                    "
                ></simple-table>
            </div>
            <ng-template #host_template let-row="row">
                <span
                    class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3"
                >
                    <span class="min-w-0 wrap-break-word">{{ row.host }}</span>
                    @if (row.email && row.email !== row.host) {
                        <span
                            class="min-w-0 text-xs wrap-break-word opacity-60"
                        >
                            {{ row.email }}
                        </span>
                    }
                </span>
            </ng-template>
            <ng-template #incidents_template let-row="row">
                <!-- Indented past the row expander -->
                <div class="bg-base-200/40 py-1 pr-3 pl-8">
                    <table class="w-full text-left">
                        <thead class="text-xs font-medium opacity-60">
                            <tr>
                                <th scope="col" class="px-3 py-1">
                                    {{ 'FORM.DATE' | translate }}
                                </th>
                                <th scope="col" class="px-3 py-1">
                                    {{ 'COMMON.LOCATION' | translate }}
                                </th>
                                <th scope="col" class="px-3 py-1">
                                    {{
                                        'APP.CONCIERGE.PARKING_BAY_NUMBER'
                                            | translate
                                    }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-base-200 divide-y">
                            @for (incident of row.incidents; track incident) {
                                @let bay =
                                    (incident.asset_id | parkingSpace | async)
                                        ?.identifier || incident.asset_id;
                                <tr>
                                    <td
                                        class="px-3 py-1 whitespace-nowrap tabular-nums"
                                    >
                                        {{
                                            incident.date
                                                | date: 'mediumDate' : timezone
                                        }}
                                        <span class="ml-2 text-xs opacity-60">
                                            {{
                                                incident.date
                                                    | date
                                                        : time_format
                                                        : timezone
                                            }}
                                            &ndash;
                                            {{
                                                incident.date_end
                                                    | date
                                                        : time_format
                                                        : timezone
                                            }}
                                        </span>
                                    </td>
                                    <td class="px-3 py-1">
                                        @if (incident.location) {
                                            {{ incident.location }}
                                        } @else {
                                            <ng-container
                                                *ngTemplateOutlet="
                                                    empty_template
                                                "
                                            />
                                        }
                                    </td>
                                    <td class="px-3 py-1">
                                        @if (bay) {
                                            {{ bay }}
                                        } @else {
                                            <ng-container
                                                *ngTemplateOutlet="
                                                    empty_template
                                                "
                                            />
                                        }
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
            </ng-template>
            <!-- Matches the table's own empty cell -->
            <ng-template #empty_template>
                <span class="opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            </ng-template>
        </div>
    `, imports: [
      CommonModule,
      SimpleTableComponent,
      TranslatePipe,
      ParkingSpacePipe,
      IconComponent,
      TooltipDirective
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParkingReportNoShowsComponent, { className: "ParkingReportNoShowsComponent", filePath: "apps/concierge/src/app/reports/parking/parking-report-no-shows.component.ts", lineNumber: 194 });
})();

// apps/concierge/src/app/reports/parking/parking-report-overall.component.ts
var ParkingReportOverallComponent = class _ParkingReportOverallComponent {
  constructor() {
    this._state = inject(ParkingReportService);
    this._bookings = this._state.bookings;
    this._options = this._state.options;
    this._booking_stats = computed(
      () => reportBookingStatusStats(this._bookings()),
      ...ngDevMode ? [{ debugName: "_booking_stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.total_count = computed(
      () => this._booking_stats().total_count || 0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_count = computed(
      () => this._booking_stats().active_count || 0,
      ...ngDevMode ? [{ debugName: "active_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cancelled_count = computed(
      () => this._booking_stats().cancelled_count || 0,
      ...ngDevMode ? [{ debugName: "cancelled_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deleted_count = computed(
      () => this._booking_stats().deleted_count || 0,
      ...ngDevMode ? [{ debugName: "deleted_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.no_shows = computed(
      () => formatReportPercentage(noShowReportBookings(this._bookings()).length, this.active_count()),
      ...ngDevMode ? [{ debugName: "no_shows" }] : (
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
        const events = activeReportBookings(this._bookings());
        const avg_minutes = events.reduce((c, i) => c + i.duration, 0) / events.length || 0;
        return formatDuration({
          hours: Math.round(avg_minutes / 60 * 10) / 10
        });
      },
      ...ngDevMode ? [{ debugName: "avg_length" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ParkingReportOverallComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingReportOverallComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParkingReportOverallComponent, selectors: [["parking-report-overall"]], decls: 43, vars: 28, consts: [[1, "grid", "grid-cols-1", "gap-4", "px-4", "pb-4", "sm:grid-cols-2", "md:grid-cols-3", "lg:grid-cols-4", "xl:grid-cols-5"], [1, "border-base-300", "bg-base-100", "rounded-sm", "border", "p-4", "shadow"], [1, "text-sm"], [1, "text-2xl"]], template: function ParkingReportOverallComponent_Template(rf, ctx) {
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
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(17, "p", 3);
        \u0275\u0275text(18);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(19, "div", 1)(20, "h3", 2);
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(23, "p", 3);
        \u0275\u0275text(24);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(25, "div", 1)(26, "h3", 2);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(29, "p", 3);
        \u0275\u0275text(30);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(31, "div", 1)(32, "h3", 2);
        \u0275\u0275text(33);
        \u0275\u0275pipe(34, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(35, "p", 3);
        \u0275\u0275text(36);
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(37, "div", 1)(38, "h3", 2);
        \u0275\u0275text(39);
        \u0275\u0275pipe(40, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(41, "p", 3);
        \u0275\u0275text(42);
        \u0275\u0275domElementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 14, "APP.CONCIERGE.REPORTS_BUSINESS_DAYS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.business_days() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 16, "APP.CONCIERGE.REPORTS_TOTAL_RESERVATIONS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.total_count() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 18, "APP.CONCIERGE.REPORTS_ALLOCATIONS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.active_count() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 20, "APP.CONCIERGE.REPORTS_REJECTED"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.cancelled_count() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 22, "APP.CONCIERGE.REPORTS_CANCELLED"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.deleted_count() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 24, "APP.CONCIERGE.REPORTS_NO_SHOWS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.no_shows());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 26, "APP.CONCIERGE.REPORTS_AVERAGE_LENGTH"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.avg_length() || "0");
      }
    }, dependencies: [TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingReportOverallComponent, [{
    type: Component,
    args: [{ selector: "parking-report-overall", template: `
        <div
            class="grid grid-cols-1 gap-4 px-4 pb-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
            <div
                class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
            >
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_BUSINESS_DAYS' | translate }}
                </h3>
                <p class="text-2xl">{{ business_days() || 0 }}</p>
            </div>
            <div
                class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
            >
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_TOTAL_RESERVATIONS' | translate }}
                </h3>
                <p class="text-2xl">{{ total_count() || 0 }}</p>
            </div>
            <div
                class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
            >
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_ALLOCATIONS' | translate }}
                </h3>
                <p class="text-2xl">{{ active_count() || 0 }}</p>
            </div>
            <div
                class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
            >
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_REJECTED' | translate }}
                </h3>
                <p class="text-2xl">{{ cancelled_count() || 0 }}</p>
            </div>
            <div
                class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
            >
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_CANCELLED' | translate }}
                </h3>
                <p class="text-2xl">{{ deleted_count() || 0 }}</p>
            </div>
            <div
                class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
            >
                <h3 class="text-sm">
                    {{ 'APP.CONCIERGE.REPORTS_NO_SHOWS' | translate }}
                </h3>
                <p class="text-2xl">{{ no_shows() }}</p>
            </div>
            <div
                class="border-base-300 bg-base-100 rounded-sm border p-4 shadow"
            >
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParkingReportOverallComponent, { className: "ParkingReportOverallComponent", filePath: "apps/concierge/src/app/reports/parking/parking-report-overall.component.ts", lineNumber: 80 });
})();

// apps/concierge/src/app/reports/parking/parking-report.component.ts
function ParkingReportComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "placeos-report-metric-guide", 2)(1, "parking-report-overall")(2, "parking-report-charts")(3, "parking-report-list", 3)(4, "parking-report-no-shows", 3)(5, "parking-report-daily-usage", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("absolute", true)("items", ctx_r0.metric_guide);
    \u0275\u0275advance(3);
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
    label: "Total reservations",
    description: "All parking bookings returned for the selected dates and zones, including active, rejected, and cancelled records."
  },
  {
    label: "Active / Rejected / Cancelled",
    description: "Active excludes cancelled and rejected bookings. Rejected uses bookings with cancelled or rejected status. Cancelled uses bookings flagged as cancelled."
  },
  {
    label: "Average length",
    description: "Sum of active reservation durations divided by the number of active reservations."
  },
  {
    label: "No shows",
    description: "Active reservations that ended without a check-in; percentage is of active reservations."
  },
  {
    label: "Daily usage",
    description: "Counts unique parking spaces, unique hosts, active reservations, cancellations, deletions, no shows, and total reservations for each day."
  }
];
var ParkingReportComponent = class _ParkingReportComponent extends AsyncHandler {
  constructor() {
    super();
    this._state = inject(ParkingReportService);
    this._route = inject(ActivatedRoute);
    this._bookings = this._state.bookings;
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metric_guide = METRIC_GUIDE;
    this.total_count = computed(
      () => this._bookings().length || 0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._state.loading;
    this.downloadReport = () => this._state.downloadReport();
    this.generateReport = () => this._state.generateReport();
    this.subscription("route.query", this._route.queryParamMap.subscribe((params) => this._state.setOptions(reportQueryOptions(params))));
  }
  static {
    this.\u0275fac = function ParkingReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParkingReportComponent, selectors: [["", "parking-report", ""]], features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 4, consts: [["resource_type", "parking", 3, "printing", "download", "generate", "loading", "has_data"], ["header", "APP.CONCIERGE.REPORTS_PARKING_HEADER", 3, "loading", "has_data"], [3, "absolute", "items"], [3, "print"]], template: function ParkingReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "reports-options", 0);
        \u0275\u0275listener("printing", function ParkingReportComponent_Template_reports_options_printing_0_listener($event) {
          return ctx.printing.set($event);
        })("download", function ParkingReportComponent_Template_reports_options_download_0_listener() {
          return ctx.downloadReport();
        })("generate", function ParkingReportComponent_Template_reports_options_generate_0_listener() {
          return ctx.generateReport();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "report-page", 1);
        \u0275\u0275template(2, ParkingReportComponent_ng_template_2_Template, 6, 5, "ng-template");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("loading", !!ctx.loading())("has_data", !!ctx.total_count());
        \u0275\u0275advance();
        \u0275\u0275property("loading", !!ctx.loading())("has_data", !!ctx.total_count());
      }
    }, dependencies: [
      ReportPageComponent,
      ReportMetricGuideComponent,
      ParkingReportOverallComponent,
      ParkingReportDailyUsageComponent,
      ParkingReportChartsComponent,
      ParkingReportListComponent,
      ParkingReportNoShowsComponent,
      ReportsOptionsComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=parking-report.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingReportComponent, [{
    type: Component,
    args: [{ selector: "[parking-report]", template: `
        <reports-options
            resource_type="parking"
            (printing)="printing.set($event)"
            [loading]="!!loading()"
            [has_data]="!!total_count()"
            (download)="downloadReport()"
            (generate)="generateReport()"
        />
        <report-page
            header="APP.CONCIERGE.REPORTS_PARKING_HEADER"
            [loading]="!!loading()"
            [has_data]="!!total_count()"
        >
            <ng-template>
                <placeos-report-metric-guide
                    [absolute]="true"
                    [items]="metric_guide"
                />
                <parking-report-overall></parking-report-overall>
                <parking-report-charts></parking-report-charts>
                <parking-report-list [print]="printing()"></parking-report-list>
                <parking-report-no-shows
                    [print]="printing()"
                ></parking-report-no-shows>
                <parking-report-daily-usage
                    [print]="printing()"
                ></parking-report-daily-usage>
            </ng-template>
        </report-page>
    `, imports: [
      ReportPageComponent,
      ReportMetricGuideComponent,
      ParkingReportOverallComponent,
      ParkingReportDailyUsageComponent,
      ParkingReportChartsComponent,
      ParkingReportListComponent,
      ParkingReportNoShowsComponent,
      ReportsOptionsComponent
    ], styles: ["/* angular:styles/component:css;62f1948e80f1d37fbfc7dd0fe5a3ff76993e7e5f074002a0c62e64986fc743cb;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/parking/parking-report.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=parking-report.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParkingReportComponent, { className: "ParkingReportComponent", filePath: "apps/concierge/src/app/reports/parking/parking-report.component.ts", lineNumber: 104 });
})();
export {
  ParkingReportComponent
};
//# debugId=37f1a9a8-6482-5282-9509-ec174bc7b877
//# sourceMappingURL=parking-report.component-MGIBTLQH.js.map
