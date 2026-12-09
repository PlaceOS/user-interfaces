import {
  InlineNoteComponent
} from "./chunk-SBCE6KTI.js";
import {
  showMetadata
} from "./chunk-BC32KTSL.js";
import {
  errorText
} from "./chunk-MRGV4QEW.js";
import {
  AutocompleteComponent,
  AutocompleteTriggerDirective
} from "./chunk-JMXUJKZO.js";
import "./chunk-TZRX5OZX.js";
import {
  toObservable,
  toSignal
} from "./chunk-DFI7CCBB.js";
import {
  OptionComponent
} from "./chunk-MSXWWK2G.js";
import {
  SpinnerComponent
} from "./chunk-KFAHLVVZ.js";
import {
  DialogCloseDirective
} from "./chunk-3V7EGADD.js";
import {
  TooltipDirective
} from "./chunk-LDJTIXIN.js";
import "./chunk-UKQAWTIK.js";
import "./chunk-GTFL6VP5.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-PZM2WO5O.js";
import "./chunk-2DIYX3FC.js";
import {
  FormFieldComponent
} from "./chunk-EOWZBTTW.js";
import "./chunk-YPZNBDJN.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-R6QLUW6U.js";
import "./chunk-ZP4PDETX.js";
import "./chunk-ERJG5GDK.js";
import "./chunk-BRPEFU7W.js";
import "./chunk-EN64JYEA.js";
import "./chunk-2FRZBXOH.js";
import {
  TranslatePipe
} from "./chunk-2FY6FIW2.js";
import {
  IconComponent
} from "./chunk-4EA2F2YM.js";
import "./chunk-QCSWRICZ.js";
import {
  OrganisationService,
  isJsonRecord,
  toJsonValue
} from "./chunk-6XO5YIE2.js";
import {
  i18n,
  metadata_exports,
  modules_exports,
  orThrow,
  systems_exports
} from "./chunk-J2RLNL3F.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-BQKC2AJI.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-4EK3HSDQ.js";
import {
  Component,
  computed,
  debounceTime,
  from,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-7KSRY6IT.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/zone-manager/system-bindings-modal.component.ts
var _forTrack0 = ($index, $item) => $item.id + $item.mod;
function SystemBindingsModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 4);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon", 6);
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 17);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 24);
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const name_r6 = ctx;
    \u0275\u0275property("title", name_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(name_r6);
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 19);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3, "warning");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.BINDINGS_NOT_FOUND"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.BINDINGS_NOT_FOUND"));
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const result_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", result_r7.mod, " ");
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 23)(1, "div", 25)(2, "div");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 26);
    \u0275\u0275text(5);
    \u0275\u0275conditionalCreate(6, SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_For_1_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const result_r7 = ctx.$implicit;
    \u0275\u0275property("value", result_r7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", result_r7.name || result_r7.id, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", result_r7.id, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(result_r7.mod ? 6 : -1);
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("disabled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "APP.CONCIERGE.BINDINGS_SEARCH_EMPTY"), " ");
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_For_1_Template, 7, 4, "app-option", 23, _forTrack0);
    \u0275\u0275conditionalCreate(2, SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_Conditional_2_Template, 3, 4, "app-option", 24);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r3.results().list);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r3.results().list.length && ctx_r3.results().text ? 2 : -1);
  }
}
function SystemBindingsModalComponent_Conditional_7_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "app-form-field", 12)(2, "input", 13);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("ngModelChange", function SystemBindingsModalComponent_Conditional_7_For_5_Template_input_ngModelChange_2_listener($event) {
      const \u0275$index_24_r3 = \u0275\u0275restoreView(_r2).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.updateRow(\u0275$index_24_r3, { key: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-form-field", 14)(6, "icon", 15);
    \u0275\u0275text(7, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 16);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("ngModelChange", function SystemBindingsModalComponent_Conditional_7_For_5_Template_input_ngModelChange_8_listener($event) {
      const \u0275$index_24_r3 = \u0275\u0275restoreView(_r2).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onSystemInput(\u0275$index_24_r3, $event));
    })("change", function SystemBindingsModalComponent_Conditional_7_For_5_Template_input_change_8_listener() {
      const row_r5 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.lookupNames([row_r5.id]));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275conditionalCreate(11, SystemBindingsModalComponent_Conditional_7_For_5_Conditional_11_Template, 1, 1, "app-spinner", 17)(12, SystemBindingsModalComponent_Conditional_7_For_5_Conditional_12_Template, 2, 2, "span", 18)(13, SystemBindingsModalComponent_Conditional_7_For_5_Conditional_13_Template, 4, 6, "icon", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "app-autocomplete", 20, 0);
    \u0275\u0275listener("optionSelected", function SystemBindingsModalComponent_Conditional_7_For_5_Template_app_autocomplete_optionSelected_14_listener($event) {
      const \u0275$index_24_r3 = \u0275\u0275restoreView(_r2).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.pick(\u0275$index_24_r3, $event.value));
    });
    \u0275\u0275conditionalCreate(16, SystemBindingsModalComponent_Conditional_7_For_5_Conditional_16_Template, 3, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "app-form-field", 12)(18, "input", 21);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275listener("ngModelChange", function SystemBindingsModalComponent_Conditional_7_For_5_Template_input_ngModelChange_18_listener($event) {
      const \u0275$index_24_r3 = \u0275\u0275restoreView(_r2).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.updateRow(\u0275$index_24_r3, { mod: $event }));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 22);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275listener("click", function SystemBindingsModalComponent_Conditional_7_For_5_Template_button_click_21_listener() {
      const \u0275$index_24_r3 = \u0275\u0275restoreView(_r2).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removeRow(\u0275$index_24_r3));
    });
    \u0275\u0275elementStart(24, "icon", 6);
    \u0275\u0275text(25, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_24_0;
    const row_r5 = ctx.$implicit;
    const \u0275$index_24_r3 = ctx.$index;
    const auto_r8 = \u0275\u0275reference(15);
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("font-medium", row_r5.known);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(3, 18, "APP.CONCIERGE.BINDINGS_NAME"))("readonly", row_r5.known)("ngModel", row_r5.key);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 20, "APP.CONCIERGE.BINDINGS_NAME"));
    \u0275\u0275control();
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 22, "APP.CONCIERGE.BINDINGS_SYSTEM_SEARCH"))("ngModel", row_r5.id)("appAutocomplete", auto_r8);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 24, "APP.CONCIERGE.BINDINGS_SYSTEM"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.search().index === \u0275$index_24_r3 && ctx_r3.searching() ? 11 : (tmp_24_0 = ctx_r3.names()[row_r5.id.trim()]) ? 12 : ctx_r3.names()[row_r5.id.trim()] === null ? 13 : -1, tmp_24_0);
    \u0275\u0275advance(3);
    \u0275\u0275property("displayWith", ctx_r3.resultId);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.search().index === \u0275$index_24_r3 && ctx_r3.results().index === \u0275$index_24_r3 && ctx_r3.results().text === row_r5.id.trim() ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r3.moduleHint(row_r5.key) || \u0275\u0275pipeBind1(19, 26, "APP.CONCIERGE.BINDINGS_MODULE"))("ngModel", row_r5.mod);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(20, 28, "APP.CONCIERGE.BINDINGS_MODULE"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(22, 30, "APP.CONCIERGE.BINDINGS_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(23, 32, "APP.CONCIERGE.BINDINGS_REMOVE"));
  }
}
function SystemBindingsModalComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 7)(1, "app-inline-note");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, SystemBindingsModalComponent_Conditional_7_For_5_Template, 26, 34, "div", 8, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(6, "button", 9);
    \u0275\u0275listener("click", function SystemBindingsModalComponent_Conditional_7_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addRow());
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "footer", 10)(10, "button", 11);
    \u0275\u0275listener("click", function SystemBindingsModalComponent_Conditional_7_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.save());
    });
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "APP.CONCIERGE.BINDINGS_INFO"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.rows());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 5, "APP.CONCIERGE.BINDINGS_ADD"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 7, "COMMON.SAVE"), " ");
  }
}
function SystemBindingsModalComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 5);
    \u0275\u0275element(1, "app-spinner", 27);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 48);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.loading());
  }
}
var BINDINGS_METADATA = "bindings";
var SEARCH_LIMIT = 10;
var SEARCH_MIN_LENGTH = 2;
var KNOWN_BINDINGS = [
  { key: "approvals", module_hint: "RoomBookingApproval" },
  { key: "area_management", module_hint: "AreaManagement" },
  { key: "catering", module_hint: "Catering" },
  { key: "chat_room", module_hint: "" },
  { key: "contact_tracing", module_hint: "" },
  { key: "desks", module_hint: "DeskControl" },
  // Explore reads `system_id`, `module` and `priority` from the binding
  {
    key: "location_services",
    module_hint: "LocationServices",
    id_field: "system_id",
    defaults: { module: "LocationServices", priority: [] }
  },
  { key: "lockers", module_hint: "Lockers / LockerLocations" },
  // Workplace reads `{ sys, module, index }`
  {
    key: "occupancy",
    module_hint: "",
    id_field: "sys",
    defaults: {},
    module_required: true
  },
  { key: "payments", module_hint: "Payments" },
  { key: "remote_debug", module_hint: "RemoteDebug" },
  { key: "smtp", module_hint: "Mailer" },
  { key: "visitor_access", module_hint: "VisitorAccess" }
];
var ID_FIELDS = ["id", "system_id", "sys"];
var MODULE_FIELDS = ["mod", "module"];
var MAX_NAME_LOOKUPS = 50;
function knownBinding(key) {
  return KNOWN_BINDINGS.find((item) => item.key === key);
}
function bindingRows(details) {
  const stored = isJsonRecord(details) ? details : {};
  const rows = Object.entries(stored).map(([key, value]) => __spreadProps(__spreadValues({
    key
  }, bindingTarget(value)), {
    stored: value,
    known: !!knownBinding(key)
  }));
  for (const { key } of KNOWN_BINDINGS) {
    if (key in stored)
      continue;
    rows.push({ key, id: "", mod: "", stored: null, known: true });
  }
  return rows.sort((a, b) => a.key.localeCompare(b.key));
}
function bindingTarget(value) {
  const text = (item) => typeof item === "string" ? item : "";
  if (!isJsonRecord(value))
    return { id: text(value), mod: "" };
  const first = (fields) => fields.map((field) => text(value[field])).find(Boolean) ?? "";
  return { id: first(ID_FIELDS), mod: first(MODULE_FIELDS) };
}
function bindingValue(row, id, mod) {
  const known = knownBinding(row.key);
  const raw = isJsonRecord(row.stored) ? row.stored : null;
  if (!raw && !mod && !known?.defaults)
    return id;
  const _a = known?.defaults ?? {}, { module: default_module } = _a, needed = __objRest(_a, ["module"]);
  const value = __spreadValues(__spreadValues({}, needed), raw);
  const reader_id = known?.defaults ? [known.id_field ?? "id"] : [];
  const reader_mod = known?.defaults ? ["module"] : [];
  const id_fields = fieldsToSet(value, ID_FIELDS, reader_id, "id");
  for (const field of id_fields)
    value[field] = id;
  const mod_fields = fieldsToSet(value, MODULE_FIELDS, reader_mod, "module");
  for (const field of MODULE_FIELDS)
    delete value[field];
  const module = mod || default_module;
  if (typeof module === "string" && module) {
    for (const field of mod_fields)
      value[field] = module;
  }
  return value;
}
function fieldsToSet(value, aliases, reader, fallback) {
  const fields = /* @__PURE__ */ new Set([
    ...aliases.filter((field) => field in value),
    ...reader
  ]);
  return fields.size ? [...fields] : [fallback];
}
function bindingDetails(rows) {
  const details = {};
  for (const row of rows) {
    const key = row.key.trim();
    const id = row.id.trim();
    const mod = row.mod.trim();
    const initial = bindingTarget(row.stored);
    const unchanged = row.id === initial.id && row.mod === initial.mod;
    if (row.stored !== null && unchanged) {
      if (!key || key in details)
        return null;
      details[key] = row.stored;
      continue;
    }
    if (!id && !mod)
      continue;
    if (!key || !id || key in details)
      return null;
    if (!mod && knownBinding(key)?.module_required)
      return null;
    details[key] = bindingValue(row, id, mod);
  }
  return details;
}
async function systemNames(ids) {
  const names = {};
  await Promise.all(ids.slice(0, MAX_NAME_LOOKUPS).map((id) => systems_exports.show({ sys_id: id }).then(orThrow).then((sys) => names[id] = sys.display_name || sys.name || id).catch((e) => {
    if (e?.status === 404)
      names[id] = null;
  })));
  return names;
}
async function searchSystems(text) {
  const [system_list, module_list] = await Promise.all([
    systems_exports.query({ q: text, limit: SEARCH_LIMIT }).then(orThrow).catch(() => []),
    modules_exports.query({ q: text, limit: SEARCH_LIMIT }).then(orThrow).catch(() => [])
  ]);
  const systemResult = (sys, mod = "") => ({
    id: sys.id ?? "",
    name: sys.display_name || sys.name || "",
    mod
  });
  const module_results = await Promise.all(module_list.map(async (item) => {
    const mod = item.custom_name || item.name || "";
    if (item.control_system_id) {
      const name = item.control_system?.name || "";
      return [{ id: item.control_system_id, name, mod }];
    }
    if (!item.id)
      return [];
    const list = await systems_exports.query({ module_id: item.id, limit: SEARCH_LIMIT }).then(orThrow).catch(() => []);
    return list.map((sys) => systemResult(sys, mod));
  }));
  const seen = /* @__PURE__ */ new Set();
  return [
    ...system_list.map((sys) => systemResult(sys)),
    ...module_results.flat()
  ].filter((result) => {
    const key = `${result.id}|${result.mod}`;
    if (!result.id || seen.has(key))
      return false;
    seen.add(key);
    return true;
  });
}
var SystemBindingsModalComponent = class _SystemBindingsModalComponent {
  constructor() {
    this._org = inject(OrganisationService);
    this._dialog_ref = inject(DialogRef);
    this.zone = inject(DIALOG_DATA);
    this.loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rows = signal(
      [],
      ...ngDevMode ? [{ debugName: "rows" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.names = signal(
      {},
      ...ngDevMode ? [{ debugName: "names" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._description = "";
    this.search = signal(
      { index: -1, text: "" },
      ...ngDevMode ? [{ debugName: "search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.results = toSignal(toObservable(this.search).pipe(debounceTime(300), switchMap(({ index, text }) => text.length < SEARCH_MIN_LENGTH ? of({ index, text: "", list: [] }) : from(searchSystems(text)).pipe(map((list) => ({ index, text, list }))))), {
      initialValue: {
        index: -1,
        text: "",
        list: []
      }
    });
    this.searching = computed(
      () => {
        const { index, text } = this.search();
        const results = this.results();
        return text.length >= SEARCH_MIN_LENGTH && (results.index !== index || results.text !== text);
      },
      ...ngDevMode ? [{ debugName: "searching" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resultId = (result) => result.id;
    this.moduleHint = (key) => knownBinding(key)?.module_hint ?? "";
  }
  async ngOnInit() {
    this.loading.set(i18n("APP.CONCIERGE.BINDINGS_LOADING"));
    try {
      const stored = await showMetadata(this.zone.id, BINDINGS_METADATA);
      this._description = stored.description || "";
      this.rows.set(bindingRows(stored.details));
      this.lookupNames(this.rows().map((row) => row.id));
    } catch (e) {
      notifyError(i18n("APP.CONCIERGE.BINDINGS_LOAD_ERROR", {
        error: errorText(e)
      }));
      this._dialog_ref.close();
    } finally {
      this.loading.set("");
    }
  }
  addRow() {
    this.rows.update((rows) => [
      ...rows,
      { key: "", id: "", mod: "", stored: null, known: false }
    ]);
  }
  /** Remove a binding. A known binding stays in the list without a value */
  removeRow(index) {
    this.search.set({ index: -1, text: "" });
    this.rows.update((rows) => rows.flatMap((row, i) => {
      if (i !== index)
        return [row];
      if (!row.known)
        return [];
      return [__spreadProps(__spreadValues({}, row), { id: "", mod: "", stored: null })];
    }));
  }
  /** Load the names of the systems `ids` that are not loaded yet */
  async lookupNames(ids) {
    const loaded = this.names();
    const missing = [
      ...new Set(ids.map((id) => id.trim()).filter(Boolean))
    ].filter((id) => !(id in loaded));
    if (!missing.length)
      return;
    const names = await systemNames(missing);
    this.names.update((current) => __spreadValues(__spreadValues({}, current), names));
  }
  updateRow(index, change) {
    this.rows.update((rows) => rows.map((row, i) => i === index ? __spreadValues(__spreadValues({}, row), change) : row));
  }
  /** Keep the typed text as the system ID and search with it */
  onSystemInput(index, text) {
    this.updateRow(index, { id: text });
    this.search.set({ index, text: text.trim() });
  }
  /** Use the system of a search result, and its module for a module match */
  pick(index, result) {
    this.search.set({ index: -1, text: "" });
    const row = this.rows()[index];
    this.updateRow(index, {
      id: result.id,
      mod: result.mod || row?.mod || ""
    });
    if (result.name) {
      this.names.update((names) => __spreadProps(__spreadValues({}, names), {
        [result.id]: result.name
      }));
    }
  }
  async save() {
    const details = bindingDetails(this.rows());
    if (!details) {
      notifyError(i18n("APP.CONCIERGE.BINDINGS_INVALID"));
      return;
    }
    this.loading.set(i18n("APP.CONCIERGE.BINDINGS_SAVING"));
    try {
      await metadata_exports.update({
        id: this.zone.id,
        body: {
          name: BINDINGS_METADATA,
          details: toJsonValue(details),
          description: this._description
        }
      }).then(orThrow);
      this._applyBindings(details);
      notifySuccess(i18n("APP.CONCIERGE.BINDINGS_SAVED"));
      this._dialog_ref.close();
    } catch (e) {
      notifyError(i18n("APP.CONCIERGE.BINDINGS_SAVE_ERROR", {
        error: errorText(e)
      }));
    } finally {
      this.loading.set("");
    }
  }
  /** Use the saved bindings in this app without a reload */
  _applyBindings(details) {
    const zone = this._org.organisation?.id === this.zone.id ? this._org.organisation : this._org.find(this.zone.id);
    if (!zone)
      return;
    zone.bindings = details;
  }
  static {
    this.\u0275fac = function SystemBindingsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SystemBindingsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SystemBindingsModalComponent, selectors: [["system-bindings-modal"]], decls: 9, vars: 6, consts: [["auto", "appAutocomplete"], [1, "bg-base-200", "m-2", "flex", "h-14", "w-[calc(100%-1rem)]", "items-center", "justify-between", "rounded-sm", "border-none", "px-4", "py-2"], [1, "flex", "items-center", "text-xl", "font-medium"], [1, "bg-base-300", "ml-2", "rounded-sm", "px-2", "py-1", "font-mono", "text-xs"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-2", "p-32"], [1, "text-2xl"], [1, "flex", "max-h-[65vh]", "w-3xl", "max-w-[90vw]", "flex-col", "gap-2", "overflow-auto", "px-4"], [1, "flex", "w-full", "items-center", "gap-2"], ["btn", "", "ripple", "", 1, "inverse", "w-full", 3, "click"], [1, "border-base-200", "mt-2", "flex", "justify-end", "border-t", "px-4", "py-2"], ["btn", "", "ripple", "", 1, "w-32", 3, "click"], [1, "no-subscript", "w-48"], [3, "ngModelChange", "placeholder", "readonly", "ngModel"], [1, "no-subscript", "flex-1"], ["prefix", "", 1, "text-2xl"], [1, "font-mono", 3, "ngModelChange", "change", "placeholder", "ngModel", "appAutocomplete"], ["suffix", "", 3, "diameter"], ["suffix", "", 1, "max-w-48", "truncate", "pr-2", "text-xs", "opacity-60", 3, "title"], ["suffix", "", 1, "text-warning", "pr-2", "text-2xl", 3, "appTooltip"], [3, "optionSelected", "displayWith"], [1, "font-mono", 3, "ngModelChange", "placeholder", "ngModel"], ["icon", "", "ripple", "", 1, "text-error", 3, "click", "appTooltip"], [3, "value"], [3, "disabled"], [1, "leading-tight"], [1, "font-mono", "text-[0.625rem]", "opacity-70"], [3, "diameter"]], template: function SystemBindingsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "h3", 2);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementStart(4, "span", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, SystemBindingsModalComponent_Conditional_6_Template, 4, 3, "button", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, SystemBindingsModalComponent_Conditional_7_Template, 13, 9)(8, SystemBindingsModalComponent_Conditional_8_Template, 4, 2, "main", 5);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "APP.CONCIERGE.BINDINGS_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.zone.display_name || ctx.zone.name, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 7 : 8);
      }
    }, dependencies: [
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      DialogCloseDirective,
      FormFieldComponent,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      IconComponent,
      InlineNoteComponent,
      OptionComponent,
      SpinnerComponent,
      TooltipDirective,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SystemBindingsModalComponent, [{
    type: Component,
    args: [{
      selector: "system-bindings-modal",
      template: `
        <header
            class="bg-base-200 m-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm border-none px-4 py-2"
        >
            <h3 class="flex items-center text-xl font-medium">
                {{ 'APP.CONCIERGE.BINDINGS_HEADER' | translate }}
                <span
                    class="bg-base-300 ml-2 rounded-sm px-2 py-1 font-mono text-xs"
                >
                    {{ zone.display_name || zone.name }}
                </span>
            </h3>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon class="text-2xl">close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main
                class="flex max-h-[65vh] w-3xl max-w-[90vw] flex-col gap-2 overflow-auto px-4"
            >
                <app-inline-note>
                    {{ 'APP.CONCIERGE.BINDINGS_INFO' | translate }}
                </app-inline-note>
                @for (row of rows(); track $index; let i = $index) {
                    <div class="flex w-full items-center gap-2">
                        <app-form-field class="no-subscript w-48">
                            <input
                                [attr.aria-label]="
                                    'APP.CONCIERGE.BINDINGS_NAME' | translate
                                "
                                [placeholder]="
                                    'APP.CONCIERGE.BINDINGS_NAME' | translate
                                "
                                [readonly]="row.known"
                                [class.font-medium]="row.known"
                                [ngModel]="row.key"
                                (ngModelChange)="updateRow(i, { key: $event })"
                            />
                        </app-form-field>
                        <app-form-field class="no-subscript flex-1">
                            <icon prefix class="text-2xl">search</icon>
                            <input
                                class="font-mono"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.BINDINGS_SYSTEM' | translate
                                "
                                [placeholder]="
                                    'APP.CONCIERGE.BINDINGS_SYSTEM_SEARCH'
                                        | translate
                                "
                                [ngModel]="row.id"
                                (ngModelChange)="onSystemInput(i, $event)"
                                (change)="lookupNames([row.id])"
                                [appAutocomplete]="auto"
                            />
                            @if (search().index === i && searching()) {
                                <app-spinner suffix [diameter]="24" />
                            } @else if (names()[row.id.trim()]; as name) {
                                <span
                                    suffix
                                    class="max-w-48 truncate pr-2 text-xs opacity-60"
                                    [title]="name"
                                    >{{ name }}</span
                                >
                            } @else if (names()[row.id.trim()] === null) {
                                <icon
                                    suffix
                                    class="text-warning pr-2 text-2xl"
                                    [appTooltip]="
                                        'APP.CONCIERGE.BINDINGS_NOT_FOUND'
                                            | translate
                                    "
                                    [attr.aria-label]="
                                        'APP.CONCIERGE.BINDINGS_NOT_FOUND'
                                            | translate
                                    "
                                    >warning</icon
                                >
                            }
                        </app-form-field>
                        <app-autocomplete
                            #auto="appAutocomplete"
                            [displayWith]="resultId"
                            (optionSelected)="pick(i, $event.value)"
                        >
                            @if (
                                search().index === i &&
                                results().index === i &&
                                results().text === row.id.trim()
                            ) {
                                @for (
                                    result of results().list;
                                    track result.id + result.mod
                                ) {
                                    <app-option [value]="result">
                                        <div class="leading-tight">
                                            <div>
                                                {{ result.name || result.id }}
                                            </div>
                                            <div
                                                class="font-mono text-[0.625rem] opacity-70"
                                            >
                                                {{ result.id }}
                                                @if (result.mod) {
                                                    \xB7 {{ result.mod }}
                                                }
                                            </div>
                                        </div>
                                    </app-option>
                                }
                                @if (!results().list.length && results().text) {
                                    <app-option [disabled]="true">
                                        {{
                                            'APP.CONCIERGE.BINDINGS_SEARCH_EMPTY'
                                                | translate
                                        }}
                                    </app-option>
                                }
                            }
                        </app-autocomplete>
                        <app-form-field class="no-subscript w-48">
                            <input
                                class="font-mono"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.BINDINGS_MODULE' | translate
                                "
                                [placeholder]="
                                    moduleHint(row.key) ||
                                    ('APP.CONCIERGE.BINDINGS_MODULE'
                                        | translate)
                                "
                                [ngModel]="row.mod"
                                (ngModelChange)="updateRow(i, { mod: $event })"
                            />
                        </app-form-field>
                        <button
                            icon
                            ripple
                            class="text-error"
                            [appTooltip]="
                                'APP.CONCIERGE.BINDINGS_REMOVE' | translate
                            "
                            [attr.aria-label]="
                                'APP.CONCIERGE.BINDINGS_REMOVE' | translate
                            "
                            (click)="removeRow(i)"
                        >
                            <icon class="text-2xl">delete</icon>
                        </button>
                    </div>
                }
                <button btn ripple class="inverse w-full" (click)="addRow()">
                    {{ 'APP.CONCIERGE.BINDINGS_ADD' | translate }}
                </button>
            </main>
            <footer
                class="border-base-200 mt-2 flex justify-end border-t px-4 py-2"
            >
                <button btn ripple class="w-32" (click)="save()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        } @else {
            <main
                class="flex flex-col items-center justify-center space-y-2 p-32"
            >
                <app-spinner [diameter]="48" />
                <p>{{ loading() }}</p>
            </main>
        }
    `,
      imports: [
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        DialogCloseDirective,
        FormFieldComponent,
        FormsModule,
        IconComponent,
        InlineNoteComponent,
        OptionComponent,
        SpinnerComponent,
        TooltipDirective,
        TranslatePipe
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SystemBindingsModalComponent, { className: "SystemBindingsModalComponent", filePath: "apps/concierge/src/app/zone-manager/system-bindings-modal.component.ts", lineNumber: 506 });
})();
export {
  BINDINGS_METADATA,
  KNOWN_BINDINGS,
  SystemBindingsModalComponent,
  bindingDetails,
  bindingRows,
  knownBinding,
  searchSystems,
  systemNames
};
//# debugId=93829a11-9a8e-5a42-a863-571c2c0d2078
//# sourceMappingURL=system-bindings-modal.component-7WZE34HL.js.map
