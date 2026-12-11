import {
  Dialog,
  DialogRef
} from "./chunk-DARB426U.js";
import {
  createGlobalPositionStrategy
} from "./chunk-UQTQCARJ.js";
import {
  Directive,
  Injectable,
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
} from "./chunk-E6VLZJPI.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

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

export {
  DialogCloseDirective,
  DialogTitleDirective,
  BottomSheet
};
//# debugId=099be338-a3eb-5c27-8d59-1423939c164c
//# sourceMappingURL=chunk-VV6VKB57.js.map
