import {
  OPTION_HOST,
  OptionComponent
} from "./chunk-Z6X6QATM.js";
import {
  PANEL_POSITIONS,
  VIEWPORT_MARGIN
} from "./chunk-GTFL6VP5.js";
import {
  ActiveDescendantKeyManager
} from "./chunk-W4UOUIRC.js";
import {
  CdkConnectedOverlay
} from "./chunk-VXSE7T3N.js";
import {
  Component,
  ContentChildren,
  Directive,
  ElementRef,
  Injector,
  Input,
  Output,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵcontentQuerySignal,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵtemplate
} from "./chunk-AJK4Y3T6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QQY67O5D.js";

// libs/components/src/lib/controls/autocomplete.component.ts
var _c0 = ["*"];
function AutocompleteComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("id", ctx_r0.panel_id);
  }
}
var next_id = 0;
var AutocompleteComponent = class _AutocompleteComponent {
  constructor() {
    this.panel_id = `app-autocomplete-${next_id++}`;
    this.positions = PANEL_POSITIONS;
    this.viewport_margin = VIEWPORT_MARGIN;
    this.options = contentChildren(OptionComponent, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "options" } : (
      /* istanbul ignore next */
      {}
    )), { descendants: true }));
    this.displayWith = input(
      null,
      ...ngDevMode ? [{ debugName: "displayWith" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.optionSelected = output();
    this.trigger = signal(
      null,
      ...ngDevMode ? [{ debugName: "trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showing = computed(
      () => !!this.trigger() && this.options().length > 0,
      ...ngDevMode ? [{ debugName: "showing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.origin = signal(
      inject(ElementRef).nativeElement,
      ...ngDevMode ? [{ debugName: "origin" }] : (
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
    this.multiple = () => false;
  }
  isSelected() {
    return false;
  }
  pick(option) {
    this.trigger()?.pick(option);
    this.optionSelected.emit({ value: option.value() });
  }
  /** Show the panel under `box` for the input */
  show(trigger, box) {
    this.origin.set(box);
    this.width.set(box.getBoundingClientRect().width);
    this.trigger.set(trigger);
  }
  /** Hide the panel, if it shows for the input */
  hide(trigger) {
    if (this.trigger() === trigger)
      this.trigger.set(null);
  }
  static {
    this.\u0275fac = function AutocompleteComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AutocompleteComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AutocompleteComponent, selectors: [["app-autocomplete"]], contentQueries: function AutocompleteComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx.options, OptionComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { displayWith: [1, "displayWith"] }, outputs: { optionSelected: "optionSelected" }, exportAs: ["appAutocomplete"], features: [\u0275\u0275ProvidersFeature([
      {
        provide: OPTION_HOST,
        useExisting: forwardRef(() => _AutocompleteComponent)
      }
    ])], ngContentSelectors: _c0, decls: 1, vars: 6, consts: [["cdkConnectedOverlay", "", "cdkConnectedOverlayUsePopover", "inline", 3, "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPositions", "cdkConnectedOverlayViewportMargin", "cdkConnectedOverlayPush", "cdkConnectedOverlayWidth"], ["role", "listbox", 1, "select-panel", 3, "id"]], template: function AutocompleteComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275template(0, AutocompleteComponent_ng_template_0_Template, 2, 1, "ng-template", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("cdkConnectedOverlayOrigin", ctx.origin())("cdkConnectedOverlayOpen", ctx.showing())("cdkConnectedOverlayPositions", ctx.positions)("cdkConnectedOverlayViewportMargin", ctx.viewport_margin)("cdkConnectedOverlayPush", true)("cdkConnectedOverlayWidth", ctx.width());
      }
    }, dependencies: [CdkConnectedOverlay], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutocompleteComponent, [{
    type: Component,
    args: [{
      selector: "app-autocomplete",
      exportAs: "appAutocomplete",
      template: `
        <!-- A popover next to the input, so the panel stays in the DOM of a
             dialog that the input is in -->
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="showing()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayViewportMargin]="viewport_margin"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayWidth]="width()"
            cdkConnectedOverlayUsePopover="inline"
        >
            <div class="select-panel" role="listbox" [id]="panel_id">
                <ng-content />
            </div>
        </ng-template>
    `,
      imports: [CdkConnectedOverlay],
      providers: [
        {
          provide: OPTION_HOST,
          useExisting: forwardRef(() => AutocompleteComponent)
        }
      ]
    }]
  }], null, { options: [{ type: ContentChildren, args: [forwardRef(() => OptionComponent), __spreadProps(__spreadValues({}, {
    descendants: true
  }), { isSignal: true })] }], displayWith: [{ type: Input, args: [{ isSignal: true, alias: "displayWith", required: false }] }], optionSelected: [{ type: Output, args: ["optionSelected"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AutocompleteComponent, { className: "AutocompleteComponent", filePath: "libs/components/src/lib/controls/autocomplete.component.ts", lineNumber: 58 });
})();
var AutocompleteTriggerDirective = class _AutocompleteTriggerDirective {
  constructor() {
    this._element = inject(ElementRef);
    this._injector = inject(Injector);
    this._writing = false;
    this.panel = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "panel" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appAutocomplete" }));
    this.connectedTo = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "connectedTo" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appAutocompleteConnectedTo" }));
    this.opened = signal(
      false,
      ...ngDevMode ? [{ debugName: "opened" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showing = computed(
      () => this.opened() && !!this.panel()?.showing(),
      ...ngDevMode ? [{ debugName: "showing" }] : (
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
  }
  open() {
    const panel = this.panel();
    const host = this._element.nativeElement;
    if (!panel || this.opened() || host.readOnly)
      return;
    const connected = this.connectedTo();
    const box = (connected instanceof ElementRef ? connected.nativeElement : connected) ?? host.closest(".field-box") ?? host;
    panel.show(this, box);
    this._key_manager = new ActiveDescendantKeyManager(panel.options, this._injector).withWrap();
    this._key_manager.change.subscribe(() => this.active_id.set(this._key_manager.activeItem?.id ?? null));
    this.opened.set(true);
  }
  close() {
    if (!this.opened())
      return;
    this.panel()?.hide(this);
    this._key_manager?.setActiveItem(-1);
    this._key_manager?.destroy();
    this._key_manager = void 0;
    this.active_id.set(null);
    this.opened.set(false);
  }
  onInput() {
    if (this._writing)
      return;
    this.open();
    this._key_manager?.setActiveItem(-1);
  }
  onKeydown(keyboard_event) {
    const event = keyboard_event;
    if (event.key === "Escape" && this.showing()) {
      event.preventDefault();
      event.stopPropagation();
      this.close();
    } else if (event.key === "Enter" && this._key_manager?.activeItem) {
      event.preventDefault();
      this._key_manager.activeItem.pickOption();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      this.open();
      this._key_manager?.onKeydown(event);
    }
  }
  ngOnDestroy() {
    this.close();
  }
  /** Write the text of a picked option into the input, then close */
  pick(option) {
    const value = option.value();
    const display = this.panel()?.displayWith();
    const text = display ? display(value) : typeof value === "string" || typeof value === "number" ? `${value}` : null;
    if (text !== null) {
      const element = this._element.nativeElement;
      element.value = text ?? "";
      this._writing = true;
      element.dispatchEvent(new Event("input", { bubbles: true }));
      this._writing = false;
    }
    this.close();
  }
  static {
    this.\u0275fac = function AutocompleteTriggerDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AutocompleteTriggerDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AutocompleteTriggerDirective, selectors: [["input", "appAutocomplete", ""], ["textarea", "appAutocomplete", ""]], hostVars: 6, hostBindings: function AutocompleteTriggerDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("focus", function AutocompleteTriggerDirective_focus_HostBindingHandler() {
          return ctx.open();
        })("click", function AutocompleteTriggerDirective_click_HostBindingHandler() {
          return ctx.open();
        })("input", function AutocompleteTriggerDirective_input_HostBindingHandler() {
          return ctx.onInput();
        })("blur", function AutocompleteTriggerDirective_blur_HostBindingHandler() {
          return ctx.close();
        })("keydown", function AutocompleteTriggerDirective_keydown_HostBindingHandler($event) {
          return ctx.onKeydown($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("role", ctx.panel() ? "combobox" : null)("autocomplete", ctx.panel() ? "off" : null)("aria-autocomplete", ctx.panel() ? "list" : null)("aria-expanded", ctx.panel() ? ctx.showing() : null)("aria-controls", ctx.showing() ? ctx.panel()?.panel_id : null)("aria-activedescendant", ctx.active_id());
      }
    }, inputs: { panel: [1, "appAutocomplete", "panel"], connectedTo: [1, "appAutocompleteConnectedTo", "connectedTo"] } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutocompleteTriggerDirective, [{
    type: Directive,
    args: [{
      selector: "input[appAutocomplete], textarea[appAutocomplete]",
      host: {
        "[attr.role]": 'panel() ? "combobox" : null',
        "[attr.autocomplete]": 'panel() ? "off" : null',
        "[attr.aria-autocomplete]": 'panel() ? "list" : null',
        "[attr.aria-expanded]": "panel() ? showing() : null",
        "[attr.aria-controls]": "showing() ? panel()?.panel_id : null",
        "[attr.aria-activedescendant]": "active_id()",
        "(focus)": "open()",
        "(click)": "open()",
        "(input)": "onInput()",
        "(blur)": "close()",
        "(keydown)": "onKeydown($event)"
      }
    }]
  }], null, { panel: [{ type: Input, args: [{ isSignal: true, alias: "appAutocomplete", required: false }] }], connectedTo: [{ type: Input, args: [{ isSignal: true, alias: "appAutocompleteConnectedTo", required: false }] }] });
})();

export {
  AutocompleteComponent,
  AutocompleteTriggerDirective
};
//# debugId=c32e6099-af3f-5df2-966e-7dcc659d3ac0
//# sourceMappingURL=chunk-VQDRT54G.js.map
