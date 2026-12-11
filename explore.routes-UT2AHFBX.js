import {
  AssetStateService,
  AutocompleteComponent,
  AutocompleteTriggerDirective,
  BookingFormService,
  CalendarService,
  DurationFieldComponent,
  MapViewer,
  PaymentsService,
  UserSearchFieldComponent,
  assignedDeskBuilding,
  bookingLineItems,
  cateringLineItems,
  deskFromAsset,
  eventSpaceIds,
  findEventClashes,
  fittedMapHeight,
  generateCalendarFileLink,
  generateGoogleCalendarLink,
  generateMicrosoftCalendarLink,
  getMapDetails,
  newBookingFromCalendarEvent,
  openRecurringClashModal,
  provideValueAccessor,
  queryDeskAssets,
  queryDeskAssetsInZone,
  queryParkingSpacesForZones,
  queryParkingUsers,
  querySpaceAvailability,
  removeEvent,
  saveEvent,
  searchStaff,
  searchStaffByEmailPrefix,
  showStaff
} from "./chunk-UQQBYYHG.js";
import {
  DialogCloseDirective
} from "./chunk-HVX5D2C2.js";
import {
  generateQRCode
} from "./chunk-UJSIUO42.js";
import {
  validateAssetRequestsForResource
} from "./chunk-HNT33DE7.js";
import {
  OptionComponent,
  SelectComponent
} from "./chunk-DT6PQTD5.js";
import "./chunk-S2ESFDHZ.js";
import {
  SpinnerComponent
} from "./chunk-S4CDLMFQ.js";
import {
  AuthenticatedImageDirective,
  setAuthCookie
} from "./chunk-QA25LG2I.js";
import {
  TooltipDirective
} from "./chunk-DEZ4IJWI.js";
import {
  CustomTooltipComponent
} from "./chunk-E5E4OKS5.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-VJE52FY3.js";
import "./chunk-GTFL6VP5.js";
import {
  hasMap3D
} from "./chunk-QKKOD4PD.js";
import {
  FormFieldComponent
} from "./chunk-SI5CUHE5.js";
import {
  SpacePipe,
  requestSpacesForZone
} from "./chunk-DQ3CBLCX.js";
import {
  setHours
} from "./chunk-DX3F3QD2.js";
import {
  createBookingsForEvent,
  queryAllBookings,
  queryBookings,
  queryResourceAvailability,
  removeBooking,
  saveBooking,
  showGuest
} from "./chunk-LNV2BHVD.js";
import "./chunk-FX3TXP4L.js";
import {
  VirtualKeyboardComponent
} from "./chunk-V2QTITV4.js";
import {
  DIALOG_DATA,
  Dialog,
  DialogRef
} from "./chunk-KXSNXR6S.js";
import {
  CdkTrapFocus
} from "./chunk-CGDSUKLZ.js";
import "./chunk-IYUSIY4L.js";
import {
  TranslatePipe
} from "./chunk-3WN7B3SE.js";
import {
  FormField,
  disabled,
  form,
  required,
  validate
} from "./chunk-FUNK6F7N.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  FormsModule,
  NgControl,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  ReactiveFormsModule
} from "./chunk-ABQJO2C3.js";
import {
  AssetRequest,
  AsyncHandler,
  Booking,
  CalendarEvent,
  CateringOrder,
  DEFAULT_SETTINGS,
  Desk,
  ExternalCateringService,
  HotkeysService,
  LOCAL_TIMEZONE,
  MAP_FEATURE_DATA,
  MapService,
  MapsPeopleService,
  OrganisationService,
  SETTING_KEYS,
  SettingsService,
  Space,
  User,
  addDays,
  addMinutes,
  addMonths,
  addYears,
  alignDateToBookableHours,
  asset_categories_exports,
  asset_types_exports,
  assets_exports,
  authority,
  calculateDistance,
  constructFrom,
  currentUser,
  currentUserCanApprove,
  currentUserIsLoaded,
  currentUserLoaded,
  differenceInCalendarMonths,
  differenceInMinutes,
  endOfDay,
  endOfDayInTimezone,
  errorMessage,
  filterResourcesFromRules,
  firstValueWhere,
  flatten,
  format,
  formatDistance,
  formatTimeInTimezone,
  fromZonedTime,
  getAllDayTimeRange,
  getInvalidSignalFields,
  getItemWithKeys,
  getModule,
  getTimeInTimezone,
  getTimezoneOffsetString,
  getUnixTime,
  guardModelUndefinedWrites,
  i18n,
  isAfter,
  isBefore,
  isEmptyUser,
  isJsonArray,
  isSameDay,
  isValid,
  isWithinBookableHours,
  jsonEqual,
  jsonRecord,
  jsonRecords,
  jsonStrings,
  jsonText,
  log,
  loggableError,
  markUserDateChange,
  metadata_exports,
  normalizeDates,
  onFieldChange,
  orThrow,
  orThrowPage,
  randomString,
  readAttendeeFlags,
  rulesForResource,
  sameDayInTimezone,
  set,
  setDefaultCreator,
  setTimeInTimezone,
  settingSignal,
  setupFormTimeSync,
  shiftColorTowards,
  startOfDay,
  startOfDayInTimezone,
  startOfMinute,
  startOfWeek,
  systems_exports,
  themedLogo,
  toDate,
  toZonedTime,
  unique,
  userSignal,
  user_group_names,
  users_exports
} from "./chunk-KWSRCW7Q.js";
import {
  IconComponent,
  SafePipe
} from "./chunk-KFWZOUDG.js";
import {
  notifyError,
  notifyInfo,
  notifySuccess,
  notifyWarn
} from "./chunk-BYBBW3EA.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-D6UEW62J.js";
import {
  AsyncPipe,
  CommonModule,
  Component,
  DatePipe,
  DestroyRef,
  ElementRef,
  HostListener,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  LOCALE_ID,
  NgComponentOutlet,
  NgTemplateOutlet,
  NgZone,
  Output,
  Pipe,
  RuntimeError,
  SlicePipe,
  TemplateRef,
  UpperCasePipe,
  ViewChild,
  ViewChildren,
  ViewEncapsulation,
  afterNextRender,
  assertInInjectionContext,
  assertNotInReactiveContext,
  computed,
  debounced,
  effect,
  forwardRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
  resource,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵdomElement,
  ɵɵdomElementContainerEnd,
  ɵɵdomElementContainerStart,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleMap,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-KYLVOTY7.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/date-fns/constructNow.js
function constructNow(date) {
  return constructFrom(date, Date.now());
}

// node_modules/date-fns/startOfMonth.js
function startOfMonth(date, options) {
  const _date = toDate(date, options?.in);
  _date.setDate(1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/formatDistanceToNow.js
function formatDistanceToNow(date, options) {
  return formatDistance(date, constructNow(date), options);
}

// node_modules/date-fns/isSameMonth.js
function isSameMonth(laterDate, earlierDate, options) {
  const [laterDate_, earlierDate_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate
  );
  return laterDate_.getFullYear() === earlierDate_.getFullYear() && laterDate_.getMonth() === earlierDate_.getMonth();
}

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
/**
 * @license Angular v22.1.5
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
function toSignal(source2, options) {
  typeof ngDevMode !== "undefined" && ngDevMode && assertNotInReactiveContext(toSignal, "Invoking `toSignal` causes new subscriptions every time. Consider moving `toSignal` outside of the reactive context and read the signal value where needed.");
  const requiresCleanup = !options?.manualCleanup;
  if (ngDevMode && requiresCleanup && !options?.injector) {
    assertInInjectionContext(toSignal);
  }
  const cleanupRef = requiresCleanup ? options?.injector?.get(DestroyRef) ?? inject(DestroyRef) : null;
  const equal = makeToSignalEqual(options?.equal);
  let state;
  if (options?.requireSync) {
    state = signal({
      kind: 0
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options?.debugName, "state") : void 0));
  } else {
    state = signal({
      kind: 1,
      value: options?.initialValue
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options?.debugName, "state") : void 0));
  }
  let destroyUnregisterFn;
  const sub = source2.subscribe({
    next: (value) => state.set({
      kind: 1,
      value
    }),
    error: (error) => {
      state.set({
        kind: 2,
        error
      });
      destroyUnregisterFn?.();
    },
    complete: () => {
      destroyUnregisterFn?.();
    }
  });
  if (options?.requireSync && state().kind === 0) {
    throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
  }
  destroyUnregisterFn = cleanupRef?.onDestroy(sub.unsubscribe.bind(sub));
  return computed(() => {
    const current = state();
    switch (current.kind) {
      case 1:
        return current.value;
      case 2:
        throw current.error;
      case 0:
        throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
    }
  }, __spreadValues({
    equal: options?.equal
  }, ngDevMode ? createDebugNameObject(options?.debugName, "source") : void 0));
}
function makeToSignalEqual(userEquality = Object.is) {
  return (a, b) => a.kind === 1 && b.kind === 1 && userEquality(a.value, b.value);
}
function createDebugNameObject(toSignalDebugName, internalSignalDebugName) {
  return {
    debugName: `toSignal${toSignalDebugName ? "#" + toSignalDebugName : ""}.${internalSignalDebugName}`
  };
}

// libs/form-fields/src/lib/date-calendar.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function DateCalendarComponent_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, day_r1?.id, "EE"), " ");
  }
}
function DateCalendarComponent_For_20_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 11);
  }
}
function DateCalendarComponent_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275pipe(1, "date");
    \u0275\u0275listener("click", function DateCalendarComponent_For_20_Template_button_click_0_listener() {
      const day_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.setValue(day_r3.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275conditionalCreate(4, DateCalendarComponent_For_20_Conditional_4_Template, 1, 0, "div", 11);
    \u0275\u0275element(5, "div", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("hover:bg-base-200", day_r3.id !== ctx_r3.active_date())("text-base-300!", !day_r3.is_month)("text-secondary-content", day_r3.id === ctx_r3.active_date())("text-base-content", day_r3.id !== ctx_r3.active_date())("bg-secondary", day_r3.id === ctx_r3.active_date())("font-normal", day_r3.id !== ctx_r3.active_date());
    \u0275\u0275property("disabled", ctx_r3.disabled() || day_r3.id < ctx_r3.from() || day_r3.id > ctx_r3.to());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(1, 18, day_r3.id, "fullDate"))("aria-pressed", day_r3.id === ctx_r3.active_date())("aria-current", ctx_r3.today === day_r3.id ? "date" : null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 21, day_r3.id, "d"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.today === day_r3.id ? 4 : -1);
  }
}
var DateCalendarComponent = class _DateCalendarComponent extends AsyncHandler {
  constructor() {
    super();
    this._settings = inject(SettingsService);
    this.from = input(
      0,
      ...ngDevMode ? [{ debugName: "from" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.to = input(
      Date.now() * 10,
      ...ngDevMode ? [{ debugName: "to" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.offset_weekday = input(
      0,
      ...ngDevMode ? [{ debugName: "offset_weekday" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.today = startOfDay(Date.now()).valueOf();
    this.date = signal(
      Date.now(),
      ...ngDevMode ? [{ debugName: "date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_date = signal(
      startOfDay(Date.now()).valueOf(),
      ...ngDevMode ? [{ debugName: "active_date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.offset = signal(
      0,
      ...ngDevMode ? [{ debugName: "offset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.date_list = signal(
      [],
      ...ngDevMode ? [{ debugName: "date_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.displayed_dates = this.date_list.asReadonly();
    this.display_date = computed(
      () => this.displayed_dates()[6]?.id || this.date(),
      ...ngDevMode ? [{ debugName: "display_date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.registerOnChange = (fn) => this._onChange = fn;
    this.registerOnTouched = (fn) => this._onTouch = fn;
    this.setDisabledState = (s) => this.disabled.set(s);
  }
  ngOnInit() {
    this.generateDates();
  }
  ngOnChanges(changes) {
    if (changes.offset_weekday) {
      this.generateDates();
    }
  }
  setValue(new_value) {
    if (!isValid(new_value))
      return;
    if (new_value < this.from() || new_value > this.to())
      return;
    const date = new Date(new_value);
    this.date.set(set(this.date(), {
      date: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear()
    }).valueOf());
    this.active_date.set(startOfDay(this.date()).valueOf());
    if (this._onChange)
      this._onChange(new_value);
  }
  writeValue(value) {
    const date = this._validDate(value);
    this.date.set(date);
    this.active_date.set(startOfDay(date).valueOf());
    this.offset.set(0);
    this.generateDates();
  }
  changeMonth(change) {
    this.offset.update((value) => value + change);
    this.generateDates();
  }
  setMonthToCurrent() {
    const diff = differenceInCalendarMonths(this.date(), Date.now());
    this.offset.set(-diff);
    this.generateDates();
  }
  generateDates() {
    const offset = this._settings.signal("week_start", this.offset_weekday())();
    const date = addMonths(this._validDate(this.date()), this.offset());
    let start = startOfWeek(startOfMonth(date), {
      weekStartsOn: this._validWeekday(offset)
    });
    const now = startOfDay(Date.now());
    const list = [];
    while (list.length < 42) {
      list.push({
        id: start.valueOf(),
        is_past: isBefore(start, now),
        is_month: isSameMonth(start, date)
      });
      start = addDays(start, 1);
    }
    this.date_list.set(list);
  }
  _validDate(date) {
    return isValid(date) ? date : Date.now();
  }
  _validWeekday(day) {
    return Number.isInteger(day) && day >= 0 && day <= 6 ? day : 0;
  }
  static {
    this.\u0275fac = function DateCalendarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DateCalendarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DateCalendarComponent, selectors: [["date-calendar"]], inputs: { from: [1, "from"], to: [1, "to"], offset_weekday: [1, "offset_weekday"] }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _DateCalendarComponent)]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], decls: 21, vars: 17, consts: [[1, "p-2"], [1, "flex", "items-center", "justify-between"], ["type", "button", 1, "pr-2", "pl-1.5", "font-medium", 3, "dblclick", "disabled"], [1, "flex", "items-center"], ["icon", "", "ripple", "", "type", "button", "name", "schedule-previous-month", 3, "click", "disabled"], ["icon", "", "ripple", "", "type", "button", "name", "schedule-next-month", 3, "click", "disabled"], [1, "border-base-200", "mb-2", "flex", "items-center", "border-b", "pb-2", "text-sm"], [1, "flex-1", "text-center", "opacity-60"], [1, "flex", "flex-wrap", "items-center", "justify-between"], ["icon", "", "type", "button", "name", "schedule-set-date", 1, "relative", "my-0.5", "h-9", "w-9", "min-w-[14%]", "overflow-visible", 3, "hover:bg-base-200", "text-base-300!", "text-secondary-content", "text-base-content", "bg-secondary", "font-normal", "disabled"], ["icon", "", "type", "button", "name", "schedule-set-date", 1, "relative", "my-0.5", "h-9", "w-9", "min-w-[14%]", "overflow-visible", 3, "click", "disabled"], ["ripple", "", 1, "border-secondary", "absolute", "-inset-0.5", "z-20", "overflow-hidden", "rounded-full", "border"], ["ripple", "", 1, "absolute", "inset-0", "overflow-hidden", "rounded-full"]], template: function DateCalendarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
        \u0275\u0275listener("dblclick", function DateCalendarComponent_Template_button_dblclick_2_listener() {
          return ctx.setMonthToCurrent();
        });
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3)(6, "button", 4);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275listener("click", function DateCalendarComponent_Template_button_click_6_listener() {
          return ctx.changeMonth(-1);
        });
        \u0275\u0275elementStart(8, "icon");
        \u0275\u0275text(9, "chevron_left");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "button", 5);
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275listener("click", function DateCalendarComponent_Template_button_click_10_listener() {
          return ctx.changeMonth(1);
        });
        \u0275\u0275elementStart(12, "icon");
        \u0275\u0275text(13, "chevron_right");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(14, "div", 6);
        \u0275\u0275repeaterCreate(15, DateCalendarComponent_For_16_Template, 3, 4, "div", 7, _forTrack0);
        \u0275\u0275pipe(17, "slice");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 8);
        \u0275\u0275repeaterCreate(19, DateCalendarComponent_For_20_Template, 6, 24, "button", 9, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.disabled());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 6, ctx.display_date(), "LLLL yyyy"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.disabled() || ctx.displayed_dates()[0]?.id < ctx.from());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 9, "COMMON.PREVIOUS_MONTH"));
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", ctx.disabled() || ctx.displayed_dates()[34]?.id > ctx.to());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(11, 11, "COMMON.NEXT_MONTH"));
        \u0275\u0275advance(5);
        \u0275\u0275repeater(\u0275\u0275pipeBind3(17, 13, ctx.displayed_dates(), 0, 7));
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.displayed_dates());
      }
    }, dependencies: [CommonModule, IconComponent, SlicePipe, DatePipe, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateCalendarComponent, [{
    type: Component,
    args: [{ selector: "date-calendar", template: `
        <div class="p-2">
            <div class="flex items-center justify-between">
                <button
                    type="button"
                    class="pr-2 pl-1.5 font-medium"
                    [disabled]="disabled()"
                    (dblclick)="setMonthToCurrent()"
                >
                    {{ display_date() | date: 'LLLL yyyy' }}
                </button>
                <div class="flex items-center">
                    <button
                        icon
                        ripple
                        type="button"
                        name="schedule-previous-month"
                        [disabled]="
                            disabled() || displayed_dates()[0]?.id < from()
                        "
                        (click)="changeMonth(-1)"
                        [attr.aria-label]="'COMMON.PREVIOUS_MONTH' | translate"
                    >
                        <icon>chevron_left</icon>
                    </button>
                    <button
                        icon
                        ripple
                        type="button"
                        name="schedule-next-month"
                        [disabled]="
                            disabled() || displayed_dates()[34]?.id > to()
                        "
                        (click)="changeMonth(1)"
                        [attr.aria-label]="'COMMON.NEXT_MONTH' | translate"
                    >
                        <icon>chevron_right</icon>
                    </button>
                </div>
            </div>
            <div
                class="border-base-200 mb-2 flex items-center border-b pb-2 text-sm"
            >
                @for (day of displayed_dates() | slice: 0 : 7; track day.id) {
                    <div class="flex-1 text-center opacity-60">
                        {{ day?.id | date: 'EE' }}
                    </div>
                }
            </div>
            <div class="flex flex-wrap items-center justify-between">
                @for (day of displayed_dates(); track day.id) {
                    <button
                        icon
                        type="button"
                        name="schedule-set-date"
                        [attr.aria-label]="day.id | date: 'fullDate'"
                        [attr.aria-pressed]="day.id === active_date()"
                        [attr.aria-current]="today === day.id ? 'date' : null"
                        class="relative my-0.5 h-9 w-9 min-w-[14%] overflow-visible"
                        [class.hover:bg-base-200]="day.id !== active_date()"
                        [class.text-base-300!]="!day.is_month"
                        [class.text-secondary-content]="
                            day.id === active_date()
                        "
                        [class.text-base-content]="day.id !== active_date()"
                        [class.bg-secondary]="day.id === active_date()"
                        [class.font-normal]="day.id !== active_date()"
                        (click)="setValue(day.id)"
                        [disabled]="
                            disabled() || day.id < from() || day.id > to()
                        "
                    >
                        {{ day.id | date: 'd' }}
                        @if (today === day.id) {
                            <div
                                class="border-secondary absolute -inset-0.5 z-20 overflow-hidden rounded-full border"
                                ripple
                            ></div>
                        }
                        <div
                            class="absolute inset-0 overflow-hidden rounded-full"
                            ripple
                        ></div>
                    </button>
                }
            </div>
        </div>
    `, providers: [provideValueAccessor(() => DateCalendarComponent)], imports: [CommonModule, IconComponent, TranslatePipe] }]
  }], () => [], { from: [{ type: Input, args: [{ isSignal: true, alias: "from", required: false }] }], to: [{ type: Input, args: [{ isSignal: true, alias: "to", required: false }] }], offset_weekday: [{ type: Input, args: [{ isSignal: true, alias: "offset_weekday", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DateCalendarComponent, { className: "DateCalendarComponent", filePath: "libs/form-fields/src/lib/date-calendar.component.ts", lineNumber: 130 });
})();

// libs/form-fields/src/lib/date-field.component.ts
var _c0 = ["*"];
function DateFieldComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, ctx_r0.date(), ctx_r0.date_format()), " ");
  }
}
function DateFieldComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "FORM.DATE_EMPTY"));
  }
}
function DateFieldComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.start_of_day());
  }
}
function DateFieldComponent_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " - ");
    \u0275\u0275elementEnd();
  }
}
function DateFieldComponent_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.end_of_day());
  }
}
function DateFieldComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275conditionalCreate(1, DateFieldComponent_Conditional_6_Conditional_1_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(2, DateFieldComponent_Conditional_6_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, DateFieldComponent_Conditional_6_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.range() !== 2 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.range() === 0 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.range() !== 1 ? 3 : -1);
  }
}
function DateFieldComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function DateFieldComponent_Conditional_10_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearValue($event));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.date() === null || ctx_r0.date() === void 0 || ctx_r0.disabled());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "FORM.DATE_CLEAR"));
  }
}
function DateFieldComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
}
function DateFieldComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "date-calendar", 12);
    \u0275\u0275listener("ngModelChange", function DateFieldComponent_ng_template_13_Template_date_calendar_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setValue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.date() || ctx_r0.now)("from", ctx_r0.from().valueOf())("to", ctx_r0.until().valueOf())("offset_weekday", ctx_r0.week_start());
    \u0275\u0275control();
  }
}
var TimezoneDiffRange;
(function(TimezoneDiffRange2) {
  TimezoneDiffRange2[TimezoneDiffRange2["Both"] = 0] = "Both";
  TimezoneDiffRange2[TimezoneDiffRange2["Start"] = 1] = "Start";
  TimezoneDiffRange2[TimezoneDiffRange2["End"] = 2] = "End";
})(TimezoneDiffRange || (TimezoneDiffRange = {}));
var DateFieldComponent = class _DateFieldComponent extends AsyncHandler {
  get has_error() {
    return this._control?.invalid && this._control?.touched;
  }
  constructor() {
    super();
    this._injector = inject(Injector);
    this.from_date = input(startOfDay(Date.now()).valueOf(), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "from_date" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "from" }));
    this.to_date = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "to_date" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "to" }));
    this.week_start = input(
      0,
      ...ngDevMode ? [{ debugName: "week_start" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.use_24hr = input(
      false,
      ...ngDevMode ? [{ debugName: "use_24hr" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = model(
      void 0,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.short = input(
      false,
      ...ngDevMode ? [{ debugName: "short" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.timezone = input(
      "",
      ...ngDevMode ? [{ debugName: "timezone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.range = input(
      TimezoneDiffRange.Both,
      ...ngDevMode ? [{ debugName: "range" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.clear = input(
      false,
      ...ngDevMode ? [{ debugName: "clear" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.date = signal(
      null,
      ...ngDevMode ? [{ debugName: "date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.now = Date.now();
    this.date_format = computed(
      () => this.short() ? "MMM d, yyyy" : "MMMM d, yyyy",
      ...ngDevMode ? [{ debugName: "date_format" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.time_format = computed(
      () => this.use_24hr() ? "HH : mm" : "h : mm a",
      ...ngDevMode ? [{ debugName: "time_format" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._date_pipe = new DatePipe(inject(LOCALE_ID));
    this.start_of_day = computed(
      () => {
        const start = startOfDay(this.date() || Date.now()).valueOf();
        const format2 = `MMM d, ${this.time_format()}${this.range() === 1 ? " (z)" : ""}`;
        return this._date_pipe.transform(start, format2, this.tz());
      },
      ...ngDevMode ? [{ debugName: "start_of_day" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.end_of_day = computed(
      () => {
        const end = endOfDay(this.date() || Date.now()).valueOf();
        const format2 = `MMM d, ${this.time_format()}${this.range() === 1 ? " (z)" : ""}`;
        return this._date_pipe.transform(end, format2, this.tz());
      },
      ...ngDevMode ? [{ debugName: "end_of_day" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._local_tz = getTimezoneOffsetString(Intl.DateTimeFormat().resolvedOptions().timeZone);
    this.tz = computed(
      () => {
        const tz = this.timezone();
        if (!tz)
          return "";
        const tz_offset = getTimezoneOffsetString(tz);
        return tz_offset === this._local_tz ? "" : tz_offset;
      },
      ...ngDevMode ? [{ debugName: "tz" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._tooltip = viewChild(
      CustomTooltipComponent,
      ...ngDevMode ? [{ debugName: "_tooltip" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.from = computed(
      () => {
        return this.from_date() ? new Date(this.from_date()) : startOfDay(/* @__PURE__ */ new Date());
      },
      ...ngDevMode ? [{ debugName: "from" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.until = computed(
      () => {
        return this.to_date() ? new Date(this.to_date()) : addYears(endOfDay(/* @__PURE__ */ new Date()), 1);
      },
      ...ngDevMode ? [{ debugName: "until" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this._control = this._injector.get(NgControl);
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value) {
    const timezone = this.timezone() || void 0;
    const { hours, minutes } = getTimeInTimezone(this.date() || Date.now(), timezone);
    let new_date = setTimeInTimezone(new_value, hours, minutes, timezone);
    if (timezone) {
      const selected_date = new Date(new_value);
      const zoned_date = toZonedTime(this.date() || Date.now(), timezone);
      new_date = startOfMinute(fromZonedTime(set(zoned_date, {
        year: selected_date.getFullYear(),
        month: selected_date.getMonth(),
        date: selected_date.getDate(),
        hours,
        minutes,
        seconds: 0,
        milliseconds: 0
      }), timezone)).valueOf();
    }
    if (new_date < this.from().valueOf()) {
      new_date = this.from().valueOf();
    }
    this.date.set(new_date);
    markUserDateChange();
    if (this._onChange)
      this._onChange(new_date);
    this._tooltip()?.close();
  }
  clearValue(event) {
    event?.stopPropagation();
    this.date.set(null);
    markUserDateChange();
    if (this._onTouch)
      this._onTouch(null);
    if (this._onChange)
      this._onChange(null);
  }
  /* istanbul ignore next */
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.date.set(value ?? null);
    this._tooltip()?.close();
  }
  /* istanbul ignore next */
  /**
   * Registers a callback function that is called when the control's value changes in the UI.
   * @param fn The callback function to register
   */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /* istanbul ignore next */
  /**
   * Registers a callback function is called by the forms API on initialization to update the form model on blur.
   * @param fn The callback function to register
   */
  registerOnTouched(fn) {
    this._onTouch = fn;
  }
  setDisabledState(disabled2) {
    this.disabled.set(disabled2);
  }
  static {
    this.\u0275fac = function DateFieldComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DateFieldComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DateFieldComponent, selectors: [["a-date-field"], ["date-field"]], viewQuery: function DateFieldComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._tooltip, CustomTooltipComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { from_date: [1, "from", "from_date"], to_date: [1, "to", "to_date"], week_start: [1, "week_start"], use_24hr: [1, "use_24hr"], disabled: [1, "disabled"], short: [1, "short"], timezone: [1, "timezone"], range: [1, "range"], clear: [1, "clear"] }, outputs: { disabled: "disabledChange" }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _DateFieldComponent)]), \u0275\u0275InheritDefinitionFeature], ngContentSelectors: _c0, decls: 15, vars: 8, consts: [["calendar_picker", ""], [1, "flex", "items-center", "gap-1"], ["type", "button", "customTooltip", "", "yPosition", "top", "ripple", "", 1, "border-neutral", "flex", "h-12", "w-full", "flex-1", "items-center", "justify-between", "rounded-sm", "border", 3, "content", "disabled"], [1, "flex", "w-1/2", "flex-1", "flex-col", "truncate", "px-4", "py-2", "text-left", "leading-tight"], [1, "text-base", "font-normal"], [1, "opacity-30"], [1, "truncate", "text-xs", "opacity-30"], [1, "flex", "h-10", "w-10", "items-center", "justify-center", "text-2xl"], ["type", "button", "icon", "", "ripple", "", 1, "border-error", "text-error", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-sm", "border", 3, "disabled"], [1, "error", "text-error", "h-5", "p-1", "text-xs"], ["type", "button", "icon", "", "ripple", "", 1, "border-error", "text-error", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-sm", "border", 3, "click", "disabled"], [1, "bg-base-100", "relative", "w-[18rem]", "rounded-sm", "px-2", "py-4"], [3, "ngModelChange", "ngModel", "from", "to", "offset_weekday"]], template: function DateFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 1)(1, "button", 2)(2, "div", 3)(3, "div", 4);
        \u0275\u0275conditionalCreate(4, DateFieldComponent_Conditional_4_Template, 2, 4)(5, DateFieldComponent_Conditional_5_Template, 3, 3, "span", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, DateFieldComponent_Conditional_6_Template, 4, 3, "div", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 7)(8, "icon");
        \u0275\u0275text(9, "today");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(10, DateFieldComponent_Conditional_10_Template, 4, 4, "button", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 9);
        \u0275\u0275conditionalCreate(12, DateFieldComponent_Conditional_12_Template, 2, 0, "span");
        \u0275\u0275elementEnd();
        \u0275\u0275template(13, DateFieldComponent_ng_template_13_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const calendar_picker_r4 = \u0275\u0275reference(14);
        \u0275\u0275advance();
        \u0275\u0275classProp("opacity-30", ctx.disabled());
        \u0275\u0275property("content", calendar_picker_r4)("disabled", ctx.disabled());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.date() !== null && ctx.date() !== void 0 ? 4 : 5);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.timezone() && ctx.tz() && ctx.date() !== null && ctx.date() !== void 0 ? 6 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.clear() ? 10 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.has_error ? 12 : -1);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgControlStatus,
      NgModel,
      DateCalendarComponent,
      IconComponent,
      CustomTooltipComponent,
      DatePipe,
      TranslatePipe
    ], styles: ["\n.no-subscript[_nghost-%COMP%]    > .error[_ngcontent-%COMP%] {\n  display: none;\n}\n/*# sourceMappingURL=date-field.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateFieldComponent, [{
    type: Component,
    args: [{ selector: "a-date-field,date-field", template: `
        <div class="flex items-center gap-1">
            <button
                type="button"
                class="border-neutral flex h-12 w-full flex-1 items-center justify-between rounded-sm border"
                customTooltip
                [content]="calendar_picker"
                yPosition="top"
                [disabled]="disabled()"
                [class.opacity-30]="disabled()"
                ripple
            >
                <div
                    class="flex w-1/2 flex-1 flex-col truncate px-4 py-2 text-left leading-tight"
                >
                    <div class="text-base font-normal">
                        @if (date() !== null && date() !== undefined) {
                            {{ date() | date: date_format() }}
                        } @else {
                            <span class="opacity-30">{{
                                'FORM.DATE_EMPTY' | translate
                            }}</span>
                        }
                    </div>
                    @if (
                        timezone() &&
                        tz() &&
                        date() !== null &&
                        date() !== undefined
                    ) {
                        <div class="truncate text-xs opacity-30">
                            @if (range() !== 2) {
                                <span>{{ start_of_day() }}</span>
                            }
                            @if (range() === 0) {
                                <span> - </span>
                            }
                            @if (range() !== 1) {
                                <span>{{ end_of_day() }}</span>
                            }
                        </div>
                    }
                </div>
                <div
                    class="flex h-10 w-10 items-center justify-center text-2xl"
                >
                    <icon>today</icon>
                </div>
            </button>
            @if (clear()) {
                <button
                    type="button"
                    icon
                    ripple
                    class="border-error text-error flex h-12 w-12 items-center justify-center rounded-sm border"
                    (click)="clearValue($event)"
                    [attr.aria-label]="'FORM.DATE_CLEAR' | translate"
                    [disabled]="
                        date() === null || date() === undefined || disabled()
                    "
                >
                    <icon>close</icon>
                </button>
            }
        </div>
        <div class="error text-error h-5 p-1 text-xs">
            @if (has_error) {
                <span><ng-content></ng-content></span>
            }
        </div>
        <ng-template #calendar_picker>
            <div class="bg-base-100 relative w-[18rem] rounded-sm px-2 py-4">
                <date-calendar
                    [ngModel]="date() || now"
                    [from]="from().valueOf()"
                    [to]="until().valueOf()"
                    [offset_weekday]="week_start()"
                    (ngModelChange)="setValue($event)"
                ></date-calendar>
            </div>
        </ng-template>
    `, providers: [provideValueAccessor(() => DateFieldComponent)], imports: [
      CommonModule,
      FormsModule,
      DateCalendarComponent,
      IconComponent,
      CustomTooltipComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;4616f4926c682fe7ceb0f98ecb8aa0ceeb383c5318a41af3f61a9c0da602fb9b;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/date-field.component.ts */\n:host.no-subscript > .error {\n  display: none;\n}\n/*# sourceMappingURL=date-field.component.css.map */\n"] }]
  }], () => [], { from_date: [{ type: Input, args: [{ isSignal: true, alias: "from", required: false }] }], to_date: [{ type: Input, args: [{ isSignal: true, alias: "to", required: false }] }], week_start: [{ type: Input, args: [{ isSignal: true, alias: "week_start", required: false }] }], use_24hr: [{ type: Input, args: [{ isSignal: true, alias: "use_24hr", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }, { type: Output, args: ["disabledChange"] }], short: [{ type: Input, args: [{ isSignal: true, alias: "short", required: false }] }], timezone: [{ type: Input, args: [{ isSignal: true, alias: "timezone", required: false }] }], range: [{ type: Input, args: [{ isSignal: true, alias: "range", required: false }] }], clear: [{ type: Input, args: [{ isSignal: true, alias: "clear", required: false }] }], _tooltip: [{ type: ViewChild, args: [forwardRef(() => CustomTooltipComponent), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DateFieldComponent, { className: "DateFieldComponent", filePath: "libs/form-fields/src/lib/date-field.component.ts", lineNumber: 137 });
})();

// libs/form-fields/src/lib/time-field.component.ts
var _c02 = ["time_menu"];
var _c1 = ["time_input"];
var _c2 = ["*"];
var _forTrack02 = ($index, $item) => $item.id;
function TimeFieldComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "FORM.TIME_ENTRY_ERROR"), " ");
  }
}
function TimeFieldComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "input", 6, 1);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("change", function TimeFieldComponent_Conditional_0_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r1);
      const time_input_r2 = \u0275\u0275reference(2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setTypedTime(time_input_r2.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("cdkMenuOpened", function TimeFieldComponent_Conditional_0_Template_button_cdkMenuOpened_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.scrollToSelectedTime());
    });
    \u0275\u0275elementStart(6, "icon", 8);
    \u0275\u0275text(7, "arrow_drop_down");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(8, TimeFieldComponent_Conditional_0_Conditional_8_Template, 3, 3, "div", 9);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const menu_r4 = \u0275\u0275reference(3);
    \u0275\u0275classProp("opacity-30", ctx_r2.disabled() || ctx_r2.no_options());
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.time())("disabled", ctx_r2.disabled() || ctx_r2.no_options());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 10, "COMMON.TIME"))("aria-invalid", !!ctx_r2.time_entry_error());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.disabled() || ctx_r2.no_options())("cdkMenuTriggerFor", menu_r4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 12, "FORM.TIME_CHOOSE"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.time_entry_error() ? 8 : -1);
  }
}
function TimeFieldComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 1, ctx_r2.active_time(), ctx_r2.time_format() + " (z)", ctx_r2.tz()), " ");
  }
}
function TimeFieldComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("cdkMenuOpened", function TimeFieldComponent_Conditional_1_Template_button_cdkMenuOpened_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.scrollToSelectedTime());
    });
    \u0275\u0275elementStart(1, "div", 11)(2, "div", 12);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, TimeFieldComponent_Conditional_1_Conditional_5_Template, 3, 5, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "icon", 8);
    \u0275\u0275text(7, "arrow_drop_down");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const menu_r4 = \u0275\u0275reference(3);
    \u0275\u0275classProp("opacity-30", ctx_r2.disabled() || ctx_r2.no_options());
    \u0275\u0275property("disabled", ctx_r2.disabled() || ctx_r2.no_options())("cdkMenuTriggerFor", menu_r4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 6, ctx_r2.active_time(), ctx_r2.time_format()), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.timezone() && ctx_r2.tz() ? 5 : -1);
  }
}
function TimeFieldComponent_ng_template_2_For_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 1, option_r7.date, ctx_r2.time_format() + " (z)", ctx_r2.tz()), " ");
  }
}
function TimeFieldComponent_ng_template_2_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 22);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275text(2, " done ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("label", \u0275\u0275pipeBind1(1, 1, "COMMON.SELECTED"));
  }
}
function TimeFieldComponent_ng_template_2_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function TimeFieldComponent_ng_template_2_For_3_Template_button_click_0_listener() {
      const option_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setValue(option_r7.id));
    });
    \u0275\u0275elementStart(1, "div", 18)(2, "div", 19)(3, "div", 20);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, TimeFieldComponent_ng_template_2_For_3_Conditional_6_Template, 3, 5, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, TimeFieldComponent_ng_template_2_For_3_Conditional_7_Template, 3, 3, "icon", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", option_r7.id);
    \u0275\u0275attribute("data-time", option_r7.id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(5, 6, option_r7.date, ctx_r2.time_format()), " ", ctx_r2.extra_info_fn()(option_r7.date), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.timezone() && ctx_r2.tz() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.active_time() === option_r7.date ? 7 : -1);
  }
}
function TimeFieldComponent_ng_template_2_ForEmpty_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "FORM.TIME_EMPTY"), " ");
  }
}
function TimeFieldComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14, 2);
    \u0275\u0275repeaterCreate(2, TimeFieldComponent_ng_template_2_For_3_Template, 8, 9, "button", 15, _forTrack02, false, TimeFieldComponent_ng_template_2_ForEmpty_4_Template, 3, 3, "div", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.time_options());
  }
}
function TimeFieldComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
}
var MAX_TIME_OPTIONS = 25 * 60 + 1;
function toHourOfDay(value) {
  if (value === null || value === void 0 || value === "")
    return null;
  const hour = Number(value);
  return Number.isFinite(hour) ? hour : null;
}
var TimeFieldComponent = class _TimeFieldComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this.step = input(
      15,
      ...ngDevMode ? [{ debugName: "step" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = model(
      void 0,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.no_past_times = input(
      true,
      ...ngDevMode ? [{ debugName: "no_past_times" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.use_24hr = input(
      false,
      ...ngDevMode ? [{ debugName: "use_24hr" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.no_error = input(
      void 0,
      ...ngDevMode ? [{ debugName: "no_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.extra_info_fn = input(
      (_t) => "",
      ...ngDevMode ? [{ debugName: "extra_info_fn" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.from = input(
      startOfDay(Date.now()).valueOf(),
      ...ngDevMode ? [{ debugName: "from" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.range = input(
      void 0,
      ...ngDevMode ? [{ debugName: "range" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._range = computed(
      () => {
        const range = this.range();
        if (!range)
          return void 0;
        const start = toHourOfDay(range.start);
        const end = toHourOfDay(range.end);
        if (start === null || end === null || end <= start)
          return void 0;
        return { start, end };
      },
      ...ngDevMode ? [{ debugName: "_range" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.min_duration = input(
      0,
      ...ngDevMode ? [{ debugName: "min_duration" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.timezone = input(
      "",
      ...ngDevMode ? [{ debugName: "timezone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_time_entry = input(
      false,
      ...ngDevMode ? [{ debugName: "allow_time_entry" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.time_entry_error = signal(
      false,
      ...ngDevMode ? [{ debugName: "time_entry_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.date = signal(
      (/* @__PURE__ */ new Date()).valueOf(),
      ...ngDevMode ? [{ debugName: "date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.time = signal(
      format(/* @__PURE__ */ new Date(), "HH:mm"),
      ...ngDevMode ? [{ debugName: "time" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._time_options = signal(
      [],
      ...ngDevMode ? [{ debugName: "_time_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_select = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_select" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_time = signal(
      Date.now(),
      ...ngDevMode ? [{ debugName: "active_time" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.no_options = signal(
      false,
      ...ngDevMode ? [{ debugName: "no_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._menu_panel = viewChild(
      "time_menu",
      ...ngDevMode ? [{ debugName: "_menu_panel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._time_input = viewChild(
      "time_input",
      ...ngDevMode ? [{ debugName: "_time_input" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.time_format = computed(
      () => this.use_24hr() ? "HH : mm" : "h : mm a",
      ...ngDevMode ? [{ debugName: "time_format" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._local_tz = getTimezoneOffsetString(Intl.DateTimeFormat().resolvedOptions().timeZone);
    this.tz = computed(
      () => {
        const tz = this.timezone();
        if (!tz)
          return "";
        const tz_offset = getTimezoneOffsetString(tz);
        return tz_offset === this._local_tz ? "" : tz_offset;
      },
      ...ngDevMode ? [{ debugName: "tz" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.time_options = computed(
      () => {
        const tz = this.timezone() || void 0;
        const time = (this.time() || "00:00").split(":");
        const date_value = setTimeInTimezone(this.date(), +time[0], +time[1], tz);
        const { minutes } = getTimeInTimezone(date_value, tz);
        const time_str = formatTimeInTimezone(date_value, tz);
        const time_options = [...this._time_options()];
        if (minutes % this.step() !== 0 && this._isWithinRange(date_value) && !time_options.find((t) => t.id === time_str)) {
          time_options.push({
            date: date_value,
            id: time_str
          });
          time_options.sort((a, b) => `${a.id}`.localeCompare(`${b.id}`));
        }
        return time_options;
      },
      ...ngDevMode ? [{ debugName: "time_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.show_select.set(true);
    this._time_options.set(this.generateAvailableTimes(this.date(), !this.no_past_times(), this.step()));
    this._updateNoOptions();
    this.timeout("hide", () => this.show_select.set(false));
    const tz = this.timezone() || void 0;
    this.active_time.set(this._time_options().find((_) => _.id === formatTimeInTimezone(this.date(), tz))?.date || this.active_time());
  }
  ngOnChanges(changes) {
    if (changes.no_past_times || changes.step || changes.from || changes.range || changes.min_duration) {
      this._time_options.set(this.generateAvailableTimes(this.date(), !this.no_past_times(), this.step()));
      this._updateNoOptions();
    }
  }
  /** Scroll the menu to the selected or nearest time option. Called when the menu opens */
  scrollToSelectedTime() {
    requestAnimationFrame(() => {
      const panel = this._menu_panel()?.nativeElement;
      if (!panel)
        return;
      const tz = this.timezone() || void 0;
      const target_time = this.time() || formatTimeInTimezone(/* @__PURE__ */ new Date(), tz);
      let target_element = panel.querySelector(`[data-time="${target_time}"]`);
      if (!target_element && this._time_options().length) {
        const current_minutes = this._timeToMinutes(target_time);
        let closest_option = this._time_options()[0];
        let closest_diff = Infinity;
        for (const option of this._time_options()) {
          const option_minutes = this._timeToMinutes(option.id);
          const diff = Math.abs(option_minutes - current_minutes);
          if (diff < closest_diff) {
            closest_diff = diff;
            closest_option = option;
          }
        }
        target_element = panel.querySelector(`[data-time="${closest_option.id}"]`);
      }
      if (target_element) {
        if (typeof target_element.scrollIntoView !== "function") {
          return;
        }
        target_element.scrollIntoView({
          block: "center",
          behavior: "instant"
        });
      }
    });
  }
  /** Convert time string (HH:mm) to minutes since midnight */
  _timeToMinutes(time_str) {
    const [hours, minutes] = time_str.split(":").map(Number);
    return hours * 60 + minutes;
  }
  /**
   * Set the value from a typed `HH:mm` time in the field's timezone. A time
   * outside the allowed times shows an error and does not change the value.
   */
  setTypedTime(value) {
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
    const tz = this.timezone() || void 0;
    const date = match ? setTimeInTimezone(this.date(), +match[1], +match[2], tz) : NaN;
    const too_early = this.no_past_times() && date < startOfMinute(Date.now()).valueOf();
    if (!match || too_early || !this._isWithinRange(date)) {
      this.time_entry_error.set(true);
      return;
    }
    this.setValue(value);
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value) {
    this.time_entry_error.set(false);
    this.time.set(new_value);
    const input2 = this._time_input()?.nativeElement;
    if (input2)
      input2.value = new_value;
    const tz = this.timezone() || void 0;
    if (this._onChange) {
      const time2 = (this.time() || "00:00").split(":");
      const date_value2 = setTimeInTimezone(this.date(), +time2[0], +time2[1], tz);
      markUserDateChange();
      this._onChange(date_value2);
    }
    const time = this.time() || "00:00";
    const time_parts = time.split(":");
    const date_value = setTimeInTimezone(this.date(), +time_parts[0], +time_parts[1], tz);
    this.active_time.set(this._time_options().find((_) => _.id === time)?.date || date_value);
  }
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.date.set(value || this.date());
    const tz = this.timezone() || void 0;
    const date = startOfMinute(this.date());
    this.time.set(formatTimeInTimezone(date, tz));
    this._time_options.set(this.generateAvailableTimes(this.date(), !this.no_past_times(), this.step()));
    this._updateNoOptions();
    this.active_time.set(this._time_options().find((_) => _.id === this.time())?.date || date.valueOf());
  }
  setDisabledState(disabled2) {
    this.disabled.set(disabled2);
    this._time_options.set(this.generateAvailableTimes(this.date(), !this.no_past_times() || disabled2, this.step()));
    this._updateNoOptions();
  }
  /**
   * Registers a callback function that is called when the control's value changes in the UI.
   * @param fn The callback function to register
   */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /**
   * Registers a callback function is called by the forms API on initialization to update the form model on blur.
   * @param fn The callback function to register
   */
  registerOnTouched(fn) {
    this._onTouch = fn;
  }
  /** Update whether the field should show as disabled due to no options */
  _updateNoOptions() {
    this.no_options.set(!this.disabled() && (!this._time_options() || this._time_options().length === 0));
  }
  /**
   * Generate a list of time options for the given date
   * @param datestamp Date to generate options for
   * @param show_past Whether past times should be options
   */
  generateAvailableTimes(datestamp, show_past, step = 15) {
    const min_date = show_past ? this.from() : Math.max(this.from(), Date.now());
    const blocks = [];
    const time_range = this._range();
    const tz = this.timezone() || void 0;
    const day_start = tz ? startOfDayInTimezone(datestamp, tz) : startOfDay(datestamp).valueOf();
    const day_end = tz ? endOfDayInTimezone(datestamp, tz) : endOfDay(datestamp).valueOf();
    const min_dur = this.min_duration() || 0;
    const start_minutes = time_range ? time_range.start * 60 : void 0;
    const end_minutes = time_range ? time_range.end * 60 : void 0;
    const effective_end = end_minutes != null && min_dur > 0 ? end_minutes - min_dur : end_minutes;
    const range_start = Math.max(day_start, min_date, start_minutes != null ? day_start + start_minutes * 60 * 1e3 : day_start);
    const range_end = Math.min(day_end, effective_end != null ? day_start + effective_end * 60 * 1e3 : day_end);
    if (range_start > range_end) {
      return blocks;
    }
    const step_ms = step * 60 * 1e3;
    const first = Math.ceil((range_start - day_start) / step_ms);
    const last = Math.floor((range_end - day_start) / step_ms);
    for (let i = first; i <= last && blocks.length < MAX_TIME_OPTIONS; i++) {
      const date = day_start + i * step_ms;
      blocks.push({ date, id: formatTimeInTimezone(date, tz) });
    }
    return blocks;
  }
  _isWithinRange(date) {
    if (isBefore(date, this.from())) {
      return false;
    }
    const time_range = this._range();
    if (!time_range) {
      return true;
    }
    const start_minutes = time_range.start * 60;
    const end_minutes = time_range.end * 60;
    const min_dur = this.min_duration() || 0;
    const effective_end = min_dur > 0 ? end_minutes - min_dur : end_minutes;
    const tz = this.timezone() || void 0;
    const { hours, minutes } = getTimeInTimezone(date, tz);
    const mins = hours * 60 + minutes;
    if (mins < start_minutes || mins > effective_end) {
      return false;
    }
    return true;
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275TimeFieldComponent_BaseFactory;
      return function TimeFieldComponent_Factory(__ngFactoryType__) {
        return (\u0275TimeFieldComponent_BaseFactory || (\u0275TimeFieldComponent_BaseFactory = \u0275\u0275getInheritedFactory(_TimeFieldComponent)))(__ngFactoryType__ || _TimeFieldComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TimeFieldComponent, selectors: [["a-time-field"], ["time-field"]], viewQuery: function TimeFieldComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._menu_panel, _c02, 5)(ctx._time_input, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { step: [1, "step"], disabled: [1, "disabled"], no_past_times: [1, "no_past_times"], use_24hr: [1, "use_24hr"], no_error: [1, "no_error"], extra_info_fn: [1, "extra_info_fn"], from: [1, "from"], range: [1, "range"], min_duration: [1, "min_duration"], timezone: [1, "timezone"], allow_time_entry: [1, "allow_time_entry"] }, outputs: { disabled: "disabledChange" }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _TimeFieldComponent)]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], ngContentSelectors: _c2, decls: 5, vars: 2, consts: [["menu", ""], ["time_input", ""], ["time_menu", ""], ["type", "button", "time-field", "", "ripple", "", 1, "border-neutral", "flex", "h-12", "w-full", "items-center", "justify-between", "rounded-sm", "border", "px-2", 3, "disabled", "opacity-30", "cdkMenuTriggerFor"], ["error", "", 1, "text-error", "text-xs"], [1, "border-neutral", "flex", "h-12", "w-full", "items-center", "rounded-sm", "border"], ["type", "time", 1, "h-full", "min-w-0", "flex-1", "border-0", "bg-transparent", "px-4", 3, "change", "value", "disabled"], ["type", "button", "time-options", "", 1, "flex", "h-full", "w-12", "shrink-0", "items-center", "justify-center", 3, "cdkMenuOpened", "disabled", "cdkMenuTriggerFor"], [1, "text-2xl"], ["role", "alert", 1, "text-error", "text-sm"], ["type", "button", "time-field", "", "ripple", "", 1, "border-neutral", "flex", "h-12", "w-full", "items-center", "justify-between", "rounded-sm", "border", "px-2", 3, "cdkMenuOpened", "disabled", "cdkMenuTriggerFor"], [1, "flex", "w-1/2", "flex-1", "flex-col", "px-2", "text-left", "leading-tight"], [1, "truncate"], [1, "truncate", "text-xs", "opacity-30"], ["cdkMenu", "", 1, "max-h-60", "min-w-[18rem]"], ["type", "button", "cdkMenuItem", "", 1, "text-left", 3, "value"], ["cdkMenuItem", "", "disabled", ""], ["type", "button", "cdkMenuItem", "", 1, "text-left", 3, "click", "value"], [1, "flex", "items-center", "justify-between"], [1, "flex", "flex-col", "leading-tight"], [1, ""], [1, "text-xs", "opacity-30"], [1, "ml-2", "text-2xl", 3, "label"]], template: function TimeFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275conditionalCreate(0, TimeFieldComponent_Conditional_0_Template, 9, 14)(1, TimeFieldComponent_Conditional_1_Template, 8, 9, "button", 3);
        \u0275\u0275template(2, TimeFieldComponent_ng_template_2_Template, 5, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275conditionalCreate(4, TimeFieldComponent_Conditional_4_Template, 2, 0, "div", 4);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.allow_time_entry() ? 0 : 1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(!ctx.no_error() ? 4 : -1);
      }
    }, dependencies: [
      CommonModule,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      IconComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeFieldComponent, [{
    type: Component,
    args: [{
      selector: "a-time-field,time-field",
      template: `
        @if (allow_time_entry()) {
            <div
                class="border-neutral flex h-12 w-full items-center rounded-sm border"
                [class.opacity-30]="disabled() || no_options()"
            >
                <input
                    #time_input
                    type="time"
                    class="h-full min-w-0 flex-1 border-0 bg-transparent px-4"
                    [attr.aria-label]="'COMMON.TIME' | translate"
                    [value]="time()"
                    [disabled]="disabled() || no_options()"
                    [attr.aria-invalid]="!!time_entry_error()"
                    (change)="setTypedTime(time_input.value)"
                />
                <button
                    type="button"
                    time-options
                    class="flex h-full w-12 shrink-0 items-center justify-center"
                    [attr.aria-label]="'FORM.TIME_CHOOSE' | translate"
                    [disabled]="disabled() || no_options()"
                    [cdkMenuTriggerFor]="menu"
                    (cdkMenuOpened)="scrollToSelectedTime()"
                >
                    <icon class="text-2xl">arrow_drop_down</icon>
                </button>
            </div>
            @if (time_entry_error()) {
                <div role="alert" class="text-error text-sm">
                    {{ 'FORM.TIME_ENTRY_ERROR' | translate }}
                </div>
            }
        } @else {
            <button
                type="button"
                time-field
                ripple
                class="border-neutral flex h-12 w-full items-center justify-between rounded-sm border px-2"
                [disabled]="disabled() || no_options()"
                [class.opacity-30]="disabled() || no_options()"
                [cdkMenuTriggerFor]="menu"
                (cdkMenuOpened)="scrollToSelectedTime()"
            >
                <div
                    class="flex w-1/2 flex-1 flex-col px-2 text-left leading-tight"
                >
                    <div class="truncate">
                        {{ active_time() | date: time_format() }}
                    </div>
                    @if (timezone() && tz()) {
                        <div class="truncate text-xs opacity-30">
                            {{
                                active_time()
                                    | date: time_format() + ' (z)' : tz()
                            }}
                        </div>
                    }
                </div>
                <icon class="text-2xl">arrow_drop_down</icon>
            </button>
        }
        <!-- The options only render while the menu is open -->
        <ng-template #menu
            ><div #time_menu cdkMenu class="max-h-60 min-w-[18rem]">
                @for (option of time_options(); track option.id) {
                    <button
                        type="button"
                        cdkMenuItem
                        [attr.data-time]="option.id"
                        [value]="option.id"
                        class="text-left"
                        (click)="setValue(option.id)"
                    >
                        <div class="flex items-center justify-between">
                            <div class="flex flex-col leading-tight">
                                <div class="">
                                    {{ option.date | date: time_format() }}
                                    {{ extra_info_fn()(option.date) }}
                                </div>
                                @if (timezone() && tz()) {
                                    <div class="text-xs opacity-30">
                                        {{
                                            option.date
                                                | date
                                                    : time_format() + ' (z)'
                                                    : tz()
                                        }}
                                    </div>
                                }
                            </div>
                            @if (active_time() === option.date) {
                                <icon
                                    class="ml-2 text-2xl"
                                    [label]="'COMMON.SELECTED' | translate"
                                >
                                    done
                                </icon>
                            }
                        </div>
                    </button>
                } @empty {
                    <div cdkMenuItem disabled>
                        {{ 'FORM.TIME_EMPTY' | translate }}
                    </div>
                }
            </div></ng-template
        >
        @if (!no_error()) {
            <div error class="text-error text-xs"><ng-content /></div>
        }
    `,
      providers: [provideValueAccessor(() => TimeFieldComponent)],
      imports: [
        CommonModule,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        IconComponent,
        TranslatePipe
      ]
    }]
  }], null, { step: [{ type: Input, args: [{ isSignal: true, alias: "step", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }, { type: Output, args: ["disabledChange"] }], no_past_times: [{ type: Input, args: [{ isSignal: true, alias: "no_past_times", required: false }] }], use_24hr: [{ type: Input, args: [{ isSignal: true, alias: "use_24hr", required: false }] }], no_error: [{ type: Input, args: [{ isSignal: true, alias: "no_error", required: false }] }], extra_info_fn: [{ type: Input, args: [{ isSignal: true, alias: "extra_info_fn", required: false }] }], from: [{ type: Input, args: [{ isSignal: true, alias: "from", required: false }] }], range: [{ type: Input, args: [{ isSignal: true, alias: "range", required: false }] }], min_duration: [{ type: Input, args: [{ isSignal: true, alias: "min_duration", required: false }] }], timezone: [{ type: Input, args: [{ isSignal: true, alias: "timezone", required: false }] }], allow_time_entry: [{ type: Input, args: [{ isSignal: true, alias: "allow_time_entry", required: false }] }], _menu_panel: [{ type: ViewChild, args: ["time_menu", { isSignal: true }] }], _time_input: [{ type: ViewChild, args: ["time_input", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TimeFieldComponent, { className: "TimeFieldComponent", filePath: "libs/form-fields/src/lib/time-field.component.ts", lineNumber: 179 });
})();

// libs/explore/src/lib/set-datetime-modal.component.ts
var _c03 = () => ({ standalone: true });
function SetDatetimeModalComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 10);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.resource_type(), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.resource().name || ctx_r0.resource().map_id || "Unknown Resource", " ");
  }
}
function SetDatetimeModalComponent_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "a-user-search-field", 11);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 1, "FORM.HOST"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275control();
  }
}
function SetDatetimeModalComponent_Conditional_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 12)(2, "label");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a-time-field", 13);
    \u0275\u0275listener("ngModelChange", function SetDatetimeModalComponent_Conditional_8_Conditional_9_Template_a_time_field_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.form.patchValue({ date: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 12)(7, "label");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "a-duration-field", 14);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 12, "FORM.TIME_START"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r0.form.value.date)("ngModelOptions", \u0275\u0275pureFunction0(16, _c03))("range", ctx_r0.bookable_hours())("use_24hr", ctx_r0.use_24hr_time());
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(9, 14, "FORM.TIME_END"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("time", ctx_r0.form.get("date")?.value)("max", 10 * 60)("min", 60)("step", 60)("end_time", ctx_r0.bookable_hours()?.end)("use_24hr", ctx_r0.use_24hr_time());
    \u0275\u0275control();
  }
}
function SetDatetimeModalComponent_Conditional_8_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "label", 15);
    \u0275\u0275element(2, "input", 16);
    \u0275\u0275controlCreate();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "COMMON.ALL_DAY"), " ");
  }
}
function SetDatetimeModalComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 3);
    \u0275\u0275conditionalCreate(1, SetDatetimeModalComponent_Conditional_8_Conditional_1_Template, 5, 2, "div", 6);
    \u0275\u0275conditionalCreate(2, SetDatetimeModalComponent_Conditional_8_Conditional_2_Template, 5, 3, "div", 6);
    \u0275\u0275elementStart(3, "div", 6)(4, "label");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a-date-field", 7);
    \u0275\u0275text(8, " Date and time must be in the future ");
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, SetDatetimeModalComponent_Conditional_8_Conditional_9_Template, 11, 17, "div", 8);
    \u0275\u0275conditionalCreate(10, SetDatetimeModalComponent_Conditional_8_Conditional_10_Template, 5, 3, "div", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.resource() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.host() ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(6, 7, "FORM.DATE"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("to", ctx_r0.book_until());
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.all_day() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.allow_all_day() ? 10 : -1);
  }
}
var SetDatetimeModalComponent = class _SetDatetimeModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._settings = inject(SettingsService);
    this.host = signal(
      this._data.host,
      ...ngDevMode ? [{ debugName: "host" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = new FormGroup({
      user: new FormControl(this._data.user),
      date: new FormControl(this._data.date),
      duration: new FormControl(this._data.duration),
      all_day: new FormControl(this._data.all_day ?? false)
    });
    this.book_until = signal(
      this._data.until,
      ...ngDevMode ? [{ debugName: "book_until" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resource_type = signal(
      this._data.resource_type || "Resource",
      ...ngDevMode ? [{ debugName: "resource_type" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resource = signal(
      this._data.resource,
      ...ngDevMode ? [{ debugName: "resource" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_all_day = signal(
      this._data.allow_all_day ?? false,
      ...ngDevMode ? [{ debugName: "allow_all_day" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bookable_hours = signal(
      this._data.bookable_hours ?? null,
      ...ngDevMode ? [{ debugName: "bookable_hours" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.all_day = toSignal(this.form.controls.all_day.valueChanges, {
      initialValue: this.form.controls.all_day.value
    });
    this.use_24hr_time = settingSignal("use_24_hour_time", false);
  }
  ngOnInit() {
    if (this.bookable_hours()) {
      const aligned_date = alignDateToBookableHours(this.form.value.date, this.bookable_hours());
      if (aligned_date !== this.form.value.date) {
        this.form.patchValue({ date: aligned_date });
      }
    }
    this.form.controls.date.valueChanges.subscribe((date) => {
      if (this.bookable_hours() && date) {
        const aligned = alignDateToBookableHours(date, this.bookable_hours());
        if (aligned !== date) {
          this.form.patchValue({ date: aligned });
        }
      }
    });
    this.form.controls.all_day.valueChanges.subscribe((all_day) => {
      if (all_day) {
        this.form.controls.duration.disable();
      } else {
        this.form.controls.duration.enable();
      }
    });
    if (this._data.all_day) {
      this.form.controls.duration.disable();
    }
  }
  static {
    this.\u0275fac = function SetDatetimeModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SetDatetimeModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SetDatetimeModalComponent, selectors: [["set-datetime-modal"]], decls: 13, vars: 11, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "flex", "h-14", "w-[calc(100%-1rem)]", "items-center", "justify-between", "rounded-sm", "border-none", "p-2"], [1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "w-[32rem]", "max-w-[85vw]", "px-4", 3, "formGroup"], [1, "border-base-300", "flex", "justify-end", "border-t", "p-2"], ["btn", "", "ripple", "", 1, "mx-2", "w-32", 3, "appDialogClose"], [1, "flex", "flex-col"], ["formControlName", "date", 3, "to"], [1, "flex", "flex-col", "sm:flex-row", "sm:gap-4"], [1, "mb-2", "flex", "justify-end"], [1, "border-base-200", "mb-4", "w-full", "rounded-sm", "border", "px-4", "py-3"], ["formControlName", "user", 1, "mb-4"], [1, "flex", "min-w-0", "flex-1", "flex-col"], [3, "ngModelChange", "ngModel", "ngModelOptions", "range", "use_24hr"], ["formControlName", "duration", 3, "time", "max", "min", "step", "end_time", "use_24hr"], [1, "flex", "items-center", "gap-2"], ["type", "checkbox", "formControlName", "all_day"]], template: function SetDatetimeModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 2);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementStart(6, "icon");
        \u0275\u0275text(7, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(8, SetDatetimeModalComponent_Conditional_8_Template, 11, 9, "main", 3);
        \u0275\u0275elementStart(9, "footer", 4)(10, "button", 5);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "EXPLORE.BOOKING_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 7, "COMMON.CLOSE"));
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.form ? 8 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("appDialogClose", ctx.form.value);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 9, "COMMON.SAVE"), " ");
      }
    }, dependencies: [
      DialogCloseDirective,
      IconComponent,
      DurationFieldComponent,
      TimeFieldComponent,
      DateFieldComponent,
      UserSearchFieldComponent,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      NgModel,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SetDatetimeModalComponent, [{
    type: Component,
    args: [{ selector: "set-datetime-modal", template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{ 'EXPLORE.BOOKING_HEADER' | translate }}
            </h2>
            <button
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                icon
                ripple
                appDialogClose
            >
                <icon>close</icon>
            </button>
        </header>
        @if (form) {
            <main [formGroup]="form" class="w-[32rem] max-w-[85vw] px-4">
                @if (resource()) {
                    <div class="flex flex-col">
                        <label>{{ resource_type() }}:</label>
                        <div
                            class="border-base-200 mb-4 w-full rounded-sm border px-4 py-3"
                        >
                            {{
                                resource().name ||
                                    resource().map_id ||
                                    'Unknown Resource'
                            }}
                        </div>
                    </div>
                }
                @if (host()) {
                    <div class="flex flex-col">
                        <label>{{ 'FORM.HOST' | translate }}:</label>
                        <a-user-search-field
                            formControlName="user"
                            class="mb-4"
                        ></a-user-search-field>
                    </div>
                }
                <div class="flex flex-col">
                    <label>{{ 'FORM.DATE' | translate }}:</label>
                    <a-date-field [to]="book_until()" formControlName="date">
                        Date and time must be in the future
                    </a-date-field>
                </div>
                @if (!all_day()) {
                    <div class="flex flex-col sm:flex-row sm:gap-4">
                        <div class="flex min-w-0 flex-1 flex-col">
                            <label>{{ 'FORM.TIME_START' | translate }}:</label>
                            <a-time-field
                                [ngModel]="form.value.date"
                                (ngModelChange)="
                                    form.patchValue({ date: $event })
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [range]="bookable_hours()"
                                [use_24hr]="use_24hr_time()"
                            ></a-time-field>
                        </div>
                        <div class="flex min-w-0 flex-1 flex-col">
                            <label>{{ 'FORM.TIME_END' | translate }}:</label>
                            <a-duration-field
                                formControlName="duration"
                                [time]="form.get('date')?.value"
                                [max]="10 * 60"
                                [min]="60"
                                [step]="60"
                                [end_time]="bookable_hours()?.end"
                                [use_24hr]="use_24hr_time()"
                            >
                            </a-duration-field>
                        </div>
                    </div>
                }
                @if (allow_all_day()) {
                    <div class="mb-2 flex justify-end">
                        <label class="flex items-center gap-2">
                            <input type="checkbox" formControlName="all_day" />
                            {{ 'COMMON.ALL_DAY' | translate }}
                        </label>
                    </div>
                }
            </main>
        }
        <footer class="border-base-300 flex justify-end border-t p-2">
            <button btn ripple [appDialogClose]="form.value" class="mx-2 w-32">
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </footer>
    `, imports: [
      DialogCloseDirective,
      IconComponent,
      DurationFieldComponent,
      TimeFieldComponent,
      DateFieldComponent,
      UserSearchFieldComponent,
      FormsModule,
      ReactiveFormsModule,
      TranslatePipe
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SetDatetimeModalComponent, { className: "SetDatetimeModalComponent", filePath: "libs/explore/src/lib/set-datetime-modal.component.ts", lineNumber: 134 });
})();

// libs/explore/src/lib/explore-booking-rules.ts
function jsonNumber(value) {
  if (typeof value === "number")
    return value;
  if (typeof value === "string" && value.trim() && !isNaN(+value)) {
    return +value;
  }
  return void 0;
}
function jsonRange(value) {
  if (!Array.isArray(value) || value.length !== 2)
    return void 0;
  const [start, end] = value;
  return typeof start === "number" && typeof end === "number" ? [start, end] : void 0;
}
function toConditions(data) {
  const conditions = {};
  for (const key of [
    "groups",
    "locations",
    "resource_ids",
    "tags"
  ]) {
    if (Array.isArray(data[key]))
      conditions[key] = jsonStrings(data[key]);
  }
  for (const key of ["min_length", "max_length"]) {
    const value = jsonNumber(data[key]);
    if (value !== void 0)
      conditions[key] = value;
  }
  for (const key of ["is_before", "is_after"]) {
    const value = data[key];
    if (typeof value === "string")
      conditions[key] = value;
  }
  for (const key of ["is_between", "is_period"]) {
    const value = jsonRange(data[key]);
    if (value)
      conditions[key] = value;
  }
  return conditions;
}
function toBookingRuleset(data) {
  const rules_data = jsonRecord(data["rules"]);
  const rules = {};
  for (const key of ["auto_approve", "hidden"]) {
    const value = rules_data[key];
    if (typeof value === "boolean")
      rules[key] = value;
  }
  const { id, name, zone } = data;
  return __spreadProps(__spreadValues(__spreadValues({}, typeof id === "string" ? { id } : {}), typeof name === "string" ? { name } : {}), {
    zone: typeof zone === "string" ? zone : "",
    rules,
    conditions: toConditions(jsonRecord(data["conditions"]))
  });
}
function bookingRulesetsFromJson(details) {
  return jsonRecords(details).map(toBookingRuleset);
}
function loadBookingRules(building_id, type, options = {}) {
  const name = `${type}_booking_rules`;
  return metadata_exports.show({ id: building_id, name }, { signal: options.signal }).then(orThrow).then((data) => bookingRulesetsFromJson(data[name]?.details)).catch(() => []);
}

// libs/explore/src/lib/explore-desk-info.component.ts
function ExploreDeskInfoComponent_ng_template_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.display_user(), " ");
  }
}
function ExploreDeskInfoComponent_ng_template_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.department(), " ");
  }
}
function ExploreDeskInfoComponent_ng_template_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "uppercase");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap("text-light border-base-100 rounded-sm border p-1 px-2 capitalize shadow-sm " + ctx_r0.status());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, ctx_r0.status() === "not-bookable" ? "COMMON.STATUS_NOT_BOOKABLE" : "COMMON.STATUS_" + \u0275\u0275pipeBind1(3, 3, ctx_r0.status())), " ");
  }
}
function ExploreDeskInfoComponent_ng_template_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "icon");
    \u0275\u0275text(2, "alarm");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" Free ", ctx_r0.current_booking() ? "at" : "until", " ", \u0275\u0275pipeBind2(5, 2, ctx_r0.current_booking() ? ctx_r0.current_booking().date_end : ctx_r0.next_booking().date, "shortTime"), " ");
  }
}
function ExploreDeskInfoComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275element(2, "div", 4);
    \u0275\u0275elementStart(3, "div", 5)(4, "div", 6)(5, "h4", 7);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ExploreDeskInfoComponent_ng_template_1_Conditional_7_Template, 2, 1, "p", 8);
    \u0275\u0275conditionalCreate(8, ExploreDeskInfoComponent_ng_template_1_Conditional_8_Template, 2, 1, "p", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, ExploreDeskInfoComponent_ng_template_1_Conditional_9_Template, 5, 7, "div", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, ExploreDeskInfoComponent_ng_template_1_Conditional_10_Template, 6, 5, "div", 10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap("bg-base-100 pointer-events-none absolute top-0 left-0 w-64 p-1 shadow-sm " + ctx_r0.x_pos() + " " + ctx_r0.y_pos());
    \u0275\u0275property("id", ctx_r0.map_id());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r0.name() || ctx_r0.map_id() || ctx_r0.id(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.display_user() ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.display_user() && ctx_r0.department() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.status() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.next_booking() || ctx_r0.current_booking() ? 10 : -1);
  }
}
var ExploreDeskInfoComponent = class _ExploreDeskInfoComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._details = inject(MAP_FEATURE_DATA);
    this._element = inject(ElementRef);
    this.status = computed(
      () => this._details.status?.(),
      ...ngDevMode ? [{ debugName: "status" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.id = signal(
      this._details.id,
      ...ngDevMode ? [{ debugName: "id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_id = signal(
      this._details.map_id,
      ...ngDevMode ? [{ debugName: "map_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.name = signal(
      this._details.name,
      ...ngDevMode ? [{ debugName: "name" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user = this._details.user;
    this.start = signal(
      this._details.start,
      ...ngDevMode ? [{ debugName: "start" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.end = signal(
      this._details.end,
      ...ngDevMode ? [{ debugName: "end" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.department = signal(
      this._details.department,
      ...ngDevMode ? [{ debugName: "department" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bookings = this._details.bookings;
    this.date = signal(
      this._details.date || Date.now(),
      ...ngDevMode ? [{ debugName: "date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.now = signal(
      Date.now(),
      ...ngDevMode ? [{ debugName: "now" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_time = computed(
      () => isSameDay(this.date(), Date.now()) ? this.now() : this.date(),
      ...ngDevMode ? [{ debugName: "active_time" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.next_booking = computed(
      () => this.bookings?.().filter((booking) => booking.date > this.active_time() && isSameDay(booking.date, this.date())).sort((a, b) => a.date - b.date)[0],
      ...ngDevMode ? [{ debugName: "next_booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.current_booking = computed(
      () => this.bookings?.().find((booking) => this.active_time() >= booking.date && this.active_time() < booking.date_end),
      ...ngDevMode ? [{ debugName: "current_booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.display_booking = computed(
      () => this.next_booking() || null,
      ...ngDevMode ? [{ debugName: "display_booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.display_user = computed(
      () => this.display_booking()?.user_name || this.display_booking()?.booked_by_name || this.user?.(),
      ...ngDevMode ? [{ debugName: "display_user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.display_start = computed(
      () => this.display_booking()?.date || this.start(),
      ...ngDevMode ? [{ debugName: "display_start" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.display_end = computed(
      () => this.display_booking()?.date_end || this.end(),
      ...ngDevMode ? [{ debugName: "display_end" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.y_pos = signal(
      "top",
      ...ngDevMode ? [{ debugName: "y_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.x_pos = signal(
      "left",
      ...ngDevMode ? [{ debugName: "x_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    setTimeout(() => this.updatePosition(), 200);
    this.interval("time", () => this.now.set(Date.now()), 5e3);
  }
  updatePosition(tries = 0) {
    const parent = this._element.nativeElement.parentElement?.parentElement;
    if (!parent) {
      if (tries < 10)
        setTimeout(() => this.updatePosition(tries + 1), 200);
      return;
    }
    const box = parent?.getBoundingClientRect();
    const wbox = document.body?.getBoundingClientRect();
    this.y_pos.set(box.y >= wbox.height / 2 ? "bottom" : "top");
    this.x_pos.set(box.x >= wbox.width / 2 ? "right" : "left");
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ExploreDeskInfoComponent_BaseFactory;
      return function ExploreDeskInfoComponent_Factory(__ngFactoryType__) {
        return (\u0275ExploreDeskInfoComponent_BaseFactory || (\u0275ExploreDeskInfoComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ExploreDeskInfoComponent)))(__ngFactoryType__ || _ExploreDeskInfoComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreDeskInfoComponent, selectors: [["explore-desk-info"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 8, consts: [["desk_tooltip", ""], ["customTooltip", "", 1, "pointer-events-auto", "relative", "z-20", "h-full", "w-full", 3, "mouseenter", "touchdown", "content", "backdrop", "xPosition", "yPosition", "hover", "delay"], ["name", "space-info", 3, "id"], [1, "border-base-200", "rounded-md", "border", "p-1"], [1, "triangle", "absolute"], [1, "flex", "w-full", "items-center", "space-x-4"], [1, "flex", "flex-1", "flex-col", "px-2", "py-1"], ["map-id", "", 1, "m-0", "truncate", "font-medium"], ["user", "", 1, "text-xs"], [1, "relative", "flex", "flex-wrap", "text-sm"], [1, "mt-1", "flex", "items-center", "space-x-2", "px-2", "pb-2", "text-sm"], ["status", ""]], template: function ExploreDeskInfoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275listener("mouseenter", function ExploreDeskInfoComponent_Template_div_mouseenter_0_listener() {
          return ctx.updatePosition();
        })("touchdown", function ExploreDeskInfoComponent_Template_div_touchdown_0_listener() {
          return ctx.updatePosition();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(1, ExploreDeskInfoComponent_ng_template_1_Template, 11, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const desk_tooltip_r2 = \u0275\u0275reference(2);
        \u0275\u0275property("content", desk_tooltip_r2)("backdrop", false)("xPosition", "center")("yPosition", "center")("hover", true)("delay", 3e3);
        \u0275\u0275attribute("id", ctx.id())("map_id", ctx.map_id());
      }
    }, dependencies: [
      CommonModule,
      CustomTooltipComponent,
      IconComponent,
      UpperCasePipe,
      DatePipe,
      TranslatePipe
    ], styles: ["\n.top.left[_ngcontent-%COMP%] {\n  border-radius: 0 0.5rem 0.5rem 0.5rem;\n}\n.top.right[_ngcontent-%COMP%] {\n  border-radius: 0.5rem 0 0.5rem 0.5rem;\n}\n.bottom.left[_ngcontent-%COMP%] {\n  border-radius: 0.5rem 0.5rem 0.5rem 0;\n}\n.bottom.right[_ngcontent-%COMP%] {\n  border-radius: 0.5rem 0.5rem 0 0.5rem;\n}\n.triangle[_ngcontent-%COMP%] {\n  width: 0px;\n  height: 0px;\n  border-style: solid;\n  transform: rotate(0deg);\n}\n.top.left[_ngcontent-%COMP%]   .triangle[_ngcontent-%COMP%] {\n  top: 0.25rem;\n  left: 0.25rem;\n  border-width: 0.5rem 0.5rem 0 0;\n  border-color: currentColor transparent transparent transparent;\n}\n.top.right[_ngcontent-%COMP%]   .triangle[_ngcontent-%COMP%] {\n  top: 0.25rem;\n  right: 0.25rem;\n  border-width: 0.5rem 0 0 0.5rem;\n  border-color: currentColor transparent transparent transparent;\n}\n.bottom.left[_ngcontent-%COMP%]   .triangle[_ngcontent-%COMP%] {\n  bottom: 0.25rem;\n  left: 0.25rem;\n  border-width: 0 0.5rem 0.5rem 0;\n  border-color: transparent transparent currentColor transparent;\n}\n.bottom.right[_ngcontent-%COMP%]   .triangle[_ngcontent-%COMP%] {\n  bottom: 0.25rem;\n  right: 0.25rem;\n  border-width: 0 0 0.5rem 0.5rem;\n  border-color: transparent transparent currentColor transparent;\n}\n[status][_ngcontent-%COMP%] {\n  background-color: var(--%NS%success);\n  color: var(--%NS%success-content);\n}\n[status].busy[_ngcontent-%COMP%] {\n  background-color: var(--%NS%error);\n  color: var(--%NS%error-content);\n}\n[status].pending[_ngcontent-%COMP%] {\n  background-color: var(--%NS%warn);\n  color: var(--%NS%warn-content);\n}\n[status].not-bookable[_ngcontent-%COMP%] {\n  background-color: var(--%NS%base-300);\n}\n/*# sourceMappingURL=explore-desk-info.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreDeskInfoComponent, [{
    type: Component,
    args: [{ selector: "explore-desk-info", template: `
        <div
            customTooltip
            [content]="desk_tooltip"
            [backdrop]="false"
            [xPosition]="'center'"
            [yPosition]="'center'"
            [hover]="true"
            [delay]="3000"
            class="pointer-events-auto relative z-20 h-full w-full"
            [attr.id]="id()"
            [attr.map_id]="map_id()"
            (mouseenter)="updatePosition()"
            (touchdown)="updatePosition()"
        ></div>
        <ng-template #desk_tooltip>
            <div
                name="space-info"
                [id]="map_id()"
                [class]="
                    'bg-base-100 pointer-events-none absolute top-0 left-0 w-64 p-1 shadow-sm ' +
                    x_pos() +
                    ' ' +
                    y_pos()
                "
            >
                <div class="border-base-200 rounded-md border p-1">
                    <div class="triangle absolute"></div>
                    <div class="flex w-full items-center space-x-4">
                        <div class="flex flex-1 flex-col px-2 py-1">
                            <h4 map-id class="m-0 truncate font-medium">
                                {{ name() || map_id() || id() }}
                            </h4>
                            @if (display_user()) {
                                <p user class="text-xs">
                                    {{ display_user() }}
                                </p>
                            }
                            @if (display_user() && department()) {
                                <p user class="text-xs">
                                    {{ department() }}
                                </p>
                            }
                        </div>
                        @if (status()) {
                            <div class="relative flex flex-wrap text-sm">
                                <div
                                    status
                                    [class]="
                                        'text-light border-base-100 rounded-sm border p-1 px-2 capitalize shadow-sm ' +
                                        status()
                                    "
                                >
                                    {{
                                        (status() === 'not-bookable'
                                            ? 'COMMON.STATUS_NOT_BOOKABLE'
                                            : 'COMMON.STATUS_' +
                                              (status() | uppercase)
                                        ) | translate
                                    }}
                                </div>
                            </div>
                        }
                    </div>
                    @if (next_booking() || current_booking()) {
                        <div
                            class="mt-1 flex items-center space-x-2 px-2 pb-2 text-sm"
                        >
                            <icon>alarm</icon>
                            <div>
                                Free
                                {{ current_booking() ? 'at' : 'until' }}
                                {{
                                    (current_booking()
                                        ? current_booking().date_end
                                        : next_booking().date
                                    ) | date: 'shortTime'
                                }}
                            </div>
                        </div>
                    }
                </div>
            </div>
        </ng-template>
    `, imports: [
      CommonModule,
      CustomTooltipComponent,
      IconComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;be9e427f23d2cfa533bc3f1a2b3a60abe03093f3828dce67e30b4276b95b0771;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-desk-info.component.ts */\n.top.left {\n  border-radius: 0 0.5rem 0.5rem 0.5rem;\n}\n.top.right {\n  border-radius: 0.5rem 0 0.5rem 0.5rem;\n}\n.bottom.left {\n  border-radius: 0.5rem 0.5rem 0.5rem 0;\n}\n.bottom.right {\n  border-radius: 0.5rem 0.5rem 0 0.5rem;\n}\n.triangle {\n  width: 0px;\n  height: 0px;\n  border-style: solid;\n  transform: rotate(0deg);\n}\n.top.left .triangle {\n  top: 0.25rem;\n  left: 0.25rem;\n  border-width: 0.5rem 0.5rem 0 0;\n  border-color: currentColor transparent transparent transparent;\n}\n.top.right .triangle {\n  top: 0.25rem;\n  right: 0.25rem;\n  border-width: 0.5rem 0 0 0.5rem;\n  border-color: currentColor transparent transparent transparent;\n}\n.bottom.left .triangle {\n  bottom: 0.25rem;\n  left: 0.25rem;\n  border-width: 0 0.5rem 0.5rem 0;\n  border-color: transparent transparent currentColor transparent;\n}\n.bottom.right .triangle {\n  bottom: 0.25rem;\n  right: 0.25rem;\n  border-width: 0 0 0.5rem 0.5rem;\n  border-color: transparent transparent currentColor transparent;\n}\n[status] {\n  background-color: var(--success);\n  color: var(--success-content);\n}\n[status].busy {\n  background-color: var(--error);\n  color: var(--error-content);\n}\n[status].pending {\n  background-color: var(--warn);\n  color: var(--warn-content);\n}\n[status].not-bookable {\n  background-color: var(--base-300);\n}\n/*# sourceMappingURL=explore-desk-info.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreDeskInfoComponent, { className: "ExploreDeskInfoComponent", filePath: "libs/explore/src/lib/explore-desk-info.component.ts", lineNumber: 220 });
})();

// libs/explore/src/lib/explore-device-info.component.ts
function ExploreDeviceInfoComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 5);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleMap("height: " + ctx_r1.diameter() + "%; width: " + ctx_r1.diameter() + "%;");
  }
}
function ExploreDeviceInfoComponent_ng_template_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "EXPLORE.DEVICE_MAC"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mac(), " ");
  }
}
function ExploreDeviceInfoComponent_ng_template_4_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "EXPLORE.DEVICE_MANUFACTURER"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.manufacturer(), " ");
  }
}
function ExploreDeviceInfoComponent_ng_template_4_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "EXPLORE.DEVICE_OS"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.os(), " ");
  }
}
function ExploreDeviceInfoComponent_ng_template_4_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "EXPLORE.DEVICE_SSID"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.ssid(), " ");
  }
}
function ExploreDeviceInfoComponent_ng_template_4_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const device_user_r3 = \u0275\u0275readContextLet(3);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "EXPLORE.DEVICE_USERNAME"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", device_user_r3?.name || device_user_r3?.username || ctx_r1.username(), " ");
  }
}
function ExploreDeviceInfoComponent_ng_template_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const device_user_r3 = \u0275\u0275readContextLet(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "COMMON.TYPE"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", device_user_r3.type, " ");
  }
}
function ExploreDeviceInfoComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "div", 7);
    \u0275\u0275elementStart(2, "div", 8);
    \u0275\u0275declareLet(3);
    \u0275\u0275conditionalCreate(4, ExploreDeviceInfoComponent_ng_template_4_Conditional_4_Template, 5, 4, "p", 9);
    \u0275\u0275elementStart(5, "p")(6, "label");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p")(11, "label");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, ExploreDeviceInfoComponent_ng_template_4_Conditional_15_Template, 5, 4, "p", 10);
    \u0275\u0275conditionalCreate(16, ExploreDeviceInfoComponent_ng_template_4_Conditional_16_Template, 5, 4, "p", 11);
    \u0275\u0275conditionalCreate(17, ExploreDeviceInfoComponent_ng_template_4_Conditional_17_Template, 5, 4, "p", 12);
    \u0275\u0275conditionalCreate(18, ExploreDeviceInfoComponent_ng_template_4_Conditional_18_Template, 5, 4, "p", 13);
    \u0275\u0275conditionalCreate(19, ExploreDeviceInfoComponent_ng_template_4_Conditional_19_Template, 5, 4, "p", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    const device_user_r4 = \u0275\u0275storeLet(ctx_r1.user());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mac() && !ctx_r1.hide_fields().includes("mac") ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(8, 11, "EXPLORE.DEVICE_ACCURACY"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.variance(), "m ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(13, 13, "EXPLORE.DEVICE_LAST_SEEN"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.last_seen(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.manufacturer() && !ctx_r1.hide_fields().includes("manufacturer") ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.os() && !ctx_r1.hide_fields().includes("os") ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.ssid() && !ctx_r1.hide_fields().includes("ssid") ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.username() && !ctx_r1.hide_fields().includes("username") ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(device_user_r4 && !ctx_r1.hide_fields().includes("user") ? 19 : -1);
  }
}
var EMPTY = [];
var ExploreDeviceInfoComponent = class _ExploreDeviceInfoComponent {
  get _distance() {
    return Math.abs(differenceInMinutes((this._details.last_seen || 0) * 1e3, /* @__PURE__ */ new Date()));
  }
  get _distance_color() {
    return this._distance < 10 ? "#43a047" : this._distance < 20 ? "#ffb300" : "#e53935";
  }
  constructor() {
    this._details = inject(MAP_FEATURE_DATA);
    this._settings = inject(SettingsService);
    this._element = inject(ElementRef);
    this.username = signal(
      "",
      ...ngDevMode ? [{ debugName: "username" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_radius = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_radius" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user = signal(
      this._details.user,
      ...ngDevMode ? [{ debugName: "user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mac = signal(
      this._details.mac,
      ...ngDevMode ? [{ debugName: "mac" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.manufacturer = signal(
      this._details.manufacturer,
      ...ngDevMode ? [{ debugName: "manufacturer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.os = signal(
      this._details.os,
      ...ngDevMode ? [{ debugName: "os" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ssid = signal(
      this._details.ssid,
      ...ngDevMode ? [{ debugName: "ssid" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.variance = signal(
      this._details.variance?.toFixed(2),
      ...ngDevMode ? [{ debugName: "variance" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bg_color = computed(
      () => this._details.bg_color || this._distance_color,
      ...ngDevMode ? [{ debugName: "bg_color" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = signal(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_fields = computed(
      () => {
        return this._settings.get("app.explore.hide_device_fields") || EMPTY;
      },
      ...ngDevMode ? [{ debugName: "hide_fields" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.last_seen = computed(
      () => {
        return formatDistanceToNow((this._details.last_seen || 0) * 1e3, {
          addSuffix: true
        });
      },
      ...ngDevMode ? [{ debugName: "last_seen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.y_pos = signal(
      "top",
      ...ngDevMode ? [{ debugName: "y_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.x_pos = signal(
      "start",
      ...ngDevMode ? [{ debugName: "x_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.diameter = computed(
      () => {
        return this._details.variance * 100 * this.zoom();
      },
      ...ngDevMode ? [{ debugName: "diameter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    afterNextRender(() => this._initPosition());
  }
  _initPosition(tries = 0) {
    if (tries > 10)
      return;
    const parent = this._element.nativeElement.parentElement?.parentElement;
    if (!parent) {
      setTimeout(() => this._initPosition(++tries), 200);
      return;
    }
    const position = {
      y: parseInt(parent.style.top, 10) / 100,
      x: parseInt(parent.style.left, 10) / 100
    };
    this.y_pos.set(position.y >= 0.5 ? "bottom" : "top");
    this.x_pos.set(position.x >= 0.5 ? "end" : "start");
  }
  async loadUser() {
    if (this.username())
      return;
    const mod = getModule(this._details.system, "LocationServices");
    if (!mod)
      return;
    this.username.set("Loading...");
    const details = await mod.execute("check_ownership_of", [this.mac()]).catch(() => null);
    this.username.set(details && details.assigned_to ? details.assigned_to : "");
  }
  static {
    this.\u0275fac = function ExploreDeviceInfoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreDeviceInfoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreDeviceInfoComponent, selectors: [["", "explore-device-info", ""]], decls: 6, vars: 8, consts: [["dot", ""], ["device_tooltip", ""], ["name", "radius", 1, "radius", "center", "border-info", "bg-info", "absolute", "rounded-full", "border-8", "border-dashed", "border-blue-600", "opacity-30", 3, "style"], ["shadow", "", "customTooltip", "", 1, "center", "pointer-events-auto", "absolute", "h-8", "w-8", "rounded-full", "bg-black", "opacity-30", 3, "mouseenter", "click", "mouseleave", "content", "backdrop", "xPosition", "yPosition", "hover"], ["name", "dot", 1, "center", "pointer-events-none", "absolute", "h-3", "w-3", "rounded-full", "border-2", "border-white", "shadow-sm"], ["name", "radius", 1, "radius", "center", "border-info", "bg-info", "absolute", "rounded-full", "border-8", "border-dashed", "border-blue-600", "opacity-30"], ["name", "device-info", 1, "bg-base-100", "pointer-events-none", "top-0", "left-0", "mx-2", "w-64", "rounded-sm", "p-4", "shadow-sm"], [1, "arrow"], [1, "details"], [1, "wrap-break-word"], ["type", ""], ["os", ""], ["ssid", ""], ["username", ""], ["user", ""]], template: function ExploreDeviceInfoComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275conditionalCreate(0, ExploreDeviceInfoComponent_Conditional_0_Template, 1, 2, "div", 2);
        \u0275\u0275elementStart(1, "div", 3);
        \u0275\u0275listener("mouseenter", function ExploreDeviceInfoComponent_Template_div_mouseenter_1_listener() {
          \u0275\u0275restoreView(_r1);
          ctx.show_radius.set(true);
          return \u0275\u0275resetView(ctx.loadUser());
        })("click", function ExploreDeviceInfoComponent_Template_div_click_1_listener() {
          return ctx.show_radius.set(false);
        }, \u0275\u0275resolveWindow)("click", function ExploreDeviceInfoComponent_Template_div_click_1_listener() {
          return ctx.show_radius.set(true);
        })("mouseleave", function ExploreDeviceInfoComponent_Template_div_mouseleave_1_listener() {
          return ctx.show_radius.set(false);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(2, "div", 4, 0);
        \u0275\u0275template(4, ExploreDeviceInfoComponent_ng_template_4_Template, 20, 15, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const device_tooltip_r5 = \u0275\u0275reference(5);
        \u0275\u0275conditional(ctx.show_radius() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("content", device_tooltip_r5)("backdrop", false)("xPosition", ctx.x_pos())("yPosition", ctx.y_pos())("hover", true);
        \u0275\u0275advance();
        \u0275\u0275styleProp("background-color", ctx.bg_color());
      }
    }, dependencies: [CustomTooltipComponent, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  pointer-events: auto;\n}\n[_nghost-%COMP%]    > [name=dot][_ngcontent-%COMP%] {\n  background-color: #616161;\n}\n[_nghost-%COMP%]:hover    > [name=radius][_ngcontent-%COMP%] {\n  opacity: 1;\n}\n[name=radius][_ngcontent-%COMP%] {\n  opacity: 0;\n  transition: opacity 200ms;\n  pointer-events: none;\n}\n/*# sourceMappingURL=explore-device-info.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreDeviceInfoComponent, [{
    type: Component,
    args: [{ selector: "[explore-device-info]", template: `
        @if (show_radius()) {
            <div
                name="radius"
                class="radius center border-info bg-info absolute rounded-full border-8 border-dashed border-blue-600 opacity-30"
                [style]="
                    'height: ' + diameter() + '%; width: ' + diameter() + '%;'
                "
            ></div>
        }
        <!-- Map point overlays are 0x0, so the visible indicator is the tooltip trigger -->
        <div
            shadow
            customTooltip
            [content]="device_tooltip"
            [backdrop]="false"
            [xPosition]="x_pos()"
            [yPosition]="y_pos()"
            [hover]="true"
            class="center pointer-events-auto absolute h-8 w-8 rounded-full bg-black opacity-30"
            (mouseenter)="show_radius.set(true); loadUser()"
            (window:click)="show_radius.set(false)"
            (click)="show_radius.set(true)"
            (mouseleave)="show_radius.set(false)"
        ></div>
        <div
            name="dot"
            #dot
            class="center pointer-events-none absolute h-3 w-3 rounded-full border-2 border-white shadow-sm"
            [style.background-color]="bg_color()"
        ></div>

        <ng-template #device_tooltip>
            <div
                name="device-info"
                class="bg-base-100 pointer-events-none top-0 left-0 mx-2 w-64 rounded-sm p-4 shadow-sm"
            >
                <div class="arrow"></div>
                <div class="details">
                    @let device_user = user();
                    @if (mac() && !hide_fields().includes('mac')) {
                        <p class="wrap-break-word">
                            <label
                                >{{ 'EXPLORE.DEVICE_MAC' | translate }}:</label
                            >
                            {{ mac() }}
                        </p>
                    }
                    <p>
                        <label
                            >{{ 'EXPLORE.DEVICE_ACCURACY' | translate }}:</label
                        >
                        {{ variance() }}m
                    </p>
                    <p>
                        <label
                            >{{
                                'EXPLORE.DEVICE_LAST_SEEN' | translate
                            }}:</label
                        >
                        {{ last_seen() }}
                    </p>
                    @if (
                        manufacturer() &&
                        !hide_fields().includes('manufacturer')
                    ) {
                        <p type>
                            <label
                                >{{
                                    'EXPLORE.DEVICE_MANUFACTURER' | translate
                                }}:</label
                            >
                            {{ manufacturer() }}
                        </p>
                    }
                    @if (os() && !hide_fields().includes('os')) {
                        <p os>
                            <label
                                >{{ 'EXPLORE.DEVICE_OS' | translate }}:</label
                            >
                            {{ os() }}
                        </p>
                    }
                    @if (ssid() && !hide_fields().includes('ssid')) {
                        <p ssid>
                            <label
                                >{{ 'EXPLORE.DEVICE_SSID' | translate }}:</label
                            >
                            {{ ssid() }}
                        </p>
                    }
                    @if (username() && !hide_fields().includes('username')) {
                        <p username>
                            <label
                                >{{
                                    'EXPLORE.DEVICE_USERNAME' | translate
                                }}:</label
                            >
                            {{
                                device_user?.name ||
                                    device_user?.username ||
                                    username()
                            }}
                        </p>
                    }
                    @if (device_user && !hide_fields().includes('user')) {
                        <p user>
                            <label>{{ 'COMMON.TYPE' | translate }}:</label>
                            {{ device_user.type }}
                        </p>
                    }
                </div>
            </div>
        </ng-template>
    `, imports: [TranslatePipe, CustomTooltipComponent], styles: ["/* angular:styles/component:css;9939b96a3826add6f4c5b0fbbef0c7444ff148d81d00a9d87a90d1a088d1447c;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-device-info.component.ts */\n:host {\n  pointer-events: auto;\n}\n:host > [name=dot] {\n  background-color: #616161;\n}\n:host:hover > [name=radius] {\n  opacity: 1;\n}\n[name=radius] {\n  opacity: 0;\n  transition: opacity 200ms;\n  pointer-events: none;\n}\n/*# sourceMappingURL=explore-device-info.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreDeviceInfoComponent, { className: "ExploreDeviceInfoComponent", filePath: "libs/explore/src/lib/explore-device-info.component.ts", lineNumber: 170 });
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
  const model2 = signal(
    eventFormValue(event),
    ...ngDevMode ? [{ debugName: "model" }] : (
      /* istanbul ignore next */
      []
    )
  );
  guardModelUndefinedWrites(model2, eventFormValue(new CalendarEvent()));
  const event_form = form(model2, (p) => {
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
  onFieldChange(model2, (v) => v.organiser, (organiser) => (
    // Coalesce to '' so the `host` sub-field is never removed from the
    // FieldTree (an undefined value breaks its `required`/`[formField]`).
    model2.update((m) => __spreadProps(__spreadValues({}, m), {
      host: organiser?.email ?? ""
    }))
  ), injector);
  onFieldChange(model2, (v) => v.resources, (resources) => model2.update((m) => __spreadProps(__spreadValues({}, m), {
    system: resources?.length ? resources[0] : null
  })), injector);
  onFieldChange(model2, (v) => v.date, (date) => {
    const recurrence = model2().recurrence;
    if (!recurrence?.pattern)
      return;
    if (recurrence._pattern !== "custom_display" && recurrence._pattern !== "none") {
      model2.update((m) => __spreadProps(__spreadValues({}, m), {
        recurrence: __spreadProps(__spreadValues({}, m.recurrence), {
          days_of_week: [new Date(date).getDay()]
        })
      }));
    }
  }, injector);
  const setCateringTime = () => {
    const value = model2();
    if (!value.catering?.length || !value.date)
      return;
    const event2 = {
      date: value.all_day ? startOfDay(value.date) : value.date,
      duration: value.all_day ? 24 * 60 : value.duration
    };
    if (value.catering.every((order) => +order.event?.date === +event2.date && order.event?.duration === event2.duration))
      return;
    model2.update((m) => __spreadProps(__spreadValues({}, m), {
      catering: (m.catering || []).map((order) => __spreadProps(__spreadValues({}, order), {
        event: event2
      }))
    }));
  };
  onFieldChange(model2, (v) => v.catering, setCateringTime, injector);
  const time_sync = setupFormTimeSync(model2, { on_time_change: setCateringTime }, injector);
  return { model: model2, form: event_form, time_sync, lock_start_time };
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

// libs/events/src/lib/utilities.ts
function multipleSpacesEnabled(settings) {
  return settings.get("app.events.multiple_spaces") === true || settings.get("app.events.allow_multiple_spaces") === true;
}
function newCalendarEventFromBooking(booking) {
  let attendees = [
    {
      id: booking.user_id,
      name: booking.user_name,
      email: booking.user_email,
      organizer: true
    }
  ];
  if (booking.booking_type === "visitor") {
    attendees.push(new User({
      name: booking.asset_name || booking.description,
      email: booking.asset_id,
      checked_in: booking.checked_in
    }));
  }
  attendees = attendees.concat(booking.attendees);
  return new CalendarEvent(__spreadProps(__spreadValues(__spreadValues({}, booking), booking.extension_data), {
    attendees,
    id: booking.id || booking.extension_data.id,
    host: booking.user_email,
    from_bookings: true
  }));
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
        const model2 = this._model();
        if (!model2.id)
          return false;
        const attendee_emails = attendeeEmails(model2);
        return this._initial_attendees.every((_) => attendee_emails.includes(_)) && attendee_emails.some((_) => !this._initial_attendees.includes(_)) && eventDetailsKey(model2) === this._initial_event_details;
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

// libs/explore/src/lib/explore-book-qr.component.ts
var _c04 = (a0) => ({ name: a0 });
var DEFAULT_PATH = `workplace/#/explore?space={{id}}`;
var ExploreBookQrComponent = class _ExploreBookQrComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._settings = inject(SettingsService);
    this.space = signal(
      this._data.space,
      ...ngDevMode ? [{ debugName: "space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.qr_code = signal(
      generateQRCode(`${location.origin}${(this._settings.get("app.booking_qr_path") || DEFAULT_PATH).replace("{{id}}", this._data.space?.email)}`),
      ...ngDevMode ? [{ debugName: "qr_code" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ExploreBookQrComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreBookQrComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreBookQrComponent, selectors: [["explore-book-qr"]], decls: 11, vars: 10, consts: [[1, "truncate"], [1, "flex-1"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "p-4"], [1, "m-auto", "h-64", "w-64", 3, "src"]], template: function ExploreBookQrComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header")(1, "h2", 0);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "div", 1);
        \u0275\u0275elementStart(5, "button", 2);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementStart(7, "icon");
        \u0275\u0275text(8, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "main", 3);
        \u0275\u0275element(10, "img", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, "EXPLORE.BOOK_RESOURCE", \u0275\u0275pureFunction1(8, _c04, ctx.space()?.name)), " ");
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 6, "COMMON.CLOSE"));
        \u0275\u0275advance(5);
        \u0275\u0275property("src", ctx.qr_code(), \u0275\u0275sanitizeUrl);
      }
    }, dependencies: [IconComponent, DialogCloseDirective, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreBookQrComponent, [{
    type: Component,
    args: [{ selector: "explore-book-qr", template: `
        <header>
            <h2 class="truncate">
                {{
                    'EXPLORE.BOOK_RESOURCE' | translate: { name: space()?.name }
                }}
            </h2>
            <div class="flex-1"></div>
            <button
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                icon
                ripple
                appDialogClose
            >
                <icon>close</icon>
            </button>
        </header>
        <main class="p-4">
            <img class="m-auto h-64 w-64" [src]="qr_code()" />
        </main>
    `, imports: [TranslatePipe, IconComponent, DialogCloseDirective] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreBookQrComponent, { className: "ExploreBookQrComponent", filePath: "libs/explore/src/lib/explore-book-qr.component.ts", lineNumber: 38 });
})();

// libs/explore/src/lib/explore-booking-modal.component.ts
function ExploreBookingModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ":");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "a-user-search-field", 18);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "FORM.HOST"));
    \u0275\u0275advance(5);
    \u0275\u0275property("formField", ctx_r1.form.organiser);
    \u0275\u0275control();
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-info", ctx_r1.alert()[0] === "info")("text-info-content", ctx_r1.alert()[0] === "info")("bg-warning", ctx_r1.alert()[0] === "warn")("text-warning-content", ctx_r1.alert()[0] === "warn")("bg-error", ctx_r1.alert()[0] === "closed")("text-error-content", ctx_r1.alert()[0] === "closed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.alert()[1], " ");
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" at ", \u0275\u0275pipeBind2(1, 1, ctx_r1.model().date, ctx_r1.time_format()), " ");
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275conditionalCreate(7, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Conditional_7_Template, 2, 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "FORM.DATE"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 5, ctx_r1.model().date, "mediumDate"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.model().all_day ? 7 : -1);
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "a-duration-field", 21);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 6, "FORM.DURATION"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r1.form.duration)("time", ctx_r1.model().date)("max", ctx_r1.max_duration())("end_time", ctx_r1.bookable_hours()?.end)("use_24hr", ctx_r1.use_24hr_time());
    \u0275\u0275control();
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "label", 22);
    \u0275\u0275element(2, "input", 23);
    \u0275\u0275controlCreate();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r1.form.all_day);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "COMMON.ALL_DAY"), " ");
  }
}
function ExploreBookingModalComponent_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 4)(1, "div", 7)(2, "label", 8);
    \u0275\u0275text(3, "Title");
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ":");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field");
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(9, "div", 10);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(12, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_12_Template, 8, 4, "div", 7);
    \u0275\u0275elementStart(13, "div", 7)(14, "label");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 11);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(19, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_19_Template, 2, 13, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 13);
    \u0275\u0275conditionalCreate(21, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_21_Template, 8, 8, "div", 14);
    \u0275\u0275conditionalCreate(22, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_22_Template, 5, 8, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, ExploreBookingModalComponent_Conditional_5_Conditional_0_Conditional_23_Template, 5, 4, "div", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("formField", ctx_r1.form.title);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 9, "EXPLORE.BOOKING_TITLE_REQUIRED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.can_book_for_others() ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(16, 11, "EXPLORE.BOOKING_SPACE"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.model().resources?.[0]?.display_name || ctx_r1.model().resources?.[0]?.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.alert()?.[0] ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.form.date ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.duration ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.allow_all_day() ? 23 : -1);
  }
}
function ExploreBookingModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, ExploreBookingModalComponent_Conditional_5_Conditional_0_Template, 24, 13, "main", 4);
    \u0275\u0275elementStart(1, "footer", 5)(2, "button", 6);
    \u0275\u0275listener("click", function ExploreBookingModalComponent_Conditional_5_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.form ? 0 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "COMMON.SAVE"), " ");
  }
}
function ExploreBookingModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "app-spinner", 24);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 48);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "CALENDAR_EVENT.CHECKING_AVAILABILITY"));
  }
}
var ExploreBookingModalComponent = class _ExploreBookingModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._settings = inject(SettingsService);
    this._event_form = inject(EventFormService);
    this._dialog_ref = inject(DialogRef);
    this._router = inject(Router);
    this._min_loading = signal(
      true,
      ...ngDevMode ? [{ debugName: "_min_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._min_loading() || !!this._event_form.loading(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.alert = signal(
      this._data.alert,
      ...ngDevMode ? [{ debugName: "alert" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.max_duration = settingSignal("events.max_duration", 8 * 60);
    this.bookable_hours = settingSignal("events.bookable_hours", null);
    this.can_book_for_others = settingSignal("events.can_book_for_others", false);
    this.use_24hr_time = settingSignal("use_24_hour_time", false);
    this.time_format = computed(
      () => this.use_24hr_time() ? "HH:mm" : "h:mm a",
      ...ngDevMode ? [{ debugName: "time_format" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_all_day = settingSignal("events.allow_all_day", false);
  }
  get form() {
    return this._event_form.form;
  }
  get model() {
    return this._event_form.model;
  }
  ngOnInit() {
    if (!this._data.space) {
      notifyError("Error intialising Ad-hoc booking form. [Space missing]");
      console.error("Book Modal Data:", this._data);
      this._dialog_ref.close();
      return;
    }
    this._event_form.newForm();
    this.model.update((m) => __spreadProps(__spreadValues({}, m), {
      resources: [this._data.space],
      host: currentUser().email,
      organiser: currentUser()
    }));
    setTimeout(() => this._min_loading.set(false), 500);
  }
  /**
   * Save the booking. On failure, show the error and keep the modal open.
   * The template calls this without a handler, so it must not reject.
   */
  async save() {
    try {
      await this._event_form.postForm();
    } catch (e) {
      notifyError(e);
      return;
    }
    if (this._settings.app_name.toLowerCase().includes("workplace")) {
      this._router.navigate(["/book", "meeting", "success"]);
    } else {
      notifySuccess(i18n("EXPLORE.BOOKING_SUCCESS"));
    }
    this._dialog_ref.close();
  }
  static {
    this.\u0275fac = function ExploreBookingModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreBookingModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreBookingModalComponent, selectors: [["explore-booking-modal"]], decls: 7, vars: 5, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "flex", "h-14", "w-[calc(100%-1rem)]", "items-center", "justify-between", "rounded-sm", "border-none", "p-2"], [1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], ["load", "", 1, "flex", "h-64", "flex-col", "items-center", "justify-center"], [1, "w-[32rem]", "max-w-[85vw]", "px-4"], [1, "border-base-300", "flex", "justify-end", "border-t", "p-2"], ["btn", "", "ripple", "", 1, "mx-2", "w-32", 3, "click"], [1, "flex", "flex-col"], ["for", "title"], ["id", "title", "placeholder", "Booking Title", 3, "formField"], ["error", ""], ["name", "space", 1, "border-base-200", "mb-4", "w-full", "rounded-sm", "border", "px-4", "py-3"], [1, "-mt-2", "mb-4", "rounded-sm", "px-2", "py-1", "text-xs", 3, "bg-info", "text-info-content", "bg-warning", "text-warning-content", "bg-error", "text-error-content"], [1, "flex", "flex-col", "sm:flex-row", "sm:gap-4"], [1, "flex", "w-full", "min-w-48", "flex-1", "flex-col", "sm:w-auto"], [1, "flex", "w-full", "flex-col", "sm:w-auto"], [1, "mb-2", "flex", "justify-end"], ["for", "host"], [1, "mb-4", 3, "formField"], [1, "-mt-2", "mb-4", "rounded-sm", "px-2", "py-1", "text-xs"], [1, "border-base-200", "mb-4", "w-full", "rounded-sm", "border", "px-4", "py-3"], [1, "w-full", 3, "formField", "time", "max", "end_time", "use_24hr"], [1, "flex", "items-center", "gap-2"], ["type", "checkbox", 3, "formField"], [1, "m-4", 3, "diameter"]], template: function ExploreBookingModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, ExploreBookingModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, ExploreBookingModalComponent_Conditional_5_Template, 5, 4)(6, ExploreBookingModalComponent_Conditional_6_Template, 5, 4, "div", 3);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "EXPLORE.BOOKING_HEADER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 5 : 6);
      }
    }, dependencies: [
      SpinnerComponent,
      DurationFieldComponent,
      UserSearchFieldComponent,
      FormFieldComponent,
      FormField,
      IconComponent,
      DialogCloseDirective,
      DatePipe,
      TranslatePipe
    ], styles: ["\nheader[_ngcontent-%COMP%] {\n  max-width: calc(100vw + 100%);\n}\n[load][_ngcontent-%COMP%] {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n}\n/*# sourceMappingURL=explore-booking-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreBookingModalComponent, [{
    type: Component,
    args: [{ selector: "explore-booking-modal", template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{ 'EXPLORE.BOOKING_HEADER' | translate }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            @if (form) {
                <main class="w-[32rem] max-w-[85vw] px-4">
                    <div class="flex flex-col">
                        <label for="title">Title<span>*</span>:</label>
                        <app-form-field>
                            <input
                                id="title"
                                [formField]="form.title"
                                placeholder="Booking Title"
                            />
                            <div error>
                                {{
                                    'EXPLORE.BOOKING_TITLE_REQUIRED' | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    @if (can_book_for_others()) {
                        <div class="flex flex-col">
                            <label for="host"
                                >{{ 'FORM.HOST' | translate
                                }}<span>*</span>:</label
                            >
                            <a-user-search-field
                                [formField]="form.organiser"
                                class="mb-4"
                            ></a-user-search-field>
                        </div>
                    }
                    <div class="flex flex-col">
                        <label
                            >{{ 'EXPLORE.BOOKING_SPACE' | translate }}:</label
                        >
                        <div
                            name="space"
                            class="border-base-200 mb-4 w-full rounded-sm border px-4 py-3"
                        >
                            {{
                                model().resources?.[0]?.display_name ||
                                    model().resources?.[0]?.name
                            }}
                        </div>
                        @if (alert()?.[0]) {
                            <div
                                class="-mt-2 mb-4 rounded-sm px-2 py-1 text-xs"
                                [class.bg-info]="alert()[0] === 'info'"
                                [class.text-info-content]="
                                    alert()[0] === 'info'
                                "
                                [class.bg-warning]="alert()[0] === 'warn'"
                                [class.text-warning-content]="
                                    alert()[0] === 'warn'
                                "
                                [class.bg-error]="alert()[0] === 'closed'"
                                [class.text-error-content]="
                                    alert()[0] === 'closed'
                                "
                            >
                                {{ alert()[1] }}
                            </div>
                        }
                    </div>
                    <div class="flex flex-col sm:flex-row sm:gap-4">
                        @if (form.date) {
                            <div
                                class="flex w-full min-w-48 flex-1 flex-col sm:w-auto"
                            >
                                <label>{{ 'FORM.DATE' | translate }}:</label>
                                <div
                                    class="border-base-200 mb-4 w-full rounded-sm border px-4 py-3"
                                >
                                    {{ model().date | date: 'mediumDate' }}
                                    @if (!model().all_day) {
                                        at
                                        {{ model().date | date: time_format() }}
                                    }
                                </div>
                            </div>
                        }
                        @if (form.duration) {
                            <div class="flex w-full flex-col sm:w-auto">
                                <label
                                    >{{ 'FORM.DURATION' | translate }}:</label
                                >
                                <a-duration-field
                                    [formField]="form.duration"
                                    [time]="model().date"
                                    [max]="max_duration()"
                                    [end_time]="bookable_hours()?.end"
                                    class="w-full"
                                    [use_24hr]="use_24hr_time()"
                                ></a-duration-field>
                            </div>
                        }
                    </div>
                    @if (allow_all_day()) {
                        <div class="mb-2 flex justify-end">
                            <label class="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    [formField]="form.all_day"
                                />
                                {{ 'COMMON.ALL_DAY' | translate }}
                            </label>
                        </div>
                    }
                </main>
            }
            <footer class="border-base-300 flex justify-end border-t p-2">
                <button btn ripple class="mx-2 w-32" (click)="save()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        } @else {
            <div load class="flex h-64 flex-col items-center justify-center">
                <app-spinner class="m-4" [diameter]="48"></app-spinner>
                <p>{{ 'CALENDAR_EVENT.CHECKING_AVAILABILITY' | translate }}</p>
            </div>
        }
    `, imports: [
      DatePipe,
      TranslatePipe,
      SpinnerComponent,
      DurationFieldComponent,
      UserSearchFieldComponent,
      FormFieldComponent,
      FormField,
      IconComponent,
      DialogCloseDirective
    ], styles: ["/* angular:styles/component:css;92dc203883c2e157fe6d9f315fef4a02ef7ca3572d438813349331b81da507b4;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-booking-modal.component.ts */\nheader {\n  max-width: calc(100vw + 100%);\n}\n[load] {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n}\n/*# sourceMappingURL=explore-booking-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreBookingModalComponent, { className: "ExploreBookingModalComponent", filePath: "libs/explore/src/lib/explore-booking-modal.component.ts", lineNumber: 197 });
})();

// libs/explore/src/lib/explore-icon.component.ts
var ExploreIconComponent = class _ExploreIconComponent {
  constructor() {
    this._details = inject(MAP_FEATURE_DATA);
    this.icon = signal(
      this._details.icon || { content: "done" },
      ...ngDevMode ? [{ debugName: "icon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.color = signal(
      this._details.color || "var(--info)",
      ...ngDevMode ? [{ debugName: "color" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.text_color = signal(
      this._details.text_color || "var(--info-content)",
      ...ngDevMode ? [{ debugName: "text_color" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ExploreIconComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreIconComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreIconComponent, selectors: [["explore-icon"]], decls: 2, vars: 5, consts: [[1, "border-base-200", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-full", "border", "shadow-sm"], [1, "text-xl", 3, "icon"]], template: function ExploreIconComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "icon", 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("background-color", ctx.color())("color", ctx.text_color());
        \u0275\u0275advance();
        \u0275\u0275property("icon", ctx.icon());
      }
    }, dependencies: [IconComponent], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  height: 100%;\n  width: 100%;\n  align-items: end;\n  justify-content: end;\n}\n/*# sourceMappingURL=explore-icon.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreIconComponent, [{
    type: Component,
    args: [{ selector: `explore-icon`, template: `
        <div
            class="border-base-200 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm"
            [style.background-color]="color()"
            [style.color]="text_color()"
        >
            <icon [icon]="icon()" class="text-xl"></icon>
        </div>
    `, imports: [IconComponent], styles: ["/* angular:styles/component:css;8d603d396af10dde7f45bddce919375913a5c5b09729ee8e6482881d125d62c7;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-icon.component.ts */\n:host {\n  display: flex;\n  height: 100%;\n  width: 100%;\n  align-items: end;\n  justify-content: end;\n}\n/*# sourceMappingURL=explore-icon.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreIconComponent, { className: "ExploreIconComponent", filePath: "libs/explore/src/lib/explore-icon.component.ts", lineNumber: 30 });
})();

// libs/users/src/lib/user.pipe.ts
var USER_LIST = [];
var INFLIGHT_REQUESTS = /* @__PURE__ */ new Map();
var EMPTY_USER = {};
async function fetchUser(user_id, lookup_mode) {
  if (lookup_mode === "email-prefix") {
    const email_prefix = user_id.split("@")[0];
    const [staff] = await searchStaffByEmailPrefix(email_prefix).catch(() => []);
    return staff ? new User({ name: staff.name, email: user_id }) : EMPTY_USER;
  }
  let user = await showStaff(user_id).catch(() => null);
  if (user) {
    USER_LIST.push(user);
    return user;
  }
  user = await showGuest(user_id).catch(() => null);
  if (user) {
    USER_LIST.push(user);
    return user;
  }
  return EMPTY_USER;
}
var UserPipe = class _UserPipe {
  /**
   * Get details of the user with the given ID
   * @param user_id ID or Email of the user
   * @param lookup_mode Whether to match the full ID or an email prefix
   */
  async transform(user_id, lookup_mode = "exact") {
    if (!user_id)
      return EMPTY_USER;
    if (lookup_mode === "exact") {
      const user = USER_LIST.find(({ id, email }) => id === user_id || email === user_id);
      if (user)
        return user;
    }
    const lookup_key = `${lookup_mode}:${user_id}`;
    const existing = INFLIGHT_REQUESTS.get(lookup_key);
    if (existing)
      return existing;
    const request = fetchUser(user_id, lookup_mode).finally(() => INFLIGHT_REQUESTS.delete(lookup_key));
    INFLIGHT_REQUESTS.set(lookup_key, request);
    return request;
  }
  static {
    this.\u0275fac = function UserPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "user", type: _UserPipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserPipe, [{
    type: Pipe,
    args: [{
      name: "user"
    }]
  }], null, null);
})();

// libs/explore/src/lib/explore-space-info.component.ts
var _c05 = (a0) => ({ count: a0 });
function ExploreSpaceInfoComponent_ng_template_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("source", ctx_r0.space().images[0]);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 8);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.available_until(), " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "icon");
    \u0275\u0275text(2, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(5, 1, "COMMON.PEOPLE_COUNT", \u0275\u0275pureFunction1(5, _c05, ctx_r0.space().capacity), ctx_r0.space().capacity), " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", feature_r2, " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 15);
    \u0275\u0275repeaterCreate(1, ExploreSpaceInfoComponent_ng_template_2_Conditional_16_For_2_Template, 2, 1, "li", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.space().features);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.next().title);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "user");
    \u0275\u0275pipe(2, "async");
    \u0275\u0275elementStart(3, "div", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    const host_r3 = \u0275\u0275pipeBind1(2, 3, \u0275\u0275pipeBind1(1, 1, ctx_r0.next().host));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", host_r3?.name || ctx_r0.next().host, " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 19);
    \u0275\u0275conditionalCreate(3, ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_3_Template, 2, 1, "h3");
    \u0275\u0275conditionalCreate(4, ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Conditional_4_Template, 5, 5, "div", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.current() ? "Current" : "Upcoming", " booking ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.hide_meeting_title() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.hide_meeting_details() ? 4 : -1);
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "icon");
    \u0275\u0275text(2, "alarm");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" Free ", ctx_r0.next().date > ctx_r0.now() ? "until" : "at", " ", \u0275\u0275pipeBind2(5, 2, ctx_r0.next().date > ctx_r0.now() ? ctx_r0.next().date : ctx_r0.next().date_end, "shortTime"), " ");
  }
}
function ExploreSpaceInfoComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "div", 4);
    \u0275\u0275elementStart(2, "div", 5)(3, "div", 6);
    \u0275\u0275conditionalCreate(4, ExploreSpaceInfoComponent_ng_template_2_Conditional_4_Template, 1, 1, "img", 7)(5, ExploreSpaceInfoComponent_ng_template_2_Conditional_5_Template, 1, 0, "div", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 9)(7, "div", 10);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "uppercase");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, ExploreSpaceInfoComponent_ng_template_2_Conditional_11_Template, 2, 1, "div", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 12)(13, "h4", 13);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, ExploreSpaceInfoComponent_ng_template_2_Conditional_15_Template, 6, 7, "div", 14);
    \u0275\u0275conditionalCreate(16, ExploreSpaceInfoComponent_ng_template_2_Conditional_16_Template, 3, 0, "ul", 15);
    \u0275\u0275conditionalCreate(17, ExploreSpaceInfoComponent_ng_template_2_Conditional_17_Template, 5, 3);
    \u0275\u0275conditionalCreate(18, ExploreSpaceInfoComponent_ng_template_2_Conditional_18_Template, 6, 5, "div", 16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("-translate-x-full", ctx_r0.x_pos() === "end")("-translate-y-full", ctx_r0.y_pos() === "bottom");
    \u0275\u0275property("id", ctx_r0.space().id);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("bg-neutral", ctx_r0.space().images[0])("h-32", ctx_r0.space().images[0])("h-8", !ctx_r0.space().images[0]);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.space().images?.length ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275classMap("text-light rounded-sm border border-white p-1 px-2 capitalize shadow-sm " + ctx_r0.status());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 23, ctx_r0.status() === "not-bookable" ? "COMMON.STATUS_NOT_BOOKABLE" : "COMMON.STATUS_" + \u0275\u0275pipeBind1(9, 21, ctx_r0.status())), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.status() !== "not-bookable" ? 11 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.space().display_name || ctx_r0.space().name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.space().capacity >= 0 ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.space().features?.length > 0 && !ctx_r0.hide_features() ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.show_event_details() && ctx_r0.next() && (!ctx_r0.hide_meeting_title() || !ctx_r0.hide_meeting_details()) ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.next() ? 18 : -1);
  }
}
var ExploreSpaceInfoComponent = class _ExploreSpaceInfoComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._details = inject(MAP_FEATURE_DATA);
    this._element = inject(ElementRef);
    this.y_pos = signal(
      "top",
      ...ngDevMode ? [{ debugName: "y_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.x_pos = signal(
      "start",
      ...ngDevMode ? [{ debugName: "x_pos" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.space = this._details.space;
    this.events = this._details.events;
    this.now = signal(
      Date.now(),
      ...ngDevMode ? [{ debugName: "now" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.next = computed(
      () => {
        return [...this.events()].sort((a, b) => a.date - b.date).filter((item) => item.date_end > this.now() && isSameDay(item.date, this.now()))[0];
      },
      ...ngDevMode ? [{ debugName: "next" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.current = computed(
      () => this.next() ? this.next()?.date <= this.now() && this.next()?.date_end > this.now() : false,
      ...ngDevMode ? [{ debugName: "current" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_event_details = settingSignal("explore.show_event_details", true);
    this.hide_meeting_details = signal(
      true,
      ...ngDevMode ? [{ debugName: "hide_meeting_details" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_meeting_title = signal(
      true,
      ...ngDevMode ? [{ debugName: "hide_meeting_title" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.status = this._details.status;
    this.hide_features = settingSignal("spaces.hide_features", false);
    this.available_until = computed(
      () => "",
      ...ngDevMode ? [{ debugName: "available_until" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    const module = getModule(this.space().id, "Bookings");
    for (const name of [
      "hide_meeting_details",
      "hide_meeting_title"
    ]) {
      this.subscription(name, module.variable(name).subscribe((value) => this[name].set(value !== false)));
    }
    this.timeout("update_offset", () => this.updateOffset(), 200);
    this.interval("time", () => this.now.set(Date.now()), 5e3);
  }
  updateOffset() {
    const pos = this._element.nativeElement.getBoundingClientRect();
    this.x_pos.set(pos.x < document.body.clientWidth / 2 ? "start" : "end");
    this.y_pos.set(pos.y < document.body.clientHeight / 2 ? "top" : "bottom");
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ExploreSpaceInfoComponent_BaseFactory;
      return function ExploreSpaceInfoComponent_Factory(__ngFactoryType__) {
        return (\u0275ExploreSpaceInfoComponent_BaseFactory || (\u0275ExploreSpaceInfoComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ExploreSpaceInfoComponent)))(__ngFactoryType__ || _ExploreSpaceInfoComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreSpaceInfoComponent, selectors: [["explore-space-info"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 6, consts: [["tooltip", ""], ["space_tooltip", ""], ["customTooltip", "", 1, "pointer-events-auto", "relative", "h-full", "w-full", "cursor-pointer", 3, "mouseenter", "content", "backdrop", "xPosition", "yPosition", "hover"], ["name", "space-info", 1, "border-base-300", "bg-base-100", "pointer-events-none", "absolute", "top-0", "left-0", "w-64", "transform", "overflow-hidden", "rounded", "border", "shadow", 3, "id"], [1, "arrow"], [1, "relative"], [1, "bg-opacity-20", "relative", "flex", "w-full", "items-center", "justify-center", "overflow-hidden"], ["auth", "", 1, "min-h-full", "min-w-full", "object-cover", 3, "source"], [1, "bg-base-200", "absolute", "inset-0", "opacity-30"], [1, "absolute", "top-2", "left-2", "flex", "flex-wrap", "text-sm"], ["status", ""], ["available-until", ""], [1, "flex", "flex-col", "px-2", "py-4"], [1, "mb-2", "px-2", "text-xl", "font-medium"], ["capacity", "", 1, "mb-2", "flex", "items-center", "space-x-2", "px-2", "text-base"], [1, "flex", "flex-wrap"], [1, "mt-1", "flex", "items-center", "space-x-2", "px-2", "text-base"], [1, "bg-base-200", "m-1", "rounded-2xl", "px-2", "py-1", "text-xs", "font-medium"], [1, "rounded-sm", "px-2", "pb-1", "text-xs", "opacity-30"], [1, "border-base-300", "mb-1", "flex", "flex-col", "rounded-lg", "border", "p-2"], [1, "text-xs", "opacity-50"]], template: function ExploreSpaceInfoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275listener("mouseenter", function ExploreSpaceInfoComponent_Template_div_mouseenter_0_listener() {
          return ctx.updateOffset();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(2, ExploreSpaceInfoComponent_ng_template_2_Template, 19, 25, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const space_tooltip_r4 = \u0275\u0275reference(3);
        \u0275\u0275property("content", space_tooltip_r4)("backdrop", false)("xPosition", "center")("yPosition", "center")("hover", true);
        \u0275\u0275attribute("id", ctx.space().map_id || ctx.space().id);
      }
    }, dependencies: [
      IconComponent,
      CustomTooltipComponent,
      AuthenticatedImageDirective,
      AsyncPipe,
      DatePipe,
      UpperCasePipe,
      TranslatePipe,
      UserPipe
    ], styles: ["\n[status][_ngcontent-%COMP%] {\n  background-color: var(--%NS%success);\n  color: var(--%NS%success-content);\n}\n[status].busy[_ngcontent-%COMP%] {\n  background-color: var(--%NS%error);\n  color: var(--%NS%error-content);\n}\n[status].pending[_ngcontent-%COMP%] {\n  background-color: var(--%NS%warn);\n  color: var(--%NS%warn-content);\n}\n[status].not-bookable[_ngcontent-%COMP%] {\n  background-color: var(--%NS%base-300);\n}\n/*# sourceMappingURL=explore-space-info.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSpaceInfoComponent, [{
    type: Component,
    args: [{ selector: "explore-space-info", template: `
        <div
            #tooltip
            customTooltip
            [content]="space_tooltip"
            [backdrop]="false"
            [xPosition]="'center'"
            [yPosition]="'center'"
            [hover]="true"
            [attr.id]="space().map_id || space().id"
            (mouseenter)="updateOffset()"
            class="pointer-events-auto relative h-full w-full cursor-pointer"
        ></div>
        <ng-template #space_tooltip>
            <div
                name="space-info"
                [id]="space().id"
                class="border-base-300 bg-base-100 pointer-events-none absolute top-0 left-0 w-64 transform overflow-hidden rounded border shadow"
                [class.-translate-x-full]="x_pos() === 'end'"
                [class.-translate-y-full]="y_pos() === 'bottom'"
            >
                <div class="arrow"></div>
                <div class="relative">
                    <div
                        class="bg-opacity-20 relative flex w-full items-center justify-center overflow-hidden"
                        [class.bg-neutral]="space().images[0]"
                        [class.h-32]="space().images[0]"
                        [class.h-8]="!space().images[0]"
                    >
                        @if (space().images?.length) {
                            <img
                                auth
                                [source]="space().images[0]"
                                class="min-h-full min-w-full object-cover"
                            />
                        } @else {
                            <div
                                class="bg-base-200 absolute inset-0 opacity-30"
                            ></div>
                        }
                    </div>
                    <div class="absolute top-2 left-2 flex flex-wrap text-sm">
                        <div
                            status
                            [class]="
                                'text-light rounded-sm border border-white p-1 px-2 capitalize shadow-sm ' +
                                status()
                            "
                        >
                            {{
                                (status() === 'not-bookable'
                                    ? 'COMMON.STATUS_NOT_BOOKABLE'
                                    : 'COMMON.STATUS_' + (status() | uppercase)
                                ) | translate
                            }}
                        </div>
                        @if (status() !== 'not-bookable') {
                            <div available-until>
                                {{ available_until() }}
                            </div>
                        }
                    </div>
                    <div class="flex flex-col px-2 py-4">
                        <h4 class="mb-2 px-2 text-xl font-medium">
                            {{ space().display_name || space().name }}
                        </h4>
                        @if (space().capacity >= 0) {
                            <div
                                capacity
                                class="mb-2 flex items-center space-x-2 px-2 text-base"
                            >
                                <icon>group</icon>
                                <div>
                                    {{
                                        'COMMON.PEOPLE_COUNT'
                                            | translate
                                                : { count: space().capacity }
                                                : space().capacity
                                    }}
                                </div>
                            </div>
                        }
                        @if (space().features?.length > 0 && !hide_features()) {
                            <ul class="flex flex-wrap">
                                @for (
                                    feature of space().features;
                                    track feature
                                ) {
                                    <li
                                        class="bg-base-200 m-1 rounded-2xl px-2 py-1 text-xs font-medium"
                                    >
                                        {{ feature }}
                                    </li>
                                }
                            </ul>
                        }
                        @if (
                            show_event_details() &&
                            next() &&
                            (!hide_meeting_title() || !hide_meeting_details())
                        ) {
                            <div
                                class="rounded-sm px-2 pb-1 text-xs opacity-30"
                            >
                                {{ current() ? 'Current' : 'Upcoming' }}
                                booking
                            </div>
                            <div
                                class="border-base-300 mb-1 flex flex-col rounded-lg border p-2"
                            >
                                @if (!hide_meeting_title()) {
                                    <h3>{{ next().title }}</h3>
                                }
                                @if (!hide_meeting_details()) {
                                    @let host = next().host | user | async;
                                    <div class="text-xs opacity-50">
                                        {{ host?.name || next().host }}
                                    </div>
                                }
                            </div>
                        }
                        @if (next()) {
                            <div
                                class="mt-1 flex items-center space-x-2 px-2 text-base"
                            >
                                <icon>alarm</icon>
                                <div>
                                    Free
                                    {{ next().date > now() ? 'until' : 'at' }}
                                    {{
                                        (next().date > now()
                                            ? next().date
                                            : next().date_end
                                        ) | date: 'shortTime'
                                    }}
                                </div>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </ng-template>
    `, imports: [
      AsyncPipe,
      DatePipe,
      UpperCasePipe,
      IconComponent,
      CustomTooltipComponent,
      TranslatePipe,
      AuthenticatedImageDirective,
      UserPipe
    ], styles: ["/* angular:styles/component:css;49d3d38e3c811a7af0b23c1a4eab605a060569aead88ea7b8da86c409617cda8;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-space-info.component.ts */\n[status] {\n  background-color: var(--success);\n  color: var(--success-content);\n}\n[status].busy {\n  background-color: var(--error);\n  color: var(--error-content);\n}\n[status].pending {\n  background-color: var(--warn);\n  color: var(--warn-content);\n}\n[status].not-bookable {\n  background-color: var(--base-300);\n}\n/*# sourceMappingURL=explore-space-info.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreSpaceInfoComponent, { className: "ExploreSpaceInfoComponent", filePath: "libs/explore/src/lib/explore-space-info.component.ts", lineNumber: 224 });
})();

// libs/explore/src/lib/explore-state.service.ts
var ExploreStateService = class _ExploreStateService {
  get positions() {
    return this._positions();
  }
  get active_level() {
    return this._level();
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._initialised = this._org.initialised;
    this._active_levels = this._org.active_levels;
    this._active_building = this._org.active_building;
    this._overrides = computed(
      () => this._settings.overrides instanceof Function ? this._settings.overrides() : [],
      ...ngDevMode ? [{ debugName: "_overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level = signal(
      null,
      ...ngDevMode ? [{ debugName: "_level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._positions = signal(
      {
        zoom: 1,
        center: { x: 0.5, y: 0.5 }
      },
      ...ngDevMode ? [{ debugName: "_positions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._styles = signal(
      {},
      ...ngDevMode ? [{ debugName: "_styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._features = signal(
      {},
      ...ngDevMode ? [{ debugName: "_features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._actions = signal(
      {},
      ...ngDevMode ? [{ debugName: "_actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._labels = signal(
      {},
      ...ngDevMode ? [{ debugName: "_labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._options = signal(
      {
        is_public: false,
        disable: ["zones", "devices", "sensors"]
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._message = signal(
      "",
      ...ngDevMode ? [{ debugName: "_message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level = this._level.asReadonly();
    this.message = this._message.asReadonly();
    this.locked_groups = computed(
      () => {
        this._overrides();
        return this._normaliseDisabledSetting("app.explore.disable");
      },
      ...ngDevMode ? [{ debugName: "locked_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_params = computed(() => ({
      level_id: this._level()?.id,
      initialised: this._initialised()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._spaces = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._spaces_params(),
      loader: ({ params: { level_id, initialised }, abortSignal }) => initialised ? systems_exports.query({
        zone_id: [level_id || this._org.organisation.id],
        limit: 50
      }, { signal: abortSignal }).then(orThrowPage).then(({ data }) => data.map((_) => new Space(_))).catch((_) => []) : Promise.resolve([])
    }));
    this.spaces = computed(
      () => this._spaces.value() ?? [],
      ...ngDevMode ? [{ debugName: "spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_url = computed(
      () => this._level()?.map_id || "",
      ...ngDevMode ? [{ debugName: "map_url" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_positions = this._positions.asReadonly();
    this.map_features = computed(
      () => {
        this._overrides();
        const features = this._features();
        const disable = this._disabledGroups(this._options(), "features");
        let list = [];
        for (const key in features) {
          if (disable.includes(key) || key === "zones-canvas" && disable.includes("zones"))
            continue;
          list = list.concat(features[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_actions = computed(
      () => {
        this._overrides();
        const actions = this._actions();
        const disable = this._disabledGroups(this._options(), "actions");
        let list = [];
        for (const key in actions) {
          if (disable.includes(key))
            continue;
          list = list.concat(actions[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_labels = computed(
      () => {
        this._overrides();
        const labels = this._labels();
        const disable = this._disabledGroups(this._options(), "labels");
        let list = [];
        for (const key in labels) {
          if (disable.includes(key))
            continue;
          list = list.concat(labels[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_styles = computed(
      () => {
        this._overrides();
        const styles = this._styles();
        const disable = this._disabledGroups(this._options(), "styles");
        let style_mappings = { text: { display: "none" } };
        for (const key in styles) {
          if (disable.includes(key))
            continue;
          style_mappings = __spreadValues(__spreadValues({}, style_mappings), styles[key]);
        }
        if (disable.includes("zones")) {
          style_mappings["#zones"] = { display: "none" };
          style_mappings["#Zones"] = { display: "none" };
        }
        return style_mappings;
      },
      ...ngDevMode ? [{ debugName: "map_styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = this._options.asReadonly();
    effect(() => {
      if (!this._initialised())
        return;
      const level_list = this._active_levels();
      if (!level_list)
        return;
      untracked(() => {
        const level = this._level();
        const has_level = level_list.find((lvl) => level?.id === lvl.id);
        if (!has_level && level_list.length) {
          this.setLevel(level_list[0].id);
        }
      });
    });
    effect(() => {
      if (!this._initialised())
        return;
      const bld = this._active_building();
      if (!bld)
        return;
      untracked(() => this.setOptions({}));
    });
  }
  setOptions(options) {
    const old_options = this._options();
    const disable = unique([
      ...this._normaliseDisabledOption(options.disable ?? old_options.disable),
      ...this._normaliseDisabledSetting("app.explore.disable")
    ]);
    this._options.set(__spreadProps(__spreadValues(__spreadValues({}, old_options), options), {
      disable,
      disable_styles: this._normaliseDisabledOption(options.disable_styles ?? old_options.disable_styles),
      disable_actions: this._normaliseDisabledOption(options.disable_actions ?? old_options.disable_actions),
      disable_labels: this._normaliseDisabledOption(options.disable_labels ?? old_options.disable_labels),
      disable_features: this._normaliseDisabledOption(options.disable_features ?? old_options.disable_features)
    }));
  }
  reset() {
    this._styles.set({});
    this._features.set({});
    this._labels.set({});
    this._actions.set({});
    this._options.set({
      is_public: false,
      disable: unique([
        "zones",
        "devices",
        "sensors",
        ...this._normaliseDisabledSetting("app.explore.disable")
      ])
    });
    this.setPositions(1, { x: 0.5, y: 0.5 });
  }
  setLevel(zone_id) {
    const lvl = this._org.levelWithID([zone_id]);
    if (lvl)
      this._level.set(lvl);
  }
  setStyles(name, styles) {
    this._styles.update((map) => __spreadProps(__spreadValues({}, map), { [name]: styles }));
  }
  setFeatures(name, features) {
    this._features.update((map) => __spreadProps(__spreadValues({}, map), { [name]: features }));
  }
  setActions(name, actions) {
    this._actions.update((map) => __spreadProps(__spreadValues({}, map), { [name]: actions }));
  }
  setLabels(name, labels) {
    this._labels.update((map) => __spreadProps(__spreadValues({}, map), { [name]: labels }));
  }
  setPositions(zoom, center) {
    this._positions.set({ zoom, center });
  }
  has(type, id, exclude = []) {
    if (type === "style") {
      const styles_map = untracked(this._styles);
      for (const group in styles_map) {
        if (exclude.includes(group))
          continue;
        const styles = styles_map[group];
        if (id in styles || `#${id}` in styles)
          return true;
      }
    } else if (type === "feature") {
      const feature_map = untracked(this._features);
      for (const group in feature_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of feature_map[group]) {
          if (feature.location === id)
            return true;
        }
      }
    } else if (type === "action") {
      const actions_map = untracked(this._actions);
      for (const group in actions_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of actions_map[group]) {
          if (feature.id === id)
            return true;
        }
      }
    } else if (type === "label") {
      const labels_map = untracked(this._labels);
      for (const group in labels_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of labels_map[group]) {
          if (feature.location === id)
            return true;
        }
      }
    }
    return false;
  }
  /**
   * Combined list of disabled groups for the given resource type, merging
   * the current map options with the `app.explore.disable*` settings
   */
  _disabledGroups(options, type) {
    return unique([
      ...this._normaliseDisabledOption(options.disable),
      ...this._normaliseDisabledSetting("app.explore.disable"),
      ...this._normaliseDisabledOption(options[`disable_${type}`]),
      ...this._normaliseDisabledSetting(`app.explore.disable_${type}`)
    ]);
  }
  _normaliseDisabledSetting(name) {
    return this._normaliseDisabledOption(this._settings.get(name));
  }
  _normaliseDisabledOption(value) {
    if (value instanceof Array)
      return value.filter((_) => !!_);
    if (typeof value === "string") {
      return value.split(",").map((_) => _.trim()).filter((_) => !!_);
    }
    return [];
  }
  static {
    this.\u0275fac = function ExploreStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreStateService, factory: _ExploreStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/explore/src/lib/explore-spaces.service.ts
var DEFAULT_COLOURS = {
  free: "#43a047",
  pending: "#ffb300",
  reserved: "#e65100",
  busy: "#e53935",
  "signs-of-life": "#1565c0",
  "not-bookable": "#757575",
  unknown: "#757575"
};
var ExploreSpacesService = class _ExploreSpacesService extends AsyncHandler {
  constructor() {
    super();
    this._state = inject(ExploreStateService);
    this._settings = inject(SettingsService);
    this._event_form = inject(EventFormService);
    this._dialog = inject(Dialog);
    this._org = inject(OrganisationService);
    this._building_id = computed(
      () => this._org.active_building()?.id,
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._org_id = computed(
      () => this._building_id() ? this._org.organisation?.id : void 0,
      ...ngDevMode ? [{ debugName: "_org_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_info = {};
    this._statuses = {};
    this._presence = {};
    this._panning = true;
    this._last_action = "";
    this._booking_rules = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: ({ params: id, abortSignal }) => loadBookingRules(id, "room", { signal: abortSignal })
    }));
    this.booking_rules = computed(
      () => this._booking_rules.value() ?? [],
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._room_alerts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_room_alerts" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._org_id() || void 0,
      loader: ({ params: id, abortSignal }) => metadata_exports.show({ id, name: `room_alerts` }, { signal: abortSignal }).then(orThrow).then((data) => data[`room_alerts`]).then((_) => _.details || {}).catch(() => ({}))
    }));
    this.room_alerts = computed(
      () => this._room_alerts.value() ?? {},
      ...ngDevMode ? [{ debugName: "room_alerts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const list = this._state.spaces();
      const { is_public } = this._state.options();
      if (is_public)
        return;
      untracked(() => this._bindToSpaces(list));
    });
  }
  _bindToSpaces(list) {
    this.unsubWith("b-");
    this.unsubWith("s-");
    this.unsubWith("c-");
    this._statuses = {};
    const previous_info = this._space_info;
    this._space_info = {};
    for (const space of list || []) {
      const info = previous_info[space.id] || {
        space: signal(new Space(space)),
        events: signal([]),
        status: signal("not-bookable")
      };
      info.space.set(new Space(space));
      info.status.set("not-bookable");
      this._space_info[space.id] = info;
    }
    if (!list?.length)
      return;
    for (const space of list) {
      const mod = getModule(space.id, "Bookings");
      this.subscription(`b-${space.id}`, mod.variable("bookings").subscribe((d) => this.handleBookingsChange(space, d)));
      this.subscription(`s-${space.id}`, mod.variable("status").subscribe((d) => this.handleStatusChange(list, space, d)));
      this.subscription(`c-${space.id}`, mod.variable("presence").subscribe((d) => this.handlePresenceChange(list, space, d)));
    }
    this.updateActions(list);
    this._updateHoverElements(list);
  }
  async bookSpace(space, force = false) {
    if (this._panning && this._last_action === "down")
      return;
    const booking_rules = this.booking_rules();
    const room_alerts = this.room_alerts();
    const { hidden } = rulesForResource({
      date: Date.now(),
      duration: 60,
      resource: space,
      host: currentUser()
    }, booking_rules) || {};
    if (hidden) {
      return notifyError(i18n("EXPLORE.SPACES_PERMISSIONS_ERROR"));
    }
    if (this._statuses[space.id] !== "free" && !force || !space.bookable) {
      return notifyError(i18n("EXPLORE.SPACES_UNAVAILABLE_ERROR", {
        name: space.display_name || space.name
      }));
    }
    if (room_alerts[space.id]?.[0] === "closed") {
      return notifyError(`${room_alerts[space.id][1]}`);
    }
    const bookable_hours = this._settings.get("app.events.bookable_hours");
    if (bookable_hours && !isWithinBookableHours(Date.now(), bookable_hours)) {
      return notifyError(i18n("EXPLORE.OUTSIDE_BOOKABLE_HOURS"));
    }
    if (this._settings.get("app.events.booking_unavailable")) {
      return this._event_form.openEventLinkModal();
    }
    if (space.room_booking_url) {
      const [email_start, email_end] = space.email.split("@");
      const url = space.room_booking_url.replace(/\{id\}/g, encodeURIComponent(space.id)).replace(/\{name\}/g, encodeURIComponent(space.display_name || space.name)).replace(/\{map_id\}/g, encodeURIComponent(space.map_id)).replace(/\{email\}/g, encodeURIComponent(space.email)).replace(/\{email_start\}/g, encodeURIComponent(email_start || "")).replace(/\{email_end\}/g, encodeURIComponent(email_end || ""));
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    this._event_form.newForm();
    this._event_form.model.update((m) => __spreadProps(__spreadValues({}, m), {
      host: currentUser()?.email,
      resources: [space]
    }));
    this._dialog.open(this._settings.get("app.explore.show_booking_qr") ? ExploreBookQrComponent : ExploreBookingModalComponent, {
      data: { space, alert: room_alerts[space.id] }
    });
  }
  handleBookingsChange(space, bookings) {
    if (!bookings)
      return;
    this._space_info[space.id]?.events.set(bookings.map((i) => new CalendarEvent(i)));
  }
  handleStatusChange(spaces, space, status) {
    if (space.bookable)
      this._statuses[space.id] = status || "free";
    else
      delete this._statuses[space.id];
    this._space_info[space.id]?.status.set(this._statuses[space.id] || "not-bookable");
    this.timeout("update_statuses", () => this._updateStatus(spaces), 100);
  }
  handlePresenceChange(spaces, space, presence) {
    this._presence[space.id] = presence;
    this.timeout("update_icons", () => this._updateIcons(spaces), 100);
  }
  async _updateStatus(spaces) {
    const style_map = {};
    const colours = this._settings.get("app.explore.colors") || {};
    for (const space of spaces) {
      if (!this._statuses[space.id])
        continue;
      const status = this._statuses[space.id];
      style_map[`#${space.map_id}`] = {
        fill: colours[`space-${status}`] || colours[`${status}`] || DEFAULT_COLOURS[`${status}`],
        opacity: 0.6
      };
    }
    this._state.setStyles("spaces", style_map);
  }
  /**
   * Set the tooltip features for the spaces. The stable track ID and
   * signal data let the map keep each tooltip component when other
   * features change.
   */
  _updateHoverElements(spaces) {
    const features = [];
    for (const space of spaces) {
      const info = this._space_info[space.id];
      if (!space.map_id || !info)
        continue;
      features.push({
        track_id: `space:hover:${space.id}`,
        location: space.map_id,
        full_size: true,
        no_scale: true,
        content: ExploreSpaceInfoComponent,
        z_index: 10,
        data: __spreadValues({}, info)
      });
    }
    this._state.setFeatures("spaces", features);
  }
  _updateIcons(spaces) {
    if (!this._settings.get("app.show_presence_indicators"))
      return;
    const features = [];
    for (const space of spaces) {
      if (!space.map_id)
        continue;
      features.push({
        location: space.map_id,
        content: ExploreIconComponent,
        data: {
          icon: {
            class: "material-symbols-rounded",
            content: "sensor_occupied"
          },
          color: this._presence[space.id] ? "var(--success)" : "var(--base-content)",
          text_color: this._presence[space.id] ? "var(--success-content)" : "var(--base-100)"
        },
        z_index: 98
      });
    }
    this._state.setFeatures("spaces-presence", features);
  }
  updateActions(spaces) {
    const actions = [];
    for (const space of spaces) {
      if (!space.map_id)
        continue;
      for (const action of ["mousedown", "touchstart"]) {
        actions.push({
          id: space.map_id,
          action,
          priority: 5,
          callback: () => {
            this._panning = false;
            this.timeout("panning", () => this._panning = true, 300);
            this._last_action = "down";
          }
        });
      }
      for (const action of ["mouseup", "touchend"]) {
        actions.push({
          id: space.map_id,
          action,
          priority: 5,
          callback: () => {
            this.bookSpace(space);
            this._last_action = "up";
          }
        });
      }
    }
    this.timeout("set-actions", () => this._state.setActions("spaces", actions), 50);
  }
  static {
    this.\u0275fac = function ExploreSpacesService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreSpacesService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreSpacesService, factory: _ExploreSpacesService.\u0275fac });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSpacesService, [{
    type: Injectable
  }], () => [], null);
})();

// libs/explore/src/lib/explore-desks.service.ts
var ExploreDesksService = class _ExploreDesksService extends AsyncHandler {
  _desk_key(desk) {
    return desk?.map_id || desk?.id || "";
  }
  constructor() {
    super();
    this._state = inject(ExploreStateService);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._bookings = inject(BookingFormService);
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
    this._org_initialised = this._org.initialised;
    this._building_id = computed(
      () => this._org.active_building()?.id,
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level_id = computed(
      () => this._state.level()?.id,
      ...ngDevMode ? [{ debugName: "_level_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._in_use = signal(
      [],
      ...ngDevMode ? [{ debugName: "_in_use" }] : (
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
    this._presence = signal(
      [],
      ...ngDevMode ? [{ debugName: "_presence" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._signs_of_life = signal(
      [],
      ...ngDevMode ? [{ debugName: "_signs_of_life" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._checked_in = signal(
      [],
      ...ngDevMode ? [{ debugName: "_checked_in" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._statuses = {};
    this._users = {};
    this._departments = {};
    this._desk_bookings = {};
    this._booking_rules = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: ({ params: id, abortSignal }) => loadBookingRules(id, "desk", { signal: abortSignal })
    }));
    this.booking_rules = computed(
      () => this._booking_rules.value() ?? [],
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._desk_list = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_desk_list" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._level_id() || void 0,
      loader: ({ abortSignal }) => {
        const lvl = untracked(this._state.level);
        if (this._settings.get("app.desks.use_assets")) {
          return queryDeskAssets(lvl.id, { signal: abortSignal }).then((assets) => assets.map((asset) => deskFromAsset(asset, lvl))).catch(() => []);
        }
        return metadata_exports.show({ id: lvl.id, name: "desks" }, { signal: abortSignal }).then(orThrow).then((data) => data["desks"]).catch(() => ({ details: [] })).then((i) => jsonRecords(i?.details).map((j) => new Desk(__spreadProps(__spreadValues({}, j), { zone: lvl }))));
      }
    }));
    this.desk_list = computed(
      () => this._desk_list.value() ?? [],
      ...ngDevMode ? [{ debugName: "desk_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booking_list_params = computed(() => {
      const options = this._options();
      const zone = this._level_id();
      const wanted = options.use_api || options.date > endOfDay(Date.now()).valueOf();
      return wanted && zone ? { date: options.date, zone } : void 0;
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_list_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._booking_list = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_list" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._booking_list_params(),
      loader: ({ params: { date, zone }, abortSignal }) => queryBookings({
        type: "desk",
        period_start: getUnixTime(startOfDay(date || Date.now())),
        period_end: getUnixTime(endOfDay(date || Date.now())),
        zones: zone
      }, { signal: abortSignal }).catch(() => [])
    }));
    effect(() => {
      const lvl = this._state.level();
      const { is_public } = this._state.options();
      if (!this._org_initialised() || !lvl || is_public)
        return;
      this.timeout("bind", () => this._bindToLevel(lvl.id), 300);
    });
    effect(() => {
      const bookings = this._booking_list.value();
      if (!bookings)
        return;
      untracked(() => {
        this._in_use.set(bookings.map((_) => _.asset_id));
        this._checked_in.set(bookings.filter((_) => _.checked_in).map((_) => _.asset_id));
      });
    });
    effect(() => {
      const desks = this.desk_list();
      const in_use = this._in_use();
      const presence = this._presence();
      const checked_in = this._checked_in();
      const signs = this._signs_of_life();
      const restrictions = this.booking_rules();
      this._options();
      user_group_names();
      this.timeout("state_change", () => this._updateDeskStatuses(desks, in_use, presence, checked_in, signs, restrictions), 50);
    });
    this.init();
  }
  async init() {
    await firstValueWhere(this._org_initialised, (_) => !!_, this._injector);
    this.setOptions({
      enable_booking: this._settings.get("app.desks.enable_maps") !== false
    });
  }
  setOptions(options) {
    this._options.update((value) => __spreadValues(__spreadValues({}, value), options));
  }
  _bindToLevel(zone_id) {
    const mod = this._org.module("area_management", "AreaManagement");
    if (!mod)
      return;
    const area_binding = this._org.binding("area_management");
    const system_id = typeof area_binding === "string" ? area_binding : area_binding?.id;
    const binding = mod.variable(zone_id);
    if (binding) {
      this.subscription(`lvl-in_use`, binding.subscribe((d) => this.processBindingChange(d || { value: [] }, system_id)));
    }
    const bookings_binding = mod.variable(`${zone_id}:desk_bookings`);
    if (bookings_binding) {
      this.subscription(`lvl-desk_bookings`, bookings_binding.subscribe((d) => {
        const value = __spreadValues({}, d || {});
        for (const id in value) {
          const new_bookings = value[id].map((_) => new Booking(__spreadProps(__spreadValues({}, _), {
            booking_start: _.booking_start || _.started_at,
            booking_end: _.booking_end || _.ends_at,
            duration: _.duration / 60
          })));
          if (!this._desk_bookings[id]) {
            this._desk_bookings[id] = signal(new_bookings);
          } else {
            this._desk_bookings[id].set(new_bookings);
          }
        }
      }));
    }
  }
  _updateDeskStatuses(desks, in_use, presence, checked_in, signs, restrictions) {
    const level = this._state.level();
    const active_keys = /* @__PURE__ */ new Set();
    for (const desk of desks) {
      const { id, bookable, map_id } = desk;
      const d_id = map_id || id;
      active_keys.add(d_id);
      const matches = (i) => i === d_id || i === id;
      const is_used = in_use.some(matches);
      const has_presence = presence.some(matches);
      const has_signs = signs.some(matches);
      const is_checked_in = checked_in.some(matches) || is_used && this._settings.get(`app.desks.auto_checkin`);
      const is_restricted = rulesForResource({
        date: Date.now(),
        duration: 60,
        host: currentUser(),
        resource: {
          id,
          map_id,
          place_id: desk["place_id"],
          zones: [level?.parent_id, level?.id]
        }
      }, restrictions)?.hidden;
      if (!this._statuses[d_id])
        this._statuses[d_id] = signal("free");
      const status = has_presence || is_checked_in ? "busy" : is_used ? "pending" : !bookable || is_restricted ? "not-bookable" : has_signs ? "signs-of-life" : "free";
      this._statuses[d_id].set(status);
    }
    for (const d_id in this._statuses) {
      if (!active_keys.has(d_id))
        delete this._statuses[d_id];
    }
    this.processDesks(desks);
  }
  processBindingChange({ value }, system_id) {
    const devices = (value || []).filter((v) => !["desk", "booking"].includes(v.location));
    const desks = (value || []).filter((v) => v.location === "desk" || v.location === "booking" && v.type === "desk");
    const date = this._options().date || Date.now();
    if (date <= endOfDay(Date.now()).valueOf() && !this._options().use_api) {
      this._in_use.set(desks.filter((v) => v.location === "booking").map((v) => v.map_id || v.asset_id));
      this._checked_in.set(desks.filter((v) => v.location === "booking" && v.checked_in).map((v) => v.map_id || v.asset_id));
      this._presence.set(desks.filter((v) => v.at_location).map((v) => v.map_id || v.asset_id));
      this._signs_of_life.set(desks.filter((v) => v.signs_of_life).map((v) => v.map_id || v.asset_id));
    }
    const departments = this._settings.get("app.department_map") || {};
    for (const desk of desks) {
      const d_id = desk.map_id || desk.asset_id;
      if (!this._users[d_id]) {
        this._users[d_id] = signal("");
      }
      this._users[d_id].set(desk.staff_name);
      this._departments[d_id] = departments[desk.department] || "";
    }
    this.processDevices(devices, system_id);
    this.timeout("update", () => this.updateStatus(), 100);
  }
  updateStatus() {
    const style_map = {};
    const colours = this._settings.get("app.explore.colors") || {};
    for (const desk_id in this._statuses) {
      if (!this._statuses[desk_id])
        this._statuses[desk_id] = signal("free");
      const s = this._statuses[desk_id]();
      style_map[`#${desk_id}`] = {
        fill: colours[`desk-${s}`] || colours[`${s}`] || DEFAULT_COLOURS[`${s}`]
      };
    }
    this._state.setStyles("desks", style_map);
  }
  processDevices(devices, system_id) {
    const list = [];
    for (const device of devices) {
      const x = device.x / device.map_width;
      const y = device.y / device.map_height;
      list.push({
        track_id: `device:hover:${x},${y}`,
        location: {
          x: device.coordinates_from?.includes("right") ? 1 - x : x,
          y: device.coordinates_from?.includes("bottom") ? 1 - y : y
        },
        content: ExploreDeviceInfoComponent,
        z_index: 20,
        data: __spreadProps(__spreadValues({}, device), { system: system_id })
      });
    }
    this._state.setFeatures("devices", list);
  }
  processDesks(desks) {
    const list = [];
    const actions = [];
    const options = this._options();
    const show_desk_users = this._settings.get("app.desks.show_users") ?? true;
    for (const desk of desks) {
      const d_id = this._desk_key(desk);
      if (!this._statuses[d_id]) {
        this._statuses[d_id] = signal("free");
      }
      if (!this._desk_bookings[d_id])
        this._desk_bookings[d_id] = signal([]);
      if (!this._users[d_id]) {
        this._users[d_id] = signal("");
      }
      if (show_desk_users) {
        const user_value = this._users[d_id]() || desk.staff_name || desk.assigned_name || "";
        this._users[d_id].set(user_value);
      } else {
        this._users[d_id].set("");
      }
      list.push({
        track_id: `desk:hover:${d_id}`,
        location: d_id,
        content: ExploreDeskInfoComponent,
        full_size: true,
        no_scale: true,
        // In 3D, the tooltip sits on the top of the desk
        top_face: true,
        data: {
          id: d_id,
          map_id: desk.name,
          name: desk.name || desk.map_id,
          user: this._users[d_id],
          status: this._statuses[d_id],
          department: this._departments[d_id] || "",
          bookings: this._desk_bookings[d_id],
          date: options.date
        },
        z_index: 20
      });
      if (!desk.bookable)
        continue;
      let can_book = true;
      const book_fn = async () => {
        if (!can_book)
          return;
        await this._bookDesk(desk, options).catch((e) => {
          if (e !== "User cancelled")
            throw e;
        });
      };
      ["mousedown", "touchstart"].forEach((event) => actions.push({
        id: d_id,
        action: event,
        priority: 10,
        callback: () => {
          can_book = true;
          this.timeout("booking", () => can_book = false);
        }
      }));
      ["mouseup", "touchend"].forEach((event) => actions.push({
        id: d_id,
        action: event,
        priority: 10,
        callback: book_fn
      }));
    }
    this._state.setActions("desks", this._options().enable_booking ? actions : []);
    this._state.setFeatures("desks", list);
    this.timeout("update", () => this.updateStatus(), 100);
  }
  async _setBookingTime(date, duration, host = false, resource2 = null, all_day = false, bookable_hours = null) {
    let user = null;
    if (this._settings.get("app.desks.allow_time_changes")) {
      const until = endOfDay(addDays(Date.now(), this._settings.get("app.desks.available_period") || 90));
      const allow_all_day = !!this._settings.get("app.desks.allow_all_day");
      const ref = this._dialog.open(SetDatetimeModalComponent, {
        data: {
          date,
          duration,
          until,
          host,
          resource_type: "Desk",
          resource: resource2,
          all_day,
          allow_all_day,
          bookable_hours
        }
      });
      const details = await new Promise((resolve) => ref.closed.subscribe(resolve));
      if (!details)
        throw "User cancelled";
      date = details.date;
      duration = details.duration;
      user = details.user;
      all_day = details.all_day;
    }
    return { date, duration, user, all_day };
  }
  async _bookDesk(desk, options) {
    const d_id = this._desk_key(desk);
    const asset_id = desk.id || desk.map_id;
    const resource2 = __spreadProps(__spreadValues({}, desk), { id: asset_id });
    if (this._statuses[d_id]?.() !== "free") {
      return notifyError(i18n("EXPLORE.UNAVAILABLE_ERROR", {
        name: desk.name || "Desk"
      }));
    }
    const user_groups = currentUser()?.groups || [];
    if (desk.groups?.length && !desk.groups.find((_) => user_groups.includes(_))) {
      return notifyError(i18n("EXPLORE.NOT_ALLOWED_ERROR", {
        name: desk.name || "Desk"
      }));
    }
    this._bookings.newForm("desk");
    this._bookings.setOptions({ type: "desk" });
    const bookable_hours = this._settings.get("app.desks.bookable_hours") || this._settings.get("app.bookings.bookable_hours") || null;
    if (bookable_hours && !this._settings.get("app.desks.allow_time_changes") && !isWithinBookableHours(Date.now(), bookable_hours)) {
      return notifyError(i18n("EXPLORE.OUTSIDE_BOOKABLE_HOURS"));
    }
    if (options.date) {
      this._bookings.model.update((m) => __spreadProps(__spreadValues({}, m), {
        date: bookable_hours ? alignDateToBookableHours(options.date, bookable_hours) : options.date
      }));
      this._bookings.model.update((m) => __spreadProps(__spreadValues({}, m), {
        all_day: options.all_day ?? m.all_day
      }));
    } else if (bookable_hours) {
      this._bookings.model.update((m) => __spreadProps(__spreadValues({}, m), {
        date: alignDateToBookableHours(this._bookings.model().date, bookable_hours)
      }));
    }
    let { date, duration, user, all_day } = await this._setBookingTime(this._bookings.model().date, this._bookings.model().duration, this._options()?.custom ?? false, desk, options.all_day ?? this._bookings.model().all_day, bookable_hours);
    user = user || options.host || currentUser();
    const user_email = user?.email;
    this._bookings.model.update((m) => __spreadProps(__spreadValues({}, m), {
      resources: [resource2],
      asset_id,
      asset_name: desk.name,
      date,
      duration: all_day ? 12 * 60 : duration,
      all_day,
      map_id: desk?.map_id || desk?.id,
      description: desk.name,
      user,
      user_email,
      booking_type: "desk",
      zones: desk.zone ? [desk.zone?.parent_id, desk.zone?.id] : []
    }));
    const restrictions = this.booking_rules();
    const is_restricted = rulesForResource({
      date,
      duration,
      host: currentUser(),
      resource: {
        id: asset_id,
        map_id: desk.map_id,
        place_id: desk["place_id"],
        zones: [desk.zone?.parent_id, desk.zone?.id]
      }
    }, restrictions)?.hidden;
    if (is_restricted) {
      return notifyError(i18n("EXPLORE.NOT_ALLOWED_ERROR", {
        name: desk.name || "Desk"
      }));
    }
    try {
      await this._bookings.confirmPost();
    } catch (e) {
      if (e === "User cancelled")
        throw e;
      notifyError(i18n("EXPLORE.DESK_BOOKING_ERROR", {
        name: desk.name || "Desk",
        error: e.message || e.error || e
      }));
      return;
    }
    if (!this._users[d_id]) {
      this._users[d_id] = signal("");
    }
    this._users[d_id].set((options.host || currentUser())?.name);
    notifySuccess(i18n("EXPLORE.DESK_BOOKING_SUCCESS", { name: desk.name || "Desk" }));
  }
  static {
    this.\u0275fac = function ExploreDesksService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreDesksService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreDesksService, factory: _ExploreDesksService.\u0275fac });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreDesksService, [{
    type: Injectable
  }], () => [], null);
})();

// libs/components/src/lib/cisco-map.component.ts
var _c06 = ["map_container"];
function CiscoMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
var DEFAULT_ZOOM = 18.5;
var MAX_INIT_ATTEMPTS = 30;
var CiscoMapComponent = class _CiscoMapComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this.zone = input(
      void 0,
      ...ngDevMode ? [{ debugName: "zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = input(
      void 0,
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      void 0,
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      void 0,
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = input(
      DEFAULT_ZOOM,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = input(
      void 0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomChange = output();
    this.zoneChange = output();
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._mapContainer = viewChild.required(
      "map_container",
      ...ngDevMode ? [{ debugName: "_mapContainer" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await this._org.waitUntilInitialised();
    this._injectScript();
    this.timeout("init", () => this._initialiseMap());
  }
  _injectScript() {
    if (document.getElementById("cisco-spaces-maps-script"))
      return;
    const script = document.createElement("script");
    script.id = "cisco-spaces-maps-script";
    script.src = this._settings.get("app.explore.cisco_maps.script");
    document.body.appendChild(script);
  }
  /**
   * Start the map. Waits up to 30 seconds for the Cisco Spaces script, and
   * shows an error if a step fails.
   */
  async _initialiseMap(attempt = 1) {
    if (typeof SpacesDigitalMap !== "function") {
      if (attempt >= MAX_INIT_ATTEMPTS) {
        console.error("Cisco Spaces namespace is not defined");
        this.error.set(true);
        return;
      }
      this.timeout("init", () => this._initialiseMap(attempt + 1), 1e3);
      return;
    }
    try {
      const config = this._settings.get("app.explore.cisco_maps");
      const api_endpoint = config.api_endpoint;
      const headers = { "x-api-key": config.access_token };
      const b_resp = await fetch(`${api_endpoint}/buildings`, {
        method: "POST",
        headers
      });
      if (!b_resp.ok)
        throw new Error("Failed to load buildings");
      const { result } = await b_resp.json();
      const bld = result?.buildings?.[0];
      if (!bld)
        throw new Error("No building found");
      const query = new URLSearchParams({ building_id: bld.id });
      const resp = await fetch(`${api_endpoint}/sessionKey?${query}`, {
        method: "GET",
        headers
      });
      if (!resp.ok)
        throw new Error("Failed to load session key");
      const { session_key } = await resp.json();
      this._map = new SpacesDigitalMap({
        mapContainer: "cisco-map-container",
        sessionKey: session_key,
        tenantId: result.hashed_tenant_id,
        locationId: bld.hashed_id,
        defaultFloor: bld.floors?.[0]?.levelIndex,
        initialPos: bld.coordinates,
        initialZoom: 20,
        initialPitch: 65,
        initialBearing: 118,
        poiLegendHolder: "poi-switch"
      });
      console.log("Map initialized", this._map);
    } catch (e) {
      console.error("[CISCO] Failed to initialise map.", e);
      this.error.set(true);
    }
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275CiscoMapComponent_BaseFactory;
      return function CiscoMapComponent_Factory(__ngFactoryType__) {
        return (\u0275CiscoMapComponent_BaseFactory || (\u0275CiscoMapComponent_BaseFactory = \u0275\u0275getInheritedFactory(_CiscoMapComponent)))(__ngFactoryType__ || _CiscoMapComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CiscoMapComponent, selectors: [["cisco-map"]], viewQuery: function CiscoMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._mapContainer, _c06, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { zone: [1, "zone"], metadata: [1, "metadata"], options: [1, "options"], focus: [1, "focus"], zoom: [1, "zoom"], reset: [1, "reset"] }, outputs: { zoomChange: "zoomChange", zoneChange: "zoneChange" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 1, consts: [["map_container", ""], ["id", "cisco-map-container", 1, "absolute", "inset-0", "z-0"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], [1, "opacity-30"]], template: function CiscoMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, CiscoMapComponent_Conditional_2_Template, 4, 3, "div", 2);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 2 : -1);
      }
    }, dependencies: [TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CiscoMapComponent, [{
    type: Component,
    args: [{ selector: "cisco-map", template: `
        <div
            #map_container
            id="cisco-map-container"
            class="absolute inset-0 z-0"
        ></div>
        @if (error()) {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                </div>
            </div>
        }
    `, imports: [TranslatePipe] }]
  }], null, { zone: [{ type: Input, args: [{ isSignal: true, alias: "zone", required: false }] }], metadata: [{ type: Input, args: [{ isSignal: true, alias: "metadata", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }], zoomChange: [{ type: Output, args: ["zoomChange"] }], zoneChange: [{ type: Output, args: ["zoneChange"] }], _mapContainer: [{ type: ViewChild, args: ["map_container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CiscoMapComponent, { className: "CiscoMapComponent", filePath: "libs/components/src/lib/cisco-map.component.ts", lineNumber: 47 });
})();

// libs/components/src/lib/map-line-layer.ts
var SVG_NS = "http://www.w3.org/2000/svg";
var DEFAULT_COLOR = "var(--secondary, #2563eb)";
var DASH = [1, 10];
var MapLineLayer = class {
  /** @param animate Whether the dots of a line move along it */
  constructor(_animate) {
    this._animate = _animate;
    this._lines = [];
    this._paths = [];
    this.element = document.createElementNS(SVG_NS, "svg");
    this.element.setAttribute("aria-hidden", "true");
    this.element.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible";
  }
  setLines(lines) {
    this._lines = lines;
    this.element.replaceChildren();
    this._paths = lines.map((item) => {
      const color = item.color || DEFAULT_COLOR;
      const casing = this._path("var(--base-100, #fff)", 9);
      const line = this._path(color, 5);
      const end = this._path(color, 14);
      line.setAttribute("stroke-dasharray", DASH.join(" "));
      const group = document.createElementNS(SVG_NS, "g");
      if (item.opacity !== void 0) {
        group.setAttribute("opacity", `${item.opacity}`);
      }
      if (this._animate) {
        const flow = document.createElementNS(SVG_NS, "animate");
        flow.setAttribute("attributeName", "stroke-dashoffset");
        flow.setAttribute("from", "0");
        flow.setAttribute("to", `${-(DASH[0] + DASH[1])}`);
        flow.setAttribute("dur", "0.8s");
        flow.setAttribute("repeatCount", "indefinite");
        line.appendChild(flow);
      }
      group.append(casing, line, end);
      this.element.append(group);
      return { casing, line, end };
    });
  }
  /** Draw the lines for the view the projection describes */
  draw(project) {
    for (let i = 0; i < this._lines.length; i++) {
      const { points } = this._lines[i];
      const paths = this._paths[i];
      let d = "";
      let pen_down = false;
      for (const point of points) {
        const at = project(point);
        if (!at) {
          pen_down = false;
          continue;
        }
        d += `${pen_down ? "L" : "M"}${round(at.x)} ${round(at.y)}`;
        pen_down = true;
      }
      const last = points.length ? project(points[points.length - 1]) : null;
      setPath(paths.casing, d);
      setPath(paths.line, d);
      setPath(paths.end, last ? `M${round(last.x)} ${round(last.y)}h0` : "");
    }
  }
  destroy() {
    this.element.remove();
  }
  _path(color, width) {
    const path = document.createElementNS(SVG_NS, "path");
    path.style.cssText = `fill:none;stroke:${color};stroke-width:${width}px;stroke-linecap:round;stroke-linejoin:round`;
    return path;
  }
};
function setPath(path, d) {
  if (path.getAttribute("d") !== d)
    path.setAttribute("d", d);
}
function round(value) {
  return Math.round(value * 10) / 10;
}

// libs/components/src/lib/map-zoom-controls.component.ts
function MapZoomControlsComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.isometric.set(!ctx_r2.isometric());
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.rotate.emit(-45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(8, "icon");
    \u0275\u0275text(9, "rotate_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 8);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_10_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.rotate.emit(45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "rotate_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-base-200", ctx_r2.isometric())("text-secondary", ctx_r2.isometric());
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 11, ctx_r2.isometric() ? "EXPLORE.ISOMETRIC_UNLOCK" : "EXPLORE.ISOMETRIC_LOCK"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 13, ctx_r2.isometric() ? "EXPLORE.ISOMETRIC_UNLOCK" : "EXPLORE.ISOMETRIC_LOCK"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.isometric() ? "lock" : "view_in_ar");
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 15, "EXPLORE.ROTATE_LEFT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 17, "EXPLORE.ROTATE_LEFT"));
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(11, 19, "EXPLORE.ROTATE_RIGHT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 21, "EXPLORE.ROTATE_RIGHT"));
  }
}
function MapZoomControlsComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 16);
  }
}
function MapZoomControlsComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.mode() === "3d" ? "2D" : "3D", " ");
  }
}
function MapZoomControlsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275conditionalCreate(1, MapZoomControlsComponent_Conditional_1_Conditional_1_Template, 15, 23);
    \u0275\u0275elementStart(2, "button", 4);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.mode.set(ctx_r2.mode() === "3d" ? "2d" : "3d");
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275conditionalCreate(5, MapZoomControlsComponent_Conditional_1_Conditional_5_Template, 1, 1, "app-spinner", 5)(6, MapZoomControlsComponent_Conditional_1_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.mode() === "3d" && !ctx_r2.loading3d() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(3, 5, ctx_r2.loading3d() ? "EXPLORE.VIEW_3D_LOADING" : ctx_r2.mode() === "3d" ? "EXPLORE.VIEW_2D" : "EXPLORE.VIEW_3D"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 7, ctx_r2.loading3d() ? "EXPLORE.VIEW_3D_LOADING" : ctx_r2.mode() === "3d" ? "EXPLORE.VIEW_2D" : "EXPLORE.VIEW_3D"))("aria-busy", ctx_r2.loading3d());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.loading3d() ? 5 : 6);
  }
}
var MAP_ZOOM_STEP = 1.25;
var MapZoomControlsComponent = class _MapZoomControlsComponent {
  constructor() {
    this.step = MAP_ZOOM_STEP;
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = model(
      "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = model(
      false,
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can3d = input(
      false,
      ...ngDevMode ? [{ debugName: "can3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading3d = input(
      false,
      ...ngDevMode ? [{ debugName: "loading3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rotate = output();
  }
  static {
    this.\u0275fac = function MapZoomControlsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapZoomControlsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapZoomControlsComponent, selectors: [["map-zoom-controls"]], inputs: { zoom: [1, "zoom"], reset: [1, "reset"], mode: [1, "mode"], isometric: [1, "isometric"], can3d: [1, "can3d"], loading3d: [1, "loading3d"] }, outputs: { zoom: "zoomChange", reset: "resetChange", mode: "modeChange", isometric: "isometricChange", rotate: "rotate" }, decls: 18, vars: 19, consts: [[1, "absolute", "right-2", "bottom-16", "flex", "flex-col", "gap-2"], ["view-group", "", 1, "bg-base-100", "divide-base-300", "border-base-300", "flex", "flex-col", "divide-y", "overflow-hidden", "rounded-lg", "border", "shadow-md"], [1, "bg-base-100", "divide-base-300", "border-base-300", "flex", "flex-col", "divide-y", "overflow-hidden", "rounded-lg", "border", "shadow-md"], ["icon", "", "ripple", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "toggle-3d", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", "text-sm", "font-semibold", 3, "click", "appTooltip"], [1, "mx-auto", 3, "diameter"], ["icon", "", "ripple", "", "toggle-isometric", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "rotate-left", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "rotate-right", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"]], template: function MapZoomControlsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, MapZoomControlsComponent_Conditional_1_Template, 7, 9, "div", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "button", 3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_3_listener($event) {
          ctx.zoom.set(ctx.zoom() * ctx.step);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(6, "icon");
        \u0275\u0275text(7, "add");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "button", 3);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_8_listener($event) {
          ctx.zoom.set(ctx.zoom() / ctx.step);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(11, "icon");
        \u0275\u0275text(12, "remove");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "button", 3);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_13_listener($event) {
          ctx.reset.set(ctx.reset() + 1);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(16, "icon");
        \u0275\u0275text(17, "refresh");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.can3d() ? 1 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(4, 7, "EXPLORE.ZOOM_IN"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 9, "EXPLORE.ZOOM_IN"));
        \u0275\u0275advance(5);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(9, 11, "EXPLORE.ZOOM_OUT"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 13, "EXPLORE.ZOOM_OUT"));
        \u0275\u0275advance(5);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(14, 15, "EXPLORE.ZOOM_RESET"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(15, 17, "EXPLORE.ZOOM_RESET"));
      }
    }, dependencies: [IconComponent, TooltipDirective, SpinnerComponent, TranslatePipe], styles: ["\nbutton[_ngcontent-%COMP%] {\n  border-radius: 0;\n}\n/*# sourceMappingURL=map-zoom-controls.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapZoomControlsComponent, [{
    type: Component,
    args: [{ selector: "map-zoom-controls", template: `
        <div class="absolute right-2 bottom-16 flex flex-col gap-2">
            <!-- The view controls and the zoom controls are separate groups -->
            @if (can3d()) {
                <div
                    view-group
                    class="bg-base-100 divide-base-300 border-base-300 flex flex-col divide-y overflow-hidden rounded-lg border shadow-md"
                >
                    <!-- The 3D controls do nothing until the 3D view is on show -->
                    @if (mode() === '3d' && !loading3d()) {
                        <button
                            icon
                            ripple
                            toggle-isometric
                            [appTooltip]="
                                (isometric()
                                    ? 'EXPLORE.ISOMETRIC_UNLOCK'
                                    : 'EXPLORE.ISOMETRIC_LOCK'
                                ) | translate
                            "
                            [attr.aria-label]="
                                (isometric()
                                    ? 'EXPLORE.ISOMETRIC_UNLOCK'
                                    : 'EXPLORE.ISOMETRIC_LOCK'
                                ) | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            [class.bg-base-200]="isometric()"
                            [class.text-secondary]="isometric()"
                            (click)="
                                isometric.set(!isometric());
                                $event.stopPropagation()
                            "
                        >
                            <icon>{{
                                isometric() ? 'lock' : 'view_in_ar'
                            }}</icon>
                        </button>
                        <button
                            icon
                            ripple
                            rotate-left
                            [appTooltip]="'EXPLORE.ROTATE_LEFT' | translate"
                            [attr.aria-label]="
                                'EXPLORE.ROTATE_LEFT' | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            (click)="rotate.emit(-45); $event.stopPropagation()"
                        >
                            <icon>rotate_left</icon>
                        </button>
                        <button
                            icon
                            ripple
                            rotate-right
                            [appTooltip]="'EXPLORE.ROTATE_RIGHT' | translate"
                            [attr.aria-label]="
                                'EXPLORE.ROTATE_RIGHT' | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            (click)="rotate.emit(45); $event.stopPropagation()"
                        >
                            <icon>rotate_right</icon>
                        </button>
                    }
                    <!-- The toggle sits last so it keeps its place when the 3D controls show -->
                    <button
                        icon
                        ripple
                        toggle-3d
                        [appTooltip]="
                            (loading3d()
                                ? 'EXPLORE.VIEW_3D_LOADING'
                                : mode() === '3d'
                                  ? 'EXPLORE.VIEW_2D'
                                  : 'EXPLORE.VIEW_3D'
                            ) | translate
                        "
                        [attr.aria-label]="
                            (loading3d()
                                ? 'EXPLORE.VIEW_3D_LOADING'
                                : mode() === '3d'
                                  ? 'EXPLORE.VIEW_2D'
                                  : 'EXPLORE.VIEW_3D'
                            ) | translate
                        "
                        [attr.aria-busy]="loading3d()"
                        appTooltipPosition="left"
                        class="hover:bg-base-200 text-sm font-semibold"
                        (click)="
                            mode.set(mode() === '3d' ? '2d' : '3d');
                            $event.stopPropagation()
                        "
                    >
                        @if (loading3d()) {
                            <app-spinner class="mx-auto" [diameter]="16" />
                        } @else {
                            {{ mode() === '3d' ? '2D' : '3D' }}
                        }
                    </button>
                </div>
            }
            <div
                class="bg-base-100 divide-base-300 border-base-300 flex flex-col divide-y overflow-hidden rounded-lg border shadow-md"
            >
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_IN' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_IN' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="zoom.set(zoom() * step); $event.stopPropagation()"
                >
                    <icon>add</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_OUT' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_OUT' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="zoom.set(zoom() / step); $event.stopPropagation()"
                >
                    <icon>remove</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_RESET' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_RESET' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="reset.set(reset() + 1); $event.stopPropagation()"
                >
                    <icon>refresh</icon>
                </button>
            </div>
        </div>
    `, imports: [IconComponent, TranslatePipe, TooltipDirective, SpinnerComponent], styles: ["/* angular:styles/component:css;3acd8ef39876159d073e8897fa9cab043ba04b0b5279b833ba6e69fa287e4f39;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/map-zoom-controls.component.ts */\nbutton {\n  border-radius: 0;\n}\n/*# sourceMappingURL=map-zoom-controls.component.css.map */\n"] }]
  }], null, { zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }, { type: Output, args: ["modeChange"] }], isometric: [{ type: Input, args: [{ isSignal: true, alias: "isometric", required: false }] }, { type: Output, args: ["isometricChange"] }], can3d: [{ type: Input, args: [{ isSignal: true, alias: "can3d", required: false }] }], loading3d: [{ type: Input, args: [{ isSignal: true, alias: "loading3d", required: false }] }], rotate: [{ type: Output, args: ["rotate"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapZoomControlsComponent, { className: "MapZoomControlsComponent", filePath: "libs/components/src/lib/map-zoom-controls.component.ts", lineNumber: 166 });
})();

// libs/components/src/lib/dynamic-map.component.ts
var _c07 = ["mapContainer"];
var _c12 = ["feature"];
var _c22 = ["*"];
var _forTrack03 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.selector;
var _forTrack2 = ($index, $item) => $item.name;
var _forTrack3 = ($index, $item) => $item.text;
var _forTrack4 = ($index, $item) => $item.track_id || $index;
function DynamicMapComponent_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 48);
  }
}
function DynamicMapComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
function DynamicMapComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DynamicMapComponent_Conditional_3_Conditional_0_Template, 1, 1, "app-spinner", 7);
    \u0275\u0275conditionalCreate(1, DynamicMapComponent_Conditional_3_Conditional_1_Template, 4, 3, "div", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.loading() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.error() ? 1 : -1);
  }
}
function DynamicMapComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_EMPTY"), " ");
  }
}
function DynamicMapComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "map-zoom-controls", 9);
    \u0275\u0275listener("zoomChange", function DynamicMapComponent_Conditional_6_Template_map_zoom_controls_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.zoomTo($event));
    });
    \u0275\u0275twoWayListener("resetChange", function DynamicMapComponent_Conditional_6_Template_map_zoom_controls_resetChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.reset, $event) || (ctx_r0.reset = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("zoom", ctx_r0.zoom());
    \u0275\u0275twoWayProperty("reset", ctx_r0.reset);
  }
}
function DynamicMapComponent_Conditional_7_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function DynamicMapComponent_Conditional_7_For_5_Template_button_click_0_listener() {
      const section_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleDebugSection(section_r4.key));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-white/30", ctx_r0.debug_section() === section_r4.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", section_r4.key, " (", section_r4.count, ") ");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 18);
  }
  if (rf & 2) {
    const prop_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("background", prop_r6.color);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Conditional_3_Template, 1, 2, "span", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prop_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(" " + prop_r6.name + ": " + prop_r6.value + ";");
    \u0275\u0275advance();
    \u0275\u0275conditional(prop_r6.color ? 3 : -1);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Template, 4, 2, "div", 16, _forTrack2);
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(block_r7.selector + " {");
    \u0275\u0275advance();
    \u0275\u0275repeater(block_r7.props);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate("}");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.debug_filter().trim() ? "No matches" : "No styles");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_Template, 6, 2, null, null, _forTrack1, false, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_ForEmpty_2_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r0.debug_style_blocks());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, " [missing on map] ");
    \u0275\u0275elementEnd();
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275listener("mouseenter", function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template_div_mouseenter_0_listener() {
      const entry_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.highlightDebugEntry(entry_r9));
    })("mouseleave", function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template_div_mouseleave_0_listener() {
      const entry_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.clearDebugHighlight(entry_r9));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Conditional_3_Template, 2, 0, "span", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r9 = ctx.$implicit;
    \u0275\u0275classProp("bg-red-500/20", entry_r9.missing)("text-red-200", entry_r9.missing)("cursor-default", entry_r9.ref);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r9.text);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r9.missing ? 3 : -1);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.debug_detail_empty_text());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template, 4, 8, "div", 19, _forTrack3, false, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_ForEmpty_2_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r0.debug_detail_entries());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 14);
    \u0275\u0275twoWayListener("ngModelChange", function DynamicMapComponent_Conditional_7_Conditional_6_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.debug_filter, $event) || (ctx_r0.debug_filter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(1, "div", 15);
    \u0275\u0275conditionalCreate(2, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_Template, 3, 1)(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_Template, 3, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.debug_filter);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.debug_section() === "styles" ? 2 : 3);
  }
}
function DynamicMapComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11);
    \u0275\u0275repeaterCreate(4, DynamicMapComponent_Conditional_7_For_5_Template, 2, 4, "button", 12, _forTrack03);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DynamicMapComponent_Conditional_7_Conditional_6_Template, 4, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.debug_text(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.debug_sections());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.debug_section() ? 6 : -1);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_ng_container_0_Template, 1, 0, "ng-container", 24);
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext(2);
    const element_r11 = ctx_r9.$implicit;
    const \u0275$index_82_r12 = ctx_r9.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngComponentOutlet", element_r11.content)("ngComponentOutletInjector", ctx_r0.injectors()[\u0275$index_82_r12]);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 23);
  }
  if (rf & 2) {
    const element_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("innerHTML", element_r11.content, \u0275\u0275sanitizeHtml);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_ng_container_0_Template, 1, 0, "ng-container", 25);
  }
  if (rf & 2) {
    const element_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("ngTemplateOutlet", element_r11.content)("ngTemplateOutletContext", element_r11.data);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 22, 1);
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_Template, 1, 2, "ng-container")(4, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_4_Template, 1, 1, "div", 23)(5, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_Template, 1, 2, "ng-container");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const element_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("el-id", element_r11.location)("track-id", element_r11.track_id);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = ctx_r0.contentType(element_r11.content)) === "component" ? 3 : tmp_17_0 === "html" ? 4 : 5);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Template, 6, 3, "div");
  }
  if (rf & 2) {
    const element_r11 = ctx.$implicit;
    \u0275\u0275conditional(element_r11 ? 0 : -1);
  }
}
function DynamicMapComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, DynamicMapComponent_Conditional_8_For_2_Template, 1, 1, null, null, _forTrack4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.features());
  }
}
var ZOOM_DURATION = 220;
var COVER_TIMEOUT = 4e3;
function reducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function copyOf(canvas) {
  if (!canvas.width || !canvas.height)
    return null;
  const copy = document.createElement("canvas");
  copy.width = canvas.width;
  copy.height = canvas.height;
  const context = copy.getContext("2d");
  if (!context)
    return null;
  context.drawImage(canvas, 0, 0);
  return copy;
}
var DynamicMapComponent = class _DynamicMapComponent {
  toggleDebugSection(section) {
    this.debug_section.update((current) => current === section ? null : section);
  }
  highlightDebugEntry(entry) {
    if (!entry.ref || entry.missing)
      return;
    this._map_viewer?.setDebugHighlight(entry.ref);
  }
  clearDebugHighlight(entry) {
    if (!entry.ref || entry.missing)
      return;
    this._map_viewer?.setDebugHighlight("");
  }
  constructor() {
    this._injector = inject(Injector);
    this._zone = inject(NgZone);
    this._map_viewer = null;
    this._viewer_version = signal(
      0,
      ...ngDevMode ? [{ debugName: "_viewer_version" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._zoom_frame = null;
    this._zoom_target = 1;
    this._cover = null;
    this._viewer_request = 0;
    this._line_layer = new MapLineLayer(!reducedMotion());
    this._last_src = "";
    this._map_container = viewChild(
      "mapContainer",
      ...ngDevMode ? [{ debugName: "_map_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._feature_elements = viewChildren("feature", __spreadValues({}, ngDevMode ? { debugName: "_feature_elements" } : (
      /* istanbul ignore next */
      {}
    )));
    this.src = input(
      "",
      ...ngDevMode ? [{ debugName: "src" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.center = model(
      { x: 0.5, y: 0.5 },
      ...ngDevMode ? [{ debugName: "center" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fixedResolution = input(
      0,
      ...ngDevMode ? [{ debugName: "fixedResolution" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug = model(
      false,
      ...ngDevMode ? [{ debugName: "debug" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.styles = input(
      {},
      ...ngDevMode ? [{ debugName: "styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = input(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labels = input(
      [],
      ...ngDevMode ? [{ debugName: "labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = input(
      [],
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.actions = input(
      [],
      ...ngDevMode ? [{ debugName: "actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      {},
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      "",
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = input(
      "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = input(
      false,
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mapInfo = output();
    this.mode3dFailed = output();
    this.loading3d = output();
    this._loading_3d = false;
    this.injectors = signal(
      [],
      ...ngDevMode ? [{ debugName: "injectors" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_interactive = computed(
      () => {
        const { disable_pan, disable_zoom } = this.options() || {};
        return !(disable_pan && disable_zoom);
      },
      ...ngDevMode ? [{ debugName: "is_interactive" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._element_mappings = signal(
      null,
      ...ngDevMode ? [{ debugName: "_element_mappings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._hotkey_sub = inject(HotkeysService).listen(["Control", "Alt", "Shift", "KeyG"], () => this.debug.update((state) => !state));
    this._debug_state = signal(
      null,
      ...ngDevMode ? [{ debugName: "_debug_state" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_text = computed(
      () => {
        const state = this._debug_state();
        if (!state)
          return "";
        const center = this.center();
        const status = this.error() ? "error" : this.loading() ? "loading" : this.src() ? "ready" : "no map";
        return [
          "MAP DEBUG (Ctrl+Alt+Shift+G)",
          `src:      ${this._middleTruncate(this.src().split("/").pop() || "\u2014", 36)}`,
          `status:   ${status}`,
          `texture:  ${state.texture} (${state.texture_mode})`,
          `aspect:   ${state.aspect}`,
          `view:     ${state.view}`,
          `zoom:     ${this.zoom().toFixed(2)}`,
          `center:   ${center.x.toFixed(3)}, ${center.y.toFixed(3)}`,
          `pointer:  ${state.pointer}`,
          `hover:    ${state.hover}`,
          `elements: ${state.elements}`,
          `overlays: ${state.overlays}`,
          `draw:     ${state.draw}`,
          ...state.extra
        ].join("\n");
      },
      ...ngDevMode ? [{ debugName: "debug_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_section = signal(
      null,
      ...ngDevMode ? [{ debugName: "debug_section" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_filter = signal(
      "",
      ...ngDevMode ? [{ debugName: "debug_filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_sections = computed(
      () => [
        { key: "styles", count: Object.keys(this.styles() || {}).length },
        { key: "features", count: (this.features() || []).length },
        { key: "labels", count: (this.labels() || []).length },
        { key: "actions", count: (this.actions() || []).length }
      ],
      ...ngDevMode ? [{ debugName: "debug_sections" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_style_blocks = computed(
      () => {
        if (this.debug_section() !== "styles")
          return [];
        const blocks = Object.entries(this.styles() || {}).map(([selector, style]) => ({
          selector,
          props: Object.entries(style).map(([name, value]) => {
            const value_text = `${value}`;
            const color = value_text.replace("!important", "").trim();
            return {
              name,
              value: value_text,
              color: typeof CSS !== "undefined" && CSS.supports("color", color) ? color : ""
            };
          })
        }));
        const filter = this.debug_filter().trim().toLowerCase();
        if (!filter)
          return blocks;
        return blocks.filter(({ selector, props }) => selector.toLowerCase().includes(filter) || props.some((prop) => `${prop.name}: ${prop.value}`.toLowerCase().includes(filter)));
      },
      ...ngDevMode ? [{ debugName: "debug_style_blocks" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_detail_entries = computed(
      () => {
        const section = this.debug_section();
        let entries;
        switch (section) {
          case "features":
            entries = this._describeFeatures();
            break;
          case "labels":
            entries = this._describeLabels();
            break;
          case "actions":
            entries = this._describeActions();
            break;
          default:
            return [];
        }
        const filter = this.debug_filter().trim().toLowerCase();
        if (filter) {
          entries = entries.filter((entry) => entry.text.toLowerCase().includes(filter));
        }
        return entries;
      },
      ...ngDevMode ? [{ debugName: "debug_detail_entries" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_detail_empty_text = computed(
      () => {
        const section = this.debug_section();
        const filter = this.debug_filter().trim();
        return filter ? "No matches" : `No ${section}`;
      },
      ...ngDevMode ? [{ debugName: "debug_detail_empty_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load3DViewer = () => import("./viewer-ZEQ2OJKS.js").then((m) => m.Map3DViewer);
    effect(() => {
      this._viewer_version();
      const src = this.src();
      if (src && this._map_viewer) {
        if (this._last_src && this._last_src !== src) {
          this.zoom.set(1);
          this.center.set({ x: 0.5, y: 0.5 });
        }
        this._last_src = src;
        this._loadMap(src);
      }
    });
    effect(() => {
      this._viewer_version();
      const styles = this.styles() || {};
      if (this._map_viewer) {
        this._applyStyles(styles);
      }
    });
    effect(() => {
      const lines = this.lines() || [];
      this._viewer_version();
      this._line_layer.setLines(lines);
      this._drawLines();
    });
    effect(() => {
      const features = this.features() || [];
      const labels = this.labels() || [];
      const feature_elements = this._feature_elements();
      this._viewer_version();
      if (this._map_viewer) {
        this._applyOverlays(features, labels, feature_elements);
      }
    });
    effect(() => {
      this.features();
      this._updateInjectors();
    });
    effect(() => {
      this._viewer_version();
      const actions = this.actions() || [];
      if (this._map_viewer) {
        this._applyActions(actions);
      }
    });
    effect(() => {
      this._viewer_version();
      const zoom_val = this.zoom() ?? 1;
      const viewer = this._map_viewer;
      if (!viewer)
        return;
      if (this._zoom_frame !== null) {
        if (zoom_val === this._zoom_target)
          return;
        this._cancelZoom();
      }
      viewer.setZoom(zoom_val);
      if (viewer.zoom !== zoom_val)
        this.zoom.set(viewer.zoom);
    });
    effect(() => {
      this._viewer_version();
      const center_val = this.center() ?? { x: 0.5, y: 0.5 };
      const viewer = this._map_viewer;
      if (!viewer)
        return;
      viewer.setCenter(__spreadValues({}, center_val));
      const { x, y } = viewer.center;
      if (x !== center_val.x || y !== center_val.y) {
        this.center.set({ x, y });
      }
    });
    effect(() => {
      this._viewer_version();
      const megapixels = this.fixedResolution() ?? 0;
      this._map_viewer?.setFixedResolution(megapixels);
    });
    effect(() => {
      this._viewer_version();
      const options = this.options();
      this._map_viewer?.setOptions(options || {});
    });
    effect(() => {
      if (this.reset() > 0) {
        this.zoom.set(1);
        this.center.set({ x: 0.5, y: 0.5 });
        const viewer = untracked(() => this._map_viewer);
        if (viewer && "resetView" in viewer)
          viewer.resetView();
      }
    });
    effect(() => {
      const mode = this.mode();
      untracked(() => this._useViewer(mode));
    });
    effect(() => {
      this._viewer_version();
      const isometric = this.isometric();
      const viewer = this._map_viewer;
      if (viewer && "setIsometric" in viewer) {
        viewer.setIsometric(isometric);
      }
    });
    effect(() => {
      this._viewer_version();
      const focus = this.focus();
      if (focus && this._element_mappings()) {
        this._map_viewer?.focusOn(focus);
      }
    });
    effect((onCleanup) => {
      this._viewer_version();
      this._map_viewer?.setDebug(this.debug());
      if (!this.debug()) {
        this._debug_state.set(null);
        this.debug_section.set(null);
        this.debug_filter.set("");
        return;
      }
      const update = () => {
        const viewer = this._map_viewer;
        if (!viewer)
          return;
        const image = viewer.map_image;
        const info = viewer.debug_info;
        this._debug_state.set({
          texture: image ? `${image.width}\xD7${image.height}` : "none",
          texture_mode: viewer.texture_mode,
          aspect: (viewer.map?.aspect_ratio || 1).toFixed(3),
          view: `${viewer.container.clientWidth}\xD7${viewer.container.clientHeight}`,
          pointer: info.pointer ? `${info.pointer.x.toFixed(3)}, ${info.pointer.y.toFixed(3)}` : "\u2014",
          hover: info.hover_id ? `#${info.hover_id}` : "\u2014",
          elements: viewer.map?.element_bounds.size || 0,
          overlays: viewer.overlay_count,
          draw: `${info.last_draw_ms.toFixed(1)}ms \xB7 ${info.draws_last_second}/s`,
          extra: "setAngles" in viewer ? this._debug3D(viewer) : []
        });
      };
      update();
      const interval = setInterval(update, 250);
      onCleanup(() => clearInterval(interval));
    });
  }
  ngOnInit() {
    this._useViewer(this.mode());
  }
  ngOnDestroy() {
    this._cancelZoom();
    this._viewer_request++;
    this._hotkey_sub.unsubscribe();
    this._map_viewer?.destroy();
    this._map_viewer = null;
    this._line_layer.destroy();
  }
  /** Draw the lines for the view of the viewer */
  _drawLines() {
    const viewer = this._map_viewer;
    if (viewer)
      this._line_layer.draw((point) => viewer.screenPoint(point));
  }
  _cancelZoom() {
    if (this._zoom_frame !== null)
      cancelAnimationFrame(this._zoom_frame);
    this._zoom_frame = null;
  }
  /** Change the zoom as a short animation. */
  zoomTo(zoom) {
    const viewer = this._map_viewer;
    this._cancelZoom();
    const from = viewer?.zoom ?? 0;
    if (!viewer || reducedMotion() || !(from > 0) || !(zoom > 0)) {
      return this.zoom.set(zoom);
    }
    const start = performance.now();
    const step = () => {
      if (this._map_viewer !== viewer) {
        this._cancelZoom();
        this._map_viewer?.setZoom(zoom);
        return;
      }
      const progress = Math.min(1, (performance.now() - start) / ZOOM_DURATION);
      const eased = 1 - Math.pow(1 - progress, 3);
      viewer.setZoom(from * Math.pow(zoom / from, eased));
      if (progress < 1) {
        this._zoom_frame = requestAnimationFrame(step);
        return;
      }
      this._zoom_frame = null;
      this.zoom.set(viewer.zoom);
    };
    this._zoom_frame = requestAnimationFrame(step);
    this._zoom_target = zoom;
    this.zoom.set(zoom);
  }
  /**
   * Turn the 3D view about the centre of the view, in degrees clockwise.
   * An isometric view turns a quarter of a circle, to its next corner.
   */
  rotateBy(degrees) {
    const viewer = this._map_viewer;
    if (viewer && "turnBy" in viewer)
      viewer.turnBy(degrees);
  }
  /**
   * Use the viewer for a mode. The 3D viewer is loaded on first use; until
   * it arrives, and when it cannot start, the map is drawn in 2D.
   */
  async _useViewer(mode) {
    const container = this._map_container()?.nativeElement;
    if (!container)
      return;
    const request = ++this._viewer_request;
    this._setLoading3d(false);
    if (!this._map_viewer)
      this._setViewer(() => new MapViewer(container));
    const current = this._map_viewer;
    if ("setAngles" in current) {
      if (mode === "3d") {
        if (!this._cover)
          current.raise();
        return;
      }
      let cover2 = null;
      if (this._canAnimate(current)) {
        await current.lower(this._flatHeight(container, current));
        if (request !== this._viewer_request)
          return;
        cover2 = current.snapshot();
      }
      this._setViewer(() => new MapViewer(container));
      this._coverUntilDrawn(cover2);
      return;
    }
    if (mode === "2d")
      return;
    this._setLoading3d(true);
    let Map3DViewer;
    try {
      Map3DViewer = await this._load3DViewer();
    } catch (error) {
      console.warn("[MAP] 3D view failed to download.", error);
      if (request !== this._viewer_request)
        return;
      this._setLoading3d(false);
      return this.mode3dFailed.emit("load");
    }
    if (request !== this._viewer_request)
      return;
    this._setLoading3d(false);
    const last = this._map_viewer;
    const animate = !!last && this._canAnimate(last);
    const cover = animate ? copyOf(last.canvas) : null;
    const flat_height = this._flatHeight(container, last);
    try {
      this._setViewer(() => {
        const viewer = new Map3DViewer(container, {
          load: getMapDetails
        });
        if (cover)
          viewer.flatten(flat_height);
        return viewer;
      });
      this._coverUntilDrawn(cover);
    } catch (error) {
      console.warn("[MAP] 3D view failed to start.", error);
      if (!this._map_viewer) {
        this._setViewer(() => new MapViewer(container));
      }
      this.mode3dFailed.emit("unsupported");
    }
  }
  /**
   * Whether a change of view from a viewer can be animated: it has the
   * map of this component drawn, and the user has not asked for less motion.
   */
  _canAnimate(viewer) {
    return !reducedMotion() && !!viewer.map_image && !this.loading() && !this.error();
  }
  /** Height in CSS pixels at which the 2D view shows the whole map at zoom 1 */
  _flatHeight(container, viewer) {
    return fittedMapHeight(container.clientWidth || 1, container.clientHeight || 1, viewer?.map?.aspect_ratio || 1);
  }
  /**
   * Keep a picture of the last view over the new viewer until it has
   * drawn its map, so the map does not blink out between the two. A 3D
   * view that was flattened to match the picture is then raised.
   */
  _coverUntilDrawn(cover) {
    this._cover?.remove();
    this._cover = null;
    const viewer = this._map_viewer;
    if (!viewer)
      return;
    const uncover = () => {
      if (this._cover === cover)
        this._cover = null;
      cover?.remove();
      if (this._map_viewer === viewer && "raise" in viewer)
        viewer.raise();
    };
    if (!cover)
      return uncover();
    cover.style.cssText = "position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;";
    viewer.container.insertBefore(cover, viewer.overlays);
    this._cover = cover;
    const deadline = performance.now() + COVER_TIMEOUT;
    const check = () => {
      if (this._cover !== cover)
        return;
      const late = performance.now() > deadline;
      if (this._map_viewer !== viewer || this.error() || late) {
        return uncover();
      }
      if (!viewer.map_image || this.loading()) {
        return requestAnimationFrame(check);
      }
      const drawn = "ready" in viewer ? Promise.race([
        viewer.ready(),
        new Promise((done) => setTimeout(done, 1e3))
      ]) : Promise.resolve();
      drawn.then(() => requestAnimationFrame(uncover));
    };
    requestAnimationFrame(check);
  }
  _setLoading3d(loading) {
    if (loading === this._loading_3d)
      return;
    this._loading_3d = loading;
    this.loading3d.emit(loading);
  }
  /** Replace the viewer. Both kinds draw into the same container, so the old one goes first. */
  _setViewer(create) {
    this._map_viewer?.destroy();
    this._map_viewer = null;
    const viewer = this._zone.runOutsideAngular(create);
    this._map_viewer = viewer;
    viewer.container.insertBefore(this._line_layer.element, viewer.overlays);
    viewer.onOverlaysMoved = () => this._drawLines();
    viewer.onViewChange = (event) => this._zone.run(() => {
      if (this._zoom_frame === null)
        this.zoom.set(event.zoom);
      this.center.set(event.center);
    });
    this._viewer_version.update((version) => version + 1);
  }
  /**
   * Determine the type of content for rendering in template
   */
  contentType(content) {
    return typeof content === "string" ? "html" : content instanceof TemplateRef ? "template" : "component";
  }
  /** Zoom with + and -, and pan with the arrow keys */
  onKeydown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey)
      return;
    const { disable_zoom, disable_pan } = this.options() || {};
    const zoom = this.zoom() ?? 1;
    const { x, y } = this.center() ?? { x: 0.5, y: 0.5 };
    const step = 0.1 / zoom;
    const viewer = this._map_viewer;
    const pan = (across, down) => {
      if (disable_pan)
        return;
      if (viewer && "panBy" in viewer)
        viewer.panBy(across, down);
      else
        this.center.set({ x: x + step * across, y: y + step * down });
    };
    const changes = {
      "+": () => !disable_zoom && this.zoomTo(zoom * MAP_ZOOM_STEP),
      "=": () => !disable_zoom && this.zoomTo(zoom * MAP_ZOOM_STEP),
      "-": () => !disable_zoom && this.zoomTo(zoom / MAP_ZOOM_STEP),
      ArrowUp: () => pan(0, -1),
      ArrowDown: () => pan(0, 1),
      ArrowLeft: () => pan(-1, 0),
      ArrowRight: () => pan(1, 0)
    };
    if (!changes[event.key])
      return;
    event.preventDefault();
    changes[event.key]();
  }
  _loadMap(src) {
    const simp_url = src.toLowerCase();
    if (!simp_url.includes("svg") && !simp_url.includes("upload")) {
      this.loading.set(false);
      this.error.set(true);
      return;
    }
    this.loading.set(true);
    this.error.set(false);
    const viewer = this._map_viewer;
    viewer.setMap(src).then(() => {
      if (this.src() !== src || this._map_viewer !== viewer)
        return;
      this.loading.set(false);
      const mappings = Object.fromEntries(viewer.map?.element_bounds || []);
      this._element_mappings.set(mappings);
      this.mapInfo.emit(mappings);
    }).catch((e) => {
      console.warn("[MAP] Failed to load map.", e);
      if (this.src() !== src || this._map_viewer !== viewer)
        return;
      this.loading.set(false);
      this.error.set(true);
    });
  }
  _applyStyles(styles) {
    if (!this._map_viewer)
      return;
    const style_map = {};
    for (const [selector, style_obj] of Object.entries(styles)) {
      style_map[selector] = this._objectToCssText(style_obj);
    }
    this._map_viewer.setStyles(style_map);
  }
  _objectToCssText(style_obj) {
    return Object.entries(style_obj).map(([prop, value]) => {
      const kebab_prop = prop.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
      const important = `${value}`.includes("!important") ? "" : " !important";
      return `${kebab_prop}: ${value}${important}`;
    }).join("; ");
  }
  _applyOverlays(features, labels, feature_elements) {
    if (!this._map_viewer)
      return;
    const overlays = [];
    for (let i = 0; i < features.length; i++) {
      const feature = features[i];
      if (!feature.location)
        continue;
      const contents = feature_elements[i]?.nativeElement;
      if (!contents)
        continue;
      const fill_bounds = feature.hover || feature.full_size;
      overlays.push({
        ref: feature.location,
        type: fill_bounds ? "box" : "point",
        contents,
        scale_with_zoom: !fill_bounds,
        hover: feature.hover,
        z_index: feature.z_index,
        top_face: feature.top_face,
        heading: fill_bounds ? void 0 : feature.heading
      });
    }
    for (const label of labels) {
      if (!label.location || !label.content)
        continue;
      const element = document.createElement("label");
      element.className = ["map-label", ...label.css_class || []].join(" ");
      element.textContent = label.content;
      overlays.push({
        ref: label.location,
        type: "point",
        contents: element,
        scale_with_zoom: true,
        min_zoom: label.zoom_level,
        z_index: label.z_index
      });
    }
    this._map_viewer.setOverlays(overlays);
  }
  _applyActions(actions) {
    if (!this._map_viewer)
      return;
    const map_actions = [];
    for (const action of actions) {
      if (!action.id)
        continue;
      const events = this._convertActionTypes(action.action);
      if (events.length === 0)
        continue;
      const callback = (p) => {
        const synthetic_event = new CustomEvent("mapaction", {
          detail: { point: p }
        });
        action.callback(synthetic_event, { x: p.x, y: p.y });
      };
      map_actions.push({
        ref: action.id,
        events,
        priority: action.priority,
        callback
      });
    }
    this._map_viewer.setActions(map_actions);
  }
  _convertActionTypes(action_types) {
    const types = Array.isArray(action_types) ? action_types : [action_types];
    const events = [];
    for (const type of types) {
      switch (type) {
        case "click":
          events.push("click");
          break;
        case "mousedown":
        case "touchstart":
          events.push("pointerdown");
          break;
        case "mouseup":
        case "touchend":
          events.push("pointerup");
          break;
        case "enter":
          events.push("pointerenter");
          break;
        case "leave":
          events.push("pointerleave");
          break;
        case "*":
          events.push("click", "pointerdown", "pointerup", "pointerenter", "pointerleave");
          break;
        default:
          events.push(type);
      }
    }
    return unique(events);
  }
  /** Truncate the middle of a string with "..." to fit the given length */
  _middleTruncate(value, max_length) {
    if (value.length <= max_length)
      return value;
    const keep = max_length - 3;
    const front = Math.ceil(keep / 2);
    const back = keep - front;
    return `${value.slice(0, front)}...${value.slice(value.length - back)}`;
  }
  _formatLocation(location2) {
    return typeof location2 === "string" ? `#${location2}` : `${location2.x.toFixed(3)}, ${location2.y.toFixed(3)}`;
  }
  /** Debug panel lines for the 3D view: camera, scale, raised elements and GPU work */
  _debug3D(viewer) {
    const info = viewer.debug_info;
    const { width, depth } = viewer.size;
    const kinds = /* @__PURE__ */ new Map();
    for (const { kind } of viewer.footprints) {
      kinds.set(kind, (kinds.get(kind) || 0) + 1);
    }
    const raised = [...kinds].sort((a, b) => b[1] - a[1]).map(([kind, count]) => `${kind} ${count}`).join(", ");
    return [
      `camera:   tilt ${viewer.tilt.toFixed(1)}\xB0 \xB7 bearing ${viewer.bearing.toFixed(1)}\xB0${viewer.isometric ? " \xB7 isometric" : ""}`,
      `scale:    ${viewer.unit.toFixed(2)} units/m \xB7 ${width.toFixed(1)}\xD7${depth.toFixed(1)} m`,
      `raised:   ${viewer.footprints.length}${raised ? ` (${raised})` : ""}`,
      `surface:  ${info.surface || "\u2014"}`,
      `gpu:      ${info.draw_calls} calls \xB7 ${info.triangles.toLocaleString()} tris`
    ];
  }
  _debugRef(ref) {
    if (typeof ref !== "string") {
      return { location: this._formatLocation(ref), missing: false };
    }
    return {
      ref,
      location: this._formatLocation(ref),
      missing: !!this._element_mappings() && !this._element_mappings()?.[ref]
    };
  }
  _describeFeatures() {
    return (this.features() || []).map((feature, index) => {
      const target = this._debugRef(feature.location);
      const content = feature.content instanceof HTMLElement ? "element" : feature.content ? this.contentType(feature.content) : "none";
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          feature.track_id ? `track: ${feature.track_id}` : "",
          `content: ${content}`,
          feature.hover ? "hover" : "",
          feature.full_size ? "full-size" : "",
          feature.z_index != null ? `z: ${feature.z_index}` : "",
          feature.data && Object.keys(feature.data).length ? `data: ${Object.keys(feature.data).join(", ")}` : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  _describeLabels() {
    return (this.labels() || []).map((label, index) => {
      const target = this._debugRef(label.location);
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          `"${label.content}"`,
          label.zoom_level != null ? `zoom \u2265 ${label.zoom_level}` : "",
          label.css_class?.length ? `class: ${label.css_class.join(" ")}` : "",
          label.z_index != null ? `z: ${label.z_index}` : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  _describeActions() {
    return (this.actions() || []).map((action, index) => {
      const types = Array.isArray(action.action) ? action.action : [action.action];
      const target = this._debugRef(action.id);
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          types.join(", "),
          action.priority != null ? `priority: ${action.priority}` : "",
          action.zone ? "zone" : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  /**
   * Give each feature an injector with its data. A feature keeps its
   * injector, and so its component, while its key (track ID, or list index
   * without one) and data values stay the same. Changed data gets a new
   * injector, which rebuilds the component with the new values.
   */
  _updateInjectors() {
    const old_injectors = new Map(untracked(() => this.injectors()).map((injector, index) => [
      injector.get(MAP_FEATURE_DATA)?.track_id || index,
      injector
    ]));
    this.injectors.set((this.features() || []).map((f, index) => {
      const data = __spreadValues({ track_id: f.track_id }, f.data);
      const old = old_injectors.get(f.track_id || index);
      if (old && sameValues(old.get(MAP_FEATURE_DATA), data)) {
        return old;
      }
      return Injector.create({
        providers: [{ provide: MAP_FEATURE_DATA, useValue: data }],
        parent: this._injector
      });
    }));
  }
  static {
    this.\u0275fac = function DynamicMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DynamicMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DynamicMapComponent, selectors: [["dynamic-map"]], viewQuery: function DynamicMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._map_container, _c07, 5)(ctx._feature_elements, _c12, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { src: [1, "src"], zoom: [1, "zoom"], center: [1, "center"], fixedResolution: [1, "fixedResolution"], debug: [1, "debug"], reset: [1, "reset"], styles: [1, "styles"], features: [1, "features"], labels: [1, "labels"], lines: [1, "lines"], actions: [1, "actions"], options: [1, "options"], focus: [1, "focus"], mode: [1, "mode"], isometric: [1, "isometric"] }, outputs: { zoom: "zoomChange", center: "centerChange", debug: "debugChange", reset: "resetChange", mapInfo: "mapInfo", mode3dFailed: "mode3dFailed", loading3d: "loading3d" }, ngContentSelectors: _c22, decls: 9, vars: 11, consts: [["mapContainer", ""], ["feature", ""], ["aria-roledescription", "map", 1, "absolute", "inset-0", 3, "keydown"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], [3, "zoom", "reset"], [1, "absolute", "top-2", "right-2", "z-40", "flex", "max-h-[80%]", "max-w-[32rem]", "flex-col", "rounded", "bg-black/80", "font-mono", "text-[11px]", "leading-4", "text-white"], ["hidden", ""], [1, "absolute", "z-30", 3, "diameter"], [1, "opacity-30"], [3, "zoomChange", "resetChange", "zoom", "reset"], [1, "pointer-events-none", "p-2", "whitespace-pre"], [1, "flex", "gap-1", "px-2", "pb-2"], [1, "rounded", "border", "border-white/30", "px-1", "hover:bg-white/20", 3, "bg-white/30"], [1, "rounded", "border", "border-white/30", "px-1", "hover:bg-white/20", 3, "click"], ["placeholder", "Filter...", 1, "mx-2", "mb-2", "rounded", "border", "border-white/30", "bg-white/10", "px-1", "outline-none", "placeholder:text-white/40", 3, "ngModelChange", "ngModel"], [1, "overflow-auto", "border-t", "border-white/20", "p-2", "whitespace-pre", "select-text"], [1, "flex", "items-center"], [1, "ml-1.5", "inline-block", "h-2.5", "w-2.5", "rounded-sm", "border", "border-white/40", 3, "background"], [1, "ml-1.5", "inline-block", "h-2.5", "w-2.5", "rounded-sm", "border", "border-white/40"], [1, "rounded", "px-1", 3, "bg-red-500/20", "text-red-200", "cursor-default"], [1, "rounded", "px-1", 3, "mouseenter", "mouseleave"], [1, "ml-1", "text-red-300"], [1, "pointer-events-none", "h-full", "w-full"], [3, "innerHTML"], [4, "ngComponentOutlet", "ngComponentOutletInjector"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function DynamicMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("keydown", function DynamicMapComponent_Template_div_keydown_0_listener($event) {
          return ctx.onKeydown($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_3_Template, 2, 2)(4, DynamicMapComponent_Conditional_4_Template, 4, 3, "div", 3);
        \u0275\u0275projection(5);
        \u0275\u0275conditionalCreate(6, DynamicMapComponent_Conditional_6_Template, 1, 2, "map-zoom-controls", 4);
        \u0275\u0275conditionalCreate(7, DynamicMapComponent_Conditional_7_Template, 7, 2, "div", 5);
        \u0275\u0275conditionalCreate(8, DynamicMapComponent_Conditional_8_Template, 3, 0, "div", 6);
      }
      if (rf & 2) {
        \u0275\u0275classProp("hidden", !ctx.src() || ctx.error());
        \u0275\u0275attribute("tabindex", ctx.is_interactive() ? 0 : -1)("role", ctx.is_interactive() ? "application" : "img")("aria-label", \u0275\u0275pipeBind1(2, 9, "COMMON.MAP"));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.src() ? 3 : 4);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.options()?.controls ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.debug() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.injectors().length ? 8 : -1);
      }
    }, dependencies: [
      CommonModule,
      NgComponentOutlet,
      NgTemplateOutlet,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      SpinnerComponent,
      MapZoomControlsComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\napp-spinner[_ngcontent-%COMP%] {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n/*# sourceMappingURL=dynamic-map.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DynamicMapComponent, [{
    type: Component,
    args: [{ selector: "dynamic-map", template: `
        <div
            #mapContainer
            [attr.tabindex]="is_interactive() ? 0 : -1"
            [attr.role]="is_interactive() ? 'application' : 'img'"
            aria-roledescription="map"
            [attr.aria-label]="'COMMON.MAP' | translate"
            class="absolute inset-0"
            [class.hidden]="!src() || error()"
            (keydown)="onKeydown($event)"
        ></div>
        @if (src()) {
            @if (loading()) {
                <app-spinner class="absolute z-30" [diameter]="48" />
            }
            @if (error()) {
                <div class="absolute inset-0 flex items-center justify-center">
                    <div class="opacity-30">
                        {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                    </div>
                </div>
            }
        } @else {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_EMPTY' | translate }}
                </div>
            </div>
        }
        <ng-content />
        @if (options()?.controls) {
            <map-zoom-controls
                [zoom]="zoom()"
                (zoomChange)="zoomTo($event)"
                [(reset)]="reset"
            />
        }
        @if (debug()) {
            <div
                class="absolute top-2 right-2 z-40 flex max-h-[80%] max-w-[32rem] flex-col rounded bg-black/80 font-mono text-[11px] leading-4 text-white"
            >
                <div class="pointer-events-none p-2 whitespace-pre">
                    {{ debug_text() }}
                </div>
                <div class="flex gap-1 px-2 pb-2">
                    @for (section of debug_sections(); track section.key) {
                        <button
                            class="rounded border border-white/30 px-1 hover:bg-white/20"
                            [class.bg-white/30]="
                                debug_section() === section.key
                            "
                            (click)="toggleDebugSection(section.key)"
                        >
                            {{ section.key }} ({{ section.count }})
                        </button>
                    }
                </div>
                @if (debug_section()) {
                    <input
                        class="mx-2 mb-2 rounded border border-white/30 bg-white/10 px-1 outline-none placeholder:text-white/40"
                        placeholder="Filter..."
                        [(ngModel)]="debug_filter"
                    />
                    <div
                        class="overflow-auto border-t border-white/20 p-2 whitespace-pre select-text"
                    >
                        @if (debug_section() === 'styles') {
                            @for (
                                block of debug_style_blocks();
                                track block.selector
                            ) {
                                <div>{{ block.selector + ' {' }}</div>
                                @for (prop of block.props; track prop.name) {
                                    <div class="flex items-center">
                                        <span>{{
                                            '  ' +
                                                prop.name +
                                                ': ' +
                                                prop.value +
                                                ';'
                                        }}</span>
                                        @if (prop.color) {
                                            <span
                                                class="ml-1.5 inline-block h-2.5 w-2.5 rounded-sm border border-white/40"
                                                [style.background]="prop.color"
                                            ></span>
                                        }
                                    </div>
                                }
                                <div>{{ '}' }}</div>
                            } @empty {
                                <span>{{
                                    debug_filter().trim()
                                        ? 'No matches'
                                        : 'No styles'
                                }}</span>
                            }
                        } @else {
                            @for (
                                entry of debug_detail_entries();
                                track entry.text
                            ) {
                                <div
                                    class="rounded px-1"
                                    [class.bg-red-500/20]="entry.missing"
                                    [class.text-red-200]="entry.missing"
                                    [class.cursor-default]="entry.ref"
                                    (mouseenter)="highlightDebugEntry(entry)"
                                    (mouseleave)="clearDebugHighlight(entry)"
                                >
                                    <span>{{ entry.text }}</span>
                                    @if (entry.missing) {
                                        <span class="ml-1 text-red-300">
                                            [missing on map]
                                        </span>
                                    }
                                </div>
                            } @empty {
                                <span>{{ debug_detail_empty_text() }}</span>
                            }
                        }
                    </div>
                }
            </div>
        }
        @if (injectors().length) {
            <div hidden>
                @for (
                    element of features();
                    track $any(element).track_id || $index;
                    let i = $index
                ) {
                    @if (element) {
                        <div>
                            <div
                                #feature
                                class="pointer-events-none h-full w-full"
                                [attr.el-id]="element.location"
                                [attr.track-id]="$any(element).track_id"
                            >
                                @switch (contentType(element.content)) {
                                    @case ('component') {
                                        <ng-container
                                            *ngComponentOutlet="
                                                $any(element.content);
                                                injector: injectors()[i]
                                            "
                                        ></ng-container>
                                    }
                                    @case ('html') {
                                        <div
                                            [innerHTML]="element.content"
                                        ></div>
                                    }
                                    @default {
                                        <ng-container
                                            *ngTemplateOutlet="
                                                $any(element.content);
                                                context: $any(element).data
                                            "
                                        ></ng-container>
                                    }
                                }
                            </div>
                        </div>
                    }
                }
            </div>
        }
    `, imports: [
      CommonModule,
      FormsModule,
      TranslatePipe,
      SpinnerComponent,
      MapZoomControlsComponent
    ], styles: ["/* angular:styles/component:css;1efb6abb44639128eba31ae06d27663e297711216fbcd66ee63db95903400c85;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/dynamic-map.component.ts */\n:host {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\napp-spinner {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n/*# sourceMappingURL=dynamic-map.component.css.map */\n"] }]
  }], () => [], { _map_container: [{ type: ViewChild, args: ["mapContainer", { isSignal: true }] }], _feature_elements: [{ type: ViewChildren, args: ["feature", __spreadProps(__spreadValues({}, {}), { isSignal: true })] }], src: [{ type: Input, args: [{ isSignal: true, alias: "src", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], center: [{ type: Input, args: [{ isSignal: true, alias: "center", required: false }] }, { type: Output, args: ["centerChange"] }], fixedResolution: [{ type: Input, args: [{ isSignal: true, alias: "fixedResolution", required: false }] }], debug: [{ type: Input, args: [{ isSignal: true, alias: "debug", required: false }] }, { type: Output, args: ["debugChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], styles: [{ type: Input, args: [{ isSignal: true, alias: "styles", required: false }] }], features: [{ type: Input, args: [{ isSignal: true, alias: "features", required: false }] }], labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], actions: [{ type: Input, args: [{ isSignal: true, alias: "actions", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }], isometric: [{ type: Input, args: [{ isSignal: true, alias: "isometric", required: false }] }], mapInfo: [{ type: Output, args: ["mapInfo"] }], mode3dFailed: [{ type: Output, args: ["mode3dFailed"] }], loading3d: [{ type: Output, args: ["loading3d"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DynamicMapComponent, { className: "DynamicMapComponent", filePath: "libs/components/src/lib/dynamic-map.component.ts", lineNumber: 282 });
})();
function sameValues(a, b) {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.is(a[key], b[key]));
}

// libs/components/src/lib/bulk-actions.ts
var BULK_CONCURRENCY = 5;
async function runBulk(items, action, concurrency = BULK_CONCURRENCY) {
  const failed = [];
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const item = items[next++];
      try {
        await action(item);
      } catch {
        failed.push(item);
      }
    }
  };
  const workers = Math.max(1, Math.min(concurrency, items.length));
  await Promise.all(Array.from({ length: workers }, worker));
  return failed;
}

// libs/components/src/lib/maps-indoors.component.ts
var _c08 = ["map_container"];
function MapsIndoorsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
function MapsIndoorsComponent_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
}
function MapsIndoorsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function MapsIndoorsComponent_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleDirections());
    });
    \u0275\u0275elementStart(1, "icon");
    \u0275\u0275text(2, "place");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, MapsIndoorsComponent_Conditional_3_Conditional_5_Template, 1, 0, "app-spinner", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.viewing_directions() ? "Hide" : "Show", " Directions ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading_directions() ? 5 : -1);
  }
}
var DEFAULT_ZOOM2 = 18.5;
var DEFAULT_LOCATION = "-33.8567844,151.2152967";
var STYLE_SEARCH_CONCURRENCY = 6;
var MAX_INIT_ATTEMPTS2 = 60;
var RESOURCE_MAP = {};
var MapsIndoorsComponent = class _MapsIndoorsComponent extends AsyncHandler {
  constructor() {
    super();
    this._maps_people = inject(MapsPeopleService);
    this._org = inject(OrganisationService);
    this.zoneInput = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "zoneInput" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "zone" }));
    this.zone = linkedSignal(
      this.zoneInput,
      ...ngDevMode ? [{ debugName: "zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = input(
      void 0,
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      void 0,
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      void 0,
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomInput = input(DEFAULT_ZOOM2, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "zoomInput" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "zoom" }));
    this.zoom = linkedSignal(
      this.zoomInput,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = input(
      void 0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomChange = output();
    this.zoneChange = output();
    this.show_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.viewing_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "viewing_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ignore_zoom = signal(
      false,
      ...ngDevMode ? [{ debugName: "ignore_zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._floor_list = [];
    this._styled_resources = /* @__PURE__ */ new Map();
    this._styling_run = 0;
    this._zoom_reported = false;
    this._pending_changes = {};
    this._container = viewChild(
      "map_container",
      ...ngDevMode ? [{ debugName: "_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._added_floor_selector = false;
    const data = sessionStorage.getItem("PLACEOS.mapsindoors.resources") || "{}";
    const value = JSON.parse(data);
    for (const key in value) {
      if (value.hasOwnProperty(key)) {
        RESOURCE_MAP[key] = value[key];
      }
    }
  }
  ngOnInit() {
    this.id = randomString(8);
    this._initialised.next(false);
    this._initialiseServices();
  }
  ngOnChanges(changes) {
    changes = __spreadValues(__spreadValues({}, this._pending_changes), changes);
    if (!this.is_initialised) {
      if (this.error())
        return;
      this._pending_changes = changes;
      return this.timeout("on_changes", () => this.ngOnChanges({}));
    }
    this._pending_changes = {};
    if (changes.zoneInput && this.zone()) {
      this._centerOnZone();
      this._setFloorFromZone();
    }
    if (changes.focus && this.focus()) {
      this._focusOnLocation();
    }
    if (changes.metadata) {
      this._updateMapStyling();
    }
    const zoom = this.zoom();
    if (changes.zoomInput && this._zoom_reported && zoom && !this.ignore_zoom()) {
      this._services?.mapsindoors.setZoom(zoom);
    }
    if (changes.reset) {
      this._services?.map?.setZoom(DEFAULT_ZOOM2);
      this._centerOnZone();
    }
    if (changes.options) {
      this._addFloorSelector();
    }
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._styling_run++;
    this._services?.mapsindoors.deallocate();
  }
  _setResource(id, resource2) {
    RESOURCE_MAP[id] = resource2;
    this.timeout("set_resource", () => {
      sessionStorage.setItem("PLACEOS.mapsindoors.resources", JSON.stringify(RESOURCE_MAP));
    });
  }
  /**
   * Start the map view. Waits up to a minute for the MapsIndoors SDK, then
   * shows an error.
   */
  _initialiseServices(attempt = 1) {
    if (!this._maps_people.is_ready || !window.mapsindoors) {
      if (attempt >= MAX_INIT_ATTEMPTS2) {
        this.error.set(true);
        return;
      }
      this.timeout("init", () => this._initialiseServices(attempt + 1), 1e3);
      return;
    }
    const [lat, long] = (this._org.building?.location || DEFAULT_LOCATION).split(",");
    const view_options = {
      element: this._container().nativeElement,
      center: { lat: parseFloat(lat), lng: parseFloat(long) },
      zoom: DEFAULT_ZOOM2,
      maxZoom: 24
    };
    let view_instance = null;
    switch (this._maps_people.map_service) {
      case MapService.GoogleMaps:
        log("MapsIndoors", "Using Google Maps API");
        view_instance = new mapsindoors.mapView.GoogleMapsView(view_options);
        break;
      case MapService.Mapbox:
        view_options.accessToken = this._maps_people.map_token;
        log("MapsIndoors", "Using Mapbox API");
        view_instance = new mapsindoors.mapView.MapboxView(view_options);
        break;
    }
    if (!view_instance) {
      notifyWarn(i18n("EXPLORE.MAPSINDOORS_INIT_FAILED"));
      this.error.set(true);
      return;
    }
    const provider = this._maps_people.map_service === MapService.GoogleMaps ? new mapsindoors.directions.GoogleMapsProvider() : new mapsindoors.directions.MapboxProvider(this._maps_people.map_token);
    const maps_indoors = new mapsindoors.MapsIndoors({
      mapView: view_instance
    });
    this._services = {
      mapsindoors: maps_indoors,
      view: view_instance,
      map: view_instance.getMap(),
      directions: new mapsindoors.services.DirectionsService(provider),
      directions_renderer: new mapsindoors.directions.DirectionsRenderer({
        mapsIndoors: maps_indoors
      })
    };
    this._initialised.next(true);
    if (this.zone()) {
      this._services.map.setZoom(DEFAULT_ZOOM2);
      this._centerOnZone();
    }
    this._addFloorSelector();
    this._services.mapsindoors.addListener("building_changed", (e) => this._handleBuildingChange(e));
    this._services.mapsindoors.addListener("floor_changed", (e) => this._handleLevelChange(e));
    this._services.mapsindoors.addListener("zoom_changed", (e) => this._handleZoomChange(e));
    this._services.mapsindoors.addListener("click", (e) => this._handleUserClick(e));
    this.timeout("resize", () => window.dispatchEvent(new Event("resize")), 100);
    this.timeout("focus", () => this._focusOnLocation());
    this.timeout("init_zoom", () => this._handleZoomChange(DEFAULT_ZOOM2));
  }
  clearDirections() {
    this._services.directions_renderer.setRoute(null);
    this.viewing_directions.set(false);
  }
  async toggleDirections() {
    if (this.viewing_directions()) {
      this.clearDirections();
      this._focusOnLocation();
      return;
    }
    const focus = this.focus();
    if (!focus)
      return;
    const items = await this._search(focus);
    if (!items?.length) {
      notifyError(i18n("EXPLORE.LOCATE_FAILED", { name: focus }));
      return;
    }
    this.loading_directions.set(true);
    const destination = this._coordinates(items[0]);
    const options = { timeout: 1e4, enableHighAccuracy: true };
    navigator.geolocation.getCurrentPosition(async (position) => {
      this._last_position = position;
      this.setDirectionsFromLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude
      }, destination);
    }, () => {
      if (this._last_position) {
        this.setDirectionsFromLocation({
          lat: this._last_position.coords.latitude,
          lng: this._last_position.coords.longitude
        }, destination);
        return;
      }
      this.loading_directions.set(false);
      notifyError(i18n("EXPLORE.LOCATE_CURRENT_FAILED"));
    }, options);
  }
  /**
   * Coordinates of a MapsIndoors location. Uses its GeoJSON anchor, which
   * is [lng, lat], or else the zone's building location, which is "lat,lng".
   */
  _coordinates(item) {
    const anchor = item.properties?.anchor?.coordinates;
    if (anchor)
      return { lat: anchor[1], lng: anchor[0] };
    const bld = this._org.buildings.find((bld2) => bld2.id === this.zone()?.parent_id);
    const [lat, lng] = (bld?.location || DEFAULT_LOCATION).split(",").map(parseFloat);
    return { lat, lng };
  }
  async setDirectionsFromLocation(from, to) {
    const distance = calculateDistance(to.lat, to.lng, from.lat, from.lng);
    const routeParameters = {
      origin: {
        lat: from.lat,
        lng: from.lng
      },
      destination: { lat: to.lat, lng: to.lng },
      travelMode: distance < 2 ? "WALKING" : "DRIVING"
    };
    const result = await this._services.directions.getRoute(routeParameters).catch((e) => {
      log("MapsIndoors", "Error fetching route: ", e.message || e, "warn");
      const origin_error = e instanceof TypeError && e.message?.includes("origin");
      if (!origin_error)
        return;
      notifyError(i18n("EXPLORE.LOCATE_ROUTE_FAILED", {
        error: i18n("EXPLORE.LOCATE_ORIGIN_ERROR")
      }));
    });
    this.loading_directions.set(false);
    if (!result)
      return;
    this._services.directions_renderer.setRoute(result);
    this.viewing_directions.set(true);
  }
  _handleZoomChange(level) {
    this.timeout("zoom_change", () => {
      this.ignore_zoom.set(true);
      this.zoom.set(level);
      this.zoomChange.emit(level);
      this._zoom_reported = true;
      this.timeout("reset_ignore_zoom", () => this.ignore_zoom.set(false), 50);
    }, 100);
  }
  _handleBuildingChange(building) {
    const id = building.externalId || building.id;
    log("MapsIndoors", `Building switched to "${id}"`);
    const floors = building.floors || {};
    this._floor_list = Object.keys(floors).map((key) => __spreadValues({
      index: key
    }, floors[key]));
    log("MapsIndoors", "Floor List:", this._floor_list);
    if (!this._services)
      return;
    const bld = this._org.buildings.find((_) => _.id === id || _.map_id === id);
    this.timeout("set_floor", () => {
      const has_set_floor = this._setFloorFromZone();
      if (!has_set_floor && building.defaultFloor) {
        this._handleLevelChange(building.defaultFloor);
      }
    });
    if (!bld)
      return;
    this._org.building = bld;
    this._last_building = bld.id;
  }
  async _handleLevelChange(index) {
    log("MapsIndoors", `Level switched to "${index}"`);
    const floor = this._floor_list.find((_) => _.index === index);
    const id = floor?.externalId || floor?.id;
    if (!this._services)
      return;
    const levels = this._org.active_levels();
    if (!levels)
      return;
    const new_level = levels.find((_) => _.map_id === id || _.id === id);
    if (!new_level)
      return;
    this.zone.set(new_level);
    this.zoneChange.emit(new_level);
  }
  _handleUserClick(event) {
    log("MapsIndoors", `Click occurred`, event);
    const id = event.properties?.externalId || event.properties?.roomId || event.id;
    const actions = this.metadata()?.actions || [];
    log("MapsIndoors", `Registered Actions`, actions);
    const ignore_actions = ["mousedown", "touchstart", "enter", "leave"];
    for (const action of actions) {
      if ((action.id === id || action.id === "*") && !ignore_actions.includes(action.action)) {
        action.callback(event);
        break;
      }
    }
  }
  async _search(query) {
    if (!this._services)
      return;
    return mapsindoors?.services.LocationsService.getLocations({
      q: query
    });
  }
  /**
   * Apply metadata fill colours to MapsIndoors locations. Locations that are
   * not cached are looked up a few at a time, not one after another.
   */
  async _updateMapStyling() {
    if (!this._services)
      return;
    const run = ++this._styling_run;
    const styles = this.metadata()?.styles || {};
    for (const [style_id, resource_id] of this._styled_resources) {
      if (styles[style_id]?.fill)
        continue;
      this._services.mapsindoors.setDisplayRule(resource_id, null);
      this._styled_resources.delete(style_id);
    }
    const ids = Object.keys(styles).filter((id) => styles[id].fill);
    await runBulk(ids.filter((id) => !RESOURCE_MAP[id]), async (id) => {
      const id_simple = id.replace(/#/, "");
      const list = await this._search(id_simple) || [];
      const resource2 = list.find((_) => _.properties?.externalId === id_simple || _.properties?.roomId === id_simple || _.id === id_simple);
      if (resource2)
        this._setResource(id, resource2);
    }, STYLE_SEARCH_CONCURRENCY);
    if (run !== this._styling_run || !this._services)
      return;
    for (const id of ids) {
      const resource2 = RESOURCE_MAP[id];
      if (!resource2)
        continue;
      const value = {
        extrusionHeight: 0,
        extrusionVisible: false,
        polygonVisible: true,
        polygonFillColor: styles[id].fill
      };
      this._services.mapsindoors.setDisplayRule(resource2.id, value);
      this._styled_resources.set(id, resource2.id);
    }
  }
  async _focusOnLocation() {
    const focus = this.focus();
    if (!focus)
      return;
    const items = await this._search(focus);
    this.clearDirections();
    if (!items?.length) {
      notifyError(i18n("EXPLORE.LOCATE_FAILED", { name: focus }));
      return;
    }
    const item = items.find((_) => _.properties?.externalId === this.focus()) || items[0];
    this._services.map.setZoom(DEFAULT_ZOOM2);
    this._services.map.setCenter(this._coordinates(item));
    this._services.mapsindoors.setFloor(item.properties?.floor);
    this._services.mapsindoors.highlight([item.id]);
  }
  _centerOnZone() {
    const zone = this.zone();
    if (!this._services || !zone || zone.parent_id === this._last_building || zone.id === this._last_building)
      return;
    this.timeout("set_center", () => {
      const bld = this._org.buildings.find((bld2) => bld2.id === this.zone().parent_id);
      if (!bld)
        return;
      const [lat, long] = bld?.location.split(",") || ["0", "0"];
      if (!this.focus()) {
        this._services.map.setCenter({
          lat: parseFloat(lat),
          lng: parseFloat(long)
        });
      }
      this._setFloorFromZone();
      this._last_building = this.zone().id;
    });
  }
  _setFloorFromZone() {
    const zone = this.zone();
    if (!zone.map_id || !this._services)
      return false;
    const map_id = zone.map_id;
    const floor = this._floor_list.find((_) => _.index === map_id || _.externalId === map_id || _.id === map_id);
    if (!floor)
      return false;
    this._services.mapsindoors.setFloor(floor.index);
    return true;
  }
  _addFloorSelector() {
    if (!this.options()?.controls || this._added_floor_selector)
      return;
    const element = document.createElement("div");
    new mapsindoors.FloorSelector(element, this._services.mapsindoors);
    if (this._maps_people.map_service === MapService.GoogleMaps) {
      this._services.map.controls[google.maps.ControlPosition.RIGHT_TOP].push(element);
    } else {
      this._services.map.addControl({
        onAdd: () => element,
        onRemove: () => null
      });
    }
    this._added_floor_selector = true;
  }
  static {
    this.\u0275fac = function MapsIndoorsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapsIndoorsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapsIndoorsComponent, selectors: [["maps-indoors"]], viewQuery: function MapsIndoorsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._container, _c08, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { zoneInput: [1, "zone", "zoneInput"], metadata: [1, "metadata"], options: [1, "options"], focus: [1, "focus"], zoomInput: [1, "zoom", "zoomInput"], reset: [1, "reset"] }, outputs: { zoomChange: "zoomChange", zoneChange: "zoneChange" }, features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], decls: 4, vars: 2, consts: [["map_container", ""], [1, "absolute", "inset-0", "z-0"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], ["btn", "", "ripple", "", 1, "border-base-200", "bg-base-100", "text-base-content", "absolute", "bottom-2", "left-2", "z-10", "space-x-2", "shadow-sm"], [1, "opacity-30"], ["btn", "", "ripple", "", 1, "border-base-200", "bg-base-100", "text-base-content", "absolute", "bottom-2", "left-2", "z-10", "space-x-2", "shadow-sm", 3, "click"], [1, "pr-2"], ["diameter", "24"]], template: function MapsIndoorsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, MapsIndoorsComponent_Conditional_2_Template, 4, 3, "div", 2);
        \u0275\u0275conditionalCreate(3, MapsIndoorsComponent_Conditional_3_Template, 6, 2, "button", 3);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.focus() && !ctx.show_directions() && ctx.options()?.controls ? 3 : -1);
      }
    }, dependencies: [SpinnerComponent, IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapsIndoorsComponent, [{
    type: Component,
    args: [{ selector: "maps-indoors", template: `
        <div #map_container class="absolute inset-0 z-0"></div>
        @if (error()) {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                </div>
            </div>
        }
        @if (focus() && !show_directions() && options()?.controls) {
            <button
                btn
                ripple
                class="border-base-200 bg-base-100 text-base-content absolute bottom-2 left-2 z-10 space-x-2 shadow-sm"
                (click)="toggleDirections()"
            >
                <icon>place</icon>
                <div class="pr-2">
                    {{ viewing_directions() ? 'Hide' : 'Show' }} Directions
                </div>
                @if (loading_directions()) {
                    <app-spinner diameter="24"></app-spinner>
                }
            </button>
        }
    `, imports: [SpinnerComponent, IconComponent, TranslatePipe] }]
  }], () => [], { zoneInput: [{ type: Input, args: [{ isSignal: true, alias: "zone", required: false }] }], metadata: [{ type: Input, args: [{ isSignal: true, alias: "metadata", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], zoomInput: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }], zoomChange: [{ type: Output, args: ["zoomChange"] }], zoneChange: [{ type: Output, args: ["zoneChange"] }], _container: [{ type: ViewChild, args: ["map_container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapsIndoorsComponent, { className: "MapsIndoorsComponent", filePath: "libs/components/src/lib/maps-indoors.component.ts", lineNumber: 86 });
})();

// libs/components/src/lib/interactive-map.component.ts
var _c09 = ["*", "*", "*"];
function InteractiveMapComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "maps-indoors", 3);
    \u0275\u0275listener("zoneChange", function InteractiveMapComponent_Conditional_0_Template_maps_indoors_zoneChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLevelChange($event));
    })("zoomChange", function InteractiveMapComponent_Conditional_0_Template_maps_indoors_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoom.set($event));
    });
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("zone", ctx_r1.location())("zoom", ctx_r1.zoom())("options", ctx_r1.options())("reset", ctx_r1.reset())("focus", ctx_r1.focus())("metadata", ctx_r1.metadata());
  }
}
function InteractiveMapComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "cisco-map");
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementEnd();
  }
}
function InteractiveMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dynamic-map", 4);
    \u0275\u0275listener("zoomChange", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoom.set($event));
    })("centerChange", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_centerChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.center.set($event));
    })("mode3dFailed", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_mode3dFailed_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.on3dFailed($event));
    })("loading3d", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_loading3d_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loading_3d.set($event));
    })("mapInfo", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_mapInfo_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.mapInfo.emit($event));
    });
    \u0275\u0275projection(1, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.src())("zoom", ctx_r1.zoom())("center", ctx_r1.center())("reset", ctx_r1.reset())("styles", ctx_r1.styles())("features", ctx_r1.features())("lines", ctx_r1.lines())("actions", ctx_r1.actions())("labels", ctx_r1.labels())("options", ctx_r1.renderer_options())("focus", ctx_r1.focus())("fixedResolution", ctx_r1.fixedResolution())("mode", ctx_r1.mode())("isometric", ctx_r1.isometric());
  }
}
function InteractiveMapComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "map-zoom-controls", 5);
    \u0275\u0275listener("zoomChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoomTo($event));
    });
    \u0275\u0275twoWayListener("resetChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_resetChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.reset, $event) || (ctx_r1.reset = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("modeChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_modeChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setMode($event));
    })("isometricChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_isometricChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setIsometric($event));
    })("rotate", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_rotate_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rotate($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("zoom", ctx_r1.zoom());
    \u0275\u0275twoWayProperty("reset", ctx_r1.reset);
    \u0275\u0275property("can3d", ctx_r1.can_3d())("loading3d", ctx_r1.loading_3d())("mode", ctx_r1.mode())("isometric", ctx_r1.isometric());
  }
}
var MODE_KEY = "PLACEOS.map_view_mode";
var ISOMETRIC_KEY = "PLACEOS.map_view_isometric";
function storedMode() {
  try {
    return localStorage.getItem(MODE_KEY) === "3d" ? "3d" : "2d";
  } catch {
    return "2d";
  }
}
function storedIsometric() {
  try {
    return localStorage.getItem(ISOMETRIC_KEY) === "true";
  } catch {
    return false;
  }
}
var InteractiveMapComponent = class _InteractiveMapComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._mapspeople = inject(MapsPeopleService);
    this._org = inject(OrganisationService);
    this._explore = inject(ExploreStateService);
    this.src = input(
      "",
      ...ngDevMode ? [{ debugName: "src" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.center = model(
      { x: 0.5, y: 0.5 },
      ...ngDevMode ? [{ debugName: "center" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.styles = input(
      {},
      ...ngDevMode ? [{ debugName: "styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = input(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labels = input(
      [],
      ...ngDevMode ? [{ debugName: "labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = input(
      [],
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.actions = input(
      [],
      ...ngDevMode ? [{ debugName: "actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      {},
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      "",
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fixedResolution = input(
      0,
      ...ngDevMode ? [{ debugName: "fixedResolution" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rememberView = input(
      true,
      ...ngDevMode ? [{ debugName: "rememberView" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mapInfo = output();
    this.use_mapsindoors = this._mapspeople.available;
    this.has_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "has_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unsupported_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "unsupported_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.preferred_mode = linkedSignal(
      () => this.rememberView() ? storedMode() : "2d",
      ...ngDevMode ? [{ debugName: "preferred_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = linkedSignal(
      () => this.rememberView() && storedIsometric(),
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._allows_3d = computed(
      () => !!this.options()?.controls && !this.options()?.disable_zoom && !this.use_mapsindoors() && !this.use_cisco_maps,
      ...ngDevMode ? [{ debugName: "_allows_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_3d = computed(
      () => this._allows_3d() && this.has_3d() && !this.unsupported_3d(),
      ...ngDevMode ? [{ debugName: "can_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = computed(
      () => this.can_3d() && this.preferred_mode() === "3d" ? "3d" : "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._map = viewChild(
      DynamicMapComponent,
      ...ngDevMode ? [{ debugName: "_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = computed(
      () => ({
        actions: this.actions() || [],
        labels: this.labels() || [],
        styles: this.styles() || {},
        features: this.features() || []
      }),
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.location = computed(
      () => this._org.levels.find((_) => _.map_id === this.src()),
      ...ngDevMode ? [{ debugName: "location" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.renderer_options = computed(
      () => __spreadProps(__spreadValues({}, this.options() || {}), {
        controls: false
      }),
      ...ngDevMode ? [{ debugName: "renderer_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._use_cisco_maps = this._settings.signal("explore.cisco_maps.enabled", false);
    effect((onCleanup) => {
      const src = this.src();
      let current = true;
      onCleanup(() => current = false);
      if (!src || !this._allows_3d())
        return this.has_3d.set(false);
      getMapDetails(src).then((details) => hasMap3D(details.raw_data)).catch(() => false).then((has_3d) => {
        if (current)
          this.has_3d.set(has_3d);
      });
    });
  }
  /**
   * The map stays in 2D. A device that cannot draw 3D loses the switch; a
   * download that failed leaves it, so the user can try again.
   */
  on3dFailed(reason) {
    if (reason === "unsupported") {
      this.unsupported_3d.set(true);
      notifyInfo(i18n("EXPLORE.VIEW_3D_UNSUPPORTED"));
      return;
    }
    this.preferred_mode.set("2d");
    notifyError(i18n("EXPLORE.VIEW_3D_LOAD_FAILED"));
  }
  setMode(mode) {
    this.preferred_mode.set(mode);
    if (!this.rememberView())
      return;
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
    }
  }
  setIsometric(isometric) {
    this.isometric.set(isometric);
    if (!this.rememberView())
      return;
    try {
      localStorage.setItem(ISOMETRIC_KEY, `${isometric}`);
    } catch {
    }
  }
  /** Back to the 2D view with no isometric lock. Kiosks call this between visitors. */
  resetView() {
    this.setMode("2d");
    this.setIsometric(false);
  }
  rotate(degrees) {
    this._map()?.rotateBy(degrees);
  }
  /** Change the zoom, as a short animation where the map on show can. */
  zoomTo(zoom) {
    const map = this._map();
    if (map)
      map.zoomTo(zoom);
    else
      this.zoom.set(zoom);
  }
  get use_cisco_maps() {
    return this._use_cisco_maps();
  }
  onLevelChange(zone) {
    log("Map", "Level changed to:", zone?.display_name || zone?.name || zone);
    this._explore.setLevel(zone.id);
  }
  static {
    this.\u0275fac = function InteractiveMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InteractiveMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InteractiveMapComponent, selectors: [["interactive-map"]], viewQuery: function InteractiveMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._map, DynamicMapComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { src: [1, "src"], zoom: [1, "zoom"], center: [1, "center"], reset: [1, "reset"], styles: [1, "styles"], features: [1, "features"], labels: [1, "labels"], lines: [1, "lines"], actions: [1, "actions"], options: [1, "options"], focus: [1, "focus"], fixedResolution: [1, "fixedResolution"], rememberView: [1, "rememberView"] }, outputs: { zoom: "zoomChange", center: "centerChange", reset: "resetChange", mapInfo: "mapInfo" }, ngContentSelectors: _c09, decls: 4, vars: 2, consts: [[3, "zone", "zoom", "options", "reset", "focus", "metadata"], [3, "src", "zoom", "center", "reset", "styles", "features", "lines", "actions", "labels", "options", "focus", "fixedResolution", "mode", "isometric"], [3, "zoom", "reset", "can3d", "loading3d", "mode", "isometric"], [3, "zoneChange", "zoomChange", "zone", "zoom", "options", "reset", "focus", "metadata"], [3, "zoomChange", "centerChange", "mode3dFailed", "loading3d", "mapInfo", "src", "zoom", "center", "reset", "styles", "features", "lines", "actions", "labels", "options", "focus", "fixedResolution", "mode", "isometric"], [3, "zoomChange", "resetChange", "modeChange", "isometricChange", "rotate", "zoom", "reset", "can3d", "loading3d", "mode", "isometric"]], template: function InteractiveMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c09);
        \u0275\u0275conditionalCreate(0, InteractiveMapComponent_Conditional_0_Template, 2, 6, "maps-indoors", 0)(1, InteractiveMapComponent_Conditional_1_Template, 2, 0, "cisco-map")(2, InteractiveMapComponent_Conditional_2_Template, 2, 14, "dynamic-map", 1);
        \u0275\u0275conditionalCreate(3, InteractiveMapComponent_Conditional_3_Template, 1, 6, "map-zoom-controls", 2);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.use_mapsindoors() ? 0 : ctx.use_cisco_maps ? 1 : 2);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.options()?.controls ? 3 : -1);
      }
    }, dependencies: [
      MapsIndoorsComponent,
      DynamicMapComponent,
      CiscoMapComponent,
      MapZoomControlsComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InteractiveMapComponent, [{
    type: Component,
    args: [{ selector: "interactive-map", template: `
        @if (use_mapsindoors()) {
            <maps-indoors
                [zone]="location()"
                (zoneChange)="onLevelChange($event)"
                [zoom]="zoom()"
                (zoomChange)="zoom.set($event)"
                [options]="options()"
                [reset]="reset()"
                [focus]="focus()"
                [metadata]="metadata()"
            >
                <ng-content />
            </maps-indoors>
        } @else if (use_cisco_maps) {
            <cisco-map>
                <ng-content />
            </cisco-map>
        } @else {
            <dynamic-map
                [src]="src()"
                [zoom]="zoom()"
                (zoomChange)="zoom.set($event)"
                [center]="center()"
                (centerChange)="center.set($event)"
                [reset]="reset()"
                [styles]="styles()"
                [features]="features()"
                [lines]="lines()"
                [actions]="actions()"
                [labels]="labels()"
                [options]="renderer_options()"
                [focus]="focus()"
                [fixedResolution]="fixedResolution()"
                [mode]="mode()"
                [isometric]="isometric()"
                (mode3dFailed)="on3dFailed($event)"
                (loading3d)="loading_3d.set($event)"
                (mapInfo)="mapInfo.emit($event)"
            >
                <ng-content />
            </dynamic-map>
        }
        @if (options()?.controls) {
            <map-zoom-controls
                [zoom]="zoom()"
                (zoomChange)="zoomTo($event)"
                [(reset)]="reset"
                [can3d]="can_3d()"
                [loading3d]="loading_3d()"
                [mode]="mode()"
                (modeChange)="setMode($event)"
                [isometric]="isometric()"
                (isometricChange)="setIsometric($event)"
                (rotate)="rotate($event)"
            />
        }
    `, imports: [
      MapsIndoorsComponent,
      DynamicMapComponent,
      CiscoMapComponent,
      MapZoomControlsComponent
    ] }]
  }], () => [], { src: [{ type: Input, args: [{ isSignal: true, alias: "src", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], center: [{ type: Input, args: [{ isSignal: true, alias: "center", required: false }] }, { type: Output, args: ["centerChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], styles: [{ type: Input, args: [{ isSignal: true, alias: "styles", required: false }] }], features: [{ type: Input, args: [{ isSignal: true, alias: "features", required: false }] }], labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], actions: [{ type: Input, args: [{ isSignal: true, alias: "actions", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], fixedResolution: [{ type: Input, args: [{ isSignal: true, alias: "fixedResolution", required: false }] }], rememberView: [{ type: Input, args: [{ isSignal: true, alias: "rememberView", required: false }] }], mapInfo: [{ type: Output, args: ["mapInfo"] }], _map: [{ type: ViewChild, args: [forwardRef(() => DynamicMapComponent), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InteractiveMapComponent, { className: "InteractiveMapComponent", filePath: "libs/components/src/lib/interactive-map.component.ts", lineNumber: 127 });
})();

// libs/components/src/lib/map-pin.component.ts
function MapPinComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.message, " ");
  }
}
function MapPinComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 3);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275domListener("click", function MapPinComponent_Conditional_2_Template_svg_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.action?.());
    })("keydown.enter", function MapPinComponent_Conditional_2_Template_svg_keydown_enter_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.action?.());
    })("keydown.space", function MapPinComponent_Conditional_2_Template_svg_keydown_space_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r0.action?.());
    });
    \u0275\u0275domElementStart(2, "g");
    \u0275\u0275domElement(3, "path", 4);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("pointer-events-auto", ctx_r0.action);
    \u0275\u0275attribute("role", ctx_r0.action ? "button" : null)("tabindex", ctx_r0.action ? 0 : null)("aria-label", ctx_r0.action ? ctx_r0.message || \u0275\u0275pipeBind1(1, 10, "COMMON.LOCATION") : null)("aria-hidden", ctx_r0.action ? null : "true");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("fill", ctx_r0.fill)("stroke", ctx_r0.stroke);
  }
}
var MapPinComponent = class _MapPinComponent {
  constructor() {
    this._details = inject(MAP_FEATURE_DATA);
    this.message = this._details.message;
    this.fill = this._details.fill || "#e53935";
    this.stroke = this._details.stroke || "#fff";
    this.action = this._details.action || null;
    this.show = signal(
      false,
      ...ngDevMode ? [{ debugName: "show" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_message = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_message" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    setTimeout(() => this.show.set(true), 300);
    setTimeout(() => this.show_message.set(true), 1e3);
  }
  static {
    this.\u0275fac = function MapPinComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapPinComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapPinComponent, selectors: [["", "map-pin", ""]], decls: 3, vars: 2, consts: [[1, "absolute", "bottom-1/2", "left-1/2", "-z-1", "flex", "w-[24rem]", "-translate-x-1/2", "flex-col", "items-center"], ["name", "message", 1, "bg-base-100", "text-base-content", "m-2", "rounded-sm", "p-2", "shadow-sm"], ["name", "pin", "viewBox", "0 0 380 560", 1, "w-8", 3, "pointer-events-auto"], ["name", "pin", "viewBox", "0 0 380 560", 1, "w-8", 3, "click", "keydown.enter", "keydown.space"], ["stroke-width", "25", "d", "M182.9,551.7c0,0.1,0.2,0.3,0.2,0.3S358.3,283,358.3,194.6c0-130.1-88.8-186.7-175.4-186.9\n            C96.3,7.9,7.5,64.5,7.5,194.6c0,88.4,175.3,357.4,175.3,357.4S182.9,551.7,182.9,551.7z M122.2,187.2c0-33.6,27.2-60.8,60.8-60.8\n            c33.6,0,60.8,27.2,60.8,60.8S216.5,248,182.9,248C149.4,248,122.2,220.8,122.2,187.2z"]], template: function MapPinComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, MapPinComponent_Conditional_1_Template, 2, 1, "div", 1);
        \u0275\u0275conditionalCreate(2, MapPinComponent_Conditional_2_Template, 4, 12, ":svg:svg", 2);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.message && ctx.show_message() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show() ? 2 : -1);
      }
    }, dependencies: [TranslatePipe], styles: ["\n[name=message][_ngcontent-%COMP%], \n[name=pin][_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fade-in-top 1s;\n}\n@keyframes _ngcontent-%COMP%_fade-in-top {\n  0% {\n    opacity: 0;\n    transform: translateY(-100%);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0%);\n  }\n}\n/*# sourceMappingURL=map-pin.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapPinComponent, [{
    type: Component,
    args: [{ selector: "[map-pin]", template: `
        <div
            class="absolute bottom-1/2 left-1/2 -z-1 flex w-[24rem] -translate-x-1/2 flex-col items-center"
        >
            @if (message && show_message()) {
                <div
                    name="message"
                    class="bg-base-100 text-base-content m-2 rounded-sm p-2 shadow-sm"
                >
                    {{ message }}
                </div>
            }
            @if (show()) {
                <!-- A pin with an action is a button, without one it is decoration -->
                <svg
                    name="pin"
                    viewBox="0 0 380 560"
                    class="w-8"
                    [class.pointer-events-auto]="action"
                    [attr.role]="action ? 'button' : null"
                    [attr.tabindex]="action ? 0 : null"
                    [attr.aria-label]="
                        action
                            ? message || ('COMMON.LOCATION' | translate)
                            : null
                    "
                    [attr.aria-hidden]="action ? null : 'true'"
                    (click)="action?.()"
                    (keydown.enter)="action?.()"
                    (keydown.space)="$event.preventDefault(); action?.()"
                >
                    <g>
                        <path
                            [style.fill]="fill"
                            [style.stroke]="stroke"
                            stroke-width="25"
                            d="M182.9,551.7c0,0.1,0.2,0.3,0.2,0.3S358.3,283,358.3,194.6c0-130.1-88.8-186.7-175.4-186.9
            C96.3,7.9,7.5,64.5,7.5,194.6c0,88.4,175.3,357.4,175.3,357.4S182.9,551.7,182.9,551.7z M122.2,187.2c0-33.6,27.2-60.8,60.8-60.8
            c33.6,0,60.8,27.2,60.8,60.8S216.5,248,182.9,248C149.4,248,122.2,220.8,122.2,187.2z"
                        />
                    </g>
                </svg>
            }
        </div>
    `, imports: [TranslatePipe], styles: ["/* angular:styles/component:css;a9cdc3eadab8bc3e96e10ae34e252be907dc13bc9405d57b9245726773f7c391;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/map-pin.component.ts */\n[name=message],\n[name=pin] {\n  animation: fade-in-top 1s;\n}\n@keyframes fade-in-top {\n  0% {\n    opacity: 0;\n    transform: translateY(-100%);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0%);\n  }\n}\n/*# sourceMappingURL=map-pin.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapPinComponent, { className: "MapPinComponent", filePath: "libs/components/src/lib/map-pin.component.ts", lineNumber: 81 });
})();

// libs/components/src/lib/map-radius.component.ts
function MapRadiusComponent_Conditional_0_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "COMMON.LAST_UPDATE"), ": ", ctx_r1.last_seen_at(), " ");
  }
}
function MapRadiusComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, MapRadiusComponent_Conditional_0_Conditional_2_Conditional_2_Template, 3, 4, "span", 4);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("top", "-" + ctx_r1.radius() / 2 * ctx_r1.zoom() + "px");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.message, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.last_seen() ? 2 : -1);
  }
}
function MapRadiusComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementContainerStart(0, 0);
    \u0275\u0275domListener("resize", function MapRadiusComponent_Conditional_0_Template_ng_container_resize_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateRadius());
    }, \u0275\u0275resolveWindow);
    \u0275\u0275domElement(1, "div", 1);
    \u0275\u0275conditionalCreate(2, MapRadiusComponent_Conditional_0_Conditional_2_Template, 3, 4, "div", 2);
    \u0275\u0275domElementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-color", ctx_r1.stroke)("background-color", ctx_r1.fill + "40")("width", ctx_r1.radius() * ctx_r1.zoom() + "px")("height", ctx_r1.radius() * ctx_r1.zoom() + "px");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.message && ctx_r1.show_message() ? 2 : -1);
  }
}
var MapRadiusComponent = class _MapRadiusComponent {
  constructor() {
    this._details = inject(MAP_FEATURE_DATA);
    this._el = inject(ElementRef);
    this.zoom = signal(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.radius = signal(
      this._details.radius || 10,
      ...ngDevMode ? [{ debugName: "radius" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.message = this._details.message;
    this.fill = this._details.fill || "#e53935";
    this.stroke = this._details.stroke || "#e53935";
    this.last_seen = signal(
      this._details.last_seen || 0,
      ...ngDevMode ? [{ debugName: "last_seen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.last_seen_at = computed(
      () => {
        return formatDistanceToNow(this.last_seen() * 1e3) + " ago";
      },
      ...ngDevMode ? [{ debugName: "last_seen_at" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show = signal(
      false,
      ...ngDevMode ? [{ debugName: "show" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_message = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    inject(DestroyRef).onDestroy(() => clearTimeout(this._radius_timer));
    afterNextRender(() => {
      this.updateRadius();
      setTimeout(() => this.show.set(true), 300);
      setTimeout(() => this.show_message.set(true), 1e3);
    });
  }
  /** Size the radius from the element. Retries while it has no width. */
  updateRadius(attempts = 10) {
    clearTimeout(this._radius_timer);
    const box = this._el.nativeElement.getBoundingClientRect();
    if (!box.width) {
      if (attempts > 1) {
        this._radius_timer = setTimeout(() => this.updateRadius(attempts - 1), 300);
      }
      return;
    }
    this.radius.set(Math.max(64, (this._details.radius || 10) * (box.width || 10)));
  }
  static {
    this.\u0275fac = function MapRadiusComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapRadiusComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapRadiusComponent, selectors: [["", "map-radius", ""]], decls: 1, vars: 1, consts: [[3, "resize"], ["radius", "", 1, "center", "rounded-full", "border-4", "border-dashed"], ["message", "", 1, "bg-base-100", "text-base-content", "absolute", "top-0", "m-2", "flex", "w-64", "flex-col", "rounded-sm", "p-2", "whitespace-nowrap", "shadow-sm", 3, "top"], ["message", "", 1, "bg-base-100", "text-base-content", "absolute", "top-0", "m-2", "flex", "w-64", "flex-col", "rounded-sm", "p-2", "whitespace-nowrap", "shadow-sm"], [1, "text-xs"]], template: function MapRadiusComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, MapRadiusComponent_Conditional_0_Template, 3, 9, "ng-container");
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.show() && ctx.radius() ? 0 : -1);
      }
    }, dependencies: [TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  position: absolute;\n  height: 100%;\n  width: 100%;\n}\n[message][_ngcontent-%COMP%] {\n  transform: translate(-50%, -120%);\n  animation: _ngcontent-%COMP%_fade-in-top 1s;\n}\n@keyframes _ngcontent-%COMP%_fade-in-top {\n  0% {\n    opacity: 0;\n    transform: translate(-50%, -220%);\n  }\n  100% {\n    opacity: 1;\n    transform: translate(-50%, -120%);\n  }\n}\n/*# sourceMappingURL=map-radius.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapRadiusComponent, [{
    type: Component,
    args: [{ selector: "[map-radius]", template: `
        @if (show() && radius()) {
            <ng-container (window:resize)="updateRadius()">
                <div
                    radius
                    class="center rounded-full border-4 border-dashed"
                    [style.border-color]="stroke"
                    [style.background-color]="fill + '40'"
                    [style.width]="radius() * zoom() + 'px'"
                    [style.height]="radius() * zoom() + 'px'"
                ></div>
                @if (message && show_message()) {
                    <div
                        message
                        [style.top]="'-' + (radius() / 2) * zoom() + 'px'"
                        class="bg-base-100 text-base-content absolute top-0 m-2 flex w-64 flex-col rounded-sm p-2 whitespace-nowrap shadow-sm"
                    >
                        {{ message }}
                        @if (last_seen()) {
                            <span class="text-xs">
                                {{ 'COMMON.LAST_UPDATE' | translate }}:
                                {{ last_seen_at() }}
                            </span>
                        }
                    </div>
                }
            </ng-container>
        }
    `, imports: [TranslatePipe], styles: ["/* angular:styles/component:css;4855ae5ebbe5e29c3b096322f2acb33633beeb2b058ec42ea10cb0748328f4b1;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/map-radius.component.ts */\n:host {\n  position: absolute;\n  height: 100%;\n  width: 100%;\n}\n[message] {\n  transform: translate(-50%, -120%);\n  animation: fade-in-top 1s;\n}\n@keyframes fade-in-top {\n  0% {\n    opacity: 0;\n    transform: translate(-50%, -220%);\n  }\n  100% {\n    opacity: 1;\n    transform: translate(-50%, -120%);\n  }\n}\n/*# sourceMappingURL=map-radius.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapRadiusComponent, { className: "MapRadiusComponent", filePath: "libs/components/src/lib/map-radius.component.ts", lineNumber: 80 });
})();

// libs/events/src/lib/spaces.service.ts
var SPACE_PIPE;
var SpacesService = class _SpacesService {
  /** List of available spaces */
  get space_list() {
    return this.list();
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._all_spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_all_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._initialised = signal(
      false,
      ...ngDevMode ? [{ debugName: "_initialised" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.initialised = this._initialised.asReadonly();
    this.all_spaces = this._all_spaces.asReadonly();
    this.list = computed(
      () => this._all_spaces().filter((space) => space.map_id),
      ...ngDevMode ? [{ debugName: "list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_by_id = computed(
      () => new Map(this.list().map((space) => [space.id, space])),
      ...ngDevMode ? [{ debugName: "_spaces_by_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_by_email = computed(
      () => new Map(this.list().filter(({ email }) => !!email).map((space) => [space.email, space])),
      ...ngDevMode ? [{ debugName: "_spaces_by_email" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = computed(
      () => unique(flatten(this.list().map((i) => i.features.filter((_) => _.trim())))),
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._compare = (space) => space.zones.includes(this._org.building.id);
    this._org_zone = computed(
      () => this._org.initialised() ? this._org.organisation?.id || "" : void 0,
      ...ngDevMode ? [{ debugName: "_org_zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    SPACE_PIPE = new SpacePipe();
    if (!SPACE_PIPE.org)
      SPACE_PIPE.org = this._org;
    effect((onCleanup) => {
      const zone_id = this._org_zone();
      if (zone_id === void 0)
        return;
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      untracked(() => this._init(zone_id, controller.signal));
    });
  }
  _init(zone_id, signal2) {
    if (!this._settings.get("app.prevent_space_init")) {
      this.loadSpaces(zone_id, signal2);
    } else
      this._initialised.set(true);
  }
  /**
   * Get a filtered list of the available spaces
   * @param predicate Predicate for filtering spaces
   */
  filter(predicate = this._compare) {
    return this.space_list.filter((_) => predicate(_));
  }
  async loadSpace(space_id) {
    const system = await systems_exports.show({ sys_id: space_id }).then(orThrow);
    const space = new Space(__spreadProps(__spreadValues({}, system), {
      level: this._org.levelWithID([...system.zones])
    }));
    SPACE_PIPE.updateSpaceList([space]);
  }
  /**
   * Find space with given id/email
   * @param space_id ID/Email address associated with the space
   */
  find(space_id) {
    return this._spaces_by_id().get(space_id) || this._spaces_by_email().get(space_id);
  }
  /**
   * Load all spaces in the organisation zone `zone_id`. Runs from an
   * effect, so a failed request is logged here. The previous space list
   * stays in use. An aborted load changes nothing.
   */
  async loadSpaces(zone_id, signal2) {
    const response = await systems_exports.query({ zone_id: zone_id ? [zone_id] : void 0, limit: 5e3 }, { signal: signal2 }).then(orThrowPage).catch((error) => {
      if (!signal2.aborted) {
        console.warn("Failed to load spaces.", loggableError(error));
      }
      return null;
    });
    if (!response || signal2.aborted)
      return;
    const systems = response.data;
    const space_list = systems.map((sys) => new Space(__spreadProps(__spreadValues({}, sys), {
      level: this._org.levelWithID([...sys.zones])
    })));
    this._all_spaces.set(space_list);
    SPACE_PIPE.updateSpaceList(this.space_list);
    this._initialised.set(true);
  }
  static {
    this.\u0275fac = function SpacesService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SpacesService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SpacesService, factory: _SpacesService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacesService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/users/src/lib/location.class.ts
var MapLocation = class {
  constructor(_data = {}) {
    this.type = _data.type || _data.location || "other";
    this.position = _data.position || _data.map_id || _data.asset_id || {
      x: _data.x / _data.map_width || 0,
      y: _data.y / _data.map_height || 0
    };
    this.variance = _data.variance || 0;
    this.last_seen = _data.last_seen || getUnixTime(/* @__PURE__ */ new Date());
    this.level = _data.level;
    this.building = _data.building;
    this.at_location = !!_data.at_location;
    this.coordinates_from = _data.coordinates_from || "top-left";
  }
};

// libs/wayfinding/src/lib/geo.ts
var EARTH_M = 63710088e-1;
var RAD = Math.PI / 180;
function parseLatLng(text) {
  const parts = (text || "").split(",");
  if (parts.length !== 2)
    return null;
  const [lat, lng] = parts.map((part) => part.trim() ? Number(part) : NaN);
  if (!Number.isFinite(lat) || !Number.isFinite(lng))
    return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180)
    return null;
  if (lat === 0 && lng === 0)
    return null;
  return { lat, lng };
}
function mapToGeo(position, size, placement) {
  const right = (position.x - 0.5) * size.width_m;
  const up = (0.5 - position.y) * size.height_m;
  const turn = placement.bearing * RAD;
  const east = right * Math.cos(turn) + up * Math.sin(turn);
  const north = up * Math.cos(turn) - right * Math.sin(turn);
  return {
    lat: placement.lat + north / EARTH_M / RAD,
    lng: placement.lng + east / (EARTH_M * Math.cos(placement.lat * RAD)) / RAD
  };
}
function mapCorners(size, placement) {
  const corner = (x, y) => mapToGeo({ x, y }, size, placement);
  return [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)];
}
function geoDistance(a, b) {
  const d_lat = (b.lat - a.lat) * RAD;
  const d_lng = (b.lng - a.lng) * RAD;
  const h = Math.sin(d_lat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(d_lng / 2) ** 2;
  return 2 * EARTH_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

// libs/wayfinding/src/lib/types.ts
var WAYFINDING_METADATA = "wayfinding";
var WAYFINDING_VERSION = 1;
var MAX_GRID_SIDE = 1024;
var MAX_POINTS = 256;
var MAX_NAME_LENGTH = 64;
var SNAP_M = 5;
var POINT_KINDS = ["exit", "fire-exit", "lift", "stairs"];
var CONNECTOR_KINDS = /* @__PURE__ */ new Set([
  "lift",
  "stairs"
]);
function isPointKind(value) {
  return POINT_KINDS.includes(value);
}
function finite(value, min, max) {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max ? value : null;
}
function parsePlacement(value) {
  if (!value || typeof value !== "object")
    return null;
  const item = value;
  const lat = finite(item["lat"], -90, 90);
  const lng = finite(item["lng"], -180, 180);
  const bearing = finite(item["bearing"] ?? 0, -360, 360);
  if (lat === null || lng === null || bearing === null)
    return null;
  return { lat, lng, bearing };
}
function parsePoint(value) {
  if (!value || typeof value !== "object")
    return null;
  const item = value;
  const x = finite(item["x"], 0, 1);
  const y = finite(item["y"], 0, 1);
  const { kind, id, name } = item;
  if (x === null || y === null || !isPointKind(kind) || typeof id !== "string" || typeof name !== "string") {
    return null;
  }
  return {
    id: id.slice(0, MAX_NAME_LENGTH),
    kind,
    name: name.trim().slice(0, MAX_NAME_LENGTH),
    x,
    y
  };
}
function parseLevelNavData(value) {
  if (!value || typeof value !== "object")
    return null;
  const data = value;
  if (data["version"] !== WAYFINDING_VERSION)
    return null;
  const cols = finite(data["cols"], 1, MAX_GRID_SIDE);
  const rows = finite(data["rows"], 1, MAX_GRID_SIDE);
  const width_m = finite(data["width_m"], 0.01, 1e5);
  const height_m = finite(data["height_m"], 0.01, 1e5);
  const floor = finite(data["floor"], -1e3, 1e3);
  if (cols === null || rows === null || width_m === null || height_m === null || floor === null || !Number.isInteger(cols) || !Number.isInteger(rows) || typeof data["cells"] !== "string") {
    return null;
  }
  const geo = parsePlacement(data["geo"]);
  const points = Array.isArray(data["points"]) ? data["points"].slice(0, MAX_POINTS).map(parsePoint).filter((point) => !!point) : [];
  return __spreadValues(__spreadValues({
    version: WAYFINDING_VERSION,
    floor: Math.round(floor),
    width_m,
    height_m,
    cols,
    rows,
    cells: data["cells"],
    points
  }, typeof data["map_id"] === "string" ? { map_id: data["map_id"] } : {}), geo ? { geo } : {});
}

// libs/wayfinding/src/lib/grid.ts
var ORTHOGONAL = 2;
var DIAGONAL = 3;
var MAX_CLEARANCE = 65535;
var COMFORT_M = 0.6;
var WALL_PENALTY = 2;
function encodeCells(walkable) {
  const runs = [];
  let value = 0;
  let length = 0;
  for (let i = 0; i < walkable.length; i++) {
    const cell = walkable[i] ? 1 : 0;
    if (cell === value) {
      length++;
      continue;
    }
    runs.push(length.toString(36));
    value = cell;
    length = 1;
  }
  runs.push(length.toString(36));
  return runs.join(".");
}
function decodeCells(text, count) {
  const cells = new Uint8Array(count);
  const runs = text.split(".");
  if (runs.length > count + 1)
    return null;
  let offset = 0;
  let value = 0;
  for (const run of runs) {
    const length = parseInt(run, 36);
    if (!Number.isInteger(length) || length < 0)
      return null;
    if (offset + length > count)
      return null;
    if (value)
      cells.fill(1, offset, offset + length);
    offset += length;
    value = 1 - value;
  }
  return offset === count ? cells : null;
}
var NavGrid = class _NavGrid {
  constructor(cols, rows, width_m, height_m, walkable) {
    this.cols = cols;
    this.rows = rows;
    this.width_m = width_m;
    this.height_m = height_m;
    this.walkable = walkable;
    this._clearance = null;
    this._walk_cost = null;
    this._main_area = null;
    if (!(cols > 0 && rows > 0) || cols > MAX_GRID_SIDE || rows > MAX_GRID_SIDE || walkable.length !== cols * rows || !(width_m > 0 && height_m > 0)) {
      throw new Error("Wayfinding grid size is out of bounds");
    }
    this.cell_w = width_m / cols;
    this.cell_h = height_m / rows;
  }
  /** Grid of saved data, or `null` when its cells do not decode */
  static fromData(data) {
    const cells = decodeCells(data.cells, data.cols * data.rows);
    if (!cells)
      return null;
    return new _NavGrid(data.cols, data.rows, data.width_m, data.height_m, cells);
  }
  get size() {
    return this.cols * this.rows;
  }
  /** Index of the cell that holds a map position, clamped to the grid */
  cellAt(position) {
    const col = Math.min(this.cols - 1, Math.max(0, Math.floor(position.x * this.cols)));
    const row = Math.min(this.rows - 1, Math.max(0, Math.floor(position.y * this.rows)));
    return row * this.cols + col;
  }
  /** Map position of the centre of a cell */
  centre(cell) {
    return {
      x: (cell % this.cols + 0.5) / this.cols,
      y: (Math.floor(cell / this.cols) + 0.5) / this.rows
    };
  }
  /** Distance in metres between two map positions */
  metres(a, b) {
    return Math.hypot((a.x - b.x) * this.width_m, (a.y - b.y) * this.height_m);
  }
  /**
   * Distance from each cell to the nearest blocked cell or grid edge, in
   * half cells. Blocked cells are 0. Worked out once, on first use.
   */
  clearance() {
    if (!this._clearance)
      this._clearance = this._chamfer(true);
    return this._clearance;
  }
  /**
   * Chamfer distance from each cell to the nearest blocked cell, in half
   * cells. With `edge_blocked`, outside the grid counts as blocked.
   */
  _chamfer(edge_blocked) {
    const { cols, rows, walkable } = this;
    const out = new Uint16Array(this.size);
    for (let i = 0; i < out.length; i++) {
      out[i] = walkable[i] ? MAX_CLEARANCE : 0;
    }
    const edge = (col, row) => col < 0 || row < 0 || col >= cols || row >= rows;
    const relax = (i, col, row, cost) => {
      if (!edge_blocked && edge(col, row))
        return;
      const value = edge(col, row) ? 0 : out[row * cols + col];
      if (value + cost < out[i])
        out[i] = value + cost;
    };
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        if (!out[i])
          continue;
        relax(i, col - 1, row, ORTHOGONAL);
        relax(i, col, row - 1, ORTHOGONAL);
        relax(i, col - 1, row - 1, DIAGONAL);
        relax(i, col + 1, row - 1, DIAGONAL);
      }
    }
    for (let row = rows - 1; row >= 0; row--) {
      for (let col = cols - 1; col >= 0; col--) {
        const i = row * cols + col;
        if (!out[i])
          continue;
        relax(i, col + 1, row, ORTHOGONAL);
        relax(i, col, row + 1, ORTHOGONAL);
        relax(i, col + 1, row + 1, DIAGONAL);
        relax(i, col - 1, row + 1, DIAGONAL);
      }
    }
    return out;
  }
  /**
   * Cost of each metre walked into each cell: 1 in the open, up to
   * `1 + WALL_PENALTY` beside a wall. Worked out once, on first use.
   */
  walkCost() {
    if (this._walk_cost)
      return this._walk_cost;
    const clearance = this.clearance();
    const unit = Math.min(this.cell_w, this.cell_h) / ORTHOGONAL;
    const out = new Float32Array(this.size);
    for (let i = 0; i < out.length; i++) {
      const clear_m = clearance[i] * unit;
      out[i] = clear_m >= COMFORT_M ? 1 : 1 + WALL_PENALTY * (1 - clear_m / COMFORT_M);
    }
    this._walk_cost = out;
    return out;
  }
  /** Clearance of a cell in metres */
  clearanceMetres(cell) {
    return this.clearance()[cell] / ORTHOGONAL * Math.min(this.cell_w, this.cell_h);
  }
  /**
   * The walkable cell nearest a position, searched in square rings out to
   * `max_m` metres. Answers -1 when there is none that close.
   */
  nearestWalkable(position, max_m = SNAP_M) {
    const start = this.cellAt(position);
    if (this.walkable[start])
      return start;
    const col0 = start % this.cols;
    const row0 = Math.floor(start / this.cols);
    const max_ring = Math.min(Math.max(this.cols, this.rows), Math.ceil(max_m / Math.min(this.cell_w, this.cell_h)));
    let best = -1;
    let best_m = Infinity;
    for (let ring = 1; ring <= max_ring; ring++) {
      const ring_m = (ring - 1) * Math.min(this.cell_w, this.cell_h);
      if (best >= 0 && ring_m > best_m)
        break;
      for (let row = row0 - ring; row <= row0 + ring; row++) {
        if (row < 0 || row >= this.rows)
          continue;
        const step = row === row0 - ring || row === row0 + ring ? 1 : ring * 2;
        for (let col = col0 - ring; col <= col0 + ring; col += step) {
          if (col < 0 || col >= this.cols)
            continue;
          const cell = row * this.cols + col;
          if (!this.walkable[cell])
            continue;
          const distance = this.metres(position, this.centre(cell));
          if (distance < best_m && distance <= max_m) {
            best = cell;
            best_m = distance;
          }
        }
      }
    }
    return best;
  }
  /** Set cells in a circle around a position, for painting corrections */
  paint(position, radius_m, walkable) {
    const col0 = position.x * this.cols;
    const row0 = position.y * this.rows;
    const rx = radius_m / this.cell_w;
    const ry = radius_m / this.cell_h;
    const value = walkable ? 1 : 0;
    for (let row = Math.max(0, Math.floor(row0 - ry)); row <= Math.min(this.rows - 1, Math.floor(row0 + ry)); row++) {
      for (let col = Math.max(0, Math.floor(col0 - rx)); col <= Math.min(this.cols - 1, Math.floor(col0 + rx)); col++) {
        const dx = (col + 0.5 - col0) / rx;
        const dy = (row + 0.5 - row0) / ry;
        if (dx * dx + dy * dy <= 1) {
          this.walkable[row * this.cols + col] = value;
        }
      }
    }
    this._clearCaches();
  }
  /**
   * Block the open area around a position, such as the outside of a
   * building. The area is every place a circle `gap_m` wide can reach
   * from the position, so it does not go through doors or other narrower
   * gaps. Map edges count as open, as the outside often runs off the map.
   * Answers the number of cells blocked, 0 when the position has less room
   * than `gap_m`.
   */
  blockArea(position, gap_m = 2) {
    const { cols, rows, size, walkable } = this;
    const start = this.cellAt(position);
    const clearance = this._chamfer(false);
    const needed = Math.ceil(gap_m / Math.min(this.cell_w, this.cell_h)) + 1;
    if (!walkable[start] || clearance[start] < needed)
      return 0;
    const next = new Int32Array(4);
    const sides = new Int32Array(4);
    const region = new Uint8Array(size);
    const queue = new Int32Array(size);
    let head = 0;
    let tail = 0;
    region[start] = 1;
    queue[tail++] = start;
    while (head < tail) {
      const cell = queue[head++];
      this._sides(cell, next);
      for (const other of next) {
        if (other < 0 || region[other] || clearance[other] < needed) {
          continue;
        }
        region[other] = 1;
        queue[tail++] = other;
      }
    }
    const chamfer_error = DIAGONAL / (ORTHOGONAL * Math.SQRT2);
    const root = new Int32Array(size);
    for (let i = 0; i < tail; i++)
      root[queue[i]] = queue[i];
    head = 0;
    while (head < tail) {
      const cell = queue[head++];
      const centre = root[cell];
      const radius = clearance[centre] / chamfer_error - 1;
      const centre_col = centre % cols;
      const centre_row = (centre - centre_col) / cols;
      const col = cell % cols;
      const row = (cell - col) / cols;
      for (let dy = -1; dy <= 1; dy++) {
        const r = row + dy;
        if (r < 0 || r >= rows)
          continue;
        for (let dx = -1; dx <= 1; dx++) {
          const c = col + dx;
          if (c < 0 || c >= cols)
            continue;
          const other = r * cols + c;
          if (region[other] || !walkable[other])
            continue;
          const x = (c - centre_col) * ORTHOGONAL;
          const y = (r - centre_row) * ORTHOGONAL;
          if (x * x + y * y >= radius * radius)
            continue;
          region[other] = 1;
          root[other] = centre;
          queue[tail++] = other;
        }
      }
    }
    const open = (cell) => walkable[cell] && !region[cell];
    const grown = tail;
    for (let i = 0; i < grown; i++) {
      const cell = queue[i];
      this._sides(cell, next);
      for (const speck of next) {
        if (speck < 0 || !open(speck))
          continue;
        this._sides(speck, sides);
        if (sides.some((side) => side >= 0 && open(side)))
          continue;
        region[speck] = 1;
        queue[tail++] = speck;
      }
    }
    for (let i = 0; i < tail; i++)
      walkable[queue[i]] = 0;
    this._clearCaches();
    return tail;
  }
  /**
   * 1 for each cell of the largest joined walkable area, 0 for the others.
   * Places outside it, such as a closed room or the steps of stairs drawn
   * as lines, cannot be reached from most of the level. Worked out once,
   * on first use.
   */
  mainArea() {
    if (this._main_area)
      return this._main_area;
    const { size, walkable } = this;
    const label = new Int32Array(size);
    const queue = new Int32Array(size);
    const sides = new Int32Array(4);
    let best_label = 0;
    let best_size = 0;
    let next_label = 0;
    for (let first = 0; first < size; first++) {
      if (!walkable[first] || label[first])
        continue;
      next_label++;
      let head = 0;
      let tail = 0;
      label[first] = next_label;
      queue[tail++] = first;
      while (head < tail) {
        this._sides(queue[head++], sides);
        for (const other of sides) {
          if (other < 0 || !walkable[other] || label[other])
            continue;
          label[other] = next_label;
          queue[tail++] = other;
        }
      }
      if (tail > best_size) {
        best_size = tail;
        best_label = next_label;
      }
    }
    const out = new Uint8Array(size);
    for (let i = 0; i < size; i++)
      out[i] = label[i] === best_label ? 1 : 0;
    this._main_area = out;
    return out;
  }
  /**
   * True when a position, snapped to the grid as routes snap it, is in
   * the largest joined walkable area.
   */
  inMainArea(position, snap_m = SNAP_M) {
    const cell = this.nearestWalkable(position, snap_m);
    return cell >= 0 && this.mainArea()[cell] === 1;
  }
  _clearCaches() {
    this._clearance = null;
    this._walk_cost = null;
    this._main_area = null;
  }
  /** Write the 4 cells beside a cell to `out`, -1 where off the map */
  _sides(cell, out) {
    const { cols, size } = this;
    const col = cell % cols;
    out[0] = col > 0 ? cell - 1 : -1;
    out[1] = col < cols - 1 ? cell + 1 : -1;
    out[2] = cell >= cols ? cell - cols : -1;
    out[3] = cell < size - cols ? cell + cols : -1;
    return out;
  }
  /** Data to save, with the given points and floor */
  toData(floor, points) {
    return {
      version: WAYFINDING_VERSION,
      floor,
      width_m: this.width_m,
      height_m: this.height_m,
      cols: this.cols,
      rows: this.rows,
      cells: encodeCells(this.walkable),
      points
    };
  }
};

// libs/wayfinding/src/lib/path.ts
var CellHeap = class {
  constructor() {
    this._cells = new Int32Array(1024);
    this._costs = new Float64Array(1024);
    this.size = 0;
  }
  push(cell, cost) {
    if (this.size === this._cells.length) {
      const cells2 = new Int32Array(this.size * 2);
      const costs2 = new Float64Array(this.size * 2);
      cells2.set(this._cells);
      costs2.set(this._costs);
      this._cells = cells2;
      this._costs = costs2;
    }
    const cells = this._cells;
    const costs = this._costs;
    let i = this.size++;
    while (i > 0) {
      const parent = i - 1 >> 1;
      if (costs[parent] <= cost)
        break;
      cells[i] = cells[parent];
      costs[i] = costs[parent];
      i = parent;
    }
    cells[i] = cell;
    costs[i] = cost;
  }
  /** Remove and answer the cell with the lowest cost */
  pop() {
    const cells = this._cells;
    const costs = this._costs;
    const top = cells[0];
    const size = --this.size;
    if (!size)
      return top;
    const last_cell = cells[size];
    const last_cost = costs[size];
    let i = 0;
    while (true) {
      const left = i * 2 + 1;
      if (left >= size)
        break;
      const right = left + 1;
      const child = right < size && costs[right] < costs[left] ? right : left;
      if (costs[child] >= last_cost)
        break;
      cells[i] = cells[child];
      costs[i] = costs[child];
      i = child;
    }
    cells[i] = last_cell;
    costs[i] = last_cost;
    return top;
  }
};
function searchGrid(grid, start, options = {}) {
  const { cols, rows, walkable, cell_w, cell_h } = grid;
  const size = grid.size;
  const cost = new Float64Array(size).fill(Infinity);
  const from = new Int32Array(size).fill(-1);
  const done = new Uint8Array(size);
  const walk_cost = options.by_distance ? null : grid.walkCost();
  const diagonal_m = Math.hypot(cell_w, cell_h);
  const { goal } = options;
  const targets = new Set(options.targets || []);
  let remaining = targets.size;
  const goal_col = goal !== void 0 ? goal % cols : 0;
  const goal_row = goal !== void 0 ? Math.floor(goal / cols) : 0;
  const heuristic = (cell) => {
    if (goal === void 0)
      return 0;
    const col = cell % cols;
    const row = (cell - col) / cols;
    return Math.hypot((col - goal_col) * cell_w, (row - goal_row) * cell_h);
  };
  if (start < 0 || start >= size || !walkable[start])
    return { cost, from };
  const heap = new CellHeap();
  cost[start] = 0;
  heap.push(start, heuristic(start));
  let budget = size * 8 + 1;
  while (heap.size && budget-- > 0) {
    const cell = heap.pop();
    if (done[cell])
      continue;
    done[cell] = 1;
    if (cell === goal)
      break;
    if (remaining && targets.has(cell) && --remaining <= 0)
      break;
    const col = cell % cols;
    const row = (cell - col) / cols;
    for (let dy = -1; dy <= 1; dy++) {
      const r = row + dy;
      if (r < 0 || r >= rows)
        continue;
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy)
          continue;
        const c = col + dx;
        if (c < 0 || c >= cols)
          continue;
        const next = r * cols + c;
        if (!walkable[next] || done[next])
          continue;
        if (dx && dy) {
          if (!walkable[row * cols + c] || !walkable[r * cols + col])
            continue;
        }
        const step = dx && dy ? diagonal_m : dx ? cell_w : cell_h;
        const next_cost = cost[cell] + step * (walk_cost ? walk_cost[next] : 1);
        if (next_cost < cost[next]) {
          cost[next] = next_cost;
          from[next] = cell;
          heap.push(next, next_cost + heuristic(next));
        }
      }
    }
  }
  return { cost, from };
}
function cellsTo(search, cell) {
  if (!Number.isFinite(search.cost[cell]))
    return [];
  const cells = [];
  for (let current = cell; current >= 0 && cells.length <= search.from.length; current = search.from[current]) {
    cells.push(current);
  }
  return cells.reverse();
}
function lineOfSight(grid, a, b, min_clearance) {
  const { cols, rows } = grid;
  const clearance = grid.clearance();
  const open = (col2, row2) => col2 >= 0 && col2 < cols && row2 >= 0 && row2 < rows && clearance[row2 * cols + col2] >= min_clearance;
  const x = a.x * cols;
  const y = a.y * rows;
  const dx = b.x * cols - x;
  const dy = b.y * rows - y;
  let col = Math.min(cols - 1, Math.floor(x));
  let row = Math.min(rows - 1, Math.floor(y));
  const end_col = Math.min(cols - 1, Math.floor(x + dx));
  const end_row = Math.min(rows - 1, Math.floor(y + dy));
  const step_col = Math.sign(dx);
  const step_row = Math.sign(dy);
  const t_col = step_col ? 1 / Math.abs(dx) : Infinity;
  const t_row = step_row ? 1 / Math.abs(dy) : Infinity;
  let next_col = step_col ? (step_col > 0 ? col + 1 - x : x - col) * t_col : Infinity;
  let next_row = step_row ? (step_row > 0 ? row + 1 - y : y - row) * t_row : Infinity;
  if (!open(col, row))
    return false;
  let moves = Math.abs(end_col - col) + Math.abs(end_row - row);
  while (moves > 0) {
    if (Math.abs(next_col - next_row) < 1e-9 && moves > 1) {
      if (!open(col + step_col, row) || !open(col, row + step_row)) {
        return false;
      }
      col += step_col;
      row += step_row;
      next_col += t_col;
      next_row += t_row;
      moves -= 2;
    } else if (next_col < next_row) {
      col += step_col;
      next_col += t_col;
      moves--;
    } else {
      row += step_row;
      next_row += t_row;
      moves--;
    }
    if (!open(col, row))
      return false;
  }
  return true;
}
function smoothPath(grid, cells) {
  if (!cells.length)
    return [];
  const clearance = grid.clearance();
  const comfort = Math.ceil(COMFORT_M / Math.min(grid.cell_w, grid.cell_h) * 2);
  const points = cells.map((cell) => grid.centre(cell));
  const out = [points[0]];
  let anchor = 0;
  while (anchor < points.length - 1) {
    let next = anchor + 1;
    let lowest = Math.min(clearance[cells[anchor]], clearance[cells[next]]);
    for (let j = anchor + 2; j < points.length; j++) {
      const room = Math.min(lowest, clearance[cells[j]]);
      if (!lineOfSight(grid, points[anchor], points[j], Math.min(comfort, room))) {
        break;
      }
      lowest = room;
      next = j;
    }
    out.push(points[next]);
    anchor = next;
  }
  return out;
}
function pathLength(grid, points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += grid.metres(points[i - 1], points[i]);
  }
  return total;
}
function findPath(grid, start, end, by_distance = false) {
  const from = grid.nearestWalkable(start);
  const to = grid.nearestWalkable(end);
  if (from < 0 || to < 0)
    return null;
  const search = searchGrid(grid, from, { goal: to, by_distance });
  const cells = cellsTo(search, to);
  if (!cells.length)
    return null;
  const points = smoothPath(grid, cells);
  if (points.length === 1)
    points.push(points[0]);
  if (from === grid.cellAt(start) && lineOfSight(grid, start, points[1], 1)) {
    points[0] = start;
  } else {
    points.unshift(start);
  }
  const last = points.length - 1;
  if (to === grid.cellAt(end) && lineOfSight(grid, points[last - 1], end, 1)) {
    points[last] = end;
  } else {
    points.push(end);
  }
  return points;
}

// libs/wayfinding/src/lib/route.ts
var STAIRS_FLOOR_COST = 10;
var LIFT_WAIT_COST = 25;
var LIFT_FLOOR_COST = 2;
var LEVEL_STRIDE = MAX_GRID_SIDE * MAX_GRID_SIDE;
var MAX_LEVELS = Math.floor(2 ** 31 / LEVEL_STRIDE) - 1;
function cellMetres(grid, cell) {
  const col = cell % grid.cols;
  const row = (cell - col) / grid.cols;
  return [(col + 0.5) * grid.cell_w, (row + 0.5) * grid.cell_h];
}
function estimate(level, cell) {
  const { cols, cell_w, cell_h } = level.grid;
  const col = cell % cols;
  const x = (col + 0.5) * cell_w;
  const y = ((cell - col) / cols + 0.5) * cell_h;
  let best = Infinity;
  const goals = level.goal_xy;
  for (let i = 0; i < goals.length; i += 2) {
    const d = Math.sqrt((goals[i] - x) ** 2 + (goals[i + 1] - y) ** 2);
    if (d < best)
      best = d;
  }
  const exits = level.exit_xy;
  for (let i = 0; i < exits.length; i += 2) {
    const d = Math.sqrt((exits[i] - x) ** 2 + (exits[i + 1] - y) ** 2) + level.away;
    if (d < best)
      best = d;
  }
  return best;
}
var NavBuilding = class {
  constructor(levels) {
    this._levels = /* @__PURE__ */ new Map();
    this._grids = /* @__PURE__ */ new Map();
    for (const level of levels)
      this._levels.set(level.id, level);
  }
  level(id) {
    return this._levels.get(id);
  }
  get levels() {
    return [...this._levels.values()];
  }
  grid(level_id) {
    if (!this._grids.has(level_id)) {
      const level = this._levels.get(level_id);
      this._grids.set(level_id, level ? level.grid || NavGrid.fromData(level.data) : null);
    }
    return this._grids.get(level_id) || null;
  }
  /**
   * Route between two positions, on one level or across levels. The route
   * has the lowest cost: the metres walked, plus a cost for each lift or
   * stairs trip, plus a small cost for walking within `COMFORT_M` of a
   * wall. Thus a slightly longer route along the middle of a corridor can
   * win.
   * Answers `null` when there is no way, or a level has no data.
   */
  route(from, to, options = {}) {
    const grid = this.grid(to.level_id);
    if (!grid)
      return null;
    const cell = grid.nearestWalkable(to.position, SNAP_M);
    if (cell < 0)
      return null;
    const goal = {
      level_id: to.level_id,
      cell,
      position: to.position,
      point: null,
      goal: true
    };
    return this._search(from, [goal], options, 1)[0] ?? null;
  }
  /**
   * Routes from a position to the nearest fire exits, by stairs, never by
   * lift, nearest first. Nearest is by the metres walked, plus the cost of
   * the stairs. Answers no routes when no fire exit can be reached.
   * @param limit Most routes to give, one for each fire exit
   */
  evacuationRoutes(from, limit = 1) {
    return this._toMatches(from, (point) => point.kind === "fire-exit", { avoid_lifts: true, by_distance: true }, limit);
  }
  /** Route from a position to the point that matches with the lowest cost, see `route` */
  routeToNearest(from, match, options = {}) {
    return this._toMatches(from, match, options, 1)[0] ?? null;
  }
  /**
   * Routes from a position to the `limit` points that match with the lowest
   * cost, lowest first, in one search. See `route`.
   */
  routesToNearest(from, match, options, limit) {
    return this._toMatches(from, match, options, limit);
  }
  /** Routes to the `limit` points that match with the lowest cost, lowest first */
  _toMatches(from, match, options, limit) {
    const goals = [];
    for (const level of this._levels.values()) {
      for (const point of level.data.points) {
        if (!match(point, level))
          continue;
        const node = this._pointNode(level, point);
        if (node)
          goals.push(__spreadProps(__spreadValues({}, node), { goal: true }));
      }
    }
    return goals.length ? this._search(from, goals, options, limit) : [];
  }
  _pointNode(level, point) {
    const grid = this.grid(level.id);
    const cell = grid ? grid.nearestWalkable(point, SNAP_M) : -1;
    if (cell < 0)
      return null;
    return {
      level_id: level.id,
      cell,
      position: point,
      point,
      goal: false
    };
  }
  /** Cost of a ride over a number of floors, `Infinity` when not usable */
  _ride(kind, floors, options) {
    if (kind === "lift") {
      return options.avoid_lifts ? Infinity : LIFT_WAIT_COST + LIFT_FLOOR_COST * floors;
    }
    return options.avoid_stairs ? Infinity : STAIRS_FLOOR_COST * Math.max(1, floors);
  }
  _usable(point, options) {
    if (!CONNECTOR_KINDS.has(point.kind) || !point.name)
      return false;
    if (point.kind === "stairs" && options.avoid_stairs)
      return false;
    if (point.kind === "lift" && options.avoid_lifts)
      return false;
    return true;
  }
  /**
   * A* over the cells of all levels at once. A lift or stairs joins its
   * cell to the same lift or stairs on the other levels. The search stops
   * at the `limit`th goal, and `estimate` keeps it to cells that can be on
   * a route that costs less. Levels get their cells when the search first
   * gets to them, at 9 bytes for each cell.
   * Answers routes to the first `limit` goals it reaches, lowest cost first.
   */
  _search(from, goals, options, limit) {
    const start_grid = this.grid(from.level_id);
    const start_cell = start_grid?.nearestWalkable(from.position, SNAP_M) ?? -1;
    if (start_cell < 0 || this._levels.size > MAX_LEVELS)
      return [];
    const nodes = [
      {
        level_id: from.level_id,
        cell: start_cell,
        position: from.position,
        point: null,
        goal: false
      },
      ...goals
    ];
    const connectors = /* @__PURE__ */ new Map();
    for (const level of this._levels.values()) {
      for (const point of level.data.points) {
        if (!this._usable(point, options))
          continue;
        const node = this._pointNode(level, point);
        if (!node)
          continue;
        const key = `${point.kind}:${point.name.toLowerCase()}`;
        const list = connectors.get(key) || [];
        list.push(nodes.length);
        connectors.set(key, list);
        nodes.push(node);
      }
    }
    const floorOf = (level_id) => this._levels.get(level_id)?.data.floor ?? 0;
    const arrive = /* @__PURE__ */ new Map();
    for (const goal of goals) {
      for (const node of nodes) {
        if (node.goal || !node.point)
          continue;
        if (node.level_id !== goal.level_id)
          continue;
        const grid = this.grid(goal.level_id);
        const [gx, gy] = cellMetres(grid, goal.cell);
        const [nx, ny] = cellMetres(grid, node.cell);
        const walk = Math.hypot(gx - nx, gy - ny);
        if (walk < (arrive.get(goal.level_id) ?? Infinity)) {
          arrive.set(goal.level_id, walk);
        }
      }
    }
    const metresOf = (grid, list) => Float64Array.from(list.flatMap((node) => cellMetres(grid, node.cell)));
    const levels = /* @__PURE__ */ new Map();
    const by_index = [];
    const searchLevel = (level_id) => {
      const known = levels.get(level_id);
      if (known)
        return known;
      const grid = this.grid(level_id);
      if (!grid)
        return null;
      const at = /* @__PURE__ */ new Map();
      nodes.forEach((node, i) => {
        if (node.level_id !== level_id)
          return;
        at.set(node.cell, [...at.get(node.cell) || [], i]);
      });
      const here = nodes.filter((node) => node.level_id === level_id);
      let away = Infinity;
      for (const [goal_level, walk] of arrive) {
        if (goal_level === level_id)
          continue;
        const floors = Math.abs(floorOf(goal_level) - floorOf(level_id));
        const ride = Math.min(this._ride("lift", floors, options), this._ride("stairs", floors, options));
        away = Math.min(away, ride + walk);
      }
      const level = {
        index: by_index.length,
        grid,
        walk_cost: options.by_distance ? null : grid.walkCost(),
        cost: new Float32Array(grid.size).fill(Infinity),
        origin: new Int32Array(grid.size).fill(-1),
        done: new Uint8Array(grid.size),
        nodes: at,
        goal_xy: metresOf(grid, here.filter((node) => node.goal)),
        exit_xy: Number.isFinite(away) ? metresOf(grid, here.filter((node) => !node.goal && node.point)) : new Float64Array(0),
        away
      };
      levels.set(level_id, level);
      by_index.push(level);
      return level;
    };
    const heap = new CellHeap();
    const reach = (level, cell, cost, origin) => {
      const rounded = Math.fround(cost);
      if (level.done[cell] || rounded >= level.cost[cell])
        return false;
      const left = estimate(level, cell);
      if (left === Infinity)
        return false;
      level.cost[cell] = rounded;
      level.origin[cell] = origin;
      heap.push(level.index * LEVEL_STRIDE + cell, rounded + left);
      return true;
    };
    const previous = new Int32Array(nodes.length).fill(-1);
    const ridden_from = new Int32Array(nodes.length).fill(-1);
    reach(searchLevel(from.level_id), start_cell, 0, 0);
    const found = [];
    let budget = nodes.length * nodes.length + 1;
    for (const level of this._levels.values()) {
      budget += (this.grid(level.id)?.size ?? 0) * 8;
    }
    while (heap.size && found.length < limit && budget-- > 0) {
      const index = heap.pop();
      const level = by_index[Math.floor(index / LEVEL_STRIDE)];
      const cell = index % LEVEL_STRIDE;
      if (level.done[cell])
        continue;
      level.done[cell] = 1;
      const here = level.cost[cell];
      const origin = level.origin[cell];
      for (const i of level.nodes.get(cell) || []) {
        previous[i] = i === origin ? ridden_from[i] : origin;
        const node = nodes[i];
        if (node.goal) {
          found.push(i);
          continue;
        }
        const point = node.point;
        if (i === origin || !point || !this._usable(point, options)) {
          continue;
        }
        const key = `${point.kind}:${point.name.toLowerCase()}`;
        const floor = this._levels.get(node.level_id)?.data.floor ?? 0;
        for (const j of connectors.get(key) || []) {
          const other = nodes[j];
          if (other.level_id === node.level_id)
            continue;
          const target = searchLevel(other.level_id);
          if (!target)
            continue;
          const floors = Math.abs((this._levels.get(other.level_id)?.data.floor ?? 0) - floor);
          const ride = this._ride(point.kind, floors, options);
          if (reach(target, other.cell, here + ride, j)) {
            ridden_from[j] = i;
          }
        }
      }
      const { cols, rows, walkable, cell_w, cell_h } = level.grid;
      const { walk_cost, cost, done } = level;
      const base = level.index * LEVEL_STRIDE;
      const diagonal_m = Math.hypot(cell_w, cell_h);
      const col = cell % cols;
      const row = (cell - col) / cols;
      for (let dy = -1; dy <= 1; dy++) {
        const r = row + dy;
        if (r < 0 || r >= rows)
          continue;
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy)
            continue;
          const c = col + dx;
          if (c < 0 || c >= cols)
            continue;
          const next = r * cols + c;
          if (!walkable[next])
            continue;
          if (dx && dy && (!walkable[row * cols + c] || !walkable[r * cols + col])) {
            continue;
          }
          if (done[next])
            continue;
          const step = dx && dy ? diagonal_m : dx ? cell_w : cell_h;
          const next_cost = Math.fround(here + step * (walk_cost ? walk_cost[next] : 1));
          if (next_cost >= cost[next])
            continue;
          const left = estimate(level, next);
          if (left === Infinity)
            continue;
          cost[next] = next_cost;
          level.origin[next] = origin;
          heap.push(base + next, next_cost + left);
        }
      }
    }
    return found.flatMap((goal) => {
      const chain = [];
      for (let i = goal; i >= 0 && chain.length <= nodes.length; i = previous[i]) {
        chain.push(i);
      }
      chain.reverse();
      const route = this._build(chain.map((i) => nodes[i]), !!options.by_distance);
      return route ? [route] : [];
    });
  }
  /** Turn the nodes a search passed into legs and transfers, by the same cost */
  _build(chain, by_distance) {
    const legs = [];
    const transfers = [];
    let leg = null;
    for (let i = 0; i < chain.length; i++) {
      const node = chain[i];
      const before = chain[i - 1];
      if (!leg || !before) {
        leg = {
          level_id: node.level_id,
          points: [node.position],
          distance_m: 0
        };
        legs.push(leg);
        continue;
      }
      if (before.level_id !== node.level_id) {
        const point = before.point;
        transfers.push({
          kind: point.kind,
          name: point.name,
          from_level_id: before.level_id,
          to_level_id: node.level_id,
          floors: (this._levels.get(node.level_id)?.data.floor ?? 0) - (this._levels.get(before.level_id)?.data.floor ?? 0)
        });
        leg = {
          level_id: node.level_id,
          points: [node.position],
          distance_m: 0
        };
        legs.push(leg);
        continue;
      }
      const grid = this.grid(node.level_id);
      const path = grid ? findPath(grid, before.position, node.position, by_distance) : null;
      if (!grid || !path)
        return null;
      leg.points.push(...path.slice(1));
      leg.distance_m = pathLength(grid, leg.points);
    }
    const last = chain[chain.length - 1];
    return {
      legs,
      transfers,
      distance_m: legs.reduce((sum, item) => sum + item.distance_m, 0),
      end_point: last?.point || null
    };
  }
};
function reverseRoute(route) {
  return {
    legs: [...route.legs].reverse().map((leg) => __spreadProps(__spreadValues({}, leg), {
      points: [...leg.points].reverse()
    })),
    transfers: [...route.transfers].reverse().map((transfer) => transfer.kind === "outdoor" ? __spreadProps(__spreadValues({}, transfer), {
      name: transfer.to_name,
      to_name: transfer.name,
      from_level_id: transfer.to_level_id,
      to_level_id: transfer.from_level_id,
      path: [...transfer.path].reverse()
    }) : __spreadProps(__spreadValues({}, transfer), {
      from_level_id: transfer.to_level_id,
      to_level_id: transfer.from_level_id,
      floors: -transfer.floors
    })),
    distance_m: route.distance_m,
    end_point: null
  };
}

// libs/wayfinding/src/lib/campus.ts
var MAX_CAMPUS_EXITS = 16;
var MAX_OUTDOOR_M = 3e3;
function withinWalk(a, b) {
  const plans = (building) => building.levels.flatMap(({ data }) => data.geo ? [
    {
      geo: data.geo,
      r: Math.hypot(data.width_m, data.height_m) / 2
    }
  ] : []);
  const others = plans(b);
  return plans(a).some((one) => others.some((other) => geoDistance(one.geo, other.geo) - one.r - other.r <= MAX_OUTDOOR_M));
}
function exitRoutes(building, from, options) {
  const routes = building.routesToNearest(from, (point, level) => point.kind === "exit" && !!level.data.geo, options, MAX_CAMPUS_EXITS);
  return routes.flatMap((route) => {
    const exit = route.end_point;
    const level_id = route.legs[route.legs.length - 1]?.level_id || "";
    const data = building.level(level_id)?.data;
    if (!exit || !data?.geo)
      return [];
    return [{ route, exit, level_id, geo: mapToGeo(exit, data, data.geo) }];
  });
}
function campusRoute(from_building, from, to_building, to, options = {}, network = null) {
  const outs = exitRoutes(from_building, from, options);
  if (!outs.length)
    return null;
  const ins = exitRoutes(to_building, to, options);
  const along = network && walkAlong(network, outs, ins, options);
  const walk = along || straightWalk(outs, ins);
  if (!walk)
    return null;
  const { out, path, outside_m } = walk;
  const inward = reverseRoute(walk.in.route);
  const transfer = __spreadValues({
    kind: "outdoor",
    name: out.exit.name,
    to_name: walk.in.exit.name,
    from_level_id: out.level_id,
    to_level_id: walk.in.level_id,
    path,
    distance_m: outside_m
  }, along ? {} : { straight: true });
  return {
    legs: [...out.route.legs, ...inward.legs],
    transfers: [...out.route.transfers, transfer, ...inward.transfers],
    distance_m: out.route.distance_m + outside_m + walk.in.route.distance_m,
    end_point: null
  };
}
function straightWalk(outs, ins) {
  let best = null;
  let best_m = Infinity;
  for (const out of outs) {
    for (const into of ins) {
      const outside_m = geoDistance(out.geo, into.geo);
      if (outside_m > MAX_OUTDOOR_M)
        continue;
      const total = out.route.distance_m + outside_m + into.route.distance_m;
      if (total < best_m) {
        best = { out, in: into, path: [out.geo, into.geo], outside_m };
        best_m = total;
      }
    }
  }
  return best;
}
function walkAlong(network, outs, ins, options) {
  const near = (exit, others) => others.some((other) => geoDistance(exit.geo, other.geo) <= MAX_OUTDOOR_M);
  const starts = outs.filter((out) => near(out, ins));
  const goals = ins.filter((into) => near(into, outs));
  const walk = network.route(starts.map((out) => ({
    position: out.geo,
    cost: out.route.distance_m
  })), goals.map((into) => ({
    position: into.geo,
    cost: into.route.distance_m
  })), { avoid_steps: options.avoid_stairs });
  if (!walk)
    return null;
  return {
    out: starts[walk.start],
    in: goals[walk.goal],
    path: walk.path,
    outside_m: walk.distance_m
  };
}

// libs/wayfinding/src/lib/directions.ts
var STRAIGHT_DEG = 30;
var SLIGHT_DEG = 60;
var SHARP_DEG = 135;
var SIMPLIFY_M = 1.5;
var LANDMARK_M = 4;
function simplify(points, tolerance) {
  if (points.length < 3)
    return points.map((_, i) => i);
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    const [ax, ay] = points[first];
    const [bx, by] = points[last];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    let furthest = -1;
    let furthest_d = tolerance;
    for (let i = first + 1; i < last; i++) {
      const [px, py] = points[i];
      const d = Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length;
      if (d > furthest_d) {
        furthest = i;
        furthest_d = d;
      }
    }
    if (furthest < 0)
      continue;
    keep[furthest] = 1;
    stack.push([first, furthest], [furthest, last]);
  }
  return points.flatMap((_, i) => keep[i] ? [i] : []);
}
function turnDirection(a, b) {
  const angle = Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) * 180 / Math.PI;
  const size = Math.abs(angle);
  if (size < STRAIGHT_DEG)
    return null;
  const side = angle > 0 ? "right" : "left";
  if (size < SLIGHT_DEG)
    return `slight-${side}`;
  if (size > SHARP_DEG)
    return `sharp-${side}`;
  return side;
}
function nearestLandmark(landmarks, level_id, at, size) {
  let best = null;
  let best_m = LANDMARK_M;
  for (const item of landmarks) {
    if (item.level_id !== level_id || !item.name)
      continue;
    const distance = Math.hypot(item.x * size.width_m - at[0], item.y * size.height_m - at[1]);
    if (distance <= best_m) {
      best = item.name;
      best_m = distance;
    }
  }
  return best;
}
function routeDirections(route, sizes, landmarks = []) {
  const steps = [];
  route.legs.forEach((leg, index) => {
    const size = sizes.get(leg.level_id) || { width_m: 1, height_m: 1 };
    const toMetres = (p) => [
      p.x * size.width_m,
      p.y * size.height_m
    ];
    const toPosition = (p) => ({
      x: p[0] / size.width_m,
      y: p[1] / size.height_m
    });
    const line = leg.points.map(toMetres);
    const walked = [0];
    for (let i = 1; i < line.length; i++) {
      walked.push(walked[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
    }
    const kept = simplify(line, SIMPLIFY_M);
    const points = kept.map((i) => line[i]);
    const segment = (i) => [
      points[i + 1][0] - points[i][0],
      points[i + 1][1] - points[i][1]
    ];
    const length = (i) => walked[kept[i + 1]] - walked[kept[i]];
    let current = {
      kind: "depart",
      level_id: leg.level_id,
      position: toPosition(points[0]),
      distance_m: points.length > 1 ? length(0) : 0
    };
    steps.push(current);
    for (let i = 1; i < points.length - 1; i++) {
      const direction = turnDirection(segment(i - 1), segment(i));
      if (!direction) {
        current.distance_m += length(i);
        continue;
      }
      current = {
        kind: "turn",
        direction,
        landmark: nearestLandmark(landmarks, leg.level_id, points[i], size),
        level_id: leg.level_id,
        position: toPosition(points[i]),
        distance_m: length(i)
      };
      steps.push(current);
    }
    const end = toPosition(points[points.length - 1]);
    const transfer = route.transfers[index];
    steps.push(transfer ? {
      kind: "transfer",
      transfer,
      level_id: leg.level_id,
      position: end,
      distance_m: transfer.kind === "outdoor" ? transfer.distance_m : 0
    } : {
      kind: "arrive",
      level_id: leg.level_id,
      position: end,
      distance_m: 0
    });
  });
  return steps;
}

// libs/wayfinding/src/lib/metadata.ts
async function loadBuildingNav(building_id, options = {}) {
  const items = await metadata_exports.childrenMetadata({ id: building_id, name: WAYFINDING_METADATA }, { signal: options.signal }).then(orThrow);
  const levels = [];
  for (const item of items) {
    const data = parseLevelNavData(item.metadata?.[WAYFINDING_METADATA]?.details);
    if (!data || !item.zone?.id)
      continue;
    levels.push({ id: item.zone.id, data, map_id: item.zone.map_id || "" });
  }
  return levels;
}
function fitsMap(level) {
  return !level.data.map_id || level.data.map_id === level.map_id;
}

// libs/wayfinding/src/lib/outdoor.ts
var EARTH_M2 = 63710088e-1;
var RAD2 = Math.PI / 180;
var MAX_WALKWAY_NODES = 25e4;
var WALKWAY_SNAP_M = 75;
var JOIN_M = 2;
var T_JOIN_M = 1;
var AREA_EDGE_M = 8;
var GRID_M = 20;
var SNAP_PARTS = 3;
var OutdoorNetwork = class _OutdoorNetwork {
  constructor() {
    this._x = [];
    this._y = [];
    this._edges = [];
    this._segments = [];
    this._segment_steps = [];
    this._origin = { lat: 0, lng: 0 };
    this._kx = 1;
    this._ky = EARTH_M2 * RAD2;
    this._exact = /* @__PURE__ */ new Map();
    this._cuts = /* @__PURE__ */ new Map();
    this._grid = /* @__PURE__ */ new Map();
    this._part = new Int32Array(0);
    this._areas = [];
  }
  static fromWalkways(walkways) {
    const network = new _OutdoorNetwork();
    const first = walkways.find((item) => item.points.length)?.points[0];
    if (first) {
      network._origin = first;
      network._kx = network._ky * Math.cos(first.lat * RAD2);
    }
    for (const walkway of walkways) {
      if (!network._add(walkway))
        break;
    }
    network._joinDeadEnds();
    network._joinAreas();
    network._findParts();
    return network;
  }
  /** Number of points in the network */
  get size() {
    return this._x.length;
  }
  /**
   * Shortest walk from one of the starts to one of the goals, counting
   * the cost of each. An exit joins the nearest line of each of the
   * `SNAP_PARTS` nearest parts of the network within `WALKWAY_SNAP_M`, by
   * a straight walk. Answers `null` when no goal can be reached.
   */
  route(starts, goals, options = {}) {
    if (!starts.length || !goals.length || !this.size)
      return null;
    const avoid = !!options.avoid_steps;
    const xs = [...this._x];
    const ys = [...this._y];
    const extra = /* @__PURE__ */ new Map();
    const link = (a, b, steps = false) => {
      const m = Math.hypot(xs[a] - xs[b], ys[a] - ys[b]);
      for (const [from, to] of [
        [a, b],
        [b, a]
      ]) {
        const list = extra.get(from) || [];
        list.push({ to, m, steps });
        extra.set(from, list);
      }
    };
    const addNode = (x, y) => {
      xs.push(x);
      ys.push(y);
      return xs.length - 1;
    };
    const snaps = /* @__PURE__ */ new Map();
    const exitNode = (end) => {
      const [x, y] = this._toLocal(end.position);
      const node = addNode(x, y);
      for (const snap of this._nearestParts(x, y, avoid)) {
        const at = addNode(snap.x, snap.y);
        link(node, at);
        const list = snaps.get(snap.index) || [];
        list.push(__spreadProps(__spreadValues({}, snap), { at }));
        snaps.set(snap.index, list);
      }
      return node;
    };
    const start_nodes = starts.map(exitNode);
    const goal_nodes = goals.map(exitNode);
    for (const list of snaps.values()) {
      list.sort((p, q) => p.t - q.t);
      const { a, b, steps } = list[0];
      const chain2 = [a, ...list.map((snap) => snap.at), b];
      for (let i = 1; i < chain2.length; i++) {
        link(chain2[i - 1], chain2[i], steps);
      }
    }
    const total = xs.length;
    const sink = total;
    const goal_of = new Map(goal_nodes.map((node, i) => [node, i]));
    const cost = new Float64Array(total + 1).fill(Infinity);
    const previous = new Int32Array(total + 1).fill(-1);
    const done = new Uint8Array(total + 1);
    const goal_xy = goal_nodes.map((node, i) => [
      xs[node],
      ys[node],
      goals[i].cost
    ]);
    const estimate2 = (node) => {
      if (node === sink)
        return 0;
      let best = Infinity;
      for (const [gx, gy, gc] of goal_xy) {
        const d = Math.hypot(gx - xs[node], gy - ys[node]) + gc;
        if (d < best)
          best = d;
      }
      return best;
    };
    const heap = new CellHeap();
    start_nodes.forEach((node, i) => {
      if (starts[i].cost < cost[node]) {
        cost[node] = starts[i].cost;
        heap.push(node, cost[node] + estimate2(node));
      }
    });
    let budget = total * 2 + this._segments.length + extra.size * 4 + 8;
    while (heap.size && budget-- > 0) {
      const node = heap.pop();
      if (done[node])
        continue;
      done[node] = 1;
      if (node === sink)
        break;
      const here = cost[node];
      const goal2 = goal_of.get(node);
      if (goal2 !== void 0) {
        const arrive = here + goals[goal2].cost;
        if (arrive < cost[sink]) {
          cost[sink] = arrive;
          previous[sink] = node;
          heap.push(sink, arrive);
        }
      }
      const relax = (edges) => {
        for (const edge of edges) {
          if (avoid && edge.steps)
            continue;
          if (done[edge.to])
            continue;
          const next = here + edge.m;
          if (next >= cost[edge.to])
            continue;
          cost[edge.to] = next;
          previous[edge.to] = node;
          heap.push(edge.to, next + estimate2(edge.to));
        }
      };
      if (node < this._edges.length)
        relax(this._edges[node]);
      relax(extra.get(node) || []);
    }
    if (!done[sink])
      return null;
    const chain = [];
    for (let node = previous[sink]; node >= 0 && chain.length <= total; node = previous[node]) {
      chain.push(node);
    }
    chain.reverse();
    const start = start_nodes.indexOf(chain[0]);
    const goal = goal_of.get(chain[chain.length - 1]) ?? -1;
    if (start < 0 || goal < 0)
      return null;
    const path = chain.filter((node, i) => i === 0 || Math.hypot(xs[node] - xs[chain[i - 1]], ys[node] - ys[chain[i - 1]]) >= 0.01).map((node) => this._toGeo(xs[node], ys[node]));
    return {
      start,
      goal,
      path,
      distance_m: cost[sink] - starts[start].cost - goals[goal].cost
    };
  }
  /** Add a walkway. Answers `false` when the network is full. */
  _add(walkway) {
    const { points } = walkway;
    let last = -1;
    let first = -1;
    for (let i = 0; i < points.length; i++) {
      if (this._x.length >= MAX_WALKWAY_NODES)
        return false;
      const cut = i === 0 && !!walkway.cut_start || i === points.length - 1 && !!walkway.cut_end;
      const node = this._node(points[i], cut);
      if (last >= 0 && node !== last) {
        this._link(last, node, !!walkway.steps);
      }
      if (first < 0)
        first = node;
      last = node;
    }
    if (walkway.area && first >= 0) {
      this._areas.push({
        node: first,
        ring: walkway.area.map((point) => {
          const [x, y] = this._toLocal(point);
          return { x, y };
        })
      });
    }
    return true;
  }
  /**
   * The node at a position. Points at the same place are one node. A cut
   * end also joins a cut end within `JOIN_M`, from the next tile.
   */
  _node(position, cut) {
    const [x, y] = this._toLocal(position);
    const key = `${Math.round(x * 100)}:${Math.round(y * 100)}`;
    const known = this._exact.get(key);
    if (known !== void 0)
      return known;
    const cx = Math.floor(x / JOIN_M);
    const cy = Math.floor(y / JOIN_M);
    if (cut) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          for (const node2 of this._cuts.get(`${cx + dx}:${cy + dy}`) || []) {
            if (Math.hypot(this._x[node2] - x, this._y[node2] - y) <= JOIN_M) {
              return node2;
            }
          }
        }
      }
    }
    const node = this._x.length;
    this._x.push(x);
    this._y.push(y);
    this._edges.push([]);
    this._exact.set(key, node);
    if (cut) {
      const cell = `${cx}:${cy}`;
      this._cuts.set(cell, [...this._cuts.get(cell) || [], node]);
    }
    return node;
  }
  _link(a, b, steps) {
    const m = Math.hypot(this._x[a] - this._x[b], this._y[a] - this._y[b]);
    this._edges[a].push({ to: b, m, steps });
    this._edges[b].push({ to: a, m, steps });
    const index = this._segment_steps.length;
    this._segments.push(a, b);
    this._segment_steps.push(steps);
    const [c0, r0] = this._cell(Math.min(this._x[a], this._x[b]), Math.min(this._y[a], this._y[b]));
    const [c1, r1] = this._cell(Math.max(this._x[a], this._x[b]), Math.max(this._y[a], this._y[b]));
    for (let c = c0; c <= c1; c++) {
      for (let r = r0; r <= r1; r++) {
        const key = `${c}:${r}`;
        const list = this._grid.get(key);
        if (list)
          list.push(index);
        else
          this._grid.set(key, [index]);
      }
    }
  }
  /**
   * Join paths at an area people walk across, such as a square, to the
   * edge of the area by a straight walk, as the edge is open:
   * - each dead end inside it, as paths often end inside a square
   * - each junction or dead end within `AREA_EDGE_M` of its edge, as where
   *   a footpath runs beside the edge of a park
   * - the nearest point of each other part of the network inside it, as
   *   for the edge of a plaza inside a park
   */
  _joinAreas() {
    if (!this._areas.length)
      return;
    this._findParts();
    const joins = [];
    for (const area of this._areas) {
      const { ring } = area;
      const ring_part = this._part[area.node];
      const xs = ring.map((p) => p.x);
      const ys = ring.map((p) => p.y);
      const by_part = /* @__PURE__ */ new Map();
      const seen = /* @__PURE__ */ new Set();
      this._eachSegmentIn(Math.min(...xs) - AREA_EDGE_M, Math.min(...ys) - AREA_EDGE_M, Math.max(...xs) + AREA_EDGE_M, Math.max(...ys) + AREA_EDGE_M, (index) => {
        for (const node of [
          this._segments[index * 2],
          this._segments[index * 2 + 1]
        ]) {
          if (seen.has(node))
            continue;
          seen.add(node);
          const x = this._x[node];
          const y = this._y[node];
          const near = nearestOnRing(ring, x, y);
          if (near.d < 0.01)
            continue;
          const join = { node, x: near.x, y: near.y, d: near.d };
          const degree = this._edges[node].length;
          const inside = insideRing(ring, x, y);
          if (degree !== 2 && near.d <= AREA_EDGE_M || degree === 1 && inside) {
            joins.push(join);
            continue;
          }
          const part = this._part[node];
          if (!inside || part === ring_part)
            continue;
          const known = by_part.get(part);
          if (!known || join.d < known.d)
            by_part.set(part, join);
        }
      });
      joins.push(...by_part.values());
    }
    for (const join of joins) {
      if (this._x.length >= MAX_WALKWAY_NODES)
        return;
      const near = this._nearestSegment(join.x, join.y, false, 0.01);
      if (!near || near.a === join.node || near.b === join.node)
        continue;
      this._link(join.node, this._split(near), false);
    }
  }
  /** Label the parts of the network, for `_nearestParts` */
  _findParts() {
    const part = new Int32Array(this._x.length).fill(-1);
    let count = 0;
    for (let start = 0; start < part.length; start++) {
      if (part[start] >= 0)
        continue;
      part[start] = count;
      const stack = [start];
      while (stack.length) {
        const node = stack.pop();
        for (const edge of this._edges[node]) {
          if (part[edge.to] >= 0)
            continue;
          part[edge.to] = count;
          stack.push(edge.to);
        }
      }
      count++;
    }
    this._part = part;
  }
  /**
   * Nearest point on a line of each of the `SNAP_PARTS` nearest parts of
   * the network within `WALKWAY_SNAP_M`, nearest first
   */
  _nearestParts(x, y, avoid_steps) {
    const by_part = /* @__PURE__ */ new Map();
    this._eachSegmentNear(x, y, WALKWAY_SNAP_M, (index) => {
      if (avoid_steps && this._segment_steps[index])
        return;
      const near = this._project(index, x, y);
      if (near.d > WALKWAY_SNAP_M)
        return;
      const part = this._part[near.a] ?? -1;
      const known = by_part.get(part);
      if (!known || near.d < known.d)
        by_part.set(part, near);
    });
    return [...by_part.values()].sort((a, b) => a.d - b.d).slice(0, SNAP_PARTS);
  }
  /** Call `visit` once for each edge in the cells within `within` of a point */
  _eachSegmentNear(x, y, within, visit) {
    this._eachSegmentIn(x - within, y - within, x + within, y + within, visit);
  }
  /** Call `visit` once for each edge in the cells of a box */
  _eachSegmentIn(x0, y0, x1, y1, visit) {
    const [c0, r0] = this._cell(x0, y0);
    const [c1, r1] = this._cell(x1, y1);
    const seen = /* @__PURE__ */ new Set();
    for (let c = c0; c <= c1; c++) {
      for (let r = r0; r <= r1; r++) {
        for (const index of this._grid.get(`${c}:${r}`) || []) {
          if (seen.has(index))
            continue;
          seen.add(index);
          visit(index);
        }
      }
    }
  }
  /** Nearest point to a point on an edge, and its distance */
  _project(index, x, y) {
    const a = this._segments[index * 2];
    const b = this._segments[index * 2 + 1];
    const ax = this._x[a];
    const ay = this._y[a];
    const dx = this._x[b] - ax;
    const dy = this._y[b] - ay;
    const length = dx * dx + dy * dy;
    const t = length ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length)) : 0;
    const px = ax + dx * t;
    const py = ay + dy * t;
    return {
      x: px,
      y: py,
      t,
      index,
      a,
      b,
      steps: this._segment_steps[index],
      d: Math.hypot(px - x, py - y)
    };
  }
  /**
   * Split an edge at a point on it, and answer the new node there. The
   * edge keeps its index for its first part, and its grid cells, which
   * hold the first part too.
   */
  _split(near) {
    const { a, b, index, steps } = near;
    if (near.x === this._x[a] && near.y === this._y[a])
      return a;
    if (near.x === this._x[b] && near.y === this._y[b])
      return b;
    const at = this._x.length;
    this._x.push(near.x);
    this._y.push(near.y);
    this._edges.push([]);
    const m = Math.hypot(this._x[a] - near.x, this._y[a] - near.y);
    const forward = this._edges[a].find((edge) => edge.to === b);
    if (forward) {
      forward.to = at;
      forward.m = m;
    }
    const back = this._edges[b].findIndex((edge) => edge.to === a);
    if (back >= 0)
      this._edges[b].splice(back, 1);
    this._edges[at].push({ to: a, m, steps });
    this._segments[index * 2 + 1] = at;
    this._link(at, b, steps);
    return at;
  }
  _cell(x, y) {
    return [Math.floor(x / GRID_M), Math.floor(y / GRID_M)];
  }
  /**
   * Join each dead end to a line that passes within `T_JOIN_M`, at the
   * nearest point on it. Tiles leave out the shared point of some
   * junctions, which splits the network without this.
   */
  _joinDeadEnds() {
    const ends = [];
    for (let node = 0; node < this._edges.length; node++) {
      if (this._edges[node].length === 1)
        ends.push(node);
    }
    for (const node of ends) {
      if (this._x.length >= MAX_WALKWAY_NODES)
        return;
      const near = this._nearestSegment(this._x[node], this._y[node], false, T_JOIN_M, node);
      if (!near)
        continue;
      this._link(node, this._split(near), false);
    }
  }
  /**
   * Nearest point on an edge within a distance, and the ends of the edge
   * @param skip A node whose edges do not count
   */
  _nearestSegment(x, y, avoid_steps, within, skip = -1) {
    let best = null;
    this._eachSegmentNear(x, y, within, (index) => {
      if (avoid_steps && this._segment_steps[index])
        return;
      const near = this._project(index, x, y);
      if (near.a === skip || near.b === skip || near.d > within)
        return;
      if (!best || near.d < best.d)
        best = near;
    });
    return best;
  }
  _toLocal(position) {
    return [
      (position.lng - this._origin.lng) * this._kx,
      (position.lat - this._origin.lat) * this._ky
    ];
  }
  _toGeo(x, y) {
    return {
      lat: this._origin.lat + y / this._ky,
      lng: this._origin.lng + x / this._kx
    };
  }
};
function insideRing(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i];
    const b = ring[j];
    if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) {
      inside = !inside;
    }
  }
  return inside;
}
function nearestOnRing(ring, x, y) {
  let best = { x: ring[0].x, y: ring[0].y, d: Infinity };
  for (let i = 1; i < ring.length; i++) {
    const near = nearestOnSegment(ring[i - 1], ring[i], x, y);
    if (near.d < best.d)
      best = near;
  }
  return best;
}
function nearestOnSegment(a, b, x, y) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / length)) : 0;
  const px = a.x + dx * t;
  const py = a.y + dy * t;
  return { x: px, y: py, d: Math.hypot(px - x, py - y) };
}

// libs/wayfinding/src/lib/tiles.ts
var WALKWAY_TILES_URL = "https://tiles.openfreemap.org/planet";
var ZOOM = 14;
var MAX_TILES = 16;
var WALK_CLASSES = /* @__PURE__ */ new Set([
  "trunk",
  "primary",
  "secondary",
  "tertiary",
  "minor",
  "service",
  "track",
  "path",
  "pedestrian",
  "pier"
]);
var FOOT_ALLOWED = /* @__PURE__ */ new Set([
  "yes",
  "designated",
  "permissive"
]);
function isWalkable(properties) {
  if (!WALK_CLASSES.has(`${properties["class"]}`))
    return false;
  if (properties["ramp"] === 1)
    return false;
  const foot = properties["foot"];
  if (foot === "no")
    return false;
  return properties["access"] !== "no" || FOOT_ALLOWED.has(foot);
}
function tilesFor(bounds, zoom = ZOOM) {
  const [x0, y0] = tileOf({ lat: bounds.north, lng: bounds.west }, zoom);
  const [x1, y1] = tileOf({ lat: bounds.south, lng: bounds.east }, zoom);
  const cols = x1 - x0 + 1;
  const rows = y1 - y0 + 1;
  if (cols < 1 || rows < 1 || cols * rows > MAX_TILES)
    return null;
  const tiles = [];
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++)
      tiles.push({ x, y });
  }
  return tiles;
}
function tileOf(position, zoom) {
  const n = 2 ** zoom;
  const lat = Math.max(-85, Math.min(85, position.lat)) * Math.PI / 180;
  const x = (position.lng + 180) / 360 * n;
  const y = (1 - Math.log(Math.tan(lat) + 1 / Math.cos(lat)) / Math.PI) / 2 * n;
  const last = n - 1;
  return [
    Math.max(0, Math.min(last, Math.floor(x))),
    Math.max(0, Math.min(last, Math.floor(y)))
  ];
}
function clipToTile(points, extent) {
  const pieces = [];
  let current = null;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const range = clipSegment(a, b, extent);
    if (!range) {
      if (current)
        pieces.push(current);
      current = null;
      continue;
    }
    const [t0, t1] = range;
    const at = (t) => ({
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t
    });
    if (!current) {
      current = { points: [at(t0)], cut_start: t0 > 0, cut_end: false };
    }
    current.points.push(at(t1));
    if (t1 < 1) {
      current.cut_end = true;
      pieces.push(current);
      current = null;
    }
  }
  if (current)
    pieces.push(current);
  return pieces.filter((piece) => piece.points.length > 1);
}
function clipSegment(a, b, extent) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let t0 = 0;
  let t1 = 1;
  const sides = [
    [-dx, a.x],
    [dx, extent - a.x],
    [-dy, a.y],
    [dy, extent - a.y]
  ];
  for (const [p, q] of sides) {
    if (p === 0) {
      if (q < 0)
        return null;
      continue;
    }
    const t = q / p;
    if (p < 0)
      t0 = Math.max(t0, t);
    else
      t1 = Math.min(t1, t);
    if (t0 > t1)
      return null;
  }
  return [t0, t1];
}
function tileToGeo(point, extent, x, y, zoom) {
  const n = 2 ** zoom;
  const lng = (x + point.x / extent) / n * 360 - 180;
  const merc = Math.PI * (1 - 2 * (y + point.y / extent) / n);
  return { lat: Math.atan(Math.sinh(merc)) * 180 / Math.PI, lng };
}
function walkwaysFromTile(tile, x, y, zoom) {
  const layer = tile.layers["transportation"];
  if (!layer)
    return [];
  const walkways = [];
  for (let i = 0; i < layer.length; i++) {
    const feature = layer.feature(i);
    if (feature.type !== 2 && feature.type !== 3)
      continue;
    if (!isWalkable(feature.properties))
      continue;
    const steps = feature.properties["subclass"] === "steps";
    const toGeo = (p) => tileToGeo(p, layer.extent, x, y, zoom);
    for (const line of feature.loadGeometry()) {
      let area = feature.type === 3 ? line.map(toGeo) : void 0;
      for (const piece of clipToTile(line, layer.extent)) {
        walkways.push(__spreadValues({
          points: piece.points.map(toGeo),
          steps,
          cut_start: piece.cut_start,
          cut_end: piece.cut_end
        }, area ? { area } : {}));
        area = void 0;
      }
    }
  }
  return walkways;
}
var source = null;
async function tileSource(signal2) {
  if (source)
    return source;
  const response = await fetch(WALKWAY_TILES_URL, { signal: signal2 });
  if (!response.ok)
    throw new Error(`${response.status}`);
  const json = await response.json();
  const url = json.tiles?.[0];
  if (!url)
    throw new Error("No tiles");
  source = { url, zoom: Math.min(ZOOM, json.maxzoom ?? ZOOM) };
  return source;
}
var MAX_TILE_BYTES = 4e6;
async function loadWalkways(bounds, signal2) {
  const { url, zoom } = await tileSource(signal2);
  const tiles = tilesFor(bounds, zoom);
  if (!tiles)
    return [];
  const [{ VectorTile }, { PbfReader }, buffers] = await Promise.all([
    import("./vector-tile-6RVF6YY6.js"),
    import("./pbf-WHNCX5J2.js"),
    Promise.all(tiles.map(async ({ x, y }) => {
      const response = await fetch(url.replace("{z}", `${zoom}`).replace("{x}", `${x}`).replace("{y}", `${y}`), { signal: signal2 });
      if (!response.ok)
        throw new Error(`${response.status}`);
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength > MAX_TILE_BYTES) {
        throw new Error("Tile too large");
      }
      return buffer;
    }))
  ]);
  signal2?.throwIfAborted();
  return tiles.flatMap(({ x, y }, i) => walkwaysFromTile(new VectorTile(new PbfReader(new Uint8Array(buffers[i]))), x, y, zoom));
}

// libs/components/src/lib/wayfinding-steps.ts
var TURN_KEYS = {
  "slight-left": "EXPLORE.WAYFINDING_TURN_SLIGHT_LEFT",
  left: "EXPLORE.WAYFINDING_TURN_LEFT",
  "sharp-left": "EXPLORE.WAYFINDING_TURN_SHARP_LEFT",
  "slight-right": "EXPLORE.WAYFINDING_TURN_SLIGHT_RIGHT",
  right: "EXPLORE.WAYFINDING_TURN_RIGHT",
  "sharp-right": "EXPLORE.WAYFINDING_TURN_SHARP_RIGHT"
};
var TRANSFER_ICONS = {
  lift: "elevator",
  stairs: "stairs",
  outdoor: "exit_to_app"
};
function directionIcon(step) {
  switch (step.kind) {
    case "depart":
      return "directions_walk";
    case "arrive":
      return "flag";
    case "transfer":
      return TRANSFER_ICONS[step.transfer.kind];
    case "turn":
      return step.direction.endsWith("left") ? "turn_left" : "turn_right";
  }
}
function distanceText(metres) {
  const rounded = metres < 10 ? Math.max(1, Math.round(metres)) : Math.round(metres / 5) * 5;
  return i18n("EXPLORE.WAYFINDING_METRES", { count: rounded });
}
function directionTexts(steps, level_name, destination = "", building_name = () => "") {
  return steps.map((step, index) => {
    const distance = distanceText(step.distance_m);
    const previous = steps[index - 1];
    switch (step.kind) {
      case "depart":
        if (previous?.kind !== "transfer") {
          return i18n("EXPLORE.WAYFINDING_STEP_START", { distance });
        }
        return previous.transfer.kind === "outdoor" ? i18n("EXPLORE.WAYFINDING_STEP_ENTER", {
          name: previous.transfer.to_name,
          distance
        }) : i18n("EXPLORE.WAYFINDING_STEP_LEAVE", {
          name: previous.transfer.name,
          distance
        });
      case "turn": {
        const turn = i18n(TURN_KEYS[step.direction]);
        return step.landmark ? i18n("EXPLORE.WAYFINDING_STEP_TURN_AT", {
          turn,
          landmark: step.landmark,
          distance
        }) : i18n("EXPLORE.WAYFINDING_STEP_TURN", { turn, distance });
      }
      case "transfer": {
        if (step.transfer.kind === "outdoor") {
          const key2 = step.transfer.straight ? "EXPLORE.WAYFINDING_STEP_OUTDOOR_STRAIGHT" : "EXPLORE.WAYFINDING_STEP_OUTDOOR";
          return i18n(key2, {
            name: step.transfer.name,
            distance,
            building: building_name(step.transfer.to_level_id)
          });
        }
        const { floors, name, to_level_id } = step.transfer;
        const key = floors > 0 ? "EXPLORE.WAYFINDING_STEP_UP" : floors < 0 ? "EXPLORE.WAYFINDING_STEP_DOWN" : "EXPLORE.WAYFINDING_STEP_ACROSS";
        return i18n(key, { name, level: level_name(to_level_id) });
      }
      case "arrive":
        return destination ? i18n("EXPLORE.WAYFINDING_STEP_ARRIVE_AT", {
          name: destination
        }) : i18n("EXPLORE.WAYFINDING_STEP_ARRIVE");
    }
  });
}

// libs/explore/src/lib/explore-route-features.ts
var ExploreRouteArrowComponent = class _ExploreRouteArrowComponent {
  constructor() {
    this.data = inject(MAP_FEATURE_DATA);
  }
  static {
    this.\u0275fac = function ExploreRouteArrowComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreRouteArrowComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreRouteArrowComponent, selectors: [["explore-route-arrow"]], hostVars: 2, hostBindings: function ExploreRouteArrowComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("evacuation", ctx.data.variant === "evacuation");
      }
    }, decls: 3, vars: 0, consts: [["viewBox", "0 0 16 16", "aria-hidden", "true"], ["cx", "8", "cy", "8", "r", "7"], ["d", "M8 2.75 11.25 12 8 9.5 4.75 12Z"]], template: function ExploreRouteArrowComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElementStart(0, "svg", 0);
        \u0275\u0275domElement(1, "circle", 1)(2, "path", 2);
        \u0275\u0275domElementEnd();
      }
    }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 1.25rem;\n  height: 1.25rem;\n  pointer-events: none;\n}\nsvg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n}\ncircle[_ngcontent-%COMP%] {\n  fill: var(--%NS%secondary, #2563eb);\n  stroke: var(--%NS%base-100, #fff);\n  stroke-width: 1.5;\n}\n.evacuation[_nghost-%COMP%]   circle[_ngcontent-%COMP%] {\n  fill: var(--%NS%error, #dc2626);\n}\npath[_ngcontent-%COMP%] {\n  fill: var(--%NS%base-100, #fff);\n  stroke: var(--%NS%base-100, #fff);\n  stroke-width: 0.5;\n  stroke-linejoin: round;\n}\n/*# sourceMappingURL=explore-route-features.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreRouteArrowComponent, [{
    type: Component,
    args: [{ selector: "explore-route-arrow", template: `
        <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="7" />
            <path d="M8 2.75 11.25 12 8 9.5 4.75 12Z" />
        </svg>
    `, host: { "[class.evacuation]": 'data.variant === "evacuation"' }, styles: ["/* angular:styles/component:css;5558ed07b500d5cc72b0e16880f8dd38d12938ad9f10eed086d3cba4f4482581;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-route-features.ts */\n:host {\n  display: block;\n  width: 1.25rem;\n  height: 1.25rem;\n  pointer-events: none;\n}\nsvg {\n  display: block;\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n}\ncircle {\n  fill: var(--secondary, #2563eb);\n  stroke: var(--base-100, #fff);\n  stroke-width: 1.5;\n}\n:host(.evacuation) circle {\n  fill: var(--error, #dc2626);\n}\npath {\n  fill: var(--base-100, #fff);\n  stroke: var(--base-100, #fff);\n  stroke-width: 0.5;\n  stroke-linejoin: round;\n}\n/*# sourceMappingURL=explore-route-features.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreRouteArrowComponent, { className: "ExploreRouteArrowComponent", filePath: "libs/explore/src/lib/explore-route-features.ts", lineNumber: 50 });
})();
var ExploreYouAreHereComponent = class _ExploreYouAreHereComponent {
  static {
    this.\u0275fac = function ExploreYouAreHereComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreYouAreHereComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreYouAreHereComponent, selectors: [["explore-you-are-here"]], decls: 2, vars: 0, consts: [[1, "bg-info/30", "absolute", "inset-0", "animate-ping", "rounded-full", "motion-reduce:hidden"], [1, "bg-info", "absolute", "inset-1", "rounded-full", "ring-2", "ring-white"]], template: function ExploreYouAreHereComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "span", 0)(1, "span", 1);
      }
    }, styles: ["\n[_nghost-%COMP%] {\n  position: relative;\n  display: block;\n  width: 1.5rem;\n  height: 1.5rem;\n  pointer-events: none;\n}\n/*# sourceMappingURL=explore-route-features.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreYouAreHereComponent, [{
    type: Component,
    args: [{ selector: "explore-you-are-here", template: `
        <span
            class="bg-info/30 absolute inset-0 animate-ping rounded-full motion-reduce:hidden"
        ></span>
        <span
            class="bg-info absolute inset-1 rounded-full ring-2 ring-white"
        ></span>
    `, styles: ["/* angular:styles/component:css;635f1f4f957bc48d58c298022a5994cb4fa8130bdcb5d21fe2456345d9e2baab;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-route-features.ts */\n:host {\n  position: relative;\n  display: block;\n  width: 1.5rem;\n  height: 1.5rem;\n  pointer-events: none;\n}\n/*# sourceMappingURL=explore-route-features.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreYouAreHereComponent, { className: "ExploreYouAreHereComponent", filePath: "libs/explore/src/lib/explore-route-features.ts", lineNumber: 77 });
})();

// libs/explore/src/lib/route-stack.ts
var TURN = 30 * Math.PI / 180;
var SQUASH = 0.5;
var LEVEL_GAP = 0.8;
var PAD = 0.04;
function routeStack(route, levels) {
  const { legs } = route;
  if (legs.length < 2)
    return null;
  const transfers = [];
  for (const transfer of route.transfers) {
    if (transfer.kind === "outdoor")
      return null;
    transfers.push(transfer);
  }
  const sizes = [];
  for (const leg of legs) {
    const size = levels.get(leg.level_id);
    if (!size || !leg.points.length)
      return null;
    sizes.push(size);
  }
  const offsets = [{ x: 0, y: 0 }];
  for (let i = 1; i < legs.length; i++) {
    const leave = legs[i - 1].points[legs[i - 1].points.length - 1];
    const arrive = legs[i].points[0];
    offsets.push({
      x: offsets[i - 1].x + leave.x * sizes[i - 1].width_m - arrive.x * sizes[i].width_m,
      y: offsets[i - 1].y + leave.y * sizes[i - 1].height_m - arrive.y * sizes[i].height_m
    });
  }
  const placed = legs.map((leg, i) => ({
    level_id: leg.level_id,
    size: sizes[i],
    offset: offsets[i],
    leg: i
  }));
  const on_route = new Set(legs.map((leg) => leg.level_id));
  for (let i = 0; i < legs.length - 1 && i < transfers.length; i++) {
    const transfer = transfers[i];
    const low = Math.min(sizes[i].floor, sizes[i + 1].floor);
    const high = Math.max(sizes[i].floor, sizes[i + 1].floor);
    if (high - low < 2)
      continue;
    const leave = legs[i].points[legs[i].points.length - 1];
    const at = {
      x: offsets[i].x + leave.x * sizes[i].width_m,
      y: offsets[i].y + leave.y * sizes[i].height_m
    };
    for (const [level_id, size] of levels) {
      if (size.floor <= low || size.floor >= high)
        continue;
      if (on_route.has(level_id))
        continue;
      const point = size.points?.find((p) => p.kind === transfer.kind && p.name === transfer.name);
      if (!point)
        continue;
      on_route.add(level_id);
      placed.push({
        level_id,
        size,
        offset: {
          x: at.x - point.x * size.width_m,
          y: at.y - point.y * size.height_m
        },
        leg: null
      });
    }
  }
  const cos = Math.cos(TURN);
  const sin = Math.sin(TURN);
  const tallest = Math.max(...placed.map(({ size }) => SQUASH * (size.width_m * sin + size.height_m * cos)));
  const floors = [...new Set(placed.map(({ size }) => size.floor))].sort((a, b) => a - b);
  const matrixOf = ({ size, offset }) => {
    const { x, y } = offset;
    const lift = floors.indexOf(size.floor) * tallest * LEVEL_GAP;
    return [
      size.width_m * cos,
      SQUASH * size.width_m * sin,
      -size.height_m * sin,
      SQUASH * size.height_m * cos,
      x * cos - y * sin,
      SQUASH * (x * sin + y * cos) - lift
    ];
  };
  const matrices = placed.map(matrixOf);
  const all = [];
  const plates = placed.map((item, i) => {
    const m = matrices[i];
    const corners = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 }
    ].map((p) => apply(m, p));
    all.push(...corners);
    const points = item.leg === null ? [] : legs[item.leg].points;
    return {
      leg: item.leg,
      level_id: item.level_id,
      matrix: m,
      outline: corners.map((p) => `${round2(p.x)},${round2(p.y)}`).join(" "),
      line: points.map((p, j) => {
        const at = apply(m, p);
        return `${j ? "L" : "M"}${round2(at.x)} ${round2(at.y)}`;
      }).join(" "),
      corner: corners.reduce((a, b) => b.x < a.x ? b : a)
    };
  });
  const links = transfers.slice(0, legs.length - 1).map((transfer, i) => {
    const leave = legs[i].points[legs[i].points.length - 1];
    return {
      from: apply(matrices[i], leave),
      to: apply(matrices[i + 1], legs[i + 1].points[0]),
      transfer
    };
  });
  const min_x = Math.min(...all.map((p) => p.x));
  const max_x = Math.max(...all.map((p) => p.x));
  const min_y = Math.min(...all.map((p) => p.y));
  const max_y = Math.max(...all.map((p) => p.y));
  const pad = Math.max(max_x - min_x, max_y - min_y) * PAD;
  const first = legs[0].points[0];
  const last_leg = legs[legs.length - 1];
  return {
    plates: plates.map((plate, i) => ({ plate, floor: placed[i].size.floor })).sort((a, b) => a.floor - b.floor).map(({ plate }) => plate),
    links,
    start: apply(matrices[0], first),
    // Levels passed come after the legs in `matrices`
    end: apply(matrices[legs.length - 1], last_leg.points[last_leg.points.length - 1]),
    view: {
      x: min_x - pad,
      y: min_y - pad,
      w: max_x - min_x + pad * 2,
      h: max_y - min_y + pad * 2
    }
  };
}
function apply(m, p) {
  return {
    x: m[0] * p.x + m[2] * p.y + m[4],
    y: m[1] * p.x + m[3] * p.y + m[5]
  };
}
function round2(value) {
  return Math.round(value * 1e3) / 1e3;
}

// libs/explore/src/lib/explore-wayfinding.service.ts
var WAYFINDING_MAP_BOUNDS = new InjectionToken("WAYFINDING_MAP_BOUNDS", {
  providedIn: "root",
  factory: () => (url) => getMapDetails(url).then((details) => details.element_bounds)
});
var WAYFINDING_WALKWAYS = new InjectionToken("WAYFINDING_WALKWAYS", {
  providedIn: "root",
  factory: () => loadWalkways
});
var WALKWAY_MARGIN_M = 250;
var WALKWAY_WAIT_MS = 5e3;
function locateTarget(value) {
  const parts = value.split(",");
  const [x, y] = parts.map((part) => part.trim() ? Number(part) : NaN);
  return parts.length === 2 && Number.isFinite(x) && Number.isFinite(y) ? { x, y } : value;
}
var WALK_M_PER_MIN = 72;
var ARROW_SPACING_M = 5;
var MAX_ARROWS = 150;
var EVACUATION_EXITS = 3;
var FURTHER_EXIT_OPACITY = 0.45;
var ExploreWayfindingService = class _ExploreWayfindingService {
  constructor() {
    this._org = inject(OrganisationService);
    this._state = inject(ExploreStateService);
    this._spaces = inject(SpacesService);
    this._map_bounds = inject(WAYFINDING_MAP_BOUNDS);
    this._walkways = inject(WAYFINDING_WALKWAYS);
    this._levels = signal(
      /* @__PURE__ */ new Map(),
      ...ngDevMode ? [{ debugName: "_levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._end = signal(
      null,
      ...ngDevMode ? [{ debugName: "_end" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._start = null;
    this._grids = /* @__PURE__ */ new Map();
    this._network = null;
    this._request = 0;
    this._abort = new AbortController();
    this.enabled = settingSignal("explore.wayfinding", false);
    this.status = signal(
      "idle",
      ...ngDevMode ? [{ debugName: "status" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.variant = signal(
      "route",
      ...ngDevMode ? [{ debugName: "variant" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.destination = signal(
      "",
      ...ngDevMode ? [{ debugName: "destination" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.route = signal(
      null,
      ...ngDevMode ? [{ debugName: "route" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.further_exits = signal(
      [],
      ...ngDevMode ? [{ debugName: "further_exits" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.steps = signal(
      [],
      ...ngDevMode ? [{ debugName: "steps" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active = computed(
      () => this.status() !== "idle",
      ...ngDevMode ? [{ debugName: "active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.stack = computed(
      () => {
        const route = this.route();
        return route ? routeStack(route, this._levels()) : null;
      },
      ...ngDevMode ? [{ debugName: "stack" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.overview = signal(
      false,
      ...ngDevMode ? [{ debugName: "overview" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.outdoor = signal(
      false,
      ...ngDevMode ? [{ debugName: "outdoor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_covered = computed(
      () => this.overview() || this.outdoor(),
      ...ngDevMode ? [{ debugName: "map_covered" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.outdoor_view = computed(
      () => {
        const route = this.route();
        const walk = route?.transfers.find((item) => item.kind === "outdoor");
        if (!route || !walk)
          return null;
        const levels = this._levels();
        const color = "var(--secondary, #2563eb)";
        const ids = [walk.from_level_id, walk.to_level_id];
        const overlays = [];
        const lines = [];
        for (const id of ids) {
          const data = levels.get(id);
          const url = this.levelMap(id);
          if (!data?.geo || !url)
            continue;
          const geo = data.geo;
          overlays.push({
            id: `level-${id}`,
            map_url: url,
            corners: mapCorners(data, geo)
          });
          for (const leg of route.legs) {
            if (leg.level_id !== id)
              continue;
            lines.push({
              points: leg.points.map((p) => mapToGeo(p, data, geo)),
              color
            });
          }
        }
        lines.push({ points: walk.path, color, dashed: true });
        return { overlays, lines };
      },
      ...ngDevMode ? [{ debugName: "outdoor_view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = computed(
      () => {
        const level_id = this._state.level()?.id;
        const color = this.variant() === "evacuation" ? "var(--error, #dc2626)" : "var(--secondary, #2563eb)";
        const legs = (route) => (route?.legs || []).filter((leg) => leg.level_id === level_id);
        return [
          ...this.further_exits().flatMap(legs).map((leg) => ({
            points: leg.points,
            color,
            opacity: FURTHER_EXIT_OPACITY
          })),
          ...legs(this.route()).map((leg) => ({ points: leg.points, color }))
        ];
      },
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.picking = computed(
      () => this.status() === "picking",
      ...ngDevMode ? [{ debugName: "picking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._points = signal(
      /* @__PURE__ */ new Map(),
      ...ngDevMode ? [{ debugName: "_points" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.start_points = computed(
      () => this._points().get(this._state.level()?.id || "") || [],
      ...ngDevMode ? [{ debugName: "start_points" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.summary = computed(
      () => {
        const route = this.route();
        if (!route)
          return "";
        const metres = Math.max(1, Math.round(route.distance_m));
        return i18n("EXPLORE.WAYFINDING_SUMMARY", {
          distance: i18n("EXPLORE.WAYFINDING_METRES", { count: metres }),
          minutes: Math.max(1, Math.round(metres / WALK_M_PER_MIN))
        });
      },
      ...ngDevMode ? [{ debugName: "summary" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pick_actions = [
      {
        id: "*",
        action: "click",
        // The map viewers pass the map position as the first argument
        callback: (event, point) => this.pick(point ?? event)
      }
    ];
    this._features = computed(
      () => {
        const level_id = this._state.level()?.id;
        const route = this.route();
        const variant = this.variant();
        const features = [];
        if (!level_id)
          return features;
        const start = this.status() === "ready" ? this._start : null;
        if (start?.level_id === level_id) {
          features.push({
            track_id: "wayfinding-start",
            location: start.position,
            content: ExploreYouAreHereComponent,
            z_index: 98,
            data: {}
          });
        }
        const last = route?.legs[route.legs.length - 1];
        const end = last ? {
          level_id: last.level_id,
          position: last.points[last.points.length - 1]
        } : this._end();
        if (end?.level_id === level_id) {
          features.push({
            track_id: "wayfinding-end",
            location: end.position,
            content: MapPinComponent,
            z_index: 99,
            data: { message: route?.end_point?.name || this.destination() }
          });
        }
        const lines = (route?.legs || []).filter((leg) => leg.level_id === level_id).map((leg) => leg.points);
        if (!lines.length)
          return features;
        const size = this._levels().get(level_id) || {
          width_m: 1,
          height_m: 1
        };
        routeArrows(lines, size, ARROW_SPACING_M).forEach((arrow, index) => features.push({
          track_id: `wayfinding-arrow-${index}`,
          location: { x: arrow.x, y: arrow.y },
          heading: arrow.heading,
          content: ExploreRouteArrowComponent,
          z_index: 97,
          data: { variant }
        }));
        return features;
      },
      ...ngDevMode ? [{ debugName: "_features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const features = this._features();
      untracked(() => this._state.setFeatures("_wayfinding", features));
    });
  }
  /** Level of a kiosk, set on its setup screen */
  get kiosk_level() {
    return localStorage.getItem("KIOSK.level") || "";
  }
  /** Show directions from where the user is to a place */
  async directionsTo(target) {
    const request = this._reset("route");
    this.destination.set(target.name);
    this.status.set("locating");
    const [end, start] = await Promise.all([
      this._resolve(target.level_id, target.location),
      this._findStart()
    ]);
    if (request !== this._request)
      return;
    if (!end)
      return this.status.set("unavailable");
    this._end.set(end);
    if (!start)
      return this._startPicking(request);
    await this._routeFrom(start, request);
  }
  /** Show the route from the kiosk to the nearest fire exit */
  async evacuate() {
    const request = this._reset("evacuation");
    this.destination.set(i18n("EXPLORE.WAYFINDING_NEAREST_FIRE_EXIT"));
    this.status.set("locating");
    const start = await this._kioskStart();
    if (request !== this._request)
      return;
    if (!start)
      return this._startPicking(request);
    await this._routeFrom(start, request);
  }
  /** Set where the user is, from a tap on the map, and find the route */
  async pick(position) {
    const level = this._state.level();
    if (!this.picking() || !level || !position)
      return;
    const request = this._nextRequest();
    await this._routeFrom({ level_id: level.id, position }, request);
  }
  /** Let the user tap a new start on the map */
  changeStart() {
    if (!this.active())
      return;
    const request = this._nextRequest();
    this.route.set(null);
    this.further_exits.set([]);
    this.steps.set([]);
    this.overview.set(false);
    this.outdoor.set(false);
    void this._startPicking(request);
  }
  /** Remove the directions from the map */
  clear() {
    this._reset("route");
  }
  /**
   * Close the directions, and show the level of the place they went to.
   * The map shows the start level during a route, so without this the
   * place can stay on a level that is not on show.
   */
  close() {
    const end = this.variant() === "route" ? this._end() : null;
    this.clear();
    if (end && end.level_id !== this._state.level()?.id) {
      this.showLevel(end.level_id);
    }
  }
  /**
   * Show a level on the map, in place of the overview or outdoor map. A
   * level of another building makes that building active.
   */
  showLevel(level_id) {
    const level = this._org.levelWithID([level_id]);
    if (!level)
      return;
    if (level.parent_id && level.parent_id !== this._org.building?.id) {
      const building = this._org.buildings.find((item) => item.id === level.parent_id);
      if (building)
        this._org.building = building;
    }
    this._state.setLevel(level_id);
    this.overview.set(false);
    this.outdoor.set(false);
  }
  /** Show the outdoor map of a route between buildings, or the level map */
  showOutdoor(show) {
    this.outdoor.set(show && !!this.outdoor_view());
    if (show)
      this.overview.set(false);
  }
  /** Wait for the user to pick a start, and load the points to pick from */
  async _startPicking(request) {
    this.status.set("picking");
    const building_id = this._state.level()?.parent_id;
    const [building] = building_id ? await this._buildings([building_id]).catch(() => [null]) : [null];
    if (request !== this._request || !building)
      return;
    this._points.set(new Map(building.levels.map((level) => [
      level.id,
      level.data.points.filter((point) => point.name)
    ])));
  }
  _reset(variant) {
    this._end.set(null);
    this._start = null;
    this.variant.set(variant);
    this.destination.set("");
    this.route.set(null);
    this.further_exits.set([]);
    this.steps.set([]);
    this.overview.set(false);
    this.outdoor.set(false);
    this.status.set("idle");
    return this._nextRequest();
  }
  /** Start a new request: abort the requests of the one before */
  _nextRequest() {
    this._abort.abort();
    this._abort = new AbortController();
    return ++this._request;
  }
  async _routeFrom(start, request) {
    this._start = start;
    const end = this._end();
    const evacuation = this.variant() === "evacuation";
    const start_building = this._buildingOf(start.level_id);
    const end_building = end && !evacuation ? this._buildingOf(end.level_id) : "";
    const ids = [start_building, end_building].filter((id, i, all) => id && all.indexOf(id) === i);
    const buildings = start_building && ids.length ? await this._buildings(ids).catch(() => null) : null;
    if (request !== this._request)
      return;
    if (!buildings)
      return this.status.set("unavailable");
    const [building, other] = buildings;
    const network = other && withinWalk(building, other) ? await this._outdoorNetwork([building, other]) : null;
    if (request !== this._request)
      return;
    const [route, ...further] = evacuation ? building.evacuationRoutes(start, EVACUATION_EXITS) : !end ? [null] : other ? [campusRoute(building, start, other, end, {}, network)] : [building.route(start, end)];
    if (!route) {
      this.route.set(null);
      this.further_exits.set([]);
      this.steps.set([]);
      return this.status.set("no-route");
    }
    const levels = buildings.flatMap((item) => item.levels);
    this._levels.set(new Map(levels.map((item) => [item.id, item.data])));
    this.route.set(route);
    this.further_exits.set(further.filter((item) => item !== null));
    const points = this._pointLandmarks(route, levels);
    this.steps.set(this._stepViews(route, points));
    this.status.set("ready");
    this.showLevel(route.legs[0].level_id);
    const rooms = await this._roomLandmarks(route);
    if (request !== this._request || !rooms.length)
      return;
    this.steps.set(this._stepViews(route, [...points, ...rooms]));
  }
  _stepViews(route, landmarks) {
    const steps = routeDirections(route, this._levels(), landmarks);
    const texts = directionTexts(steps, (id) => this.levelName(id), route.end_point?.name || this.destination(), (id) => this.buildingName(id));
    return steps.map((step, i) => ({
      icon: directionIcon(step),
      text: texts[i],
      level_id: step.level_id,
      outdoor: step.kind === "transfer" && step.transfer.kind === "outdoor"
    }));
  }
  /**
   * URL of the map of a level. For the level on show, the map on show,
   * which stays until the level opens again, also when the level changes.
   */
  levelMap(id) {
    const shown = this._state.level();
    if (shown?.id === id)
      return shown.map_id || "";
    return this._org.levelWithID([id])?.map_id || "";
  }
  levelName(id) {
    const level = this._org.levelWithID([id]);
    return level?.display_name || level?.name || "";
  }
  /** Name of the building of a level */
  buildingName(level_id) {
    const id = this._buildingOf(level_id);
    const building = this._org.buildings.find((item) => item.id === id);
    return building?.display_name || building?.name || "";
  }
  _buildingOf(level_id) {
    return this._org.levelWithID([level_id])?.parent_id || "";
  }
  /**
   * Wayfinding data of buildings, in the order of the IDs, loaded for each
   * route so that changes saved in Concierge, such as a moved fire exit,
   * apply at once. A level is left out when its grid was made from another
   * map than the zone has now, or than the map on show, which an open kiosk
   * can still have. A level without a place on the earth gets the
   * location of its building, with the top of the map to the north.
   */
  async _buildings(building_ids) {
    const loaded = await Promise.all(building_ids.map(async (building_id) => {
      const building = this._org.buildings.find((item) => item.id === building_id);
      const centre = parseLatLng(building?.location);
      const geo = centre ? __spreadProps(__spreadValues({}, centre), { bearing: 0 }) : void 0;
      return (await loadBuildingNav(building_id, {
        signal: this._abort.signal
      })).filter((item) => fitsMap(item) && (!item.data.map_id || item.data.map_id === this.levelMap(item.id))).map((item) => __spreadProps(__spreadValues({}, item), {
        data: item.data.geo || !geo ? item.data : __spreadProps(__spreadValues({}, item.data), { geo })
      }));
    }));
    const grids = /* @__PURE__ */ new Map();
    for (const { id, data } of loaded.flat()) {
      const known = this._grids.get(id);
      const same = known && known.data.cells === data.cells && known.data.cols === data.cols && known.data.rows === data.rows && known.data.width_m === data.width_m && known.data.height_m === data.height_m;
      grids.set(id, {
        data,
        grid: same ? known.grid : NavGrid.fromData(data)
      });
    }
    this._grids = grids;
    return loaded.map((levels) => new NavBuilding(levels.map((item) => __spreadProps(__spreadValues({}, item), {
      grid: grids.get(item.id)?.grid ?? void 0
    }))));
  }
  /**
   * Walkways outside around buildings, joined into a network. Answers
   * `null` when the levels have no place on the earth, or the walkways do
   * not all load in `WALKWAY_WAIT_MS`. The last network that loaded is
   * kept for the next route between the same buildings.
   */
  _outdoorNetwork(buildings) {
    const corners = buildings.flatMap((building) => building.levels.flatMap(({ data }) => data.geo ? mapCorners(data, data.geo) : []));
    if (!corners.length)
      return Promise.resolve(null);
    const lats = corners.map((p) => p.lat);
    const lngs = corners.map((p) => p.lng);
    const north = Math.max(...lats);
    const south = Math.min(...lats);
    const d_lat = WALKWAY_MARGIN_M / 111195;
    const d_lng = d_lat / Math.cos((north + south) / 2 * Math.PI / 180);
    const round3 = (value) => Math.round(value * 1e4) / 1e4;
    const bounds = {
      west: round3(Math.min(...lngs) - d_lng),
      south: round3(south - d_lat),
      east: round3(Math.max(...lngs) + d_lng),
      north: round3(north + d_lat)
    };
    const key = JSON.stringify(bounds);
    if (this._network?.key === key)
      return this._network.network;
    let timer;
    const timeout = new Promise((resolve) => {
      timer = setTimeout(() => resolve(null), WALKWAY_WAIT_MS);
    });
    const abort = new AbortController();
    const network = Promise.race([
      this._walkways(bounds, abort.signal).then((walkways) => OutdoorNetwork.fromWalkways(walkways)),
      timeout
    ]).catch((error) => {
      console.warn("Walkways failed to load", error);
      return null;
    }).finally(() => {
      clearTimeout(timer);
      abort.abort();
    });
    this._network = { key, network };
    void network.then((result) => {
      if (!result && this._network?.network === network) {
        this._network = null;
      }
    });
    return network;
  }
  /** Position of a map element or point on a level */
  async _resolve(level_id, location2) {
    if (!level_id || !location2)
      return null;
    if (typeof location2 !== "string") {
      return { level_id, position: location2 };
    }
    const map = this.levelMap(level_id);
    if (!map)
      return null;
    const all = await this._map_bounds(map).catch(() => null);
    const bounds = all?.get(location2);
    if (!bounds)
      return null;
    return {
      level_id,
      position: {
        x: bounds.x + bounds.w / 2,
        y: bounds.y + bounds.h / 2
      }
    };
  }
  /** Where the user is: the kiosk, or what the location service knows */
  async _findStart() {
    if (this.kiosk_level)
      return this._kioskStart();
    return this._locateUser().catch(() => null);
  }
  /** Position of the kiosk, from the location picked on its setup screen */
  _kioskStart() {
    const location2 = localStorage.getItem("KIOSK.location") || "";
    return this._resolve(this.kiosk_level, location2);
  }
  /**
   * Position of the current user from the location service: a desk, a room
   * or a WiFi position, in the order of the service's priority.
   */
  async _locateUser() {
    const mod = this._org.module("location_services", "LocationServices");
    const user = currentUser();
    if (!mod || !user?.email)
      return null;
    const binding = this._org.binding("location_services");
    const priority = typeof binding === "object" && binding?.priority || [];
    const rank = (type) => priority.includes(type) ? priority.indexOf(type) : priority.length;
    const results = await mod.execute("locate_user", [
      user.email,
      user.username || user.id
    ]);
    const locations = (results || []).map((item) => new MapLocation(item)).sort((a, b) => rank(a.type) - rank(b.type));
    for (const item of locations) {
      const level = this._org.levelWithID([item.level]);
      if (!level)
        continue;
      const start = await this._resolve(level.id, typeof item.position === "string" ? item.position : wirelessPosition(item));
      if (start)
        return start;
    }
    return null;
  }
  /** Exits, lifts and stairs along a route to mention in the directions */
  _pointLandmarks(route, levels) {
    const level_ids = new Set(route.legs.map((leg) => leg.level_id));
    return levels.filter((level) => level_ids.has(level.id)).flatMap((level) => level.data.points.map((point) => ({
      level_id: level.id,
      name: point.name,
      x: point.x,
      y: point.y
    })));
  }
  /** Rooms along a route to mention in the directions */
  async _roomLandmarks(route) {
    const level_ids = [...new Set(route.legs.map((leg) => leg.level_id))];
    const landmarks = [];
    for (const level_id of level_ids) {
      const map = this.levelMap(level_id);
      const all = map ? await this._map_bounds(map).catch(() => null) : null;
      if (!all)
        continue;
      for (const space of this._spaces.space_list) {
        if (!space.map_id || !space.zones?.includes(level_id))
          continue;
        const bounds = all.get(space.map_id);
        if (!bounds)
          continue;
        landmarks.push({
          level_id,
          name: space.display_name || space.name,
          x: bounds.x + bounds.w / 2,
          y: bounds.y + bounds.h / 2
        });
      }
    }
    return landmarks;
  }
  static {
    this.\u0275fac = function ExploreWayfindingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreWayfindingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreWayfindingService, factory: _ExploreWayfindingService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreWayfindingService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();
function wirelessPosition(location2) {
  const position = location2.position;
  const from = location2.coordinates_from || "";
  return {
    x: from.includes("right") ? 1 - position.x : position.x,
    y: from.includes("bottom") ? 1 - position.y : position.y
  };
}
function routeArrows(lines, size, spacing_m) {
  const arrows = [];
  const metres = (a, b) => Math.hypot((b.x - a.x) * size.width_m, (b.y - a.y) * size.height_m);
  let total = 0;
  for (const line of lines) {
    for (let i = 1; i < line.length; i++)
      total += metres(line[i - 1], line[i]);
  }
  const spacing = Math.max(spacing_m, total / MAX_ARROWS);
  for (const line of lines) {
    let carry = spacing / 2;
    for (let i = 1; i < line.length && arrows.length < MAX_ARROWS; i++) {
      const a = line[i - 1];
      const b = line[i];
      const length = metres(a, b);
      const heading = Math.atan2((b.x - a.x) * size.width_m, (a.y - b.y) * size.height_m) * 180 / Math.PI;
      let at = carry;
      for (; at < length && arrows.length < MAX_ARROWS; at += spacing) {
        const t = at / length;
        arrows.push({
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
          heading
        });
      }
      carry = at - length;
    }
  }
  return arrows;
}

// libs/explore/src/lib/explore-directions.component.ts
var _forTrack04 = ($index, $item) => $item.id;
function ExploreDirectionsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("opacity-80", ctx_r0.wayfinding.variant() !== "evacuation");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.wayfinding.summary(), " ");
  }
}
function ExploreDirectionsComponent_Case_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "EXPLORE.WAYFINDING_LOCATING"), " ");
  }
}
function ExploreDirectionsComponent_Case_15_Conditional_6_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r3 = ctx.$implicit;
    \u0275\u0275property("value", point_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r3.name);
  }
}
function ExploreDirectionsComponent_Case_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "label", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 17)(5, "app-select", 18);
    \u0275\u0275listener("selectionChange", function ExploreDirectionsComponent_Case_15_Conditional_6_Template_app_select_selectionChange_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.startFrom($event.value));
    });
    \u0275\u0275repeaterCreate(6, ExploreDirectionsComponent_Case_15_Conditional_6_For_7_Template, 2, 2, "app-option", 19, _forTrack04);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "EXPLORE.WAYFINDING_START_FROM"));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.wayfinding.start_points());
  }
}
function ExploreDirectionsComponent_Case_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12)(1, "icon", 13);
    \u0275\u0275text(2, "touch_app");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 14);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, ExploreDirectionsComponent_Case_15_Conditional_6_Template, 8, 3, "div", 15);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "EXPLORE.WAYFINDING_PICK_START"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.wayfinding.start_points().length ? 6 : -1);
  }
}
function ExploreDirectionsComponent_Case_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "EXPLORE.WAYFINDING_NO_ROUTE"), " ");
  }
}
function ExploreDirectionsComponent_Case_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "EXPLORE.WAYFINDING_UNAVAILABLE"), " ");
  }
}
function ExploreDirectionsComponent_Case_18_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 24);
    \u0275\u0275text(1, "visibility");
    \u0275\u0275elementEnd();
  }
}
function ExploreDirectionsComponent_Case_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function ExploreDirectionsComponent_Case_18_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleOverview());
    });
    \u0275\u0275elementStart(1, "icon", 22);
    \u0275\u0275text(2, "stacks");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 23);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, ExploreDirectionsComponent_Case_18_Conditional_0_Conditional_6_Template, 2, 0, "icon", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-pressed", ctx_r0.wayfinding.overview());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, "EXPLORE.WAYFINDING_OVERVIEW"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.wayfinding.overview() ? 6 : -1);
  }
}
function ExploreDirectionsComponent_Case_18_For_3_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 24);
    \u0275\u0275text(1, "visibility");
    \u0275\u0275elementEnd();
  }
}
function ExploreDirectionsComponent_Case_18_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function ExploreDirectionsComponent_Case_18_For_3_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.wayfinding.showOutdoor(true));
    });
    \u0275\u0275elementStart(1, "icon", 30);
    \u0275\u0275text(2, "map");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, ExploreDirectionsComponent_Case_18_For_3_Conditional_0_Conditional_5_Template, 2, 0, "icon", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-pressed", ctx_r0.wayfinding.outdoor());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(group_r6.level_name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.wayfinding.outdoor() ? 5 : -1);
  }
}
function ExploreDirectionsComponent_Case_18_For_3_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 24);
    \u0275\u0275text(1, "visibility");
    \u0275\u0275elementEnd();
  }
}
function ExploreDirectionsComponent_Case_18_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function ExploreDirectionsComponent_Case_18_For_3_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const group_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.showLevel(group_r6.level_id));
    });
    \u0275\u0275elementStart(1, "icon", 30);
    \u0275\u0275text(2, "layers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, ExploreDirectionsComponent_Case_18_For_3_Conditional_1_Conditional_5_Template, 2, 0, "icon", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-pressed", group_r6.level_id === ctx_r0.level_id() && !ctx_r0.wayfinding.outdoor());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(group_r6.level_name);
    \u0275\u0275advance();
    \u0275\u0275conditional(group_r6.level_id === ctx_r0.level_id() && !ctx_r0.wayfinding.overview() && !ctx_r0.wayfinding.outdoor() ? 5 : -1);
  }
}
function ExploreDirectionsComponent_Case_18_For_3_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 28)(1, "icon", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r8.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r8.text);
  }
}
function ExploreDirectionsComponent_Case_18_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExploreDirectionsComponent_Case_18_For_3_Conditional_0_Template, 6, 3, "button", 25)(1, ExploreDirectionsComponent_Case_18_For_3_Conditional_1_Template, 6, 3, "button", 26);
    \u0275\u0275elementStart(2, "ol", 27);
    \u0275\u0275repeaterCreate(3, ExploreDirectionsComponent_Case_18_For_3_For_4_Template, 5, 2, "li", 28, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r6 = ctx.$implicit;
    \u0275\u0275conditional(group_r6.outdoor ? 0 : 1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(group_r6.steps);
  }
}
function ExploreDirectionsComponent_Case_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExploreDirectionsComponent_Case_18_Conditional_0_Template, 7, 5, "button", 20);
    \u0275\u0275elementStart(1, "div");
    \u0275\u0275repeaterCreate(2, ExploreDirectionsComponent_Case_18_For_3_Template, 5, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.wayfinding.stack() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.wayfinding.overview() ? "max-md:hidden" : "");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.groups());
  }
}
function ExploreDirectionsComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 10)(1, "button", 34);
    \u0275\u0275listener("click", function ExploreDirectionsComponent_Conditional_19_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.changeStart());
    });
    \u0275\u0275elementStart(2, "div", 35)(3, "icon");
    \u0275\u0275text(4, "my_location");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 1, "EXPLORE.WAYFINDING_CHANGE_START"), " ");
  }
}
var ExploreDirectionsComponent = class _ExploreDirectionsComponent {
  constructor() {
    this._state = inject(ExploreStateService);
    this._host = inject(ElementRef);
    this._injector = inject(Injector);
    this.wayfinding = inject(ExploreWayfindingService);
    this.level_id = computed(
      () => this._state.level()?.id || "",
      ...ngDevMode ? [{ debugName: "level_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.groups = computed(
      () => {
        const groups = [];
        const steps = this.wayfinding.steps();
        const campus = steps.some((step) => step.outdoor);
        for (const step of steps) {
          let group = groups[groups.length - 1];
          if (group?.level_id !== step.level_id || group.outdoor !== step.outdoor) {
            const level = this.wayfinding.levelName(step.level_id);
            const building = campus ? this.wayfinding.buildingName(step.level_id) : "";
            group = {
              level_id: step.level_id,
              outdoor: step.outdoor,
              level_name: step.outdoor ? i18n("EXPLORE.WAYFINDING_OUTSIDE") : building ? `${building} \xB7 ${level}` : level,
              steps: []
            };
            groups.push(group);
          }
          group.steps.push(step);
        }
        return groups;
      },
      ...ngDevMode ? [{ debugName: "groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_change_start = computed(
      () => ["ready", "no-route"].includes(this.wayfinding.status()),
      ...ngDevMode ? [{ debugName: "can_change_start" }] : (
        /* istanbul ignore next */
        []
      )
    );
    afterNextRender(() => this._focus());
  }
  _focus() {
    this._host.nativeElement.querySelector("section")?.focus();
  }
  /**
   * Ask for a new start. The button goes, so focus moves to the panel,
   * after the overview, which can close too, gives focus back.
   */
  changeStart() {
    this.wayfinding.changeStart();
    afterNextRender(() => this._focus(), { injector: this._injector });
  }
  /**
   * Start the route from a point picked in the list. The list goes when
   * the route shows, so focus moves to the panel.
   */
  async startFrom(point) {
    await this.wayfinding.pick({ x: point.x, y: point.y });
    afterNextRender(() => this._focus(), { injector: this._injector });
  }
  /** Show a level on the map, in place of the overview or outdoor map */
  showLevel(level_id) {
    this.wayfinding.showLevel(level_id);
  }
  toggleOverview() {
    this.wayfinding.overview.set(!this.wayfinding.overview());
    this.wayfinding.outdoor.set(false);
  }
  static {
    this.\u0275fac = function ExploreDirectionsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreDirectionsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreDirectionsComponent, selectors: [["explore-directions"]], decls: 20, vars: 15, consts: [["tabindex", "-1", 1, "border-base-300", "bg-base-100", "flex", "max-h-full", "w-full", "flex-col", "overflow-hidden", "rounded-lg", "border", "shadow-xl", "outline-none", "md:w-80"], [1, "flex", "items-start", "gap-2", "p-3"], [1, "mt-0.5", "flex-none", "text-2xl"], [1, "min-w-0", "flex-1"], [1, "truncate", "font-medium"], ["summary", "", 1, "text-sm", 3, "opacity-80"], ["icon", "", "ripple", "", "close", "", 1, "flex-none", 3, "click"], ["aria-live", "polite", 1, "border-base-300", "min-h-0", "flex-1", "overflow-y-auto", "border-t", "text-sm"], [1, "p-3", "opacity-70"], [1, "p-3"], [1, "border-base-300", "border-t", "p-2"], ["summary", "", 1, "text-sm"], ["picking", "", 1, "flex", "items-start", "gap-2", "p-3"], [1, "text-info", "text-xl"], [1, "pt-0.5"], [1, "px-3", "pb-3"], ["id", "wayfinding-start-from", 1, "mb-1", "block"], [1, "no-subscript"], ["start-from", "", "aria-labelledby", "wayfinding-start-from", 3, "selectionChange"], [3, "value"], ["overview", "", "type", "button", 1, "border-base-300", "hover:bg-base-200", "flex", "w-full", "items-center", "gap-2", "border-b", "px-3", "py-2", "text-left", "font-medium"], ["overview", "", "type", "button", 1, "border-base-300", "hover:bg-base-200", "flex", "w-full", "items-center", "gap-2", "border-b", "px-3", "py-2", "text-left", "font-medium", 3, "click"], [1, "text-lg"], [1, "flex-1"], [1, "text-info", "text-base"], ["outdoor", "", "type", "button", 1, "bg-base-200", "hover:bg-base-300", "flex", "w-full", "items-center", "gap-2", "px-3", "py-1.5", "text-left", "text-xs", "font-medium"], ["level", "", "type", "button", 1, "bg-base-200", "hover:bg-base-300", "flex", "w-full", "items-center", "gap-2", "px-3", "py-1.5", "text-left", "text-xs", "font-medium"], [1, "flex", "flex-col"], [1, "flex", "items-start", "gap-2", "px-3", "py-2"], ["outdoor", "", "type", "button", 1, "bg-base-200", "hover:bg-base-300", "flex", "w-full", "items-center", "gap-2", "px-3", "py-1.5", "text-left", "text-xs", "font-medium", 3, "click"], [1, "text-base"], [1, "flex-1", "truncate"], ["level", "", "type", "button", 1, "bg-base-200", "hover:bg-base-300", "flex", "w-full", "items-center", "gap-2", "px-3", "py-1.5", "text-left", "text-xs", "font-medium", 3, "click"], [1, "text-lg", "opacity-70"], ["btn", "", "ripple", "", "change-start", "", 1, "clear", "w-full", 3, "click"], [1, "flex", "items-center", "justify-center", "gap-2"]], template: function ExploreDirectionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275elementStart(2, "header", 1)(3, "icon", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3)(6, "h2", 4);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, ExploreDirectionsComponent_Conditional_8_Template, 2, 3, "p", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "button", 6);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275listener("click", function ExploreDirectionsComponent_Template_button_click_9_listener() {
          return ctx.wayfinding.close();
        });
        \u0275\u0275elementStart(11, "icon");
        \u0275\u0275text(12, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "div", 7);
        \u0275\u0275conditionalCreate(14, ExploreDirectionsComponent_Case_14_Template, 3, 3, "p", 8)(15, ExploreDirectionsComponent_Case_15_Template, 7, 4)(16, ExploreDirectionsComponent_Case_16_Template, 3, 3, "p", 9)(17, ExploreDirectionsComponent_Case_17_Template, 3, 3, "p", 9)(18, ExploreDirectionsComponent_Case_18_Template, 4, 3);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(19, ExploreDirectionsComponent_Conditional_19_Template, 7, 3, "footer", 10);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_7_0;
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 11, "EXPLORE.WAYFINDING_DIRECTIONS"));
        \u0275\u0275advance(2);
        \u0275\u0275classProp("bg-error", ctx.wayfinding.variant() === "evacuation")("text-error-content", ctx.wayfinding.variant() === "evacuation");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.wayfinding.variant() === "evacuation" ? "emergency" : "directions");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.wayfinding.destination(), " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.wayfinding.summary() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 13, "COMMON.CLOSE"));
        \u0275\u0275advance(5);
        \u0275\u0275conditional((tmp_7_0 = ctx.wayfinding.status()) === "locating" ? 14 : tmp_7_0 === "picking" ? 15 : tmp_7_0 === "no-route" ? 16 : tmp_7_0 === "unavailable" ? 17 : tmp_7_0 === "ready" ? 18 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.can_change_start() ? 19 : -1);
      }
    }, dependencies: [
      FormFieldComponent,
      IconComponent,
      OptionComponent,
      SelectComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  min-height: 0;\n}\n/*# sourceMappingURL=explore-directions.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreDirectionsComponent, [{
    type: Component,
    args: [{ selector: "explore-directions", template: `
        <section
            tabindex="-1"
            class="border-base-300 bg-base-100 flex max-h-full w-full flex-col overflow-hidden rounded-lg border shadow-xl outline-none md:w-80"
            [attr.aria-label]="'EXPLORE.WAYFINDING_DIRECTIONS' | translate"
        >
            <header
                class="flex items-start gap-2 p-3"
                [class.bg-error]="wayfinding.variant() === 'evacuation'"
                [class.text-error-content]="
                    wayfinding.variant() === 'evacuation'
                "
            >
                <icon class="mt-0.5 flex-none text-2xl">{{
                    wayfinding.variant() === 'evacuation'
                        ? 'emergency'
                        : 'directions'
                }}</icon>
                <div class="min-w-0 flex-1">
                    <h2 class="truncate font-medium">
                        {{ wayfinding.destination() }}
                    </h2>
                    @if (wayfinding.summary()) {
                        <!-- Full strength on the evacuation colour, for contrast -->
                        <p
                            summary
                            class="text-sm"
                            [class.opacity-80]="
                                wayfinding.variant() !== 'evacuation'
                            "
                        >
                            {{ wayfinding.summary() }}
                        </p>
                    }
                </div>
                <button
                    icon
                    ripple
                    close
                    class="flex-none"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    (click)="wayfinding.close()"
                >
                    <icon>close</icon>
                </button>
            </header>
            <div
                class="border-base-300 min-h-0 flex-1 overflow-y-auto border-t text-sm"
                aria-live="polite"
            >
                @switch (wayfinding.status()) {
                    @case ('locating') {
                        <p class="p-3 opacity-70">
                            {{ 'EXPLORE.WAYFINDING_LOCATING' | translate }}
                        </p>
                    }
                    @case ('picking') {
                        <p picking class="flex items-start gap-2 p-3">
                            <icon class="text-info text-xl">touch_app</icon>
                            <span class="pt-0.5">{{
                                'EXPLORE.WAYFINDING_PICK_START' | translate
                            }}</span>
                        </p>
                        <!-- Without a pointer, start from a point of the level -->
                        @if (wayfinding.start_points().length) {
                            <div class="px-3 pb-3">
                                <label
                                    id="wayfinding-start-from"
                                    class="mb-1 block"
                                    >{{
                                        'EXPLORE.WAYFINDING_START_FROM'
                                            | translate
                                    }}</label
                                >
                                <app-form-field class="no-subscript">
                                    <app-select
                                        start-from
                                        aria-labelledby="wayfinding-start-from"
                                        (selectionChange)="
                                            startFrom($event.value)
                                        "
                                    >
                                        @for (
                                            point of wayfinding.start_points();
                                            track point.id
                                        ) {
                                            <app-option [value]="point">{{
                                                point.name
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                        }
                    }
                    @case ('no-route') {
                        <p class="p-3">
                            {{ 'EXPLORE.WAYFINDING_NO_ROUTE' | translate }}
                        </p>
                    }
                    @case ('unavailable') {
                        <p class="p-3">
                            {{ 'EXPLORE.WAYFINDING_UNAVAILABLE' | translate }}
                        </p>
                    }
                    @case ('ready') {
                        @if (wayfinding.stack()) {
                            <button
                                overview
                                type="button"
                                class="border-base-300 hover:bg-base-200 flex w-full items-center gap-2 border-b px-3 py-2 text-left font-medium"
                                [attr.aria-pressed]="wayfinding.overview()"
                                (click)="toggleOverview()"
                            >
                                <icon class="text-lg">stacks</icon>
                                <span class="flex-1">{{
                                    'EXPLORE.WAYFINDING_OVERVIEW' | translate
                                }}</span>
                                @if (wayfinding.overview()) {
                                    <icon class="text-info text-base"
                                        >visibility</icon
                                    >
                                }
                            </button>
                        }
                        <!-- A small screen has no room for the steps beside the overview -->
                        <div
                            [class]="
                                wayfinding.overview() ? 'max-md:hidden' : ''
                            "
                        >
                            @for (group of groups(); track $index) {
                                @if (group.outdoor) {
                                    <button
                                        outdoor
                                        type="button"
                                        class="bg-base-200 hover:bg-base-300 flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium"
                                        [attr.aria-pressed]="
                                            wayfinding.outdoor()
                                        "
                                        (click)="wayfinding.showOutdoor(true)"
                                    >
                                        <icon class="text-base">map</icon>
                                        <span class="flex-1 truncate">{{
                                            group.level_name
                                        }}</span>
                                        @if (wayfinding.outdoor()) {
                                            <icon class="text-info text-base"
                                                >visibility</icon
                                            >
                                        }
                                    </button>
                                } @else {
                                    <button
                                        level
                                        type="button"
                                        class="bg-base-200 hover:bg-base-300 flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium"
                                        [attr.aria-pressed]="
                                            group.level_id === level_id() &&
                                            !wayfinding.outdoor()
                                        "
                                        (click)="showLevel(group.level_id)"
                                    >
                                        <icon class="text-base">layers</icon>
                                        <span class="flex-1 truncate">{{
                                            group.level_name
                                        }}</span>
                                        @if (
                                            group.level_id === level_id() &&
                                            !wayfinding.overview() &&
                                            !wayfinding.outdoor()
                                        ) {
                                            <icon class="text-info text-base"
                                                >visibility</icon
                                            >
                                        }
                                    </button>
                                }
                                <ol class="flex flex-col">
                                    @for (step of group.steps; track $index) {
                                        <li
                                            class="flex items-start gap-2 px-3 py-2"
                                        >
                                            <icon class="text-lg opacity-70">{{
                                                step.icon
                                            }}</icon>
                                            <span class="pt-0.5">{{
                                                step.text
                                            }}</span>
                                        </li>
                                    }
                                </ol>
                            }
                        </div>
                    }
                }
            </div>
            @if (can_change_start()) {
                <footer class="border-base-300 border-t p-2">
                    <button
                        btn
                        ripple
                        change-start
                        class="clear w-full"
                        (click)="changeStart()"
                    >
                        <div class="flex items-center justify-center gap-2">
                            <icon>my_location</icon>
                            {{ 'EXPLORE.WAYFINDING_CHANGE_START' | translate }}
                        </div>
                    </button>
                </footer>
            }
        </section>
    `, imports: [
      FormFieldComponent,
      IconComponent,
      OptionComponent,
      SelectComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;e7503aa02e97fc5c7d1c3c57bbbd608011e7be153a4ca4d98de08e30b36977d0;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-directions.component.ts */\n:host {\n  display: flex;\n  min-height: 0;\n}\n/*# sourceMappingURL=explore-directions.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreDirectionsComponent, { className: "ExploreDirectionsComponent", filePath: "libs/explore/src/lib/explore-directions.component.ts", lineNumber: 269 });
})();

// libs/components/src/lib/outdoor-map.component.ts
var _c010 = ["container"];
function OutdoorMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
var STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
var WORKER_PATH = "assets/maplibre/maplibre-gl-worker.mjs";
var OVERLAY_PX = 2048;
var MAX_OVERLAYS = 8;
var LINE_SOURCE = "outdoor-lines";
var LINE_LAYER = "outdoor-lines";
var DASHED_LAYER = "outdoor-lines-dashed";
var EDIT_SOURCE = "outdoor-edit";
var EDIT_FILL = "outdoor-edit-fill";
var EDIT_LINE = "outdoor-edit-line";
var EDIT_HANDLE = "outdoor-edit-handle";
var HANDLE_AT = { x: 0.5, y: -0.15 };
var OutdoorMapComponent = class _OutdoorMapComponent {
  constructor() {
    this.overlays = input(
      [],
      ...ngDevMode ? [{ debugName: "overlays" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = input(
      [],
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.padding = input(
      {
        top: 48,
        right: 48,
        bottom: 48,
        left: 48
      },
      ...ngDevMode ? [{ debugName: "padding" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fit = input(
      "always",
      ...ngDevMode ? [{ debugName: "fit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.edit = input(
      null,
      ...ngDevMode ? [{ debugName: "edit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.placementChange = output();
    this.failed = signal(
      false,
      ...ngDevMode ? [{ debugName: "failed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._container = viewChild.required(
      "container",
      ...ngDevMode ? [{ debugName: "_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._host = inject(ElementRef);
    this._map = signal(
      null,
      ...ngDevMode ? [{ debugName: "_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._shown = /* @__PURE__ */ new Map();
    this._overlay_change = 0;
    this._destroyed = false;
    this._instance = null;
    this._fitted = false;
    afterNextRender(() => void this._load());
    effect(() => {
      const map = this._map();
      const overlays = this.overlays();
      if (map)
        untracked(() => void this._syncOverlays(map, overlays));
    });
    effect(() => {
      const map = this._map();
      const lines = this.lines();
      if (map)
        untracked(() => this._syncLines(map, lines));
    });
    effect(() => {
      const map = this._map();
      const edit = this.edit();
      if (map)
        untracked(() => this._drawEdit(map, edit));
    });
    effect(() => {
      const map = this._map();
      const bounds = fitBounds(this.overlays(), this.lines());
      const padding = this.padding();
      const once = this.fit() === "once";
      if (!map || !bounds || once && this._fitted)
        return;
      this._fitted = true;
      untracked(() => map.fitBounds(bounds, { padding, maxZoom: 19, duration: 0 }));
    });
  }
  /** Centre of the view, or `null` before the map loads */
  centre() {
    const centre = this._map()?.getCenter();
    return centre ? { lat: centre.lat, lng: centre.lng } : null;
  }
  ngOnDestroy() {
    this._destroyed = true;
    this._instance?.remove();
    this._instance = null;
    this._map.set(null);
  }
  async _load() {
    const container = this._container().nativeElement;
    try {
      const lib = await import("./maplibre-gl-ZH3GQGDL.js");
      if (this._destroyed)
        return;
      lib.setWorkerUrl(new URL(WORKER_PATH, document.baseURI).href);
      const map = new lib.Map({
        container,
        style: STYLE_URL,
        attributionControl: { compact: false },
        center: [0, 0],
        zoom: 1
      });
      this._instance = map;
      let style_loaded = false;
      map.once("style.load", () => style_loaded = true);
      map.on("error", (event) => {
        console.error("Outdoor map error", event.error);
        if (this._map() || "tile" in event)
          return;
        if (style_loaded && !("sourceId" in event))
          return;
        this.failed.set(true);
      });
      map.on("load", () => {
        if (this._destroyed || this.failed())
          return;
        this._addLineLayers(map);
        this._addEditLayers(map);
        this._map.set(map);
      });
    } catch (error) {
      console.error("Outdoor map failed to load", error);
      this.failed.set(true);
    }
  }
  _addLineLayers(map) {
    map.addSource(LINE_SOURCE, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] }
    });
    const paint = {
      "line-color": ["get", "color"],
      "line-width": 5
    };
    const layout = { "line-cap": "round", "line-join": "round" };
    map.addLayer({
      id: LINE_LAYER,
      type: "line",
      source: LINE_SOURCE,
      filter: ["!", ["get", "dashed"]],
      paint,
      layout
    });
    map.addLayer({
      id: DASHED_LAYER,
      type: "line",
      source: LINE_SOURCE,
      filter: ["get", "dashed"],
      paint: __spreadProps(__spreadValues({}, paint), { "line-dasharray": [0.1, 2] }),
      layout
    });
  }
  _syncLines(map, lines) {
    map.getSource(LINE_SOURCE)?.setData({
      type: "FeatureCollection",
      features: lines.filter((line) => line.points.length > 1).map((line) => ({
        type: "Feature",
        properties: {
          color: cssColor(this._host.nativeElement, line.color),
          dashed: !!line.dashed
        },
        geometry: {
          type: "LineString",
          coordinates: line.points.map((p) => [p.lng, p.lat])
        }
      }))
    });
  }
  /** Add new floor plans and remove old ones. Plans draw below the lines. */
  async _syncOverlays(map, overlays) {
    const change = ++this._overlay_change;
    const wanted = new Map(overlays.slice(0, MAX_OVERLAYS).map((item) => [item.id, item]));
    for (const [id, url] of this._shown) {
      const item = wanted.get(id);
      if (item && item.map_url === url) {
        map.getSource(id)?.setCoordinates(lngLats(item.corners));
        continue;
      }
      if (map.getLayer(id))
        map.removeLayer(id);
      if (map.getSource(id))
        map.removeSource(id);
      this._shown.delete(id);
    }
    for (const item of wanted.values()) {
      if (this._shown.has(item.id))
        continue;
      const image = await drawPlan(item.map_url).catch(() => "");
      if (change !== this._overlay_change || this._destroyed)
        return;
      if (!image)
        continue;
      map.addSource(item.id, {
        type: "image",
        url: image,
        coordinates: lngLats(item.corners)
      });
      map.addLayer({
        id: item.id,
        type: "raster",
        source: item.id,
        paint: { "raster-opacity": 0.9 }
      }, LINE_LAYER);
      this._shown.set(item.id, item.map_url);
    }
  }
  _addEditLayers(map) {
    const color = cssColor(this._host.nativeElement, "var(--secondary, #2563eb)");
    map.addSource(EDIT_SOURCE, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] }
    });
    map.addLayer({
      id: EDIT_FILL,
      type: "fill",
      source: EDIT_SOURCE,
      filter: ["==", ["get", "kind"], "plan"],
      paint: { "fill-color": color, "fill-opacity": 0.08 }
    });
    map.addLayer({
      id: EDIT_LINE,
      type: "line",
      source: EDIT_SOURCE,
      filter: ["!=", ["get", "kind"], "handle"],
      paint: { "line-color": color, "line-width": 2 }
    });
    map.addLayer({
      id: EDIT_HANDLE,
      type: "circle",
      source: EDIT_SOURCE,
      filter: ["==", ["get", "kind"], "handle"],
      paint: {
        "circle-radius": 9,
        "circle-color": "#fff",
        "circle-stroke-color": color,
        "circle-stroke-width": 3
      }
    });
    const canvas = map.getCanvas();
    for (const [layer, cursor] of [
      [EDIT_FILL, "move"],
      [EDIT_HANDLE, "grab"]
    ]) {
      map.on("mouseenter", layer, () => canvas.style.cursor = cursor);
      map.on("mouseleave", layer, () => canvas.style.cursor = "");
    }
    map.getCanvasContainer().addEventListener("pointerdown", (event) => this._startDrag(map, event));
  }
  /** Outline and rotate handle of the plan of `edit`, at a place */
  _drawEdit(map, edit, placement = edit?.placement) {
    const source2 = map.getSource(EDIT_SOURCE);
    if (!source2)
      return;
    if (!edit || !placement) {
      source2.setData({ type: "FeatureCollection", features: [] });
      return;
    }
    const corners = mapCorners(edit.size, placement);
    const point = (p) => [p.lng, p.lat];
    const top = mapToGeo({ x: 0.5, y: 0 }, edit.size, placement);
    const handle = mapToGeo(HANDLE_AT, edit.size, placement);
    source2.setData({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { kind: "plan" },
          geometry: {
            type: "Polygon",
            coordinates: [[...corners, corners[0]].map(point)]
          }
        },
        {
          type: "Feature",
          properties: { kind: "stem" },
          geometry: {
            type: "LineString",
            coordinates: [point(top), point(handle)]
          }
        },
        {
          type: "Feature",
          properties: { kind: "handle" },
          geometry: { type: "Point", coordinates: point(handle) }
        }
      ]
    });
  }
  /**
   * Drag the plan of `edit` by its outline, or turn it by its handle. The
   * map does not pan during the drag. The plan moves at once, and the new
   * place goes out when the drag ends.
   */
  _startDrag(map, event) {
    const edit = this.edit();
    if (!edit || !event.isPrimary || event.button !== 0)
      return;
    const container = map.getCanvasContainer();
    const pixel = (e) => {
      const rect = container.getBoundingClientRect();
      return [e.clientX - rect.left, e.clientY - rect.top];
    };
    const hit = map.queryRenderedFeatures(pixel(event), {
      layers: [EDIT_HANDLE, EDIT_FILL]
    });
    if (!hit.length)
      return;
    const turn = hit.some((feature) => feature.layer.id === EDIT_HANDLE);
    const from = edit.placement;
    map.dragPan.disable();
    container.setPointerCapture(event.pointerId);
    const image = map.getSource(edit.overlay_id);
    const start = map.unproject(pixel(event));
    let draft = null;
    const show = (placement) => {
      image?.setCoordinates(lngLats(mapCorners(edit.size, placement)));
      this._drawEdit(map, edit, placement);
    };
    const move = (e) => {
      draft = draggedPlacement(from, start, map.unproject(pixel(e)), turn);
      show(draft);
    };
    const stop = () => {
      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerup", end);
      container.removeEventListener("pointercancel", cancel);
      map.dragPan.enable();
    };
    const end = () => {
      stop();
      if (draft)
        this.placementChange.emit(roundPlacement(draft));
    };
    const cancel = () => {
      stop();
      show(from);
    };
    container.addEventListener("pointermove", move);
    container.addEventListener("pointerup", end);
    container.addEventListener("pointercancel", cancel);
  }
  static {
    this.\u0275fac = function OutdoorMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OutdoorMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OutdoorMapComponent, selectors: [["outdoor-map"]], viewQuery: function OutdoorMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._container, _c010, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { overlays: [1, "overlays"], lines: [1, "lines"], padding: [1, "padding"], fit: [1, "fit"], edit: [1, "edit"] }, outputs: { placementChange: "placementChange" }, decls: 3, vars: 2, consts: [["container", ""], [1, "absolute", "inset-0"], ["role", "alert", 1, "bg-base-100", "absolute", "inset-0", "flex", "items-center", "justify-center", "p-4", "text-center"]], template: function OutdoorMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, OutdoorMapComponent_Conditional_2_Template, 3, 3, "p", 2);
      }
      if (rf & 2) {
        \u0275\u0275attribute("inert", ctx.failed() ? "" : null);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.failed() ? 2 : -1);
      }
    }, dependencies: [TranslatePipe], styles: ["/* angular:styles/component:css;6c91c541b64e6bc46cb4c9a911face0faf1508ac8fc05128b51c97ee7d2030ff;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/outdoor-map.component.ts */\noutdoor-map {\n  display: block;\n  position: relative;\n  overflow: hidden;\n}\noutdoor-map .maplibregl-canvas {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\noutdoor-map .maplibregl-ctrl-bottom-right {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  z-index: 2;\n}\noutdoor-map .maplibregl-ctrl-attrib {\n  background: rgb(255 255 255 / 0.8);\n  color: rgb(0 0 0 / 0.75);\n  font-size: 0.75rem;\n  padding: 0 0.25rem;\n}\noutdoor-map .maplibregl-ctrl-attrib a {\n  color: inherit;\n}\n/*# sourceMappingURL=outdoor-map.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OutdoorMapComponent, [{
    type: Component,
    args: [{ selector: "outdoor-map", template: `
        <div
            #container
            class="absolute inset-0"
            [attr.inert]="failed() ? '' : null"
        ></div>
        @if (failed()) {
            <p
                role="alert"
                class="bg-base-100 absolute inset-0 flex items-center justify-center p-4 text-center"
            >
                {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
            </p>
        }
    `, imports: [TranslatePipe], encapsulation: ViewEncapsulation.None, styles: ["/* angular:styles/component:css;6c91c541b64e6bc46cb4c9a911face0faf1508ac8fc05128b51c97ee7d2030ff;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/outdoor-map.component.ts */\noutdoor-map {\n  display: block;\n  position: relative;\n  overflow: hidden;\n}\noutdoor-map .maplibregl-canvas {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\noutdoor-map .maplibregl-ctrl-bottom-right {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  z-index: 2;\n}\noutdoor-map .maplibregl-ctrl-attrib {\n  background: rgb(255 255 255 / 0.8);\n  color: rgb(0 0 0 / 0.75);\n  font-size: 0.75rem;\n  padding: 0 0.25rem;\n}\noutdoor-map .maplibregl-ctrl-attrib a {\n  color: inherit;\n}\n/*# sourceMappingURL=outdoor-map.component.css.map */\n"] }]
  }], () => [], { overlays: [{ type: Input, args: [{ isSignal: true, alias: "overlays", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], padding: [{ type: Input, args: [{ isSignal: true, alias: "padding", required: false }] }], fit: [{ type: Input, args: [{ isSignal: true, alias: "fit", required: false }] }], edit: [{ type: Input, args: [{ isSignal: true, alias: "edit", required: false }] }], placementChange: [{ type: Output, args: ["placementChange"] }], _container: [{ type: ViewChild, args: ["container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OutdoorMapComponent, { className: "OutdoorMapComponent", filePath: "libs/components/src/lib/outdoor-map.component.ts", lineNumber: 143 });
})();
function lngLats(corners) {
  const [a, b, c, d] = corners.map((p) => [p.lng, p.lat]);
  return [a, b, c, d];
}
function draggedPlacement(from, start, point, turn) {
  if (turn)
    return __spreadProps(__spreadValues({}, from), { bearing: bearingTo(from, point) });
  return __spreadProps(__spreadValues({}, from), {
    lat: from.lat + point.lat - start.lat,
    lng: from.lng + point.lng - start.lng
  });
}
function bearingTo(from, to) {
  const east = (to.lng - from.lng) * Math.cos(from.lat * Math.PI / 180);
  const north = to.lat - from.lat;
  const degrees = Math.atan2(east, north) * 180 / Math.PI;
  return (degrees % 360 + 360) % 360;
}
function roundPlacement(placement) {
  const round3 = (value, places) => Math.round(value * 10 ** places) / 10 ** places;
  return {
    lat: round3(placement.lat, 6),
    lng: round3(placement.lng, 6),
    bearing: round3(placement.bearing, 1)
  };
}
function fitBounds(overlays, lines) {
  const all = [
    ...overlays.flatMap((item) => item.corners),
    ...lines.flatMap((line) => line.points)
  ];
  if (!all.length)
    return null;
  const lngs = all.map((p) => p.lng);
  const lats = all.map((p) => p.lat);
  return [
    [Math.min(...lngs), Math.min(...lats)],
    [Math.max(...lngs), Math.max(...lats)]
  ];
}
function cssColor(host, color) {
  const probe = document.createElement("span");
  probe.style.color = color;
  host.appendChild(probe);
  const computed2 = getComputedStyle(probe).color;
  probe.remove();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context)
    return computed2 || "#2563eb";
  context.fillStyle = computed2 || "#2563eb";
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return `rgba(${r}, ${g}, ${b}, ${a / 255})`;
}
async function drawPlan(map_url) {
  const { raw_data, aspect_ratio } = await getMapDetails(map_url);
  if (!raw_data)
    return "";
  const aspect = aspect_ratio > 0 ? aspect_ratio : 1;
  const width = Math.round(aspect >= 1 ? OVERLAY_PX : OVERLAY_PX * aspect);
  const height = Math.round(aspect >= 1 ? OVERLAY_PX / aspect : OVERLAY_PX);
  const doc = new DOMParser().parseFromString(raw_data, "image/svg+xml");
  const root = doc.documentElement;
  root.setAttribute("width", `${width}`);
  root.setAttribute("height", `${height}`);
  root.setAttribute("preserveAspectRatio", "none");
  const blob = new Blob([new XMLSerializer().serializeToString(doc)], {
    type: "image/svg+xml"
  });
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")?.drawImage(image, 0, 0, width, height);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

// libs/explore/src/lib/explore-outdoor-view.component.ts
var _c011 = ["close"];
function ExploreOutdoorViewComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "outdoor-map", 3);
  }
  if (rf & 2) {
    const view_r1 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("overlays", view_r1.overlays)("lines", view_r1.lines)("padding", ctx_r1.padding);
  }
}
var ExploreOutdoorViewComponent = class _ExploreOutdoorViewComponent {
  constructor() {
    this.wayfinding = inject(ExploreWayfindingService);
    this._close = viewChild.required(
      "close",
      ...ngDevMode ? [{ debugName: "_close" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.padding = matchMedia("(min-width: 768px)").matches ? { top: 64, right: 368, bottom: 48, left: 64 } : { top: 64, right: 48, bottom: Math.round(innerHeight / 2), left: 48 };
    const opener = document.activeElement;
    const host = inject(ElementRef).nativeElement;
    afterNextRender(() => this._close().nativeElement.focus());
    inject(DestroyRef).onDestroy(() => {
      const active = document.activeElement;
      const inside = !active || active === document.body || host.contains(active);
      if (inside && opener instanceof HTMLElement && opener.isConnected) {
        opener.focus();
      }
    });
  }
  static {
    this.\u0275fac = function ExploreOutdoorViewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreOutdoorViewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreOutdoorViewComponent, selectors: [["explore-outdoor-view"]], viewQuery: function ExploreOutdoorViewComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._close, _c011, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 8, vars: 7, consts: [["close", ""], [1, "bg-base-100", "absolute", "inset-0"], ["icon", "", "ripple", "", "close", "", 1, "bg-base-100", "border-base-300", "absolute", "top-2", "left-2", "z-10", "border", "shadow", 3, "click"], [1, "absolute", "inset-0", 3, "overlays", "lines", "padding"]], template: function ExploreOutdoorViewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 1);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275elementStart(2, "button", 2, 0);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275listener("click", function ExploreOutdoorViewComponent_Template_button_click_2_listener() {
          return ctx.wayfinding.showOutdoor(false);
        });
        \u0275\u0275elementStart(5, "icon");
        \u0275\u0275text(6, "close");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, ExploreOutdoorViewComponent_Conditional_7_Template, 1, 3, "outdoor-map", 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_3_0;
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 3, "EXPLORE.WAYFINDING_OUTSIDE"));
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 5, "COMMON.CLOSE"));
        \u0275\u0275advance(5);
        \u0275\u0275conditional((tmp_3_0 = ctx.wayfinding.outdoor_view()) ? 7 : -1, tmp_3_0);
      }
    }, dependencies: [IconComponent, OutdoorMapComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreOutdoorViewComponent, [{
    type: Component,
    args: [{
      selector: "explore-outdoor-view",
      template: `
        <section
            class="bg-base-100 absolute inset-0"
            [attr.aria-label]="'EXPLORE.WAYFINDING_OUTSIDE' | translate"
        >
            <!-- Before the map, so Tab goes from Close to the map -->
            <button
                #close
                icon
                ripple
                close
                class="bg-base-100 border-base-300 absolute top-2 left-2 z-10 border shadow"
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                (click)="wayfinding.showOutdoor(false)"
            >
                <icon>close</icon>
            </button>
            @if (wayfinding.outdoor_view(); as view) {
                <outdoor-map
                    class="absolute inset-0"
                    [overlays]="view.overlays"
                    [lines]="view.lines"
                    [padding]="padding"
                />
            }
        </section>
    `,
      imports: [IconComponent, OutdoorMapComponent, TranslatePipe]
    }]
  }], () => [], { _close: [{ type: ViewChild, args: ["close", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreOutdoorViewComponent, { className: "ExploreOutdoorViewComponent", filePath: "libs/explore/src/lib/explore-outdoor-view.component.ts", lineNumber: 56 });
})();

// libs/bookings/src/lib/parking.service.ts
var ParkingService = class _ParkingService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._loading = signal(
      [],
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._users = signal(
      [],
      ...ngDevMode ? [{ debugName: "_users" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._has_booking = signal(
      false,
      ...ngDevMode ? [{ debugName: "_has_booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booked_space = signal(
      null,
      ...ngDevMode ? [{ debugName: "_booked_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._home_building_id = signal(
      null,
      ...ngDevMode ? [{ debugName: "_home_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load_bookings = signal(
      false,
      ...ngDevMode ? [{ debugName: "_load_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._loading().length > 0,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.levels = computed(
      () => {
        const levels = this._org.level_list();
        if (this._settings.get("app.use_region")) {
          const blds = this._org.buildingsForRegion();
          const bld_ids = blds.map((bld) => bld.id);
          return levels.filter((lvl) => bld_ids.includes(lvl.parent_id) && lvl.tags.includes("parking")).map((lvl) => __spreadProps(__spreadValues({}, lvl), {
            display_name: `${blds.find((_) => _.id === lvl.parent_id)?.display_name} - ${lvl.display_name}`
          }));
        }
        return levels.filter((lvl) => lvl.parent_id === this._org.building.id && lvl.tags.includes("parking"));
      },
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level_ids = computed(() => this.levels().map((lvl) => lvl.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_level_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._building_id = computed(
      () => this._org.active_building()?.id || "",
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_ids = computed(() => this._spaces().map((space) => space.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_space_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._home_params = computed(() => ({
      restrict: !!this._settings.get("app.parking.restrict_home_location"),
      use_assets: !!this._settings.get("app.desks.use_assets"),
      // Read the user here, so the scan runs again when the user loads
      email: userSignal()().email,
      building_ids: this._org.building_list().map((bld) => bld.id),
      building_id: this._building_id()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_home_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this.spaces = this._spaces.asReadonly();
    this.users = this._users.asReadonly();
    this.has_booking = this._has_booking.asReadonly();
    this.assigned_space = computed(
      () => {
        const email = userSignal()()?.email?.toLowerCase();
        if (!email)
          return void 0;
        return this._spaces().find((_) => _.assigned_to?.toLowerCase() === email);
      },
      ...ngDevMode ? [{ debugName: "assigned_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user_details = computed(
      () => {
        const email = userSignal()()?.email?.toLowerCase();
        if (!email)
          return void 0;
        return this._users().find((_) => _.email?.toLowerCase() === email);
      },
      ...ngDevMode ? [{ debugName: "user_details" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deny_parking_access = computed(
      () => !!this.user_details()?.deny,
      ...ngDevMode ? [{ debugName: "deny_parking_access" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.booked_space = this._booked_space.asReadonly();
    this.home_building_id = this._home_building_id.asReadonly();
    this.is_home_location = computed(
      () => {
        if (!this._settings.get("app.parking.restrict_home_location"))
          return false;
        const home_id = this._home_building_id();
        const bld = this._org.active_building();
        return !!home_id && bld?.id === home_id;
      },
      ...ngDevMode ? [{ debugName: "is_home_location" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect((onCleanup) => {
      const level_ids = this._level_ids();
      if (!level_ids.length)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadSpaces(level_ids, signal2));
    });
    effect((onCleanup) => {
      const building_id = this._building_id();
      if (!building_id)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadUsers(building_id, signal2));
    });
    effect((onCleanup) => {
      const { restrict, use_assets, email } = this._home_params();
      if (!restrict)
        return this._home_building_id.set(null);
      let active = true;
      onCleanup(() => active = false);
      untracked(() => assignedDeskBuilding(this._org, email, use_assets).then((id) => active && this._home_building_id.set(id)));
    });
    effect((onCleanup) => {
      const space_ids = this._space_ids();
      if (!this._load_bookings() || !space_ids.length)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadBookings(this._spaces(), signal2));
    });
  }
  loadBookings() {
    this._load_bookings.set(true);
  }
  /** Signal that aborts when the effect runs again or is destroyed */
  _abortOnCleanup(onCleanup) {
    const controller = new AbortController();
    onCleanup(() => controller.abort());
    return controller.signal;
  }
  async _loadSpaces(level_ids, signal2) {
    this._loading.set([...this._loading(), "spaces"]);
    const spaces = await queryParkingSpacesForZones(level_ids, {
      signal: signal2
    }).catch(() => null).finally(() => this._loading.set(this._loading().filter((_) => _ !== "spaces")));
    if (spaces && !signal2.aborted)
      this._spaces.set(spaces);
  }
  async _loadUsers(building_id, signal2) {
    this._loading.set([...this._loading(), "users"]);
    const users = await queryParkingUsers(building_id, {
      signal: signal2
    }).catch(() => null).finally(() => this._loading.set(this._loading().filter((_) => _ !== "users")));
    if (users && !signal2.aborted)
      this._users.set(users);
  }
  async _loadBookings(spaces, signal2) {
    const bookings = await queryBookings({
      period_start: getUnixTime(startOfDay(Date.now())),
      period_end: getUnixTime(endOfDay(Date.now())),
      type: "parking"
    }, { signal: signal2 });
    if (signal2.aborted)
      return;
    this._has_booking.set(bookings.length > 0);
    const booked_spaces = bookings.map((booking) => spaces.find((space) => space.id === booking.asset_id)).filter((space) => !!space);
    this._booked_space.set(booked_spaces[0] || null);
  }
  static {
    this.\u0275fac = function ParkingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ParkingService, factory: _ParkingService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/explore/src/lib/explore-parking-info.component.ts
function ExploreParkingInfoComponent_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "user");
    \u0275\u0275pipe(3, "async");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, \u0275\u0275pipeBind1(2, 1, ctx_r0.user()))?.name || ctx_r0.user(), " ");
  }
}
function ExploreParkingInfoComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, ExploreParkingInfoComponent_Conditional_6_Conditional_3_Template, 4, 5, "div", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.status() === "not-bookable" ? \u0275\u0275pipeBind1(2, 2, "COMMON.STATUS_NOT_BOOKABLE") : ctx_r0.status(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.show_parking_users() && ctx_r0.user() ? 3 : -1);
  }
}
function ExploreParkingInfoComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 5)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 9);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "BOOKINGS.PARKING_PLATE_NUMBER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.plate_number() || "PLATE NO 1", " ");
  }
}
var ExploreParkingInfoComponent = class _ExploreParkingInfoComponent {
  constructor() {
    this._data = inject(MAP_FEATURE_DATA);
    this._element = inject(ElementRef);
    this._settings = inject(SettingsService);
    this.status = computed(
      () => this._data.assigned_to === this._data.user && this._data.user ? "reserved" : this._data.status,
      ...ngDevMode ? [{ debugName: "status" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user = signal(
      this._data.user,
      ...ngDevMode ? [{ debugName: "user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.name = signal(
      this._data.name || this._data.identifier,
      ...ngDevMode ? [{ debugName: "name" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_id = signal(
      this._data.map_id,
      ...ngDevMode ? [{ debugName: "map_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.plate_number = signal(
      this._data.plate_number,
      ...ngDevMode ? [{ debugName: "plate_number" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_parking_users = settingSignal("parking.show_users", false);
    this.show_status_details = settingSignal("parking.show_status_details", true);
    this.is_concierge = computed(
      () => this._settings.app_name.toLowerCase().includes("concierge"),
      ...ngDevMode ? [{ debugName: "is_concierge" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ExploreParkingInfoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreParkingInfoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreParkingInfoComponent, selectors: [["explore-parking-info"]], decls: 8, vars: 19, consts: [[1, "bg-base-300", "absolute", "top-1/2", "left-1/2", "rounded-lg", "rounded-tl-none!", "p-2", "text-left", "shadow-sm"], [1, "triangle", "absolute", "top-0.5", "left-0.5"], [1, "flex", "space-x-2"], [1, "flex", "min-w-24", "flex-col", "pl-1", "leading-tight"], [1, "whitespace-nowrap"], [1, "bg-base-100", "text-base-content", "relative", "flex", "h-full", "flex-col", "rounded-sm", "px-2", "leading-tight", "shadow-sm"], [1, "text-sm", "font-medium", "capitalize"], [1, "text-sm"], [1, "w-full", "pt-1", "text-center", "text-[0.625rem]", "font-medium", "whitespace-nowrap"], [1, "w-full", "pb-1", "text-center", "font-mono", "uppercase"]], template: function ExploreParkingInfoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275domElement(1, "div", 1);
        \u0275\u0275domElementStart(2, "div", 2)(3, "div", 3)(4, "div", 4);
        \u0275\u0275text(5);
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(6, ExploreParkingInfoComponent_Conditional_6_Template, 4, 4);
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(7, ExploreParkingInfoComponent_Conditional_7_Template, 6, 4, "div", 5);
        \u0275\u0275domElementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("bg-error!", ctx.show_status_details() && ctx.status() === "busy")("text-error-content!", ctx.show_status_details() && ctx.status() === "busy")("bg-warning!", ctx.show_status_details() && ctx.status() === "reserved")("text-warning-content!", ctx.show_status_details() && ctx.status() === "reserved")("bg-success!", ctx.show_status_details() && ctx.status() === "free")("text-success-content!", ctx.show_status_details() && ctx.status() === "free")("bg-neutral!", ctx.show_status_details() && ctx.status() === "not-bookable")("text-neutral-content!", ctx.show_status_details() && ctx.status() === "not-bookable");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.name());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_status_details() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_status_details() && ctx.is_concierge() && ctx.plate_number() ? 7 : -1);
      }
    }, dependencies: [AsyncPipe, TranslatePipe, UserPipe], styles: ["\n.triangle[_ngcontent-%COMP%] {\n  width: 0px;\n  height: 0px;\n  border-style: solid;\n  border-width: 0.5rem 0.5rem 0 0;\n  border-color: currentColor transparent transparent transparent;\n  transform: rotate(0deg);\n}\n/*# sourceMappingURL=explore-parking-info.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreParkingInfoComponent, [{
    type: Component,
    args: [{ selector: "explore-parking-info", template: `
        <div
            class="bg-base-300 absolute top-1/2 left-1/2 rounded-lg rounded-tl-none! p-2 text-left shadow-sm"
            [class.bg-error!]="show_status_details() && status() === 'busy'"
            [class.text-error-content!]="
                show_status_details() && status() === 'busy'
            "
            [class.bg-warning!]="
                show_status_details() && status() === 'reserved'
            "
            [class.text-warning-content!]="
                show_status_details() && status() === 'reserved'
            "
            [class.bg-success!]="show_status_details() && status() === 'free'"
            [class.text-success-content!]="
                show_status_details() && status() === 'free'
            "
            [class.bg-neutral!]="
                show_status_details() && status() === 'not-bookable'
            "
            [class.text-neutral-content!]="
                show_status_details() && status() === 'not-bookable'
            "
        >
            <div class="triangle absolute top-0.5 left-0.5"></div>
            <div class="flex space-x-2">
                <div class="flex min-w-24 flex-col pl-1 leading-tight">
                    <div class="whitespace-nowrap">{{ name() }}</div>
                    @if (show_status_details()) {
                        <div class="text-sm font-medium capitalize">
                            {{
                                status() === 'not-bookable'
                                    ? ('COMMON.STATUS_NOT_BOOKABLE' | translate)
                                    : status()
                            }}
                        </div>
                        @if (show_parking_users() && user()) {
                            <div class="text-sm">
                                {{ (user() | user | async)?.name || user() }}
                            </div>
                        }
                    }
                </div>
                @if (
                    show_status_details() && is_concierge() && plate_number()
                ) {
                    <div
                        class="bg-base-100 text-base-content relative flex h-full flex-col rounded-sm px-2 leading-tight shadow-sm"
                    >
                        <div
                            class="w-full pt-1 text-center text-[0.625rem] font-medium whitespace-nowrap"
                        >
                            {{ 'BOOKINGS.PARKING_PLATE_NUMBER' | translate }}
                        </div>
                        <div
                            class="w-full pb-1 text-center font-mono uppercase"
                        >
                            {{ plate_number() || 'PLATE NO 1' }}
                        </div>
                    </div>
                }
            </div>
        </div>
    `, imports: [AsyncPipe, TranslatePipe, UserPipe], styles: ["/* angular:styles/component:css;186a95b4c185bcd2753f7ef9d30513d06855e35c348eb8e66dff829f779ea78f;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-parking-info.component.ts */\n.triangle {\n  width: 0px;\n  height: 0px;\n  border-style: solid;\n  border-width: 0.5rem 0.5rem 0 0;\n  border-color: currentColor transparent transparent transparent;\n  transform: rotate(0deg);\n}\n/*# sourceMappingURL=explore-parking-info.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreParkingInfoComponent, { className: "ExploreParkingInfoComponent", filePath: "libs/explore/src/lib/explore-parking-info.component.ts", lineNumber: 95 });
})();

// libs/explore/src/lib/explore-parking.service.ts
function spaceName(space) {
  return space.identifier || space.name || "";
}
function parkingStatus(space, is_assigned, can_book) {
  if (space.bookable === false)
    return "not-bookable";
  if (!can_book)
    return "busy";
  return is_assigned ? "pending" : "free";
}
var ExploreParkingService = class _ExploreParkingService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._state = inject(ExploreStateService);
    this._settings = inject(SettingsService);
    this._bookings = inject(BookingFormService);
    this._parking = inject(ParkingService);
    this._options = signal(
      {},
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._poll = signal(
      0,
      ...ngDevMode ? [{ debugName: "_poll" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._building_id = computed(
      () => this._org.active_building()?.id,
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._active_levels = this._org.active_levels;
    this._parking_users = this._parking.users;
    this._assigned_space = this._parking.assigned_space;
    this._deny_parking_access = this._parking.deny_parking_access;
    this._booked_space = this._parking.booked_space;
    this.options = this._options.asReadonly();
    this.on_book = null;
    this.levels = computed(
      () => this._active_levels().filter((_) => _.tags.includes("parking")),
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booking_rules = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_booking_rules" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: ({ params: id, abortSignal }) => loadBookingRules(id, "parking", { signal: abortSignal })
    }));
    this.booking_rules = computed(
      () => this._booking_rules.value() ?? [],
      ...ngDevMode ? [{ debugName: "booking_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._events_params = computed(() => ({
      is_public: this._state.options().is_public,
      level_id: this._state.level()?.id,
      date: this._options().date,
      all_day: this._options().all_day,
      duration: this._options().duration,
      poll: this._poll()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_events_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._events = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_events" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._events_params(),
      loader: ({ params: { is_public, level_id, date, all_day, duration }, abortSignal }) => {
        if (is_public || !level_id)
          return Promise.resolve([]);
        const time = date ?? Date.now();
        const hours = this._bookableHours();
        const day = getAllDayTimeRange(time, "", hours?.start, hours?.end);
        const start = all_day ? day.date : duration ? time : addMinutes(time, -15);
        const end = all_day ? day.date_end : addMinutes(time, duration || 30);
        return queryAllBookings({
          period_start: getUnixTime(start),
          period_end: getUnixTime(end),
          type: "parking",
          zones: level_id,
          rejected: false
        }, { signal: abortSignal }).catch(() => []);
      }
    }));
    this.events = computed(
      () => this._events.value() ?? [],
      ...ngDevMode ? [{ debugName: "events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._user_events_params = computed(() => ({
      date: this._options().date,
      user: this._options().user
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_user_events_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._user_events = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_user_events" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._user_events_params(),
      loader: ({ params: { date, user }, abortSignal }) => queryBookings({
        period_start: getUnixTime(startOfDay(date || Date.now())),
        period_end: getUnixTime(endOfDay(date || Date.now())),
        type: "parking",
        email: user || currentUser()?.email
      }, { signal: abortSignal }).catch(() => [])
    }));
    this.user_events = computed(
      () => this._user_events.value() ?? [],
      ...ngDevMode ? [{ debugName: "user_events" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_params = computed(() => {
      const levels = this.levels();
      return levels.length ? levels.map((l) => l.id) : void 0;
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._spaces = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._spaces_params(),
      loader: ({ params: zones, abortSignal }) => queryParkingSpacesForZones(zones, { signal: abortSignal }).catch(() => [])
    }));
    this.spaces = computed(
      () => this._spaces.value() ?? [],
      ...ngDevMode ? [{ debugName: "spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_spaces = computed(
      () => {
        const level = this._state.level();
        return level ? this.spaces().filter((_) => _.zone_id === level.id) : [];
      },
      ...ngDevMode ? [{ debugName: "active_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._users = {};
    this._plate_numbers = {};
    this._available_spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_available_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.available_spaces = this._available_spaces.asReadonly();
    effect(() => {
      const events = this.events();
      const spaces = this.active_spaces();
      const users = this._parking_users();
      const rules = this.booking_rules();
      const { date } = this._options();
      user_group_names();
      untracked(() => {
        const event_by_space = /* @__PURE__ */ new Map();
        for (const e of events) {
          if (!e.rejected && !event_by_space.has(e.asset_id)) {
            event_by_space.set(e.asset_id, e);
          }
        }
        const user_by_email = /* @__PURE__ */ new Map();
        for (const u of users) {
          const email = u.email.toLowerCase();
          if (!user_by_email.has(email))
            user_by_email.set(email, u);
        }
        const available = spaces.filter((space) => {
          const event = event_by_space.get(space.id);
          const level = this._org.levelWithID([space.zone_id]);
          const assigned = `${event?.user_email || space.assigned_to || ""}`.toLowerCase();
          const user = user_by_email.get(assigned);
          const is_restricted = rulesForResource({
            date: date || Date.now(),
            duration: 60,
            host: currentUser(),
            resource: {
              id: space.id,
              zones: [level?.parent_id, level?.id]
            }
          }, rules)?.hidden;
          this._users[space.id] = assigned;
          this._plate_numbers[space.id] = event?.extension_data?.plate_number || user?.plate_number || void 0;
          return !event && !is_restricted && space.bookable !== false;
        });
        this._available_spaces.set(available);
        this._updateParkingSpaces(spaces, available);
      });
    });
    this.setOptions({
      enable_booking: this._settings.get("app.parking.enable_maps") !== false
    });
  }
  startPolling() {
    this.interval("poll", () => this._poll.set(Date.now()), 10 * 1e3);
    this._poll.set(Date.now());
    return () => this.stopPolling();
  }
  stopPolling() {
    this.clearInterval("poll");
  }
  setOptions(options) {
    this._options.update((value) => __spreadValues(__spreadValues({}, value), options));
  }
  /** Bookable hours for parking, or for all bookings when parking has none */
  _bookableHours() {
    return this._settings.get("app.parking.bookable_hours") || this._settings.get("app.bookings.bookable_hours") || null;
  }
  /** Set the map styles, info cards and booking actions of the spaces */
  _updateParkingSpaces(spaces, available) {
    const styles = {};
    const features = [];
    const actions = [];
    const colours = this._settings.get("app.explore.colors") || {};
    const options = this._options();
    const available_ids = new Set(available.map((_) => _.id));
    const app_name = this._settings.app_name.toLowerCase();
    const is_workplace = app_name.includes("workplace") || app_name.includes("staff");
    for (const space of spaces) {
      const can_book = available_ids.has(space.id);
      const is_assigned = is_workplace ? false : !!space.assigned_to;
      const id = space.map_id || space.id;
      const status = parkingStatus(space, is_assigned, can_book);
      styles[`#${id}`] = {
        fill: colours[`parking-${status}`] || colours[`${status}`] || DEFAULT_COLOURS[`${status}`],
        opacity: 0.6
      };
      features.push({
        location: `${id}`,
        content: ExploreParkingInfoComponent,
        z_index: 20,
        hover: true,
        data: __spreadProps(__spreadValues({}, space), {
          user: this._users[space.id],
          plate_number: this._plate_numbers[space.id],
          status: status === "pending" && is_assigned ? "reserved" : status
        })
      });
      if (!can_book)
        continue;
      actions.push({
        id,
        action: "click",
        priority: 10,
        callback: () => this._bookSpace(space, status)
      });
    }
    this._state.setActions("parking", options.enable_booking ? actions : []);
    this._state.setStyles("parking", styles);
    this._state.setFeatures("parking", features);
  }
  /**
   * Book a space that the user clicked on the map.
   * Uses `on_book` when it is set. Otherwise checks that the user can book
   * the space, then opens the booking form for it.
   * Shows booking errors itself and does not reject for them.
   */
  async _bookSpace(space, status) {
    if (this.on_book) {
      await this.on_book(space);
      this._poll.set(Date.now());
      return;
    }
    const error = this._bookingError(space, status);
    if (error)
      return notifyError(error);
    this._bookings.newForm("parking");
    this._bookings.setOptions({ type: "parking" });
    const options = this._options();
    const bookable_hours = this._bookableHours();
    if (bookable_hours && !this._settings.get("app.parking.allow_time_changes") && !isWithinBookableHours(Date.now(), bookable_hours)) {
      return notifyError(i18n("EXPLORE.OUTSIDE_BOOKABLE_HOURS"));
    }
    const user = options.host || currentUser();
    const user_email = user?.email;
    const zone = this._org.levelWithID([
      space.zone_id || space.zone
    ]) || this._state.active_level;
    let date = !options.date || isSameDay(options.date, Date.now()) ? startOfMinute(Date.now()).valueOf() : setHours(options.date, 8).valueOf();
    if (bookable_hours) {
      date = alignDateToBookableHours(date, bookable_hours);
    }
    this._bookings.model.update((m) => __spreadProps(__spreadValues({}, m), {
      resources: [space],
      asset_id: space.id,
      asset_name: spaceName(space),
      date,
      duration: 11 * 60,
      all_day: true,
      map_id: space?.map_id || space?.id,
      description: spaceName(space),
      user,
      user_email,
      booking_type: "parking",
      zones: [
        this._org.organisation.id,
        this._org.region?.id,
        zone?.parent_id,
        zone?.id
      ]
    }));
    try {
      await this._bookings.confirmPost();
    } catch (e) {
      if (e === "User cancelled")
        return;
      notifyError(i18n("EXPLORE.PARKING_BOOKING_ERROR", {
        name: spaceName(space) || space.id,
        error: e.message || e.error || e
      }));
      return;
    }
    notifySuccess(i18n("EXPLORE.PARKING_BOOKING_SUCCESS", {
      name: spaceName(space) || space.id
    }));
    this.timeout("poll", () => this._poll.set(Date.now()), 1e3);
  }
  /** Message that tells why the user cannot book the space, or null */
  _bookingError(space, status) {
    if (this._deny_parking_access()) {
      const space_zone = this._org.levelWithID([space.zone_id]);
      return i18n("EXPLORE.PARKING_PERMISSIONS_ERROR", {
        name: space_zone?.display_name || space_zone?.name
      });
    }
    if (this._assigned_space() && this._booked_space()) {
      return i18n("EXPLORE.PARKING_ASSIGNED_ERROR", {
        name: spaceName(space) || space.id
      });
    }
    if (this._booked_space()) {
      return i18n("EXPLORE.PARKING_EXISTING_ERROR");
    }
    if (status !== "free") {
      return i18n("EXPLORE.UNAVAILABLE_ERROR", {
        name: spaceName(space) || "Parking Space"
      });
    }
    const user_groups = currentUser()?.groups || [];
    if (space.place_groups?.length && !space.place_groups.find((_) => user_groups.includes(_))) {
      return i18n("EXPLORE.NOT_ALLOWED_ERROR", {
        name: spaceName(space)
      });
    }
    return null;
  }
  static {
    this.\u0275fac = function ExploreParkingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreParkingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreParkingService, factory: _ExploreParkingService.\u0275fac });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreParkingService, [{
    type: Injectable
  }], () => [], null);
})();

// libs/explore/src/lib/explore-poi-modal.component.ts
var _c012 = ["media_el"];
function ExplorePointOfInterestModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ExplorePointOfInterestModalComponent_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.directions());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "directions");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "EXPLORE.WAYFINDING_DIRECTIONS"));
  }
}
function ExplorePointOfInterestModalComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, " No available details for this point of interest. ");
    \u0275\u0275elementEnd();
  }
}
function ExplorePointOfInterestModalComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 5);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.item().image, \u0275\u0275sanitizeUrl)("alt", ctx_r1.item().name);
  }
}
function ExplorePointOfInterestModalComponent_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "video", 9, 0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("source", ctx_r1.item().media_url);
  }
}
function ExplorePointOfInterestModalComponent_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "audio", 9, 0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("source", ctx_r1.item().media_url);
  }
}
function ExplorePointOfInterestModalComponent_Conditional_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 12);
  }
}
function ExplorePointOfInterestModalComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275conditionalCreate(1, ExplorePointOfInterestModalComponent_Conditional_11_Conditional_1_Template, 2, 1, "video", 9)(2, ExplorePointOfInterestModalComponent_Conditional_11_Conditional_2_Template, 2, 1, "audio", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 10)(4, "div", 11);
    \u0275\u0275conditionalCreate(5, ExplorePointOfInterestModalComponent_Conditional_11_Conditional_5_Template, 1, 0, "div", 12);
    \u0275\u0275elementStart(6, "button", 13);
    \u0275\u0275listener("click", function ExplorePointOfInterestModalComponent_Conditional_11_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePlay());
    });
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "p", 14);
    \u0275\u0275text(10, "Read Aloud");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.item().media_type === "video" ? 1 : 2);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.playing() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.playing() ? "Stop reading aloud" : "Read aloud");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.playing() ? "stop" : "volume_up");
  }
}
function ExplorePointOfInterestModalComponent_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const details_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", details_r4?.[0], " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(details_r4?.[1]);
  }
}
function ExplorePointOfInterestModalComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, ExplorePointOfInterestModalComponent_Conditional_12_For_2_Template, 5, 2, "div", 15, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.item().extra_details);
  }
}
var ExplorePointOfInterestModalComponent = class _ExplorePointOfInterestModalComponent {
  constructor() {
    this.item = signal(
      inject(DIALOG_DATA),
      ...ngDevMode ? [{ debugName: "item" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wayfinding = inject(ExploreWayfindingService);
    this._dialog_ref = inject(DialogRef);
    this.playing = signal(
      false,
      ...ngDevMode ? [{ debugName: "playing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._media_el = viewChild(
      "media_el",
      ...ngDevMode ? [{ debugName: "_media_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._on_ended = () => {
      this.playing.set(false);
      this._media_el()?.nativeElement.removeEventListener("ended", this._on_ended);
    };
  }
  /** Close the details and show directions to the point of interest */
  directions() {
    const { level_id, zone_id, location: location2, name } = this.item();
    this._dialog_ref.close();
    this.wayfinding.directionsTo({
      level_id: level_id || zone_id || "",
      location: Array.isArray(location2) ? { x: location2[0], y: location2[1] } : location2,
      name
    });
  }
  togglePlay() {
    const el = this._media_el()?.nativeElement;
    if (!el)
      return;
    if (this.playing()) {
      el.pause();
    } else {
      el.addEventListener("ended", this._on_ended);
      el.currentTime = 0;
      el.play();
    }
    this.playing.set(!this.playing());
  }
  static {
    this.\u0275fac = function ExplorePointOfInterestModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExplorePointOfInterestModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExplorePointOfInterestModalComponent, selectors: [["explore-poi-modal"]], viewQuery: function ExplorePointOfInterestModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._media_el, _c012, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 13, vars: 6, consts: [["media_el", ""], [1, "bg-base-100", "h-screen", "w-full", "max-w-md", "min-w-[20rem]", "overflow-auto", "rounded-sm", "sm:h-auto"], ["icon", "", "ripple", "", "directions", ""], ["aria-label", "Close", "icon", "", "ripple", "", "appDialogClose", ""], [1, "bg-base-200", "m-4", "flex", "h-[calc(100vh-5.75rem)]", "w-[calc(100%-2rem)]", "items-center", "justify-center", "rounded-lg", "p-8", "text-center", "opacity-50", "sm:h-64"], [1, "bg-base-300", "h-48", "w-full", "object-contain", 3, "src", "alt"], [1, "text-sm"], ["icon", "", "ripple", "", "directions", "", 3, "click"], [1, "pointer-events-none", "absolute", "opacity-0"], ["auth", "", "controls", "", 1, "h-full", "w-full", 3, "source"], [1, "border-base-200", "flex", "w-full", "flex-col", "items-center", "justify-center", "space-y-2", "border-t", "p-4"], [1, "relative"], [1, "bg-info", "absolute", "top-2", "left-2", "h-8", "w-8", "animate-ping", "rounded-full"], ["icon", "", "ripple", "", 1, "bg-base-200", "relative", "h-12", "w-12", 3, "click"], [1, "text-xs", "font-medium"], [1, "border-base-200", "flex", "space-x-4", "border-t", "p-4"], [1, "text-info", "w-20", "min-w-20"]], template: function ExplorePointOfInterestModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "header")(2, "h2");
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, ExplorePointOfInterestModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementStart(5, "button", 3)(6, "icon");
        \u0275\u0275text(7, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(8, "main");
        \u0275\u0275conditionalCreate(9, ExplorePointOfInterestModalComponent_Conditional_9_Template, 2, 0, "p", 4);
        \u0275\u0275conditionalCreate(10, ExplorePointOfInterestModalComponent_Conditional_10_Template, 1, 2, "img", 5);
        \u0275\u0275conditionalCreate(11, ExplorePointOfInterestModalComponent_Conditional_11_Template, 11, 4);
        \u0275\u0275conditionalCreate(12, ExplorePointOfInterestModalComponent_Conditional_12_Template, 3, 0, "div", 6);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.item().name);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.item().directions && ctx.wayfinding.enabled() && ctx.item().location ? 4 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(!ctx.item().image && !ctx.item().media_url && !ctx.item().extra_details?.length ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.item().image ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.item().media_url ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.item().extra_details?.length ? 12 : -1);
      }
    }, dependencies: [
      DialogCloseDirective,
      IconComponent,
      AuthenticatedImageDirective,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExplorePointOfInterestModalComponent, [{
    type: Component,
    args: [{ selector: `explore-poi-modal`, template: `
        <div
            class="bg-base-100 h-screen w-full max-w-md min-w-[20rem] overflow-auto rounded-sm sm:h-auto"
        >
            <header>
                <h2>{{ item().name }}</h2>
                @if (
                    item().directions && wayfinding.enabled() && item().location
                ) {
                    <button
                        icon
                        ripple
                        directions
                        [attr.aria-label]="
                            'EXPLORE.WAYFINDING_DIRECTIONS' | translate
                        "
                        (click)="directions()"
                    >
                        <icon>directions</icon>
                    </button>
                }
                <button aria-label="Close" icon ripple appDialogClose>
                    <icon>close</icon>
                </button>
            </header>
            <main>
                @if (
                    !item().image &&
                    !item().media_url &&
                    !item().extra_details?.length
                ) {
                    <p
                        class="bg-base-200 m-4 flex h-[calc(100vh-5.75rem)] w-[calc(100%-2rem)] items-center justify-center rounded-lg p-8 text-center opacity-50 sm:h-64"
                    >
                        No available details for this point of interest.
                    </p>
                }
                @if (item().image) {
                    <img
                        class="bg-base-300 h-48 w-full object-contain"
                        [src]="item().image"
                        [alt]="item().name"
                    />
                }
                @if (item().media_url) {
                    <div class="pointer-events-none absolute opacity-0">
                        @if (item().media_type === 'video') {
                            <video
                                #media_el
                                class="h-full w-full"
                                auth
                                [source]="item().media_url"
                                controls
                            ></video>
                        } @else {
                            <audio
                                #media_el
                                class="h-full w-full"
                                auth
                                [source]="item().media_url"
                                controls
                            ></audio>
                        }
                    </div>
                    <div
                        class="border-base-200 flex w-full flex-col items-center justify-center space-y-2 border-t p-4"
                    >
                        <div class="relative">
                            @if (playing()) {
                                <div
                                    class="bg-info absolute top-2 left-2 h-8 w-8 animate-ping rounded-full"
                                ></div>
                            }
                            <button
                                [attr.aria-label]="
                                    playing()
                                        ? 'Stop reading aloud'
                                        : 'Read aloud'
                                "
                                icon
                                ripple
                                class="bg-base-200 relative h-12 w-12"
                                (click)="togglePlay()"
                            >
                                <icon>{{
                                    playing() ? 'stop' : 'volume_up'
                                }}</icon>
                            </button>
                        </div>
                        <p class="text-xs font-medium">Read Aloud</p>
                    </div>
                }
                @if (item().extra_details?.length) {
                    <div class="text-sm">
                        @for (details of item().extra_details; track $index) {
                            <div
                                class="border-base-200 flex space-x-4 border-t p-4"
                            >
                                <div class="text-info w-20 min-w-20">
                                    {{ details?.[0] }}
                                </div>
                                <div>{{ details?.[1] }}</div>
                            </div>
                        }
                    </div>
                }
            </main>
        </div>
    `, imports: [
      DialogCloseDirective,
      IconComponent,
      AuthenticatedImageDirective,
      TranslatePipe
    ] }]
  }], null, { _media_el: [{ type: ViewChild, args: ["media_el", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExplorePointOfInterestModalComponent, { className: "ExplorePointOfInterestModalComponent", filePath: "libs/explore/src/lib/explore-poi-modal.component.ts", lineNumber: 153 });
})();

// libs/explore/src/lib/explore-poi.service.ts
var _poi_requests = /* @__PURE__ */ new Map();
function requestPointsOfInterest(org_id) {
  return metadata_exports.show({ id: org_id, name: "points-of-interest" }).then(orThrow).then((data) => data["points-of-interest"] ?? { details: {} }).catch(() => ({ details: {} }));
}
function loadPointsOfInterest(org_id) {
  const existing = _poi_requests.get(org_id);
  if (existing)
    return existing;
  const request = requestPointsOfInterest(org_id).finally(() => _poi_requests.delete(org_id));
  _poi_requests.set(org_id, request);
  return request;
}
var ExplorePointOfInterestService = class _ExplorePointOfInterestService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._explore = inject(ExploreStateService);
    this._dialog = inject(Dialog);
    this._building_id = computed(
      () => this._org.active_building()?.id,
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._features = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_features" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: async () => {
        const metadata = await loadPointsOfInterest(this._org.organisation.id);
        const mapping = metadata.details || {};
        const levels = this._org.levelsForBuilding(this._org.building);
        const list = flatten(levels.map((lvl) => (mapping[lvl.id] || []).map((_) => __spreadProps(__spreadValues({}, _), {
          zone_id: lvl.id
        }))));
        return list;
      }
    }));
    this._poi_list = computed(
      () => {
        const features = this._features.value() ?? [];
        const level = this._explore.level();
        return level ? features.filter((poi) => poi.zone_id === level.id) : [];
      },
      ...ngDevMode ? [{ debugName: "_poi_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const list = this._poi_list();
      untracked(() => this._updateMapDetails(list));
    });
  }
  _updateMapDetails(list) {
    const features = [];
    const actions = [];
    for (const item of list) {
      if (!item.location)
        continue;
      if (!(item.extra_details?.length > 0 || item.image || item.media_url)) {
        continue;
      }
      let can_act = true;
      ["mousedown", "touchstart"].forEach((event) => actions.push({
        id: item.location,
        action: event,
        priority: 10,
        callback: () => {
          can_act = true;
          this.timeout("act", () => can_act = false);
        }
      }));
      ["mouseup", "touchend"].forEach((event) => actions.push({
        id: item.location,
        action: event,
        priority: 10,
        callback: () => {
          if (can_act)
            this.viewDetails(item);
        }
      }));
      features.push({
        track_id: `poi:hover:${item.location}`,
        location: item.location,
        content: ExploreDeskInfoComponent,
        full_size: true,
        no_scale: true,
        data: {
          id: item.location,
          map_id: item.location,
          name: item.name
        },
        z_index: 20
      });
    }
    this._explore.setActions("poi", actions || []);
    this._explore.setFeatures("poi", features || []);
  }
  viewDetails(item) {
    this._dialog.open(ExplorePointOfInterestModalComponent, {
      data: __spreadProps(__spreadValues({}, item), { directions: true })
    });
  }
  static {
    this.\u0275fac = function ExplorePointOfInterestService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExplorePointOfInterestService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExplorePointOfInterestService, factory: _ExplorePointOfInterestService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExplorePointOfInterestService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/explore/src/lib/explore-route-overview.component.ts
var _c013 = ["close_button"];
var _c13 = (a0) => ({ level: a0 });
function ExploreRouteOverviewComponent_Conditional_0_For_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "image", 15);
  }
  if (rf & 2) {
    const plate_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("href", plate_r4.map)("transform", plate_r4.transform);
  }
}
function ExploreRouteOverviewComponent_Conditional_0_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "g", 13);
    \u0275\u0275listener("click", function ExploreRouteOverviewComponent_Conditional_0_For_13_Template_g_click_0_listener() {
      const plate_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showLevel(plate_r4.level_id));
    });
    \u0275\u0275element(1, "polygon", 14);
    \u0275\u0275conditionalCreate(2, ExploreRouteOverviewComponent_Conditional_0_For_13_Conditional_2_Template, 1, 2, ":svg:image", 15);
    \u0275\u0275element(3, "polygon", 16)(4, "path", 17)(5, "path", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plate_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("current", plate_r4.level_id === ctx_r1.level_id())("passed", plate_r4.leg === null);
    \u0275\u0275advance();
    \u0275\u0275attribute("points", plate_r4.outline);
    \u0275\u0275advance();
    \u0275\u0275conditional(plate_r4.map ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("points", plate_r4.outline);
    \u0275\u0275advance();
    \u0275\u0275attribute("d", plate_r4.line);
    \u0275\u0275advance();
    \u0275\u0275attribute("d", plate_r4.line);
  }
}
function ExploreRouteOverviewComponent_Conditional_0_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 8);
  }
  if (rf & 2) {
    const link_r5 = ctx.$implicit;
    \u0275\u0275attribute("d", link_r5.path);
  }
}
function ExploreRouteOverviewComponent_Conditional_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ExploreRouteOverviewComponent_Conditional_0_For_19_Template_button_click_0_listener() {
      const plate_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showLevel(plate_r7.level_id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plate_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("left", plate_r7.label.x, "%")("top", plate_r7.label.y, "%");
    \u0275\u0275classProp("opacity-60", plate_r7.leg === null)("ring-2", plate_r7.level_id === ctx_r1.level_id())("ring-info", plate_r7.level_id === ctx_r1.level_id());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(1, 12, "EXPLORE.WAYFINDING_SHOW_LEVEL", \u0275\u0275pureFunction1(15, _c13, plate_r7.name)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", plate_r7.name, " ");
  }
}
function ExploreRouteOverviewComponent_Conditional_0_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20)(1, "icon", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const link_r8 = ctx.$implicit;
    \u0275\u0275styleProp("left", link_r8.label.x, "%")("top", link_r8.label.y, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(link_r8.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", link_r8.name, " ");
  }
}
function ExploreRouteOverviewComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "button", 2, 0);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function ExploreRouteOverviewComponent_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "h2", 3);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 4)(10, "div", 5);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(11, "svg", 6);
    \u0275\u0275repeaterCreate(12, ExploreRouteOverviewComponent_Conditional_0_For_13_Template, 6, 9, ":svg:g", 7, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275repeaterCreate(14, ExploreRouteOverviewComponent_Conditional_0_For_15_Template, 1, 1, ":svg:path", 8, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275element(16, "path", 9)(17, "path", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(18, ExploreRouteOverviewComponent_Conditional_0_For_19_Template, 3, 17, "button", 11, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275repeaterCreate(20, ExploreRouteOverviewComponent_Conditional_0_For_21_Template, 4, 6, "span", 12, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const drawing_r9 = ctx;
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 9, "COMMON.CLOSE"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 11, "EXPLORE.WAYFINDING_OVERVIEW"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", drawing_r9.width)("aspect-ratio", drawing_r9.ratio);
    \u0275\u0275advance();
    \u0275\u0275attribute("viewBox", drawing_r9.box);
    \u0275\u0275advance();
    \u0275\u0275repeater(drawing_r9.plates);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(drawing_r9.links);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("d", drawing_r9.start);
    \u0275\u0275advance();
    \u0275\u0275attribute("d", drawing_r9.end);
    \u0275\u0275advance();
    \u0275\u0275repeater(drawing_r9.plates);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(drawing_r9.links);
  }
}
var ExploreRouteOverviewComponent = class _ExploreRouteOverviewComponent {
  constructor() {
    this._state = inject(ExploreStateService);
    this.wayfinding = inject(ExploreWayfindingService);
    this._close_button = viewChild(
      "close_button",
      ...ngDevMode ? [{ debugName: "_close_button" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level_id = computed(
      () => this._state.level()?.id || "",
      ...ngDevMode ? [{ debugName: "level_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.drawing = computed(
      () => {
        const stack = this.wayfinding.stack();
        return stack ? this._drawing(stack) : null;
      },
      ...ngDevMode ? [{ debugName: "drawing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    const folders = /* @__PURE__ */ new Set();
    for (const plate of this.wayfinding.stack()?.plates || []) {
      const map = this.wayfinding.levelMap(plate.level_id);
      const url = map ? new URL(map, location.href) : null;
      if (url?.origin !== location.origin)
        continue;
      const folder = url.pathname.slice(0, url.pathname.lastIndexOf("/") + 1);
      if (folder !== "/" && !/[;,\s]/.test(folder))
        folders.add(folder);
    }
    folders.forEach((folder) => setAuthCookie(folder));
    const return_focus = document.activeElement;
    afterNextRender(() => this._close_button()?.nativeElement.focus());
    inject(DestroyRef).onDestroy(() => {
      if (return_focus instanceof HTMLElement && return_focus.isConnected) {
        return_focus.focus();
      }
    });
  }
  /** Show a level on the map, in place of the overview */
  showLevel(level_id) {
    this.wayfinding.showLevel(level_id);
  }
  close() {
    this.wayfinding.overview.set(false);
  }
  _drawing(stack) {
    const { x, y, w, h } = stack.view;
    const percent = (p) => ({
      x: (p.x - x) / w * 100,
      y: (p.y - y) / h * 100
    });
    const dot = (p) => `M${p.x} ${p.y}h0`;
    return {
      box: `${x} ${y} ${w} ${h}`,
      ratio: `${w} / ${h}`,
      // As large as fits the stage, which is a size container
      width: `min(100cqw, calc(100cqh * ${w / h}))`,
      plates: stack.plates.map((plate) => __spreadProps(__spreadValues({}, plate), {
        name: this.wayfinding.levelName(plate.level_id),
        map: this.wayfinding.levelMap(plate.level_id),
        // The map is drawn 1000 units wide and scaled down, as Chrome
        // draws an SVG image at the size it is given before it scales
        transform: `matrix(${plate.matrix.join(" ")}) scale(0.001)`,
        label: percent(plate.corner)
      })),
      links: stack.links.map((link) => ({
        path: `M${link.from.x} ${link.from.y}L${link.to.x} ${link.to.y}`,
        icon: link.transfer.kind === "lift" ? "elevator" : "stairs",
        name: link.transfer.name,
        label: percent({
          x: (link.from.x + link.to.x) / 2,
          y: (link.from.y + link.to.y) / 2
        })
      })),
      start: dot(stack.start),
      end: dot(stack.end)
    };
  }
  static {
    this.\u0275fac = function ExploreRouteOverviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreRouteOverviewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreRouteOverviewComponent, selectors: [["explore-route-overview"]], viewQuery: function ExploreRouteOverviewComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._close_button, _c013, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, hostVars: 2, hostBindings: function ExploreRouteOverviewComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function ExploreRouteOverviewComponent_keydown_escape_HostBindingHandler() {
          return ctx.close();
        }, \u0275\u0275resolveDocument);
      }
      if (rf & 2) {
        \u0275\u0275classProp("evacuation", ctx.wayfinding.variant() === "evacuation");
      }
    }, decls: 1, vars: 1, consts: [["close_button", ""], [1, "absolute", "start-3", "top-3", "z-10", "flex", "items-center", "gap-2"], ["icon", "", "ripple", "", "close", "", 1, "bg-base-100", "shadow", 3, "click"], [1, "font-medium"], [1, "stage", "h-full", "w-full", "pt-14", "pr-4", "pb-36", "pl-28", "md:pr-[21rem]", "md:pb-6", "md:pl-40"], [1, "relative", "m-auto"], ["aria-hidden", "true", 1, "absolute", "inset-0", "h-full", "w-full", "overflow-visible"], [1, "plate", 3, "current", "passed"], ["vector-effect", "non-scaling-stroke", 1, "link"], ["vector-effect", "non-scaling-stroke", 1, "start"], ["vector-effect", "non-scaling-stroke", 1, "end"], ["level", "", "type", "button", 1, "bg-base-100", "border-base-300", "absolute", "max-w-24", "-translate-x-[calc(100%+0.75rem)]", "-translate-y-1/2", "rounded", "border", "px-2", "py-1", "text-sm", "leading-tight", "font-medium", "shadow", "md:max-w-36", "md:truncate", 3, "opacity-60", "ring-2", "ring-info", "left", "top"], ["link", "", 1, "bg-base-100", "absolute", "flex", "translate-x-2", "-translate-y-1/2", "items-center", "gap-1", "rounded-full", "px-2", "py-0.5", "text-xs", "shadow", 3, "left", "top"], [1, "plate", 3, "click"], [1, "plate-base"], ["width", "1000", "height", "1000", "preserveAspectRatio", "none"], ["vector-effect", "non-scaling-stroke", 1, "plate-edge"], ["vector-effect", "non-scaling-stroke", 1, "route-casing"], ["vector-effect", "non-scaling-stroke", 1, "route-line"], ["level", "", "type", "button", 1, "bg-base-100", "border-base-300", "absolute", "max-w-24", "-translate-x-[calc(100%+0.75rem)]", "-translate-y-1/2", "rounded", "border", "px-2", "py-1", "text-sm", "leading-tight", "font-medium", "shadow", "md:max-w-36", "md:truncate", 3, "click"], ["link", "", 1, "bg-base-100", "absolute", "flex", "translate-x-2", "-translate-y-1/2", "items-center", "gap-1", "rounded-full", "px-2", "py-0.5", "text-xs", "shadow"], [1, "text-base"]], template: function ExploreRouteOverviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, ExploreRouteOverviewComponent_Conditional_0_Template, 22, 13);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.drawing()) ? 0 : -1, tmp_0_0);
      }
    }, dependencies: [IconComponent, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  background-color: var(--%NS%base-200, #f3f4f6);\n}\n.stage[_ngcontent-%COMP%] {\n  display: flex;\n  container-type: size;\n}\n.plate[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.plate-base[_ngcontent-%COMP%] {\n  fill: var(--%NS%base-100, #fff);\n}\nimage[_ngcontent-%COMP%] {\n  opacity: 0.55;\n}\n.passed[_ngcontent-%COMP%]   image[_ngcontent-%COMP%] {\n  opacity: 0.25;\n}\n.passed[_ngcontent-%COMP%]   .plate-edge[_ngcontent-%COMP%] {\n  stroke-dasharray: 4 4;\n}\n.plate-edge[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--%NS%base-300, #d1d5db);\n  stroke-width: 1.5px;\n}\n.plate[_ngcontent-%COMP%]:hover   .plate-edge[_ngcontent-%COMP%], \n.plate.current[_ngcontent-%COMP%]   .plate-edge[_ngcontent-%COMP%] {\n  stroke: var(--%NS%info, #0ea5e9);\n  stroke-width: 2.5px;\n}\npath[_ngcontent-%COMP%] {\n  fill: none;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.route-casing[_ngcontent-%COMP%] {\n  stroke: var(--%NS%base-100, #fff);\n  stroke-width: 9px;\n}\n.route-line[_ngcontent-%COMP%] {\n  stroke: var(--%NS%route, var(--%NS%secondary, #2563eb));\n  stroke-width: 4px;\n}\n.link[_ngcontent-%COMP%] {\n  stroke: var(--%NS%route, var(--%NS%secondary, #2563eb));\n  stroke-width: 3px;\n  stroke-dasharray: 2 7;\n  animation: _ngcontent-%COMP%_route-flow 0.8s linear infinite;\n}\n.start[_ngcontent-%COMP%] {\n  stroke: var(--%NS%info, #0ea5e9);\n  stroke-width: 14px;\n}\n.end[_ngcontent-%COMP%] {\n  stroke: var(--%NS%route, var(--%NS%secondary, #2563eb));\n  stroke-width: 16px;\n}\n.evacuation[_nghost-%COMP%] {\n  --%NS%route: var(--%NS%error, #dc2626);\n}\n@keyframes _ngcontent-%COMP%_route-flow {\n  to {\n    stroke-dashoffset: -9;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .link[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=explore-route-overview.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreRouteOverviewComponent, [{
    type: Component,
    args: [{ selector: "explore-route-overview", template: `
        @if (drawing(); as drawing) {
            <!-- First, so that focus order starts at the title and Close -->
            <div class="absolute start-3 top-3 z-10 flex items-center gap-2">
                <button
                    #close_button
                    icon
                    ripple
                    close
                    class="bg-base-100 shadow"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    (click)="close()"
                >
                    <icon>close</icon>
                </button>
                <h2 class="font-medium">
                    {{ 'EXPLORE.WAYFINDING_OVERVIEW' | translate }}
                </h2>
            </div>
            <div
                class="stage h-full w-full pt-14 pr-4 pb-36 pl-28 md:pr-[21rem] md:pb-6 md:pl-40"
            >
                <div
                    class="relative m-auto"
                    [style.width]="drawing.width"
                    [style.aspect-ratio]="drawing.ratio"
                >
                    <svg
                        class="absolute inset-0 h-full w-full overflow-visible"
                        [attr.viewBox]="drawing.box"
                        aria-hidden="true"
                    >
                        @for (plate of drawing.plates; track $index) {
                            <g
                                class="plate"
                                [class.current]="plate.level_id === level_id()"
                                [class.passed]="plate.leg === null"
                                (click)="showLevel(plate.level_id)"
                            >
                                <polygon
                                    class="plate-base"
                                    [attr.points]="plate.outline"
                                />
                                @if (plate.map) {
                                    <image
                                        [attr.href]="plate.map"
                                        width="1000"
                                        height="1000"
                                        preserveAspectRatio="none"
                                        [attr.transform]="plate.transform"
                                    />
                                }
                                <polygon
                                    class="plate-edge"
                                    [attr.points]="plate.outline"
                                    vector-effect="non-scaling-stroke"
                                />
                                <path
                                    class="route-casing"
                                    [attr.d]="plate.line"
                                    vector-effect="non-scaling-stroke"
                                />
                                <path
                                    class="route-line"
                                    [attr.d]="plate.line"
                                    vector-effect="non-scaling-stroke"
                                />
                            </g>
                        }
                        @for (link of drawing.links; track $index) {
                            <path
                                class="link"
                                [attr.d]="link.path"
                                vector-effect="non-scaling-stroke"
                            />
                        }
                        <path
                            class="start"
                            [attr.d]="drawing.start"
                            vector-effect="non-scaling-stroke"
                        />
                        <path
                            class="end"
                            [attr.d]="drawing.end"
                            vector-effect="non-scaling-stroke"
                        />
                    </svg>
                    @for (plate of drawing.plates; track $index) {
                        <button
                            level
                            type="button"
                            [class.opacity-60]="plate.leg === null"
                            class="bg-base-100 border-base-300 absolute max-w-24 -translate-x-[calc(100%+0.75rem)] -translate-y-1/2 rounded border px-2 py-1 text-sm leading-tight font-medium shadow md:max-w-36 md:truncate"
                            [class.ring-2]="plate.level_id === level_id()"
                            [class.ring-info]="plate.level_id === level_id()"
                            [style.left.%]="plate.label.x"
                            [style.top.%]="plate.label.y"
                            [attr.aria-label]="
                                'EXPLORE.WAYFINDING_SHOW_LEVEL'
                                    | translate: { level: plate.name }
                            "
                            (click)="showLevel(plate.level_id)"
                        >
                            {{ plate.name }}
                        </button>
                    }
                    @for (link of drawing.links; track $index) {
                        <span
                            link
                            class="bg-base-100 absolute flex translate-x-2 -translate-y-1/2 items-center gap-1 rounded-full px-2 py-0.5 text-xs shadow"
                            [style.left.%]="link.label.x"
                            [style.top.%]="link.label.y"
                        >
                            <icon class="text-base">{{ link.icon }}</icon>
                            {{ link.name }}
                        </span>
                    }
                </div>
            </div>
        }
    `, host: {
      "[class.evacuation]": 'wayfinding.variant() === "evacuation"',
      "(document:keydown.escape)": "close()"
    }, imports: [IconComponent, TranslatePipe], styles: ["/* angular:styles/component:css;a6dcd40ef419de85f79fad3552ea60eaebacd88790731c469103e35f9b23292f;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-route-overview.component.ts */\n:host {\n  display: block;\n  background-color: var(--base-200, #f3f4f6);\n}\n.stage {\n  display: flex;\n  container-type: size;\n}\n.plate {\n  cursor: pointer;\n}\n.plate-base {\n  fill: var(--base-100, #fff);\n}\nimage {\n  opacity: 0.55;\n}\n.passed image {\n  opacity: 0.25;\n}\n.passed .plate-edge {\n  stroke-dasharray: 4 4;\n}\n.plate-edge {\n  fill: none;\n  stroke: var(--base-300, #d1d5db);\n  stroke-width: 1.5px;\n}\n.plate:hover .plate-edge,\n.plate.current .plate-edge {\n  stroke: var(--info, #0ea5e9);\n  stroke-width: 2.5px;\n}\npath {\n  fill: none;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.route-casing {\n  stroke: var(--base-100, #fff);\n  stroke-width: 9px;\n}\n.route-line {\n  stroke: var(--route, var(--secondary, #2563eb));\n  stroke-width: 4px;\n}\n.link {\n  stroke: var(--route, var(--secondary, #2563eb));\n  stroke-width: 3px;\n  stroke-dasharray: 2 7;\n  animation: route-flow 0.8s linear infinite;\n}\n.start {\n  stroke: var(--info, #0ea5e9);\n  stroke-width: 14px;\n}\n.end {\n  stroke: var(--route, var(--secondary, #2563eb));\n  stroke-width: 16px;\n}\n:host(.evacuation) {\n  --route: var(--error, #dc2626);\n}\n@keyframes route-flow {\n  to {\n    stroke-dashoffset: -9;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .link {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=explore-route-overview.component.css.map */\n"] }]
  }], () => [], { _close_button: [{ type: ViewChild, args: ["close_button", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreRouteOverviewComponent, { className: "ExploreRouteOverviewComponent", filePath: "libs/explore/src/lib/explore-route-overview.component.ts", lineNumber: 235 });
})();

// libs/components/src/lib/map-canvas.component.ts
function MapCanvasComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "polygon", 1);
  }
  if (rf & 2) {
    const shape_r1 = ctx.$implicit;
    \u0275\u0275attribute("points", shape_r1.points)("fill", shape_r1.fill)("stroke", shape_r1.stroke);
  }
}
var MapCanvasComponent = class _MapCanvasComponent {
  constructor() {
    this._data = inject(MAP_FEATURE_DATA);
    this.shapes = computed(
      () => this._data.polygons().filter((polygon) => polygon.points?.length).map((polygon) => ({
        points: polygon.points.map(([x, y]) => `${x},${y}`).join(" "),
        fill: polygon.color + "80",
        stroke: shiftColorTowards(polygon.color, "#888888", 0.5)
      })),
      ...ngDevMode ? [{ debugName: "shapes" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function MapCanvasComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapCanvasComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapCanvasComponent, selectors: [["", "map-canvas", ""]], hostAttrs: [1, "block", "h-full", "w-full"], decls: 3, vars: 0, consts: [["viewBox", "0 0 1 1", "preserveAspectRatio", "none", "aria-hidden", "true", 1, "block", "h-full", "w-full"], ["stroke-width", "3", "vector-effect", "non-scaling-stroke"]], template: function MapCanvasComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElementStart(0, "svg", 0);
        \u0275\u0275repeaterCreate(1, MapCanvasComponent_For_2_Template, 1, 3, ":svg:polygon", 1, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.shapes());
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapCanvasComponent, [{
    type: Component,
    args: [{
      selector: "[map-canvas]",
      host: { class: "block h-full w-full" },
      template: `
        <svg
            class="block h-full w-full"
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            aria-hidden="true"
        >
            @for (shape of shapes(); track $index) {
                <polygon
                    stroke-width="3"
                    vector-effect="non-scaling-stroke"
                    [attr.points]="shape.points"
                    [attr.fill]="shape.fill"
                    [attr.stroke]="shape.stroke"
                />
            }
        </svg>
    `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapCanvasComponent, { className: "MapCanvasComponent", filePath: "libs/components/src/lib/map-canvas.component.ts", lineNumber: 46 });
})();

// libs/explore/src/lib/explore-sensor-info.component.ts
function ExploreSensorInfoComponent_ng_template_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "icon");
    \u0275\u0275text(2, "thermostat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx_r0.temp(), "\u02DA", ctx_r0.temp_unit());
  }
}
function ExploreSensorInfoComponent_ng_template_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "icon");
    \u0275\u0275text(2, "opacity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r0.humidity(), "%");
  }
}
function ExploreSensorInfoComponent_ng_template_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "icon", 6);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3, "error");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("label", \u0275\u0275pipeBind1(2, 1, "EXPLORE.SENSORS_TEMP_HIGH"));
  }
}
function ExploreSensorInfoComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275conditionalCreate(1, ExploreSensorInfoComponent_ng_template_4_Conditional_1_Template, 5, 2, "div", 3);
    \u0275\u0275conditionalCreate(2, ExploreSensorInfoComponent_ng_template_4_Conditional_2_Template, 5, 1, "div", 3);
    \u0275\u0275conditionalCreate(3, ExploreSensorInfoComponent_ng_template_4_Conditional_3_Template, 4, 3, "div", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.temp() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.humidity() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.temp() > 82 ? 3 : -1);
  }
}
var shown_id = "";
var ExploreSensorInfoComponent = class _ExploreSensorInfoComponent extends AsyncHandler {
  constructor() {
    super();
    this._details = inject(MAP_FEATURE_DATA);
    this.temp = signal(
      this._details.temp || 0,
      ...ngDevMode ? [{ debugName: "temp" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.temp_unit = signal(
      this._details.temp_unit || "C",
      ...ngDevMode ? [{ debugName: "temp_unit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.humidity = signal(
      this._details.humidity || 0,
      ...ngDevMode ? [{ debugName: "humidity" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show = computed(
      () => shown_id === this._details.id,
      ...ngDevMode ? [{ debugName: "show" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.setShow = (value) => {
      this.timeout("show", () => shown_id = value ? this._details.id : "");
    };
  }
  static {
    this.\u0275fac = function ExploreSensorInfoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreSensorInfoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreSensorInfoComponent, selectors: [["explore-sensor-info"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 6, vars: 4, consts: [["stats", ""], ["icon", "", "ripple", "", "customTooltip", "", "yPosition", "center", "xPosition", "center", 1, "bg-base-100", "pointer-events-auto", "absolute", "top-1/2", "left-1/2", "h-7", "w-7", "min-w-0", "-translate-x-1/2", "-translate-y-1/2", "shadow-sm", 3, "pointerdown", "pointerup", "click", "content"], [1, "border-base-200", "bg-base-100", "absolute", "top-1/2", "left-1/2", "-translate-x-1/2", "-translate-y-1/2", "rounded-lg", "border", "p-2", "text-xl"], [1, "flex", "items-center", "space-x-2", "pr-2", "whitespace-nowrap"], [1, "border-base-200", "bg-base-100", "absolute", "top-0", "right-0", "translate-x-1/2", "-translate-y-1/2", "rounded-full", "border"], [1, ""], [1, "text-error", "text-xl", 3, "label"]], template: function ExploreSensorInfoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "button", 1);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275listener("pointerdown", function ExploreSensorInfoComponent_Template_button_pointerdown_0_listener($event) {
          return $event.stopPropagation();
        })("pointerup", function ExploreSensorInfoComponent_Template_button_pointerup_0_listener($event) {
          return $event.stopPropagation();
        })("click", function ExploreSensorInfoComponent_Template_button_click_0_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(2, "icon");
        \u0275\u0275text(3, " visibility ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(4, ExploreSensorInfoComponent_ng_template_4_Template, 4, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const stats_r2 = \u0275\u0275reference(5);
        \u0275\u0275property("content", stats_r2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "EXPLORE.SENSORS_SHOW"));
      }
    }, dependencies: [CustomTooltipComponent, IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSensorInfoComponent, [{
    type: Component,
    args: [{ selector: "explore-sensor-info", template: `
        <button
            [attr.aria-label]="'EXPLORE.SENSORS_SHOW' | translate"
            icon
            ripple
            customTooltip
            [content]="stats"
            yPosition="center"
            xPosition="center"
            class="bg-base-100 pointer-events-auto absolute top-1/2 left-1/2 h-7 w-7 min-w-0 -translate-x-1/2 -translate-y-1/2 shadow-sm"
            (pointerdown)="$event.stopPropagation()"
            (pointerup)="$event.stopPropagation()"
            (click)="$event.stopPropagation()"
        >
            <icon> visibility </icon>
        </button>
        <ng-template #stats>
            <div
                class="border-base-200 bg-base-100 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg border p-2 text-xl"
            >
                @if (temp()) {
                    <div
                        class="flex items-center space-x-2 pr-2 whitespace-nowrap"
                    >
                        <icon>thermostat</icon>
                        <div class="">{{ temp() }}\u02DA{{ temp_unit() }}</div>
                    </div>
                }
                @if (humidity()) {
                    <div
                        class="flex items-center space-x-2 pr-2 whitespace-nowrap"
                    >
                        <icon>opacity</icon>
                        <div class="">{{ humidity() }}%</div>
                    </div>
                }
                @if (temp() > 82) {
                    <div
                        class="border-base-200 bg-base-100 absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 rounded-full border"
                    >
                        <icon
                            class="text-error text-xl"
                            [label]="'EXPLORE.SENSORS_TEMP_HIGH' | translate"
                            >error</icon
                        >
                    </div>
                }
            </div>
        </ng-template>
    `, imports: [CustomTooltipComponent, IconComponent, TranslatePipe] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreSensorInfoComponent, { className: "ExploreSensorInfoComponent", filePath: "libs/explore/src/lib/explore-sensor-info.component.ts", lineNumber: 72 });
})();

// libs/explore/src/lib/explore-zones.service.ts
var ExploreZonesService = class _ExploreZonesService extends AsyncHandler {
  constructor() {
    super();
    this._state = inject(ExploreStateService);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._injector = inject(Injector);
    this._abort = new AbortController();
    this._count_key = {};
    this._location = {};
    this._label_location = {};
    this._capacity = {};
    this._draw = {};
    this._points = {};
    this._polygons = signal(
      [],
      ...ngDevMode ? [{ debugName: "_polygons" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._area_data = signal(
      null,
      ...ngDevMode ? [{ debugName: "_area_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._zone_data = signal(
      null,
      ...ngDevMode ? [{ debugName: "_zone_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const bld = this._org.active_building();
      const lvl = this._state.level();
      const { is_public } = this._state.options();
      if (!bld || !lvl || is_public)
        return;
      untracked(() => this._bindToLevel(lvl.id));
    });
    effect(() => {
      this._area_data();
      this._zone_data();
      this._state.spaces();
      this.timeout("parse_data", () => this._parseBindingData(), 100);
    });
    this.init();
  }
  ngOnDestroy() {
    this._abort.abort();
    super.ngOnDestroy();
  }
  async init() {
    await firstValueWhere(this._org.initialised, (_) => !!_, this._injector);
    const signal2 = this._abort.signal;
    const zone_metadata = await Promise.all(this._org.levels.map((bld) => metadata_exports.show({ id: bld.id, name: "map_regions" }, { signal: signal2 }).then(orThrow).then((data) => data["map_regions"]).catch(() => null)));
    if (signal2.aborted)
      return;
    this._capacity = {};
    this._count_key = {};
    this._location = {};
    this._label_location = {};
    this._draw = {};
    this._points = {};
    const use_zone_polygons = this._settings.get("app.explore.use_zone_polygons");
    for (const zone of zone_metadata) {
      const areas = zone?.details?.areas;
      if (!areas)
        continue;
      for (const area of areas) {
        const id = area.map_id || area.id;
        const { capacity, hide_label, label_location, draw_polygon, area_count_key } = area.properties || {};
        const { coordinates } = area.geometry || {};
        this._capacity[id] = capacity || 100;
        this._count_key[id] = area_count_key || "";
        this._location[id] = coordinates?.length ? getCenterPoint(coordinates) : null;
        this._label_location[id] = hide_label === false ? label_location || this._location[id] : null;
        this._draw[id] = !!draw_polygon || use_zone_polygons;
        this._points[id] = coordinates || [];
      }
    }
    this._state.setFeatures("zones-canvas", [
      {
        track_id: "zones-canvas",
        location: { x: 0, y: 0, w: 1, h: 1 },
        content: MapCanvasComponent,
        full_size: true,
        data: {
          polygons: this._polygons.asReadonly()
        }
      }
    ]);
    this._parseBindingData();
  }
  _bindToLevel(zone_id) {
    this.unsub("binding");
    this.unsub("zone-binding");
    this._area_data.set(null);
    this._zone_data.set(null);
    this._state.setLabels("zones", []);
    this._updateStatus({});
    const mod = this._org.module("area_management", "AreaManagement");
    if (!mod)
      return;
    const bind_areas = mod.variable(`${zone_id}:areas`);
    const bind_zone = mod.variable(`${zone_id}`);
    this.subscription("binding", bind_areas.subscribe((d) => this._area_data.set(d)));
    this.subscription("zone-binding", bind_zone.subscribe((d) => this._zone_data.set(d)));
  }
  _parseBindingData() {
    const areas = this._area_data()?.value || [];
    const zones = (this._zone_data()?.value || []).filter((_) => _.location === "area");
    this.parseData([...areas, ...zones]);
  }
  parseData(value = []) {
    const labels = [];
    const features = [];
    const statuses = {};
    const temp_unit = this._settings.get("app.use_imperial_units") ? "F" : "C";
    const count_key = this._settings.get("app.explore.area_count_key") || "count";
    const show_zone_labels = this._settings.get("app.explore.show_zone_labels");
    const show_sensor_info = this._settings.get("app.explore.show_zone_sensor_info");
    const room_ids = new Set(this._state.spaces().flatMap((space) => [space.id, space.map_id]).filter((id) => !!id));
    for (const zone of value) {
      const id = zone.map_id || zone.area_id;
      const has_room = room_ids.has(zone.area_id) || !!zone.map_id && room_ids.has(zone.map_id);
      const capacity = zone.capacity || this._capacity[id] || 100;
      const count = Number(zone[this._count_key[id] || count_key] ?? 0);
      const filled = count / capacity;
      if (!has_room) {
        statuses[id] = zone.at_location ? "busy" : filled < 0.4 ? "free" : filled < 0.75 ? "pending" : "busy";
      }
      if (!this._location[id])
        continue;
      let content = "";
      if (zone.count) {
        content += i18n("EXPLORE.DEVICE_COUNT", { count: zone.count }) + "\n";
      }
      if (zone.temperature != null)
        content += i18n("EXPLORE.SENSORS_TEMP", {
          value: `${zone.temperature} \xB0${temp_unit}
`
        });
      if (zone.people_count > 0)
        content += i18n("COMMON.PEOPLE_COUNT", {
          count: `${zone.people_count_sum}
`
        });
      if (zone.humidity != null)
        content += i18n("EXPLORE.SENSORS_HUMIDITY", {
          value: `${zone.humidity}
`
        });
      if (zone.queue_size)
        content += i18n("EXPLORE.SENSORS_QUEUE", {
          value: `${zone.queue_size}
`
        });
      if (zone.counter)
        content += i18n("EXPLORE.SENSORS_COUNT", {
          value: `${zone.counter}
`
        });
      if (!has_room && this._label_location[id] && show_zone_labels) {
        labels.push({
          location: this._label_location[id],
          content,
          z_index: 100
        });
      }
      if (has_room && show_sensor_info && (zone.temperature != null || zone.humidity != null)) {
        features.push({
          track_id: `sensors:${id}`,
          location: this._location[id],
          content: ExploreSensorInfoComponent,
          data: {
            id,
            temp: zone.temperature ?? 10,
            temp_unit,
            humidity: zone.humidity ?? 10
          },
          z_index: 100
        });
      }
    }
    this._state.setLabels("zones", labels);
    this._updateStatus(statuses, features);
  }
  _updateStatus(statuses, sensor_features = []) {
    const style_map = {};
    const features = [];
    const colours = this._settings.get("app.explore.colors") || {};
    const polygons = [];
    for (const [zone_id, status] of Object.entries(statuses)) {
      const colour = colours[`zone-${status}`] || colours[status] || DEFAULT_COLOURS[status];
      if (this._draw[zone_id]) {
        polygons.push({
          name: zone_id,
          points: this._points[zone_id],
          color: colour
        });
      } else if (this._state.has("style", zone_id, ["zones", "zones-styles"])) {
        features.push({
          location: zone_id,
          content: ExploreIconComponent,
          data: {
            icon: { content: "pin_drop" }
          },
          full_size: true,
          z_index: 98
        });
      } else {
        style_map[`#${zone_id}`] = {
          fill: colour,
          opacity: 0.6
        };
      }
    }
    this._polygons.set(polygons);
    this._state.setFeatures("zones", features);
    this._state.setFeatures("sensors", sensor_features);
    this._state.setStyles("zones-styles", style_map);
  }
  static {
    this.\u0275fac = function ExploreZonesService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreZonesService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreZonesService, factory: _ExploreZonesService.\u0275fac });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreZonesService, [{
    type: Injectable
  }], () => [], null);
})();
function getCenterPoint(points) {
  const [first_x, first_y] = points[0];
  let x_min = first_x;
  let x_max = first_x;
  let y_min = first_y;
  let y_max = first_y;
  for (const [x, y] of points) {
    x_min = Math.min(x_min, x);
    x_max = Math.max(x_max, x);
    y_min = Math.min(y_min, y);
    y_max = Math.max(y_max, y);
  }
  return {
    x: x_min + (x_max - x_min) / 2,
    y: y_min + (y_max - y_min) / 2
  };
}

// libs/explore/src/lib/explore-search.service.ts
var EMERGENCY_CONTACTS_CATEGORY_NAME = "_EMERGENCY_CONTACTS_";
var ASCENDING_NAME_SORTER = new Intl.Collator(void 0, {
  numeric: true,
  sensitivity: "base"
});
function queryAssetCategoriesLocal(query = {}, options = {}) {
  return asset_categories_exports.query(query, { signal: options.signal }).then(orThrow).then((_) => [..._]);
}
function queryAssetTypesLocal(query = {}, options = {}) {
  return asset_types_exports.query(query, { signal: options.signal }).then(orThrow).then((_) => [..._]);
}
function queryAssetsLocal(query = {}, options = {}) {
  return assets_exports.query(query, { signal: options.signal }).then(orThrow).then((_) => [..._]);
}
var TYPES = ["space", "feature", "contact", "user"];
function typeIndex(item) {
  return TYPES.indexOf(item.is_role ? "contact" : item.type);
}
function deskSearchResult(desk) {
  const map_id = desk.map_id || desk.id;
  return {
    id: map_id,
    type: "feature",
    email: desk.assigned_to,
    description: map_id,
    name: desk.name || map_id,
    zone: desk.zone?.id || ""
  };
}
function compareSearchResultsAscending(item_a, item_b) {
  return ASCENDING_NAME_SORTER.compare(item_a.name || "", item_b.name || "") || ASCENDING_NAME_SORTER.compare(item_a.description || "", item_b.description || "") || typeIndex(item_a) - typeIndex(item_b);
}
function sortGlobalSearchResults(results, local_zones) {
  const local_zone_set = new Set(local_zones.filter((_) => !!_));
  const local_contacts = results.filter((_) => _.is_role && !!_.zone && local_zone_set.has(_.zone || "")).sort(compareSearchResultsAscending);
  const remaining_results = results.filter((_) => !(_.is_role && !!_.zone && local_zone_set.has(_.zone || ""))).sort(compareSearchResultsAscending);
  return [...local_contacts, ...remaining_results];
}
var ExploreSearchService = class _ExploreSearchService {
  /** Extract zones from in-progress bookings */
  _getInProgressZones(bookings) {
    if (!bookings?.length)
      return [];
    const zones = [];
    for (const booking of bookings) {
      if (booking instanceof CalendarEvent) {
        if (booking.system?.zones?.length) {
          zones.push(...booking.system.zones);
        }
        booking.resources?.forEach((r) => {
          if (r.zones?.length) {
            zones.push(...r.zones);
          }
        });
      } else if (booking instanceof Booking) {
        if (booking.zones?.length) {
          zones.push(...booking.zones);
        }
      }
    }
    return zones.filter((z) => this._org.levelWithID([z]));
  }
  _getPriorityZones(bookings, current_level_id) {
    return Array.from(/* @__PURE__ */ new Set([
      ...current_level_id ? [current_level_id] : [],
      ...this._getInProgressZones(bookings)
    ]));
  }
  hideItem(name) {
    const hide_items = this._settings.get("app.hide_global_search_items") || [];
    return hide_items.includes(name);
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._maps_people = inject(MapsPeopleService);
    this._state = inject(ExploreStateService);
    this._injector = inject(Injector);
    this._initialised = this._org.initialised;
    this._building = this._org.active_building;
    this._building_id = computed(
      () => this._building()?.id,
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._maps_people_available = this._maps_people.available;
    this._in_progress_bookings = signal(
      [],
      ...ngDevMode ? [{ debugName: "_in_progress_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._emergency_contacts = signal(
      [],
      ...ngDevMode ? [{ debugName: "_emergency_contacts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._filter = signal(
      "",
      ...ngDevMode ? [{ debugName: "_filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._debounced_filter = debounced(this._filter, 400);
    this._slow_debounced_filter = debounced(this._filter, 1e3);
    this.emergency_contacts = this._emergency_contacts.asReadonly();
    this._asset_based_contacts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_asset_based_contacts" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: async ({ params: building_id, abortSignal }) => {
        const options = { signal: abortSignal };
        const categories = await queryAssetCategoriesLocal({}, options).catch(() => []);
        const category = categories.find((c) => c.name === EMERGENCY_CONTACTS_CATEGORY_NAME) || null;
        if (!category)
          return [];
        const groups = await queryAssetTypesLocal({ zone_id: building_id, q: `"${category.name}"` }, options).catch(() => []);
        const asset_type = groups.find((g) => g.name === EMERGENCY_CONTACTS_CATEGORY_NAME && g.category_id === category.id) || null;
        if (!asset_type)
          return [];
        const assets = await queryAssetsLocal({ zone_id: building_id, type_id: asset_type.id, limit: 200 }, options).catch(() => []);
        return assets.filter((a) => a.asset_type_id === asset_type.id).map((a) => {
          const zones = [...a.zones || []];
          const zone = this._org.levelWithID(zones) || this._org.buildings.find((_) => zones.includes(_.id));
          const other_data = jsonRecord(a.other_data);
          return {
            id: a.id,
            name: a.identifier || "",
            email: jsonText(other_data["email"]),
            phone: jsonText(other_data["phone"]),
            roles: jsonStrings(other_data["roles"]),
            zone: zone?.id,
            zone_name: zone?.display_name || zone?.name
          };
        });
      }
    }));
    this._legacy_metadata_contacts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_legacy_metadata_contacts" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: async ({ params: id, abortSignal }) => {
        const { details } = await metadata_exports.show({ id, name: "emergency_contacts" }, { signal: abortSignal }).then(orThrow).then((data2) => data2["emergency_contacts"] ?? { details: {} }).catch(() => ({
          details: { contacts: [], migrated: false }
        }));
        const data = details;
        if (data?.migrated)
          return [];
        return data?.contacts || [];
      }
    }));
    this._role_assigned_contacts = computed(
      () => {
        const asset_contacts = this._asset_based_contacts.value() ?? [];
        if (asset_contacts.length > 0)
          return asset_contacts;
        return this._legacy_metadata_contacts.value() ?? [];
      },
      ...ngDevMode ? [{ debugName: "_role_assigned_contacts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._user_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_user_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({ q: this._debounced_filter.value() }),
      loader: ({ params: { q }, abortSignal }) => q?.length > 2 ? this.search_fn(q, abortSignal).catch(() => []) : Promise.resolve([])
    }));
    this._space_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_space_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({ q: this._debounced_filter.value() }),
      loader: ({ params: { q }, abortSignal }) => q?.length > 2 ? systems_exports.query({ q, zone_id: [this._org.organisation.id] }, { signal: abortSignal }).then(orThrowPage).then(({ data }) => data.filter((_) => _.map_id).map((_) => new Space(__spreadProps(__spreadValues({}, _), {
        level: this._org.levelWithID(_.zones)
      })))).catch(() => []) : Promise.resolve([])
    }));
    this._desk_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_desk_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: ({ params: id, abortSignal }) => {
        if (this._settings.get("app.desks.use_assets")) {
          const levels = this._org.levelsForBuilding(untracked(this._building));
          return queryDeskAssetsInZone(id, { signal: abortSignal }).then((assets) => assets.map((asset) => deskFromAsset(asset, levels.find((level) => level.id === asset.zone_id)))).catch(() => []);
        }
        return metadata_exports.childrenMetadata({ id, name: "desks" }, { signal: abortSignal }).then(orThrow).then((i) => flatten(i.map((j) => jsonRecords(j.metadata["desks"]?.details).map((k) => new Desk(__spreadProps(__spreadValues({}, k), { zone: j.zone })))))).catch(() => []);
      }
    }));
    this._maps_people_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_maps_people_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({
        available: this._maps_people_available(),
        q: this._slow_debounced_filter.value(),
        bld: this._building_id()
      }),
      loader: async ({ params: { available, q } }) => {
        const list = available && q.length > 2 ? await mapsindoors?.services.LocationsService.getLocations({ q }) : [];
        return (list || []).map((_) => ({
          id: _.properties?.externalId || _.properties?.roomId || _.roomId || _.id,
          map_id: _.properties?.externalId || _.properties?.roomId || _.roomId || "",
          type: "feature",
          name: _.properties?.name || "",
          description: `${_.properties?.roomId} , Level ${_.properties?.floorName}`
        }));
      }
    }));
    this._map_features = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_map_features" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._building_id() || void 0,
      loader: async ({ params: id, abortSignal }) => {
        const data = await metadata_exports.childrenMetadata({ id, name: "map_features" }, { signal: abortSignal }).then(orThrow).catch(() => []);
        const list = [];
        for (const item of data) {
          const metadata = item.metadata.map_features;
          if (!metadata)
            continue;
          for (const feature of jsonRecords(metadata.details)) {
            list.push({
              id: jsonText(feature["id"]),
              type: "feature",
              name: jsonText(feature["name"]),
              description: "",
              zone: item.zone?.id
            });
          }
        }
        return list;
      }
    }));
    this._poi_metadata = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_poi_metadata" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._initialised() || void 0,
      loader: () => loadPointsOfInterest(this._org.organisation.id)
    }));
    this._poi_list = computed(
      () => {
        const bld = this._building();
        const metadata = this._poi_metadata.value();
        if (!bld?.id || !metadata)
          return [];
        const mapping = metadata.details || {};
        const levels = this._org.levelsForBuilding(bld);
        const list = flatten(levels.map((lvl) => mapping[lvl.id] || []));
        return list.filter((_) => _.can_search);
      },
      ...ngDevMode ? [{ debugName: "_poi_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._points_of_interest = computed(
      () => this._poi_list().map((item) => ({
        id: item.location || item.id,
        type: "feature",
        name: item.name,
        description: "",
        zone: item.level_id
      })),
      ...ngDevMode ? [{ debugName: "_points_of_interest" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search_results = computed(
      () => {
        const search = this._filter().toLowerCase();
        const spaces = this._space_search.value() ?? [];
        const desks = this._desk_search.value() ?? [];
        const users = this._user_search.value() ?? [];
        const contacts = this._emergency_contacts();
        const roled_contacts = this._role_assigned_contacts();
        const features = this._map_features.value() ?? [];
        const mapspeople_items = this._maps_people_search.value() ?? [];
        const points_of_interest = this._points_of_interest();
        const current_level = this._state.level();
        const in_progress_bookings = this._in_progress_bookings();
        let results = [];
        if (!this.hideItem("mapspeople"))
          results = results.concat(mapspeople_items);
        if (!this.hideItem("spaces")) {
          results = results.concat(spaces.map((s) => ({
            id: s.id,
            type: "space",
            email: s.email,
            name: s.display_name || s.name,
            description: `Capacity: ${s.capacity} `,
            zone: s.level?.id || ""
          })));
        }
        if (!this.hideItem("desks")) {
          results = results.concat(desks.map(deskSearchResult));
        }
        if (!this.hideItem("emergency_contacts")) {
          results = results.concat(flatten(roled_contacts.map((u) => u.roles.map((role) => ({
            id: u.email,
            type: role || "contact",
            is_role: true,
            name: u.name,
            email: u.email,
            description: u.email,
            zone: u.zone,
            zone_name: u.zone_name
          })))));
        }
        if (!this.hideItem("features")) {
          results = results.concat(features.filter((_) => _.name.toLowerCase().includes(search)).map((s) => ({
            id: s.id,
            type: "feature",
            name: s.name,
            description: "",
            zone: s.zone?.id,
            level_name: s.zone?.display_name || s.zone?.name
          })));
        }
        if (!this.hideItem("points_of_interest"))
          results = results.concat(points_of_interest);
        if (!this.hideItem("contacts")) {
          results = results.concat(contacts.map((u) => ({
            id: u.email,
            type: u.type || "contact",
            is_role: true,
            name: u.name,
            email: u.email,
            description: u.email
          })));
        }
        if (!this.hideItem("users")) {
          results = results.concat(users.map((u) => ({
            id: u.email,
            type: "user",
            name: u.name,
            email: u.email,
            description: u.email
          })));
        }
        results = results.filter((_) => _.name.toLowerCase().includes(search) || _.description.toLowerCase().includes(search) || (_.email || "").toLowerCase().includes(search) || _.type.toLowerCase().includes(search) || _.zone_name?.toLowerCase().includes(search));
        const in_progress_zones = this._getInProgressZones(in_progress_bookings);
        results.sort((a, b) => {
          if (current_level?.id) {
            const a_on_level = a.zone === current_level.id;
            const b_on_level = b.zone === current_level.id;
            if (a_on_level && !b_on_level)
              return -1;
            if (!a_on_level && b_on_level)
              return 1;
          }
          if (in_progress_zones.length > 0) {
            const a_near_booking = in_progress_zones.includes(a.zone);
            const b_near_booking = in_progress_zones.includes(b.zone);
            if (a_near_booking && !b_near_booking)
              return -1;
            if (!a_near_booking && b_near_booking)
              return 1;
          }
          return typeIndex(a) - typeIndex(b) || a.name.localeCompare(b.name);
        });
        return results;
      },
      ...ngDevMode ? [{ debugName: "search_results" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.global_search_results = computed(
      () => sortGlobalSearchResults(this.search_results(), this._getPriorityZones(this._in_progress_bookings(), this._state.level()?.id)),
      ...ngDevMode ? [{ debugName: "global_search_results" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._filter() !== this._debounced_filter.value() || this._user_search.isLoading() || this._space_search.isLoading(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search_fn = (q, signal2) => this._settings.get("app.basic_user_search") ? users_exports.query({ q, authority_id: authority()?.id }, { signal: signal2 }).then(orThrowPage).then((_) => _.data) : searchStaff(q, { signal: signal2 });
    this.init();
  }
  async init() {
    await firstValueWhere(this._initialised, (_) => !!_, this._injector);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const { is_public } = this._state.options();
    if (is_public)
      return;
    const mod = this._org.module("location_services", "LocationServices");
    if (mod) {
      const binding = mod.variable("emergency_contacts");
      binding.subscribe((contacts_map) => {
        const list = [];
        const types = jsonRecord(contacts_map);
        for (const type in types) {
          for (const user of jsonRecords(types[type])) {
            list.push(__spreadProps(__spreadValues({}, user), { type }));
          }
        }
        this._emergency_contacts.set(list);
      });
    }
  }
  setFilter(str) {
    this._filter.set(str);
  }
  /**
   * Set in-progress bookings for proximity-based sorting
   * @param bookings List of bookings/events that are currently in progress
   */
  setInProgressBookings(bookings) {
    this._in_progress_bookings.set(bookings || []);
  }
  static {
    this.\u0275fac = function ExploreSearchService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreSearchService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreSearchService, factory: _ExploreSearchService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSearchService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/explore/src/lib/explore-search.component.ts
var _c014 = ["input"];
var _c14 = ["button"];
var _forTrack05 = ($index, $item) => $item.name;
function ExploreSearchComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 32);
  }
}
function ExploreSearchComponent_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.SEARCH_EMPTY"), " ");
  }
}
function ExploreSearchComponent_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-option", 10);
    \u0275\u0275listener("click", function ExploreSearchComponent_Conditional_13_For_2_Template_app_option_click_0_listener() {
      const option_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.select(option_r2));
    });
    \u0275\u0275elementStart(1, "div", 11)(2, "div", 12)(3, "div", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 14);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 15);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const option_r2 = ctx.$implicit;
    \u0275\u0275property("value", option_r2.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", option_r2.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", option_r2.description, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", option_r2.type, " ");
  }
}
function ExploreSearchComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExploreSearchComponent_Conditional_13_Conditional_0_Template, 3, 3, "app-option", 8);
    \u0275\u0275repeaterCreate(1, ExploreSearchComponent_Conditional_13_For_2_Template, 9, 4, "app-option", 9, _forTrack05);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r2.results_list().length ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.results_list().slice(0, 5));
  }
}
var ExploreSearchComponent = class _ExploreSearchComponent extends AsyncHandler {
  constructor() {
    super();
    this._el = inject(ElementRef);
    this._search = inject(ExploreSearchService);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this.show = signal(
      false,
      ...ngDevMode ? [{ debugName: "show" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search_str = signal(
      "",
      ...ngDevMode ? [{ debugName: "search_str" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.right_size = signal(
      false,
      ...ngDevMode ? [{ debugName: "right_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.results = this._search.search_results;
    this.results_list = computed(
      () => this.results() || [],
      ...ngDevMode ? [{ debugName: "results_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = this._search.loading;
    this.setFilter = (value) => {
      this.search_str.set(value || "");
      this._search.setFilter(value);
    };
    this._input_el = viewChild(
      "input",
      ...ngDevMode ? [{ debugName: "_input_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._button_el = viewChild(
      "button",
      ...ngDevMode ? [{ debugName: "_button_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.checkButtonPosition();
  }
  clear() {
    this.timeout("clear", () => {
      this.show.set(false);
      this.setFilter("");
    });
  }
  cancelClear() {
    this.clearTimeout("clear");
  }
  focusInput() {
    if (this._input_el()?.nativeElement) {
      this.timeout("focus", () => this._input_el().nativeElement.focus(), 300);
    }
  }
  showSearch() {
    this.show.set(true);
    this.focusInput();
  }
  closeSearch(_e) {
    this.show.set(false);
    this.setFilter("");
    const _input_el = this._input_el();
    if (_input_el?.nativeElement) {
      _input_el.nativeElement.focus();
      _input_el.nativeElement.blur();
    }
  }
  select(item) {
    this.search_str.set(item.name);
    const query = {};
    const type = item.type === "space" ? "space" : item.type === "feature" ? "locate" : "user";
    query[type] = item.id;
    if (type === "locate") {
      query.name = item.name;
      query.zone = item.zone;
    }
    this._router.navigate([], {
      relativeTo: this._route,
      queryParams: query
    });
    this.focusInput();
  }
  checkButtonPosition() {
    const window_width = window.innerWidth;
    const button_rect = this._button_el().nativeElement.getBoundingClientRect();
    const x_center = button_rect.left + button_rect.width / 2;
    this.right_size.set(x_center > window_width / 2);
  }
  static {
    this.\u0275fac = function ExploreSearchComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreSearchComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreSearchComponent, selectors: [["explore-search"]], viewQuery: function ExploreSearchComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._input_el, _c014, 5)(ctx._button_el, _c14, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, features: [\u0275\u0275InheritDefinitionFeature], decls: 14, vars: 22, consts: [["button", ""], ["origin", ""], ["input", ""], ["auto", "appAutocomplete"], ["icon", "", "ripple", "", 1, "bg-base-200", "m-2", 3, "resize", "click"], ["role", "search", "tabindex", "0", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "z-10", "flex", "max-w-[calc(100vw-7rem)]", "-translate-y-1/2", "items-center", "overflow-hidden", "px-4", "outline-hidden", 3, "click"], ["keyboard", "", 1, "flex-1", "border-none", "text-base", "outline-hidden", 3, "ngModelChange", "focus", "blur", "ngModel", "placeholder", "appAutocomplete", "appAutocompleteConnectedTo"], [1, "mr-2", 3, "diameter"], [1, "pointer-events-none"], [3, "value"], [3, "click", "value"], [1, "flex", "w-88", "max-w-[calc(100vw-2rem)]", "items-center", "leading-tight"], [1, "w-1/2", "flex-1", "overflow-hidden"], [1, "w-full", "truncate"], [1, "text-xs"], [1, "bg-base-300", "rounded-sm", "p-2", "text-xs", "font-bold", "text-white", "capitalize"]], template: function ExploreSearchComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "button", 4, 0);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("resize", function ExploreSearchComponent_Template_button_resize_0_listener() {
          return ctx.checkButtonPosition();
        }, \u0275\u0275resolveWindow)("click", function ExploreSearchComponent_Template_button_click_0_listener($event) {
          return ctx.show() ? ctx.closeSearch($event) : ctx.showSearch();
        });
        \u0275\u0275elementStart(3, "icon");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 5, 1);
        \u0275\u0275listener("click", function ExploreSearchComponent_Template_div_click_5_listener() {
          return ctx.focusInput();
        });
        \u0275\u0275elementStart(7, "input", 6, 2);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275listener("ngModelChange", function ExploreSearchComponent_Template_input_ngModelChange_7_listener($event) {
          return ctx.setFilter($event);
        })("focus", function ExploreSearchComponent_Template_input_focus_7_listener() {
          return ctx.cancelClear();
        })("blur", function ExploreSearchComponent_Template_input_blur_7_listener() {
          return ctx.clear();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(10, ExploreSearchComponent_Conditional_10_Template, 1, 1, "app-spinner", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "app-autocomplete", null, 3);
        \u0275\u0275conditionalCreate(13, ExploreSearchComponent_Conditional_13_Template, 3, 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const origin_r4 = \u0275\u0275reference(6);
        const auto_r5 = \u0275\u0275reference(12);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 18, ctx.show() ? "EXPLORE.SEARCH_CLOSE" : "EXPLORE.SEARCH_OPEN"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.show() || ctx.search_str() ? "close" : "search");
        \u0275\u0275advance();
        \u0275\u0275classProp("right-0", ctx.right_size())("-translate-x-14", ctx.right_size())("left-0", !ctx.right_size())("translate-x-14", !ctx.right_size())("show", ctx.show() || ctx.search_str());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngModel", ctx.search_str())("placeholder", \u0275\u0275pipeBind1(9, 20, "COMMON.SEARCH"))("appAutocomplete", auto_r5)("appAutocompleteConnectedTo", origin_r4);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 10 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() !== true && (ctx.show() || ctx.search_str()) ? 13 : -1);
      }
    }, dependencies: [
      IconComponent,
      SpinnerComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      VirtualKeyboardComponent,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  z-index: 99;\n  position: relative;\n}\n[role=search][_ngcontent-%COMP%] {\n  height: 3rem;\n  width: 0;\n  border-radius: 1.5rem;\n  border: 1px solid var(--%NS%base-300);\n  transition: width 200ms opacity 200ms;\n  opacity: 0;\n  pointer-events: none;\n}\n[role=search].show[_ngcontent-%COMP%] {\n  width: 24rem;\n  opacity: 1;\n  pointer-events: auto;\n}\n/*# sourceMappingURL=explore-search.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreSearchComponent, [{
    type: Component,
    args: [{ selector: "explore-search", template: `
        <button
            [attr.aria-label]="
                (show() ? 'EXPLORE.SEARCH_CLOSE' : 'EXPLORE.SEARCH_OPEN')
                    | translate
            "
            #button
            icon
            ripple
            class="bg-base-200 m-2"
            (window:resize)="checkButtonPosition()"
            (click)="show() ? closeSearch($event) : showSearch()"
        >
            <icon>{{ show() || search_str() ? 'close' : 'search' }}</icon>
        </button>
        <div
            role="search"
            tabindex="0"
            ripple
            class="bg-base-100 absolute top-1/2 z-10 flex max-w-[calc(100vw-7rem)] -translate-y-1/2 items-center overflow-hidden px-4 outline-hidden"
            [class.right-0]="right_size()"
            [class.-translate-x-14]="right_size()"
            [class.left-0]="!right_size()"
            [class.translate-x-14]="!right_size()"
            [class.show]="show() || search_str()"
            (click)="focusInput()"
            #origin
        >
            <input
                #input
                keyboard
                class="flex-1 border-none text-base outline-hidden"
                [ngModel]="search_str()"
                (ngModelChange)="setFilter($event)"
                [placeholder]="'COMMON.SEARCH' | translate"
                (focus)="cancelClear()"
                (blur)="clear()"
                [appAutocomplete]="auto"
                [appAutocompleteConnectedTo]="origin"
            />
            @if (loading()) {
                <app-spinner class="mr-2" [diameter]="32"></app-spinner>
            }
        </div>
        <app-autocomplete #auto="appAutocomplete">
            @if (loading() !== true && (show() || search_str())) {
                @if (!results_list().length) {
                    <app-option class="pointer-events-none">
                        {{ 'COMMON.SEARCH_EMPTY' | translate }}
                    </app-option>
                }
                @for (option of results_list().slice(0, 5); track option.name) {
                    <app-option [value]="option.name" (click)="select(option)">
                        <div
                            class="flex w-88 max-w-[calc(100vw-2rem)] items-center leading-tight"
                        >
                            <div class="w-1/2 flex-1 overflow-hidden">
                                <div class="w-full truncate">
                                    {{ option.name }}
                                </div>
                                <div class="text-xs">
                                    {{ option.description }}
                                </div>
                            </div>
                            <div
                                class="bg-base-300 rounded-sm p-2 text-xs font-bold text-white capitalize"
                            >
                                {{ option.type }}
                            </div>
                        </div>
                    </app-option>
                }
            }
        </app-autocomplete>
    `, imports: [
      IconComponent,
      TranslatePipe,
      SpinnerComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      VirtualKeyboardComponent,
      FormsModule
    ], styles: ["/* angular:styles/component:css;9f4945b2ccd61cdbcc08723b98fac624bfd389374b9fee892262ad25a3c5edf0;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore-search.component.ts */\n:host {\n  z-index: 99;\n  position: relative;\n}\n[role=search] {\n  height: 3rem;\n  width: 0;\n  border-radius: 1.5rem;\n  border: 1px solid var(--base-300);\n  transition: width 200ms opacity 200ms;\n  opacity: 0;\n  pointer-events: none;\n}\n[role=search].show {\n  width: 24rem;\n  opacity: 1;\n  pointer-events: auto;\n}\n/*# sourceMappingURL=explore-search.component.css.map */\n"] }]
  }], () => [], { _input_el: [{ type: ViewChild, args: ["input", { isSignal: true }] }], _button_el: [{ type: ViewChild, args: ["button", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreSearchComponent, { className: "ExploreSearchComponent", filePath: "libs/explore/src/lib/explore-search.component.ts", lineNumber: 137 });
})();

// libs/explore/src/lib/accessibility-controls.component.ts
function AccessibilityControlsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 0)(1, "span");
    \u0275\u0275text(2, "Dark Mode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 1);
    \u0275\u0275listener("ngModelChange", function AccessibilityControlsComponent_Conditional_0_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setDarkMode($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.dark_mode());
    \u0275\u0275control();
  }
}
var AccessibilityControlsComponent = class _AccessibilityControlsComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._settings = inject(SettingsService);
    this._allow_dark_mode = this._settings.signal("allow_dark_mode", false);
    this.can_change_dark_mode = computed(
      () => !!this._allow_dark_mode(),
      ...ngDevMode ? [{ debugName: "can_change_dark_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.dark_mode = computed(
      () => this.can_change_dark_mode() && this._settings.theme_signal() === "dark",
      ...ngDevMode ? [{ debugName: "dark_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  setDarkMode(state) {
    this.timeout("dark_mode", () => {
      const theme = this._settings.theme_signal();
      if (state && theme !== "dark")
        this._settings.setTheme("dark");
      else if (!state && theme === "dark")
        this._settings.setTheme("light");
    }, 100);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275AccessibilityControlsComponent_BaseFactory;
      return function AccessibilityControlsComponent_Factory(__ngFactoryType__) {
        return (\u0275AccessibilityControlsComponent_BaseFactory || (\u0275AccessibilityControlsComponent_BaseFactory = \u0275\u0275getInheritedFactory(_AccessibilityControlsComponent)))(__ngFactoryType__ || _AccessibilityControlsComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessibilityControlsComponent, selectors: [["accessibility-controls"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 1, vars: 1, consts: [["ripple", "", 1, "hover:bg-base-200", "flex", "w-full", "cursor-pointer", "items-center", "justify-between", "rounded-sm", "p-2"], ["type", "checkbox", "role", "switch", 3, "ngModelChange", "ngModel"]], template: function AccessibilityControlsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, AccessibilityControlsComponent_Conditional_0_Template, 4, 1, "label", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.can_change_dark_mode() ? 0 : -1);
      }
    }, dependencies: [FormsModule, CheckboxControlValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessibilityControlsComponent, [{
    type: Component,
    args: [{ selector: "accessibility-controls", template: `
        @if (can_change_dark_mode()) {
            <label
                ripple
                class="hover:bg-base-200 flex w-full cursor-pointer items-center justify-between rounded-sm p-2"
            >
                <span>Dark Mode</span>
                <input
                    type="checkbox"
                    role="switch"
                    [ngModel]="dark_mode()"
                    (ngModelChange)="setDarkMode($event)"
                />
            </label>
        }
    `, imports: [FormsModule] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessibilityControlsComponent, { className: "AccessibilityControlsComponent", filePath: "libs/explore/src/lib/accessibility-controls.component.ts", lineNumber: 26 });
})();

// libs/explore/src/lib/explore.component.ts
var _c015 = () => ({ controls: true });
function ExploreComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "explore-search");
  }
}
function ExploreComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "accessibility-controls");
    \u0275\u0275elementEnd();
  }
}
function ExploreComponent_Conditional_10_Conditional_1_ng_template_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function ExploreComponent_Conditional_10_Conditional_1_ng_template_5_For_2_Template_button_click_0_listener() {
      const lvl_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setLevel(lvl_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lvl_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lvl_r2.display_name || lvl_r2.name, " ");
  }
}
function ExploreComponent_Conditional_10_Conditional_1_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275repeaterCreate(1, ExploreComponent_Conditional_10_Conditional_1_ng_template_5_For_2_Template, 2, 1, "button", 25, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.levels());
  }
}
function ExploreComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 23)(1, "div", 13);
    \u0275\u0275text(2, "Level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 12);
    \u0275\u0275text(4, "keyboard_arrow_down");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, ExploreComponent_Conditional_10_Conditional_1_ng_template_5_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const levelMenu_r4 = \u0275\u0275reference(6);
    \u0275\u0275property("cdkMenuTriggerFor", levelMenu_r4);
  }
}
function ExploreComponent_Conditional_10_Conditional_2_ng_template_5_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "div", 30);
    \u0275\u0275elementStart(2, "div", 31);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const value_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", value_r5.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", value_r5.name, " ");
  }
}
function ExploreComponent_Conditional_10_Conditional_2_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28);
    \u0275\u0275repeaterCreate(2, ExploreComponent_Conditional_10_Conditional_2_ng_template_5_For_3_Template, 4, 3, "div", 29, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("cdkTrapFocusAutoCapture", true);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.legend);
  }
}
function ExploreComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 23)(1, "div", 13);
    \u0275\u0275text(2, "Legend");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 12);
    \u0275\u0275text(4, "keyboard_arrow_down");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, ExploreComponent_Conditional_10_Conditional_2_ng_template_5_Template, 4, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const legendMenu_r6 = \u0275\u0275reference(6);
    \u0275\u0275property("cdkMenuTriggerFor", legendMenu_r6);
  }
}
function ExploreComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275conditionalCreate(1, ExploreComponent_Conditional_10_Conditional_1_Template, 7, 1);
    \u0275\u0275conditionalCreate(2, ExploreComponent_Conditional_10_Conditional_2_Template, 7, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.levels().length ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.legend.length ? 2 : -1);
  }
}
function ExploreComponent_Conditional_13_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ExploreComponent_Conditional_13_For_10_Template_button_click_0_listener() {
      const lvl_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setLevel(lvl_r9));
    });
    \u0275\u0275elementStart(1, "div", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const lvl_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-30", lvl_r9.id !== ctx_r2.level()?.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", lvl_r9.display_name || lvl_r9.name, " ");
  }
}
function ExploreComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function ExploreComponent_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.show_levels.set(!ctx_r2.show_levels()));
    });
    \u0275\u0275elementStart(1, "icon", 12);
    \u0275\u0275text(2, "corporate_fare");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13);
    \u0275\u0275text(4, "Level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "icon", 12);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 14)(8, "div", 15);
    \u0275\u0275repeaterCreate(9, ExploreComponent_Conditional_13_For_10_Template, 3, 3, "button", 32, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "hr", 16);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.show_levels() ? "keyboard_arrow_up" : "keyboard_arrow_down");
    \u0275\u0275advance();
    \u0275\u0275classProp("contract-collapsed", !ctx_r2.show_levels());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.levels());
  }
}
function ExploreComponent_Conditional_14_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "div", 30);
    \u0275\u0275elementStart(2, "div", 31);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const value_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", value_r11.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", value_r11.name, " ");
  }
}
function ExploreComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function ExploreComponent_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.show_legend.set(!ctx_r2.show_legend()));
    });
    \u0275\u0275elementStart(1, "icon", 12);
    \u0275\u0275text(2, "place");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13);
    \u0275\u0275text(4, "Legend");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "icon", 12);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 14)(8, "div", 15);
    \u0275\u0275repeaterCreate(9, ExploreComponent_Conditional_14_For_10_Template, 4, 3, "div", 29, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "hr", 16);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.show_legend() ? "keyboard_arrow_up" : "keyboard_arrow_down");
    \u0275\u0275advance();
    \u0275\u0275classProp("contract-collapsed", !ctx_r2.show_legend());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.legend);
  }
}
function ExploreComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "explore-route-overview", 18);
  }
}
function ExploreComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "explore-outdoor-view", 18);
  }
}
function ExploreComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "explore-directions", 20);
  }
}
function ExploreComponent_Conditional_32_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function ExploreComponent_Conditional_32_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.directions());
    });
    \u0275\u0275elementStart(1, "div", 38)(2, "icon");
    \u0275\u0275text(3, "directions");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "EXPLORE.WAYFINDING_DIRECTIONS"), " ");
  }
}
function ExploreComponent_Conditional_32_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function ExploreComponent_Conditional_32_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.wayfinding.evacuate());
    });
    \u0275\u0275elementStart(1, "div", 38)(2, "icon");
    \u0275\u0275text(3, "emergency");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "EXPLORE.WAYFINDING_EVACUATE"), " ");
  }
}
function ExploreComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275conditionalCreate(1, ExploreComponent_Conditional_32_Conditional_1_Template, 6, 3, "button", 35);
    \u0275\u0275conditionalCreate(2, ExploreComponent_Conditional_32_Conditional_2_Template, 6, 3, "button", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.located() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.wayfinding.kiosk_level ? 2 : -1);
  }
}
var ExploreComponent = class _ExploreComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._state = inject(ExploreStateService);
    this._s = inject(ExploreSpacesService);
    this._desks = inject(ExploreDesksService);
    this._zones = inject(ExploreZonesService);
    this._parking = inject(ExploreParkingService);
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._spaces = inject(SpacesService);
    this._dialog = inject(Dialog);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._space_pipe = inject(SpacePipe);
    this.wayfinding = inject(ExploreWayfindingService);
    this.located = signal(
      null,
      ...ngDevMode ? [{ debugName: "located" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset_when_idle = input(
      true,
      ...ngDevMode ? [{ debugName: "reset_when_idle" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset_delay = 180;
    this.show_levels = signal(
      true,
      ...ngDevMode ? [{ debugName: "show_levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_legend = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_legend" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_accessibility = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_accessibility" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.legend = [
      { id: "free", name: "Space Available", color: "#43a047" },
      { id: "busy", name: "Space In Use", color: "#e53935" },
      { id: "pending", name: "Space Pending", color: "#ffb300" },
      { id: "not-bookable", name: "Space Not-bookable", color: "#ccc" }
    ];
    this._region = this._org.active_region;
    this._building = this._org.active_building;
    this.levels = computed(
      () => {
        const region = this._region();
        const building = this._building();
        return (this._settings.get("app.use_region") ? flatten(this._org.buildings.filter((bld) => region?.id === bld.parent_id).map((bld) => this._org.levelsForBuilding(bld).map((_) => __spreadProps(__spreadValues({}, _), {
          display_name: `${bld.display_name} - ${_.display_name}`
        })))) : this._org.levelsForBuilding(building)) || [];
      },
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level = this._state.level;
    this.logo = themedLogo();
    this.legend_visible = computed(
      () => this._settings.signal("explore.show_legend")() !== false,
      ...ngDevMode ? [{ debugName: "legend_visible" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.url = this._state.map_url;
    this.styles = this._state.map_styles;
    this.positions = this._state.map_positions;
    this.features = this._state.map_features;
    this.actions = this._state.map_actions;
    this.labels = this._state.map_labels;
    this.locate = signal(
      "",
      ...ngDevMode ? [{ debugName: "locate" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._map = viewChild(
      InteractiveMapComponent,
      ...ngDevMode ? [{ debugName: "_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._query_params = toSignal(this._route.queryParamMap);
    this._ready = signal(
      false,
      ...ngDevMode ? [{ debugName: "_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._pin_level = "";
    this._clear_located_on_level_change = effect(
      () => {
        const level_id = this._state.level()?.id || "";
        if (level_id && level_id === this._pin_level)
          return;
        this.timeout("update_location", () => {
          this._pin_level = "";
          this._state.setFeatures("_located", []);
          this.located.set(null);
        });
      },
      ...ngDevMode ? [{ debugName: "_clear_located_on_level_change" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._handle_query_params = effect(
      () => {
        if (!this._ready())
          return;
        const params = this._query_params();
        if (!params)
          return;
        untracked(() => this.handleQueryParams(params));
      },
      ...ngDevMode ? [{ debugName: "_handle_query_params" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.onMouse = () => this._restartReset();
    this.onTouch = () => this._restartReset();
    this.setLevel = (lvl) => this._state.setLevel(lvl.id);
    this.can_search = computed(
      () => !!this._settings.signal("explore.search_enabled")(),
      ...ngDevMode ? [{ debugName: "can_search" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  updateZoom(zoom) {
    this._state.setPositions(zoom, this._state.positions.center);
  }
  updateCenter(center) {
    this._state.setPositions(this._state.positions.zoom, center);
  }
  ngOnDestroy() {
    this.wayfinding.clear();
    super.ngOnDestroy();
  }
  /** Show directions to the place pinned on the map */
  directions() {
    const target = this.located();
    if (!target)
      return;
    this.located.set(null);
    this._state.setFeatures("_located", []);
    this.wayfinding.directionsTo(target);
  }
  /** Pin a place on the map, so directions can go to it */
  _pin(feature, name = "") {
    const level_id = this._state.level()?.id || "";
    this._pin_level = level_id;
    this.timeout("update_location", () => {
      this._state.setFeatures("_located", [feature]);
      this.located.set({ level_id, location: feature.location, name });
    });
  }
  async ngOnInit() {
    if (location.hash.includes("public=true") || location.search.includes("public=true")) {
      this._state.setOptions({ is_public: true });
    }
    for (let i = 0; i < 100 && !this._spaces.initialised(); i++) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    this._desks.setOptions({ custom: true });
    this.reset_delay = this._settings.get("app.inactivity_timeout_secs") ?? 180;
    this.resetKiosk(false);
    VirtualKeyboardComponent.enabled = localStorage.getItem("OSK.enabled") === "true";
    this._ready.set(true);
  }
  /** React to changes in the route query parameters */
  async handleQueryParams(params) {
    const level_id = params.get("level") || params.get("zone");
    let unknown_level = false;
    if (level_id) {
      log("Explore", "Level changed to:", level_id);
      this._state.setLevel(level_id);
      const level = this._org.levelWithID([level_id]);
      unknown_level = !level;
      const bld = this._org.buildings.find((_) => level?.parent_id === _.id);
      if (bld)
        this._org.building = bld;
    }
    this._state.setFeatures("_located", []);
    this.located.set(null);
    if (["space", "user", "feature", "locate"].some((_) => params.has(_))) {
      this.wayfinding.clear();
    }
    if (params.has("space")) {
      log("Explore", "Focusing on space:", params.get("space"));
      this.locateSpace(params.get("space"));
    } else if (params.has("user")) {
      log("Explore", "Focusing on user:", params.get("user"));
      let user = this._settings.value("last_search");
      if (!user || params.get("user") !== user.email) {
        user = null;
        user = await showStaff(params.get("user"));
      }
      if (!user)
        return notifyError(`Unable to user details for ${params.get("user")}`);
      this.locateUser(user instanceof Array ? user[0] : user).catch((_) => {
        notifyError(`Unable to locate ${params.get("user")}`);
        this._router.navigate([], {
          relativeTo: this._route,
          queryParams: {}
        });
      });
    } else if (params.has("feature")) {
      log("Explore", "Focusing on feature:", params.get("feature"));
      this._pin({
        location: params.get("feature"),
        content: MapPinComponent,
        data: {}
      });
    } else if (params.has("locate")) {
      log("Explore", "Focusing on location:", params.get("locate"));
      const target = locateTarget(params.get("locate"));
      if (typeof target !== "string" && unknown_level) {
        this.clearTimeout("update_location");
        return notifyError(i18n("EXPLORE.LOCATE_FAILED", {
          name: params.get("name") || params.get("locate")
        }));
      }
      this.locate.set(params.get("locate"));
      this._pin({
        location: target,
        content: MapPinComponent,
        data: { message: params.get("name") || "" }
      }, params.get("name") || "");
    } else {
      this.timeout("update_location", () => {
        this._state.setFeatures("_located", []);
      });
    }
  }
  async locateSpace(id) {
    const space = await this._space_pipe.transform(id);
    if (!space)
      return;
    this._state.setLevel(this._org.levelWithID(space.zones)?.id);
    const feature = {
      location: space.map_id,
      content: MapPinComponent,
      data: {
        message: `${space.display_name || space.name} is here`
      }
    };
    this._pin(feature, space.display_name || space.name);
  }
  async locateUser(user) {
    let locate_details = this._org.binding("location_services");
    if (!locate_details)
      return;
    if (typeof locate_details === "string") {
      locate_details = {
        system_id: locate_details,
        module: "LocationServices"
      };
    }
    const mod = getModule(locate_details.system_id, locate_details.module);
    const locations = (await mod.execute("locate_user", [
      user.email,
      user.username || user.id
    ])).map((i) => new MapLocation(i));
    locations.sort((a, b) => locate_details.priority.indexOf(a.type) - locate_details.priority.indexOf(b.type));
    if (!locations?.length) {
      throw "No locations for the given user";
    }
    this._state.setLevel(this._org.levelWithID([locations[0]?.level])?.id);
    const pos = locations[0].position;
    const { coordinates_from } = locations[0];
    const feature = {
      location: locations[0].type === "wireless" ? {
        x: coordinates_from?.includes("right") ? 1 - pos.x : pos.x,
        y: coordinates_from?.includes("bottom") ? 1 - pos.y : pos.y
      } : pos,
      content: locations[0].type === "wireless" ? MapRadiusComponent : MapPinComponent,
      z_index: 99,
      data: {
        message: `${user.name} is here`,
        radius: locations[0].variance,
        last_seen: locations[0].last_seen
      }
    };
    this._pin(feature, user.name);
  }
  /**
   * Restart the reset timer. A `reset_delay` of `0` or less, or a
   * `reset_when_idle` of `false`, turns the reset off.
   */
  _restartReset() {
    if (!this.reset_when_idle() || !(this.reset_delay > 0))
      return this.clearTimeout("reset");
    this.timeout("reset", () => this.resetKiosk(), this.reset_delay * 1e3);
  }
  resetKiosk(navigate = true) {
    if (document.activeElement?.blur)
      document.activeElement?.blur();
    const level = localStorage.getItem("KIOSK.level");
    this._state.setPositions(1, { x: 0.5, y: 0.5 });
    this._map()?.resetView();
    if (level)
      this.wayfinding.showLevel(level);
    this.wayfinding.clear();
    this._dialog.closeAll();
    if (navigate)
      this._router.navigate(["/"]);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ExploreComponent_BaseFactory;
      return function ExploreComponent_Factory(__ngFactoryType__) {
        return (\u0275ExploreComponent_BaseFactory || (\u0275ExploreComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ExploreComponent)))(__ngFactoryType__ || _ExploreComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExploreComponent, selectors: [["", "app-explore", ""]], viewQuery: function ExploreComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._map, InteractiveMapComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, hostBindings: function ExploreComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("mousedown", function ExploreComponent_mousedown_HostBindingHandler() {
          return ctx.onMouse();
        }, \u0275\u0275resolveWindow)("touchstart", function ExploreComponent_touchstart_HostBindingHandler() {
          return ctx.onTouch();
        }, \u0275\u0275resolveWindow);
      }
    }, inputs: { reset_when_idle: [1, "reset_when_idle"] }, features: [\u0275\u0275ProvidersFeature([
      ExploreSpacesService,
      ExploreDesksService,
      ExploreZonesService,
      ExploreParkingService,
      SpacePipe
    ]), \u0275\u0275InheritDefinitionFeature], decls: 33, vars: 25, consts: [["accessibility_controls", ""], ["levelMenu", ""], ["legendMenu", ""], ["topbar", "", 1, "border-base-300", "bg-base-100", "text-base-content", "relative", "flex", "items-center", "justify-between", "border-b", "px-4", "py-2"], ["ripple", "", "routerLink", "/", 1, "rounded-sm", "p-2", "text-2xl"], ["auth", "", "alt", "Logo", 1, "h-12", 3, "source"], [1, "absolute", "top-1/2", "right-2", "flex", "-translate-y-1/2", "items-center"], ["aria-label", "Accessibility", "icon", "", "ripple", "", "customTooltip", "", 1, "bg-base-200", "flex", "sm:hidden", 3, "content"], ["options", "", 1, "bg-base-content", "text-base-100", "flex", "items-center", "space-x-2", "p-2", "sm:hidden"], [1, "flex", "h-1/2", "flex-1"], ["sidebar", "", 1, "border-base-300", "bg-base-100", "text-base-content", "hidden", "w-[20rem]", "overflow-auto", "border-r", "px-2", "py-4", "sm:block"], ["btn", "", "ripple", "", 1, "items", "clear", "hover:bg-base-200", "flex", "w-full", "space-x-4", 3, "click"], [1, "text-2xl"], [1, "flex-1", "text-left", "font-medium"], [1, "contract-expand", "px-8"], [1, "space-y-2", "py-4"], [1, "mx-auto", "w-[calc(100%-4rem)]"], [1, "relative", "h-full", "flex-1"], [1, "absolute", "inset-0"], [3, "zoomChange", "centerChange", "src", "zoom", "center", "styles", "features", "lines", "actions", "labels", "options", "focus", "rememberView"], [1, "absolute", "right-14", "bottom-2", "left-2", "max-h-[50%]", "md:top-2", "md:bottom-auto", "md:left-auto", "md:max-h-[calc(100%-1rem)]"], [1, "absolute", "top-2", "right-2", "flex", "flex-col", "gap-2"], [1, "bg-base-100", "w-[18rem]", "rounded-sm", "p-2"], ["btn", "", "ripple", "", 1, "clear", "text-base-100", 3, "cdkMenuTriggerFor"], ["cdkMenu", ""], ["cdkMenuItem", ""], ["cdkMenuItem", "", 3, "click"], ["cdkMenu", "", "cdkTrapFocus", "", 3, "cdkTrapFocusAutoCapture"], ["tabindex", "-1", "cdkFocusInitial", "", 1, "outline-none"], [1, "hover:bg-base-200", "flex", "w-full", "items-center", "space-x-4", "rounded-sm", "px-4", "py-2"], [1, "h-3", "w-3", "rounded-full"], [1, "text-left", "opacity-60"], ["btn", "", "ripple", "", 1, "clear", "hover:bg-base-200", "w-full", "hover:opacity-100", 3, "opacity-30"], ["btn", "", "ripple", "", 1, "clear", "hover:bg-base-200", "w-full", "hover:opacity-100", 3, "click"], [1, "w-full", "text-left"], ["btn", "", "ripple", "", "directions", "", 1, "h-12", "shadow-sm"], ["btn", "", "ripple", "", "evacuate", "", 1, "error", "h-12", "shadow-sm"], ["btn", "", "ripple", "", "directions", "", 1, "h-12", "shadow-sm", 3, "click"], [1, "flex", "items-center", "gap-2"], ["btn", "", "ripple", "", "evacuate", "", 1, "error", "h-12", "shadow-sm", 3, "click"]], template: function ExploreComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "a", 4);
        \u0275\u0275element(2, "img", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 6);
        \u0275\u0275conditionalCreate(4, ExploreComponent_Conditional_4_Template, 1, 0, "explore-search");
        \u0275\u0275elementStart(5, "button", 7)(6, "icon");
        \u0275\u0275text(7, "accessible");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, ExploreComponent_ng_template_8_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(10, ExploreComponent_Conditional_10_Template, 3, 2, "div", 8);
        \u0275\u0275elementStart(11, "div", 9)(12, "div", 10);
        \u0275\u0275conditionalCreate(13, ExploreComponent_Conditional_13_Template, 12, 3);
        \u0275\u0275conditionalCreate(14, ExploreComponent_Conditional_14_Template, 12, 3);
        \u0275\u0275elementStart(15, "button", 11);
        \u0275\u0275listener("click", function ExploreComponent_Template_button_click_15_listener() {
          return ctx.show_accessibility.set(!ctx.show_accessibility());
        });
        \u0275\u0275elementStart(16, "icon", 12);
        \u0275\u0275text(17, "accessible");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 13);
        \u0275\u0275text(19, " Accessibility ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "icon", 12);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 14)(23, "div", 15);
        \u0275\u0275element(24, "accessibility-controls");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(25, "hr", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 17)(27, "div", 18)(28, "interactive-map", 19);
        \u0275\u0275listener("zoomChange", function ExploreComponent_Template_interactive_map_zoomChange_28_listener($event) {
          return ctx.updateZoom($event);
        })("centerChange", function ExploreComponent_Template_interactive_map_centerChange_28_listener($event) {
          return ctx.updateCenter($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(29, ExploreComponent_Conditional_29_Template, 1, 0, "explore-route-overview", 18);
        \u0275\u0275conditionalCreate(30, ExploreComponent_Conditional_30_Template, 1, 0, "explore-outdoor-view", 18);
        \u0275\u0275conditionalCreate(31, ExploreComponent_Conditional_31_Template, 1, 0, "explore-directions", 20)(32, ExploreComponent_Conditional_32_Template, 3, 2, "div", 21);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const accessibility_controls_r14 = \u0275\u0275reference(9);
        \u0275\u0275advance(2);
        \u0275\u0275property("source", ctx.logo());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.can_search() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("content", accessibility_controls_r14);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.levels().length || ctx.legend.length ? 10 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.levels().length ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.legend.length && ctx.legend_visible() ? 14 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.show_accessibility() ? "keyboard_arrow_up" : "keyboard_arrow_down");
        \u0275\u0275advance();
        \u0275\u0275classProp("contract-collapsed", !ctx.show_accessibility());
        \u0275\u0275advance(5);
        \u0275\u0275attribute("inert", ctx.wayfinding.map_covered() ? "" : null);
        \u0275\u0275advance();
        \u0275\u0275property("src", ctx.url())("zoom", ctx.positions()?.zoom)("center", ctx.positions()?.center)("styles", ctx.styles())("features", ctx.features())("lines", ctx.wayfinding.lines())("actions", ctx.wayfinding.picking() ? ctx.wayfinding.pick_actions : ctx.actions())("labels", ctx.labels())("options", \u0275\u0275pureFunction0(24, _c015))("focus", ctx.locate())("rememberView", false);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.wayfinding.overview() && ctx.wayfinding.stack() ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.wayfinding.outdoor() && ctx.wayfinding.outdoor_view() ? 30 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.wayfinding.active() ? 31 : ctx.wayfinding.enabled() ? 32 : -1);
      }
    }, dependencies: [
      CdkTrapFocus,
      AccessibilityControlsComponent,
      IconComponent,
      AuthenticatedImageDirective,
      CustomTooltipComponent,
      RouterModule,
      RouterLink,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      ExploreSearchComponent,
      InteractiveMapComponent,
      ExploreDirectionsComponent,
      ExploreRouteOverviewComponent,
      ExploreOutdoorViewComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  position: absolute;\n  display: flex;\n  flex-direction: column;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: var(--%NS%base-200);\n}\nhr[_ngcontent-%COMP%] {\n  margin-top: 0.5rem !important;\n  margin-bottom: 0.5rem !important;\n}\n/*# sourceMappingURL=explore.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreComponent, [{
    type: Component,
    args: [{ selector: "[app-explore]", template: `
        <div
            topbar
            class="border-base-300 bg-base-100 text-base-content relative flex items-center justify-between border-b px-4 py-2"
        >
            <a ripple routerLink="/" class="rounded-sm p-2 text-2xl">
                <img auth class="h-12" alt="Logo" [source]="logo()" />
            </a>
            <div
                class="absolute top-1/2 right-2 flex -translate-y-1/2 items-center"
            >
                @if (can_search()) {
                    <explore-search></explore-search>
                }
                <button
                    aria-label="Accessibility"
                    icon
                    ripple
                    customTooltip
                    [content]="accessibility_controls"
                    class="bg-base-200 flex sm:hidden"
                >
                    <icon>accessible</icon>
                </button>
                <ng-template #accessibility_controls>
                    <div class="bg-base-100 w-[18rem] rounded-sm p-2">
                        <accessibility-controls></accessibility-controls>
                    </div>
                </ng-template>
            </div>
        </div>
        @if (levels().length || legend.length) {
            <div
                options
                class="bg-base-content text-base-100 flex items-center space-x-2 p-2 sm:hidden"
            >
                @if (levels().length) {
                    <button
                        btn
                        ripple
                        class="clear text-base-100"
                        [cdkMenuTriggerFor]="levelMenu"
                    >
                        <div class="flex-1 text-left font-medium">Level</div>
                        <icon class="text-2xl">keyboard_arrow_down</icon>
                    </button>
                    <ng-template #levelMenu
                        ><div cdkMenu>
                            @for (lvl of levels(); track lvl) {
                                <button cdkMenuItem (click)="setLevel(lvl)">
                                    {{ lvl.display_name || lvl.name }}
                                </button>
                            }
                        </div></ng-template
                    >
                }
                @if (legend.length) {
                    <button
                        btn
                        ripple
                        class="clear text-base-100"
                        [cdkMenuTriggerFor]="legendMenu"
                    >
                        <div class="flex-1 text-left font-medium">Legend</div>
                        <icon class="text-2xl">keyboard_arrow_down</icon>
                    </button>
                    <ng-template #legendMenu
                        ><div
                            cdkMenu
                            cdkTrapFocus
                            [cdkTrapFocusAutoCapture]="true"
                        >
                            <!-- Takes the focus, so Escape closes the menu -->
                            <div
                                tabindex="-1"
                                cdkFocusInitial
                                class="outline-none"
                            >
                                @for (value of legend; track value) {
                                    <div
                                        class="hover:bg-base-200 flex w-full items-center space-x-4 rounded-sm px-4 py-2"
                                    >
                                        <div
                                            class="h-3 w-3 rounded-full"
                                            [style.background-color]="
                                                value.color
                                            "
                                        ></div>
                                        <div class="text-left opacity-60">
                                            {{ value.name }}
                                        </div>
                                    </div>
                                }
                            </div>
                        </div></ng-template
                    >
                }
            </div>
        }
        <div class="flex h-1/2 flex-1">
            <div
                sidebar
                class="border-base-300 bg-base-100 text-base-content hidden w-[20rem] overflow-auto border-r px-2 py-4 sm:block"
            >
                @if (levels().length) {
                    <button
                        btn
                        ripple
                        class="items clear hover:bg-base-200 flex w-full space-x-4"
                        (click)="show_levels.set(!show_levels())"
                    >
                        <icon class="text-2xl">corporate_fare</icon>
                        <div class="flex-1 text-left font-medium">Level</div>
                        <icon class="text-2xl">{{
                            show_levels()
                                ? 'keyboard_arrow_up'
                                : 'keyboard_arrow_down'
                        }}</icon>
                    </button>
                    <div
                        class="contract-expand px-8"
                        [class.contract-collapsed]="!show_levels()"
                    >
                        <div class="space-y-2 py-4">
                            @for (lvl of levels(); track lvl) {
                                <button
                                    btn
                                    ripple
                                    class="clear hover:bg-base-200 w-full hover:opacity-100"
                                    [class.opacity-30]="lvl.id !== level()?.id"
                                    (click)="setLevel(lvl)"
                                >
                                    <div class="w-full text-left">
                                        {{ lvl.display_name || lvl.name }}
                                    </div>
                                </button>
                            }
                        </div>
                    </div>
                    <hr class="mx-auto w-[calc(100%-4rem)]" />
                }
                @if (legend.length && legend_visible()) {
                    <button
                        btn
                        ripple
                        class="items clear hover:bg-base-200 flex w-full space-x-4"
                        (click)="show_legend.set(!show_legend())"
                    >
                        <icon class="text-2xl">place</icon>
                        <div class="flex-1 text-left font-medium">Legend</div>
                        <icon class="text-2xl">{{
                            show_legend()
                                ? 'keyboard_arrow_up'
                                : 'keyboard_arrow_down'
                        }}</icon>
                    </button>
                    <div
                        class="contract-expand px-8"
                        [class.contract-collapsed]="!show_legend()"
                    >
                        <div class="space-y-2 py-4">
                            @for (value of legend; track value) {
                                <div
                                    class="hover:bg-base-200 flex w-full items-center space-x-4 rounded-sm px-4 py-2"
                                >
                                    <div
                                        class="h-3 w-3 rounded-full"
                                        [style.background-color]="value.color"
                                    ></div>
                                    <div class="text-left opacity-60">
                                        {{ value.name }}
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                    <hr class="mx-auto w-[calc(100%-4rem)]" />
                }
                <button
                    btn
                    ripple
                    class="items clear hover:bg-base-200 flex w-full space-x-4"
                    (click)="show_accessibility.set(!show_accessibility())"
                >
                    <icon class="text-2xl">accessible</icon>
                    <div class="flex-1 text-left font-medium">
                        Accessibility
                    </div>
                    <icon class="text-2xl">{{
                        show_accessibility()
                            ? 'keyboard_arrow_up'
                            : 'keyboard_arrow_down'
                    }}</icon>
                </button>
                <div
                    class="contract-expand px-8"
                    [class.contract-collapsed]="!show_accessibility()"
                >
                    <div class="space-y-2 py-4">
                        <accessibility-controls></accessibility-controls>
                    </div>
                </div>
                <hr class="mx-auto w-[calc(100%-4rem)]" />
            </div>
            <div class="relative h-full flex-1">
                <div
                    class="absolute inset-0"
                    [attr.inert]="wayfinding.map_covered() ? '' : null"
                >
                    <interactive-map
                        [src]="url()"
                        [zoom]="positions()?.zoom"
                        [center]="positions()?.center"
                        (zoomChange)="updateZoom($event)"
                        (centerChange)="updateCenter($event)"
                        [styles]="styles()"
                        [features]="features()"
                        [lines]="wayfinding.lines()"
                        [actions]="
                            wayfinding.picking()
                                ? wayfinding.pick_actions
                                : actions()
                        "
                        [labels]="labels()"
                        [options]="{ controls: true }"
                        [focus]="locate()"
                        [rememberView]="false"
                    />
                </div>
                @if (wayfinding.overview() && wayfinding.stack()) {
                    <explore-route-overview class="absolute inset-0" />
                }
                @if (wayfinding.outdoor() && wayfinding.outdoor_view()) {
                    <explore-outdoor-view class="absolute inset-0" />
                }
                @if (wayfinding.active()) {
                    <!-- Left of the map controls, so a long route does not cover them. At the bottom on phones, clear of the level selector -->
                    <explore-directions
                        class="absolute right-14 bottom-2 left-2 max-h-[50%] md:top-2 md:bottom-auto md:left-auto md:max-h-[calc(100%-1rem)]"
                    />
                } @else if (wayfinding.enabled()) {
                    <div class="absolute top-2 right-2 flex flex-col gap-2">
                        @if (located()) {
                            <button
                                btn
                                ripple
                                directions
                                class="h-12 shadow-sm"
                                (click)="directions()"
                            >
                                <div class="flex items-center gap-2">
                                    <icon>directions</icon>
                                    {{
                                        'EXPLORE.WAYFINDING_DIRECTIONS'
                                            | translate
                                    }}
                                </div>
                            </button>
                        }
                        @if (wayfinding.kiosk_level) {
                            <button
                                btn
                                ripple
                                evacuate
                                class="error h-12 shadow-sm"
                                (click)="wayfinding.evacuate()"
                            >
                                <div class="flex items-center gap-2">
                                    <icon>emergency</icon>
                                    {{
                                        'EXPLORE.WAYFINDING_EVACUATE'
                                            | translate
                                    }}
                                </div>
                            </button>
                        }
                    </div>
                }
            </div>
        </div>
    `, providers: [
      ExploreSpacesService,
      ExploreDesksService,
      ExploreZonesService,
      ExploreParkingService,
      SpacePipe
    ], imports: [
      CdkTrapFocus,
      AccessibilityControlsComponent,
      IconComponent,
      AuthenticatedImageDirective,
      CustomTooltipComponent,
      RouterModule,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      ExploreSearchComponent,
      InteractiveMapComponent,
      ExploreDirectionsComponent,
      ExploreRouteOverviewComponent,
      ExploreOutdoorViewComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;59c187f5c41ee4ecc442e4a27538a3705c2d95e29d3770d64524df8725f62ff7;/home/runner/work/user-interfaces/user-interfaces/libs/explore/src/lib/explore.component.ts */\n:host {\n  position: absolute;\n  display: flex;\n  flex-direction: column;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: var(--base-200);\n}\nhr {\n  margin-top: 0.5rem !important;\n  margin-bottom: 0.5rem !important;\n}\n/*# sourceMappingURL=explore.component.css.map */\n"] }]
  }], null, { reset_when_idle: [{ type: Input, args: [{ isSignal: true, alias: "reset_when_idle", required: false }] }], _map: [{ type: ViewChild, args: [forwardRef(() => InteractiveMapComponent), { isSignal: true }] }], onMouse: [{
    type: HostListener,
    args: ["window:mousedown"]
  }], onTouch: [{
    type: HostListener,
    args: ["window:touchstart"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExploreComponent, { className: "ExploreComponent", filePath: "libs/explore/src/lib/explore.component.ts", lineNumber: 394 });
})();

// apps/visitor-kiosk/src/app/explore.routes.ts
var VisitorKioskExploreComponent = class _VisitorKioskExploreComponent {
  static {
    this.\u0275fac = function VisitorKioskExploreComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VisitorKioskExploreComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VisitorKioskExploreComponent, selectors: [["visitor-kiosk-explore"]], decls: 1, vars: 1, consts: [["app-explore", "", 3, "reset_when_idle"]], template: function VisitorKioskExploreComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("reset_when_idle", false);
      }
    }, dependencies: [ExploreComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisitorKioskExploreComponent, [{
    type: Component,
    args: [{
      selector: "visitor-kiosk-explore",
      template: `<div app-explore [reset_when_idle]="false"></div>`,
      imports: [ExploreComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VisitorKioskExploreComponent, { className: "VisitorKioskExploreComponent", filePath: "apps/visitor-kiosk/src/app/explore.routes.ts", lineNumber: 14 });
})();
var ROUTES = [
  { path: "", component: VisitorKioskExploreComponent },
  { path: ":search_type", component: VisitorKioskExploreComponent }
];
export {
  ROUTES,
  VisitorKioskExploreComponent
};
//# debugId=6f754893-db13-5f33-95f8-5f862c85a43f
//# sourceMappingURL=explore.routes-UT2AHFBX.js.map
