import {
  DurationPipe
} from "./chunk-ANDPNSAV.js";
import {
  reportBookingStatus,
  reportEventStatus,
  reportStatusColor
} from "./chunk-UBUCU52G.js";
import {
  DateRangeFieldComponent
} from "./chunk-7XRAR2GH.js";
import {
  SimpleTableComponent
} from "./chunk-6E2T3VPN.js";
import {
  UserSearchFieldComponent
} from "./chunk-IBTMRYGL.js";
import "./chunk-QSA2WQ4A.js";
import "./chunk-M5PBHMII.js";
import "./chunk-CKDV7OAK.js";
import {
  isParkingBlockout
} from "./chunk-BZSFNHUY.js";
import {
  queryAllEvents
} from "./chunk-GI5SXGMR.js";
import "./chunk-ULNBRBKX.js";
import "./chunk-Q6K6S23W.js";
import "./chunk-VH4HRHAM.js";
import "./chunk-IRN67ENA.js";
import {
  queryAllBookings
} from "./chunk-FSABRLOP.js";
import "./chunk-L6A3JCGK.js";
import "./chunk-TJCZCHC5.js";
import "./chunk-YABIPFVH.js";
import {
  AuthenticatedImageDirective
} from "./chunk-W6ENMCOV.js";
import "./chunk-3VJSN3KO.js";
import "./chunk-467GCFT6.js";
import "./chunk-5TFBK6RO.js";
import {
  SpinnerComponent
} from "./chunk-WEBZDLP2.js";
import "./chunk-QS6MGFXB.js";
import {
  TooltipDirective
} from "./chunk-GIHID2XY.js";
import "./chunk-6BFWM5FM.js";
import "./chunk-EKBVF44Y.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-4VQ5S3SC.js";
import "./chunk-VVI5VARX.js";
import "./chunk-YRIFQADD.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-MGUL37CD.js";
import "./chunk-OXPYBXRQ.js";
import "./chunk-JRANQWHP.js";
import "./chunk-RH7UEB5Q.js";
import "./chunk-2WIM6TUU.js";
import {
  TranslatePipe
} from "./chunk-XZHWZ5AD.js";
import {
  IconComponent
} from "./chunk-W75DQ2VM.js";
import "./chunk-JQZITA7V.js";
import {
  OrganisationService,
  SettingsService,
  getUnixTime,
  themedLogo
} from "./chunk-24LQI6R2.js";
import {
  downloadFile,
  endOfDay,
  format,
  i18n,
  jsonToCsv,
  startOfDay
} from "./chunk-YGTZBFG7.js";
import {
  notifyError
} from "./chunk-AZOBHBFL.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-7A6ZF5LY.js";
import {
  Component,
  DatePipe,
  Injectable,
  computed,
  inject,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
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
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction7,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-DADP5DOX.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/reports/user/user-report.service.ts
var TYPE_NAMES = {
  desk: "RESOURCE.DESK",
  parking: "RESOURCE.PARKING",
  locker: "RESOURCE.LOCKER",
  room: "RESOURCE.ROOM"
};
var BOOKING_TYPES = ["desk", "parking", "locker"];
var UserReportService = class _UserReportService {
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._options = signal(
      {
        start: startOfDay(Date.now()).valueOf(),
        end: endOfDay(Date.now()).valueOf(),
        user: null
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._params = computed(() => {
      const { start, end, user } = this._options();
      const zone = this._settings.get("app.use_region") ? this._org.active_region()?.id : this._org.active_building()?.id;
      return { start, end, email: user?.email, zone };
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: (a, b) => a.start === b.start && a.end === b.end && a.email === b.email && a.zone === b.zone }));
    this._rows = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_rows" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._params(),
      defaultValue: [],
      loader: async ({ params: { start, end, email, zone }, abortSignal }) => {
        const signal2 = abortSignal;
        if (!email || !zone)
          return [];
        const period = {
          period_start: getUnixTime(startOfDay(start)),
          period_end: getUnixTime(endOfDay(end))
        };
        const [events, ...booking_lists] = await Promise.all([
          // Tell the user when the room events are too many to load
          queryAllEvents(__spreadProps(__spreadValues({}, period), {
            zone_ids: zone,
            include_cancelled: true,
            limit: 200
          }), { signal: signal2 }).catch(() => {
            if (!signal2.aborted)
              notifyError(i18n("COMMON.LOAD_ERROR"));
            return [];
          }),
          ...BOOKING_TYPES.map((type) => queryAllBookings(__spreadProps(__spreadValues({}, period), {
            type,
            zones: zone,
            email,
            include_deleted: true,
            include_checked_out: true,
            limit: 200
          }), { signal: signal2 }))
        ]);
        const host = email.toLowerCase();
        return [
          // Staff make bay blockouts in their own name. They are not use.
          ...booking_lists.flat().filter((_) => !isParkingBlockout(_)).map((_) => this._bookingRow(_)),
          ...events.filter((event) => [event.extension_data?.host_override, event.host].some((_) => _?.toLowerCase() === host)).map((_) => this._eventRow(_))
        ].sort((a, b) => a.date - b.date);
      }
    }));
    this.options = this._options.asReadonly();
    this.loading = this._rows.isLoading;
    this.rows = computed(
      () => this._rows.value().map((row) => __spreadProps(__spreadValues({}, row), {
        type_name: i18n(TYPE_NAMES[row.type]),
        checked_in: row.checked_in && i18n(row.checked_in)
      })),
      ...ngDevMode ? [{ debugName: "rows" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.counts = computed(
      () => {
        const counts = {
          desk: 0,
          parking: 0,
          locker: 0,
          room: 0
        };
        for (const row of this.rows())
          counts[row.type] += 1;
        return counts;
      },
      ...ngDevMode ? [{ debugName: "counts" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  setOptions(options) {
    this._options.update((current) => __spreadValues(__spreadValues({}, current), options));
  }
  downloadReport() {
    const { start, end, user } = this._options();
    const rows = this.rows();
    if (!user || !rows.length)
      return;
    downloadFile(`report+user+${user.email}+${format(start, "yyyy-MM-dd")}+${format(end, "yyyy-MM-dd")}.csv`, jsonToCsv(rows.map((row) => ({
      type: row.type_name,
      name: row.name,
      location: row.location,
      date: format(row.date, "yyyy-MM-dd HH:mm"),
      duration: row.duration,
      all_day: row.all_day,
      checked_in: row.checked_in,
      status: row.status
    }))));
  }
  _bookingRow(booking) {
    const type = booking.booking_type;
    return {
      type,
      name: booking.asset_name || booking.extension_data?.asset_name || booking.description || booking.asset_id,
      location: this._org.locationWithID(booking.zones).label,
      date: booking.date,
      duration: booking.duration,
      all_day: booking.is_all_day,
      checked_in: booking.checked_in ? "COMMON.YES" : "COMMON.NO",
      status: reportBookingStatus(booking)
    };
  }
  _eventRow(event) {
    return {
      type: "room",
      name: event.system?.display_name || event.system?.name || "",
      location: this._org.locationWithID([...event.system?.zones || []]).label,
      date: event.date,
      duration: event.duration,
      all_day: event.is_all_day,
      // Room events have no check-in state
      checked_in: "",
      status: reportEventStatus(event)
    };
  }
  static {
    this.\u0275fac = function UserReportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserReportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserReportService, factory: _UserReportService.\u0275fac });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserReportService, [{
    type: Injectable
  }], null, null);
})();

// apps/concierge/src/app/reports/user/user-report.component.ts
var _c0 = (a0) => ({ key: "type_name", name: a0, size: "7rem", sticky: "start" });
var _c1 = (a0) => ({ key: "name", name: a0, size: "minmax(7rem, auto)", sticky: "start" });
var _c2 = (a0) => ({ key: "location", name: a0, size: "minmax(6rem, auto)" });
var _c3 = (a0, a1) => ({ key: "date", name: a0, content: a1, size: "minmax(7rem, auto)" });
var _c4 = (a0, a1) => ({ key: "duration", name: a0, content: a1, size: "minmax(5rem, auto)", align: "end" });
var _c5 = (a0) => ({ key: "checked_in", name: a0, size: "minmax(5rem, auto)" });
var _c6 = (a0, a1) => ({ key: "status", name: a0, content: a1, size: "minmax(6rem, auto)" });
var _c7 = (a0, a1, a2, a3, a4, a5, a6) => [a0, a1, a2, a3, a4, a5, a6];
var _forTrack0 = ($index, $item) => $item.name;
function UserReportComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 18);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r1 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", user_r1.name, " (", user_r1.email, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(4, 4, ctx_r1.options().start, "mediumDate"), " \u2013 ", \u0275\u0275pipeBind2(5, 7, ctx_r1.options().end, "mediumDate"), " ");
  }
}
function UserReportComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "app-spinner", 19);
    \u0275\u0275elementStart(2, "p", 20);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "APP.CONCIERGE.REPORTS_LOADING"), " ");
  }
}
function UserReportComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "p", 20);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "APP.CONCIERGE.REPORTS_USER_EMPTY"), " ");
  }
}
function UserReportComponent_Conditional_29_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "h3", 26);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const total_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, total_r3.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(total_r3.count);
  }
}
function UserReportComponent_Conditional_29_ng_template_14_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().row;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, row_r4.date, ctx_r1.time_format), " ");
  }
}
function UserReportComponent_Conditional_29_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28)(1, "span", 29);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, UserReportComponent_Conditional_29_ng_template_14_Conditional_4_Template, 3, 4, "span", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.row;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 2, row_r4.date, row_r4.all_day ? "mediumDate" : "MMM d, y"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!row_r4.all_day ? 4 : -1);
  }
}
function UserReportComponent_Conditional_29_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "duration");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r5.all_day ? \u0275\u0275pipeBind1(2, 1, "COMMON.ALL_DAY") : \u0275\u0275pipeBind2(3, 3, row_r5.duration, true), " ");
  }
}
function UserReportComponent_Conditional_29_ng_template_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "span", 33);
    \u0275\u0275element(2, "span", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r6 = \u0275\u0275nextContext().data;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%chip", ctx_r1.statusColor(data_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", data_r6, " ");
  }
}
function UserReportComponent_Conditional_29_ng_template_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32)(1, "span", 35);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 36);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"), " ");
  }
}
function UserReportComponent_Conditional_29_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, UserReportComponent_Conditional_29_ng_template_18_Conditional_0_Template, 4, 3, "div", 31)(1, UserReportComponent_Conditional_29_ng_template_18_Conditional_1_Template, 6, 3, "span", 32);
  }
  if (rf & 2) {
    const data_r6 = ctx.data;
    \u0275\u0275conditional(data_r6 ? 0 : 1);
  }
}
function UserReportComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, UserReportComponent_Conditional_29_For_2_Template, 6, 4, "div", 22, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 23)(4, "div", 24);
    \u0275\u0275element(5, "simple-table", 25);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, UserReportComponent_Conditional_29_ng_template_14_Template, 5, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(16, UserReportComponent_Conditional_29_ng_template_16_Template, 4, 6, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(18, UserReportComponent_Conditional_29_ng_template_18_Template, 2, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const date_template_r7 = \u0275\u0275reference(15);
    const duration_template_r8 = \u0275\u0275reference(17);
    const status_template_r9 = \u0275\u0275reference(19);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.totals());
    \u0275\u0275advance(4);
    \u0275\u0275property("bordered", false)("wrap", true)("data", ctx_r1.rows())("columns", \u0275\u0275pureFunction7(40, _c7, \u0275\u0275pureFunction1(23, _c0, \u0275\u0275pipeBind1(6, 7, "COMMON.TYPE")), \u0275\u0275pureFunction1(25, _c1, \u0275\u0275pipeBind1(7, 9, "FORM.NAME")), \u0275\u0275pureFunction1(27, _c2, \u0275\u0275pipeBind1(8, 11, "COMMON.LOCATION")), \u0275\u0275pureFunction2(29, _c3, \u0275\u0275pipeBind1(9, 13, "FORM.DATE"), date_template_r7), \u0275\u0275pureFunction2(32, _c4, \u0275\u0275pipeBind1(10, 15, "FORM.DURATION"), duration_template_r8), \u0275\u0275pureFunction1(35, _c5, \u0275\u0275pipeBind1(11, 17, "COMMON.CHECKED_IN")), \u0275\u0275pureFunction2(37, _c6, \u0275\u0275pipeBind1(12, 19, "COMMON.STATUS"), status_template_r9)))("sortable", true)("page_size", ctx_r1.printing() ? 0 : 20)("empty_message", \u0275\u0275pipeBind1(13, 21, "APP.CONCIERGE.REPORTS_DAILY_EMPTY"));
  }
}
var UserReportComponent = class _UserReportComponent {
  constructor() {
    this._state = inject(UserReportService);
    this._settings = inject(SettingsService);
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = this._state.options;
    this.loading = this._state.loading;
    this.rows = this._state.rows;
    this.totals = computed(
      () => {
        const counts = this._state.counts();
        return [
          {
            name: "APP.CONCIERGE.REPORTS_TOTAL_BOOKINGS",
            count: this.rows().length
          },
          { name: "RESOURCE.DESKS", count: counts.desk },
          { name: "RESOURCE.PARKING", count: counts.parking },
          { name: "RESOURCE.LOCKERS", count: counts.locker },
          { name: "RESOURCE.ROOMS", count: counts.room }
        ];
      },
      ...ngDevMode ? [{ debugName: "totals" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logo = themedLogo();
    this.setOptions = (options) => this._state.setOptions(options);
    this.downloadReport = () => this._state.downloadReport();
    this.setStartDate = (date) => this._state.setOptions({ start: startOfDay(date).valueOf() });
    this.setEndDate = (date) => this._state.setOptions({ end: endOfDay(date).valueOf() });
    this.statusColor = reportStatusColor;
  }
  get week_start() {
    return this._settings.get("app.week_start");
  }
  get time_format() {
    return this._settings.time_format;
  }
  print() {
    this.printing.set(true);
    setTimeout(() => {
      window.print();
      this.printing.set(false);
    }, 300);
  }
  static {
    this.\u0275fac = function UserReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserReportComponent, selectors: [["", "user-report", ""]], features: [\u0275\u0275ProvidersFeature([UserReportService])], decls: 30, vars: 25, consts: [["startDate", ""], ["endDate", ""], ["date_template", ""], ["duration_template", ""], ["status_template", ""], [1, "border-base-200", "bg-base-100", "z-20", "flex", "h-20", "w-full", "items-center", "space-x-2", "border-b", "p-4", "print:hidden"], [1, "h-12", "w-64", 3, "ngModelChange", "ngModel"], [3, "week_start", "from"], [3, "ngModelChange", "ngModel"], [1, "flex-1"], ["icon", "", "ripple", "", 1, "bg-secondary", "text-secondary-content", "h-12", "w-12", "rounded-sm", 3, "click", "disabled", "appTooltip"], [1, "relative", "h-1/2", "w-full", "flex-1", "overflow-auto", "print:h-auto", "print:overflow-visible"], [1, "bg-base-200", "m-4", "flex", "items-center", "rounded-sm", "p-4"], ["alt", "", "auth", "", 1, "h-12", 3, "source"], [1, "px-2", "text-right"], [1, "text-2xl", "font-medium"], [1, "flex", "h-full", "w-full", "flex-col", "items-center", "p-8"], [1, "screen-only", "flex", "h-full", "w-full", "flex-col", "items-center", "p-8"], [1, "text-sm", "opacity-70"], [1, "mb-4", 3, "diameter"], [1, "opacity-70"], [1, "border-base-200", "bg-base-100", "m-4", "flex", "items-center", "justify-center", "space-x-2", "rounded-sm", "border", "p-4"], [1, "flex", "flex-1", "flex-col", "items-center"], [1, "border-base-200", "bg-base-100", "m-4", "overflow-hidden", "rounded-sm", "border"], [1, "overflow-x-auto"], [1, "text-sm", 3, "bordered", "wrap", "data", "columns", "sortable", "page_size", "empty_message"], [1, "text-sm"], [1, "text-2xl"], [1, "flex", "min-w-0", "flex-wrap", "items-baseline", "gap-x-2", "px-3", "tabular-nums"], [1, "whitespace-nowrap"], [1, "min-w-0", "px-3", "wrap-break-word"], [1, "px-2"], [1, "px-3", "opacity-50"], ["status-chip", "", 1, "capitalize"], ["dot", "", "aria-hidden", "true"], ["aria-hidden", "true"], [1, "sr-only"]], template: function UserReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 5)(1, "a-user-search-field", 6);
        \u0275\u0275listener("ngModelChange", function UserReportComponent_Template_a_user_search_field_ngModelChange_1_listener($event) {
          return ctx.setOptions({ user: $event || null });
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(2, "date-range-field", 7)(3, "input", 8, 0);
        \u0275\u0275listener("ngModelChange", function UserReportComponent_Template_input_ngModelChange_3_listener($event) {
          return $event ? ctx.setStartDate($event) : "";
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(5, "input", 8, 1);
        \u0275\u0275listener("ngModelChange", function UserReportComponent_Template_input_ngModelChange_5_listener($event) {
          return $event ? ctx.setEndDate($event) : "";
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275element(7, "div", 9);
        \u0275\u0275elementStart(8, "button", 10);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275listener("click", function UserReportComponent_Template_button_click_8_listener() {
          return ctx.downloadReport();
        });
        \u0275\u0275elementStart(11, "icon");
        \u0275\u0275text(12, "download");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "button", 10);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275listener("click", function UserReportComponent_Template_button_click_13_listener() {
          return ctx.print();
        });
        \u0275\u0275elementStart(16, "icon");
        \u0275\u0275text(17, "print");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(18, "div", 11)(19, "div", 12);
        \u0275\u0275element(20, "img", 13)(21, "div", 9);
        \u0275\u0275elementStart(22, "div", 14)(23, "h2", 15);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(26, UserReportComponent_Conditional_26_Template, 6, 10);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(27, UserReportComponent_Conditional_27_Template, 5, 4, "div", 16)(28, UserReportComponent_Conditional_28_Template, 4, 3, "div", 17)(29, UserReportComponent_Conditional_29_Template, 20, 48);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_18_0;
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.options().user);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275property("week_start", ctx.week_start)("from", 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.options().start);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275property("ngModel", ctx.options().end);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.rows().length)("appTooltip", \u0275\u0275pipeBind1(9, 15, "APP.CONCIERGE.REPORTS_DOWNLOAD"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 17, "APP.CONCIERGE.REPORTS_DOWNLOAD"));
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", !ctx.rows().length)("appTooltip", \u0275\u0275pipeBind1(14, 19, "APP.CONCIERGE.REPORTS_PRINT"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(15, 21, "APP.CONCIERGE.REPORTS_PRINT"));
        \u0275\u0275advance(7);
        \u0275\u0275property("source", ctx.logo());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 23, "APP.CONCIERGE.REPORTS_USER_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_18_0 = ctx.options().user) ? 26 : -1, tmp_18_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 27 : !ctx.options().user ? 28 : 29);
      }
    }, dependencies: [
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      SpinnerComponent,
      TooltipDirective,
      AuthenticatedImageDirective,
      IconComponent,
      SimpleTableComponent,
      DateRangeFieldComponent,
      UserSearchFieldComponent,
      DatePipe,
      DurationPipe,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\nbutton[icon][disabled][_ngcontent-%COMP%] {\n  background-color: var(--%NS%neutral) !important;\n}\n/*# sourceMappingURL=user-report.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserReportComponent, [{
    type: Component,
    args: [{ selector: "[user-report]", template: `
        <div
            class="border-base-200 bg-base-100 z-20 flex h-20 w-full items-center space-x-2 border-b p-4 print:hidden"
        >
            <a-user-search-field
                class="h-12 w-64"
                [ngModel]="options().user"
                (ngModelChange)="setOptions({ user: $event || null })"
            ></a-user-search-field>
            <date-range-field [week_start]="week_start" [from]="0">
                <input
                    #startDate
                    [ngModel]="options().start"
                    (ngModelChange)="$event ? setStartDate($event) : ''"
                />
                <input
                    #endDate
                    [ngModel]="options().end"
                    (ngModelChange)="$event ? setEndDate($event) : ''"
                />
            </date-range-field>
            <div class="flex-1"></div>
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!rows().length"
                [appTooltip]="'APP.CONCIERGE.REPORTS_DOWNLOAD' | translate"
                (click)="downloadReport()"
                [attr.aria-label]="'APP.CONCIERGE.REPORTS_DOWNLOAD' | translate"
            >
                <icon>download</icon>
            </button>
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!rows().length"
                [appTooltip]="'APP.CONCIERGE.REPORTS_PRINT' | translate"
                (click)="print()"
                [attr.aria-label]="'APP.CONCIERGE.REPORTS_PRINT' | translate"
            >
                <icon>print</icon>
            </button>
        </div>
        <div
            class="relative h-1/2 w-full flex-1 overflow-auto print:h-auto print:overflow-visible"
        >
            <div class="bg-base-200 m-4 flex items-center rounded-sm p-4">
                <img alt="" auth class="h-12" [source]="logo()" />
                <div class="flex-1"></div>
                <div class="px-2 text-right">
                    <h2 class="text-2xl font-medium">
                        {{ 'APP.CONCIERGE.REPORTS_USER_HEADER' | translate }}
                    </h2>
                    @if (options().user; as user) {
                        <p class="text-sm opacity-70">
                            {{ user.name }} ({{ user.email }})
                        </p>
                        <p class="text-sm opacity-70">
                            {{ options().start | date: 'mediumDate' }} &ndash;
                            {{ options().end | date: 'mediumDate' }}
                        </p>
                    }
                </div>
            </div>
            @if (loading()) {
                <div class="flex h-full w-full flex-col items-center p-8">
                    <app-spinner [diameter]="32" class="mb-4"></app-spinner>
                    <p class="opacity-70">
                        {{ 'APP.CONCIERGE.REPORTS_LOADING' | translate }}
                    </p>
                </div>
            } @else if (!options().user) {
                <div
                    class="screen-only flex h-full w-full flex-col items-center p-8"
                >
                    <p class="opacity-70">
                        {{ 'APP.CONCIERGE.REPORTS_USER_EMPTY' | translate }}
                    </p>
                </div>
            } @else {
                <div
                    class="border-base-200 bg-base-100 m-4 flex items-center justify-center space-x-2 rounded-sm border p-4"
                >
                    @for (total of totals(); track total.name) {
                        <div class="flex flex-1 flex-col items-center">
                            <h3 class="text-sm">
                                {{ total.name | translate }}
                            </h3>
                            <p class="text-2xl">{{ total.count }}</p>
                        </div>
                    }
                </div>
                <div
                    class="border-base-200 bg-base-100 m-4 overflow-hidden rounded-sm border"
                >
                    <!-- The card border frames the table. Wide tables scroll here.
                         The Type column has a fixed width: the pinned Name column starts at its edge. -->
                    <div class="overflow-x-auto">
                        <simple-table
                            class="text-sm"
                            [bordered]="false"
                            [wrap]="true"
                            [data]="rows()"
                            [columns]="[
                                {
                                    key: 'type_name',
                                    name: 'COMMON.TYPE' | translate,
                                    size: '7rem',
                                    sticky: 'start',
                                },
                                {
                                    key: 'name',
                                    name: 'FORM.NAME' | translate,
                                    size: 'minmax(7rem, auto)',
                                    sticky: 'start',
                                },
                                {
                                    key: 'location',
                                    name: 'COMMON.LOCATION' | translate,
                                    size: 'minmax(6rem, auto)',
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
                                    size: 'minmax(5rem, auto)',
                                    align: 'end',
                                },
                                {
                                    key: 'checked_in',
                                    name: 'COMMON.CHECKED_IN' | translate,
                                    size: 'minmax(5rem, auto)',
                                },
                                {
                                    key: 'status',
                                    name: 'COMMON.STATUS' | translate,
                                    content: status_template,
                                    size: 'minmax(6rem, auto)',
                                },
                            ]"
                            [sortable]="true"
                            [page_size]="printing() ? 0 : 20"
                            [empty_message]="
                                'APP.CONCIERGE.REPORTS_DAILY_EMPTY' | translate
                            "
                        ></simple-table>
                    </div>
                    <!-- Date and time go onto two lines when the column is narrow -->
                    <ng-template #date_template let-row="row">
                        <span
                            class="flex min-w-0 flex-wrap items-baseline gap-x-2 px-3 tabular-nums"
                        >
                            <span class="whitespace-nowrap">
                                {{
                                    row.date
                                        | date
                                            : (row.all_day
                                                  ? 'mediumDate'
                                                  : 'MMM d, y')
                                }}
                            </span>
                            @if (!row.all_day) {
                                <span class="whitespace-nowrap">
                                    {{ row.date | date: time_format }}
                                </span>
                            }
                        </span>
                    </ng-template>
                    <ng-template #duration_template let-row="row">
                        <span class="min-w-0 px-3 wrap-break-word">
                            {{
                                row.all_day
                                    ? ('COMMON.ALL_DAY' | translate)
                                    : (row.duration | duration: true)
                            }}
                        </span>
                    </ng-template>
                    <ng-template #status_template let-data="data">
                        @if (data) {
                            <div class="px-2">
                                <span
                                    status-chip
                                    class="capitalize"
                                    [style.--chip]="statusColor(data)"
                                >
                                    <span dot aria-hidden="true"></span>
                                    {{ data }}
                                </span>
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
                </div>
            }
        </div>
    `, providers: [UserReportService], imports: [
      DatePipe,
      FormsModule,
      SpinnerComponent,
      TooltipDirective,
      AuthenticatedImageDirective,
      DurationPipe,
      IconComponent,
      SimpleTableComponent,
      TranslatePipe,
      DateRangeFieldComponent,
      UserSearchFieldComponent
    ], styles: ["/* angular:styles/component:css;3c811c74d433396486d6ba5cbbae385af38d7c72fc236eb6dc7fe20c2c70b1da;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/user/user-report.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\nbutton[icon][disabled] {\n  background-color: var(--neutral) !important;\n}\n/*# sourceMappingURL=user-report.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserReportComponent, { className: "UserReportComponent", filePath: "apps/concierge/src/app/reports/user/user-report.component.ts", lineNumber: 266 });
})();
export {
  UserReportComponent
};
//# debugId=e56a699f-e8d8-5b39-9103-702b6851a5e7
//# sourceMappingURL=user-report.component-ZKHY7RS4.js.map
