import {
  Dialog,
  DialogRef
} from "./chunk-3XURTBTD.js";
import {
  LiveAnnouncer
} from "./chunk-IW4JMWCQ.js";
import {
  createGlobalPositionStrategy
} from "./chunk-TQUX4RW7.js";
import {
  LocaleService,
  i18n
} from "./chunk-DB6PRS5B.js";
import {
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  afterNextRender,
  computed,
  inject,
  input,
  numberAttribute,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵstyleProp
} from "./chunk-NZQEE6TC.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/controls/spinner.component.ts
var CIRCUMFERENCE = 2 * Math.PI * 45;
var SpinnerComponent = class _SpinnerComponent {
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
  static {
    this.\u0275fac = function SpinnerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SpinnerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpinnerComponent, selectors: [["app-spinner"]], hostAttrs: ["role", "progressbar"], hostVars: 8, hostBindings: function SpinnerComponent_HostBindings(rf, ctx) {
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
  }
};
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

// libs/components/src/lib/announce.directive.ts
var AnnounceDirective = class _AnnounceDirective {
  constructor() {
    const el = inject(ElementRef).nativeElement;
    const announcer = inject(LiveAnnouncer);
    const locale = inject(LocaleService);
    const injector = inject(Injector);
    const destroy_ref = inject(DestroyRef);
    let last_text = "";
    const announceText = () => {
      const text = el.textContent?.trim() ?? "";
      if (!text || text === last_text)
        return;
      last_text = text;
      announcer.announce(text, "polite");
    };
    afterNextRender(async () => {
      await locale.loaded();
      if (destroy_ref.destroyed)
        return;
      afterNextRender(announceText, { injector });
      const observer = new MutationObserver(announceText);
      observer.observe(el, {
        characterData: true,
        childList: true,
        subtree: true
      });
      destroy_ref.onDestroy(() => observer.disconnect());
    });
  }
  static {
    this.\u0275fac = function AnnounceDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnnounceDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AnnounceDirective, selectors: [["", "announce", ""]] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnounceDirective, [{
    type: Directive,
    args: [{ selector: "[announce]" }]
  }], () => [], null);
})();

// libs/components/src/lib/controls/dialog.ts
var DialogCloseDirective = class _DialogCloseDirective {
  constructor() {
    this._ref = inject(DialogRef, {
      optional: true
    });
    this.result = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "result" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appDialogClose" }));
    this.type = input(
      "button",
      ...ngDevMode ? [{ debugName: "type" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  close() {
    this._ref?.close(this.result());
  }
  static {
    this.\u0275fac = function DialogCloseDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DialogCloseDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _DialogCloseDirective, selectors: [["", "appDialogClose", ""]], hostVars: 1, hostBindings: function DialogCloseDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function DialogCloseDirective_click_HostBindingHandler() {
          return ctx.close();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("type", ctx.type());
      }
    }, inputs: { result: [1, "appDialogClose", "result"], type: [1, "type"] } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogCloseDirective, [{
    type: Directive,
    args: [{
      selector: "[appDialogClose]",
      host: {
        "[attr.type]": "type()",
        "(click)": "close()"
      }
    }]
  }], null, { result: [{ type: Input, args: [{ isSignal: true, alias: "appDialogClose", required: false }] }], type: [{ type: Input, args: [{ isSignal: true, alias: "type", required: false }] }] });
})();
var next_title_id = 0;
var DialogTitleDirective = class _DialogTitleDirective {
  constructor() {
    this.id = `app-dialog-title-${next_title_id++}`;
    this._container = inject(DialogRef, { optional: true })?.containerInstance;
  }
  // Deferred so the dialog's host binding does not change while it is
  // being checked
  ngOnInit() {
    Promise.resolve().then(() => this._container?._addAriaLabelledBy(this.id));
  }
  ngOnDestroy() {
    Promise.resolve().then(() => this._container?._removeAriaLabelledBy(this.id));
  }
  static {
    this.\u0275fac = function DialogTitleDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DialogTitleDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _DialogTitleDirective, selectors: [["", "appDialogTitle", ""]], hostVars: 1, hostBindings: function DialogTitleDirective_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx.id);
      }
    } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogTitleDirective, [{
    type: Directive,
    args: [{
      selector: "[appDialogTitle]",
      host: { "[id]": "id" }
    }]
  }], null, null);
})();
var BottomSheet = class _BottomSheet {
  constructor() {
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
  }
  open(component, config = {}) {
    const extra = config.panelClass ?? [];
    return this._dialog.open(component, __spreadProps(__spreadValues({
      positionStrategy: createGlobalPositionStrategy(this._injector).bottom("0").centerHorizontally()
    }, config), {
      panelClass: [
        "bottom-sheet",
        ...Array.isArray(extra) ? extra : [extra]
      ]
    }));
  }
  static {
    this.\u0275fac = function BottomSheet_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BottomSheet)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BottomSheet, factory: _BottomSheet.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BottomSheet, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// libs/payments/src/lib/payment-checkout.ts
var PAYMENT_CHECKOUT = new InjectionToken("PAYMENT_CHECKOUT", { factory: () => false });
var CheckoutCancelledError = class extends Error {
  constructor() {
    super("Payment cancelled");
  }
};
var PaymentWindowClosedError = class extends Error {
  constructor(payment_id, reason = "") {
    super("Payment window closed");
    this.payment_id = payment_id;
    this.reason = reason;
  }
};
var PaymentEndedError = class extends Error {
  constructor(message = "") {
    super(message || i18n("PAYMENTS.PAYMENT_FAILED"));
  }
};
function openPaymentWindow() {
  const window_ref = window.open("", "placeos-payment", "popup,width=520,height=760");
  if (window_ref)
    window_ref.opener = null;
  return window_ref;
}

export {
  SpinnerComponent,
  AnnounceDirective,
  DialogCloseDirective,
  DialogTitleDirective,
  BottomSheet,
  PAYMENT_CHECKOUT,
  CheckoutCancelledError,
  PaymentWindowClosedError,
  PaymentEndedError,
  openPaymentWindow
};
//# debugId=b2a53e46-e59e-5e84-b5e4-5ecaf79325ba
//# sourceMappingURL=chunk-DAWB2P2L.js.map
