import {
  PANEL_POSITIONS,
  VIEWPORT_MARGIN
} from "./chunk-GTFL6VP5.js";
import {
  ActiveDescendantKeyManager
} from "./chunk-CGDSUKLZ.js";
import {
  CdkConnectedOverlay
} from "./chunk-IYUSIY4L.js";
import {
  NG_VALUE_ACCESSOR
} from "./chunk-ABQJO2C3.js";
import {
  Component,
  ContentChild,
  ContentChildren,
  Directive,
  ElementRef,
  InjectionToken,
  Injector,
  Input,
  Output,
  afterEveryRender,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  forwardRef,
  inject,
  input,
  model,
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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-KYLVOTY7.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/controls/option.component.ts
var _c0 = ["*"];
function OptionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "span", 0);
  }
}
var OPTION_HOST = new InjectionToken("OPTION_HOST");
var next_id = 0;
var OptionComponent = class _OptionComponent {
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
    return this._element.nativeElement.textContent?.trim() ?? "";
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
    this.active.set(true);
    this._element.nativeElement.scrollIntoView?.({ block: "nearest" });
  }
  setInactiveStyles() {
    this.active.set(false);
  }
  static {
    this.\u0275fac = function OptionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OptionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OptionComponent, selectors: [["app-option"]], hostAttrs: ["role", "option"], hostVars: 5, hostBindings: function OptionComponent_HostBindings(rf, ctx) {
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
  }
};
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

