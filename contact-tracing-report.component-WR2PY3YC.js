import {
  ReportMetricGuideComponent,
  ReportsStateService
} from "./chunk-DUAFG7W7.js";
import "./chunk-D4V4O66C.js";
import {
  DateRangeFieldComponent
} from "./chunk-7KL3BVGC.js";
import "./chunk-QXQ6ZSEM.js";
import "./chunk-U2OP6GQG.js";
import "./chunk-3WMHSTNE.js";
import {
  SimpleTableComponent
} from "./chunk-U766LKBZ.js";
import {
  UserPipe
} from "./chunk-LWCMUK7O.js";
import {
  UserSearchFieldComponent
} from "./chunk-GS4XSHM6.js";
import {
  searchStaff
} from "./chunk-4F7MOUVQ.js";
import "./chunk-TJ53G66B.js";
import "./chunk-TFTLLQ6A.js";
import "./chunk-4HQB5JZM.js";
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
import "./chunk-6ANSKEBS.js";
import {
  AuthenticatedImageDirective
} from "./chunk-RXI47NSM.js";
import "./chunk-HHWB3E6W.js";
import "./chunk-RWQCBTQO.js";
import "./chunk-XH3TSDHQ.js";
import {
  SpinnerComponent
} from "./chunk-G5RFRVEH.js";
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
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-MAQGSQ4E.js";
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
  OrganisationService,
  SettingsService,
  StaffUser,
  currentUser,
  getModule,
  getUnixTime,
  themedLogo
} from "./chunk-K4US7MPE.js";
import {
  downloadFile,
  endOfDay,
  format,
  formatDuration,
  jsonToCsv,
  startOfDay
} from "./chunk-D4WGAXOH.js";
import {
  notifyError,
  notifyWarn
} from "./chunk-4DOPOL5G.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-KUSGQA2R.js";
import {
  AsyncPipe,
  CommonModule,
  Component,
  DatePipe,
  Injectable,
  Output,
  Pipe,
  computed,
  inject,
  output,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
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
  ɵɵpureFunction4,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵstoreLet,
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

// apps/concierge/src/app/reports/contact-tracing/get-user.pipe.ts
var USER_LIST = {};
var GetUserPipe = class _GetUserPipe {
  /**
   * Get staff memeber details
   * @param id ID, Email or Staff ID of the user
   */
  transform(id) {
    if (!id)
      return Promise.resolve(null);
    if (!USER_LIST[id]) {
      USER_LIST[id] = searchStaff(id).then((_) => _[0] || new StaffUser({ id, name: id })).catch(() => new StaffUser({ id, name: id }));
    }
    return USER_LIST[id];
  }
  static addUser(user) {
    USER_LIST[user.id] = Promise.resolve(user);
  }
  static {
    this.\u0275fac = function GetUserPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GetUserPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "user", type: _GetUserPipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GetUserPipe, [{
    type: Pipe,
    args: [{
      name: "user"
    }]
  }], null, null);
})();

