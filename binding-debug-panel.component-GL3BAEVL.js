import {
  DebugPanelResize
} from "./chunk-TQ2GC6TV.js";
import {
  TooltipDirective
} from "./chunk-GNGTVTQ2.js";
import {
  binding_records,
  execute_messages,
  installBindingDebugHooks,
  records_by_key
} from "./chunk-CMRAMFYJ.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-CUDZO5VQ.js";
import "./chunk-APJTNHSU.js";
import "./chunk-5XIQKYAB.js";
import "./chunk-3LSGXTOR.js";
import {
  Clipboard,
  jsonEqual
} from "./chunk-A2FTR5I2.js";
import {
  AsyncHandler,
  HotkeysService
} from "./chunk-BCWNCSXN.js";
import {
  orThrow,
  systems_exports
} from "./chunk-WKFMMZPF.js";
import "./chunk-6EDGGAVK.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-BQYL4WSV.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-RK65A43R.js";
import {
  IconComponent
} from "./chunk-ESTQ5EHG.js";
import "./chunk-K5AD3QXG.js";
import {
  Component,
  DOCUMENT,
  Input,
  Output,
  computed,
  effect,
  inject,
  input,
  model,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-GSX54YLO.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-MRTC5IFT.js";

// libs/components/src/lib/binding-debug-panel.component.ts
var _c0 = (a0, a1) => [a0, a1];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.key;
function BindingDebugPanelComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearAllOverrides());
    });
    \u0275\u0275text(1, " Clear overrides ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearMessages());
    });
    \u0275\u0275text(1, " Clear messages ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_Conditional_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.filter.set(""));
    });
    \u0275\u0275text(1, " Clear search ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, " Local overrides are active. Incoming driver values are hidden until you restore them. ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const system_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", system_r7.id, " ");
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const system_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", system_r7.active_count, "/", system_r7.binding_count, " active ");
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const system_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", system_r7.message_count, " commands ");
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const module_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", module_r9.active_count, "/", module_r9.bindings.length, " active ");
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const module_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", module_r9.messages.length, " commands ");
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1, " overridden ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "label", 44);
    \u0275\u0275text(2, "Local override value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 45);
    \u0275\u0275twoWayListener("ngModelChange", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_7_Template_textarea_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(8);
      \u0275\u0275twoWayBindingSet(ctx_r1.edit_value, $event) || (ctx_r1.edit_value = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.escape", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_7_Template_textarea_keydown_escape_3_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(8);
      return \u0275\u0275resetView(ctx_r1.editing_key.set(""));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(4, "p", 46);
    \u0275\u0275text(5, " Enter JSON for numbers, booleans, arrays or objects. Other text is a string. This does not send a command to the driver. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 47)(7, "button", 48);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_7_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const row_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(7);
      return \u0275\u0275resetView(ctx_r1.saveOverride(row_r11));
    });
    \u0275\u0275text(8, " Apply override ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 49);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_7_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(8);
      return \u0275\u0275resetView(ctx_r1.editing_key.set(""));
    });
    \u0275\u0275text(10, " Cancel ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance();
    \u0275\u0275property("for", "override-" + row_r11.key);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", "override-" + row_r11.key);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.edit_value);
    \u0275\u0275control();
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r11 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatValue(row_r11.current_value, true));
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "details", 50, 0);
    \u0275\u0275listener("toggle", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_8_Template_details_toggle_0_listener() {
      \u0275\u0275restoreView(_r12);
      const binding_preview_r13 = \u0275\u0275reference(1);
      const row_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(7);
      return \u0275\u0275resetView(ctx_r1.setValueOpen("binding|" + row_r11.key, binding_preview_r13.open));
    });
    \u0275\u0275elementStart(2, "summary", 51);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_8_Conditional_4_Template, 2, 1, "pre", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 53);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_8_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r12);
      const row_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(7);
      return \u0275\u0275resetView(ctx_r1.startOverride(row_r11));
    });
    \u0275\u0275text(6, " Override value ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 54);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_8_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r12);
      const row_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(7);
      return \u0275\u0275resetView(ctx_r1.copyValue(row_r11.current_value, "binding|" + row_r11.key));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275property("open", ctx_r1.open_values().has("binding|" + row_r11.key));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", ctx_r1.formatValue(row_r11.current_value));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatValue(row_r11.current_value), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.open_values().has("binding|" + row_r11.key) ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", "Copy " + row_r11.name + " value");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.copyLabel("binding|" + row_r11.key), " ");
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const row_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(7);
      return \u0275\u0275resetView(ctx_r1.clearOverride(row_r11));
    });
    \u0275\u0275text(1, " Restore driver value ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37)(2, "span", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 39);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_6_Template, 2, 0, "span", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_7_Template, 11, 3, "div", 41)(8, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_8_Template, 9, 6);
    \u0275\u0275elementStart(9, "div", 42)(10, "span", 43);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Conditional_12_Template, 2, 0, "button", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275classProp("bg-warning/20", row_r11.is_overridden);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", row_r11.name, " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-success-light", row_r11.active)("text-black", row_r11.active)("bg-base-300", !row_r11.active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", row_r11.active ? "active" : "inactive", " \xB7 ", row_r11.count, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r11.is_overridden ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.editing_key() === row_r11.key ? 7 : 8);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Last update: ", ctx_r1.formatTime(row_r11.updated_at), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r11.is_overridden ? 12 : -1);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_For_1_Template, 13, 15, "div", 35, _forTrack1);
  }
  if (rf & 2) {
    const module_r9 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275repeater(module_r9.bindings);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const command_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", command_r15.receive.time - command_r15.send.time, " ms ");
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 63);
    \u0275\u0275text(1, " Sent value is no longer in the message history. ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r17 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatValue(message_r17.value, true));
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66)(2, "span", 67);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 68);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r16);
      const message_r17 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(8);
      return \u0275\u0275resetView(ctx_r1.copyValue(message_r17.value, message_r17.direction + "|" + message_r17.id));
    });
    \u0275\u0275elementStart(5, "icon", 69);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "details", 70, 1);
    \u0275\u0275listener("toggle", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Conditional_0_Template_details_toggle_7_listener() {
      \u0275\u0275restoreView(_r16);
      const message_preview_r18 = \u0275\u0275reference(8);
      const message_r17 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(8);
      return \u0275\u0275resetView(ctx_r1.setValueOpen(message_r17.direction + "|" + message_r17.id, message_preview_r18.open));
    });
    \u0275\u0275elementStart(9, "summary", 71);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Conditional_0_Conditional_11_Template, 2, 1, "pre", 72);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r17 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(8);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("text-error", message_r17.error);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(message_r17.direction === "send" ? "Sent" : message_r17.error ? "Error" : "Received");
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.copyLabel(message_r17.direction + "|" + message_r17.id));
    \u0275\u0275attribute("aria-label", "Copy " + message_r17.method + " " + message_r17.direction + " value");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyLabel(message_r17.direction + "|" + message_r17.id) === "Copied" ? "check" : "content_copy");
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx_r1.open_values().has(message_r17.direction + "|" + message_r17.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", ctx_r1.formatValue(message_r17.value));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatValue(message_r17.value), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.open_values().has(message_r17.direction + "|" + message_r17.id) ? 11 : -1);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Conditional_0_Template, 12, 10, "div", 65);
  }
  if (rf & 2) {
    const message_r17 = ctx.$implicit;
    \u0275\u0275conditional(message_r17 ? 0 : -1);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 64);
    \u0275\u0275text(1, " Waiting for a response... ");
    \u0275\u0275elementEnd();
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Template(rf, ctx) {
  var _a, _b;
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 55)(1, "div", 56)(2, "div", 57)(3, "div", 58);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 59);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 60);
    \u0275\u0275conditionalCreate(8, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Conditional_8_Template, 2, 1, "div", 61);
    \u0275\u0275elementStart(9, "div", 62);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(11, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Conditional_11_Template, 2, 0, "p", 63);
    \u0275\u0275repeaterCreate(12, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_For_13_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275conditionalCreate(14, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Conditional_14_Template, 2, 0, "p", 64);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const command_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", command_r15.method, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" #", command_r15.id, " \xB7 ", ctx_r1.formatTime(command_r15.time), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(command_r15.send && command_r15.receive ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-error-content", (_a = command_r15.receive) == null ? void 0 : _a.error)("text-success-content", command_r15.receive && !command_r15.receive.error)("bg-error", (_b = command_r15.receive) == null ? void 0 : _b.error)("bg-success", command_r15.receive && !command_r15.receive.error);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", command_r15.receive ? command_r15.receive.error ? "Failed" : "Completed" : "Pending", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!command_r15.send ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction2(15, _c0, command_r15.send, command_r15.receive));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!command_r15.receive ? 14 : -1);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_For_1_Template, 15, 18, "article", 55, _forTrack0);
  }
  if (rf & 2) {
    const module_r9 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275repeater(module_r9.messages);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_0_Template, 2, 0)(1, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Conditional_1_Template, 2, 0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275conditional(ctx_r1.tab() === "bindings" ? 0 : 1);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Template_button_click_0_listener() {
      const module_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleGroup("module|" + module_r9.key));
    });
    \u0275\u0275elementStart(1, "icon", 28);
    \u0275\u0275text(2, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_5_Template, 2, 2, "span", 32)(6, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_6_Template, 2, 1, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Conditional_7_Template, 2, 1);
  }
  if (rf & 2) {
    const module_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("aria-expanded", ctx_r1.isExpanded("module|" + module_r9.key));
    \u0275\u0275advance();
    \u0275\u0275classProp("rotate-90", ctx_r1.isExpanded("module|" + module_r9.key));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", module_r9.id, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tab() === "bindings" ? 5 : 6);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isExpanded("module|" + module_r9.key) ? 7 : -1);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_For_1_Template, 8, 6, null, null, _forTrack1);
  }
  if (rf & 2) {
    const system_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275repeater(system_r7.modules);
  }
}
function BindingDebugPanelComponent_Conditional_0_For_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section")(1, "button", 27);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_For_32_Template_button_click_1_listener() {
      const system_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleGroup("system|" + system_r7.id));
    });
    \u0275\u0275elementStart(2, "icon", 28);
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 29)(5, "span", 30);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_7_Template, 2, 1, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_8_Template, 2, 2, "span", 32)(9, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_9_Template, 2, 1, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, BindingDebugPanelComponent_Conditional_0_For_32_Conditional_10_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const system_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", ctx_r1.isExpanded("system|" + system_r7.id));
    \u0275\u0275advance();
    \u0275\u0275classProp("rotate-90", ctx_r1.isExpanded("system|" + system_r7.id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", system_r7.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(system_r7.name !== system_r7.id ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tab() === "bindings" ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isExpanded("system|" + system_r7.id) ? 10 : -1);
  }
}
function BindingDebugPanelComponent_Conditional_0_ForEmpty_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "p", 73);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 46);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.filter().trim() ? "No matching results" : ctx_r1.tab() === "bindings" ? "No bindings observed yet" : "No commands observed yet", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.filter().trim() ? "Try a different name or value, or clear the search." : "Use the app to see driver activity here.", " ");
  }
}
function BindingDebugPanelComponent_Conditional_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Only the latest 250 messages are kept. ");
  }
}
function BindingDebugPanelComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aside", 3)(1, "div", 4);
    \u0275\u0275listener("pointerdown", function BindingDebugPanelComponent_Conditional_0_Template_div_pointerdown_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resize.start($event));
    })("pointermove", function BindingDebugPanelComponent_Conditional_0_Template_div_pointermove_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resize.move($event));
    })("pointerup", function BindingDebugPanelComponent_Conditional_0_Template_div_pointerup_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resize.end($event));
    })("pointercancel", function BindingDebugPanelComponent_Conditional_0_Template_div_pointercancel_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resize.end($event));
    })("keydown", function BindingDebugPanelComponent_Conditional_0_Template_div_keydown_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resize.onKeydown($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "header", 5)(3, "button", 6);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.show.set(false));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 7);
    \u0275\u0275text(7, " Driver debug ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, BindingDebugPanelComponent_Conditional_0_Conditional_8_Template, 2, 0, "button", 8)(9, BindingDebugPanelComponent_Conditional_0_Conditional_9_Template, 2, 0, "button", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 10)(11, "button", 11);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab.set("bindings"));
    });
    \u0275\u0275elementStart(12, "div");
    \u0275\u0275text(13, "Bindings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 12);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 11);
    \u0275\u0275listener("click", function BindingDebugPanelComponent_Conditional_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab.set("executes"));
    });
    \u0275\u0275elementStart(17, "div");
    \u0275\u0275text(18, "Commands");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 12);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 13)(22, "input", 14);
    \u0275\u0275twoWayListener("ngModelChange", function BindingDebugPanelComponent_Conditional_0_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.filter, $event) || (ctx_r1.filter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(23, "icon", 15);
    \u0275\u0275text(24, "search");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 16)(26, "span", 17);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(28, BindingDebugPanelComponent_Conditional_0_Conditional_28_Template, 2, 0, "button", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(29, BindingDebugPanelComponent_Conditional_0_Conditional_29_Template, 2, 0, "p", 19);
    \u0275\u0275elementStart(30, "div", 20);
    \u0275\u0275repeaterCreate(31, BindingDebugPanelComponent_Conditional_0_For_32_Template, 11, 7, "section", null, _forTrack0, false, BindingDebugPanelComponent_Conditional_0_ForEmpty_33_Template, 5, 2, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "footer", 22)(35, "div", 23);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275text(37, " Ctrl + Alt + Shift + B to toggle. Overrides stay active when this panel is closed. ");
    \u0275\u0275conditionalCreate(38, BindingDebugPanelComponent_Conditional_0_Conditional_38_Template, 1, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r1.resize.panel_width());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-valuemin", ctx_r1.resize.min_width)("aria-valuemax", ctx_r1.resize.maxWidth())("aria-valuenow", ctx_r1.resize.width());
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.tab() === "bindings" && ctx_r1.has_overrides() ? 8 : ctx_r1.tab() === "executes" && ctx_r1.execute_count() ? 9 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("bg-secondary", ctx_r1.tab() === "bindings")("text-secondary-content", ctx_r1.tab() === "bindings");
    \u0275\u0275attribute("aria-pressed", ctx_r1.tab() === "bindings");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.binding_count(), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-secondary", ctx_r1.tab() === "executes")("text-secondary-content", ctx_r1.tab() === "executes");
    \u0275\u0275attribute("aria-pressed", ctx_r1.tab() === "executes");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.execute_count(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.filter);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r1.visible_count(), " ", ctx_r1.tab() === "bindings" ? "bindings" : "commands", " shown");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.filter() ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.has_overrides() ? 29 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.systems());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copy_status(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.tab() === "executes" ? 38 : -1);
  }
}
var system_name_cache = /* @__PURE__ */ new Map();
var compact_text = /* @__PURE__ */ new WeakMap();
var pretty_text = /* @__PURE__ */ new WeakMap();
function stringify(value, pretty) {
  try {
    return JSON.stringify(value, null, pretty ? 2 : void 0) ?? String(value);
  } catch {
    return String(value);
  }
}
function pairExecuteMessages(messages) {
  const exchanges = /* @__PURE__ */ new Map();
  for (const message of messages) {
    let exchange = exchanges.get(message.id);
    if (!exchange) {
      exchange = {
        id: message.id,
        system_id: message.system_id,
        module_id: message.module_id,
        module_name: message.module_name,
        module_index: message.module_index,
        method: message.method,
        time: message.time
      };
      exchanges.set(message.id, exchange);
    }
    exchange[message.direction] = message;
    if (message.direction === "send")
      exchange.time = message.time;
  }
  return [...exchanges.values()];
}
var _BindingDebugPanelComponent = class _BindingDebugPanelComponent extends AsyncHandler {
  constructor() {
    super();
    this._hotkey = inject(HotkeysService);
    this._document = inject(DOCUMENT);
    this._clipboard = inject(Clipboard);
    this.show = model(
      false,
      ...ngDevMode ? [{ debugName: "show" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resize = new DebugPanelResize(512, 100);
    this.hotkeysEnabled = input(
      true,
      ...ngDevMode ? [{ debugName: "hotkeysEnabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tab = signal(
      "bindings",
      ...ngDevMode ? [{ debugName: "tab" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filter = signal(
      "",
      ...ngDevMode ? [{ debugName: "filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.expanded = signal(
      {},
      ...ngDevMode ? [{ debugName: "expanded" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editing_key = signal(
      "",
      ...ngDevMode ? [{ debugName: "editing_key" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.edit_value = signal(
      "",
      ...ngDevMode ? [{ debugName: "edit_value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.copy_status = signal(
      "",
      ...ngDevMode ? [{ debugName: "copy_status" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.copy_result = signal(
      null,
      ...ngDevMode ? [{ debugName: "copy_result" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.open_values = signal(
      /* @__PURE__ */ new Set(),
      ...ngDevMode ? [{ debugName: "open_values" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._refresh = signal(
      0,
      ...ngDevMode ? [{ debugName: "_refresh" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._system_ids = computed(() => {
      if (!this.show())
        return void 0;
      return [
        .../* @__PURE__ */ new Set([
          ...binding_records().map((record) => record.system_id),
          ...execute_messages().map((message) => message.system_id)
        ])
      ].sort();
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_system_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._system_names = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_system_names" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: this._system_ids,
      loader: async ({ params, abortSignal }) => Object.fromEntries(await Promise.all(params.map(async (id) => {
        if (!system_name_cache.has(id)) {
          const system = await systems_exports.show({ sys_id: id }, { signal: abortSignal }).then(orThrow).catch(() => null);
          if (abortSignal.aborted)
            return [id, id];
          system_name_cache.set(id, (system == null ? void 0 : system.display_name) || (system == null ? void 0 : system.name) || id);
        }
        return [id, system_name_cache.get(id)];
      }))),
      defaultValue: {}
    }));
    this.binding_count = computed(
      () => binding_records().length,
      ...ngDevMode ? [{ debugName: "binding_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._exchanges = computed(
      () => pairExecuteMessages(execute_messages()),
      ...ngDevMode ? [{ debugName: "_exchanges" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.execute_count = computed(
      () => this._exchanges().length,
      ...ngDevMode ? [{ debugName: "execute_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_overrides = computed(
      () => binding_records().some((record) => record.overridden()),
      ...ngDevMode ? [{ debugName: "has_overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._dock_app = effect(
      (on_cleanup) => {
        if (!this.show())
          return;
        const body = this._document.body;
        const padding_right = body.style.paddingRight;
        body.style.paddingRight = this.resize.panel_width();
        on_cleanup(() => body.style.paddingRight = padding_right);
      },
      ...ngDevMode ? [{ debugName: "_dock_app" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._poll_counts = effect(
      (on_cleanup) => {
        if (!this.show())
          return;
        this._refresh.update((value) => value + 1);
        const timer = setInterval(() => this._refresh.update((value) => value + 1), 1e3);
        on_cleanup(() => clearInterval(timer));
      },
      ...ngDevMode ? [{ debugName: "_poll_counts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.systems = computed(
      () => {
        this._refresh();
        const filter = this.filter().trim().toLowerCase();
        const selected_tab = this.tab();
        const system_names = this._system_names.value();
        const systems = /* @__PURE__ */ new Map();
        const get_module = (system_id, module_id, module_name, module_index) => {
          let system = systems.get(system_id);
          if (!system) {
            system = {
              id: system_id,
              name: system_names[system_id] || system_id,
              modules: [],
              binding_count: 0,
              active_count: 0,
              message_count: 0
            };
            systems.set(system_id, system);
          }
          const key = `${system_id}|${module_id}`;
          let module = system.modules.find((item) => item.key === key);
          if (!module) {
            module = {
              key,
              id: module_id,
              name: module_name,
              index: module_index,
              bindings: [],
              messages: [],
              active_count: 0
            };
            system.modules.push(module);
          }
          return { system, module };
        };
        if (selected_tab === "bindings") {
          for (const record of binding_records()) {
            const current_value = record.value();
            if (filter) {
              const haystack = `${record.system_id} ${system_names[record.system_id] || ""} ${record.module_id} ${record.name} ${this.formatValue(current_value)}`.toLowerCase();
              if (!haystack.includes(filter))
                continue;
            }
            const { system, module } = get_module(record.system_id, record.module_id, record.module_name, record.module_index);
            const count = record.count;
            const row = __spreadProps(__spreadValues({}, record), {
              active: count > 0,
              count,
              current_value,
              updated_at: record.last_update(),
              is_overridden: record.overridden()
            });
            module.bindings.push(row);
            module.active_count += row.active ? 1 : 0;
            system.binding_count += 1;
            system.active_count += row.active ? 1 : 0;
          }
        } else {
          for (const message of this._exchanges()) {
            if (filter) {
              const haystack = `${message.system_id} ${system_names[message.system_id] || ""} ${message.module_id} ${message.method} ${message.send ? this.formatValue(message.send.value) : ""} ${message.receive ? this.formatValue(message.receive.value) : ""}`.toLowerCase();
              if (!haystack.includes(filter))
                continue;
            }
            const { system, module } = get_module(message.system_id, message.module_id, message.module_name, message.module_index);
            module.messages.push(message);
            system.message_count += 1;
          }
        }
        return [...systems.values()].sort((a, b) => a.id.localeCompare(b.id)).map((system) => __spreadProps(__spreadValues({}, system), {
          modules: system.modules.sort((a, b) => a.id.localeCompare(b.id)).map((module) => __spreadProps(__spreadValues({}, module), {
            bindings: module.bindings.sort((a, b) => a.name.localeCompare(b.name)),
            messages: module.messages.sort((a, b) => b.time - a.time)
          }))
        }));
      },
      ...ngDevMode ? [{ debugName: "systems" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.visible_count = computed(
      () => this.systems().reduce((total, system) => total + (this.tab() === "bindings" ? system.binding_count : system.message_count), 0),
      ...ngDevMode ? [{ debugName: "visible_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    installBindingDebugHooks();
  }
  ngOnInit() {
    if (!this.hotkeysEnabled())
      return;
    this.subscription("toggle", this._hotkey.listen(["Control", "Alt", "Shift", "KeyB"], () => this.show.set(!this.show())));
  }
  isExpanded(key) {
    return this.expanded()[`${this.filter().trim()}|${key}`] ?? !!this.filter().trim();
  }
  toggleGroup(key) {
    this.expanded.update((state) => __spreadProps(__spreadValues({}, state), {
      [`${this.filter().trim()}|${key}`]: !this.isExpanded(key)
    }));
  }
  startOverride(row) {
    this.editing_key.set(row.key);
    this.edit_value.set(JSON.stringify(row.current_value, null, 2) ?? "undefined");
  }
  saveOverride(row) {
    let value = this.edit_value();
    try {
      value = JSON.parse(value);
    } catch {
    }
    row.overridden.set(true);
    row.emit(value);
    this.editing_key.set("");
  }
  clearOverride(row) {
    const record = records_by_key.get(row.key) || row;
    record.overridden.set(false);
    if (record.driver_value === void 0)
      record.value.set(void 0);
    else
      record.emit(record.driver_value);
  }
  clearAllOverrides() {
    for (const row of binding_records()) {
      if (row.overridden())
        this.clearOverride(row);
    }
  }
  clearMessages() {
    execute_messages.set([]);
  }
  /** Copy the complete value, including data hidden by the collapsed preview. */
  copyValue(value, key = "") {
    const text = typeof value === "string" ? value : this.formatValue(value, true);
    const copied = this._clipboard.copy(text);
    this.copy_result.set({ key, success: copied });
    this.copy_status.set(copied ? "Value copied." : "Could not copy. Expand the value and copy it manually.");
    this.timeout("copy-status", () => {
      this.copy_status.set("");
      this.copy_result.set(null);
    }, 5e3);
  }
  /** Keep the open state of a value preview. Closed previews skip the full value. */
  setValueOpen(key, open) {
    if (open === this.open_values().has(key))
      return;
    this.open_values.update((keys) => {
      const next = new Set(keys);
      if (open)
        next.add(key);
      else
        next.delete(key);
      return next;
    });
  }
  copyLabel(key) {
    const result = this.copy_result();
    if ((result == null ? void 0 : result.key) !== key)
      return "Copy value";
    return result.success ? "Copied" : "Retry copy";
  }
  /** Text of a value. Object text is cached, as values are not changed in place. */
  formatValue(value, pretty = false) {
    if (value === void 0)
      return "undefined";
    if (typeof value === "string")
      return value || '""';
    if (value instanceof Error)
      return value.message;
    if (typeof value !== "object" || value === null) {
      return stringify(value, pretty);
    }
    const cache = pretty ? pretty_text : compact_text;
    let text = cache.get(value);
    if (text === void 0) {
      text = stringify(value, pretty);
      cache.set(value, text);
    }
    return text;
  }
  formatTime(time) {
    return time ? new Date(time).toLocaleTimeString() : "not observed";
  }
};
_BindingDebugPanelComponent.\u0275fac = function BindingDebugPanelComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BindingDebugPanelComponent)();
};
_BindingDebugPanelComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BindingDebugPanelComponent, selectors: [["binding-debug-panel"]], inputs: { show: [1, "show"], hotkeysEnabled: [1, "hotkeysEnabled"] }, outputs: { show: "showChange" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 1, vars: 1, consts: [["binding_preview", ""], ["message_preview", ""], ["aria-label", "Driver debug", 1, "border-base-300", "bg-base-200", "text-base-content", "fixed", "inset-y-0", "right-0", "z-999", "flex", "max-w-full", "flex-col", "border-l", "shadow-xl", 3, "width"], ["aria-label", "Driver debug", 1, "border-base-300", "bg-base-200", "text-base-content", "fixed", "inset-y-0", "right-0", "z-999", "flex", "max-w-full", "flex-col", "border-l", "shadow-xl"], ["role", "separator", "tabindex", "0", "aria-label", "Resize panel", "aria-orientation", "vertical", 1, "hover:bg-primary/30", "focus-visible:bg-primary/30", "absolute", "inset-y-0", "-left-1", "z-10", "w-2", "cursor-col-resize", "touch-none", "select-none", "focus-visible:outline-2", 3, "pointerdown", "pointermove", "pointerup", "pointercancel", "keydown"], [1, "border-base-300", "bg-base-100", "flex", "items-center", "border-b", "p-2"], ["icon", "", "default", "", "ripple", "", "aria-label", "Close driver debug panel", 1, "text-sm", 3, "click"], [1, "flex-1", "px-3", "text-lg", "font-medium"], ["ripple", "", 1, "text-error", "px-2", "py-1", "text-xs", "underline"], ["ripple", "", 1, "px-2", "py-1", "text-xs", "underline"], [1, "border-base-300", "bg-base-100", "grid", "grid-cols-2", "gap-1", "border-b", "p-1"], ["ripple", "", 1, "flex", "items-center", "justify-center", "gap-2", "rounded-md", "px-3", "py-1.5", "text-sm", 3, "click"], [1, "bg-base-content/10", "flex", "h-5", "w-5", "items-center", "justify-center", "rounded-full", "p-1", "font-mono", "text-[0.625rem]"], [1, "relative", "m-1", "flex"], ["name", "binding-filter", "aria-label", "Search systems, modules, names or values", "placeholder", "Search systems, modules, names or values", 1, "border-base-300", "bg-base-100", "w-full", "rounded-lg", "border", "px-8", "py-2", "pr-10", "text-sm", "shadow", 3, "ngModelChange", "ngModel"], [1, "absolute", "top-1/2", "left-1", "-translate-y-1/2", "text-xl"], [1, "flex", "items-center", "justify-between", "gap-2", "px-3", "py-2", "text-xs"], ["role", "status"], ["ripple", "", 1, "underline"], [1, "bg-warning-light", "text-warning-content", "m-2", "rounded-md", "p-3", "text-xs"], [1, "min-h-0", "flex-1", "overflow-auto"], [1, "space-y-2", "p-6", "text-center", "text-sm"], [1, "border-base-300", "bg-base-100", "border-t", "p-2", "text-xs", "opacity-60"], ["role", "status", 1, "mb-1", "font-medium"], ["ripple", "", 1, "text-error", "px-2", "py-1", "text-xs", "underline", 3, "click"], ["ripple", "", 1, "px-2", "py-1", "text-xs", "underline", 3, "click"], ["ripple", "", 1, "underline", 3, "click"], ["ripple", "", 1, "border-base-300", "bg-base-100", "sticky", "top-0", "z-20", "flex", "min-h-9", "w-full", "items-center", "gap-1", "border-b", "px-2", "py-1", "text-left", "text-xs", 3, "click"], [1, "text-sm", "transition-transform"], [1, "min-w-0", "flex-1"], [1, "block", "truncate", "font-medium"], [1, "block", "truncate", "font-mono", "text-[0.625rem]", "opacity-50"], [1, "opacity-50"], ["ripple", "", 1, "border-base-300", "bg-base-200", "flex", "min-h-8", "w-full", "items-center", "gap-1", "border-b", "py-1", "pr-2", "pl-5", "text-left", "text-xs", 3, "click"], [1, "min-w-0", "flex-1", "truncate", "font-mono"], [1, "border-base-300", "border-b", "py-2", "pr-2", "pl-10", "text-xs", 3, "bg-warning/20"], [1, "border-base-300", "border-b", "py-2", "pr-2", "pl-10", "text-xs"], [1, "flex", "min-w-0", "items-center", "gap-2"], [1, "min-w-0", "flex-1", "truncate", "font-mono", "font-medium"], [1, "rounded-sm", "px-1.5", "py-0.5", "text-[0.625rem]"], [1, "bg-warning", "rounded-sm", "px-1.5", "py-0.5", "text-[0.625rem]", "text-black"], [1, "mt-2", "space-y-2"], [1, "mt-1", "flex", "items-center", "opacity-50"], [1, "flex-1"], [1, "block", "font-medium", 3, "for"], ["name", "binding-value", "rows", "4", 1, "border-base-300", "bg-base-100", "w-full", "rounded-md", "border", "p-2", "font-mono", 3, "ngModelChange", "keydown.escape", "id", "ngModel"], [1, "opacity-60"], [1, "flex", "gap-2"], ["ripple", "", 1, "bg-primary", "text-primary-content", "rounded-md", "px-3", "py-2", 3, "click"], ["ripple", "", 1, "rounded-md", "px-3", "py-2", 3, "click"], [1, "border-base-300", "bg-base-100", "mt-2", "rounded-md", "border", "p-2", 3, "toggle", "open"], [1, "cursor-pointer", "truncate", "font-mono", 3, "title"], [1, "mt-2", "max-h-64", "overflow-auto", "font-mono", "break-all", "whitespace-pre-wrap"], ["ripple", "", 1, "border-base-300", "mt-2", "rounded-md", "border", "px-3", "py-1.5", 3, "click"], ["ripple", "", "type", "button", 1, "border-base-300", "mt-2", "ml-2", "rounded-md", "border", "px-3", "py-1.5", 3, "click"], [1, "border-base-300", "border-b", "py-3", "pr-3", "pl-10", "text-xs"], [1, "mb-2", "flex", "items-start", "justify-between", "gap-2"], [1, "min-w-0"], [1, "font-mono", "font-medium", "break-all"], [1, "mt-1", "opacity-60"], [1, "flex", "items-center", "gap-2"], [1, "font-mono", "text-xs", "opacity-60"], [1, "bg-base-300", "shrink-0", "rounded-sm", "px-2", "py-1"], [1, "mb-2", "opacity-60"], [1, "mt-2", "opacity-60"], [1, "border-base-300", "bg-base-100", "mt-2", "rounded-md", "border", "p-1"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "p-1", "font-medium"], ["icon", "", "default", "", "ripple", "", "type", "button", "appTooltip", "Copy value", "appTooltipPosition", "left", 1, "text-xs", 3, "click", "title"], ["aria-hidden", "true"], [1, "my-2", "min-w-0", "px-1", "font-mono", 3, "toggle", "open"], [1, "cursor-pointer", "truncate", 3, "title"], [1, "mt-2", "max-h-64", "overflow-auto", "break-all", "whitespace-pre-wrap"], [1, "font-medium"]], template: function BindingDebugPanelComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BindingDebugPanelComponent_Conditional_0_Template, 39, 26, "aside", 2);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.show() ? 0 : -1);
  }
}, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, IconComponent, TooltipDirective], styles: ["\nbutton[_ngcontent-%COMP%]:not(:disabled) {\n  cursor: pointer;\n}\nbutton[_ngcontent-%COMP%]:not(:disabled):hover {\n  background-image: linear-gradient(#8080801f, #8080801f);\n}\nbutton[_ngcontent-%COMP%]:not(:disabled):active {\n  background-image: linear-gradient(#8080803d, #8080803d);\n}\nbutton[_ngcontent-%COMP%]:focus-visible, \nsummary[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: -2px;\n}\n/*# sourceMappingURL=binding-debug-panel.component.css.map */"] });
var BindingDebugPanelComponent = _BindingDebugPanelComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BindingDebugPanelComponent, [{
    type: Component,
    args: [{ selector: "binding-debug-panel", template: `
        @if (show()) {
            <aside
                [style.width]="resize.panel_width()"
                aria-label="Driver debug"
                class="border-base-300 bg-base-200 text-base-content fixed inset-y-0 right-0 z-999 flex max-w-full flex-col border-l shadow-xl"
            >
                <div
                    role="separator"
                    tabindex="0"
                    aria-label="Resize panel"
                    aria-orientation="vertical"
                    [attr.aria-valuemin]="resize.min_width"
                    [attr.aria-valuemax]="resize.maxWidth()"
                    [attr.aria-valuenow]="resize.width()"
                    class="hover:bg-primary/30 focus-visible:bg-primary/30 absolute inset-y-0 -left-1 z-10 w-2 cursor-col-resize touch-none select-none focus-visible:outline-2"
                    (pointerdown)="resize.start($event)"
                    (pointermove)="resize.move($event)"
                    (pointerup)="resize.end($event)"
                    (pointercancel)="resize.end($event)"
                    (keydown)="resize.onKeydown($event)"
                ></div>
                <header
                    class="border-base-300 bg-base-100 flex items-center border-b p-2"
                >
                    <button
                        icon
                        default
                        ripple
                        class="text-sm"
                        aria-label="Close driver debug panel"
                        (click)="show.set(false)"
                    >
                        <icon>close</icon>
                    </button>
                    <div class="flex-1 px-3 text-lg font-medium">
                        Driver debug
                    </div>
                    @if (tab() === 'bindings' && has_overrides()) {
                        <button
                            ripple
                            class="text-error px-2 py-1 text-xs underline"
                            (click)="clearAllOverrides()"
                        >
                            Clear overrides
                        </button>
                    } @else if (tab() === 'executes' && execute_count()) {
                        <button
                            ripple
                            class="px-2 py-1 text-xs underline"
                            (click)="clearMessages()"
                        >
                            Clear messages
                        </button>
                    }
                </header>

                <div
                    class="border-base-300 bg-base-100 grid grid-cols-2 gap-1 border-b p-1"
                >
                    <button
                        ripple
                        class="flex items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm"
                        [class.bg-secondary]="tab() === 'bindings'"
                        [class.text-secondary-content]="tab() === 'bindings'"
                        [attr.aria-pressed]="tab() === 'bindings'"
                        (click)="tab.set('bindings')"
                    >
                        <div>Bindings</div>
                        <div
                            class="bg-base-content/10 flex h-5 w-5 items-center justify-center rounded-full p-1 font-mono text-[0.625rem]"
                        >
                            {{ binding_count() }}
                        </div>
                    </button>
                    <button
                        ripple
                        class="flex items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm"
                        [class.bg-secondary]="tab() === 'executes'"
                        [class.text-secondary-content]="tab() === 'executes'"
                        [attr.aria-pressed]="tab() === 'executes'"
                        (click)="tab.set('executes')"
                    >
                        <div>Commands</div>
                        <div
                            class="bg-base-content/10 flex h-5 w-5 items-center justify-center rounded-full p-1 font-mono text-[0.625rem]"
                        >
                            {{ execute_count() }}
                        </div>
                    </button>
                </div>

                <div class="relative m-1 flex">
                    <input
                        name="binding-filter"
                        [(ngModel)]="filter"
                        aria-label="Search systems, modules, names or values"
                        placeholder="Search systems, modules, names or values"
                        class="border-base-300 bg-base-100 w-full rounded-lg border px-8 py-2 pr-10 text-sm shadow"
                    />
                    <icon
                        class="absolute top-1/2 left-1 -translate-y-1/2 text-xl"
                        >search</icon
                    >
                </div>

                <div
                    class="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                >
                    <span role="status"
                        >{{ visible_count() }}
                        {{ tab() === 'bindings' ? 'bindings' : 'commands' }}
                        shown</span
                    >
                    @if (filter()) {
                        <button
                            ripple
                            class="underline"
                            (click)="filter.set('')"
                        >
                            Clear search
                        </button>
                    }
                </div>
                @if (has_overrides()) {
                    <p
                        class="bg-warning-light text-warning-content m-2 rounded-md p-3 text-xs"
                    >
                        Local overrides are active. Incoming driver values are
                        hidden until you restore them.
                    </p>
                }
                <div class="min-h-0 flex-1 overflow-auto">
                    @for (system of systems(); track system.id) {
                        <section>
                            <button
                                ripple
                                class="border-base-300 bg-base-100 sticky top-0 z-20 flex min-h-9 w-full items-center gap-1 border-b px-2 py-1 text-left text-xs"
                                [attr.aria-expanded]="
                                    isExpanded('system|' + system.id)
                                "
                                (click)="toggleGroup('system|' + system.id)"
                            >
                                <icon
                                    class="text-sm transition-transform"
                                    [class.rotate-90]="
                                        isExpanded('system|' + system.id)
                                    "
                                    >chevron_right</icon
                                >
                                <span class="min-w-0 flex-1">
                                    <span class="block truncate font-medium">
                                        {{ system.name }}
                                    </span>
                                    @if (system.name !== system.id) {
                                        <span
                                            class="block truncate font-mono text-[0.625rem] opacity-50"
                                        >
                                            {{ system.id }}
                                        </span>
                                    }
                                </span>
                                @if (tab() === 'bindings') {
                                    <span class="opacity-50">
                                        {{ system.active_count }}/{{
                                            system.binding_count
                                        }}
                                        active
                                    </span>
                                } @else {
                                    <span class="opacity-50">
                                        {{ system.message_count }} commands
                                    </span>
                                }
                            </button>

                            @if (isExpanded('system|' + system.id)) {
                                @for (
                                    module of system.modules;
                                    track module.key
                                ) {
                                    <button
                                        ripple
                                        class="border-base-300 bg-base-200 flex min-h-8 w-full items-center gap-1 border-b py-1 pr-2 pl-5 text-left text-xs"
                                        [attr.aria-expanded]="
                                            isExpanded('module|' + module.key)
                                        "
                                        (click)="
                                            toggleGroup('module|' + module.key)
                                        "
                                    >
                                        <icon
                                            class="text-sm transition-transform"
                                            [class.rotate-90]="
                                                isExpanded(
                                                    'module|' + module.key
                                                )
                                            "
                                            >chevron_right</icon
                                        >
                                        <span
                                            class="min-w-0 flex-1 truncate font-mono"
                                        >
                                            {{ module.id }}
                                        </span>
                                        @if (tab() === 'bindings') {
                                            <span class="opacity-50">
                                                {{ module.active_count }}/{{
                                                    module.bindings.length
                                                }}
                                                active
                                            </span>
                                        } @else {
                                            <span class="opacity-50">
                                                {{ module.messages.length }}
                                                commands
                                            </span>
                                        }
                                    </button>

                                    @if (isExpanded('module|' + module.key)) {
                                        @if (tab() === 'bindings') {
                                            @for (
                                                row of module.bindings;
                                                track row.key
                                            ) {
                                                <div
                                                    class="border-base-300 border-b py-2 pr-2 pl-10 text-xs"
                                                    [class.bg-warning/20]="
                                                        row.is_overridden
                                                    "
                                                >
                                                    <div
                                                        class="flex min-w-0 items-center gap-2"
                                                    >
                                                        <span
                                                            class="min-w-0 flex-1 truncate font-mono font-medium"
                                                        >
                                                            {{ row.name }}
                                                        </span>
                                                        <span
                                                            class="rounded-sm px-1.5 py-0.5 text-[0.625rem]"
                                                            [class.bg-success-light]="
                                                                row.active
                                                            "
                                                            [class.text-black]="
                                                                row.active
                                                            "
                                                            [class.bg-base-300]="
                                                                !row.active
                                                            "
                                                        >
                                                            {{
                                                                row.active
                                                                    ? 'active'
                                                                    : 'inactive'
                                                            }}
                                                            \xB7 {{ row.count }}
                                                        </span>
                                                        @if (
                                                            row.is_overridden
                                                        ) {
                                                            <span
                                                                class="bg-warning rounded-sm px-1.5 py-0.5 text-[0.625rem] text-black"
                                                            >
                                                                overridden
                                                            </span>
                                                        }
                                                    </div>

                                                    @if (
                                                        editing_key() ===
                                                        row.key
                                                    ) {
                                                        <div
                                                            class="mt-2 space-y-2"
                                                        >
                                                            <label
                                                                [for]="
                                                                    'override-' +
                                                                    row.key
                                                                "
                                                                class="block font-medium"
                                                                >Local override
                                                                value</label
                                                            >
                                                            <textarea
                                                                [id]="
                                                                    'override-' +
                                                                    row.key
                                                                "
                                                                name="binding-value"
                                                                rows="4"
                                                                class="border-base-300 bg-base-100 w-full rounded-md border p-2 font-mono"
                                                                [(ngModel)]="
                                                                    edit_value
                                                                "
                                                                (keydown.escape)="
                                                                    editing_key.set(
                                                                        ''
                                                                    )
                                                                "
                                                            ></textarea>
                                                            <p
                                                                class="opacity-60"
                                                            >
                                                                Enter JSON for
                                                                numbers,
                                                                booleans, arrays
                                                                or objects.
                                                                Other text is a
                                                                string. This
                                                                does not send a
                                                                command to the
                                                                driver.
                                                            </p>
                                                            <div
                                                                class="flex gap-2"
                                                            >
                                                                <button
                                                                    ripple
                                                                    class="bg-primary text-primary-content rounded-md px-3 py-2"
                                                                    (click)="
                                                                        saveOverride(
                                                                            row
                                                                        )
                                                                    "
                                                                >
                                                                    Apply
                                                                    override
                                                                </button>
                                                                <button
                                                                    ripple
                                                                    class="rounded-md px-3 py-2"
                                                                    (click)="
                                                                        editing_key.set(
                                                                            ''
                                                                        )
                                                                    "
                                                                >
                                                                    Cancel
                                                                </button>
                                                            </div>
                                                        </div>
                                                    } @else {
                                                        <details
                                                            #binding_preview
                                                            class="border-base-300 bg-base-100 mt-2 rounded-md border p-2"
                                                            [open]="
                                                                open_values().has(
                                                                    'binding|' +
                                                                        row.key
                                                                )
                                                            "
                                                            (toggle)="
                                                                setValueOpen(
                                                                    'binding|' +
                                                                        row.key,
                                                                    binding_preview.open
                                                                )
                                                            "
                                                        >
                                                            <summary
                                                                class="cursor-pointer truncate font-mono"
                                                                [title]="
                                                                    formatValue(
                                                                        row.current_value
                                                                    )
                                                                "
                                                            >
                                                                {{
                                                                    formatValue(
                                                                        row.current_value
                                                                    )
                                                                }}
                                                            </summary>
                                                            @if (
                                                                open_values().has(
                                                                    'binding|' +
                                                                        row.key
                                                                )
                                                            ) {
                                                                <pre
                                                                    class="mt-2 max-h-64 overflow-auto font-mono break-all whitespace-pre-wrap"
                                                                    >{{
                                                                        formatValue(
                                                                            row.current_value,
                                                                            true
                                                                        )
                                                                    }}</pre
                                                                >
                                                            }
                                                        </details>
                                                        <button
                                                            ripple
                                                            class="border-base-300 mt-2 rounded-md border px-3 py-1.5"
                                                            (click)="
                                                                startOverride(
                                                                    row
                                                                )
                                                            "
                                                        >
                                                            Override value
                                                        </button>
                                                        <button
                                                            ripple
                                                            type="button"
                                                            class="border-base-300 mt-2 ml-2 rounded-md border px-3 py-1.5"
                                                            [attr.aria-label]="
                                                                'Copy ' +
                                                                row.name +
                                                                ' value'
                                                            "
                                                            (click)="
                                                                copyValue(
                                                                    row.current_value,
                                                                    'binding|' +
                                                                        row.key
                                                                )
                                                            "
                                                        >
                                                            {{
                                                                copyLabel(
                                                                    'binding|' +
                                                                        row.key
                                                                )
                                                            }}
                                                        </button>
                                                    }

                                                    <div
                                                        class="mt-1 flex items-center opacity-50"
                                                    >
                                                        <span class="flex-1">
                                                            Last update:
                                                            {{
                                                                formatTime(
                                                                    row.updated_at
                                                                )
                                                            }}
                                                        </span>
                                                        @if (
                                                            row.is_overridden
                                                        ) {
                                                            <button
                                                                ripple
                                                                class="underline"
                                                                (click)="
                                                                    clearOverride(
                                                                        row
                                                                    )
                                                                "
                                                            >
                                                                Restore driver
                                                                value
                                                            </button>
                                                        }
                                                    </div>
                                                </div>
                                            }
                                        } @else {
                                            @for (
                                                command of module.messages;
                                                track command.id
                                            ) {
                                                <article
                                                    class="border-base-300 border-b py-3 pr-3 pl-10 text-xs"
                                                >
                                                    <div
                                                        class="mb-2 flex items-start justify-between gap-2"
                                                    >
                                                        <div class="min-w-0">
                                                            <div
                                                                class="font-mono font-medium break-all"
                                                            >
                                                                {{
                                                                    command.method
                                                                }}
                                                            </div>
                                                            <div
                                                                class="mt-1 opacity-60"
                                                            >
                                                                #{{
                                                                    command.id
                                                                }}
                                                                \xB7
                                                                {{
                                                                    formatTime(
                                                                        command.time
                                                                    )
                                                                }}
                                                            </div>
                                                        </div>
                                                        <div
                                                            class="flex items-center gap-2"
                                                        >
                                                            @if (
                                                                command.send &&
                                                                command.receive
                                                            ) {
                                                                <div
                                                                    class="font-mono text-xs opacity-60"
                                                                >
                                                                    {{
                                                                        command
                                                                            .receive
                                                                            .time -
                                                                            command
                                                                                .send
                                                                                .time
                                                                    }}
                                                                    ms
                                                                </div>
                                                            }
                                                            <div
                                                                class="bg-base-300 shrink-0 rounded-sm px-2 py-1"
                                                                [class.text-error-content]="
                                                                    command
                                                                        .receive
                                                                        ?.error
                                                                "
                                                                [class.text-success-content]="
                                                                    command.receive &&
                                                                    !command
                                                                        .receive
                                                                        .error
                                                                "
                                                                [class.bg-error]="
                                                                    command
                                                                        .receive
                                                                        ?.error
                                                                "
                                                                [class.bg-success]="
                                                                    command.receive &&
                                                                    !command
                                                                        .receive
                                                                        .error
                                                                "
                                                            >
                                                                {{
                                                                    command.receive
                                                                        ? command
                                                                              .receive
                                                                              .error
                                                                            ? 'Failed'
                                                                            : 'Completed'
                                                                        : 'Pending'
                                                                }}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    @if (!command.send) {
                                                        <p
                                                            class="mb-2 opacity-60"
                                                        >
                                                            Sent value is no
                                                            longer in the
                                                            message history.
                                                        </p>
                                                    }
                                                    @for (
                                                        message of [
                                                            command.send,
                                                            command.receive,
                                                        ];
                                                        track $index
                                                    ) {
                                                        @if (message) {
                                                            <div
                                                                class="border-base-300 bg-base-100 mt-2 rounded-md border p-1"
                                                            >
                                                                <div
                                                                    class="flex items-center justify-between gap-2"
                                                                >
                                                                    <span
                                                                        class="p-1 font-medium"
                                                                        [class.text-error]="
                                                                            message.error
                                                                        "
                                                                        >{{
                                                                            message.direction ===
                                                                            'send'
                                                                                ? 'Sent'
                                                                                : message.error
                                                                                  ? 'Error'
                                                                                  : 'Received'
                                                                        }}</span
                                                                    >
                                                                    <button
                                                                        icon
                                                                        default
                                                                        ripple
                                                                        type="button"
                                                                        class="text-xs"
                                                                        appTooltip="Copy value"
                                                                        appTooltipPosition="left"
                                                                        [attr.aria-label]="
                                                                            'Copy ' +
                                                                            message.method +
                                                                            ' ' +
                                                                            message.direction +
                                                                            ' value'
                                                                        "
                                                                        [title]="
                                                                            copyLabel(
                                                                                message.direction +
                                                                                    '|' +
                                                                                    message.id
                                                                            )
                                                                        "
                                                                        (click)="
                                                                            copyValue(
                                                                                message.value,
                                                                                message.direction +
                                                                                    '|' +
                                                                                    message.id
                                                                            )
                                                                        "
                                                                    >
                                                                        <icon
                                                                            aria-hidden="true"
                                                                            >{{
                                                                                copyLabel(
                                                                                    message.direction +
                                                                                        '|' +
                                                                                        message.id
                                                                                ) ===
                                                                                'Copied'
                                                                                    ? 'check'
                                                                                    : 'content_copy'
                                                                            }}</icon
                                                                        >
                                                                    </button>
                                                                </div>
                                                                <details
                                                                    #message_preview
                                                                    class="my-2 min-w-0 px-1 font-mono"
                                                                    [open]="
                                                                        open_values().has(
                                                                            message.direction +
                                                                                '|' +
                                                                                message.id
                                                                        )
                                                                    "
                                                                    (toggle)="
                                                                        setValueOpen(
                                                                            message.direction +
                                                                                '|' +
                                                                                message.id,
                                                                            message_preview.open
                                                                        )
                                                                    "
                                                                >
                                                                    <summary
                                                                        class="cursor-pointer truncate"
                                                                        [title]="
                                                                            formatValue(
                                                                                message.value
                                                                            )
                                                                        "
                                                                    >
                                                                        {{
                                                                            formatValue(
                                                                                message.value
                                                                            )
                                                                        }}
                                                                    </summary>
                                                                    @if (
                                                                        open_values().has(
                                                                            message.direction +
                                                                                '|' +
                                                                                message.id
                                                                        )
                                                                    ) {
                                                                        <pre
                                                                            class="mt-2 max-h-64 overflow-auto break-all whitespace-pre-wrap"
                                                                            >{{
                                                                                formatValue(
                                                                                    message.value,
                                                                                    true
                                                                                )
                                                                            }}</pre
                                                                        >
                                                                    }
                                                                </details>
                                                            </div>
                                                        }
                                                    }
                                                    @if (!command.receive) {
                                                        <p
                                                            class="mt-2 opacity-60"
                                                        >
                                                            Waiting for a
                                                            response...
                                                        </p>
                                                    }
                                                </article>
                                            }
                                        }
                                    }
                                }
                            }
                        </section>
                    } @empty {
                        <div class="space-y-2 p-6 text-center text-sm">
                            <p class="font-medium">
                                {{
                                    filter().trim()
                                        ? 'No matching results'
                                        : tab() === 'bindings'
                                          ? 'No bindings observed yet'
                                          : 'No commands observed yet'
                                }}
                            </p>
                            <p class="opacity-60">
                                {{
                                    filter().trim()
                                        ? 'Try a different name or value, or clear the search.'
                                        : 'Use the app to see driver activity here.'
                                }}
                            </p>
                        </div>
                    }
                </div>

                <footer
                    class="border-base-300 bg-base-100 border-t p-2 text-xs opacity-60"
                >
                    <div role="status" class="mb-1 font-medium">
                        {{ copy_status() }}
                    </div>
                    Ctrl + Alt + Shift + B to toggle. Overrides stay active when
                    this panel is closed.
                    @if (tab() === 'executes') {
                        Only the latest 250 messages are kept.
                    }
                </footer>
            </aside>
        }
    `, imports: [FormsModule, IconComponent, TooltipDirective], styles: ["/* angular:styles/component:css;5d0b210cb25b102820db6b056b35d022a45d085319bfcc4988ce14de3d988d31;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/binding-debug-panel.component.ts */\nbutton:not(:disabled) {\n  cursor: pointer;\n}\nbutton:not(:disabled):hover {\n  background-image: linear-gradient(#8080801f, #8080801f);\n}\nbutton:not(:disabled):active {\n  background-image: linear-gradient(#8080803d, #8080803d);\n}\nbutton:focus-visible,\nsummary:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: -2px;\n}\n/*# sourceMappingURL=binding-debug-panel.component.css.map */\n"] }]
  }], () => [], { show: [{ type: Input, args: [{ isSignal: true, alias: "show", required: false }] }, { type: Output, args: ["showChange"] }], hotkeysEnabled: [{ type: Input, args: [{ isSignal: true, alias: "hotkeysEnabled", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BindingDebugPanelComponent, { className: "BindingDebugPanelComponent", filePath: "libs/components/src/lib/binding-debug-panel.component.ts", lineNumber: 867 });
})();
export {
  BindingDebugPanelComponent,
  pairExecuteMessages
};
//# debugId=6506e351-a3ae-5f77-b4ec-9b3c2dc9c34d
//# sourceMappingURL=binding-debug-panel.component-GL3BAEVL.js.map
