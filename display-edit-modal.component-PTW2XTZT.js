import {
  VideoWallLayoutComponent
} from "./chunk-BYFNM7CH.js";
import {
  ZoneSelectTreeComponent
} from "./chunk-T77KULPO.js";
import {
  isVideoWall,
  videoWallDisplayCount
} from "./chunk-WRJCFM2M.js";
import {
  FullscreenModalShellComponent
} from "./chunk-XDDOMOR2.js";
import {
  SelectComponent,
  SelectTriggerDirective
} from "./chunk-B2Z3ZGXB.js";
import {
  OptionComponent
} from "./chunk-2STEBBTZ.js";
import "./chunk-ZGHDVEYZ.js";
import {
  LoadErrorComponent
} from "./chunk-U5JCJJPN.js";
import {
  FormFieldComponent
} from "./chunk-3SGH3FY2.js";
import {
  PagedSearch,
  byDisplayName
} from "./chunk-QIVTNG6H.js";
import {
  signageZone
} from "./chunk-IWXUBAJP.js";
import "./chunk-XW4KYBAY.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-HI22NT2X.js";
import "./chunk-45ZLNGQB.js";
import {
  TranslatePipe
} from "./chunk-JFAV7RBD.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-BI5DQZ6H.js";
import "./chunk-GPAU5KPE.js";
import "./chunk-MFZODCF3.js";
import "./chunk-IFYNPNJK.js";
import "./chunk-3DR3G2UD.js";
import "./chunk-VXSE7T3N.js";
import {
  FormField,
  form,
  required,
  submit,
  validate
} from "./chunk-Z4Q54TWZ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-RQXZIDM6.js";
import "./chunk-ASF7YSAQ.js";
import {
  i18n
} from "./chunk-DPZK3TSQ.js";
import {
  IconComponent
} from "./chunk-E3VFKPL4.js";
import {
  notifyError
} from "./chunk-K32YRTJR.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-CLJ7BHKV.js";
import {
  Component,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  linkedSignal,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵariaProperty,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AJK4Y3T6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/displays/display-edit-modal.component.ts
var _c0 = () => ({ standalone: true });
var _c1 = (a0) => ({ count: a0 });
var _c2 = (a0, a1) => ({ position: a0, count: a1 });
var _c3 = (a0) => ({ name: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function DisplayEditModalComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "video-wall-layout", 34);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const wall_r4 = ctx;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("layout", wall_r4.sign_layout)("index", ctx_r4.model().sign_sync_index)("size", 20);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.zoneName(wall_r4), " ");
  }
}
function DisplayEditModalComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r4.model().sign_sync_zone_id, " ");
  }
}
function DisplayEditModalComponent_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "SIGNAGE_MANAGER.VIDEO_WALL_NONE"), " ");
  }
}
function DisplayEditModalComponent_For_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 28)(1, "span", 23);
    \u0275\u0275element(2, "video-wall-layout", 35);
    \u0275\u0275elementStart(3, "span", 36);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 37);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const wall_r6 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("value", wall_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("layout", wall_r6.sign_layout)("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r4.zoneName(wall_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 5, "SIGNAGE_MANAGER.VIDEO_WALL_DISPLAY_COUNT", \u0275\u0275pureFunction1(8, _c1, ctx_r4.displayCount(wall_r6))));
  }
}
function DisplayEditModalComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "COMMON.LOADING"));
  }
}
function DisplayEditModalComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "COMMON.LOAD_ERROR"));
  }
}
function DisplayEditModalComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "SIGNAGE_MANAGER.VIDEO_WALL_EMPTY"));
  }
}
function DisplayEditModalComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "load-error", 38);
    \u0275\u0275listener("retry", function DisplayEditModalComponent_Conditional_81_Template_load_error_retry_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.wall_list.retry());
    });
    \u0275\u0275elementEnd();
  }
}
function DisplayEditModalComponent_Conditional_82_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wall_r9 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "SIGNAGE_MANAGER.VIDEO_WALL_POSITION_INVALID", \u0275\u0275pureFunction1(4, _c1, ctx_r4.displayCount(wall_r9))), " ");
  }
}
function DisplayEditModalComponent_Conditional_82_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wall_r9 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "SIGNAGE_MANAGER.VIDEO_WALL_POSITION", \u0275\u0275pureFunction2(4, _c2, ctx_r4.model().sign_sync_index + 1, ctx_r4.displayCount(wall_r9))), " ");
  }
}
function DisplayEditModalComponent_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "span", 39);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "video-wall-layout", 40);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("indexChange", function DisplayEditModalComponent_Conditional_82_Template_video_wall_layout_indexChange_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.setWallIndex($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DisplayEditModalComponent_Conditional_82_Conditional_6_Template, 3, 6, "div", 41)(7, DisplayEditModalComponent_Conditional_82_Conditional_7_Template, 3, 7, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "SIGNAGE_MANAGER.VIDEO_WALL_PICK_POSITION"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("layout", ctx.sign_layout)("index", ctx_r4.model().sign_sync_index)("size", 280)("label", \u0275\u0275pipeBind1(5, 8, "SIGNAGE_MANAGER.VIDEO_WALL_PICK_POSITION"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r4.index_invalid() ? 6 : 7);
  }
}
function DisplayEditModalComponent_Conditional_90_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 43)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 44);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("click", function DisplayEditModalComponent_Conditional_90_For_2_Template_button_click_3_listener() {
      const zone_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.removeZone(zone_r11.id));
    });
    \u0275\u0275elementStart(5, "icon");
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const zone_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(zone_r11.display_name || zone_r11.name || zone_r11.id);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(4, 2, "SIGNAGE_MANAGER.REMOVE_DISPLAY_ZONE", \u0275\u0275pureFunction1(5, _c3, zone_r11.display_name || zone_r11.name || zone_r11.id)));
  }
}
function DisplayEditModalComponent_Conditional_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275repeaterCreate(1, DisplayEditModalComponent_Conditional_90_For_2_Template, 7, 7, "div", 43, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.selected_zones());
  }
}
var DisplayEditModalComponent = class _DisplayEditModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this._injector = inject(Injector);
    this._selected_zone_items = signal(
      [],
      ...ngDevMode ? [{ debugName: "_selected_zone_items" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._requested_zone_ids = /* @__PURE__ */ new Set();
    this.display = this._data.display;
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.roots = this._data.roots;
    this.selected_zone = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "selected_zone" } : (
      /* istanbul ignore next */
      {}
    )), {
      source: this.roots,
      computation: (roots, previous) => previous?.value || roots[0] || null
    }));
    this.zone_list = new PagedSearch((search, signal2) => {
      const parent_id = this.selected_zone()?.id;
      return search.trim() ? this._data.query_zones(search, parent_id || "", { signal: signal2 }) : null;
    }, byDisplayName);
    this.loadChildren = this._data.load_children;
    this.model = signal(
      {
        name: this.display.name || "",
        display_name: this.display.display_name || "",
        description: this.display.description || "",
        orientation: this.display.orientation || "unspecified",
        zones: this.display.id ? [...this.display.zones] : [...this._data.default_zone_ids],
        sign_sync_zone_id: this.display.sign_sync_zone_id || "",
        sign_sync_index: this.display.sign_sync_index || 0
      },
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wall_list = new PagedSearch((search, signal2) => this._data.query_video_walls(search, { signal: signal2 }), byDisplayName, 200);
    this._wall = signal(
      null,
      ...ngDevMode ? [{ debugName: "_wall" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._wall_id = this.display.sign_sync_zone_id || "";
    this.selected_wall = computed(
      () => {
        const zone_id = this.model().sign_sync_zone_id;
        if (!zone_id)
          return null;
        return this.wall_list.items().find(({ id }) => id === zone_id) || (this._wall()?.id === zone_id ? this._wall() : null);
      },
      ...ngDevMode ? [{ debugName: "selected_wall" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wall_options = computed(
      () => {
        const walls = this.wall_list.items().filter(isVideoWall);
        const selected = this.selected_wall();
        return selected && !walls.some(({ id }) => id === selected.id) ? [selected, ...walls] : walls;
      },
      ...ngDevMode ? [{ debugName: "wall_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.index_invalid = computed(
      () => {
        const wall = this.selected_wall();
        const index = this.model().sign_sync_index;
        return !!wall && (index < 0 || index >= videoWallDisplayCount(wall.sign_layout));
      },
      ...ngDevMode ? [{ debugName: "index_invalid" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = form(this.model, (path) => {
      required(path.name);
      validate(path.sign_sync_index, () => this.index_invalid() ? { kind: "video_wall_position" } : null);
    });
    this.selected_zones = computed(
      () => {
        const selected_zone_ids = this.model().zones;
        const zones = new Map([...this._data.zones(), ...this._selected_zone_items()].map((zone) => [zone.id, zone]));
        return selected_zone_ids.map((zone_id) => zones.get(zone_id) || signageZone({ id: zone_id }));
      },
      ...ngDevMode ? [{ debugName: "selected_zones" }] : (
        /* istanbul ignore next */
        []
      )
    );
    const wall_id = this.display.sign_sync_zone_id;
    if (wall_id) {
      this._data.load_zone(wall_id).then((zone) => {
        if (zone && !this._wall())
          this._wall.set(zone);
      });
    }
    effect(() => {
      const known_ids = new Set([...this._data.zones(), ...this._selected_zone_items()].map(({ id }) => id));
      const missing_ids = this.model().zones.filter((id) => !known_ids.has(id) && !this._requested_zone_ids.has(id));
      for (const zone_id of missing_ids) {
        this._requested_zone_ids.add(zone_id);
        this._data.load_zone(zone_id).then((zone) => {
          if (!zone)
            return;
          this._selected_zone_items.update((zones) => [
            ...zones,
            zone
          ]);
        });
      }
    });
  }
  /** Add a zone and its ancestors, so playlists of a building reach the display */
  async addZone(zone) {
    this._selected_zone_items.update((zones) => [
      ...zones.filter((item) => item.id !== zone.id),
      zone
    ]);
    const zone_ids = await this._data.zone_ids(zone).catch(() => [zone.id]);
    this.model.update((model) => __spreadProps(__spreadValues({}, model), {
      zones: [.../* @__PURE__ */ new Set([...model.zones, ...zone_ids])]
    }));
  }
  zoneName(zone) {
    return zone.display_name || zone.name || zone.id;
  }
  displayCount(zone) {
    return videoWallDisplayCount(zone.sign_layout);
  }
  /** Keep the wall picked in the select. Another wall starts at position 1. */
  selectWall() {
    const zone_id = this.model().sign_sync_zone_id;
    const wall = this.wall_list.items().find(({ id }) => id === zone_id);
    if (wall)
      this._wall.set(wall);
    if (zone_id === this._wall_id)
      return;
    this._wall_id = zone_id;
    this.setWallIndex(0);
  }
  /** Id of the active option, or null when a new search removed it */
  activeWallOption(select) {
    const id = select.active_id();
    return id && select.options().some((option) => option.id === id) ? id : null;
  }
  /** Focus the wall search once the select panel renders */
  focusWallSearch(select, input) {
    afterNextRender(() => {
      if (select.opened())
        input.focus({ preventScroll: true });
    }, { injector: this._injector });
  }
  /**
   * Keep typed keys in the wall search. The keys that move through the
   * options go on to the select panel.
   */
  onWallSearchKeydown(event) {
    const navigation_keys = [
      "Escape",
      "Tab",
      "ArrowUp",
      "ArrowDown",
      "Enter"
    ];
    if (!navigation_keys.includes(event.key) || event.ctrlKey || event.metaKey) {
      event.stopPropagation();
    }
  }
  setWallIndex(index) {
    this.model.update((model) => __spreadProps(__spreadValues({}, model), { sign_sync_index: index }));
  }
  removeZone(zone_id) {
    this.model.update((model) => __spreadProps(__spreadValues({}, model), {
      zones: model.zones.filter((id) => id !== zone_id)
    }));
  }
  async saveDisplay() {
    await submit(this.form, async () => {
      this.loading.set(true);
      this._dialog_ref.disableClose = true;
      const form_value = this.model();
      const data = __spreadValues({
        name: form_value.name,
        display_name: form_value.display_name,
        description: form_value.description,
        orientation: form_value.orientation,
        signage: true,
        zones: form_value.zones,
        sign_sync_zone_id: form_value.sign_sync_zone_id || null,
        sign_sync_index: form_value.sign_sync_zone_id ? form_value.sign_sync_index : 0
      }, this.display.id ? { version: this.display.version } : {});
      try {
        const result = this.display.id ? await this._data.onEdit(this.display.id, data) : await this._data.onAdd(data);
        this._dialog_ref.disableClose = false;
        this._dialog_ref.close(result);
      } catch {
        notifyError(i18n("SIGNAGE_MANAGER.SVC_DISPLAY_SAVE_ERROR"));
      } finally {
        this.loading.set(false);
        this._dialog_ref.disableClose = false;
      }
    });
  }
  static {
    this.\u0275fac = function DisplayEditModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DisplayEditModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DisplayEditModalComponent, selectors: [["display-edit-modal"]], decls: 93, vars: 92, consts: [["wall_select", ""], ["wall_filter", ""], ["confirm_hotkey", "S", 3, "confirm", "heading", "loading"], [1, "flex", "flex-col", "gap-4"], ["for", "signage-display-name"], ["required", ""], [1, "w-full"], ["id", "signage-display-name", 3, "placeholder", "formField"], ["error", ""], ["for", "signage-display-display-name"], ["id", "signage-display-display-name", 3, "placeholder", "formField"], ["for", "signage-display-description"], ["id", "signage-display-description", 1, "min-h-24", 3, "placeholder", "formField"], ["for", "orientation"], [3, "formField", "aria-label"], ["value", "unspecified"], ["value", "landscape"], ["value", "portrait"], ["value", "square"], ["video-wall", ""], [1, "mb-1", "font-medium"], [1, "mb-3", "text-sm", "opacity-70"], [3, "openedChange", "selectionChange", "formField", "aria-label"], [1, "flex", "items-center", "gap-2"], ["select-search", ""], ["role", "combobox", "aria-expanded", "true", "aria-autocomplete", "list", 1, "w-full", "px-2", "py-1", 3, "ngModelChange", "keydown", "placeholder", "ngModel", "ngModelOptions"], ["role", "status", 1, "sr-only"], ["value", ""], [3, "value"], ["disabled", ""], [1, "mt-2", "flex", "flex-col", "items-center", "gap-2"], [1, "mb-3", "flex", "flex-wrap", "gap-2"], [1, "border-base-300", "h-80", "overflow-auto", "rounded-lg", "border", "p-2"], [3, "selectedChange", "zoneSelected", "list", "roots", "load_children", "scoped_search", "selected"], [3, "layout", "index", "size"], [3, "layout", "size"], [1, "flex-1", "truncate"], [1, "text-xs", "opacity-60"], [3, "retry"], [1, "self-start", "text-sm"], ["mode", "select", 3, "indexChange", "layout", "index", "size", "label"], ["role", "alert", 1, "text-error", "text-sm"], [1, "text-sm", "opacity-70"], [1, "bg-base-200", "flex", "items-center", "gap-1", "rounded-full", "py-1", "pr-1", "pl-3", "text-sm"], ["icon", "", "default", "", "type", "button", 1, "rounded-full", 3, "click"]], template: function DisplayEditModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "fullscreen-modal-shell", 2);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("confirm", function DisplayEditModalComponent_Template_fullscreen_modal_shell_confirm_0_listener() {
          return ctx.saveDisplay();
        });
        \u0275\u0275elementStart(3, "form", 3)(4, "div")(5, "label", 4);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275elementStart(8, "span", 5);
        \u0275\u0275text(9, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "app-form-field", 6);
        \u0275\u0275element(11, "input", 7);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(13, "div", 8);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "div")(17, "label", 9);
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "app-form-field", 6);
        \u0275\u0275element(21, "input", 10);
        \u0275\u0275pipe(22, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div")(24, "label", 11);
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "app-form-field", 6);
        \u0275\u0275element(28, "textarea", 12);
        \u0275\u0275pipe(29, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "div")(31, "label", 13);
        \u0275\u0275text(32);
        \u0275\u0275pipe(33, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "app-form-field", 6)(35, "app-select", 14);
        \u0275\u0275pipe(36, "translate");
        \u0275\u0275elementStart(37, "app-option", 15);
        \u0275\u0275text(38);
        \u0275\u0275pipe(39, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "app-option", 16);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "app-option", 17);
        \u0275\u0275text(44);
        \u0275\u0275pipe(45, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "app-option", 18);
        \u0275\u0275text(47);
        \u0275\u0275pipe(48, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(49, "section", 19)(50, "h3", 20);
        \u0275\u0275text(51);
        \u0275\u0275pipe(52, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "p", 21);
        \u0275\u0275text(54);
        \u0275\u0275pipe(55, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "app-form-field", 6)(57, "app-select", 22, 0);
        \u0275\u0275pipe(59, "translate");
        \u0275\u0275listener("openedChange", function DisplayEditModalComponent_Template_app_select_openedChange_57_listener($event) {
          \u0275\u0275restoreView(_r1);
          const wall_select_r2 = \u0275\u0275reference(58);
          const wall_filter_r3 = \u0275\u0275reference(67);
          ctx.wall_list.search.set("");
          return \u0275\u0275resetView($event && ctx.focusWallSearch(wall_select_r2, wall_filter_r3));
        })("selectionChange", function DisplayEditModalComponent_Template_app_select_selectionChange_57_listener() {
          return ctx.selectWall();
        });
        \u0275\u0275elementStart(60, "app-select-trigger")(61, "span", 23);
        \u0275\u0275conditionalCreate(62, DisplayEditModalComponent_Conditional_62_Template, 2, 4)(63, DisplayEditModalComponent_Conditional_63_Template, 1, 1)(64, DisplayEditModalComponent_Conditional_64_Template, 2, 3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(65, "div", 24)(66, "input", 25, 1);
        \u0275\u0275pipe(68, "translate");
        \u0275\u0275pipe(69, "translate");
        \u0275\u0275listener("ngModelChange", function DisplayEditModalComponent_Template_input_ngModelChange_66_listener($event) {
          return ctx.wall_list.search.set($event);
        })("keydown", function DisplayEditModalComponent_Template_input_keydown_66_listener($event) {
          return ctx.onWallSearchKeydown($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(70, "span", 26);
        \u0275\u0275text(71);
        \u0275\u0275pipe(72, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(73, "app-option", 27);
        \u0275\u0275text(74);
        \u0275\u0275pipe(75, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(76, DisplayEditModalComponent_For_77_Template, 8, 10, "app-option", 28, _forTrack0);
        \u0275\u0275conditionalCreate(78, DisplayEditModalComponent_Conditional_78_Template, 3, 3, "app-option", 29)(79, DisplayEditModalComponent_Conditional_79_Template, 3, 3, "app-option", 29)(80, DisplayEditModalComponent_Conditional_80_Template, 3, 3, "app-option", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(81, DisplayEditModalComponent_Conditional_81_Template, 1, 0, "load-error");
        \u0275\u0275conditionalCreate(82, DisplayEditModalComponent_Conditional_82_Template, 8, 10, "div", 30);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(83, "section")(84, "h3", 20);
        \u0275\u0275text(85);
        \u0275\u0275pipe(86, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(87, "p", 21);
        \u0275\u0275text(88);
        \u0275\u0275pipe(89, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(90, DisplayEditModalComponent_Conditional_90_Template, 3, 0, "div", 31);
        \u0275\u0275elementStart(91, "div", 32)(92, "zone-select-tree", 33);
        \u0275\u0275twoWayListener("selectedChange", function DisplayEditModalComponent_Template_zone_select_tree_selectedChange_92_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.selected_zone, $event) || (ctx.selected_zone = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("zoneSelected", function DisplayEditModalComponent_Template_zone_select_tree_zoneSelected_92_listener($event) {
          return ctx.addZone($event);
        });
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        let tmp_30_0;
        let tmp_43_0;
        const wall_select_r2 = \u0275\u0275reference(58);
        \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 43, ctx.display.id ? "SIGNAGE_MANAGER.DISPLAY_EDIT" : "SIGNAGE_MANAGER.NEW_DISPLAY"))("loading", ctx.loading() ? \u0275\u0275pipeBind1(2, 45, "SIGNAGE_MANAGER.DISPLAY_SAVING") : "");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 47, "FORM.NAME"));
        \u0275\u0275advance(5);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(12, 49, "FORM.NAME"))("formField", ctx.form.name);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 51, "FORM.NAME_REQUIRED"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 53, "FORM.DISPLAY_NAME"));
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(22, 55, "FORM.DISPLAY_NAME"))("formField", ctx.form.display_name);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 57, "COMMON.DESCRIPTION"));
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(29, 59, "COMMON.DESCRIPTION"))("formField", ctx.form.description);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 61, "SIGNAGE_MANAGER.ORIENTATION"));
        \u0275\u0275advance(3);
        \u0275\u0275property("formField", ctx.form.orientation);
        \u0275\u0275ariaProperty("aria-label", \u0275\u0275pipeBind1(36, 63, "SIGNAGE_MANAGER.DISPLAY_ORIENTATION_ARIA"));
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(39, 65, "SIGNAGE_MANAGER.ORIENTATION_UNSPECIFIED"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 67, "SIGNAGE_MANAGER.ORIENTATION_LANDSCAPE"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(45, 69, "SIGNAGE_MANAGER.ORIENTATION_PORTRAIT"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(48, 71, "SIGNAGE_MANAGER.ORIENTATION_SQUARE"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 73, "SIGNAGE_MANAGER.VIDEO_WALL"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(55, 75, "SIGNAGE_MANAGER.DISPLAY_VIDEO_WALL_HINT"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("formField", ctx.form.sign_sync_zone_id);
        \u0275\u0275ariaProperty("aria-label", \u0275\u0275pipeBind1(59, 77, "SIGNAGE_MANAGER.VIDEO_WALL"));
        \u0275\u0275control();
        \u0275\u0275advance(5);
        \u0275\u0275conditional((tmp_30_0 = ctx.selected_wall()) ? 62 : ctx.model().sign_sync_zone_id ? 63 : 64, tmp_30_0);
        \u0275\u0275advance(4);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(68, 79, "COMMON.SEARCH"))("ngModel", ctx.wall_list.search())("ngModelOptions", \u0275\u0275pureFunction0(91, _c0));
        \u0275\u0275attribute("aria-controls", wall_select_r2.panel_id)("aria-activedescendant", ctx.activeWallOption(wall_select_r2))("aria-label", \u0275\u0275pipeBind1(69, 81, "SIGNAGE_MANAGER.SEARCH_VIDEO_WALLS"));
        \u0275\u0275control();
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.wall_list.error() && ctx.wall_list.term() ? \u0275\u0275pipeBind1(72, 83, "COMMON.LOAD_ERROR") : "");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(75, 85, "SIGNAGE_MANAGER.VIDEO_WALL_NONE"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.wall_options());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.wall_list.loading() ? 78 : ctx.wall_list.error() ? 79 : !ctx.wall_list.items().length ? 80 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.wall_list.error() && !ctx.wall_list.term() ? 81 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_43_0 = ctx.selected_wall()) ? 82 : -1, tmp_43_0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(86, 87, "SIGNAGE_MANAGER.DISPLAY_ZONES"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(89, 89, "SIGNAGE_MANAGER.DISPLAY_ZONES_HINT"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.selected_zones().length ? 90 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("list", ctx.zone_list)("roots", ctx.roots())("load_children", ctx.loadChildren)("scoped_search", true);
        \u0275\u0275twoWayProperty("selected", ctx.selected_zone);
      }
    }, dependencies: [
      FormField,
      FormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      NgModel,
      NgForm,
      FormFieldComponent,
      SelectComponent,
      SelectTriggerDirective,
      VideoWallLayoutComponent,
      OptionComponent,
      FullscreenModalShellComponent,
      IconComponent,
      LoadErrorComponent,
      ZoneSelectTreeComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DisplayEditModalComponent, [{
    type: Component,
    args: [{
      selector: "display-edit-modal",
      template: `
        <fullscreen-modal-shell
            [heading]="
                (display.id
                    ? 'SIGNAGE_MANAGER.DISPLAY_EDIT'
                    : 'SIGNAGE_MANAGER.NEW_DISPLAY'
                ) | translate
            "
            confirm_hotkey="S"
            (confirm)="saveDisplay()"
            [loading]="
                loading() ? ('SIGNAGE_MANAGER.DISPLAY_SAVING' | translate) : ''
            "
        >
            <form class="flex flex-col gap-4">
                <div>
                    <label for="signage-display-name"
                        >{{ 'FORM.NAME' | translate
                        }}<span required>*</span></label
                    >
                    <app-form-field class="w-full">
                        <input
                            id="signage-display-name"
                            [placeholder]="'FORM.NAME' | translate"
                            [formField]="form.name"
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                </div>
                <div>
                    <label for="signage-display-display-name">{{
                        'FORM.DISPLAY_NAME' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <input
                            id="signage-display-display-name"
                            [placeholder]="'FORM.DISPLAY_NAME' | translate"
                            [formField]="form.display_name"
                        />
                    </app-form-field>
                </div>
                <div>
                    <label for="signage-display-description">{{
                        'COMMON.DESCRIPTION' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <textarea
                            id="signage-display-description"
                            class="min-h-24"
                            [placeholder]="'COMMON.DESCRIPTION' | translate"
                            [formField]="form.description"
                        ></textarea>
                    </app-form-field>
                </div>
                <div>
                    <label for="orientation">{{
                        'SIGNAGE_MANAGER.ORIENTATION' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <app-select
                            [formField]="form.orientation"
                            [aria-label]="
                                'SIGNAGE_MANAGER.DISPLAY_ORIENTATION_ARIA'
                                    | translate
                            "
                        >
                            <app-option value="unspecified">{{
                                'SIGNAGE_MANAGER.ORIENTATION_UNSPECIFIED'
                                    | translate
                            }}</app-option>
                            <app-option value="landscape">{{
                                'SIGNAGE_MANAGER.ORIENTATION_LANDSCAPE'
                                    | translate
                            }}</app-option>
                            <app-option value="portrait">{{
                                'SIGNAGE_MANAGER.ORIENTATION_PORTRAIT'
                                    | translate
                            }}</app-option>
                            <app-option value="square">{{
                                'SIGNAGE_MANAGER.ORIENTATION_SQUARE' | translate
                            }}</app-option>
                        </app-select>
                    </app-form-field>
                </div>
                <section video-wall>
                    <h3 class="mb-1 font-medium">
                        {{ 'SIGNAGE_MANAGER.VIDEO_WALL' | translate }}
                    </h3>
                    <p class="mb-3 text-sm opacity-70">
                        {{
                            'SIGNAGE_MANAGER.DISPLAY_VIDEO_WALL_HINT'
                                | translate
                        }}
                    </p>
                    <app-form-field class="w-full">
                        <app-select
                            #wall_select
                            [formField]="form.sign_sync_zone_id"
                            [aria-label]="
                                'SIGNAGE_MANAGER.VIDEO_WALL' | translate
                            "
                            (openedChange)="
                                wall_list.search.set('');
                                $event &&
                                    focusWallSearch(wall_select, wall_filter)
                            "
                            (selectionChange)="selectWall()"
                        >
                            <app-select-trigger>
                                <span class="flex items-center gap-2">
                                    @if (selected_wall(); as wall) {
                                        <video-wall-layout
                                            [layout]="wall.sign_layout"
                                            [index]="model().sign_sync_index"
                                            [size]="20"
                                        />
                                        {{ zoneName(wall) }}
                                    } @else if (model().sign_sync_zone_id) {
                                        {{ model().sign_sync_zone_id }}
                                    } @else {
                                        {{
                                            'SIGNAGE_MANAGER.VIDEO_WALL_NONE'
                                                | translate
                                        }}
                                    }
                                </span>
                            </app-select-trigger>
                            <div select-search>
                                <!-- Focus stays here, so it names the active option -->
                                <input
                                    #wall_filter
                                    class="w-full px-2 py-1"
                                    role="combobox"
                                    aria-expanded="true"
                                    aria-autocomplete="list"
                                    [attr.aria-controls]="wall_select.panel_id"
                                    [attr.aria-activedescendant]="
                                        activeWallOption(wall_select)
                                    "
                                    [placeholder]="'COMMON.SEARCH' | translate"
                                    [attr.aria-label]="
                                        'SIGNAGE_MANAGER.SEARCH_VIDEO_WALLS'
                                            | translate
                                    "
                                    [ngModel]="wall_list.search()"
                                    (ngModelChange)="
                                        wall_list.search.set($event)
                                    "
                                    [ngModelOptions]="{ standalone: true }"
                                    (keydown)="onWallSearchKeydown($event)"
                                />
                                <!-- Arrow keys skip the disabled error option -->
                                <span class="sr-only" role="status">{{
                                    wall_list.error() && wall_list.term()
                                        ? ('COMMON.LOAD_ERROR' | translate)
                                        : ''
                                }}</span>
                            </div>
                            <app-option value="">{{
                                'SIGNAGE_MANAGER.VIDEO_WALL_NONE' | translate
                            }}</app-option>
                            @for (wall of wall_options(); track wall.id) {
                                <app-option [value]="wall.id">
                                    <span class="flex items-center gap-2">
                                        <video-wall-layout
                                            [layout]="wall.sign_layout"
                                            [size]="20"
                                        />
                                        <span class="flex-1 truncate">{{
                                            zoneName(wall)
                                        }}</span>
                                        <span class="text-xs opacity-60">{{
                                            'SIGNAGE_MANAGER.VIDEO_WALL_DISPLAY_COUNT'
                                                | translate
                                                    : {
                                                          count: displayCount(
                                                              wall
                                                          ),
                                                      }
                                        }}</span>
                                    </span>
                                </app-option>
                            }
                            @if (wall_list.loading()) {
                                <app-option disabled>{{
                                    'COMMON.LOADING' | translate
                                }}</app-option>
                            } @else if (wall_list.error()) {
                                <app-option disabled>{{
                                    'COMMON.LOAD_ERROR' | translate
                                }}</app-option>
                            } @else if (!wall_list.items().length) {
                                <app-option disabled>{{
                                    'SIGNAGE_MANAGER.VIDEO_WALL_EMPTY'
                                        | translate
                                }}</app-option>
                            }
                        </app-select>
                    </app-form-field>
                    <!-- The closed select shows the walls without a search term.
                         A failed search shows its error in the open select. -->
                    @if (wall_list.error() && !wall_list.term()) {
                        <load-error (retry)="wall_list.retry()" />
                    }
                    @if (selected_wall(); as wall) {
                        <div class="mt-2 flex flex-col items-center gap-2">
                            <span class="self-start text-sm">
                                {{
                                    'SIGNAGE_MANAGER.VIDEO_WALL_PICK_POSITION'
                                        | translate
                                }}
                            </span>
                            <video-wall-layout
                                mode="select"
                                [layout]="wall.sign_layout"
                                [index]="model().sign_sync_index"
                                (indexChange)="setWallIndex($event)"
                                [size]="280"
                                [label]="
                                    'SIGNAGE_MANAGER.VIDEO_WALL_PICK_POSITION'
                                        | translate
                                "
                            />
                            @if (index_invalid()) {
                                <div class="text-error text-sm" role="alert">
                                    {{
                                        'SIGNAGE_MANAGER.VIDEO_WALL_POSITION_INVALID'
                                            | translate
                                                : {
                                                      count: displayCount(wall),
                                                  }
                                    }}
                                </div>
                            } @else {
                                <div class="text-sm opacity-70">
                                    {{
                                        'SIGNAGE_MANAGER.VIDEO_WALL_POSITION'
                                            | translate
                                                : {
                                                      position:
                                                          model()
                                                              .sign_sync_index +
                                                          1,
                                                      count: displayCount(wall),
                                                  }
                                    }}
                                </div>
                            }
                        </div>
                    }
                </section>
                <section>
                    <h3 class="mb-1 font-medium">
                        {{ 'SIGNAGE_MANAGER.DISPLAY_ZONES' | translate }}
                    </h3>
                    <p class="mb-3 text-sm opacity-70">
                        {{ 'SIGNAGE_MANAGER.DISPLAY_ZONES_HINT' | translate }}
                    </p>
                    @if (selected_zones().length) {
                        <div class="mb-3 flex flex-wrap gap-2">
                            @for (zone of selected_zones(); track zone.id) {
                                <div
                                    class="bg-base-200 flex items-center gap-1 rounded-full py-1 pr-1 pl-3 text-sm"
                                >
                                    <span>{{
                                        zone.display_name ||
                                            zone.name ||
                                            zone.id
                                    }}</span>
                                    <button
                                        icon
                                        default
                                        type="button"
                                        class="rounded-full"
                                        (click)="removeZone(zone.id)"
                                        [attr.aria-label]="
                                            'SIGNAGE_MANAGER.REMOVE_DISPLAY_ZONE'
                                                | translate
                                                    : {
                                                          name:
                                                              zone.display_name ||
                                                              zone.name ||
                                                              zone.id,
                                                      }
                                        "
                                    >
                                        <icon>close</icon>
                                    </button>
                                </div>
                            }
                        </div>
                    }
                    <div
                        class="border-base-300 h-80 overflow-auto rounded-lg border p-2"
                    >
                        <zone-select-tree
                            [list]="zone_list"
                            [roots]="roots()"
                            [load_children]="loadChildren"
                            [scoped_search]="true"
                            [(selected)]="selected_zone"
                            (zoneSelected)="addZone($event)"
                        />
                    </div>
                </section>
            </form>
        </fullscreen-modal-shell>
    `,
      imports: [
        FormField,
        FormsModule,
        FormFieldComponent,
        SelectComponent,
        SelectTriggerDirective,
        VideoWallLayoutComponent,
        OptionComponent,
        FullscreenModalShellComponent,
        IconComponent,
        LoadErrorComponent,
        TranslatePipe,
        ZoneSelectTreeComponent
      ]
    }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DisplayEditModalComponent, { className: "DisplayEditModalComponent", filePath: "apps/signage-manager/src/app/displays/display-edit-modal.component.ts", lineNumber: 400 });
})();
export {
  DisplayEditModalComponent
};
//# debugId=9aa669de-e445-5475-8775-8bb1387638af
//# sourceMappingURL=display-edit-modal.component-PTW2XTZT.js.map
