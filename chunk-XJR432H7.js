import {
  SelectComponent
} from "./chunk-RKFBLVHR.js";
import {
  OptionComponent
} from "./chunk-UYO63E3X.js";
import {
  SettingsToggleComponent
} from "./chunk-HVZSSFH4.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-HTCL4JWE.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-YFVINDC3.js";
import {
  DIALOG_DATA
} from "./chunk-A7DEXZRJ.js";
import {
  FormFieldComponent
} from "./chunk-CKOR72DQ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RequiredValidator
} from "./chunk-4Z7RMXBB.js";
import {
  TranslatePipe
} from "./chunk-7CJEYWN5.js";
import {
  IconComponent
} from "./chunk-PWV57TUC.js";
import {
  AsyncHandler
} from "./chunk-ZTQUQTVZ.js";
import {
  metadata_exports,
  orThrow
} from "./chunk-6B2DAYXL.js";
import {
  Component,
  EventEmitter,
  Output,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-D4LE3FS5.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/attached-resource-config-modal.component.ts
var _c0 = (a0) => ({ name: a0 });
function AttachedResourceConfigModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function AttachedResourceConfigModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-toggle", 10);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("ngModelChange", function AttachedResourceConfigModalComponent_Conditional_6_Template_settings_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveNotesSetting($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.require_notes())("label", \u0275\u0275pipeBind1(1, 2, "RESOURCE.REQUIRE_NOTES"));
    \u0275\u0275control();
  }
}
function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "button", 19);
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const set_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      set_r4.rules.push(["", ""]);
      return \u0275\u0275resetView(ctx_r1.show_rules.set(set_r4.id));
    });
    \u0275\u0275elementStart(2, "div", 20)(3, "icon", 21);
    \u0275\u0275text(4, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 22);
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const set_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.show_rules.set(ctx_r1.show_rules() !== set_r4.id ? set_r4.id : ""));
    });
    \u0275\u0275elementStart(9, "div", 20)(10, "icon", 21);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 22);
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_ng_template_11_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r5);
      const \u0275$index_24_r6 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rulesets.splice(\u0275$index_24_r6, 1));
    });
    \u0275\u0275elementStart(16, "div", 23)(17, "icon", 21);
    \u0275\u0275text(18, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const set_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "RESOURCE.RULESET_ADD_RULE"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.show_rules() === set_r4.id ? "expand_less" : "expand_more");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 6, ctx_r1.show_rules() === set_r4.id ? "RESOURCE.RULESET_HIDE_RULES" : "RESOURCE.RULESET_SHOW_RULES"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 8, "RESOURCE.RULESET_REMOVE_RULES"), " ");
  }
}
function AttachedResourceConfigModalComponent_For_11_For_15_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r9 = ctx.$implicit;
    \u0275\u0275property("value", type_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r9.name, " ");
  }
}
function AttachedResourceConfigModalComponent_For_11_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "div", 24);
    \u0275\u0275elementStart(2, "app-form-field", 12)(3, "app-select", 25);
    \u0275\u0275twoWayListener("ngModelChange", function AttachedResourceConfigModalComponent_For_11_For_15_Template_app_select_ngModelChange_3_listener($event) {
      const rule_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(rule_r8[0], $event) || (rule_r8[0] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(4, AttachedResourceConfigModalComponent_For_11_For_15_For_5_Template, 2, 2, "app-option", 26, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-form-field", 12)(7, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function AttachedResourceConfigModalComponent_For_11_For_15_Template_input_ngModelChange_7_listener($event) {
      const rule_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(rule_r8[1], $event) || (rule_r8[1] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(8, "div", 14);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 28);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_For_11_For_15_Template_button_click_11_listener() {
      const \u0275$index_82_r10 = \u0275\u0275restoreView(_r7).$index;
      const set_r4 = \u0275\u0275nextContext().$implicit;
      return \u0275\u0275resetView(set_r4.rules.splice(\u0275$index_82_r10, 1));
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rule_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", rule_r8[0]);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.rule_types);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", rule_r8[1]);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 4, "RESOURCE.RULESET_VALUE_REQUIRED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 6, "RESOURCE.RULESET_REMOVE_RULES"));
  }
}
function AttachedResourceConfigModalComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 11)(2, "app-form-field", 12)(3, "input", 13);
    \u0275\u0275twoWayListener("ngModelChange", function AttachedResourceConfigModalComponent_For_11_Template_input_ngModelChange_3_listener($event) {
      const set_r4 = \u0275\u0275restoreView(_r3).$implicit;
      \u0275\u0275twoWayBindingSet(set_r4.name, $event) || (set_r4.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(4, "div", 14);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 15);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, AttachedResourceConfigModalComponent_For_11_ng_template_11_Template, 22, 10, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 16);
    \u0275\u0275repeaterCreate(14, AttachedResourceConfigModalComponent_For_11_For_15_Template, 15, 8, "div", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const set_r4 = ctx.$implicit;
    const menu_r11 = \u0275\u0275reference(12);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", set_r4.name);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "RESOURCE.RULESET_NAME_REQUIRED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("cdkMenuTriggerFor", menu_r11);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 8, "COMMON.MORE_OPTIONS"));
    \u0275\u0275advance(6);
    \u0275\u0275styleProp("height", (ctx_r1.show_rules() === set_r4.id ? 4 * set_r4.rules.length : 0) + "em");
    \u0275\u0275advance();
    \u0275\u0275repeater(set_r4.rules);
  }
}
function zoneRulesetLoader(metadata_name) {
  const requests = {};
  return (zone_id, fresh = false) => {
    if (!zone_id)
      return Promise.resolve([]);
    if (!requests[zone_id] || fresh) {
      requests[zone_id] = metadata_exports.show({ id: zone_id, name: metadata_name }).then(orThrow).then((data) => data[metadata_name]).then((_) => _.details instanceof Array ? _.details : []).catch(() => []);
    }
    return requests[zone_id];
  };
}
var RULE_TYPES = [
  { id: "after_hour", name: "After Hour of Day" },
  { id: "before_hour", name: "Before Hour of Day" },
  { id: "min_length", name: "Min. Meeting Length" },
  { id: "max_length", name: "Max. Meeting Length" },
  { id: "is_before", name: "Is Hours before Meeting" },
  { id: "within_hours", name: "Within Hours before Meeting" },
  { id: "visitor_type", name: "Visitor Type" },
  { id: "groups", name: "User in Groups" }
];
var AttachedResourceConfigModalComponent = class _AttachedResourceConfigModalComponent extends AsyncHandler {
  newId() {
    return "ruleset-" + Math.floor(Math.random() * 99999999);
  }
  constructor() {
    super();
    this._data = inject(DIALOG_DATA);
    this.event = new EventEmitter();
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_rules = signal(
      "",
      ...ngDevMode ? [{ debugName: "show_rules" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.require_notes = signal(
      this._data.require_notes,
      ...ngDevMode ? [{ debugName: "require_notes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._pending_notes = null;
    this.resource_name = this._data.resource_name || "Catering";
    this.rule_types = RULE_TYPES;
    this.can_save_notes = computed(
      () => !!this._data.saveNotes,
      ...ngDevMode ? [{ debugName: "can_save_notes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    const _data = this._data;
    this.rulesets = (_data.config || []).map((set) => {
      set.rules = set.rules.map((i) => [
        i[0],
        JSON.stringify(i[1])
      ]);
      return set;
    });
  }
  saveNotesSetting(value) {
    this._pending_notes = value;
    this.timeout("save-notes", () => this._saveNotes(), 1e3);
  }
  ngOnDestroy() {
    this._saveNotes();
    super.ngOnDestroy();
  }
  _saveNotes() {
    if (this._pending_notes === null)
      return;
    this._data.saveNotes?.(this._pending_notes);
    this._pending_notes = null;
  }
  /**
   * Emit the rulesets for the opener to save. The opener sets `loading` back
   * to false when the save fails, so the user can try again.
   */
  saveChanges() {
    if (this.loading())
      return;
    this.loading.set(true);
    const rulesets = this.rulesets.map((set) => {
      return __spreadProps(__spreadValues({}, set), {
        rules: set.rules.map((i) => {
          let value = i[1];
          try {
            value = JSON.parse(i[1]);
          } catch {
          }
          return [i[0], value];
        })
      });
    });
    this.event.emit({ reason: "done", metadata: rulesets });
  }
  static {
    this.\u0275fac = function AttachedResourceConfigModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttachedResourceConfigModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AttachedResourceConfigModalComponent, selectors: [["attached-resource-config-modal"]], outputs: { event: "event" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 16, vars: 14, consts: [["menu", ""], [1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "w-[calc(100%-1rem)]", "rounded-sm", "border-none", "p-2"], ["appDialogTitle", "", 1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "max-w-lg", "min-w-xl", "space-y-4", "overflow-auto", "px-4", "pt-2", "pb-4", "text-center"], [3, "ngModel", "label"], ["btn", "", "ripple", "", 1, "w-full", 3, "click"], [1, "ruleset", "mb-2"], [1, "border-base-200", "flex", "items-center", "justify-end", "border-t", "border-solid", "px-4", "py-2"], ["btn", "", "ripple", "", 1, "w-36", 3, "click"], [3, "ngModelChange", "ngModel", "label"], [1, "mb-2", "flex", "items-center", "space-x-2"], [1, "no-subscript", "flex-1"], ["name", "name", "placeholder", "Zone ID, Category or Tag", "required", "", 3, "ngModelChange", "ngModel"], ["error", ""], ["icon", "", "ripple", "", 1, "h-12", "w-12", "rounded-sm", 3, "cdkMenuTriggerFor"], ["name", "rules", 1, "overflow-hidden"], [1, "relative", "flex", "h-16", "items-center", "space-x-2", "pl-7"], ["cdkMenu", ""], ["cdkMenuItem", "", 1, "w-52", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "text-2xl"], ["cdkMenuItem", "", 3, "click"], [1, "text-error", "flex", "items-center", "space-x-2"], [1, "border-base-200", "absolute", "top-1/2", "left-3", "h-32", "w-4", "-translate-y-full", "border-b-2", "border-l-2"], ["name", "booking-type", "placeholder", "Select Rule", 3, "ngModelChange", "ngModel"], [3, "value"], ["name", "value", "placeholder", "Rule value", "required", "", 3, "ngModelChange", "ngModel"], ["icon", "", "ripple", "", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border", 3, "click"]], template: function AttachedResourceConfigModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "h2", 2);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, AttachedResourceConfigModalComponent_Conditional_4_Template, 4, 3, "button", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "main", 4);
        \u0275\u0275conditionalCreate(6, AttachedResourceConfigModalComponent_Conditional_6_Template, 2, 4, "settings-toggle", 5);
        \u0275\u0275elementStart(7, "button", 6);
        \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_Template_button_click_7_listener() {
          return ctx.rulesets.push({ id: ctx.newId(), name: "", rules: [] });
        });
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(10, AttachedResourceConfigModalComponent_For_11_Template, 16, 10, "div", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "footer", 8)(13, "button", 9);
        \u0275\u0275listener("click", function AttachedResourceConfigModalComponent_Template_button_click_13_listener() {
          return ctx.saveChanges();
        });
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 5, "RESOURCE.RULESET_HEADER", \u0275\u0275pureFunction1(12, _c0, ctx.resource_name)), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.can_save_notes() ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "RESOURCE.RULESET_NEW"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.rulesets);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 10, "COMMON.SAVE"), " ");
      }
    }, dependencies: [
      DialogCloseDirective,
      DialogTitleDirective,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      SettingsToggleComponent,
      IconComponent,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      RequiredValidator,
      NgModel,
      TranslatePipe
    ], styles: ["\n[name=rules][_ngcontent-%COMP%] {\n  transition: height 200ms;\n}\n/*# sourceMappingURL=attached-resource-config-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttachedResourceConfigModalComponent, [{
    type: Component,
    args: [{ selector: "attached-resource-config-modal", template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 appDialogTitle class="px-2 text-xl font-medium">
                {{
                    'RESOURCE.RULESET_HEADER'
                        | translate: { name: resource_name }
                }}
            </h2>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        <main
            class="max-w-lg min-w-xl space-y-4 overflow-auto px-4 pt-2 pb-4 text-center"
        >
            @if (can_save_notes()) {
                <settings-toggle
                    [ngModel]="require_notes()"
                    (ngModelChange)="saveNotesSetting($event)"
                    [label]="'RESOURCE.REQUIRE_NOTES' | translate"
                ></settings-toggle>
            }
            <button
                btn
                ripple
                class="w-full"
                (click)="rulesets.push({ id: newId(), name: '', rules: [] })"
            >
                {{ 'RESOURCE.RULESET_NEW' | translate }}
            </button>
            @for (set of rulesets; track set; let i = $index) {
                <div class="ruleset mb-2">
                    <div class="mb-2 flex items-center space-x-2">
                        <app-form-field class="no-subscript flex-1">
                            <input
                                name="name"
                                placeholder="Zone ID, Category or Tag"
                                [(ngModel)]="set.name"
                                required
                            />
                            <div error>
                                {{
                                    'RESOURCE.RULESET_NAME_REQUIRED' | translate
                                }}
                            </div>
                        </app-form-field>
                        <button
                            icon
                            ripple
                            class="h-12 w-12 rounded-sm"
                            [cdkMenuTriggerFor]="menu"
                            [attr.aria-label]="
                                'COMMON.MORE_OPTIONS' | translate
                            "
                        >
                            <icon>more_vert</icon>
                        </button>
                        <ng-template #menu
                            ><div cdkMenu>
                                <button
                                    cdkMenuItem
                                    class="w-52"
                                    (click)="
                                        set.rules.push($any(['', '']));
                                        show_rules.set(set.id)
                                    "
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">add</icon>
                                        <div>
                                            {{
                                                'RESOURCE.RULESET_ADD_RULE'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button
                                    cdkMenuItem
                                    (click)="
                                        show_rules.set(
                                            show_rules() !== set.id
                                                ? set.id
                                                : ''
                                        )
                                    "
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">{{
                                            show_rules() === set.id
                                                ? 'expand_less'
                                                : 'expand_more'
                                        }}</icon>
                                        <div>
                                            {{
                                                (show_rules() === set.id
                                                    ? 'RESOURCE.RULESET_HIDE_RULES'
                                                    : 'RESOURCE.RULESET_SHOW_RULES'
                                                ) | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button
                                    cdkMenuItem
                                    (click)="rulesets.splice(i, 1)"
                                >
                                    <div
                                        class="text-error flex items-center space-x-2"
                                    >
                                        <icon class="text-2xl">delete</icon>
                                        <div>
                                            {{
                                                'RESOURCE.RULESET_REMOVE_RULES'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                            </div></ng-template
                        >
                    </div>
                    <div
                        name="rules"
                        class="overflow-hidden"
                        [style.height]="
                            (show_rules() === set.id
                                ? 4 * set.rules.length
                                : 0) + 'em'
                        "
                    >
                        @for (rule of set.rules; track rule; let i = $index) {
                            <div
                                class="relative flex h-16 items-center space-x-2 pl-7"
                            >
                                <div
                                    class="border-base-200 absolute top-1/2 left-3 h-32 w-4 -translate-y-full border-b-2 border-l-2"
                                ></div>
                                <app-form-field class="no-subscript flex-1">
                                    <app-select
                                        name="booking-type"
                                        [(ngModel)]="rule[0]"
                                        placeholder="Select Rule"
                                    >
                                        @for (type of rule_types; track type) {
                                            <app-option [value]="type.id">
                                                {{ type.name }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                                <app-form-field class="no-subscript flex-1">
                                    <input
                                        name="value"
                                        placeholder="Rule value"
                                        [(ngModel)]="rule[1]"
                                        required
                                    />
                                    <div error>
                                        {{
                                            'RESOURCE.RULESET_VALUE_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                                <button
                                    icon
                                    ripple
                                    class="border-error text-error h-12 w-12 rounded-sm border"
                                    [attr.aria-label]="
                                        'RESOURCE.RULESET_REMOVE_RULES'
                                            | translate
                                    "
                                    (click)="set.rules.splice(i, 1)"
                                >
                                    <icon>delete</icon>
                                </button>
                            </div>
                        }
                    </div>
                </div>
            }
        </main>
        <footer
            class="border-base-200 flex items-center justify-end border-t border-solid px-4 py-2"
        >
            <button btn ripple class="w-36" (click)="saveChanges()">
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </footer>
    `, imports: [
      DialogCloseDirective,
      DialogTitleDirective,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      SettingsToggleComponent,
      TranslatePipe,
      IconComponent,
      FormsModule
    ], styles: ["/* angular:styles/component:css;e42970bb9b1cb2f175261260cd89c08d4c8b2fb74f6c959cde75a7e627b2b6e7;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/attached-resource-config-modal.component.ts */\n[name=rules] {\n  transition: height 200ms;\n}\n/*# sourceMappingURL=attached-resource-config-modal.component.css.map */\n"] }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AttachedResourceConfigModalComponent, { className: "AttachedResourceConfigModalComponent", filePath: "libs/components/src/lib/attached-resource-config-modal.component.ts", lineNumber: 309 });
})();

export {
  zoneRulesetLoader,
  AttachedResourceConfigModalComponent
};
//# debugId=ab6d7860-041f-5074-b6fe-0e7eedc215e2
//# sourceMappingURL=chunk-XJR432H7.js.map
