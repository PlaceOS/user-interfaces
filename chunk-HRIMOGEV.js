import {
  FormField
} from "./chunk-ZLEWISFE.js";
import {
  Component,
  ContentChild,
  ElementRef,
  computed,
  contentChild,
  forwardRef,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵclassProp,
  ɵɵcontentQuerySignal,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵlistener,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵqueryAdvance
} from "./chunk-WD5NCD3S.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/controls/form-field.component.ts
var _c0 = [[["", "prefix", ""]], "*", [["", "suffix", ""]], [["", "error", ""], ["", "hint", ""]]];
var _c1 = ["[prefix]", "*", "[suffix]", "[error], [hint]"];
var _FormFieldComponent = class _FormFieldComponent {
  constructor() {
    this._element = inject(ElementRef);
    this._field = contentChild(FormField, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_field" } : (
      /* istanbul ignore next */
      {}
    )), { descendants: true }));
    this.invalid = computed(
      () => {
        var _a;
        const state = (_a = this._field()) == null ? void 0 : _a.state();
        return !!state && state.touched() && state.invalid();
      },
      ...ngDevMode ? [{ debugName: "invalid" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Focus the control on a click on the box outside of it */
  focusControl(event) {
    var _a;
    const target = event.target;
    if (!target.classList.contains("field-box"))
      return;
    (_a = this._element.nativeElement.querySelector("input, textarea, app-select")) == null ? void 0 : _a.focus();
  }
};
_FormFieldComponent.\u0275fac = function FormFieldComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FormFieldComponent)();
};
_FormFieldComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormFieldComponent, selectors: [["app-form-field"]], contentQueries: function FormFieldComponent_ContentQueries(rf, ctx, dirIndex) {
  if (rf & 1) {
    \u0275\u0275contentQuerySignal(dirIndex, ctx._field, FormField, 5);
  }
  if (rf & 2) {
    \u0275\u0275queryAdvance();
  }
}, hostVars: 2, hostBindings: function FormFieldComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("click", function FormFieldComponent_click_HostBindingHandler($event) {
      return ctx.focusControl($event);
    });
  }
  if (rf & 2) {
    \u0275\u0275classProp("field-invalid", ctx.invalid());
  }
}, ngContentSelectors: _c1, decls: 6, vars: 0, consts: [[1, "field-box"], [1, "field-subscript"]], template: function FormFieldComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef(_c0);
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275projection(1);
    \u0275\u0275projection(2, 1);
    \u0275\u0275projection(3, 2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 1);
    \u0275\u0275projection(5, 3);
    \u0275\u0275domElementEnd();
  }
}, encapsulation: 2 });
var FormFieldComponent = _FormFieldComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormFieldComponent, [{
    type: Component,
    args: [{
      selector: "app-form-field",
      template: `
        <div class="field-box">
            <ng-content select="[prefix]" />
            <ng-content />
            <ng-content select="[suffix]" />
        </div>
        <div class="field-subscript">
            <ng-content select="[error], [hint]" />
        </div>
    `,
      host: {
        "[class.field-invalid]": "invalid()",
        "(click)": "focusControl($event)"
      }
    }]
  }], null, { _field: [{ type: ContentChild, args: [forwardRef(() => FormField), __spreadProps(__spreadValues({}, { descendants: true }), { isSignal: true })] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormFieldComponent, { className: "FormFieldComponent", filePath: "libs/components/src/lib/controls/form-field.component.ts", lineNumber: 41 });
})();

export {
  FormFieldComponent
};
//# debugId=f2ef345d-8456-55a0-b2c9-2309dc584c03
//# sourceMappingURL=chunk-HRIMOGEV.js.map
