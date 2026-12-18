import {
  ReportUsageChartsComponent,
  ReportUsageListComponent,
  differenceInDays
} from "./chunk-DL6RKJEH.js";
import "./chunk-KJOUMDH2.js";
import {
  ReportPageComponent,
  ReportsOptionsComponent
} from "./chunk-G6XVCYTP.js";
import {
  ReportMetricGuideComponent,
  ReportsStateService
} from "./chunk-DUAFG7W7.js";
import {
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
  downloadFile,
  jsonToCsv
} from "./chunk-D4WGAXOH.js";
import "./chunk-4DOPOL5G.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute
} from "./chunk-KUSGQA2R.js";
import {
  Component,
  Input,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction5,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-6ACOTTYN.js";
import "./chunk-RQBZITXC.js";

// apps/concierge/src/app/reports/desks/report-desks-level-list.component.ts
var _c0 = (a0) => ({ key: "name", name: a0, size: "minmax(7rem, auto)", sticky: "start" });
var _c1 = (a0) => ({ key: "avg_usage", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c2 = (a0) => ({ key: "approved", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c3 = (a0) => ({ key: "count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c4 = (a0, a1) => ({ key: "utilisation", name: a0, content: a1, size: "minmax(5rem, auto)", align: "end" });
var _c5 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
function ReportDesksLevelListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function ReportDesksLevelListComponent_Conditional_6_Template_button_click_0_listener() {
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
function ReportDesksLevelListComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", data_r3 || "0", "%");
  }
}
var TABLE_METRIC_GUIDE = [
  {
    label: "Average desks",
    description: "Desk bookings on the level divided by the number of days in the selected period."
  },
  {
    label: "Approved",
    description: "Bookings on the level where the booking is approved."
  },
  {
    label: "Total requests",
    description: "Total desk bookings on the level for the selected period."
  },
  {
    label: "Utilisation",
    description: "Bookings on the level divided by available desk count multiplied by days in the selected period."
  }
];
var ReportDesksLevelListComponent = class _ReportDesksLevelListComponent {
  constructor() {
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
    this.table_metric_guide = TABLE_METRIC_GUIDE;
    this._options = this._state.options;
    this._stats = this._state.stats;
    this._counts = this._state.counts;
    this.level_list = computed(
      () => {
        const options = this._options();
        let zones = options.zones || [];
        const stats = this._stats();
        const counts = this._counts();
        const duration = differenceInDays(options.end, options.start) || 1;
        if (!zones.length) {
          zones = this._settings.get("app.use_region") ? this._org.levelsForRegion().map((_) => _.id) : this._org.levelsForBuilding().map((_) => _.id);
        }
        const levels = [];
        for (const zone of zones) {
          if (zone === "All")
            continue;
          const lvl = this._org.levelWithID([zone]);
          const count = counts[zone] || 0;
          const events = (stats.events || []).filter((bkn) => bkn.zones.includes(zone));
          let free = (count * duration - events.length) / duration;
          if (free % 1 !== 0)
            free = free.toFixed(2);
          levels.push({
            name: lvl?.display_name || lvl?.name,
            free,
            approved: events.filter((_) => _.approved).length || 0,
            avg_usage: (events.length / duration || 0).toFixed(2),
            total: count,
            count: events.length,
            utilisation: (events.length / ((count || 1) * duration) * 100 || 0).toFixed(2)
          });
        }
        return levels;
      },
      ...ngDevMode ? [{ debugName: "level_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.download = async () => {
      const data = this.level_list();
      downloadFile("desks-levels-usage.csv", jsonToCsv(data));
    };
  }
  static {
    this.\u0275fac = function ReportDesksLevelListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportDesksLevelListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportDesksLevelListComponent, selectors: [["report-desks-levels-list"]], inputs: { print: [1, "print"] }, decls: 18, vars: 42, consts: [["percent_view", ""], [1, "w-full", "px-4", "pb-2"], [1, "border-base-200", "bg-base-100", "w-full", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "border-b", "p-4"], [1, "flex-1", "text-xl", "font-bold"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "page_size", "sortable", "empty_message"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "px-3"]], template: function ReportDesksLevelListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "h3", 4);
        \u0275\u0275text(4);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, ReportDesksLevelListComponent_Conditional_6_Template, 5, 6, "button", 5);
        \u0275\u0275element(7, "placeos-report-metric-guide", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 7);
        \u0275\u0275element(9, "simple-table", 8);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(16, ReportDesksLevelListComponent_ng_template_16_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const percent_view_r4 = \u0275\u0275reference(17);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 11, "APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.print() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.level_list())("columns", \u0275\u0275pureFunction5(36, _c5, \u0275\u0275pureFunction1(25, _c0, \u0275\u0275pipeBind1(10, 13, "RESOURCE.LEVEL")), \u0275\u0275pureFunction1(27, _c1, \u0275\u0275pipeBind1(11, 15, "APP.CONCIERGE.REPORTS_AVG_DESKS")), \u0275\u0275pureFunction1(29, _c2, \u0275\u0275pipeBind1(12, 17, "APP.CONCIERGE.REPORTS_APPROVED")), \u0275\u0275pureFunction1(31, _c3, \u0275\u0275pipeBind1(13, 19, "APP.CONCIERGE.REPORTS_TOTAL_REQUESTS")), \u0275\u0275pureFunction2(33, _c4, \u0275\u0275pipeBind1(14, 21, "APP.CONCIERGE.REPORTS_UTILISATION"), percent_view_r4)))("page_size", ctx.print() ? 0 : 10)("sortable", true)("empty_message", \u0275\u0275pipeBind1(15, 23, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportDesksLevelListComponent, [{
    type: Component,
    args: [{
      selector: "report-desks-levels-list",
      template: `
        <div class="w-full px-4 pb-2">
            <div
                class="border-base-200 bg-base-100 w-full overflow-hidden rounded-sm border"
            >
                <div class="border-base-200 flex items-center border-b p-4">
                    <h3 class="flex-1 text-xl font-bold">
                        {{
                            'APP.CONCIERGE.REPORTS_LEVEL_UTIL_HEADER'
                                | translate
                        }}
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
                        [data]="level_list()"
                        [columns]="[
                            {
                                key: 'name',
                                name: 'RESOURCE.LEVEL' | translate,
                                size: 'minmax(7rem, auto)',
                                sticky: 'start',
                            },
                            {
                                key: 'avg_usage',
                                name:
                                    'APP.CONCIERGE.REPORTS_AVG_DESKS'
                                    | translate,
                                size: 'minmax(5rem, auto)',
                                align: 'end',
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
                                key: 'utilisation',
                                name:
                                    'APP.CONCIERGE.REPORTS_UTILISATION'
                                    | translate,
                                content: percent_view,
                                size: 'minmax(5rem, auto)',
                                align: 'end',
                            },
                        ]"
                        [page_size]="print() ? 0 : 10"
                        [sortable]="true"
                        [empty_message]="
                            'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                        "
                    >
                    </simple-table>
                </div>
                <ng-template #percent_view let-data="data">
                    <span class="px-3">{{ data || '0' }}%</span>
                </ng-template>
            </div>
        </div>
    `,
      imports: [
        SimpleTableComponent,
        TranslatePipe,
        IconComponent,
        TooltipDirective,
        ReportMetricGuideComponent
      ]
    }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportDesksLevelListComponent, { className: "ReportDesksLevelListComponent", filePath: "apps/concierge/src/app/reports/desks/report-desks-level-list.component.ts", lineNumber: 152 });
})();

// apps/concierge/src/app/reports/desks/report-desks.component.ts
function ReportDesksComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "placeos-report-metric-guide", 2);
    \u0275\u0275elementStart(1, "div", 3)(2, "div", 4)(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 4)(9, "h3");
    \u0275\u0275text(10, "Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 4)(14, "h3");
    \u0275\u0275text(15, "Rejected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 4)(19, "h3");
    \u0275\u0275text(20, "Cancelled");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 4)(24, "h3");
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "p");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(29, "report-usage-charts", 5)(30, "report-usage-list", 6)(31, "report-desks-levels-list", 5);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("absolute", true)("items", ctx_r0.metric_guide);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 12, "APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.total_count() || 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.active_count() || 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.cancelled_count() || 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.deleted_count() || 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 14, "APP.CONCIERGE.REPORTS_UTILISATION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r0.utilisation() || 0, "%");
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
    label: "Total bookings",
    description: "All desk bookings returned for the selected dates and zones, including active, rejected, and cancelled records."
  },
  {
    label: "Active",
    description: "Bookings that are not cancelled and are not rejected."
  },
  {
    label: "Rejected / Cancelled",
    description: "Rejected counts bookings with cancelled state or rejected status. Cancelled counts bookings flagged as cancelled."
  },
  {
    label: "Utilisation",
    description: "Active booking count divided by the number of available desks across the selected levels and business-day period."
  },
  {
    label: "Daily utilisation",
    description: "For each day, active desk usage is compared with available desk capacity for the selected levels."
  }
];
var ReportDesksComponent = class _ReportDesksComponent extends AsyncHandler {
  constructor() {
    super();
    this._state = inject(ReportsStateService);
    this._route = inject(ActivatedRoute);
    this._stats = this._state.stats;
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metric_guide = METRIC_GUIDE;
    this.total_count = computed(
      () => this._stats().total_count || this._stats().count || 0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_count = computed(
      () => this._stats().count || 0,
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
    this.utilisation = computed(
      () => ((this._stats().utilisation || 0) * 100).toFixed(1),
      ...ngDevMode ? [{ debugName: "utilisation" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._state.loading;
    this.downloadReport = (exclude_cancelled = false) => this._state.downloadReport(exclude_cancelled);
    this.generateReport = () => this._state.generateReport();
    this._state.setOptions({ type: "desks" });
    this.subscription("route.query", this._route.queryParamMap.subscribe((params) => this._state.setOptions(reportQueryOptions(params, true))));
  }
  static {
    this.\u0275fac = function ReportDesksComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportDesksComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportDesksComponent, selectors: [["", "report-desks", ""]], features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 5, consts: [["resource_type", "desks", 3, "printing", "download", "downloadWithoutCancelled", "generate", "loading", "has_data", "allow_filtered_download"], ["header", "APP.CONCIERGE.REPORTS_DESKS_HEADER", 3, "loading", "has_data"], [3, "absolute", "items"], [1, "border-base-200", "bg-base-100", "m-4", "flex", "items-center", "justify-center", "space-x-2", "rounded-sm", "border", "p-4"], [1, "flex", "flex-1", "flex-col", "items-center"], [3, "print"], ["type", "desks", 3, "print"]], template: function ReportDesksComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "reports-options", 0);
        \u0275\u0275listener("printing", function ReportDesksComponent_Template_reports_options_printing_0_listener($event) {
          return ctx.printing.set($event);
        })("download", function ReportDesksComponent_Template_reports_options_download_0_listener() {
          return ctx.downloadReport();
        })("downloadWithoutCancelled", function ReportDesksComponent_Template_reports_options_downloadWithoutCancelled_0_listener() {
          return ctx.downloadReport(true);
        })("generate", function ReportDesksComponent_Template_reports_options_generate_0_listener() {
          return ctx.generateReport();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "report-page", 1);
        \u0275\u0275template(2, ReportDesksComponent_ng_template_2_Template, 32, 16, "ng-template");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("loading", !!ctx.loading())("has_data", !!ctx.total_count())("allow_filtered_download", true);
        \u0275\u0275advance();
        \u0275\u0275property("loading", !!ctx.loading())("has_data", !!ctx.total_count());
      }
    }, dependencies: [
      ReportPageComponent,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      ReportUsageChartsComponent,
      ReportDesksLevelListComponent,
      ReportUsageListComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\nh3[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n/*# sourceMappingURL=report-desks.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportDesksComponent, [{
    type: Component,
    args: [{ selector: "[report-desks]", template: `
        <reports-options
            resource_type="desks"
            (printing)="printing.set($event)"
            [loading]="!!loading()"
            [has_data]="!!total_count()"
            [allow_filtered_download]="true"
            (download)="downloadReport()"
            (downloadWithoutCancelled)="downloadReport(true)"
            (generate)="generateReport()"
        />
        <report-page
            header="APP.CONCIERGE.REPORTS_DESKS_HEADER"
            [loading]="!!loading()"
            [has_data]="!!total_count()"
        >
            <ng-template>
                <placeos-report-metric-guide
                    [absolute]="true"
                    [items]="metric_guide"
                />
                <div
                    class="border-base-200 bg-base-100 m-4 flex items-center justify-center space-x-2 rounded-sm border p-4"
                >
                    <div class="flex flex-1 flex-col items-center">
                        <h3>
                            {{
                                'APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS'
                                    | translate
                            }}
                        </h3>
                        <p>{{ total_count() || 0 }}</p>
                    </div>
                    <div class="flex flex-1 flex-col items-center">
                        <h3>Active</h3>
                        <p>{{ active_count() || 0 }}</p>
                    </div>
                    <div class="flex flex-1 flex-col items-center">
                        <h3>Rejected</h3>
                        <p>{{ cancelled_count() || 0 }}</p>
                    </div>
                    <div class="flex flex-1 flex-col items-center">
                        <h3>Cancelled</h3>
                        <p>{{ deleted_count() || 0 }}</p>
                    </div>
                    <div class="flex flex-1 flex-col items-center">
                        <h3>
                            {{
                                'APP.CONCIERGE.REPORTS_UTILISATION' | translate
                            }}
                        </h3>
                        <p>{{ utilisation() || 0 }}%</p>
                    </div>
                </div>
                <report-usage-charts [print]="printing()" />
                <report-usage-list type="desks" [print]="printing()" />
                <report-desks-levels-list
                    [print]="printing()"
                ></report-desks-levels-list>
            </ng-template>
        </report-page>
    `, imports: [
      ReportPageComponent,
      TranslatePipe,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      ReportUsageChartsComponent,
      ReportDesksLevelListComponent,
      ReportUsageListComponent
    ], styles: ["/* angular:styles/component:css;a2acccb33bf7e03dd7b433f5322d3eebbac39652744132c78c2980c29c63579a;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/desks/report-desks.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\nh3 {\n  font-weight: 500;\n}\n/*# sourceMappingURL=report-desks.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportDesksComponent, { className: "ReportDesksComponent", filePath: "apps/concierge/src/app/reports/desks/report-desks.component.ts", lineNumber: 131 });
})();
export {
  ReportDesksComponent
};
//# debugId=2c66ca30-57dc-5c37-b9aa-13dbc3b4846c
//# sourceMappingURL=report-desks.component-ILS53TA2.js.map
