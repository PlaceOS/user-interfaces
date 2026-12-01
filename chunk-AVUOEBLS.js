import {
  i18n
} from "./chunk-3Q6MIQ2X.js";
import {
  Component,
  Input,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdomElement
} from "./chunk-KJTKPT5M.js";

// libs/components/src/lib/controls/progress-bar.component.ts
var ProgressBarComponent = class _ProgressBarComponent {
  constructor() {
    this.label = input(
      void 0,
      ...ngDevMode ? [{ debugName: "label" }] : (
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
    this.\u0275fac = function ProgressBarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProgressBarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProgressBarComponent, selectors: [["app-progress-bar"]], hostAttrs: ["role", "progressbar"], hostVars: 1, hostBindings: function ProgressBarComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-label", ctx.label() || ctx.default_label);
      }
    }, inputs: { label: [1, "label"] }, decls: 1, vars: 0, consts: [[1, "progress-loop"]], template: function ProgressBarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 0);
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProgressBarComponent, [{
    type: Component,
    args: [{
      selector: "app-progress-bar",
      template: `<div class="progress-loop"></div>`,
      host: {
        role: "progressbar",
        "[attr.aria-label]": "label() || default_label"
      }
    }]
  }], null, { label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProgressBarComponent, { className: "ProgressBarComponent", filePath: "libs/components/src/lib/controls/progress-bar.component.ts", lineNumber: 15 });
})();

export {
  ProgressBarComponent
};
//# debugId=f3e380e9-d02c-5fc9-801f-3654465c0fc8
//# sourceMappingURL=chunk-AVUOEBLS.js.map
