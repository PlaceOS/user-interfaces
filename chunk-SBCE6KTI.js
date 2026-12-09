import {
  IconComponent
} from "./chunk-4EA2F2YM.js";
import {
  Component,
  Input,
  computed,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-7KSRY6IT.js";

// libs/components/src/lib/controls/inline-note.component.ts
var _c0 = ["*"];
var NOTE_STYLES = {
  info: {
    box: "border-info bg-info/10",
    panel: "bg-info text-info-content",
    icon: "info"
  },
  warning: {
    box: "border-warning bg-warning/10",
    panel: "bg-warning text-warning-content",
    icon: "warning"
  },
  error: {
    box: "border-error bg-error/10",
    panel: "bg-error text-error-content",
    icon: "error"
  }
};
var InlineNoteComponent = class _InlineNoteComponent {
  constructor() {
    this.type = input(
      "info",
      ...ngDevMode ? [{ debugName: "type" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.icon = input(
      "",
      ...ngDevMode ? [{ debugName: "icon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.style = computed(
      () => NOTE_STYLES[this.type()],
      ...ngDevMode ? [{ debugName: "style" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function InlineNoteComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InlineNoteComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InlineNoteComponent, selectors: [["app-inline-note"]], hostAttrs: [1, "block"], inputs: { type: [1, "type"], icon: [1, "icon"] }, ngContentSelectors: _c0, decls: 6, vars: 5, consts: [[1, "flex", "overflow-hidden", "rounded-lg", "border"], [1, "flex", "w-14", "shrink-0", "items-center", "justify-center", "text-2xl"], [1, "text-base-content", "flex-1", "px-4", "py-3", "text-sm"]], template: function InlineNoteComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "icon");
        \u0275\u0275text(3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275projection(5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.style().box);
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.style().panel);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.icon() || ctx.style().icon);
      }
    }, dependencies: [IconComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InlineNoteComponent, [{
    type: Component,
    args: [{
      selector: "app-inline-note",
      template: `
        <div
            class="flex overflow-hidden rounded-lg border"
            [class]="style().box"
        >
            <div
                class="flex w-14 shrink-0 items-center justify-center text-2xl"
                [class]="style().panel"
            >
                <icon>{{ icon() || style().icon }}</icon>
            </div>
            <div class="text-base-content flex-1 px-4 py-3 text-sm">
                <ng-content />
            </div>
        </div>
    `,
      host: { class: "block" },
      imports: [IconComponent]
    }]
  }], null, { type: [{ type: Input, args: [{ isSignal: true, alias: "type", required: false }] }], icon: [{ type: Input, args: [{ isSignal: true, alias: "icon", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InlineNoteComponent, { className: "InlineNoteComponent", filePath: "libs/components/src/lib/controls/inline-note.component.ts", lineNumber: 54 });
})();

export {
  InlineNoteComponent
};
//# debugId=841bf749-94c9-5e79-9262-61ed48ba05a1
//# sourceMappingURL=chunk-SBCE6KTI.js.map
