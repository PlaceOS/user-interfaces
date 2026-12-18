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
  reportBookingStatus,
  reportQueryOptions
} from "./chunk-D4V4O66C.js";
import {
  showVisitorFlag
} from "./chunk-NZZC4LZU.js";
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
import "./chunk-E3B7GXP6.js";
import {
  queryAllBookings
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
  OrganisationService,
  SettingsService,
  getUnixTime
} from "./chunk-K4US7MPE.js";
import {
  downloadFile,
  endOfDay,
  format,
  formatDuration,
  i18n,
  isSameDay,
  jsonToCsv,
  startOfDay,
  unique
} from "./chunk-D4WGAXOH.js";
import {
  notifyError,
  notifyInfo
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
  NgTemplateOutlet,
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
  ɵɵelementContainer,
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
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction4,
  ɵɵpureFunction7,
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

// apps/concierge/src/app/reports/visitors/visitors-report.service.ts
var VisitorsReportService = class _VisitorsReportService {
  constructor() {
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._options = signal(
      {},
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._generated_options = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "_generated_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = this._options.asReadonly();
    this._bookings = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_bookings" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._generated_options(),
      defaultValue: [],
      loader: async ({ params: { start, end, zones }, abortSignal }) => {
        const list = await queryAllBookings({
          period_start: getUnixTime(startOfDay(start || Date.now())),
          period_end: getUnixTime(endOfDay(end || start || Date.now())),
          type: "visitor",
          include_deleted: true,
          limit: 200,
          zones: (zones || [])?.join(",") || (this._settings.get("app.use_region") ? this._org.region?.id : "") || this._org.building?.id
        }, { signal: abortSignal });
        if (!abortSignal.aborted && !list.length) {
          notifyError(i18n("APP.CONCIERGE.REPORTS_LOAD_ERROR"));
        }
        return list;
      }
    }));
    this.loading = this._bookings.isLoading;
    this.bookings = computed(
      () => this._bookings.value().filter((booking) => !booking.deleted),
      ...ngDevMode ? [{ debugName: "bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_download = computed(
      () => !this.loading() && !!this._bookings.value().length,
      ...ngDevMode ? [{ debugName: "can_download" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.daily_stats = computed(
      () => {
        const bookings = this.bookings();
        const days = {};
        for (const booking of bookings) {
          const date = format(booking.date, "yyyy-MM-dd");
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
  }
  setOptions(options) {
    this._options.set(__spreadValues(__spreadValues({}, this._options()), options));
  }
  generateReport() {
    this._generated_options.set(__spreadValues({}, this._options()));
  }
  async downloadReport(exclude_cancelled = false) {
    const options = this._generated_options();
    if (!options || this.loading())
      return;
    const all_bookings = this._bookings.value();
    const bookings = exclude_cancelled ? all_bookings.filter((booking) => reportBookingStatus(booking) !== "Cancelled") : all_bookings;
    if (!bookings.length) {
      if (exclude_cancelled) {
        notifyInfo(i18n("APP.CONCIERGE.REPORTS_NO_NON_CANCELLED_BOOKINGS"));
      }
      return;
    }
    const suffix = exclude_cancelled ? "+without-cancelled" : "";
    const show_international = showVisitorFlag(this._settings, bookings, "international");
    const show_visitor_internal_or_external = showVisitorFlag(this._settings, bookings, "visitor_internal_or_external");
    const is_same = isSameDay(options.start, options.end);
    const date = is_same ? format(options.start || startOfDay(Date.now()), "yyyy-MM-dd") : `${format(options.start || startOfDay(Date.now()), "yyyy-MM-dd")}-${format(options.end || endOfDay(Date.now()), "yyyy-MM-dd")}`;
    downloadFile(`report+visitors+${date}${suffix}.tsv`, jsonToCsv(bookings.map((booking) => {
      const b = booking.toJSON();
      const fmt_str = "MMM d, y, h:mm a";
      b.start = formatDate(b.booking_start * 1e3, fmt_str, "en");
      b.end = formatDate(b.booking_end * 1e3, fmt_str, "en");
      if (show_international) {
        b.international = i18n(booking.extension_data?.international ? "COMMON.YES" : "COMMON.NO");
      }
      if (show_visitor_internal_or_external) {
        b.visitor_internal_or_external = i18n(booking.extension_data?.visitor_internal_or_external === "external" ? "COMMON.TYPE_EXTERNAL" : "COMMON.TYPE_INTERNAL");
      }
      for (const key of REMOVE_KEYS)
        delete b[key];
      b.booking_status = reportBookingStatus(booking);
      return b;
    }), "	"));
  }
  static {
    this.\u0275fac = function VisitorsReportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VisitorsReportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VisitorsReportService, factory: _VisitorsReportService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisitorsReportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// apps/concierge/src/app/reports/visitors/visitor-report-daily-usage.component.ts
var _c0 = (a0, a1) => ({ key: "date", name: a0, content: a1, size: "minmax(6.5rem, auto)", sticky: "start" });
var _c1 = (a0) => ({ key: "booking_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c2 = (a0) => ({ key: "host_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c3 = (a0) => ({ key: "booked_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c4 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
function VisitorReportDailyUsageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function VisitorReportDailyUsageComponent_Conditional_5_Template_button_click_0_listener() {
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
function VisitorReportDailyUsageComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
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
var TABLE_METRIC_GUIDE = [
  {
    label: "Unique visitors",
    description: "Number of distinct visitor asset IDs booked on the day."
  },
  {
    label: "Hosts",
    description: "Number of distinct booking user emails on the day."
  },
  {
    label: "Booking count",
    description: "Total visitor bookings recorded for the day."
  }
];
var VisitorReportDailyUsageComponent = class _VisitorReportDailyUsageComponent {
  constructor() {
    this._state = inject(VisitorsReportService);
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
        const days = this._state.daily_stats();
        const list = [];
        for (const date in days) {
          list.push({
            date,
            booking_count: unique(days[date].bookings, "asset_id").length,
            host_count: unique(days[date].bookings, "user_email").length,
            booked_count: days[date].bookings.length
          });
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "daily_stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      const data = this.daily_stats();
      downloadFile("report-visitors-daily-usage.csv", jsonToCsv(data));
    };
  }
  static {
    this.\u0275fac = function VisitorReportDailyUsageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VisitorReportDailyUsageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VisitorReportDailyUsageComponent, selectors: [["visitor-report-daily-usage"]], inputs: { print: [1, "print"] }, decls: 16, vars: 37, consts: [["date_template", ""], [1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "min-w-0", "px-3", "wrap-break-word", "tabular-nums"]], template: function VisitorReportDailyUsageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h3", 3);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, VisitorReportDailyUsageComponent_Conditional_5_Template, 5, 6, "button", 4);
        \u0275\u0275element(6, "placeos-report-metric-guide", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 6);
        \u0275\u0275element(8, "simple-table", 7);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(14, VisitorReportDailyUsageComponent_ng_template_14_Template, 3, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const date_template_r4 = \u0275\u0275reference(15);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "APP.CONCIERGE.REPORTS_VISITORS_DAILY"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.daily_stats())("columns", \u0275\u0275pureFunction4(32, _c4, \u0275\u0275pureFunction2(23, _c0, \u0275\u0275pipeBind1(9, 13, "FORM.DATE"), date_template_r4), \u0275\u0275pureFunction1(26, _c1, \u0275\u0275pipeBind1(10, 15, "APP.CONCIERGE.REPORTS_VISITORS_UNIQUE")), \u0275\u0275pureFunction1(28, _c2, \u0275\u0275pipeBind1(11, 17, "APP.CONCIERGE.REPORTS_VISITORS_HOSTS")), \u0275\u0275pureFunction1(30, _c3, \u0275\u0275pipeBind1(12, 19, "APP.CONCIERGE.REPORTS_BOOKING_COUNT_HEADER"))))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisitorReportDailyUsageComponent, [{
    type: Component,
    args: [{ selector: "visitor-report-daily-usage", template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{ 'APP.CONCIERGE.REPORTS_VISITORS_DAILY' | translate }}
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
                                'APP.CONCIERGE.REPORTS_VISITORS_UNIQUE'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'host_count',
                            name:
                                'APP.CONCIERGE.REPORTS_VISITORS_HOSTS'
                                | translate,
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VisitorReportDailyUsageComponent, { className: "VisitorReportDailyUsageComponent", filePath: "apps/concierge/src/app/reports/visitors/visitor-report-daily-usage.component.ts", lineNumber: 127 });
})();

// apps/concierge/src/app/reports/visitors/visitor-report-list.component.ts
var _c02 = (a0, a1) => ({ key: "visitor_name", name: a0, content: a1, size: "minmax(8rem, auto)", sticky: "start" });
var _c12 = (a0, a1) => ({ key: "date", name: a0, content: a1, size: "minmax(6rem, auto)" });
var _c22 = (a0, a1) => ({ key: "host", name: a0, content: a1, size: "minmax(8rem, auto)" });
var _c32 = (a0) => ({ key: "checked_in", name: a0, size: "minmax(5rem, auto)" });
var _c42 = (a0) => ({ key: "self_registered", name: a0, size: "minmax(6rem, auto)" });
var _c5 = (a0) => ({ key: "international", name: "International", show: a0, size: "minmax(6rem, auto)" });
var _c6 = (a0, a1) => ({ key: "visitor_internal_or_external", name: a0, show: a1, size: "minmax(6.5rem, auto)" });
var _c7 = (a0, a1, a2, a3, a4, a5, a6) => [a0, a1, a2, a3, a4, a5, a6];
var _c8 = (a0, a1) => ({ name: a0, email: a1 });
function VisitorReportListComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function VisitorReportListComponent_Conditional_5_Template_button_click_0_listener() {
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
function VisitorReportListComponent_ng_template_16_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function VisitorReportListComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, VisitorReportListComponent_ng_template_16_ng_container_0_Template, 1, 0, "ng-container", 12);
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    \u0275\u0275nextContext();
    const person_r4 = \u0275\u0275reference(21);
    \u0275\u0275property("ngTemplateOutlet", person_r4)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c8, row_r3.visitor_name, row_r3.visitor_email));
  }
}
function VisitorReportListComponent_ng_template_18_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function VisitorReportListComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, VisitorReportListComponent_ng_template_18_ng_container_0_Template, 1, 0, "ng-container", 12);
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    \u0275\u0275nextContext();
    const person_r4 = \u0275\u0275reference(21);
    \u0275\u0275property("ngTemplateOutlet", person_r4)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c8, row_r5.host, row_r5.host_email));
  }
}
function VisitorReportListComponent_ng_template_20_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const email_r6 = \u0275\u0275nextContext(2).email;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", email_r6, " ");
  }
}
function VisitorReportListComponent_ng_template_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, VisitorReportListComponent_ng_template_20_Conditional_0_Conditional_3_Template, 2, 1, "span", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext();
    const name_r8 = ctx_r6.name;
    const email_r6 = ctx_r6.email;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(name_r8 || email_r6);
    \u0275\u0275advance();
    \u0275\u0275conditional(name_r8 && email_r6 && email_r6 !== name_r8 ? 3 : -1);
  }
}
function VisitorReportListComponent_ng_template_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14)(1, "span", 17);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 18);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"), " ");
  }
}
function VisitorReportListComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, VisitorReportListComponent_ng_template_20_Conditional_0_Template, 4, 2, "div", 13)(1, VisitorReportListComponent_ng_template_20_Conditional_1_Template, 6, 3, "span", 14);
  }
  if (rf & 2) {
    const name_r8 = ctx.name;
    const email_r6 = ctx.email;
    \u0275\u0275conditional(name_r8 || email_r6 ? 0 : 1);
  }
}
function VisitorReportListComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r9 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, row_r9.date, "mediumDate"), " ");
  }
}
var TABLE_METRIC_GUIDE2 = [
  {
    label: "Name",
    description: "Uses asset name, extension asset name, description, then asset ID as fallback."
  },
  {
    label: "Host",
    description: "Booking user name, falling back to user email."
  },
  {
    label: "Checked in",
    description: "True when the visitor booking checked-in flag is set."
  },
  {
    label: "Self registered",
    description: "True when the visitor booking extension data marks the visitor as self registered."
  },
  {
    label: "International",
    description: "Shown only when international visitors are enabled, using the booking extension international flag."
  },
  {
    label: "Internal or external",
    description: "Shown only when the visitor internal/external type is enabled. Internal unless the booking extension value is external."
  }
];
var VisitorReportListComponent = class _VisitorReportListComponent {
  constructor() {
    this._state = inject(VisitorsReportService);
    this._settings = inject(SettingsService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.visitor_bookings = computed(
      () => {
        const bookings = this._state.bookings();
        const list = [];
        for (const booking of bookings) {
          list.push({
            visitor_name: booking.asset_name || booking.extension_data?.asset_name || booking.description || booking.asset_id,
            visitor_email: booking.asset_id || booking.extension_data?.visitor_email || "",
            date: booking.date,
            host: booking.user_name || booking.user_email,
            host_email: booking.user_email || booking.booked_by_email,
            checked_in: i18n(booking.checked_in ? "COMMON.YES" : "COMMON.NO"),
            self_registered: i18n(booking.extension_data?.self_registered ? "COMMON.YES" : "COMMON.NO"),
            international: i18n(booking.extension_data?.international ? "COMMON.YES" : "COMMON.NO"),
            visitor_internal_or_external: i18n(booking.extension_data?.visitor_internal_or_external === "external" ? "COMMON.TYPE_EXTERNAL" : "COMMON.TYPE_INTERNAL")
          });
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "visitor_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      const data = this.visitor_bookings().map((item) => __spreadValues({}, item));
      for (const bkn of data) {
        bkn.date = format(bkn.date, "yyyy-MM-dd HH:mm");
      }
      downloadFile("report-visitor-daily-usage.csv", jsonToCsv(data));
    };
  }
  get allow_international() {
    return showVisitorFlag(this._settings, this._state.bookings(), "international");
  }
  get allow_visitor_internal_or_external() {
    return showVisitorFlag(this._settings, this._state.bookings(), "visitor_internal_or_external");
  }
  get table_metric_guide() {
    return TABLE_METRIC_GUIDE2.filter((item) => (this.allow_international || item.label !== "International") && (this.allow_visitor_internal_or_external || item.label !== "Internal or external"));
  }
  static {
    this.\u0275fac = function VisitorReportListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VisitorReportListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VisitorReportListComponent, selectors: [["visitor-report-list"]], inputs: { print: [1, "print"] }, decls: 24, vars: 53, consts: [["visitor_template", ""], ["host_template", ""], ["person", ""], ["date_template", ""], [1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "px-4", "py-2"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "flex", "min-w-0", "flex-wrap", "items-baseline", "gap-x-2", "px-3"], [1, "px-3", "opacity-50"], [1, "min-w-0", "wrap-break-word"], [1, "min-w-0", "text-xs", "wrap-break-word", "opacity-60"], ["aria-hidden", "true"], [1, "sr-only"], [1, "min-w-0", "px-3", "wrap-break-word", "tabular-nums"]], template: function VisitorReportListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "h3", 6);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, VisitorReportListComponent_Conditional_5_Template, 5, 6, "button", 7);
        \u0275\u0275element(6, "placeos-report-metric-guide", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 9);
        \u0275\u0275element(8, "simple-table", 10);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(16, VisitorReportListComponent_ng_template_16_Template, 1, 5, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(18, VisitorReportListComponent_ng_template_18_Template, 1, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(20, VisitorReportListComponent_ng_template_20_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(22, VisitorReportListComponent_ng_template_22_Template, 3, 4, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const visitor_template_r10 = \u0275\u0275reference(17);
        const host_template_r11 = \u0275\u0275reference(19);
        const date_template_r12 = \u0275\u0275reference(23);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "APP.CONCIERGE.REPORTS_VISITORS_LIST_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.visitor_bookings())("columns", \u0275\u0275pureFunction7(45, _c7, \u0275\u0275pureFunction2(27, _c02, \u0275\u0275pipeBind1(9, 13, "FORM.NAME"), visitor_template_r10), \u0275\u0275pureFunction2(30, _c12, \u0275\u0275pipeBind1(10, 15, "FORM.DATE"), date_template_r12), \u0275\u0275pureFunction2(33, _c22, \u0275\u0275pipeBind1(11, 17, "FORM.HOST"), host_template_r11), \u0275\u0275pureFunction1(36, _c32, \u0275\u0275pipeBind1(12, 19, "COMMON.CHECKED_IN")), \u0275\u0275pureFunction1(38, _c42, \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_VISITORS_SELF_REGISTERED")), \u0275\u0275pureFunction1(40, _c5, ctx.allow_international), \u0275\u0275pureFunction2(42, _c6, \u0275\u0275pipeBind1(14, 23, "BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL"), ctx.allow_visitor_internal_or_external)))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(15, 25, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
      }
    }, dependencies: [
      SimpleTableComponent,
      CommonModule,
      NgTemplateOutlet,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisitorReportListComponent, [{
    type: Component,
    args: [{ selector: "visitor-report-list", template: `
        <div
            class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
        >
            <div class="border-base-200 flex items-center border-b px-4 py-2">
                <h3 class="flex-1 text-xl font-bold">
                    {{
                        'APP.CONCIERGE.REPORTS_VISITORS_LIST_HEADER' | translate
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
                    [data]="visitor_bookings()"
                    [columns]="[
                        {
                            key: 'visitor_name',
                            name: 'FORM.NAME' | translate,
                            content: visitor_template,
                            size: 'minmax(8rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'date',
                            name: 'FORM.DATE' | translate,
                            content: date_template,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'host',
                            name: 'FORM.HOST' | translate,
                            content: host_template,
                            size: 'minmax(8rem, auto)',
                        },
                        {
                            key: 'checked_in',
                            name: 'COMMON.CHECKED_IN' | translate,
                            size: 'minmax(5rem, auto)',
                        },
                        {
                            key: 'self_registered',
                            name:
                                'APP.CONCIERGE.REPORTS_VISITORS_SELF_REGISTERED'
                                | translate,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'international',
                            name: 'International',
                            show: allow_international,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'visitor_internal_or_external',
                            name:
                                'BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL'
                                | translate,
                            show: allow_visitor_internal_or_external,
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
            <ng-template #visitor_template let-row="row">
                <ng-container
                    *ngTemplateOutlet="
                        person;
                        context: {
                            name: row.visitor_name,
                            email: row.visitor_email,
                        }
                    "
                />
            </ng-template>
            <ng-template #host_template let-row="row">
                <ng-container
                    *ngTemplateOutlet="
                        person;
                        context: { name: row.host, email: row.host_email }
                    "
                />
            </ng-template>
            <!-- Name, then email. The email goes onto a second line when the column is narrow. The email shows only when it adds information. -->
            <ng-template #person let-name="name" let-email="email">
                @if (name || email) {
                    <div
                        class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3"
                    >
                        <span class="min-w-0 wrap-break-word">{{
                            name || email
                        }}</span>
                        @if (name && email && email !== name) {
                            <span
                                class="min-w-0 text-xs wrap-break-word opacity-60"
                            >
                                {{ email }}
                            </span>
                        }
                    </div>
                } @else {
                    <span class="px-3 opacity-50">
                        <span aria-hidden="true">&mdash;</span>
                        <span class="sr-only">
                            {{ 'COMMON.EMPTY' | translate }}
                        </span>
                    </span>
                }
            </ng-template>
            <ng-template #date_template let-row="row">
                <span class="min-w-0 px-3 wrap-break-word tabular-nums">
                    {{ row.date | date: 'mediumDate' }}
                </span>
            </ng-template>
        </div>
    `, imports: [
      SimpleTableComponent,
      CommonModule,
      TranslatePipe,
      IconComponent,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VisitorReportListComponent, { className: "VisitorReportListComponent", filePath: "apps/concierge/src/app/reports/visitors/visitor-report-list.component.ts", lineNumber: 211 });
})();

// apps/concierge/src/app/reports/visitors/visitor-report-overall.component.ts
var VisitorReportOverallComponent = class _VisitorReportOverallComponent {
  constructor() {
    this._state = inject(VisitorsReportService);
    this._bookings = this._state.bookings;
    this._options = this._state.options;
    this.total_count = computed(
      () => this._bookings().length || 0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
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
        const events = this._bookings();
        return formatDuration({
          minutes: Math.floor(events.reduce((c, i) => c + i.duration, 0) / events.length) || 0
        });
      },
      ...ngDevMode ? [{ debugName: "avg_length" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function VisitorReportOverallComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VisitorReportOverallComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VisitorReportOverallComponent, selectors: [["visitor-report-overall"]], decls: 19, vars: 12, consts: [[1, "border-base-200", "bg-base-100", "m-4", "flex", "items-center", "justify-center", "space-x-2", "rounded-sm", "border", "p-4"], [1, "flex", "flex-1", "flex-col", "items-center"], [1, "text-sm"], [1, "text-2xl"]], template: function VisitorReportOverallComponent_Template(rf, ctx) {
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
        \u0275\u0275domElementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "APP.CONCIERGE.REPORTS_BUSINESS_DAYS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.business_days() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 8, "APP.CONCIERGE.REPORTS_TOTAL_VISITORS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.total_count() || 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 10, "APP.CONCIERGE.REPORTS_AVERAGE_LENGTH"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.avg_length() || "0");
      }
    }, dependencies: [TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisitorReportOverallComponent, [{
    type: Component,
    args: [{ selector: "visitor-report-overall", template: `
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
                    {{ 'APP.CONCIERGE.REPORTS_TOTAL_VISITORS' | translate }}
                </h3>
                <p class="text-2xl">{{ total_count() || 0 }}</p>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VisitorReportOverallComponent, { className: "VisitorReportOverallComponent", filePath: "apps/concierge/src/app/reports/visitors/visitor-report-overall.component.ts", lineNumber: 36 });
})();

// apps/concierge/src/app/reports/visitors/visitors-report.component.ts
function VisitorsReportComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "placeos-report-metric-guide", 2)(1, "visitor-report-overall")(2, "visitor-report-daily-usage", 3)(3, "visitor-report-list");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("absolute", true)("items", ctx_r0.metric_guide);
    \u0275\u0275advance(2);
    \u0275\u0275property("print", ctx_r0.printing());
  }
}
var METRIC_GUIDE = [
  {
    label: "Business days",
    description: "Number of business days in the selected reporting range."
  },
  {
    label: "Total visitors",
    description: "Visitor bookings returned for the selected dates and zones."
  },
  {
    label: "Average length",
    description: "Sum of visitor booking durations divided by the number of visitor bookings."
  },
  {
    label: "Daily unique visitors",
    description: "For each day, unique visitors are counted by asset ID and hosts are counted by user email."
  },
  {
    label: "Booking count",
    description: "Total visitor bookings recorded for each day in the report."
  }
];
var VisitorsReportComponent = class _VisitorsReportComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._state = inject(VisitorsReportService);
    this._route = inject(ActivatedRoute);
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metric_guide = METRIC_GUIDE;
    this.total_count = computed(
      () => this._state.bookings()?.length || 0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._state.loading;
    this.can_download = this._state.can_download;
    this.has_data = computed(
      () => !!this.total_count(),
      ...ngDevMode ? [{ debugName: "has_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.downloadReport = (exclude_cancelled = false) => this._state.downloadReport(exclude_cancelled);
    this.generateReport = () => this._state.generateReport();
  }
  ngOnInit() {
    this.subscription("route.query", this._route.queryParamMap.subscribe((params) => this._state.setOptions(reportQueryOptions(params))));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275VisitorsReportComponent_BaseFactory;
      return function VisitorsReportComponent_Factory(__ngFactoryType__) {
        return (\u0275VisitorsReportComponent_BaseFactory || (\u0275VisitorsReportComponent_BaseFactory = \u0275\u0275getInheritedFactory(_VisitorsReportComponent)))(__ngFactoryType__ || _VisitorsReportComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VisitorsReportComponent, selectors: [["", "visitors-report", ""]], features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 6, consts: [[3, "printing", "download", "downloadWithoutCancelled", "generate", "loading", "has_data", "can_download", "allow_filtered_download"], ["header", "APP.CONCIERGE.REPORTS_VISITORS_HEADER", 3, "loading", "has_data"], [3, "absolute", "items"], [3, "print"]], template: function VisitorsReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "reports-options", 0);
        \u0275\u0275listener("printing", function VisitorsReportComponent_Template_reports_options_printing_0_listener($event) {
          return ctx.printing.set($event);
        })("download", function VisitorsReportComponent_Template_reports_options_download_0_listener() {
          return ctx.downloadReport();
        })("downloadWithoutCancelled", function VisitorsReportComponent_Template_reports_options_downloadWithoutCancelled_0_listener() {
          return ctx.downloadReport(true);
        })("generate", function VisitorsReportComponent_Template_reports_options_generate_0_listener() {
          return ctx.generateReport();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "report-page", 1);
        \u0275\u0275template(2, VisitorsReportComponent_ng_template_2_Template, 4, 3, "ng-template");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("loading", ctx.loading())("has_data", ctx.has_data())("can_download", ctx.can_download())("allow_filtered_download", true);
        \u0275\u0275advance();
        \u0275\u0275property("loading", ctx.loading())("has_data", ctx.has_data());
      }
    }, dependencies: [
      ReportPageComponent,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      VisitorReportOverallComponent,
      VisitorReportDailyUsageComponent,
      VisitorReportListComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=visitors-report.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisitorsReportComponent, [{
    type: Component,
    args: [{ selector: "[visitors-report]", template: `
        <reports-options
            (printing)="printing.set($event)"
            [loading]="loading()"
            [has_data]="has_data()"
            [can_download]="can_download()"
            [allow_filtered_download]="true"
            (download)="downloadReport()"
            (downloadWithoutCancelled)="downloadReport(true)"
            (generate)="generateReport()"
        />
        <report-page
            header="APP.CONCIERGE.REPORTS_VISITORS_HEADER"
            [loading]="loading()"
            [has_data]="has_data()"
        >
            <ng-template>
                <placeos-report-metric-guide
                    [absolute]="true"
                    [items]="metric_guide"
                />
                <visitor-report-overall></visitor-report-overall>
                <visitor-report-daily-usage
                    [print]="printing()"
                ></visitor-report-daily-usage>
                <visitor-report-list></visitor-report-list>
            </ng-template>
        </report-page>
    `, imports: [
      ReportPageComponent,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      VisitorReportOverallComponent,
      VisitorReportDailyUsageComponent,
      VisitorReportListComponent
    ], styles: ["/* angular:styles/component:css;62f1948e80f1d37fbfc7dd0fe5a3ff76993e7e5f074002a0c62e64986fc743cb;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/visitors/visitors-report.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=visitors-report.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VisitorsReportComponent, { className: "VisitorsReportComponent", filePath: "apps/concierge/src/app/reports/visitors/visitors-report.component.ts", lineNumber: 92 });
})();
export {
  VisitorsReportComponent
};
//# debugId=ec215fcb-a5dd-506e-8dab-4c8885d8db80
//# sourceMappingURL=visitors-report.component-7CK6PDY6.js.map