// libs/components/src/lib/controls/select.component.ts
var _c02 = [[["app-select-trigger"]], [["", "select-search", ""]], "*"];
var _c1 = ["app-select-trigger", "[select-search]", "*"];
function SelectComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.placeholder());
  }
}
function SelectComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projection(0);
  }
}
function SelectComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r0.display(), " ");
  }
}
function SelectComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275listener("keydown", function SelectComponent_ng_template_5_Template_div_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPanelKeydown($event));
    });
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementStart(2, "div", 5);
    \u0275\u0275projection(3, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r0.panel_id);
    \u0275\u0275attribute("aria-multiselectable", ctx_r0.multiple());
  }
}
var SelectTriggerDirective = class _SelectTriggerDirective {
  static {
    this.\u0275fac = function SelectTriggerDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SelectTriggerDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _SelectTriggerDirective, selectors: [["app-select-trigger"]] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectTriggerDirective, [{
    type: Directive,
    args: [{ selector: "app-select-trigger" }]
  }], null, null);
})();
var SAME_VALUE = (a, b) => a === b;
var PANEL_KEYS = ["ArrowUp", "ArrowDown", "Enter", "Escape", "Tab"];
var next_id2 = 0;
var SelectComponent = class _SelectComponent {
  constructor() {
    this._element = inject(ElementRef);
    this._injector = inject(Injector);
    this._onChange = () => void 0;
    this._onTouched = () => void 0;
    this.panel_id = `app-select-panel-${next_id2++}`;
    this.positions = PANEL_POSITIONS;
    this.viewport_margin = VIEWPORT_MARGIN;
    this.value = model(
      ...ngDevMode ? [void 0, { debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.placeholder = input(
      "",
      ...ngDevMode ? [{ debugName: "placeholder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.multiple = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "multiple" } : (
      /* istanbul ignore next */
      {}
    )), { transform: booleanAttribute }));
    this.disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "disabled" } : (
      /* istanbul ignore next */
      {}
    )), { transform: booleanAttribute }));
    this.compareWith = input(
      SAME_VALUE,
      ...ngDevMode ? [{ debugName: "compareWith" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectionChange = output();
    this.openedChange = output();
    this.options = contentChildren(OptionComponent, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "options" } : (
      /* istanbul ignore next */
      {}
    )), { descendants: true }));
    this.custom_trigger = contentChild(
      SelectTriggerDirective,
      ...ngDevMode ? [{ debugName: "custom_trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.opened = signal(
      false,
      ...ngDevMode ? [{ debugName: "opened" }] : (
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
    this.origin = signal(
      this._element,
      ...ngDevMode ? [{ debugName: "origin" }] : (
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
    this._form_disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "_form_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_disabled = computed(
      () => this.disabled() || this._form_disabled(),
      ...ngDevMode ? [{ debugName: "is_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected = computed(
      () => this.options().filter((option) => this.isSelected(option)),
      ...ngDevMode ? [{ debugName: "selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._display = signal(
      "",
      ...ngDevMode ? [{ debugName: "_display" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.empty = computed(
      () => {
        const value = this.value();
        if (Array.isArray(value))
          return !value.length;
        const blank = value === void 0 || value === null || value === "";
        return blank && !this._display();
      },
      ...ngDevMode ? [{ debugName: "empty" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._placeholder_label = null;
    this.display = this._display.asReadonly();
    afterEveryRender(() => {
      const text = this.selected().map((option) => option.getLabel()).join(", ");
      if (text !== this._display())
        this._display.set(text);
      this._labelFromPlaceholder();
    });
  }
  /**
   * A combobox does not take its name from its text, so use the
   * placeholder when the page gives the select no label. A label that the
   * page sets later replaces it.
   */
  _labelFromPlaceholder() {
    const host = this._element.nativeElement;
    const current = host.getAttribute("aria-label");
    const own = this._placeholder_label !== null && current === this._placeholder_label;
    if (!own) {
      this._placeholder_label = null;
      if (current !== null || host.hasAttribute("aria-labelledby")) {
        return;
      }
    }
    const placeholder = host.hasAttribute("aria-labelledby") ? "" : this.placeholder();
    if (!placeholder) {
      if (own)
        host.removeAttribute("aria-label");
      this._placeholder_label = null;
    } else if (placeholder !== current) {
      host.setAttribute("aria-label", placeholder);
      this._placeholder_label = placeholder;
    }
  }
  isSelected(option) {
    const value = this.value();
    const same = this.compareWith();
    return this.multiple() && Array.isArray(value) ? value.some((item) => same(option.value(), item)) : same(option.value(), value);
  }
  pick(option) {
    const option_value = option.value();
    if (this.multiple()) {
      const value = this.value();
      const list = Array.isArray(value) ? value : [];
      const same = this.compareWith();
      const next = list.some((item) => same(option_value, item)) ? list.filter((item) => !same(option_value, item)) : [...list, option_value];
      this._setValue(next);
      this._key_manager?.setActiveItem(option);
      return;
    }
    this._setValue(option_value);
    this.close();
  }
  open() {
    if (this.opened() || this.is_disabled())
      return;
    const host = this._element.nativeElement;
    const box = host.closest(".field-box") ?? host;
    this.origin.set(box);
    this.width.set(box.getBoundingClientRect().width);
    this._key_manager = new ActiveDescendantKeyManager(this.options, this._injector).withWrap().withTypeAhead();
    this._key_manager.change.subscribe(() => this.active_id.set(this._key_manager.activeItem?.id ?? null));
    this.opened.set(true);
    this.openedChange.emit(true);
    requestAnimationFrame(() => {
      const first = this.selected()[0];
      if (first)
        this._key_manager?.setActiveItem(first);
      else
        this._key_manager?.setFirstItemActive();
    });
  }
  close() {
    if (!this.opened())
      return;
    const doc = this._element.nativeElement.ownerDocument;
    const panel = doc.getElementById(this.panel_id)?.parentElement;
    const refocus = !!panel?.contains(doc.activeElement);
    this.opened.set(false);
    this.active_id.set(null);
    this._key_manager?.setActiveItem(-1);
    this._key_manager?.destroy();
    this._key_manager = void 0;
    this._onTouched();
    this.openedChange.emit(false);
    if (refocus)
      this.focus();
  }
  toggle() {
    if (this.opened())
      this.close();
    else
      this.open();
  }
  focus() {
    this._element.nativeElement.focus();
  }
  /** Close on a click outside the panel. A click on the select toggles it */
  onOutsideClick(event) {
    const target = event.target;
    if (!this._element.nativeElement.contains(target))
      this.close();
  }
  onBlur() {
    if (!this.opened())
      this._onTouched();
  }
  onKeydown(keyboard_event) {
    const event = keyboard_event;
    if (this.is_disabled())
      return;
    const key = event.key;
    if (!this.opened()) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(key)) {
        event.preventDefault();
        this.open();
      }
      return;
    }
    if (key === "Escape" || key === "Tab") {
      if (key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
      this.close();
    } else if (key === "Enter" || key === " " && !this._typing()) {
      event.preventDefault();
      this._key_manager?.activeItem?.click();
    } else {
      this._key_manager?.onKeydown(event);
    }
  }
  /**
   * Keys from the `select-search` input. The input is in the panel, not in
   * the select, so the keys that move through the options come here.
   */
  onPanelKeydown(event) {
    if (!PANEL_KEYS.includes(event.key) || event.ctrlKey || event.metaKey) {
      return;
    }
    this.onKeydown(event);
  }
  writeValue(value) {
    this.value.set(value);
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  setDisabledState(disabled) {
    this._form_disabled.set(disabled);
  }
  _setValue(value) {
    this.value.set(value);
    this._onChange(value);
    this.selectionChange.emit({ value });
  }
  /** Whether a typeahead search is in progress, so space is part of it */
  _typing() {
    return !!this._key_manager?.isTyping();
  }
  static {
    this.\u0275fac = function SelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SelectComponent, selectors: [["app-select"]], contentQueries: function SelectComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx.options, OptionComponent, 5)(dirIndex, ctx.custom_trigger, SelectTriggerDirective, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, hostAttrs: ["role", "combobox", "aria-haspopup", "listbox"], hostVars: 7, hostBindings: function SelectComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function SelectComponent_click_HostBindingHandler() {
          return ctx.toggle();
        })("keydown", function SelectComponent_keydown_HostBindingHandler($event) {
          return ctx.onKeydown($event);
        })("blur", function SelectComponent_blur_HostBindingHandler() {
          return ctx.onBlur();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("tabindex", ctx.is_disabled() ? -1 : 0)("aria-disabled", ctx.is_disabled())("aria-expanded", ctx.opened())("aria-controls", ctx.opened() ? ctx.panel_id : null)("aria-activedescendant", ctx.active_id());
        \u0275\u0275classProp("disabled", ctx.is_disabled());
      }
    }, inputs: { value: [1, "value"], placeholder: [1, "placeholder"], multiple: [1, "multiple"], disabled: [1, "disabled"], compareWith: [1, "compareWith"] }, outputs: { value: "valueChange", selectionChange: "selectionChange", openedChange: "openedChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _SelectComponent),
        multi: true
      },
      {
        provide: OPTION_HOST,
        useExisting: forwardRef(() => _SelectComponent)
      }
    ])], ngContentSelectors: _c1, decls: 6, vars: 8, consts: [[1, "select-value"], [1, "select-placeholder"], ["aria-hidden", "true", 1, "select-arrow"], ["cdkConnectedOverlay", "", "cdkConnectedOverlayUsePopover", "inline", 3, "overlayOutsideClick", "detach", "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPositions", "cdkConnectedOverlayViewportMargin", "cdkConnectedOverlayPush", "cdkConnectedOverlayMinWidth", "cdkConnectedOverlayDisposeOnNavigation"], [1, "select-panel", 3, "keydown"], ["role", "listbox", 3, "id"]], template: function SelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c02);
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275conditionalCreate(1, SelectComponent_Conditional_1_Template, 2, 1, "span", 1)(2, SelectComponent_Conditional_2_Template, 1, 0)(3, SelectComponent_Conditional_3_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "span", 2);
        \u0275\u0275template(5, SelectComponent_ng_template_5_Template, 4, 2, "ng-template", 3);
        \u0275\u0275listener("overlayOutsideClick", function SelectComponent_Template_ng_template_overlayOutsideClick_5_listener($event) {
          return ctx.onOutsideClick($event);
        })("detach", function SelectComponent_Template_ng_template_detach_5_listener() {
          return ctx.close();
        });
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.empty() ? 1 : ctx.custom_trigger() ? 2 : 3);
        \u0275\u0275advance(4);
        \u0275\u0275property("cdkConnectedOverlayOrigin", ctx.origin())("cdkConnectedOverlayOpen", ctx.opened())("cdkConnectedOverlayPositions", ctx.positions)("cdkConnectedOverlayViewportMargin", ctx.viewport_margin)("cdkConnectedOverlayPush", true)("cdkConnectedOverlayMinWidth", ctx.width())("cdkConnectedOverlayDisposeOnNavigation", true);
      }
    }, dependencies: [CdkConnectedOverlay], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectComponent, [{
    type: Component,
    args: [{
      selector: "app-select",
      template: `
        <span class="select-value">
            @if (empty()) {
                <span class="select-placeholder">{{ placeholder() }}</span>
            } @else if (custom_trigger()) {
                <ng-content select="app-select-trigger" />
            } @else {
                {{ display() }}
            }
        </span>
        <span class="select-arrow" aria-hidden="true"></span>
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="opened()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayViewportMargin]="viewport_margin"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayMinWidth]="width()"
            [cdkConnectedOverlayDisposeOnNavigation]="true"
            cdkConnectedOverlayUsePopover="inline"
            (overlayOutsideClick)="onOutsideClick($event)"
            (detach)="close()"
        >
            <div class="select-panel" (keydown)="onPanelKeydown($event)">
                <ng-content select="[select-search]" />
                <div
                    role="listbox"
                    [id]="panel_id"
                    [attr.aria-multiselectable]="multiple()"
                >
                    <ng-content />
                </div>
            </div>
        </ng-template>
    `,
      imports: [CdkConnectedOverlay],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => SelectComponent),
          multi: true
        },
        {
          provide: OPTION_HOST,
          useExisting: forwardRef(() => SelectComponent)
        }
      ],
      host: {
        role: "combobox",
        "aria-haspopup": "listbox",
        "[attr.tabindex]": "is_disabled() ? -1 : 0",
        "[attr.aria-disabled]": "is_disabled()",
        "[attr.aria-expanded]": "opened()",
        "[attr.aria-controls]": "opened() ? panel_id : null",
        "[attr.aria-activedescendant]": "active_id()",
        "[class.disabled]": "is_disabled()",
        "(click)": "toggle()",
        "(keydown)": "onKeydown($event)",
        "(blur)": "onBlur()"
      }
    }]
  }], () => [], { value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: Output, args: ["valueChange"] }], placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], multiple: [{ type: Input, args: [{ isSignal: true, alias: "multiple", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], compareWith: [{ type: Input, args: [{ isSignal: true, alias: "compareWith", required: false }] }], selectionChange: [{ type: Output, args: ["selectionChange"] }], openedChange: [{ type: Output, args: ["openedChange"] }], options: [{ type: ContentChildren, args: [forwardRef(() => OptionComponent), __spreadProps(__spreadValues({}, {
    descendants: true
  }), { isSignal: true })] }], custom_trigger: [{ type: ContentChild, args: [forwardRef(() => SelectTriggerDirective), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SelectComponent, { className: "SelectComponent", filePath: "libs/components/src/lib/controls/select.component.ts", lineNumber: 119 });
})();

export {
  OPTION_HOST,
  OptionComponent,
  SelectTriggerDirective,
  SelectComponent
};
//# debugId=f84fc191-be01-5993-890c-87095877040a
//# sourceMappingURL=chunk-DT6PQTD5.js.map
