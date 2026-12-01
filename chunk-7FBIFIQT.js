import {
  PANEL_POSITIONS,
  VIEWPORT_MARGIN
} from "./chunk-GTFL6VP5.js";
import {
  CdkConnectedOverlay
} from "./chunk-ITMH4PWK.js";
import {
  ActiveDescendantKeyManager
} from "./chunk-EMTKG6LU.js";
import {
  i18n
} from "./chunk-K4M7HEJT.js";
import {
  Component,
  ContentChildren,
  Directive,
  ElementRef,
  InjectionToken,
  Injector,
  Input,
  Output,
  booleanAttribute,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  numberAttribute,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuerySignal,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵstyleProp,
  ɵɵtemplate
} from "./chunk-YFFEOEXM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-MRTC5IFT.js";

// libs/components/src/lib/controls/spinner.component.ts
var CIRCUMFERENCE = 2 * Math.PI * 45;
var _SpinnerComponent = class _SpinnerComponent {
  constructor() {
    this.label = input(
      void 0,
      ...ngDevMode ? [{ debugName: "label" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.diameter = input(48, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "diameter" } : (
      /* istanbul ignore next */
      {}
    )), { transform: numberAttribute }));
    this.value = input(
      void 0,
      ...ngDevMode ? [{ debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.circumference = CIRCUMFERENCE;
    this.offset = computed(
      () => {
        const value = this.value();
        if (value === void 0)
          return null;
        const clamped = Math.min(100, Math.max(0, value));
        return CIRCUMFERENCE * (1 - clamped / 100);
      },
      ...ngDevMode ? [{ debugName: "offset" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Read on each check, as translations can load after the first render */
  get default_label() {
    return i18n("COMMON.LOADING");
  }
};
_SpinnerComponent.\u0275fac = function SpinnerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SpinnerComponent)();
};
_SpinnerComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpinnerComponent, selectors: [["app-spinner"]], hostAttrs: ["role", "progressbar"], hostVars: 8, hostBindings: function SpinnerComponent_HostBindings(rf, ctx) {
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", ctx.label() || ctx.default_label)("aria-valuemin", ctx.value() === void 0 ? null : 0)("aria-valuemax", ctx.value() === void 0 ? null : 100)("aria-valuenow", ctx.value() ?? null);
    \u0275\u0275styleProp("width", ctx.diameter(), "px")("height", ctx.diameter(), "px");
  }
}, inputs: { label: [1, "label"], diameter: [1, "diameter"], value: [1, "value"] }, decls: 2, vars: 6, consts: [["viewBox", "0 0 100 100"], ["cx", "50", "cy", "50", "r", "45"]], template: function SpinnerComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 0);
    \u0275\u0275domElement(1, "circle", 1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275classProp("spin", ctx.value() === void 0);
    \u0275\u0275advance();
    \u0275\u0275styleProp("stroke-dasharray", ctx.circumference)("stroke-dashoffset", ctx.offset());
  }
}, encapsulation: 2 });
var SpinnerComponent = _SpinnerComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpinnerComponent, [{
    type: Component,
    args: [{
      selector: "app-spinner",
      template: `
        <svg viewBox="0 0 100 100" [class.spin]="value() === undefined">
            <circle
                cx="50"
                cy="50"
                r="45"
                [style.stroke-dasharray]="circumference"
                [style.stroke-dashoffset]="offset()"
            />
        </svg>
    `,
      host: {
        role: "progressbar",
        "[attr.aria-label]": "label() || default_label",
        "[style.width.px]": "diameter()",
        "[style.height.px]": "diameter()",
        "[attr.aria-valuemin]": "value() === undefined ? null : 0",
        "[attr.aria-valuemax]": "value() === undefined ? null : 100",
        "[attr.aria-valuenow]": "value() ?? null"
      }
    }]
  }], null, { label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }], diameter: [{ type: Input, args: [{ isSignal: true, alias: "diameter", required: false }] }], value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SpinnerComponent, { className: "SpinnerComponent", filePath: "libs/components/src/lib/controls/spinner.component.ts", lineNumber: 34 });
})();

