import {
  VIEWPORT_MARGIN
} from "./chunk-GTFL6VP5.js";
import {
  ComponentPortal,
  Overlay
} from "./chunk-ITMH4PWK.js";
import {
  AriaDescriber
} from "./chunk-EMTKG6LU.js";
import {
  FocusMonitor
} from "./chunk-QWD2RBH6.js";
import {
  Component,
  Directive,
  ElementRef,
  Input,
  booleanAttribute,
  effect,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-YFFEOEXM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-MRTC5IFT.js";

// libs/components/src/lib/controls/tooltip.directive.ts
var GAP = 8;
var POSITIONS = {
  above: {
    originX: "center",
    originY: "top",
    overlayX: "center",
    overlayY: "bottom",
    offsetY: -GAP
  },
  below: {
    originX: "center",
    originY: "bottom",
    overlayX: "center",
    overlayY: "top",
    offsetY: GAP
  },
  left: {
    originX: "start",
    originY: "center",
    overlayX: "end",
    overlayY: "center",
    offsetX: -GAP
  },
  right: {
    originX: "end",
    originY: "center",
    overlayX: "start",
    overlayY: "center",
    offsetX: GAP
  },
  before: {
    originX: "start",
    originY: "center",
    overlayX: "end",
    overlayY: "center",
    offsetX: -GAP
  },
  after: {
    originX: "end",
    originY: "center",
    overlayX: "start",
    overlayY: "center",
    offsetX: GAP
  }
};
var FALLBACK = {
  above: "below",
  below: "above",
  left: "right",
  right: "left",
  before: "after",
  after: "before"
};
var _TooltipPanelComponent = class _TooltipPanelComponent {
  constructor() {
    this.text = signal(
      "",
      ...ngDevMode ? [{ debugName: "text" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
};
_TooltipPanelComponent.\u0275fac = function TooltipPanelComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TooltipPanelComponent)();
};
_TooltipPanelComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TooltipPanelComponent, selectors: [["app-tooltip-panel"]], hostAttrs: ["aria-hidden", "true", 1, "tooltip-panel"], decls: 1, vars: 1, template: function TooltipPanelComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate(ctx.text());
  }
}, encapsulation: 2 });
var TooltipPanelComponent = _TooltipPanelComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TooltipPanelComponent, [{
    type: Component,
    args: [{
      selector: "app-tooltip-panel",
      template: `{{ text() }}`,
      host: { class: "tooltip-panel", "aria-hidden": "true" }
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TooltipPanelComponent, { className: "TooltipPanelComponent", filePath: "libs/components/src/lib/controls/tooltip.directive.ts", lineNumber: 89 });
})();
var _TooltipDirective = class _TooltipDirective {
  constructor() {
    this._element = inject(ElementRef);
    this._overlay = inject(Overlay);
    this._describer = inject(AriaDescriber);
    this._focus = inject(FocusMonitor);
    this._described = "";
    this.text = input("", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "text" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appTooltip" }));
    this.position = input("below", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "position" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appTooltipPosition" }));
    this.disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "disabled" } : (
      /* istanbul ignore next */
      {}
    )), {
      alias: "appTooltipDisabled",
      transform: booleanAttribute
    }));
    effect(() => {
      const text = this.disabled() ? "" : this.text() || "";
      const element = this._element.nativeElement;
      if (this._described) {
        this._describer.removeDescription(element, this._described);
      }
      if (text)
        this._describer.describe(element, text);
      this._described = text;
      if (this._panel && text)
        this._setText(text);
      else if (this._panel)
        this.hide();
    });
    this._focus.monitor(this._element).subscribe((origin) => {
      if (origin === "keyboard")
        this.show();
      else if (!origin)
        this.hide();
    });
  }
  show() {
    const text = this.text();
    if (!text || this.disabled() || this._panel)
      return;
    const position = this.position();
    const strategy = this._overlay.position().flexibleConnectedTo(this._element).withViewportMargin(VIEWPORT_MARGIN).withFlexibleDimensions(false).withPush(true).withPositions([
      POSITIONS[position] ?? POSITIONS.below,
      POSITIONS[FALLBACK[position] ?? "above"]
    ]);
    if (!this._overlay_ref) {
      this._overlay_ref = this._overlay.create({
        positionStrategy: strategy,
        scrollStrategy: this._overlay.scrollStrategies.close(),
        panelClass: "tooltip-pane"
      });
      this._overlay_ref.detachments().subscribe(() => this._panel = void 0);
    } else {
      this._overlay_ref.updatePositionStrategy(strategy);
    }
    this._panel = this._overlay_ref.attach(new ComponentPortal(TooltipPanelComponent));
    this._setText(text);
  }
  /**
   * A press that opens a popup, e.g. a menu, hides the tooltip so that it
   * does not cover the popup. Other presses keep it, e.g. to show a value
   * that the press changes.
   */
  onPress() {
    if (this._element.nativeElement.hasAttribute("aria-haspopup")) {
      this.hide();
    }
  }
  hide() {
    var _a;
    (_a = this._overlay_ref) == null ? void 0 : _a.detach();
    this._panel = void 0;
  }
  ngOnDestroy() {
    var _a;
    this._focus.stopMonitoring(this._element);
    if (this._described) {
      this._describer.removeDescription(this._element.nativeElement, this._described);
    }
    (_a = this._overlay_ref) == null ? void 0 : _a.dispose();
  }
  _setText(text) {
    this._panel.instance.text.set(text);
    this._panel.changeDetectorRef.detectChanges();
    this._overlay_ref.updatePosition();
  }
};
_TooltipDirective.\u0275fac = function TooltipDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TooltipDirective)();
};
_TooltipDirective.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _TooltipDirective, selectors: [["", "appTooltip", ""]], hostBindings: function TooltipDirective_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("mouseenter", function TooltipDirective_mouseenter_HostBindingHandler() {
      return ctx.show();
    })("mouseleave", function TooltipDirective_mouseleave_HostBindingHandler() {
      return ctx.hide();
    })("pointerdown", function TooltipDirective_pointerdown_HostBindingHandler() {
      return ctx.onPress();
    })("keydown.escape", function TooltipDirective_keydown_escape_HostBindingHandler() {
      return ctx.hide();
    });
  }
}, inputs: { text: [1, "appTooltip", "text"], position: [1, "appTooltipPosition", "position"], disabled: [1, "appTooltipDisabled", "disabled"] }, exportAs: ["appTooltip"] });
var TooltipDirective = _TooltipDirective;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TooltipDirective, [{
    type: Directive,
    args: [{
      selector: "[appTooltip]",
      exportAs: "appTooltip",
      host: {
        "(mouseenter)": "show()",
        "(mouseleave)": "hide()",
        "(pointerdown)": "onPress()",
        "(keydown.escape)": "hide()"
      }
    }]
  }], () => [], { text: [{ type: Input, args: [{ isSignal: true, alias: "appTooltip", required: false }] }], position: [{ type: Input, args: [{ isSignal: true, alias: "appTooltipPosition", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "appTooltipDisabled", required: false }] }] });
})();

export {
  TooltipDirective
};
//# debugId=27ac001d-f38e-5116-b796-6966c74546ef
//# sourceMappingURL=chunk-223VB5ZD.js.map
