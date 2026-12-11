import {
  Component,
  DestroyRef,
  ElementRef,
  InjectionToken,
  Input,
  RuntimeError,
  assertInInjectionContext,
  assertNotInReactiveContext,
  booleanAttribute,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵlistener,
  ɵɵprojection,
  ɵɵprojectionDef
} from "./chunk-E6VLZJPI.js";
import {
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
/**
 * @license Angular v22.1.5
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
function toSignal(source, options) {
  var _a;
  typeof ngDevMode !== "undefined" && ngDevMode && assertNotInReactiveContext(toSignal, "Invoking `toSignal` causes new subscriptions every time. Consider moving `toSignal` outside of the reactive context and read the signal value where needed.");
  const requiresCleanup = !(options == null ? void 0 : options.manualCleanup);
  if (ngDevMode && requiresCleanup && !(options == null ? void 0 : options.injector)) {
    assertInInjectionContext(toSignal);
  }
  const cleanupRef = requiresCleanup ? ((_a = options == null ? void 0 : options.injector) == null ? void 0 : _a.get(DestroyRef)) ?? inject(DestroyRef) : null;
  const equal = makeToSignalEqual(options == null ? void 0 : options.equal);
  let state;
  if (options == null ? void 0 : options.requireSync) {
    state = signal({
      kind: 0
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options == null ? void 0 : options.debugName, "state") : void 0));
  } else {
    state = signal({
      kind: 1,
      value: options == null ? void 0 : options.initialValue
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options == null ? void 0 : options.debugName, "state") : void 0));
  }
  let destroyUnregisterFn;
  const sub = source.subscribe({
    next: (value) => state.set({
      kind: 1,
      value
    }),
    error: (error) => {
      state.set({
        kind: 2,
        error
      });
      destroyUnregisterFn == null ? void 0 : destroyUnregisterFn();
    },
    complete: () => {
      destroyUnregisterFn == null ? void 0 : destroyUnregisterFn();
    }
  });
  if ((options == null ? void 0 : options.requireSync) && state().kind === 0) {
    throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
  }
  destroyUnregisterFn = cleanupRef == null ? void 0 : cleanupRef.onDestroy(sub.unsubscribe.bind(sub));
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
    equal: options == null ? void 0 : options.equal
  }, ngDevMode ? createDebugNameObject(options == null ? void 0 : options.debugName, "source") : void 0));
}
function makeToSignalEqual(userEquality = Object.is) {
  return (a, b) => a.kind === 1 && b.kind === 1 && userEquality(a.value, b.value);
}
function createDebugNameObject(toSignalDebugName, internalSignalDebugName) {
  return {
    debugName: `toSignal${toSignalDebugName ? "#" + toSignalDebugName : ""}.${internalSignalDebugName}`
  };
}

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

export {
  OPTION_HOST,
  OptionComponent,
  toSignal
};
//# debugId=9830a28b-6bbf-5e53-a726-97a4aa76501d
//# sourceMappingURL=chunk-TUWAMY3B.js.map
