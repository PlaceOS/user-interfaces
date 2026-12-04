import {
  Dialog,
  DialogRef
} from "./chunk-VJBAUJWT.js";
import {
  createGlobalPositionStrategy
} from "./chunk-APJTNHSU.js";
import {
  i18n
} from "./chunk-6QUXKDVM.js";
import {
  Directive,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  inject,
  input,
  setClassMetadata,
  ɵɵattribute,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdomProperty,
  ɵɵlistener
} from "./chunk-GSX54YLO.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-MRTC5IFT.js";

// libs/components/src/lib/controls/dialog.ts
var _DialogCloseDirective = class _DialogCloseDirective {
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
    var _a;
    (_a = this._ref) == null ? void 0 : _a.close(this.result());
  }
};
_DialogCloseDirective.\u0275fac = function DialogCloseDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DialogCloseDirective)();
};
_DialogCloseDirective.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _DialogCloseDirective, selectors: [["", "appDialogClose", ""]], hostVars: 1, hostBindings: function DialogCloseDirective_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("click", function DialogCloseDirective_click_HostBindingHandler() {
      return ctx.close();
    });
  }
  if (rf & 2) {
    \u0275\u0275attribute("type", ctx.type());
  }
}, inputs: { result: [1, "appDialogClose", "result"], type: [1, "type"] } });
var DialogCloseDirective = _DialogCloseDirective;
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
var _DialogTitleDirective = class _DialogTitleDirective {
  constructor() {
    var _a;
    this.id = `app-dialog-title-${next_title_id++}`;
    this._container = (_a = inject(DialogRef, { optional: true })) == null ? void 0 : _a.containerInstance;
  }
  // Deferred so the dialog's host binding does not change while it is
  // being checked
  ngOnInit() {
    Promise.resolve().then(() => {
      var _a;
      return (_a = this._container) == null ? void 0 : _a._addAriaLabelledBy(this.id);
    });
  }
  ngOnDestroy() {
    Promise.resolve().then(() => {
      var _a;
      return (_a = this._container) == null ? void 0 : _a._removeAriaLabelledBy(this.id);
    });
  }
};
_DialogTitleDirective.\u0275fac = function DialogTitleDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DialogTitleDirective)();
};
_DialogTitleDirective.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _DialogTitleDirective, selectors: [["", "appDialogTitle", ""]], hostVars: 1, hostBindings: function DialogTitleDirective_HostBindings(rf, ctx) {
  if (rf & 2) {
    \u0275\u0275domProperty("id", ctx.id);
  }
} });
var DialogTitleDirective = _DialogTitleDirective;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogTitleDirective, [{
    type: Directive,
    args: [{
      selector: "[appDialogTitle]",
      host: { "[id]": "id" }
    }]
  }], null, null);
})();
var _BottomSheet = class _BottomSheet {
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
};
_BottomSheet.\u0275fac = function BottomSheet_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BottomSheet)();
};
_BottomSheet.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BottomSheet, factory: _BottomSheet.\u0275fac, providedIn: "root" });
var BottomSheet = _BottomSheet;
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
  DialogCloseDirective,
  DialogTitleDirective,
  PAYMENT_CHECKOUT,
  CheckoutCancelledError,
  PaymentWindowClosedError,
  PaymentEndedError,
  openPaymentWindow
};
//# debugId=53fcf430-e8d1-5a3c-a6c9-e6e0ae411a5c
//# sourceMappingURL=chunk-IYGAMOPO.js.map
