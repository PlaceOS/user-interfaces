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
  CalendarEvent,
  CateringOrder,
  OrganisationService,
  SettingsService
} from "./chunk-K4US7MPE.js";
import {
  downloadFile,
  endOfDay,
  flatten,
  format,
  jsonToCsv,
  startOfDay
} from "./chunk-D4WGAXOH.js";
import "./chunk-4DOPOL5G.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute
} from "./chunk-KUSGQA2R.js";
import {
  CommonModule,
  Component,
  CurrencyPipe,
  DatePipe,
  Injectable,
  Input,
  computed,
  effect,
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
  ɵɵdefineInjectable,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction6,
  ɵɵreference,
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

// apps/concierge/src/app/reports/catering/catering-report-state.service.ts
var CateringReportStateService = class _CateringReportStateService {
  constructor() {
    this._reports = inject(ReportsStateService);
    this.catering_orders = computed(
      () => {
        const { start, end } = this._reports.options();
        const list = this._reports.bookings();
        const start_date = startOfDay(start).valueOf();
        const end_date = endOfDay(end).valueOf();
        const orders = flatten(list.map((_) => _ instanceof CalendarEvent ? _.valid_catering || [] : [
          new CateringOrder(__spreadProps(__spreadValues({}, _.extension_data.details), {
            event: _.linked_event
          }))
        ]));
        return orders.filter((_) => _.deliver_at_time >= start_date && _.deliver_at_time < end_date && _.status !== "cancelled").sort((a, b) => a.event?.date - b.event?.date);
      },
      ...ngDevMode ? [{ debugName: "catering_orders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.catering_items = computed(
      () => {
        const orders = this.catering_orders();
        const items = [];
        for (const order of orders) {
          for (const item of order?.items || []) {
            const existing = items.find((_) => item.custom_id === _.custom_id);
            if (existing) {
              existing.quantity += item.quantity;
            } else {
              items.push(item);
            }
          }
        }
        return items.sort((a, b) => b.quantity - a.quantity);
      },
      ...ngDevMode ? [{ debugName: "catering_items" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.stats = computed(
      () => {
        const orders = this.catering_orders();
        const items = this.catering_items();
        const total_cost = orders.reduce((c, i) => c + i.total_cost, 0);
        return {
          order_count: orders.length,
          unique_items: items.length,
          item_count: orders.reduce((c, i) => c + i.item_count, 0),
          total_cost,
          avg_cost: total_cost / orders.length
        };
      },
      ...ngDevMode ? [{ debugName: "stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async downloadOrders() {
    const orders = this.catering_orders();
    const data = orders.map((_) => __spreadValues({}, _));
    for (const bkn of data) {
      bkn.date = format(bkn._time, "yyyy-MM-dd HH:mm");
      delete bkn._time;
    }
    const csv_data = jsonToCsv(data, "	");
    return downloadFile("catering-orders.tsv", csv_data);
  }
  static {
    this.\u0275fac = function CateringReportStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CateringReportStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CateringReportStateService, factory: _CateringReportStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CateringReportStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// apps/concierge/src/app/reports/catering/catering-report-items.component.ts
var _c0 = (a0) => ({ key: "name", name: a0, size: "minmax(8.5rem, auto)", sticky: "start" });
var _c1 = (a0, a1) => ({ key: "options", name: a0, content: a1, size: "minmax(6rem, auto)" });
var _c2 = (a0) => ({ key: "caterer", name: a0, size: "minmax(7rem, auto)" });
var _c3 = (a0) => ({ key: "quantity", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c4 = (a0, a1) => ({ key: "unit_price", name: a0, content: a1, size: "minmax(5rem, auto)", align: "end" });
var _c5 = (a0, a1) => ({ key: "total_cost", name: a0, content: a1, size: "minmax(5rem, auto)", align: "end" });
var _c6 = (a0, a1, a2, a3, a4, a5) => [a0, a1, a2, a3, a4, a5];
var _c7 = (a0) => ({ count: a0 });
function CateringReportItemsComponent_ng_template_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8)(1, "span", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r1 = \u0275\u0275nextContext().data;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", ctx_r1.options(data_r1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 2, "COMMON.OPTIONS", \u0275\u0275pureFunction1(5, _c7, data_r1.length)), " ");
  }
}
function CateringReportItemsComponent_ng_template_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9)(1, "span", 11);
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
function CateringReportItemsComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CateringReportItemsComponent_ng_template_15_Conditional_0_Template, 4, 7, "span", 8)(1, CateringReportItemsComponent_ng_template_15_Conditional_1_Template, 6, 3, "span", 9);
  }
  if (rf & 2) {
    const data_r1 = ctx.data;
    \u0275\u0275conditional(data_r1?.length ? 0 : 1);
  }
}
function CateringReportItemsComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, (data_r3 || 0) / 100, ctx_r1.code));
  }
}
var TABLE_METRIC_GUIDE = [
  {
    label: "Options",
    description: "Number of configured options on the catering item; hover shows option names."
  },
  {
    label: "Quantity",
    description: "Combined item quantity across all non-cancelled catering orders."
  },
  {
    label: "Item price",
    description: "Unit price converted from cents and displayed in the organisation currency."
  },
  {
    label: "Total cost",
    description: "Item total cost converted from cents and displayed in the organisation currency."
  }
];
var CateringReportItemsComponent = class _CateringReportItemsComponent {
  constructor() {
    this._report = inject(CateringReportStateService);
    this._org = inject(OrganisationService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE;
    this.items = this._report.catering_items;
  }
  get code() {
    return this._org.currency_code;
  }
  options(opts) {
    return opts.map((_) => _.name).join("\n");
  }
  static {
    this.\u0275fac = function CateringReportItemsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CateringReportItemsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CateringReportItemsComponent, selectors: [["catering-report-items"]], inputs: { print: [1, "print"] }, decls: 19, vars: 48, consts: [["option_template", ""], ["cost_template", ""], [1, "border-base-200", "bg-base-100", "mx-auto", "my-2", "w-5xl", "max-w-[calc(100%-2rem)]", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "justify-between", "border-b", "px-4"], [1, "py-2", "text-xl", "font-medium"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "page_size", "empty_message", "sortable"], [1, "px-3"], [1, "px-3", "opacity-50"], [1, "bg-base-200", "rounded-sm", "px-2", "py-0.5", "text-xs", 3, "appTooltip"], ["aria-hidden", "true"], [1, "sr-only"]], template: function CateringReportItemsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "h2", 4);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275element(5, "placeos-report-metric-guide", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 6);
        \u0275\u0275element(7, "simple-table", 7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, CateringReportItemsComponent_ng_template_15_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(17, CateringReportItemsComponent_ng_template_17_Template, 3, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const option_template_r4 = \u0275\u0275reference(16);
        const cost_template_r5 = \u0275\u0275reference(18);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 10, "APP.CONCIERGE.REPORTS_CATERING_ITEMS_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.items())("columns", \u0275\u0275pureFunction6(41, _c6, \u0275\u0275pureFunction1(26, _c0, \u0275\u0275pipeBind1(8, 12, "FORM.NAME")), \u0275\u0275pureFunction2(28, _c1, \u0275\u0275pipeBind1(9, 14, "COMMON.OPTIONS"), option_template_r4), \u0275\u0275pureFunction1(31, _c2, \u0275\u0275pipeBind1(10, 16, "CATERING.CATERER")), \u0275\u0275pureFunction1(33, _c3, \u0275\u0275pipeBind1(11, 18, "CATERING.QUANTITY")), \u0275\u0275pureFunction2(35, _c4, \u0275\u0275pipeBind1(12, 20, "COMMON.ITEM_PRICE"), cost_template_r5), \u0275\u0275pureFunction2(38, _c5, \u0275\u0275pipeBind1(13, 22, "CATERING.TOTAL_COST"), cost_template_r5)))("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(14, 24, "APP.CONCIERGE.REPORTS_CATERING_ORDERS_EMPTY"))("sortable", true);
      }
    }, dependencies: [
      CommonModule,
      SimpleTableComponent,
      TooltipDirective,
      ReportMetricGuideComponent,
      CurrencyPipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CateringReportItemsComponent, [{
    type: Component,
    args: [{ selector: "catering-report-items", template: `
        <div
            class="border-base-200 bg-base-100 mx-auto my-2 w-5xl max-w-[calc(100%-2rem)] overflow-hidden rounded-sm border"
        >
            <div
                class="border-base-200 flex items-center justify-between border-b px-4"
            >
                <h2 class="py-2 text-xl font-medium">
                    {{
                        'APP.CONCIERGE.REPORTS_CATERING_ITEMS_HEADER'
                            | translate
                    }}
                </h2>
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
                    [data]="items()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'FORM.NAME' | translate,
                            size: 'minmax(8.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'options',
                            name: 'COMMON.OPTIONS' | translate,
                            content: option_template,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'caterer',
                            name: 'CATERING.CATERER' | translate,
                            size: 'minmax(7rem, auto)',
                        },
                        {
                            key: 'quantity',
                            name: 'CATERING.QUANTITY' | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'unit_price',
                            name: 'COMMON.ITEM_PRICE' | translate,
                            content: cost_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'total_cost',
                            name: 'CATERING.TOTAL_COST' | translate,
                            content: cost_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_CATERING_ORDERS_EMPTY'
                            | translate
                    "
                    [sortable]="true"
                ></simple-table>
            </div>
            <ng-template #option_template let-data="data">
                @if (data?.length) {
                    <span class="px-3">
                        <span
                            class="bg-base-200 rounded-sm px-2 py-0.5 text-xs"
                            [appTooltip]="options(data)"
                        >
                            {{
                                'COMMON.OPTIONS'
                                    | translate: { count: data.length }
                            }}
                        </span>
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
            <ng-template #cost_template let-data="data">
                <span class="px-3">{{
                    (data || 0) / 100 | currency: code
                }}</span>
            </ng-template>
        </div>
    `, imports: [
      CommonModule,
      SimpleTableComponent,
      TranslatePipe,
      TooltipDirective,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CateringReportItemsComponent, { className: "CateringReportItemsComponent", filePath: "apps/concierge/src/app/reports/catering/catering-report-items.component.ts", lineNumber: 151 });
})();

// apps/concierge/src/app/reports/catering/catering-report-orders.component.ts
var _c02 = (a0, a1) => ({ key: "deliver_at", name: a0, content: a1, size: "minmax(9rem, auto)", sticky: "start" });
var _c12 = (a0) => ({ key: "item_count", name: a0, size: "minmax(5rem, auto)", align: "end" });
var _c22 = (a0, a1) => ({ key: "total_cost", name: a0, content: a1, size: "minmax(5rem, auto)", align: "end" });
var _c32 = (a0, a1, a2) => [a0, a1, a2];
function CateringReportOrdersComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9)(1, "span", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 10);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r1 = ctx.data;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, data_r1));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" at ", \u0275\u0275pipeBind2(6, 4, data_r1, ctx_r1.time_format), " ");
  }
}
function CateringReportOrdersComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, data_r3 / 100, ctx_r1.code));
  }
}
var TABLE_METRIC_GUIDE2 = [
  {
    label: "Time",
    description: "Order delivery time from the catering order deliver-at timestamp."
  },
  {
    label: "Items",
    description: "Item count recorded on the catering order."
  },
  {
    label: "Total cost",
    description: "Order total cost converted from cents and displayed in the organisation currency."
  }
];
var CateringReportOrdersComponent = class _CateringReportOrdersComponent {
  constructor() {
    this._report = inject(CateringReportStateService);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this.print = input(
      false,
      ...ngDevMode ? [{ debugName: "print" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.table_metric_guide = TABLE_METRIC_GUIDE2;
    this.orders = this._report.catering_orders;
    this.download = () => this._report.downloadOrders();
  }
  get code() {
    return this._org.currency_code;
  }
  get time_format() {
    return this._settings.time_format;
  }
  static {
    this.\u0275fac = function CateringReportOrdersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CateringReportOrdersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CateringReportOrdersComponent, selectors: [["catering-report-orders"]], inputs: { print: [1, "print"] }, decls: 21, vars: 38, consts: [["date_template", ""], ["cost_template", ""], [1, "border-base-200", "bg-base-100", "mx-auto", "my-2", "w-5xl", "max-w-[calc(100%-2rem)]", "overflow-hidden", "rounded-sm", "border"], [1, "border-base-200", "flex", "items-center", "justify-between", "border-b", "px-4"], [1, "py-2", "text-xl", "font-medium"], ["icon", "", "default", "", "ripple", "", 1, "print:hidden", 3, "click", "appTooltip"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], [1, "flex", "min-w-0", "flex-wrap", "items-baseline", "gap-x-2", "px-3", "tabular-nums"], [1, "whitespace-nowrap"], [1, "px-3"]], template: function CateringReportOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "h2", 4);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275listener("click", function CateringReportOrdersComponent_Template_button_click_5_listener() {
          return ctx.download();
        });
        \u0275\u0275elementStart(8, "icon");
        \u0275\u0275text(9, "download");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(10, "placeos-report-metric-guide", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 7);
        \u0275\u0275element(12, "simple-table", 8);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(17, CateringReportOrdersComponent_ng_template_17_Template, 7, 7, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(19, CateringReportOrdersComponent_ng_template_19_Template, 3, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const date_template_r4 = \u0275\u0275reference(18);
        const cost_template_r5 = \u0275\u0275reference(20);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 12, "APP.CONCIERGE.REPORTS_CATERING_ORDERS_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 14, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 16, "APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE"));
        \u0275\u0275advance(5);
        \u0275\u0275property("items", ctx.table_metric_guide)("inline", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("bordered", false)("wrap", true)("data", ctx.orders())("columns", \u0275\u0275pureFunction3(34, _c32, \u0275\u0275pureFunction2(26, _c02, \u0275\u0275pipeBind1(13, 18, "APP.CONCIERGE.ASSETS_REQUESTS_TIME"), date_template_r4), \u0275\u0275pureFunction1(29, _c12, \u0275\u0275pipeBind1(14, 20, "APP.CONCIERGE.REPORTS_CATERING_ITEMS")), \u0275\u0275pureFunction2(31, _c22, \u0275\u0275pipeBind1(15, 22, "CATERING.TOTAL_COST"), cost_template_r5)))("sortable", true)("page_size", ctx.print() ? 0 : 10)("empty_message", \u0275\u0275pipeBind1(16, 24, "APP.CONCIERGE.REPORTS_CATERING_ORDERS_EMPTY"));
      }
    }, dependencies: [
      CommonModule,
      SimpleTableComponent,
      TooltipDirective,
      IconComponent,
      ReportMetricGuideComponent,
      CurrencyPipe,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CateringReportOrdersComponent, [{
    type: Component,
    args: [{ selector: "catering-report-orders", template: `
        <div
            class="border-base-200 bg-base-100 mx-auto my-2 w-5xl max-w-[calc(100%-2rem)] overflow-hidden rounded-sm border"
        >
            <div
                class="border-base-200 flex items-center justify-between border-b px-4"
            >
                <h2 class="py-2 text-xl font-medium">
                    {{
                        'APP.CONCIERGE.REPORTS_CATERING_ORDERS_HEADER'
                            | translate
                    }}
                </h2>
                <button
                    icon
                    default
                    ripple
                    (click)="download()"
                    class="print:hidden"
                    [appTooltip]="
                        'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                    "
                    [attr.aria-label]="
                        'APP.CONCIERGE.REPORTS_DOWNLOAD_TABLE' | translate
                    "
                >
                    <icon>download</icon>
                </button>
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
                    [data]="orders()"
                    [columns]="[
                        {
                            key: 'deliver_at',
                            name:
                                'APP.CONCIERGE.ASSETS_REQUESTS_TIME'
                                | translate,
                            content: date_template,
                            size: 'minmax(9rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'item_count',
                            name:
                                'APP.CONCIERGE.REPORTS_CATERING_ITEMS'
                                | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'total_cost',
                            name: 'CATERING.TOTAL_COST' | translate,
                            content: cost_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [sortable]="true"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_CATERING_ORDERS_EMPTY'
                            | translate
                    "
                ></simple-table>
            </div>
            <!-- Date and time go onto two lines when the column is narrow -->
            <ng-template #date_template let-data="data">
                <span
                    class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 tabular-nums"
                >
                    <span class="whitespace-nowrap">{{ data | date }}</span>
                    <span class="whitespace-nowrap">
                        at {{ data | date: time_format }}
                    </span>
                </span>
            </ng-template>
            <ng-template #cost_template let-data="data">
                <span class="px-3">{{ data / 100 | currency: code }}</span>
            </ng-template>
        </div>
    `, imports: [
      CommonModule,
      TranslatePipe,
      SimpleTableComponent,
      TooltipDirective,
      IconComponent,
      ReportMetricGuideComponent
    ] }]
  }], null, { print: [{ type: Input, args: [{ isSignal: true, alias: "print", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CateringReportOrdersComponent, { className: "CateringReportOrdersComponent", filePath: "apps/concierge/src/app/reports/catering/catering-report-orders.component.ts", lineNumber: 136 });
})();

// apps/concierge/src/app/reports/catering/catering-report-overall.component.ts
var CateringReportOverallComponent = class _CateringReportOverallComponent {
  constructor() {
    this._report = inject(CateringReportStateService);
    this._org = inject(OrganisationService);
    this.stats = this._report.stats;
  }
  get code() {
    return this._org.currency_code;
  }
  static {
    this.\u0275fac = function CateringReportOverallComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CateringReportOverallComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CateringReportOverallComponent, selectors: [["catering-report-overall"]], decls: 32, vars: 26, consts: [["item", "", 1, "flex", "flex-1", "flex-col", "items-center", "justify-center"], ["count", "", 1, "text-3xl"], [1, "text-sm"], ["unique", "", 1, "text-3xl"], ["items", "", 1, "text-3xl"], ["total", "", 1, "text-3xl"], ["average", "", 1, "text-3xl"]], template: function CateringReportOverallComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275text(2);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(3, "div", 2);
        \u0275\u0275text(4);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(6, "div", 0)(7, "div", 3);
        \u0275\u0275text(8);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(9, "div", 2);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(12, "div", 0)(13, "div", 4);
        \u0275\u0275text(14);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(15, "div", 2);
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "translate");
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(18, "div", 0)(19, "div", 5);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "currency");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(22, "div", 2);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "translate");
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(25, "div", 0)(26, "div", 6);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "currency");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(29, "div", 2);
        \u0275\u0275text(30);
        \u0275\u0275pipe(31, "translate");
        \u0275\u0275domElementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.stats().order_count || "0", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 10, "APP.CONCIERGE.REPORTS_CATERING_ORDERS_HEADER"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.stats().unique_items || "0", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 12, "APP.CONCIERGE.REPORTS_CATERING_ITEMS_UNIQUE"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.stats().item_count || "0", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 14, "APP.CONCIERGE.REPORTS_CATERING_ITEMS_HEADER"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(21, 16, ctx.stats().total_cost / 100 || 0, ctx.code), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 19, "CATERING.TOTAL_COST"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(28, 21, ctx.stats().avg_cost / 100 || 0, ctx.code), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 24, "APP.CONCIERGE.REPORTS_CATERING_ORDERS_AVERAGE"), " ");
      }
    }, dependencies: [CommonModule, CurrencyPipe, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: center;\n  padding: 0.5rem;\n  max-width: 64rem;\n  margin: 0 auto;\n}\n[item][_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%base-200);\n  border-radius: 0.5rem;\n  padding: 1rem;\n  margin: 0.5rem;\n  height: 6rem;\n  width: 12rem;\n  min-width: 7rem;\n}\n/*# sourceMappingURL=catering-report-overall.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CateringReportOverallComponent, [{
    type: Component,
    args: [{ selector: "catering-report-overall", template: `
        <div item class="flex flex-1 flex-col items-center justify-center">
            <div count class="text-3xl">
                {{ stats().order_count || '0' }}
            </div>
            <div class="text-sm">
                {{ 'APP.CONCIERGE.REPORTS_CATERING_ORDERS_HEADER' | translate }}
            </div>
        </div>
        <div item class="flex flex-1 flex-col items-center justify-center">
            <div unique class="text-3xl">
                {{ stats().unique_items || '0' }}
            </div>
            <div class="text-sm">
                {{ 'APP.CONCIERGE.REPORTS_CATERING_ITEMS_UNIQUE' | translate }}
            </div>
        </div>
        <div item class="flex flex-1 flex-col items-center justify-center">
            <div items class="text-3xl">
                {{ stats().item_count || '0' }}
            </div>
            <div class="text-sm">
                {{ 'APP.CONCIERGE.REPORTS_CATERING_ITEMS_HEADER' | translate }}
            </div>
        </div>
        <div item class="flex flex-1 flex-col items-center justify-center">
            <div total class="text-3xl">
                {{ stats().total_cost / 100 || 0 | currency: code }}
            </div>
            <div class="text-sm">
                {{ 'CATERING.TOTAL_COST' | translate }}
            </div>
        </div>
        <div item class="flex flex-1 flex-col items-center justify-center">
            <div average class="text-3xl">
                {{ stats().avg_cost / 100 || 0 | currency: code }}
            </div>
            <div class="text-sm">
                {{
                    'APP.CONCIERGE.REPORTS_CATERING_ORDERS_AVERAGE' | translate
                }}
            </div>
        </div>
    `, imports: [CommonModule, TranslatePipe], styles: ["/* angular:styles/component:css;6a270b40a6f5e0e10ead12768846f2c5828b349a3726bb5f045ed4d5c748816d;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/catering/catering-report-overall.component.ts */\n:host {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: center;\n  padding: 0.5rem;\n  max-width: 64rem;\n  margin: 0 auto;\n}\n[item] {\n  border: 1px solid var(--base-200);\n  border-radius: 0.5rem;\n  padding: 1rem;\n  margin: 0.5rem;\n  height: 6rem;\n  width: 12rem;\n  min-width: 7rem;\n}\n/*# sourceMappingURL=catering-report-overall.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CateringReportOverallComponent, { className: "CateringReportOverallComponent", filePath: "apps/concierge/src/app/reports/catering/catering-report-overall.component.ts", lineNumber: 78 });
})();

// apps/concierge/src/app/reports/catering/catering-report.component.ts
function CateringReportComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "placeos-report-metric-guide", 2)(1, "catering-report-overall")(2, "catering-report-orders", 3)(3, "catering-report-items", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("absolute", true)("items", ctx_r0.metric_guide);
    \u0275\u0275advance(2);
    \u0275\u0275property("print", ctx_r0.printing());
    \u0275\u0275advance();
    \u0275\u0275property("print", ctx_r0.printing());
  }
}
var METRIC_GUIDE = [
  {
    label: "Orders",
    description: "Catering orders delivered within the selected date range, excluding orders with cancelled status."
  },
  {
    label: "Unique items",
    description: "Number of distinct catering item IDs after combining matching items across all orders."
  },
  {
    label: "Items",
    description: "Sum of item counts across every non-cancelled order in the report."
  },
  {
    label: "Total cost",
    description: "Sum of total cost for all non-cancelled orders, displayed in the organisation currency."
  },
  {
    label: "Average order cost",
    description: "Total cost divided by the number of non-cancelled orders."
  }
];
var CateringReportComponent = class _CateringReportComponent extends AsyncHandler {
  get using_bookings() {
    return this._settings.get("app.catering.use_bookings") == true;
  }
  constructor() {
    super();
    this._state = inject(ReportsStateService);
    this._settings = inject(SettingsService);
    this._route = inject(ActivatedRoute);
    this._org = inject(OrganisationService);
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metric_guide = METRIC_GUIDE;
    this._building = this._org.active_building;
    this._stats = this._state.stats;
    this.total_count = computed(
      () => this._stats()?.count || 0,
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
    effect(() => {
      this._building();
      this._state.setOptions({
        type: this.using_bookings ? "catering" : "events"
      });
    });
    this.subscription("route.query", this._route.queryParamMap.subscribe((params) => this._state.setOptions(reportQueryOptions(params))));
  }
  static {
    this.\u0275fac = function CateringReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CateringReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CateringReportComponent, selectors: [["catering-report"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 4, consts: [["resource_type", "catering", 3, "printing", "download", "generate", "loading", "has_data"], ["header", "APP.CONCIERGE.REPORTS_CATERING_HEADER", 3, "loading", "has_data"], [3, "absolute", "items"], [3, "print"]], template: function CateringReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "reports-options", 0);
        \u0275\u0275listener("printing", function CateringReportComponent_Template_reports_options_printing_0_listener($event) {
          return ctx.printing.set($event);
        })("download", function CateringReportComponent_Template_reports_options_download_0_listener() {
          return ctx.downloadReport();
        })("generate", function CateringReportComponent_Template_reports_options_generate_0_listener() {
          return ctx.generateReport();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "report-page", 1);
        \u0275\u0275template(2, CateringReportComponent_ng_template_2_Template, 4, 4, "ng-template");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("loading", !!ctx.loading())("has_data", ctx.has_data());
        \u0275\u0275advance();
        \u0275\u0275property("loading", !!ctx.loading())("has_data", ctx.has_data());
      }
    }, dependencies: [
      ReportPageComponent,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      CateringReportItemsComponent,
      CateringReportOrdersComponent,
      CateringReportOverallComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=catering-report.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CateringReportComponent, [{
    type: Component,
    args: [{ selector: "catering-report", template: `
        <reports-options
            resource_type="catering"
            (printing)="printing.set($event)"
            [loading]="!!loading()"
            [has_data]="has_data()"
            (download)="downloadReport()"
            (generate)="generateReport()"
        />
        <report-page
            header="APP.CONCIERGE.REPORTS_CATERING_HEADER"
            [loading]="!!loading()"
            [has_data]="has_data()"
        >
            <ng-template>
                <placeos-report-metric-guide
                    [absolute]="true"
                    [items]="metric_guide"
                />
                <catering-report-overall></catering-report-overall>
                <catering-report-orders
                    [print]="printing()"
                ></catering-report-orders>
                <catering-report-items
                    [print]="printing()"
                ></catering-report-items>
            </ng-template>
        </report-page>
    `, imports: [
      ReportPageComponent,
      ReportsOptionsComponent,
      ReportMetricGuideComponent,
      CateringReportItemsComponent,
      CateringReportOrdersComponent,
      CateringReportOverallComponent
    ], styles: ["/* angular:styles/component:css;62f1948e80f1d37fbfc7dd0fe5a3ff76993e7e5f074002a0c62e64986fc743cb;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/catering/catering-report.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n/*# sourceMappingURL=catering-report.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CateringReportComponent, { className: "CateringReportComponent", filePath: "apps/concierge/src/app/reports/catering/catering-report.component.ts", lineNumber: 97 });
})();
export {
  CateringReportComponent
};
//# debugId=a6d6a19f-389e-550a-8cd1-d785d03448c7
//# sourceMappingURL=catering-report.component-7AIWL3XS.js.map