// apps/concierge/src/app/reports/contact-tracing/contact-tracing-state.service.ts
var ContactTracingStateService = class _ContactTracingStateService {
  constructor() {
    this._org = inject(OrganisationService);
    this._reports = inject(ReportsStateService);
    this._settings = inject(SettingsService);
    this._loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "_loading" }] : (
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
    this._options = signal(
      {
        start: startOfDay(Date.now()),
        end: endOfDay(Date.now())
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._events = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_events" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({ options: this._options(), refresh: this._generate() }),
      defaultValue: [],
      loader: async ({ params: { options } }) => {
        const { start, end, user } = options;
        if (!user)
          return [];
        this._loading.set("Loading contact events...");
        const mod = getModule(this.system_id, "ContactTracing");
        const current_user = user || currentUser();
        GetUserPipe.addUser(current_user);
        if (!this.system_id || !mod) {
          this._loading.set("");
          return [];
        }
        try {
          const list = await mod.execute("close_contacts", [
            current_user.email,
            current_user.username,
            getUnixTime(start),
            getUnixTime(endOfDay(end))
          ]);
          const person = user;
          return list.map((_) => ({
            mac_address: _.mac_address,
            date: _.contact_time * 1e3,
            duration: Math.floor(_.duration / 60) || 0,
            user_id: person.id,
            user: person.name,
            contact_id: _.username,
            distance: 1
          }));
        } catch (err) {
          notifyError(`${err?.msg || JSON.stringify(err)}`);
          return [];
        } finally {
          this._loading.set("");
        }
      }
    }));
    this.events = this._events.value;
    this.options = this._options.asReadonly();
    this.loading = this._loading.asReadonly();
  }
  get system_id() {
    const binding = this._org.binding("contact_tracing");
    const system_id = binding instanceof Object ? binding.id : binding;
    return system_id;
  }
  get time_format() {
    return this._settings.time_format;
  }
  setOptions(options) {
    this._options.set(__spreadValues(__spreadValues({}, this._options()), options));
  }
  generateReport() {
    this._generate.set(Date.now());
  }
  async downloadReport() {
    const { start, end } = this._reports.options();
    const events = this.events();
    const pipe = new GetUserPipe();
    const processed_events = await Promise.all(events.map(async (_) => ({
      "MAC Address": _.mac_address,
      Date: format(_.date, "dd MMM yyyy, " + this.time_format),
      "User Name": _.user,
      "Contact Name": (await pipe.transform(_.contact_id))?.name || (_.contact_id !== "null" ? _.contact_id : null) || _.mac_address,
      Duration: `${Math.floor(_.duration / 60) ? Math.floor(_.duration / 60) + "h " : ""}${Math.floor(_.duration % 60) + "m"}`,
      Distance: _.distance
    })));
    if (!processed_events?.length) {
      return notifyWarn("No events to download.");
    }
    downloadFile(`report+contact-tracing+${format(start, "yyyy-MM-dd")}+${format(end, "yyyy-MM-dd")}.csv`, jsonToCsv(processed_events));
  }
  static {
    this.\u0275fac = function ContactTracingStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ContactTracingStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ContactTracingStateService, factory: _ContactTracingStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContactTracingStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// apps/concierge/src/app/reports/contact-tracing/contact-tracing-options.component.ts
var ContactTracingOptionsComponent = class _ContactTracingOptionsComponent {
  constructor() {
    this._state = inject(ContactTracingStateService);
    this._settings = inject(SettingsService);
    this.printing = output();
    this.download = output();
    this.options = this._state.options;
    this.can_download = computed(
      () => !!this.options()?.user,
      ...ngDevMode ? [{ debugName: "can_download" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.setOptions = (_) => this._state.setOptions(_);
    this.generate = () => this._state.generateReport();
  }
  get week_start() {
    return this._settings.get("app.week_start");
  }
  print() {
    this.printing.emit(true);
    setTimeout(() => {
      window.print();
      this.printing.emit(false);
    }, 300);
  }
  static {
    this.\u0275fac = function ContactTracingOptionsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ContactTracingOptionsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContactTracingOptionsComponent, selectors: [["contact-tracing-options"]], outputs: { printing: "printing", download: "download" }, decls: 14, vars: 7, consts: [["startDate", ""], ["endDate", ""], [1, "bg-base-100", "flex", "w-full", "items-center", "space-x-2", "p-4", "shadow-sm"], [3, "week_start", "from"], [3, "ngModelChange", "ngModel"], ["placeholder", "Search for user to trace...", 1, "w-64", 3, "ngModelChange", "ngModel"], [1, "flex-1"], ["icon", "", "default", "", "ripple", "", "appTooltip", "Download Report", "aria-label", "Download Report", 1, "bg-secondary", "text-secondary-content", "h-12", "w-12", "rounded-sm", 3, "click", "disabled"], ["icon", "", "ripple", "", "appTooltip", "Print Report", "aria-label", "Print Report", 1, "bg-secondary", "text-secondary-content", "h-12", "w-12", "rounded-sm", 3, "click", "disabled"]], template: function ContactTracingOptionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "date-range-field", 3)(2, "input", 4, 0);
        \u0275\u0275listener("ngModelChange", function ContactTracingOptionsComponent_Template_input_ngModelChange_2_listener($event) {
          return $event ? ctx.setOptions({ start: $event }) : "";
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(4, "input", 4, 1);
        \u0275\u0275listener("ngModelChange", function ContactTracingOptionsComponent_Template_input_ngModelChange_4_listener($event) {
          return $event ? ctx.setOptions({ end: $event }) : "";
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "a-user-search-field", 5);
        \u0275\u0275listener("ngModelChange", function ContactTracingOptionsComponent_Template_a_user_search_field_ngModelChange_6_listener($event) {
          return ctx.setOptions({ user: $event });
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275element(7, "div", 6);
        \u0275\u0275elementStart(8, "button", 7);
        \u0275\u0275listener("click", function ContactTracingOptionsComponent_Template_button_click_8_listener() {
          return ctx.download.emit();
        });
        \u0275\u0275elementStart(9, "icon");
        \u0275\u0275text(10, "download");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "button", 8);
        \u0275\u0275listener("click", function ContactTracingOptionsComponent_Template_button_click_11_listener() {
          return ctx.print();
        });
        \u0275\u0275elementStart(12, "icon");
        \u0275\u0275text(13, "print");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("week_start", ctx.week_start)("from", 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.options()?.start);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275property("ngModel", ctx.options()?.end);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275property("ngModel", ctx.options()?.user);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", !ctx.can_download());
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.can_download());
      }
    }, dependencies: [
      DateRangeFieldComponent,
      TooltipDirective,
      IconComponent,
      UserSearchFieldComponent,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel
    ], styles: ["\nbutton[icon][disabled][_ngcontent-%COMP%] {\n  background-color: var(--%NS%neutral) !important;\n}\n/*# sourceMappingURL=contact-tracing-options.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContactTracingOptionsComponent, [{
    type: Component,
    args: [{ selector: "contact-tracing-options", template: `
        <div
            class="bg-base-100 flex w-full items-center space-x-2 p-4 shadow-sm"
        >
            <date-range-field [week_start]="week_start" [from]="0">
                <input
                    #startDate
                    [ngModel]="options()?.start"
                    (ngModelChange)="
                        $event ? setOptions({ start: $event }) : ''
                    "
                />
                <input
                    #endDate
                    [ngModel]="options()?.end"
                    (ngModelChange)="$event ? setOptions({ end: $event }) : ''"
                />
            </date-range-field>
            <a-user-search-field
                class="w-64"
                placeholder="Search for user to trace..."
                [ngModel]="options()?.user"
                (ngModelChange)="setOptions({ user: $event })"
            ></a-user-search-field>
            <div class="flex-1"></div>
            <button
                icon
                default
                ripple
                appTooltip="Download Report"
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!can_download()"
                (click)="download.emit()"
                aria-label="Download Report"
            >
                <icon>download</icon>
            </button>
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!can_download()"
                appTooltip="Print Report"
                (click)="print()"
                aria-label="Print Report"
            >
                <icon>print</icon>
            </button>
        </div>
    `, imports: [
      DateRangeFieldComponent,
      TooltipDirective,
      IconComponent,
      UserSearchFieldComponent,
      FormsModule
    ], styles: ["/* angular:styles/component:css;f815c89bf105c0d6d966cd1e6cbbd2505ea0279590901d96615c079ac8db9b50;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/contact-tracing/contact-tracing-options.component.ts */\nbutton[icon][disabled] {\n  background-color: var(--neutral) !important;\n}\n/*# sourceMappingURL=contact-tracing-options.component.css.map */\n"] }]
  }], null, { printing: [{ type: Output, args: ["printing"] }], download: [{ type: Output, args: ["download"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContactTracingOptionsComponent, { className: "ContactTracingOptionsComponent", filePath: "apps/concierge/src/app/reports/contact-tracing/contact-tracing-options.component.ts", lineNumber: 78 });
})();

// apps/concierge/src/app/reports/contact-tracing/contact-tracing-report.component.ts
var _c0 = (a0) => ({ key: "date", name: "Time of Contact", content: a0, size: "minmax(8.5rem, auto)", sticky: "start" });
var _c1 = (a0) => ({ key: "user_id", name: "Person", content: a0, size: "minmax(8.5rem, auto)" });
var _c2 = (a0) => ({ key: "contact_id", name: "Close Contact", content: a0, size: "minmax(8.5rem, auto)" });
var _c3 = (a0) => ({ key: "duration", name: "Duration", content: a0, size: "minmax(5rem, auto)", align: "end" });
var _c4 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
function ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const user_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r1.email, " ");
  }
}
function ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "span", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Conditional_4_Conditional_3_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const user_r1 = \u0275\u0275readContextLet(0);
    const name_r2 = \u0275\u0275readContextLet(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(name_r2);
    \u0275\u0275advance();
    \u0275\u0275conditional(user_r1?.name && user_r1?.email ? 3 : -1);
  }
}
function ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20)(1, "span", 23);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 24);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"), " ");
  }
}
function ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "user");
    \u0275\u0275pipe(2, "async");
    \u0275\u0275declareLet(3);
    \u0275\u0275conditionalCreate(4, ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Conditional_4_Template, 4, 2, "div", 19)(5, ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Conditional_5_Template, 6, 3, "span", 20);
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    const row_r4 = ctx.row;
    const user_r5 = \u0275\u0275storeLet(\u0275\u0275pipeBind1(2, 3, \u0275\u0275pipeBind1(1, 1, data_r3)));
    \u0275\u0275advance(3);
    const name_r6 = \u0275\u0275storeLet(user_r5?.name || row_r4.mac_address);
    \u0275\u0275advance();
    \u0275\u0275conditional(name_r6 ? 4 : 5);
  }
}
function ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25)(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 26);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r7 = ctx.data;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 2, data_r7, "mediumDate"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 5, data_r7, ctx_r7.time_format), " ");
  }
}
function ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r9 = ctx.data;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r7.formatDuration(data_r9 || 0) || "Less than a minute", " ");
  }
}
function ContactTracingReportComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "placeos-report-metric-guide", 12);
    \u0275\u0275elementStart(1, "div", 13)(2, "div", 14)(3, "h2", 15);
    \u0275\u0275text(4, " Contact Events ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "placeos-report-metric-guide", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 17);
    \u0275\u0275element(7, "simple-table", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_8_Template, 6, 7, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(10, ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_10_Template, 7, 8, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(12, ContactTracingReportComponent_Conditional_9_Conditional_0_ng_template_12_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_template_r10 = \u0275\u0275reference(9);
    const date_template_r11 = \u0275\u0275reference(11);
    const duration_template_r12 = \u0275\u0275reference(13);
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("absolute", true)("items", ctx_r7.metric_guide);
    \u0275\u0275advance(5);
    \u0275\u0275property("items", ctx_r7.table_metric_guide)("inline", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("bordered", false)("wrap", true)("data", ctx_r7.tracing_events())("columns", \u0275\u0275pureFunction4(18, _c4, \u0275\u0275pureFunction1(10, _c0, date_template_r11), \u0275\u0275pureFunction1(12, _c1, user_template_r10), \u0275\u0275pureFunction1(14, _c2, user_template_r10), \u0275\u0275pureFunction1(16, _c3, duration_template_r12)))("sortable", true)("page_size", ctx_r7.printing() ? 0 : 30);
  }
}
function ContactTracingReportComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "p", 28);
    \u0275\u0275text(2, " Select a user from the topbar to begin ");
    \u0275\u0275elementEnd()();
  }
}
function ContactTracingReportComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ContactTracingReportComponent_Conditional_9_Conditional_0_Template, 14, 23)(1, ContactTracingReportComponent_Conditional_9_Conditional_1_Template, 3, 0, "div", 11);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r7.has_user() ? 0 : 1);
  }
}
function ContactTracingReportComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "app-spinner", 29);
    \u0275\u0275elementStart(2, "p", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r7.loading());
  }
}
var METRIC_GUIDE = [
  {
    label: "Contact events",
    description: "Close contacts returned by the ContactTracing module for the selected user and date range."
  },
  {
    label: "Time of contact",
    description: "The contact timestamp returned by the module, displayed in the configured date and time format."
  },
  {
    label: "Person / Close contact",
    description: "The selected user is shown as the person. The close contact is resolved from the returned username when possible, falling back to the identifier."
  },
  {
    label: "Duration",
    description: "The module duration is converted from seconds to whole minutes and displayed as hours and minutes."
  }
];
var TABLE_METRIC_GUIDE = [
  {
    label: "Time of contact",
    description: "Contact time returned by the ContactTracing module, converted from seconds to local milliseconds for display."
  },
  {
    label: "Person",
    description: "The selected report user."
  },
  {
    label: "Close contact",
    description: "Contact username resolved through the user pipe when possible, falling back to the returned identifier or MAC address."
  },
  {
    label: "Duration",
    description: "Contact duration converted to whole minutes, then displayed as hours and minutes."
  }
];
var ContactTracingReportComponent = class _ContactTracingReportComponent {
  constructor() {
    this._state = inject(ContactTracingStateService);
    this._settings = inject(SettingsService);
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metric_guide = METRIC_GUIDE;
    this.table_metric_guide = TABLE_METRIC_GUIDE;
    this.loading = this._state.loading;
    this.options = this._state.options;
    this.has_user = computed(
      () => !!this.options()?.user,
      ...ngDevMode ? [{ debugName: "has_user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tracing_events = this._state.events;
    this.setOptions = (_) => this._state.setOptions(_);
    this.downloadReport = () => this._state.downloadReport();
    this.formatDuration = (d) => formatDuration({ hours: Math.floor(d / 60), minutes: d % 60 });
    this.logo = themedLogo();
  }
  get time_format() {
    return this._settings.time_format;
  }
  static {
    this.\u0275fac = function ContactTracingReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ContactTracingReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContactTracingReportComponent, selectors: [["app-contact-tracing-report"]], decls: 11, vars: 5, consts: [["user_template", ""], ["date_template", ""], ["duration_template", ""], [1, "print:hidden", 3, "printing", "download"], [1, "relative", "h-1/2", "w-full", "flex-1", "overflow-auto", "print:h-auto", "print:overflow-visible"], [1, "w-full"], [1, "bg-base-200", "m-4", "flex", "items-center", "overflow-hidden", "rounded-sm", "p-4"], ["alt", "", "auth", "", 1, "h-12", 3, "source"], [1, "flex-1"], [1, "px-2", "text-2xl", "font-medium"], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-2", "p-8"], [1, "screen-only", "flex", "flex-col", "items-center", "justify-center", "space-y-2", "p-8"], [3, "absolute", "items"], [1, "border-base-200", "mx-auto", "my-2", "w-5xl", "max-w-[calc(100%-2rem)]", "rounded-lg", "border"], [1, "border-base-200", "flex", "items-center", "justify-between", "border-b", "px-4"], [1, "py-2", "text-xl", "font-medium"], ["title", "Table column calculations", 3, "items", "inline"], [1, "overflow-x-auto"], ["empty_message", "No contact tracing events for selected period", 1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size"], [1, "flex", "min-w-0", "flex-wrap", "items-baseline", "gap-x-2", "px-3"], [1, "px-3", "opacity-50"], [1, "min-w-0", "wrap-break-word"], [1, "min-w-0", "text-xs", "wrap-break-word", "opacity-60"], ["aria-hidden", "true"], [1, "sr-only"], [1, "flex", "min-w-0", "flex-wrap", "items-baseline", "gap-x-2", "px-3", "tabular-nums"], [1, "whitespace-nowrap"], [1, "min-w-0", "px-3", "wrap-break-word"], [1, "opacity-70"], [3, "diameter"]], template: function ContactTracingReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "contact-tracing-options", 3);
        \u0275\u0275listener("printing", function ContactTracingReportComponent_Template_contact_tracing_options_printing_0_listener($event) {
          return ctx.printing.set($event);
        })("download", function ContactTracingReportComponent_Template_contact_tracing_options_download_0_listener() {
          return ctx.downloadReport();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "div", 4)(2, "div", 5)(3, "div", 6);
        \u0275\u0275element(4, "img", 7)(5, "div", 8);
        \u0275\u0275elementStart(6, "h2", 9);
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(9, ContactTracingReportComponent_Conditional_9_Template, 2, 1)(10, ContactTracingReportComponent_Conditional_10_Template, 4, 2, "div", 10);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("source", ctx.logo());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 3, "APP.CONCIERGE.REPORTS_CONTACTS_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 9 : 10);
      }
    }, dependencies: [
      CommonModule,
      ContactTracingOptionsComponent,
      SpinnerComponent,
      SimpleTableComponent,
      AuthenticatedImageDirective,
      ReportMetricGuideComponent,
      AsyncPipe,
      DatePipe,
      UserPipe,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n}\n/*# sourceMappingURL=contact-tracing-report.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContactTracingReportComponent, [{
    type: Component,
    args: [{ selector: "app-contact-tracing-report", template: `
        <contact-tracing-options
            (printing)="printing.set($event)"
            (download)="downloadReport()"
            class="print:hidden"
        />
        <div
            class="relative h-1/2 w-full flex-1 overflow-auto print:h-auto print:overflow-visible"
        >
            <div class="w-full">
                <div
                    class="bg-base-200 m-4 flex items-center overflow-hidden rounded-sm p-4"
                >
                    <img alt="" auth class="h-12" [source]="logo()" />
                    <div class="flex-1"></div>
                    <h2 class="px-2 text-2xl font-medium">
                        {{
                            'APP.CONCIERGE.REPORTS_CONTACTS_HEADER' | translate
                        }}
                    </h2>
                </div>
            </div>
            @if (!loading()) {
                @if (has_user()) {
                    <placeos-report-metric-guide
                        [absolute]="true"
                        [items]="metric_guide"
                    />
                    <div
                        class="border-base-200 mx-auto my-2 w-5xl max-w-[calc(100%-2rem)] rounded-lg border"
                    >
                        <div
                            class="border-base-200 flex items-center justify-between border-b px-4"
                        >
                            <h2 class="py-2 text-xl font-medium">
                                Contact Events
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
                                [data]="tracing_events()"
                                [columns]="[
                                    {
                                        key: 'date',
                                        name: 'Time of Contact',
                                        content: date_template,
                                        size: 'minmax(8.5rem, auto)',
                                        sticky: 'start',
                                    },
                                    {
                                        key: 'user_id',
                                        name: 'Person',
                                        content: user_template,
                                        size: 'minmax(8.5rem, auto)',
                                    },
                                    {
                                        key: 'contact_id',
                                        name: 'Close Contact',
                                        content: user_template,
                                        size: 'minmax(8.5rem, auto)',
                                    },
                                    {
                                        key: 'duration',
                                        name: 'Duration',
                                        content: duration_template,
                                        size: 'minmax(5rem, auto)',
                                        align: 'end',
                                    },
                                ]"
                                [sortable]="true"
                                [page_size]="printing() ? 0 : 30"
                                empty_message="No contact tracing events for selected period"
                            ></simple-table>
                        </div>
                        <!-- Name, then email. The email goes onto a second line when the column is narrow. Falls back to the MAC address. -->
                        <ng-template
                            #user_template
                            let-data="data"
                            let-row="row"
                        >
                            @let user = data | user | async;
                            @let name = user?.name || row.mac_address;
                            @if (name) {
                                <div
                                    class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3"
                                >
                                    <span class="min-w-0 wrap-break-word">{{
                                        name
                                    }}</span>
                                    @if (user?.name && user?.email) {
                                        <span
                                            class="min-w-0 text-xs wrap-break-word opacity-60"
                                        >
                                            {{ user.email }}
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
                        <!-- Date and time go onto two lines when the column is narrow -->
                        <ng-template #date_template let-data="data">
                            <span
                                class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 tabular-nums"
                            >
                                <span class="whitespace-nowrap">
                                    {{ data | date: 'mediumDate' }}
                                </span>
                                <span class="whitespace-nowrap">
                                    {{ data | date: time_format }}
                                </span>
                            </span>
                        </ng-template>
                        <ng-template #duration_template let-data="data">
                            <span class="min-w-0 px-3 wrap-break-word">
                                {{
                                    formatDuration(data || 0) ||
                                        'Less than a minute'
                                }}
                            </span>
                        </ng-template>
                    </div>
                } @else {
                    <div
                        class="screen-only flex flex-col items-center justify-center space-y-2 p-8"
                    >
                        <p class="opacity-70">
                            Select a user from the topbar to begin
                        </p>
                    </div>
                }
            } @else {
                <div
                    class="flex flex-col items-center justify-center space-y-2 p-8"
                >
                    <app-spinner [diameter]="32"></app-spinner>
                    <p class="opacity-70">{{ loading() }}</p>
                </div>
            }
        </div>
    `, imports: [
      CommonModule,
      ContactTracingOptionsComponent,
      SpinnerComponent,
      UserPipe,
      SimpleTableComponent,
      AuthenticatedImageDirective,
      TranslatePipe,
      ReportMetricGuideComponent
    ], styles: ["/* angular:styles/component:css;b5ddbd83b4b573db467eee0aab1ad053104c11d8d0d5679573f22afeb56e112e;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/contact-tracing/contact-tracing-report.component.ts */\n:host {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n}\n/*# sourceMappingURL=contact-tracing-report.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContactTracingReportComponent, { className: "ContactTracingReportComponent", filePath: "apps/concierge/src/app/reports/contact-tracing/contact-tracing-report.component.ts", lineNumber: 242 });
})();
export {
  ContactTracingReportComponent
};
//# debugId=50aca182-34e3-5b4f-b2a4-7b99c121c744
//# sourceMappingURL=contact-tracing-report.component-WR2PY3YC.js.map
