import {
  SelectComponent
} from "./chunk-RU43UQFW.js";
import {
  OptionComponent
} from "./chunk-MSXWWK2G.js";
import {
  provideValueAccessor
} from "./chunk-ISX6W5RR.js";
import {
  SpinnerComponent
} from "./chunk-KFAHLVVZ.js";
import {
  DialogCloseDirective
} from "./chunk-3V7EGADD.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-57BZR56R.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-PZM2WO5O.js";
import {
  FormFieldComponent
} from "./chunk-EOWZBTTW.js";
import {
  CheckboxControlValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-R6QLUW6U.js";
import {
  TranslatePipe
} from "./chunk-2FY6FIW2.js";
import {
  IconComponent
} from "./chunk-4EA2F2YM.js";
import {
  AsyncHandler,
  currentUser,
  isBefore,
  reloadUserData
} from "./chunk-6XO5YIE2.js";
import {
  addDays,
  endOfDay,
  endOfDayInTimezone,
  format,
  formatTimeInTimezone,
  getTimeInTimezone,
  getTimezoneOffsetString,
  i18n,
  markUserDateChange,
  orThrow,
  set,
  setTimeInTimezone,
  startOfDay,
  startOfDayInTimezone,
  startOfMinute,
  startOfWeek,
  users_exports
} from "./chunk-J2RLNL3F.js";
import {
  notifyError
} from "./chunk-BQKC2AJI.js";
import {
  CommonModule,
  Component,
  DatePipe,
  Input,
  Output,
  ViewChild,
  computed,
  inject,
  input,
  model,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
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
  ɵɵpipeBind3,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-7KSRY6IT.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/form-fields/src/lib/time-field.component.ts
var _c0 = ["time_menu"];
var _c1 = ["time_input"];
var _c2 = ["*"];
var _forTrack0 = ($index, $item) => $item.id;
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
    \u0275\u0275repeaterCreate(2, TimeFieldComponent_ng_template_2_For_3_Template, 8, 9, "button", 15, _forTrack0, false, TimeFieldComponent_ng_template_2_ForEmpty_4_Template, 3, 3, "div", 16);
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
  setDisabledState(disabled) {
    this.disabled.set(disabled);
    this._time_options.set(this.generateAvailableTimes(this.date(), !this.no_past_times() || disabled, this.step()));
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
        \u0275\u0275viewQuerySignal(ctx._menu_panel, _c0, 5)(ctx._time_input, _c1, 5);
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

// libs/users/src/lib/wfh-settings-modal.component.ts
function WFHSettingsModalComponent_Conditional_4_Template(rf, ctx) {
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
function WFHSettingsModalComponent_Conditional_5_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 12);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275listener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_For_3_Template_input_ngModelChange_4_listener($event) {
      const day_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.setWeekdayEnabled(day_r2.getDay(), $event);
      return \u0275\u0275resetView($event && ctx_r2.initialiseDay(day_r2.getDay()));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 3, day_r2, "EEE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.weekdays_enabled()[day_r2.getDay()]);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(5, 6, day_r2, "EEEE"));
    \u0275\u0275control();
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r7 = ctx.$implicit;
    \u0275\u0275property("value", type_r7.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r7.name, " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const \u0275$index_42_r9 = \u0275\u0275nextContext().$index;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.addBlock(ctx_r2.settings()[day_r6.getDay()], \u0275$index_42_r9));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "add");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.WORK_BLOCK_ADD"));
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const \u0275$index_42_r9 = \u0275\u0275nextContext().$index;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeBlock(ctx_r2.settings()[day_r6.getDay()], \u0275$index_42_r9));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "delete");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.WORK_BLOCK_REMOVE"));
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "a-time-field", 18);
    \u0275\u0275listener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template_a_time_field_ngModelChange_1_listener($event) {
      const block_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setStartTime(block_r5, day_r6.getDay(), $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(2, "a-time-field", 18);
    \u0275\u0275listener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template_a_time_field_ngModelChange_2_listener($event) {
      const block_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const day_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setEndTime(block_r5, day_r6.getDay(), $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(3, "app-form-field", 19)(4, "app-select", 20);
    \u0275\u0275twoWayListener("ngModelChange", function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template_app_select_ngModelChange_4_listener($event) {
      const block_r5 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(block_r5.location, $event) || (block_r5.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(5, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_For_6_Template, 2, 2, "app-option", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_7_Template, 4, 3, "button", 22);
    \u0275\u0275conditionalCreate(8, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Conditional_8_Template, 4, 3, "button", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r5 = ctx.$implicit;
    const \u0275$index_42_r9 = ctx.$index;
    const day_r6 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.timeFrom(block_r5.start_time))("from", ctx_r2.timeFrom((\u0275$index_42_r9 > 0 ? ctx_r2.settings()[day_r6.getDay()].blocks[\u0275$index_42_r9 - 1]?.end_time : 0) || 0))("no_error", true);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.timeFrom(block_r5.end_time))("from", ctx_r2.timeFrom(block_r5.start_time + 0.25))("no_error", true);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", block_r5.location);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.options());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_42_r9 === 0 ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_42_r9 !== 0 ? 8 : -1);
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 15);
    \u0275\u0275repeaterCreate(2, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_For_3_Template, 9, 9, "div", 16, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3", 17);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.settings()[day_r6.getDay()].blocks);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 1, day_r6, "EEEE"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Conditional_0_Template, 7, 4, "div", 14);
  }
  if (rf & 2) {
    const day_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.weekdays_enabled()[day_r6.getDay()] ? 0 : -1);
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, WFHSettingsModalComponent_Conditional_5_Conditional_7_For_2_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(3, "h3", 13);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.days);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.WORK_HOURS"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "img", 26);
    \u0275\u0275elementStart(2, "p", 27);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "COMMON.WORK_SETTINGS_EMPTY"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 3)(1, "div", 6);
    \u0275\u0275repeaterCreate(2, WFHSettingsModalComponent_Conditional_5_For_3_Template, 6, 9, "div", 7, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(4, "h3", 8);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, WFHSettingsModalComponent_Conditional_5_Conditional_7_Template, 6, 3, "div", 9)(8, WFHSettingsModalComponent_Conditional_5_Conditional_8_Template, 5, 3, "div", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.days);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "COMMON.WORK_DAYS"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.has_working_days() ? 7 : 8);
  }
}
function WFHSettingsModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "app-spinner", 28);
    \u0275\u0275elementStart(2, "p", 27);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "COMMON.WORK_SETTINGS_SAVE"), " ");
  }
}
function WFHSettingsModalComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 5)(1, "button", 29);
    \u0275\u0275listener("click", function WFHSettingsModalComponent_Conditional_7_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveChanges());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "COMMON.SAVE"), " ");
  }
}
var WFHSettingsModalComponent = class _WFHSettingsModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this.options = signal(
      [],
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.option = signal(
      "",
      ...ngDevMode ? [{ debugName: "option" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.settings = signal(
      [],
      ...ngDevMode ? [{ debugName: "settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.weekdays_enabled = signal(
      {},
      ...ngDevMode ? [{ debugName: "weekdays_enabled" }] : (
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
    this.days = new Array(7).fill(0).map((_, idx) => addDays(startOfWeek(addDays(Date.now(), 30)), idx));
    this.has_working_days = computed(
      () => {
        const weekdays_enabled = this.weekdays_enabled();
        return Object.keys(weekdays_enabled).some((day) => weekdays_enabled[day]);
      },
      ...ngDevMode ? [{ debugName: "has_working_days" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.now = computed(
      () => startOfMinute(Date.now()).getTime(),
      ...ngDevMode ? [{ debugName: "now" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    const user = currentUser();
    const prefs = this._data?.local ? this._data.preferences : user.work_preferences;
    const settings = [];
    const weekdays_enabled = {};
    for (const pref of prefs || []) {
      if (!pref)
        continue;
      const blocks = (pref.blocks || []).map((block) => __spreadValues({}, block));
      settings[pref.day_of_week] = __spreadProps(__spreadValues({}, pref), { blocks });
      if (blocks.length)
        weekdays_enabled[pref.day_of_week] = true;
    }
    this.settings.set(settings);
    this.weekdays_enabled.set(weekdays_enabled);
    const options = [
      { id: "wfo", name: i18n("COMMON.WORK_OFFICE"), icon: "business" },
      { id: "wfh", name: i18n("COMMON.WORK_HOME"), icon: "home" },
      { id: "aol", name: i18n("COMMON.WORK_LEAVE"), icon: "event_busy" }
    ];
    this.options.set(options);
    this.option.set(options[0].id);
  }
  timeFrom(hours) {
    return startOfMinute(set(addDays(/* @__PURE__ */ new Date(), 1), {
      hours: Math.floor(hours),
      minutes: hours * 60 % 60
    })).getTime();
  }
  fromTime(time) {
    const date = new Date(time);
    return date.getHours() + date.getMinutes() / 60;
  }
  initialiseDay(day) {
    const settings = this.settings();
    if (!settings[day])
      settings[day] = { day_of_week: day, blocks: [] };
    if (!settings[day].blocks)
      settings[day].blocks = [];
    if (settings[day].blocks.length === 0) {
      this.addBlock(settings[day], 0);
    }
    this.settings.set([...settings]);
  }
  addBlock(pref, index) {
    pref.blocks.splice(index + 1, 0, {
      start_time: 9,
      end_time: 17,
      location: "wfo"
    });
    this.cleanupBlocks(pref);
    this.settings.update((settings) => [...settings]);
  }
  removeBlock(pref, index) {
    if (pref.blocks.length <= 1)
      return;
    pref.blocks.splice(index, 1);
    this.settings.update((settings) => [...settings]);
  }
  setEndTime(block, day, time) {
    setTimeout(() => {
      block.end_time = this.fromTime(time);
      this.cleanupBlocks(this.settings()[day]);
      this.settings.update((settings) => [...settings]);
    }, 50);
  }
  setStartTime(block, day, time) {
    setTimeout(() => {
      block.start_time = this.fromTime(time);
      this.cleanupBlocks(this.settings()[day]);
      this.settings.update((settings) => [...settings]);
    }, 50);
  }
  cleanupBlocks(pref) {
    if (!pref?.blocks?.length)
      return;
    for (let i = 0; i < pref.blocks.length; i++) {
      const block = pref.blocks[i];
      if (i > 0) {
        if (block.start_time < pref.blocks[i - 1].end_time) {
          block.start_time = pref.blocks[i - 1].end_time;
        }
      }
      if (block.end_time <= block.start_time) {
        block.end_time = block.start_time + 1;
      }
    }
  }
  async saveChanges(close = true) {
    this.loading.set(true);
    this._dialog_ref.disableClose = true;
    const new_settings = new Array(7).fill(0).map((_, idx) => ({ day_of_week: idx, blocks: [] }));
    for (const day of this.days) {
      const day_of_week = day.getDay();
      if (this.weekdays_enabled()[day_of_week]) {
        new_settings[day_of_week] = {
          day_of_week,
          blocks: this.settings()[day_of_week].blocks
        };
      }
    }
    if (!this._data?.local) {
      try {
        const user = await users_exports.current().then(orThrow);
        await users_exports.update({
          id: user.id,
          body: {
            groups: user.groups.filter((_) => !_.startsWith("placeos_")),
            work_preferences: new_settings.map((pref) => ({
              day_of_week: pref.day_of_week,
              blocks: pref.blocks.map(({ start_time, end_time, location }) => ({
                start_time,
                end_time,
                location
              }))
            }))
          }
        }).then(orThrow);
      } catch (error) {
        notifyError("Unable to save user work preferences.");
        throw error;
      } finally {
        this.loading.set(false);
        this._dialog_ref.disableClose = false;
      }
    } else {
      this.loading.set(false);
      this._dialog_ref.disableClose = false;
    }
    if (close) {
      if (!this._data?.local)
        reloadUserData();
      this._dialog_ref.close(new_settings);
    }
  }
  setWeekdayEnabled(day, enabled) {
    this.weekdays_enabled.update((current) => __spreadProps(__spreadValues({}, current), {
      [day]: enabled
    }));
  }
  static {
    this.\u0275fac = function WFHSettingsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WFHSettingsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WFHSettingsModalComponent, selectors: [["wfh-settings-modal"]], decls: 8, vars: 6, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "w-[calc(100%-1rem)]", "rounded-sm", "border-none", "p-2"], [1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", "", 1, "bg-base-200"], [1, "relative", "flex", "max-h-[calc(100vh-9rem)]", "w-160", "max-w-full", "flex-col", "space-y-2", "overflow-x-hidden", "overflow-y-auto", "rounded-sm", "px-2", "py-4", "sm:max-h-[65vh]", "sm:p-4"], ["loading", "", 1, "bg-base-100", "relative", "flex", "h-72", "w-[24rem]", "flex-col", "items-center", "justify-center", "space-y-2", "overflow-hidden", "rounded-sm", "text-center"], [1, "border-base-200", "flex", "justify-end", "border-t", "px-4", "py-2"], [1, "border-base-300", "relative", "mb-4", "flex", "w-full", "items-center", "justify-between", "space-x-2", "rounded-sm", "border", "p-2"], [1, "flex", "flex-1", "flex-col", "items-center", "pt-2"], [1, "bg-base-100", "absolute", "top-0", "left-2", "-translate-y-1/2", "px-2"], [1, "border-base-300", "relative", "flex", "w-full", "flex-col", "items-center", "justify-between", "space-y-4", "rounded-sm", "border", "px-2", "pt-6", "pb-4", "sm:px-4"], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-4", "px-8", "py-16"], [1, "text-xs", "font-bold", "uppercase"], ["type", "checkbox", 1, "my-3", 3, "ngModelChange", "ngModel"], [1, "bg-base-100", "absolute", "top-0", "left-2", "m-0!", "-translate-y-1/2", "px-2"], [1, "border-base-200", "relative", "flex", "w-full", "items-center", "justify-between", "space-x-2", "rounded-sm", "border", "p-2"], [1, "w-1/2", "flex-1", "space-y-2", "pt-2"], [1, "flex", "items-center", "space-x-2"], [1, "border-base-200", "bg-base-100", "bg-opacity-50", "absolute", "top-0", "left-2", "-translate-y-1/2", "rounded-sm", "border", "px-2", "text-sm", "font-medium"], [1, "w-1/4", "flex-1", 3, "ngModelChange", "ngModel", "from", "no_error"], [1, "no-subscript", "w-1/4", "flex-1"], [3, "ngModelChange", "ngModel"], [3, "value"], ["icon", "", "ripple", "", 1, "border-base-400", "h-12", "w-12", "rounded-sm", "border"], ["icon", "", "ripple", "", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border"], ["icon", "", "ripple", "", 1, "border-base-400", "h-12", "w-12", "rounded-sm", "border", 3, "click"], ["icon", "", "ripple", "", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border", 3, "click"], ["src", "assets/icons/no-results.svg", 1, "m-auto"], [1, "opacity-30"], [3, "diameter"], ["btn", "", "ripple", "", 1, "w-48", 3, "click"]], template: function WFHSettingsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, WFHSettingsModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, WFHSettingsModalComponent_Conditional_5_Template, 9, 4, "main", 3)(6, WFHSettingsModalComponent_Conditional_6_Template, 5, 4, "div", 4);
        \u0275\u0275conditionalCreate(7, WFHSettingsModalComponent_Conditional_7_Template, 4, 3, "footer", 5);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "COMMON.WORK_LOCATION_SETTINGS"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 5 : 6);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 7 : -1);
      }
    }, dependencies: [
      CommonModule,
      DialogCloseDirective,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      TimeFieldComponent,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
      IconComponent,
      SpinnerComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WFHSettingsModalComponent, [{
    type: Component,
    args: [{ selector: `wfh-settings-modal`, template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{ 'COMMON.WORK_LOCATION_SETTINGS' | translate }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                    class="bg-base-200"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main
                class="relative flex max-h-[calc(100vh-9rem)] w-160 max-w-full flex-col space-y-2 overflow-x-hidden overflow-y-auto rounded-sm px-2 py-4 sm:max-h-[65vh] sm:p-4"
            >
                <div
                    class="border-base-300 relative mb-4 flex w-full items-center justify-between space-x-2 rounded-sm border p-2"
                >
                    @for (day of days; track day) {
                        <div class="flex flex-1 flex-col items-center pt-2">
                            <div class="text-xs font-bold uppercase">
                                {{ day | date: 'EEE' }}
                            </div>
                            <input
                                type="checkbox"
                                class="my-3"
                                [attr.aria-label]="day | date: 'EEEE'"
                                [ngModel]="weekdays_enabled()[day.getDay()]"
                                (ngModelChange)="
                                    setWeekdayEnabled(day.getDay(), $event);
                                    $event && initialiseDay(day.getDay())
                                "
                            />
                        </div>
                    }
                    <h3
                        class="bg-base-100 absolute top-0 left-2 -translate-y-1/2 px-2"
                    >
                        {{ 'COMMON.WORK_DAYS' | translate }}
                    </h3>
                </div>
                @if (has_working_days()) {
                    <div
                        class="border-base-300 relative flex w-full flex-col items-center justify-between space-y-4 rounded-sm border px-2 pt-6 pb-4 sm:px-4"
                    >
                        @for (day of days; track day) {
                            @if (weekdays_enabled()[day.getDay()]) {
                                <div
                                    class="border-base-200 relative flex w-full items-center justify-between space-x-2 rounded-sm border p-2"
                                >
                                    <div class="w-1/2 flex-1 space-y-2 pt-2">
                                        @for (
                                            block of settings()[day.getDay()]
                                                .blocks;
                                            track block;
                                            let i = $index
                                        ) {
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <a-time-field
                                                    [ngModel]="
                                                        timeFrom(
                                                            block.start_time
                                                        )
                                                    "
                                                    (ngModelChange)="
                                                        setStartTime(
                                                            block,
                                                            day.getDay(),
                                                            $event
                                                        )
                                                    "
                                                    [from]="
                                                        timeFrom(
                                                            (i > 0
                                                                ? settings()[
                                                                      day.getDay()
                                                                  ].blocks[
                                                                      i - 1
                                                                  ]?.end_time
                                                                : 0) || 0
                                                        )
                                                    "
                                                    [no_error]="true"
                                                    class="w-1/4 flex-1"
                                                ></a-time-field>
                                                <a-time-field
                                                    [ngModel]="
                                                        timeFrom(block.end_time)
                                                    "
                                                    (ngModelChange)="
                                                        setEndTime(
                                                            block,
                                                            day.getDay(),
                                                            $event
                                                        )
                                                    "
                                                    [from]="
                                                        timeFrom(
                                                            block.start_time +
                                                                0.25
                                                        )
                                                    "
                                                    [no_error]="true"
                                                    class="w-1/4 flex-1"
                                                ></a-time-field>
                                                <app-form-field
                                                    class="no-subscript w-1/4 flex-1"
                                                >
                                                    <app-select
                                                        [(ngModel)]="
                                                            block.location
                                                        "
                                                    >
                                                        @for (
                                                            type of options();
                                                            track type
                                                        ) {
                                                            <app-option
                                                                [value]="
                                                                    type.id
                                                                "
                                                            >
                                                                {{ type.name }}
                                                            </app-option>
                                                        }
                                                    </app-select>
                                                </app-form-field>
                                                @if (i === 0) {
                                                    <button
                                                        [attr.aria-label]="
                                                            'COMMON.WORK_BLOCK_ADD'
                                                                | translate
                                                        "
                                                        icon
                                                        ripple
                                                        (click)="
                                                            addBlock(
                                                                settings()[
                                                                    day.getDay()
                                                                ],
                                                                i
                                                            )
                                                        "
                                                        class="border-base-400 h-12 w-12 rounded-sm border"
                                                    >
                                                        <icon>add</icon>
                                                    </button>
                                                }
                                                @if (i !== 0) {
                                                    <button
                                                        [attr.aria-label]="
                                                            'COMMON.WORK_BLOCK_REMOVE'
                                                                | translate
                                                        "
                                                        icon
                                                        ripple
                                                        class="border-error text-error h-12 w-12 rounded-sm border"
                                                        (click)="
                                                            removeBlock(
                                                                settings()[
                                                                    day.getDay()
                                                                ],
                                                                i
                                                            )
                                                        "
                                                    >
                                                        <icon>delete</icon>
                                                    </button>
                                                }
                                            </div>
                                        }
                                    </div>
                                    <h3
                                        class="border-base-200 bg-base-100 bg-opacity-50 absolute top-0 left-2 -translate-y-1/2 rounded-sm border px-2 text-sm font-medium"
                                    >
                                        {{ day | date: 'EEEE' }}
                                    </h3>
                                </div>
                            }
                        }
                        <h3
                            class="bg-base-100 absolute top-0 left-2 m-0! -translate-y-1/2 px-2"
                        >
                            {{ 'COMMON.WORK_HOURS' | translate }}
                        </h3>
                    </div>
                } @else {
                    <div
                        class="flex flex-col items-center justify-center space-y-4 px-8 py-16"
                    >
                        <img src="assets/icons/no-results.svg" class="m-auto" />
                        <p class="opacity-30">
                            {{ 'COMMON.WORK_SETTINGS_EMPTY' | translate }}
                        </p>
                    </div>
                }
            </main>
        } @else {
            <div
                loading
                class="bg-base-100 relative flex h-72 w-[24rem] flex-col items-center justify-center space-y-2 overflow-hidden rounded-sm text-center"
            >
                <app-spinner [diameter]="32"></app-spinner>
                <p class="opacity-30">
                    {{ 'COMMON.WORK_SETTINGS_SAVE' | translate }}
                </p>
            </div>
        }
        @if (!loading()) {
            <footer class="border-base-200 flex justify-end border-t px-4 py-2">
                <button btn ripple class="w-48" (click)="saveChanges()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `, imports: [
      CommonModule,
      DialogCloseDirective,
      TranslatePipe,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      TimeFieldComponent,
      FormsModule,
      IconComponent,
      SpinnerComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WFHSettingsModalComponent, { className: "WFHSettingsModalComponent", filePath: "libs/users/src/lib/wfh-settings-modal.component.ts", lineNumber: 269 });
})();

export {
  TimeFieldComponent,
  WFHSettingsModalComponent
};
//# debugId=11164974-3f94-541c-a6f4-9393a7f3f6fd
//# sourceMappingURL=chunk-2DWBVLEZ.js.map
