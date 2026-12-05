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
} from "./chunk-3NYELIAZ.js";
import {
  ReportMetricGuideComponent,
  ReportsStateService
} from "./chunk-2LHC7XJO.js";
import {
  formatReportPercentage
} from "./chunk-YPZ4SRHK.js";
import {
  SimpleTableComponent
} from "./chunk-EAY37N5L.js";
import {
  TooltipDirective
} from "./chunk-MHJE5XIB.js";
import {
  TranslatePipe
} from "./chunk-BWI54VB4.js";
import {
  IconComponent
} from "./chunk-SLQ3T2H6.js";
import {
  AsyncHandler,
  OrganisationService,
  SettingsService
} from "./chunk-D55VZLYP.js";
import {
  differenceInCalendarDays,
  downloadFile,
  format,
  jsonToCsv,
  normalizeDates
} from "./chunk-NWTPQOKH.js";
import {
  CommonModule,
  Component,
  DatePipe,
  Input,
  ViewChild,
  computed,
  effect,
  inject,
  input,
  setClassMetadata,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction6,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-BKC3Q4R6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/date-fns/differenceInDays.js
function differenceInDays(laterDate, earlierDate, options) {
  const [laterDate_, earlierDate_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate
  );
  const sign = compareLocalAsc(laterDate_, earlierDate_);
  const difference = Math.abs(
    differenceInCalendarDays(laterDate_, earlierDate_)
  );
  laterDate_.setDate(laterDate_.getDate() - sign * difference);
  const isLastDayNotFull = Number(
    compareLocalAsc(laterDate_, earlierDate_) === -sign
  );
  const result = sign * (difference - isLastDayNotFull);
  return result === 0 ? 0 : result;
}
function compareLocalAsc(laterDate, earlierDate) {
  const diff = laterDate.getFullYear() - earlierDate.getFullYear() || laterDate.getMonth() - earlierDate.getMonth() || laterDate.getDate() - earlierDate.getDate() || laterDate.getHours() - earlierDate.getHours() || laterDate.getMinutes() - earlierDate.getMinutes() || laterDate.getSeconds() - earlierDate.getSeconds() || laterDate.getMilliseconds() - earlierDate.getMilliseconds();
  if (diff < 0) return -1;
  if (diff > 0) return 1;
  return diff;
}

// apps/concierge/src/app/reports/report-usage-charts.component.ts
var _c0 = ["dailyChart"];
var _c1 = ["levelChart"];
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, PieController, ArcElement, plugin_tooltip, plugin_legend);
var ReportUsageChartsComponent = class _ReportUsageChartsComponent extends AsyncHandler {
  constructor() {
    super();
    this._state = inject(ReportsStateService);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.day_list = this._state.day_list;
    this.options = this._state.options;
    this.counts = this._state.counts;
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
      this.day_list();
      this.options();
      this.counts();
      this.print();
      this._daily_chart_el();
      this._level_chart_el();
      this.updateCharts();
    });
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._day_chart?.destroy();
    this._level_chart?.destroy();
  }
  updateCharts() {
    this.timeout("update_charts", () => {
      this.updateDailyChart(this.day_list());
      this.updateLevelChart(this.options(), this.counts());
    }, 50);
  }
  updateDailyChart(list) {
    const el = this._daily_chart_el()?.nativeElement;
    if (!el)
      return;
    this._day_chart?.destroy();
    this._day_chart = new Chart(el, {
      type: "line",
      data: {
        labels: list.map((_) => format(_.date, "dd MMM")),
        datasets: [
          {
            data: list.map((_) => +_.utilisation),
            borderColor: "rgb(59, 130, 246)",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            fill: true,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: this.print() ? false : void 0,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
  updateLevelChart(mapping, count) {
    const el = this._level_chart_el()?.nativeElement;
    if (!el)
      return;
    let { zones } = mapping || { zones: [] };
    if (!zones.length) {
      zones = this._settings.get("app.use_region") ? this._org.levelsForRegion().map((_) => _.id) : this._org.levelsForBuilding().map((_) => _.id);
    }
    const zone_list = (zones || []).filter((_) => (count[_] || 0) > 0);
    const labels = zone_list.map((_) => {
      const level = this._org.levelWithID([_]);
      return level?.display_name || level.name || "";
    });
    const data = zone_list.map((_) => count[_] || 0);
    this._level_chart?.destroy();
    this._level_chart = new Chart(el, {
      type: "pie",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: [
              "rgb(59, 130, 246)",
              "rgb(16, 185, 129)",
              "rgb(245, 158, 11)",
              "rgb(239, 68, 68)",
              "rgb(139, 92, 246)",
              "rgb(236, 72, 153)",
              "rgb(20, 184, 166)",
              "rgb(249, 115, 22)"
            ]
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
    this.\u0275fac = function ReportUsageChartsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportUsageChartsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportUsageChartsComponent, selectors: [["report-usage-charts"]], viewQuery: function ReportUsageChartsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._daily_chart_el, _c0, 5)(ctx._level_chart_el, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { print: [1, "print"] }, features: [\u0275\u0275InheritDefinitionFeature], decls: 17, vars: 14, consts: [["dailyChart", ""], ["levelChart", ""], [1, "flex", "w-full", "items-center", "space-x-4", "px-4", 3, "resize"], [1, "border-base-200", "bg-base-100", "h-72", "flex-1", "rounded-sm", "border"], [1, "border-base-200", "border-b", "p-4", "text-xl", "font-bold"], [1, "mx-auto", "h-56", "w-full", "max-w-full", "p-2"], ["role", "img"], [1, "mx-auto", "h-56", "w-[24rem]", "max-w-full", "p-2"]], template: function ReportUsageChartsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 2);
        \u0275\u0275domListener("resize", function ReportUsageChartsComponent_Template_div_resize_0_listener() {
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
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "APP.CONCIERGE.REPORTS_DAILY_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 8, "APP.CONCIERGE.REPORTS_DAILY_HEADER"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 10, "APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(16, 12, "APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER"));
      }
    }, dependencies: [TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.is-print[_ngcontent-%COMP%]   canvas[_ngcontent-%COMP%] {\n  width: 8cm !important;\n}\n/*# sourceMappingURL=report-usage-charts.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportUsageChartsComponent, [{
    type: Component,
    args: [{ selector: "report-usage-charts", template: `
        <div
            class="flex w-full items-center space-x-4 px-4"
            [class.is-print]="print()"
            (window:resize)="updateCharts()"
        >
            <div
                class="border-base-200 bg-base-100 h-72 flex-1 rounded-sm border"
            >
                <div class="border-base-200 border-b p-4 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_DAILY_HEADER' | translate }}
                </div>
                <div class="mx-auto h-56 w-full max-w-full p-2">
                    <canvas
                        #dailyChart
                        role="img"
                        [attr.aria-label]="
                            'APP.CONCIERGE.REPORTS_DAILY_HEADER' | translate
                        "
                    ></canvas>
                </div>
            </div>
            <div
                class="border-base-200 bg-base-100 h-72 flex-1 rounded-sm border"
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
    `, imports: [TranslatePipe], styles: ["/* angular:styles/component:css;554a1b12239fa29aec32e67883eab593b53d44df3427eee1e23c3736e6afc0f4;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/report-usage-charts.component.ts */\n:host {\n  display: block;\n}\n.is-print canvas {\n  width: 8cm !important;\n}\n/*# sourceMappingURL=report-usage-charts.component.css.map */\n"] }]
  }], () => [], { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }], _daily_chart_el: [{ type: ViewChild, args: ["dailyChart", { isSignal: true }] }], _level_chart_el: [{ type: ViewChild, args: ["levelChart", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportUsageChartsComponent, { className: "ReportUsageChartsComponent", filePath: "apps/concierge/src/app/reports/report-usage-charts.component.ts", lineNumber: 105 });
})();

// apps/concierge/src/app/reports/report-usage-list.component.ts
var _c02 = (a0, a1) => ({ key: "date", name: a0, content: a1, size: "minmax(6.5rem, auto)", sticky: "start" });
var _c12 = (a0) => ({ key: "approved", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c2 = (a0) => ({ key: "count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c3 = (a0) => ({ key: "cancelled", name: "Rejected", content: a0, size: "minmax(5rem, auto)", align: "end" });
var _c4 = (a0) => ({ key: "deleted", name: "Cancelled", content: a0, size: "minmax(5rem, auto)", align: "end" });
var _c5 = (a0, a1) => ({ key: "utilisation", name: a0, content: a1, size: "minmax(5rem, auto)", align: "end" });
var _c6 = (a0, a1, a2, a3, a4, a5) => [a0, a1, a2, a3, a4, a5];
function ReportUsageListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function ReportUsageListComponent_Conditional_6_Template_button_click_0_listener() {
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
function ReportUsageListComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, data_r3, "mediumDate"), " ");
  }
}
function ReportUsageListComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", data_r4 || "0", "%");
  }
}
function ReportUsageListComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r5 = ctx.data;
    const row_r6 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPercent(data_r5, row_r6.count), " ");
  }
}
function tableMetricGuide(total_requests, utilisation) {
  return [
    {
      label: "Approved",
      description: "Bookings on the day where the booking is approved."
    },
    { label: "Total requests", description: total_requests },
    {
      label: "Rejected / Cancelled",
      description: "Displayed as count and percentage of total requests for that day."
    },
    { label: "Utilisation", description: utilisation }
  ];
}
var USAGE_LISTS = {
  desks: {
    metric_guide: tableMetricGuide("All desk bookings on the day, including active, rejected, and cancelled bookings.", "Active desk bookings divided by the greater of active bookings or available desk count for that day."),
    date_format: "MMM d, y(EEE)",
    file_name: "desks-usage.csv"
  },
  spaces: {
    metric_guide: tableMetricGuide("All room bookings on the day, including active, rejected, and cancelled events.", "Booked room time divided by available room time for that day."),
    date_format: "MMMM d, y(EEE)",
    file_name: "spaces-usage.csv"
  }
};
var ReportUsageListComponent = class _ReportUsageListComponent {
  constructor() {
    this._state = inject(ReportsStateService);
    this.type = input.required(
      ...ngDevMode ? [{ debugName: "type" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.config = computed(
      () => USAGE_LISTS[this.type()],
      ...ngDevMode ? [{ debugName: "config" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.day_list = this._state.day_list;
    this.download = async () => {
      const { date_format, file_name } = this.config();
      const data = this.day_list().map((d) => __spreadProps(__spreadValues({}, d), {
        date: format(d.date, date_format),
        cancelled: formatReportPercentage(d.cancelled, d.count),
        deleted: formatReportPercentage(d.deleted, d.count)
      }));
      downloadFile(file_name, jsonToCsv(data));
    };
    this.formatPercent = formatReportPercentage;
  }
  static {
    this.\u0275fac = function ReportUsageListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportUsageListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportUsageListComponent, selectors: [["report-usage-list"]], inputs: { type: [1, "type"], print: [1, "print"] }, decls: 21, vars: 46, consts: [["date_template", ""], ["percent_template", ""], ["booking_percent_template", ""], [1, "w-full"], [1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "p-4"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "min-w-0", "px-3", "wrap-break-word", "tabular-nums"], [1, "px-3"]], template: function ReportUsageListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "h3", 6);
        \u0275\u0275text(4);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, ReportUsageListComponent_Conditional_6_Template, 5, 6, "button", 7);
        \u0275\u0275element(7, "placeos-report-metric-guide", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 9);
        \u0275\u0275element(9, "simple-table", 10);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, ReportUsageListComponent_ng_template_15_Template, 3, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(17, ReportUsageListComponent_ng_template_17_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(19, ReportUsageListComponent_ng_template_19_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const date_template_r7 = \u0275\u0275reference(16);
        const percent_template_r8 = \u0275\u0275reference(18);
        const booking_percent_template_r9 = \u0275\u0275reference(20);
        \u0275\u0275classProp("pb-2", ctx.type() === "desks");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 13, "APP.CONCIERGE.REPORTS_DAILY_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.config().metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.day_list())("columns", \u0275\u0275pureFunction6(39, _c6, \u0275\u0275pureFunction2(25, _c02, \u0275\u0275pipeBind1(10, 15, "FORM.DATE"), date_template_r7), \u0275\u0275pureFunction1(28, _c12, \u0275\u0275pipeBind1(11, 17, "APP.CONCIERGE.REPORTS_APPROVED")), \u0275\u0275pureFunction1(30, _c2, \u0275\u0275pipeBind1(12, 19, "APP.CONCIERGE.REPORTS_TOTAL_REQUESTS")), \u0275\u0275pureFunction1(32, _c3, booking_percent_template_r9), \u0275\u0275pureFunction1(34, _c4, booking_percent_template_r9), \u0275\u0275pureFunction2(36, _c5, \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_UTILISATION"), percent_template_r8)))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(14, 23, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
      }
    }, dependencies: [
      CommonModule,
      IconComponent,
      SimpleTableComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportUsageListComponent, [{
    type: Component,
    args: [{
      selector: "report-usage-list",
      template: `
        <div class="w-full" [class.pb-2]="type() === 'desks'">
            <div
                class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
            >
                <div class="border-base-200 flex items-center border-b p-4">
                    <h3 class="flex-1 text-xl font-bold">
                        {{ 'APP.CONCIERGE.REPORTS_DAILY_HEADER' | translate }}
                    </h3>
                    @if (!print()) {
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="
                                'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE'
                                    | translate
                            "
                            (click)="download()"
                            [attr.aria-label]="
                                'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE'
                                    | translate
                            "
                        >
                            <icon>download</icon>
                        </button>
                    }
                    <placeos-report-metric-guide
                        title="Table column calculations"
                        [items]="config().metric_guide"
                        [inline]="true"
                    />
                </div>
                <!-- The card border frames the table. Wide tables scroll here. -->
                <div class="overflow-x-auto">
                    <simple-table
                        class="text-sm"
                        [bordered]="false"
                        [wrap]="true"
                        [data]="day_list()"
                        [columns]="[
                            {
                                key: 'date',
                                name: 'FORM.DATE' | translate,
                                content: date_template,
                                size: 'minmax(6.5rem, auto)',
                                sticky: 'start',
                            },
                            {
                                key: 'approved',
                                name:
                                    'APP.CONCIERGE.REPORTS_APPROVED'
                                    | translate,
                                size: 'minmax(5rem, auto)',
                                align: 'end',
                            },
                            {
                                key: 'count',
                                name:
                                    'APP.CONCIERGE.REPORTS_TOTAL_REQUESTS'
                                    | translate,
                                size: 'minmax(5rem, auto)',
                                align: 'end',
                            },
                            {
                                key: 'cancelled',
                                name: 'Rejected',
                                content: booking_percent_template,
                                size: 'minmax(5rem, auto)',
                                align: 'end',
                            },
                            {
                                key: 'deleted',
                                name: 'Cancelled',
                                content: booking_percent_template,
                                size: 'minmax(5rem, auto)',
                                align: 'end',
                            },
                            {
                                key: 'utilisation',
                                name:
                                    'APP.CONCIERGE.REPORTS_UTILISATION'
                                    | translate,
                                content: percent_template,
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
                <ng-template #date_template let-data="data">
                    <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                        {{ data | date: 'mediumDate' }}
                    </span>
                </ng-template>
                <ng-template #percent_template let-data="data">
                    <span class="px-3">{{ data || '0' }}%</span>
                </ng-template>
                <ng-template
                    #booking_percent_template
                    let-data="data"
                    let-row="row"
                >
                    <span class="px-3">
                        {{ formatPercent(data, row.count) }}
                    </span>
                </ng-template>
            </div>
        </div>
    `,
      imports: [
        CommonModule,
        TranslatePipe,
        IconComponent,
        SimpleTableComponent,
        TooltipDirective,
        ReportMetricGuideComponent
      ]
    }]
  }], null, { type: [{ type: Input, args: [{ isSignal: true, alias: "type", required: true }] }], print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportUsageListComponent, { className: "ReportUsageListComponent", filePath: "apps/concierge/src/app/reports/report-usage-list.component.ts", lineNumber: 189 });
})();

export {
  differenceInDays,
  ReportUsageChartsComponent,
  ReportUsageListComponent
};
//# debugId=cf439be5-1d6c-5107-b4c8-efd6820ea2bf
//# sourceMappingURL=chunk-V6AU2QNT.js.map