// libs/components/src/lib/controls/option.component.ts
var _c0 = ["*"];
function OptionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "span", 0);
  }
}
var OPTION_HOST = new InjectionToken("OPTION_HOST");
var next_id = 0;
var _OptionComponent = class _OptionComponent {
  constructor() {
    this._host = inject(OPTION_HOST);
    this._element = inject(ElementRef);
    this.id = `app-option-${next_id++}`;
    this.value = input(
      ...ngDevMode ? [void 0, { debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active = signal(
      false,
      ...ngDevMode ? [{ debugName: "active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.multiple = computed(
      () => this._host.multiple(),
      ...ngDevMode ? [{ debugName: "multiple" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected = computed(
      () => {
        this.value();
        return this._host.isSelected(this);
      },
      ...ngDevMode ? [{ debugName: "selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /**
   * Whether the user can pick the option. A plain property, as the
   * key manager reads it to skip the option.
   */
  set disabled(value) {
    this._disabled.set(value);
  }
  get disabled() {
    return this._disabled();
  }
  /** Display text of the option */
  getLabel() {
    var _a;
    return ((_a = this._element.nativeElement.textContent) == null ? void 0 : _a.trim()) ?? "";
  }
  pickOption() {
    if (!this.disabled)
      this._host.pick(this);
  }
  /**
   * Pick the option from the keyboard. It clicks the option, so a
   * `(click)` handler on the `app-option` runs as it does for the mouse.
   */
  click() {
    this._element.nativeElement.click();
  }
  setActiveStyles() {
    var _a, _b;
    this.active.set(true);
    (_b = (_a = this._element.nativeElement).scrollIntoView) == null ? void 0 : _b.call(_a, { block: "nearest" });
  }
  setInactiveStyles() {
    this.active.set(false);
  }
};
_OptionComponent.\u0275fac = function OptionComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _OptionComponent)();
};
_OptionComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OptionComponent, selectors: [["app-option"]], hostAttrs: ["role", "option"], hostVars: 5, hostBindings: function OptionComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("mousedown", function OptionComponent_mousedown_HostBindingHandler($event) {
      return $event.preventDefault();
    })("click", function OptionComponent_click_HostBindingHandler() {
      return ctx.pickOption();
    });
  }
  if (rf & 2) {
    \u0275\u0275domProperty("id", ctx.id);
    \u0275\u0275attribute("aria-selected", ctx.selected())("aria-disabled", ctx.disabled);
    \u0275\u0275classProp("active", ctx.active());
  }
}, inputs: { value: [1, "value"], disabled: [2, "disabled", "disabled", booleanAttribute] }, ngContentSelectors: _c0, decls: 3, vars: 1, consts: [["aria-hidden", "true", 1, "option-check"], [1, "option-text"]], template: function OptionComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef();
    \u0275\u0275conditionalCreate(0, OptionComponent_Conditional_0_Template, 1, 0, "span", 0);
    \u0275\u0275domElementStart(1, "span", 1);
    \u0275\u0275projection(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.multiple() ? 0 : -1);
  }
}, encapsulation: 2 });
var OptionComponent = _OptionComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OptionComponent, [{
    type: Component,
    args: [{
      selector: "app-option",
      template: `
        @if (multiple()) {
            <span class="option-check" aria-hidden="true"></span>
        }
        <span class="option-text"><ng-content /></span>
    `,
      host: {
        role: "option",
        "[id]": "id",
        "[attr.aria-selected]": "selected()",
        "[attr.aria-disabled]": "disabled",
        "[class.active]": "active()",
        // Keep the focus on the select or input that owns the option
        "(mousedown)": "$event.preventDefault()",
        "(click)": "pickOption()"
      }
    }]
  }], null, { value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }], disabled: [{
    type: Input,
    args: [{ transform: booleanAttribute }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OptionComponent, { className: "OptionComponent", filePath: "libs/components/src/lib/controls/option.component.ts", lineNumber: 51 });
})();

// libs/components/src/lib/controls/autocomplete.component.ts
var _c02 = ["*"];
function AutocompleteComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("id", ctx_r0.panel_id);
  }
}
var next_id2 = 0;
var _AutocompleteComponent = class _AutocompleteComponent {
  constructor() {
    this.panel_id = `app-autocomplete-${next_id2++}`;
    this.positions = PANEL_POSITIONS;
    this.viewport_margin = VIEWPORT_MARGIN;
    this.options = contentChildren(OptionComponent, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "options" } : (
      /* istanbul ignore next */
      {}
    )), { descendants: true }));
    this.displayWith = input(
      null,
      ...ngDevMode ? [{ debugName: "displayWith" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.optionSelected = output();
    this.trigger = signal(
      null,
      ...ngDevMode ? [{ debugName: "trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showing = computed(
      () => !!this.trigger() && this.options().length > 0,
      ...ngDevMode ? [{ debugName: "showing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.origin = signal(
      inject(ElementRef).nativeElement,
      ...ngDevMode ? [{ debugName: "origin" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.width = signal(
      0,
      ...ngDevMode ? [{ debugName: "width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.multiple = () => false;
  }
  isSelected() {
    return false;
  }
  pick(option) {
    var _a;
    (_a = this.trigger()) == null ? void 0 : _a.pick(option);
    this.optionSelected.emit({ value: option.value() });
  }
  /** Show the panel under `box` for the input */
  show(trigger, box) {
    this.origin.set(box);
    this.width.set(box.getBoundingClientRect().width);
    this.trigger.set(trigger);
  }
  /** Hide the panel, if it shows for the input */
  hide(trigger) {
    if (this.trigger() === trigger)
      this.trigger.set(null);
  }
};
_AutocompleteComponent.\u0275fac = function AutocompleteComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AutocompleteComponent)();
};
_AutocompleteComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AutocompleteComponent, selectors: [["app-autocomplete"]], contentQueries: function AutocompleteComponent_ContentQueries(rf, ctx, dirIndex) {
  if (rf & 1) {
    \u0275\u0275contentQuerySignal(dirIndex, ctx.options, OptionComponent, 5);
  }
  if (rf & 2) {
    \u0275\u0275queryAdvance();
  }
}, inputs: { displayWith: [1, "displayWith"] }, outputs: { optionSelected: "optionSelected" }, exportAs: ["appAutocomplete"], features: [\u0275\u0275ProvidersFeature([
  {
    provide: OPTION_HOST,
    useExisting: forwardRef(() => _AutocompleteComponent)
  }
])], ngContentSelectors: _c02, decls: 1, vars: 6, consts: [["cdkConnectedOverlay", "", "cdkConnectedOverlayUsePopover", "inline", 3, "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPositions", "cdkConnectedOverlayViewportMargin", "cdkConnectedOverlayPush", "cdkConnectedOverlayWidth"], ["role", "listbox", 1, "select-panel", 3, "id"]], template: function AutocompleteComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef();
    \u0275\u0275template(0, AutocompleteComponent_ng_template_0_Template, 2, 1, "ng-template", 0);
  }
  if (rf & 2) {
    \u0275\u0275property("cdkConnectedOverlayOrigin", ctx.origin())("cdkConnectedOverlayOpen", ctx.showing())("cdkConnectedOverlayPositions", ctx.positions)("cdkConnectedOverlayViewportMargin", ctx.viewport_margin)("cdkConnectedOverlayPush", true)("cdkConnectedOverlayWidth", ctx.width());
  }
}, dependencies: [CdkConnectedOverlay], encapsulation: 2 });
var AutocompleteComponent = _AutocompleteComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutocompleteComponent, [{
    type: Component,
    args: [{
      selector: "app-autocomplete",
      exportAs: "appAutocomplete",
      template: `
        <!-- A popover next to the input, so the panel stays in the DOM of a
             dialog that the input is in -->
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="showing()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayViewportMargin]="viewport_margin"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayWidth]="width()"
            cdkConnectedOverlayUsePopover="inline"
        >
            <div class="select-panel" role="listbox" [id]="panel_id">
                <ng-content />
            </div>
        </ng-template>
    `,
      imports: [CdkConnectedOverlay],
      providers: [
        {
          provide: OPTION_HOST,
          useExisting: forwardRef(() => AutocompleteComponent)
        }
      ]
    }]
  }], null, { options: [{ type: ContentChildren, args: [forwardRef(() => OptionComponent), __spreadProps(__spreadValues({}, {
    descendants: true
  }), { isSignal: true })] }], displayWith: [{ type: Input, args: [{ isSignal: true, alias: "displayWith", required: false }] }], optionSelected: [{ type: Output, args: ["optionSelected"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AutocompleteComponent, { className: "AutocompleteComponent", filePath: "libs/components/src/lib/controls/autocomplete.component.ts", lineNumber: 58 });
})();
var _AutocompleteTriggerDirective = class _AutocompleteTriggerDirective {
  constructor() {
    this._element = inject(ElementRef);
    this._injector = inject(Injector);
    this._writing = false;
    this.panel = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "panel" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appAutocomplete" }));
    this.connectedTo = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "connectedTo" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appAutocompleteConnectedTo" }));
    this.opened = signal(
      false,
      ...ngDevMode ? [{ debugName: "opened" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showing = computed(
      () => {
        var _a;
        return this.opened() && !!((_a = this.panel()) == null ? void 0 : _a.showing());
      },
      ...ngDevMode ? [{ debugName: "showing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_id = signal(
      null,
      ...ngDevMode ? [{ debugName: "active_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  open() {
    const panel = this.panel();
    const host = this._element.nativeElement;
    if (!panel || this.opened() || host.readOnly)
      return;
    const connected = this.connectedTo();
    const box = (connected instanceof ElementRef ? connected.nativeElement : connected) ?? host.closest(".field-box") ?? host;
    panel.show(this, box);
    this._key_manager = new ActiveDescendantKeyManager(panel.options, this._injector).withWrap();
    this._key_manager.change.subscribe(() => {
      var _a;
      return this.active_id.set(((_a = this._key_manager.activeItem) == null ? void 0 : _a.id) ?? null);
    });
    this.opened.set(true);
  }
  close() {
    var _a, _b, _c;
    if (!this.opened())
      return;
    (_a = this.panel()) == null ? void 0 : _a.hide(this);
    (_b = this._key_manager) == null ? void 0 : _b.setActiveItem(-1);
    (_c = this._key_manager) == null ? void 0 : _c.destroy();
    this._key_manager = void 0;
    this.active_id.set(null);
    this.opened.set(false);
  }
  onInput() {
    var _a;
    if (this._writing)
      return;
    this.open();
    (_a = this._key_manager) == null ? void 0 : _a.setActiveItem(-1);
  }
  onKeydown(keyboard_event) {
    var _a, _b;
    const event = keyboard_event;
    if (event.key === "Escape" && this.showing()) {
      event.preventDefault();
      event.stopPropagation();
      this.close();
    } else if (event.key === "Enter" && ((_a = this._key_manager) == null ? void 0 : _a.activeItem)) {
      event.preventDefault();
      this._key_manager.activeItem.click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      this.open();
      (_b = this._key_manager) == null ? void 0 : _b.onKeydown(event);
    }
  }
  ngOnDestroy() {
    this.close();
  }
  /** Write the text of a picked option into the input, then close */
  pick(option) {
    var _a;
    const value = option.value();
    const display = (_a = this.panel()) == null ? void 0 : _a.displayWith();
    const text = display ? display(value) : typeof value === "string" || typeof value === "number" ? `${value}` : null;
    if (text !== null) {
      const element = this._element.nativeElement;
      element.value = text ?? "";
      this._writing = true;
      element.dispatchEvent(new Event("input", { bubbles: true }));
      this._writing = false;
    }
    this.close();
  }
};
_AutocompleteTriggerDirective.\u0275fac = function AutocompleteTriggerDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AutocompleteTriggerDirective)();
};
_AutocompleteTriggerDirective.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AutocompleteTriggerDirective, selectors: [["input", "appAutocomplete", ""], ["textarea", "appAutocomplete", ""]], hostVars: 6, hostBindings: function AutocompleteTriggerDirective_HostBindings(rf, ctx) {
  var _a;
  if (rf & 1) {
    \u0275\u0275listener("focus", function AutocompleteTriggerDirective_focus_HostBindingHandler() {
      return ctx.open();
    })("click", function AutocompleteTriggerDirective_click_HostBindingHandler() {
      return ctx.open();
    })("input", function AutocompleteTriggerDirective_input_HostBindingHandler() {
      return ctx.onInput();
    })("blur", function AutocompleteTriggerDirective_blur_HostBindingHandler() {
      return ctx.close();
    })("keydown", function AutocompleteTriggerDirective_keydown_HostBindingHandler($event) {
      return ctx.onKeydown($event);
    });
  }
  if (rf & 2) {
    \u0275\u0275attribute("role", ctx.panel() ? "combobox" : null)("autocomplete", ctx.panel() ? "off" : null)("aria-autocomplete", ctx.panel() ? "list" : null)("aria-expanded", ctx.panel() ? ctx.showing() : null)("aria-controls", ctx.showing() ? (_a = ctx.panel()) == null ? void 0 : _a.panel_id : null)("aria-activedescendant", ctx.active_id());
  }
}, inputs: { panel: [1, "appAutocomplete", "panel"], connectedTo: [1, "appAutocompleteConnectedTo", "connectedTo"] } });
var AutocompleteTriggerDirective = _AutocompleteTriggerDirective;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutocompleteTriggerDirective, [{
    type: Directive,
    args: [{
      selector: "input[appAutocomplete], textarea[appAutocomplete]",
      host: {
        "[attr.role]": 'panel() ? "combobox" : null',
        "[attr.autocomplete]": 'panel() ? "off" : null',
        "[attr.aria-autocomplete]": 'panel() ? "list" : null',
        "[attr.aria-expanded]": "panel() ? showing() : null",
        "[attr.aria-controls]": "showing() ? panel()?.panel_id : null",
        "[attr.aria-activedescendant]": "active_id()",
        "(focus)": "open()",
        "(click)": "open()",
        "(input)": "onInput()",
        "(blur)": "close()",
        "(keydown)": "onKeydown($event)"
      }
    }]
  }], null, { panel: [{ type: Input, args: [{ isSignal: true, alias: "appAutocomplete", required: false }] }], connectedTo: [{ type: Input, args: [{ isSignal: true, alias: "appAutocompleteConnectedTo", required: false }] }] });
})();

export {
  SpinnerComponent,
  OPTION_HOST,
  OptionComponent,
  AutocompleteComponent,
  AutocompleteTriggerDirective
};
//# debugId=0a60e68f-1af9-56f6-85d9-c02bdd915108
//# sourceMappingURL=chunk-7FBIFIQT.js.map
