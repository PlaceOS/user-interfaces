import {
  Dialog,
  DialogRef
} from "./chunk-NT2YJZTL.js";
import {
  createGlobalPositionStrategy
} from "./chunk-JCMBSVZG.js";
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
} from "./chunk-KJTKPT5M.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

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

export {
  DialogCloseDirective,
  DialogTitleDirective
};
//# debugId=21a1fd33-9952-59d4-9b44-ff8fdc75e161
//# sourceMappingURL=chunk-JJ7DN462.js.map
