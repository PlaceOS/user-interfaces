import {
  MapManagementService,
  isApiUpload
} from "./chunk-XPS5Q2BJ.js";
import "./chunk-JX5IM523.js";
import {
  unsavedChangesGuard
} from "./chunk-7WPQ4EIF.js";
import "./chunk-M5WEDHOM.js";
import "./chunk-XMBKWMLT.js";
import "./chunk-3D6ND62S.js";
import "./chunk-GJNQ7HOT.js";
import {
  SimpleTableComponent
} from "./chunk-P4NBWP6L.js";
import {
  SearchbarComponent
} from "./chunk-QPGM7YD3.js";
import "./chunk-25YHDKS3.js";
import {
  ApplicationSidebarComponent
} from "./chunk-JFGGZ4WL.js";
import "./chunk-SSGZN4BG.js";
import "./chunk-2Z7DT7KP.js";
import "./chunk-7QCV5MJX.js";
import "./chunk-VMPFIAKI.js";
import "./chunk-JNPRO6Z7.js";
import "./chunk-3PYQ44EK.js";
import "./chunk-SW3K23UE.js";
import "./chunk-4IBY374E.js";
import {
  getMapDetails
} from "./chunk-PSS27HWZ.js";
import "./chunk-I4LMYWZ6.js";
import "./chunk-N3IT6IZH.js";
import {
  SelectComponent
} from "./chunk-RKFBLVHR.js";
import "./chunk-FUFNZ6N2.js";
import "./chunk-XY3ZYR3V.js";
import "./chunk-DAV27OE5.js";
import {
  OptionComponent
} from "./chunk-UYO63E3X.js";
import "./chunk-HVZSSFH4.js";
import "./chunk-WKM5HPLR.js";
import "./chunk-QZ4PCS3Y.js";
import "./chunk-52BIYAHN.js";
import "./chunk-HTCL4JWE.js";
import "./chunk-MJTL7QAQ.js";
import "./chunk-CY6NLFYW.js";
import "./chunk-QHBEFQQV.js";
import "./chunk-ACHQNZ2Y.js";
import {
  TooltipDirective
} from "./chunk-5ER427AV.js";
import "./chunk-CUAARL3Q.js";
import "./chunk-Q5KTAGFY.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-YFVINDC3.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-A7DEXZRJ.js";
import "./chunk-G4QACQ2K.js";
import "./chunk-DWCIQIE5.js";
import {
  hasMap3D
} from "./chunk-IRVSBOFO.js";
import {
  FormFieldComponent
} from "./chunk-CKOR72DQ.js";
import "./chunk-32F5BAOX.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-4Z7RMXBB.js";
import "./chunk-QW5YS4XH.js";
import "./chunk-FGH3I6A2.js";
import "./chunk-G2T575QK.js";
import "./chunk-XM5JBBK4.js";
import "./chunk-S7LYD3GQ.js";
import "./chunk-GLDGJMRT.js";
import {
  TranslatePipe
} from "./chunk-TE3X45YR.js";
import {
  IconComponent
} from "./chunk-PWV57TUC.js";
import "./chunk-Q36QX6U3.js";
import {
  Clipboard,
  OrganisationService,
  firstValueWhere
} from "./chunk-BSW4SSLV.js";
import {
  i18n
} from "./chunk-IGONIOV7.js";
import {
  notifySuccess
} from "./chunk-VAJ4JT3C.js";
import "./chunk-YRZDBVH7.js";
import {
  Router
} from "./chunk-PKUXOYIP.js";
import {
  Component,
  Injector,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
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
  ɵɵpureFunction2,
  ɵɵpureFunction5,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-D4LE3FS5.js";
import "./chunk-RQBZITXC.js";

// apps/concierge/src/app/map-manager/map-manager.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0) => ({ key: "map_id", name: " ", content: a0, size: "7rem", sortable: false });
var _c2 = (a0, a1) => ({ key: "name", name: a0, content: a1 });
var _c3 = (a0) => ({ key: "building", name: a0, size: "14rem" });
var _c4 = (a0, a1) => ({ key: "map_short", name: a0, content: a1, size: "18rem" });
var _c5 = (a0) => ({ key: "actions", name: " ", content: a0, size: "9rem", sortable: false });
var _c6 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
var _forTrack0 = ($index, $item) => $item.id;
function MapManagerComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const building_r1 = ctx.$implicit;
    \u0275\u0275property("value", building_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", building_r1.display_name || building_r1.name, " ");
  }
}
function MapManagerComponent_ng_template_37_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 27);
    \u0275\u0275listener("error", function MapManagerComponent_ng_template_37_Conditional_1_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r2);
      const row_r3 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.markBroken(row_r3.id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().row;
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl)("alt", row_r3.name);
  }
}
function MapManagerComponent_ng_template_37_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 26);
    \u0275\u0275text(1, "map");
    \u0275\u0275elementEnd();
  }
}
function MapManagerComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275conditionalCreate(1, MapManagerComponent_ng_template_37_Conditional_1_Template, 1, 2, "img", 25)(2, MapManagerComponent_ng_template_37_Conditional_2_Template, 2, 0, "icon", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const row_r3 = ctx.row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r3.thumbnailSrc(row_r3)) ? 1 : 2, tmp_6_0);
  }
}
function MapManagerComponent_ng_template_39_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275text(2, " 3D ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("title", \u0275\u0275pipeBind1(1, 1, "APP.CONCIERGE.MAPS_3D_BADGE"));
  }
}
function MapManagerComponent_ng_template_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_39_Template_button_click_0_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.copyToClipboard(row_r6.id));
    });
    \u0275\u0275elementStart(1, "div", 29);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, MapManagerComponent_ng_template_39_Conditional_3_Template, 3, 3, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r6 = ctx.row;
    const data_r7 = ctx.data;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", data_r7, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.has_3d().has(row_r6.map_id) ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r6.id, " ");
  }
}
function MapManagerComponent_ng_template_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "a", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 35);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_41_Template_button_click_4_listener() {
      const row_r9 = \u0275\u0275restoreView(_r8).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.copyToClipboard(row_r9.map_id));
    });
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8, "content_copy");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r9 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("title", row_r9.map_id);
    \u0275\u0275advance();
    \u0275\u0275property("href", row_r9.map_id, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r9.map_label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(5, 5, "APP.CONCIERGE.MAPS_COPY_URL"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 7, "APP.CONCIERGE.MAPS_COPY_URL"));
  }
}
function MapManagerComponent_ng_template_43_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_43_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const row_r11 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.convertTo3D(row_r11));
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "view_in_ar");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r11 = \u0275\u0275nextContext().row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, ctx_r3.convertLabel(row_r11)));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, ctx_r3.convertLabel(row_r11)));
  }
}
function MapManagerComponent_ng_template_43_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_43_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const row_r11 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editWayfinding(row_r11));
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "directions");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.WAYFINDING_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.WAYFINDING_EDIT"));
  }
}
function MapManagerComponent_ng_template_43_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "a", 43)(2, "div", 12)(3, "icon", 44);
    \u0275\u0275text(4, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 45);
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_43_ng_template_12_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r14);
      const row_r11 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editLevel(row_r11));
    });
    \u0275\u0275elementStart(9, "div", 12)(10, "icon", 44);
    \u0275\u0275text(11, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const row_r11 = \u0275\u0275nextContext().row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r3.levelStudioUrl(row_r11), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 3, "APP.CONCIERGE.MAPS_OPEN_STUDIO"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 5, "APP.CONCIERGE.MAPS_EDIT_LEVEL"));
  }
}
function MapManagerComponent_ng_template_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "button", 35);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_43_Template_button_click_1_listener() {
      const row_r11 = \u0275\u0275restoreView(_r10).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editMap(row_r11));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, MapManagerComponent_ng_template_43_Conditional_6_Template, 5, 6, "button", 37);
    \u0275\u0275conditionalCreate(7, MapManagerComponent_ng_template_43_Conditional_7_Template, 5, 6, "button", 38);
    \u0275\u0275elementStart(8, "button", 39);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementStart(10, "icon");
    \u0275\u0275text(11, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, MapManagerComponent_ng_template_43_ng_template_12_Template, 15, 7, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const menu_r15 = \u0275\u0275reference(13);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 6, "APP.CONCIERGE.MAPS_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 8, "APP.CONCIERGE.MAPS_EDIT"));
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r3.can_convert_3d() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.wayfinding() ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("cdkMenuTriggerFor", menu_r15);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(9, 10, "COMMON.MORE_OPTIONS"));
  }
}
var MapManagerComponent = class _MapManagerComponent {
  constructor() {
    this._manager = inject(MapManagementService);
    this._router = inject(Router);
    this._clipboard = inject(Clipboard);
    this._thumbnails = signal(
      /* @__PURE__ */ new Map(),
      ...ngDevMode ? [{ debugName: "_thumbnails" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = /* @__PURE__ */ new Set();
    this.rows = this._manager.rows;
    this.options = this._manager.options;
    this.buildings = this._manager.buildings;
    this.broken = signal(
      /* @__PURE__ */ new Set(),
      ...ngDevMode ? [{ debugName: "broken" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_convert_3d = this._manager.can_convert_3d;
    this.wayfinding = this._manager.wayfinding;
    this.has_3d = signal(
      /* @__PURE__ */ new Set(),
      ...ngDevMode ? [{ debugName: "has_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.building_count = computed(
      () => this.buildings().length,
      ...ngDevMode ? [{ debugName: "building_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.studio_url = computed(
      () => this._manager.studioUrl(),
      ...ngDevMode ? [{ debugName: "studio_url" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      for (const row of this.rows())
        this._loadThumbnail(row.map_id);
    });
  }
  ngOnDestroy() {
    for (const url of this._thumbnails().values()) {
      if (url)
        URL.revokeObjectURL(url);
    }
  }
  /** The image to show for a row: the map fetched with the session's token, or nothing until it arrives or when it failed. */
  thumbnailSrc(row) {
    if (this.broken().has(row.id))
      return null;
    const loaded = this._thumbnails().get(row.map_id);
    if (loaded !== void 0)
      return loaded || null;
    return isApiUpload(row.map_id) ? null : row.map_id;
  }
  async _loadThumbnail(url) {
    if (!url || this._loading.has(url))
      return;
    this._loading.add(url);
    try {
      const details = await getMapDetails(url);
      if (hasMap3D(details.raw_data)) {
        this.has_3d.update((set) => new Set(set).add(url));
      }
      const object_url = URL.createObjectURL(new Blob([details.raw_data], { type: "image/svg+xml" }));
      this._thumbnails.update((map) => new Map(map).set(url, object_url));
    } catch {
      this._thumbnails.update((map) => new Map(map).set(url, ""));
    }
  }
  setSearch(search) {
    this._manager.setSearchString(search);
  }
  setBuilding(building) {
    this._manager.setFilters({ building: building || void 0 });
  }
  editMap(row) {
    this._router.navigate(["/map-management", row.id]);
  }
  editWayfinding(row) {
    if (!this.wayfinding())
      return;
    this._router.navigate(["/map-management", row.id, "wayfinding"]);
  }
  convertTo3D(row) {
    if (!this.can_convert_3d())
      return;
    this._router.navigate(["/map-management", row.id, "3d"]);
  }
  /** Locale key of the 3D action: convert a flat map, or edit a 3D view. */
  convertLabel(row) {
    return this.has_3d().has(row.map_id) ? "APP.CONCIERGE.MAPS_3D_EDIT" : "APP.CONCIERGE.MAPS_3D_CONVERT";
  }
  /** Map Studio on the level of the row */
  levelStudioUrl(row) {
    return this._manager.studioUrl(row.id);
  }
  editLevel(row) {
    this._manager.editLevel(row.level);
  }
  markBroken(id) {
    this.broken.update((set) => /* @__PURE__ */ new Set([...set, id]));
  }
  copyToClipboard(value) {
    if (this._clipboard.copy(value)) {
      notifySuccess(i18n("APP.CONCIERGE.MAPS_COPIED"));
    }
  }
  static {
    this.\u0275fac = function MapManagerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapManagerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapManagerComponent, selectors: [["", "app-map-manager", ""]], decls: 45, vars: 50, consts: [["thumbnail_template", ""], ["name_template", ""], ["url_template", ""], ["action_template", ""], ["menu", ""], [1, "flex", "h-px", "flex-1"], [1, "flex", "h-full", "w-1/2", "flex-1", "flex-col"], [1, "flex", "items-center", "space-x-2", "px-8", "pt-4"], [1, "text-2xl", "font-medium"], [1, "w-2", "flex-1"], [3, "modelChange"], ["btn", "", "ripple", "", "target", "_blank", "rel", "opener", 1, "w-52", "whitespace-nowrap", 3, "href"], [1, "flex", "items-center", "space-x-2"], [1, "pr-2"], [1, "bg-base-100", "flex", "h-20", "items-center", "space-x-2", "px-8"], [1, "no-subscript", "w-60"], [3, "ngModelChange", "ngModel", "placeholder"], ["value", ""], [3, "value"], [1, "text-sm", "opacity-70"], [1, "content-area", "relative", "flex-1"], [1, "absolute", "inset-0", "overflow-auto", "px-8"], [1, "block", "min-w-4xl", "text-sm", 3, "data", "empty_message", "columns", "sortable"], [1, "h-20", "w-full"], [1, "bg-base-200", "m-2", "flex", "h-14", "w-24", "items-center", "justify-center", "overflow-hidden", "rounded"], ["loading", "lazy", 1, "max-h-full", "max-w-full", 3, "src", "alt"], [1, "text-2xl", "opacity-40"], ["loading", "lazy", 1, "max-h-full", "max-w-full", 3, "error", "src", "alt"], [1, "px-4", "py-2", "text-left", "leading-tight", 3, "click"], [1, "flex", "items-center", "gap-2"], ["badge-3d", "", 1, "bg-base-200", "text-base-content", "rounded", "px-1.5", "text-[0.625rem]", "leading-4", "font-semibold", 3, "title"], [1, "font-mono", "text-[0.625rem]", "opacity-70"], [1, "flex", "w-full", "items-center", "gap-1", "px-2"], [1, "flex-1", "truncate", "font-mono", "text-xs", 3, "title"], ["target", "_blank", 1, "text-info", "underline", 3, "href"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "flex", "w-full", "items-center", "justify-end", "gap-2", "p-2"], ["icon", "", "default", "", "ripple", "", "convert-3d", "", 3, "appTooltip"], ["icon", "", "default", "", "ripple", "", "wayfinding", "", 3, "appTooltip"], ["icon", "", "default", "", "ripple", "", 3, "cdkMenuTriggerFor"], ["icon", "", "default", "", "ripple", "", "convert-3d", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "ripple", "", "wayfinding", "", 3, "click", "appTooltip"], ["cdkMenu", ""], ["cdkMenuItem", "", "target", "_blank", "rel", "opener", 3, "href"], [1, "text-2xl"], ["cdkMenuItem", "", 3, "click"]], template: function MapManagerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 5);
        \u0275\u0275element(1, "app-sidebar");
        \u0275\u0275elementStart(2, "main", 6)(3, "div", 7)(4, "h2", 8);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275element(7, "div", 9);
        \u0275\u0275elementStart(8, "searchbar", 10);
        \u0275\u0275listener("modelChange", function MapManagerComponent_Template_searchbar_modelChange_8_listener($event) {
          return ctx.setSearch($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "a", 11)(10, "div", 12)(11, "icon");
        \u0275\u0275text(12, "open_in_new");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 13);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(16, "div", 14)(17, "app-form-field", 15)(18, "app-select", 16);
        \u0275\u0275pipe(19, "translate");
        \u0275\u0275listener("ngModelChange", function MapManagerComponent_Template_app_select_ngModelChange_18_listener($event) {
          return ctx.setBuilding($event);
        });
        \u0275\u0275elementStart(20, "app-option", 17);
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(23, MapManagerComponent_For_24_Template, 2, 2, "app-option", 18, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275element(25, "div", 9);
        \u0275\u0275elementStart(26, "div", 19);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "div", 20)(30, "div", 21);
        \u0275\u0275element(31, "simple-table", 22);
        \u0275\u0275pipe(32, "translate");
        \u0275\u0275pipe(33, "translate");
        \u0275\u0275pipe(34, "translate");
        \u0275\u0275pipe(35, "translate");
        \u0275\u0275element(36, "div", 23);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(37, MapManagerComponent_ng_template_37_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(39, MapManagerComponent_ng_template_39_Template, 6, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(41, MapManagerComponent_ng_template_41_Template, 9, 9, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(43, MapManagerComponent_ng_template_43_Template, 14, 12, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const thumbnail_template_r16 = \u0275\u0275reference(38);
        const name_template_r17 = \u0275\u0275reference(40);
        const url_template_r18 = \u0275\u0275reference(42);
        const action_template_r19 = \u0275\u0275reference(44);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 11, "APP.CONCIERGE.MAPS_HEADER"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("href", ctx.studio_url(), \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 13, "APP.CONCIERGE.MAPS_OPEN_STUDIO"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("ngModel", ctx.options().building || "")("placeholder", \u0275\u0275pipeBind1(19, 15, "APP.CONCIERGE.MAPS_ALL_BUILDINGS"));
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 17, "APP.CONCIERGE.MAPS_ALL_BUILDINGS"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.buildings());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(28, 19, "APP.CONCIERGE.MAPS_COUNT", \u0275\u0275pureFunction1(30, _c0, ctx.rows().length)), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("data", ctx.rows())("empty_message", \u0275\u0275pipeBind1(32, 22, "APP.CONCIERGE.MAPS_EMPTY"))("columns", \u0275\u0275pureFunction5(44, _c6, \u0275\u0275pureFunction1(32, _c1, thumbnail_template_r16), \u0275\u0275pureFunction2(34, _c2, \u0275\u0275pipeBind1(33, 24, "APP.CONCIERGE.LEVELS_NAME"), name_template_r17), \u0275\u0275pureFunction1(37, _c3, \u0275\u0275pipeBind1(34, 26, "RESOURCE.BUILDING")), \u0275\u0275pureFunction2(39, _c4, \u0275\u0275pipeBind1(35, 28, "APP.CONCIERGE.LEVELS_MAP_URL"), url_template_r18), \u0275\u0275pureFunction1(42, _c5, action_template_r19)))("sortable", true);
      }
    }, dependencies: [
      ApplicationSidebarComponent,
      SearchbarComponent,
      SimpleTableComponent,
      IconComponent,
      FormsModule,
      NgControlStatus,
      NgModel,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--%NS%base-100);\n}\napp-form-field[_ngcontent-%COMP%] {\n  height: 3.25rem;\n}\n/*# sourceMappingURL=map-manager.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapManagerComponent, [{
    type: Component,
    args: [{ selector: "[app-map-manager]", template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="flex h-full w-1/2 flex-1 flex-col">
                <div class="flex items-center space-x-2 px-8 pt-4">
                    <h2 class="text-2xl font-medium">
                        {{ 'APP.CONCIERGE.MAPS_HEADER' | translate }}
                    </h2>
                    <div class="w-2 flex-1"></div>
                    <searchbar (modelChange)="setSearch($event)"></searchbar>
                    <a
                        btn
                        ripple
                        class="w-52 whitespace-nowrap"
                        target="_blank"
                        rel="opener"
                        [href]="studio_url()"
                    >
                        <div class="flex items-center space-x-2">
                            <icon>open_in_new</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.MAPS_OPEN_STUDIO' | translate
                                }}
                            </div>
                        </div>
                    </a>
                </div>
                <div class="bg-base-100 flex h-20 items-center space-x-2 px-8">
                    <app-form-field class="no-subscript w-60">
                        <app-select
                            [ngModel]="options().building || ''"
                            (ngModelChange)="setBuilding($event)"
                            [placeholder]="
                                'APP.CONCIERGE.MAPS_ALL_BUILDINGS' | translate
                            "
                        >
                            <app-option value="">
                                {{
                                    'APP.CONCIERGE.MAPS_ALL_BUILDINGS'
                                        | translate
                                }}
                            </app-option>
                            @for (building of buildings(); track building.id) {
                                <app-option [value]="building.id">
                                    {{ building.display_name || building.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                    <div class="w-2 flex-1"></div>
                    <div class="text-sm opacity-70">
                        {{
                            'APP.CONCIERGE.MAPS_COUNT'
                                | translate: { count: rows().length }
                        }}
                    </div>
                </div>
                <div class="content-area relative flex-1">
                    <div class="absolute inset-0 overflow-auto px-8">
                        <simple-table
                            class="block min-w-4xl text-sm"
                            [data]="rows()"
                            [empty_message]="
                                'APP.CONCIERGE.MAPS_EMPTY' | translate
                            "
                            [columns]="[
                                {
                                    key: 'map_id',
                                    name: ' ',
                                    content: thumbnail_template,
                                    size: '7rem',
                                    sortable: false,
                                },
                                {
                                    key: 'name',
                                    name:
                                        'APP.CONCIERGE.LEVELS_NAME' | translate,
                                    content: name_template,
                                },
                                {
                                    key: 'building',
                                    name: 'RESOURCE.BUILDING' | translate,
                                    size: '14rem',
                                },
                                {
                                    key: 'map_short',
                                    name:
                                        'APP.CONCIERGE.LEVELS_MAP_URL'
                                        | translate,
                                    content: url_template,
                                    size: '18rem',
                                },
                                {
                                    key: 'actions',
                                    name: ' ',
                                    content: action_template,
                                    size: '9rem',
                                    sortable: false,
                                },
                            ]"
                            [sortable]="true"
                        ></simple-table>
                        <div class="h-20 w-full"></div>
                    </div>
                </div>
            </main>
        </div>
        <ng-template #thumbnail_template let-row="row">
            <div
                class="bg-base-200 m-2 flex h-14 w-24 items-center justify-center overflow-hidden rounded"
            >
                @if (thumbnailSrc(row); as src) {
                    <img
                        class="max-h-full max-w-full"
                        loading="lazy"
                        [src]="src"
                        [alt]="row.name"
                        (error)="markBroken(row.id)"
                    />
                } @else {
                    <icon class="text-2xl opacity-40">map</icon>
                }
            </div>
        </ng-template>
        <ng-template #name_template let-row="row" let-data="data">
            <button
                class="px-4 py-2 text-left leading-tight"
                (click)="copyToClipboard(row.id)"
            >
                <div class="flex items-center gap-2">
                    {{ data }}
                    @if (has_3d().has(row.map_id)) {
                        <span
                            badge-3d
                            class="bg-base-200 text-base-content rounded px-1.5 text-[0.625rem] leading-4 font-semibold"
                            [title]="'APP.CONCIERGE.MAPS_3D_BADGE' | translate"
                        >
                            3D
                        </span>
                    }
                </div>
                <div class="font-mono text-[0.625rem] opacity-70">
                    {{ row.id }}
                </div>
            </button>
        </ng-template>
        <ng-template #url_template let-row="row" let-data="data">
            <div class="flex w-full items-center gap-1 px-2">
                <div
                    class="flex-1 truncate font-mono text-xs"
                    [title]="row.map_id"
                >
                    <a
                        [href]="row.map_id"
                        target="_blank"
                        class="text-info underline"
                    >
                        {{ row.map_label }}
                    </a>
                </div>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'APP.CONCIERGE.MAPS_COPY_URL' | translate"
                    (click)="copyToClipboard(row.map_id)"
                    [attr.aria-label]="
                        'APP.CONCIERGE.MAPS_COPY_URL' | translate
                    "
                >
                    <icon>content_copy</icon>
                </button>
            </div>
        </ng-template>
        <ng-template #action_template let-row="row">
            <div class="flex w-full items-center justify-end gap-2 p-2">
                <button
                    icon
                    default
                    ripple
                    (click)="editMap(row)"
                    [appTooltip]="'APP.CONCIERGE.MAPS_EDIT' | translate"
                    [attr.aria-label]="'APP.CONCIERGE.MAPS_EDIT' | translate"
                >
                    <icon>edit</icon>
                </button>
                @if (can_convert_3d()) {
                    <button
                        icon
                        default
                        ripple
                        convert-3d
                        (click)="convertTo3D(row)"
                        [appTooltip]="convertLabel(row) | translate"
                        [attr.aria-label]="convertLabel(row) | translate"
                    >
                        <icon>view_in_ar</icon>
                    </button>
                }
                @if (wayfinding()) {
                    <button
                        icon
                        default
                        ripple
                        wayfinding
                        (click)="editWayfinding(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.WAYFINDING_EDIT' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.WAYFINDING_EDIT' | translate
                        "
                    >
                        <icon>directions</icon>
                    </button>
                }
                <button
                    icon
                    default
                    ripple
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon>more_vert</icon>
                </button>
                <ng-template #menu
                    ><div cdkMenu>
                        <a
                            cdkMenuItem
                            target="_blank"
                            rel="opener"
                            [href]="levelStudioUrl(row)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">open_in_new</icon>
                                <span>{{
                                    'APP.CONCIERGE.MAPS_OPEN_STUDIO' | translate
                                }}</span>
                            </div>
                        </a>
                        <button cdkMenuItem (click)="editLevel(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">tune</icon>
                                <span>{{
                                    'APP.CONCIERGE.MAPS_EDIT_LEVEL' | translate
                                }}</span>
                            </div>
                        </button>
                    </div></ng-template
                >
            </div>
        </ng-template>
    `, imports: [
      ApplicationSidebarComponent,
      SearchbarComponent,
      SimpleTableComponent,
      IconComponent,
      TranslatePipe,
      FormsModule,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective
    ], styles: ["/* angular:styles/component:css;b02df3b5bd6cf9fb4b3735852052946823d4dd0a877c6e7cc70cea51c9333ae1;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/map-manager/map-manager.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--base-100);\n}\napp-form-field {\n  height: 3.25rem;\n}\n/*# sourceMappingURL=map-manager.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapManagerComponent, { className: "MapManagerComponent", filePath: "apps/concierge/src/app/map-manager/map-manager.component.ts", lineNumber: 317 });
})();

// apps/concierge/src/app/map-manager/map-manager.routes.ts
function settingGuard(allowed) {
  return async () => {
    const manager = inject(MapManagementService);
    const router = inject(Router);
    const org = inject(OrganisationService);
    const injector = inject(Injector);
    await org.waitUntilInitialised();
    await firstValueWhere(org.active_settings_ready, (ready) => ready, injector);
    return allowed(manager) || router.createUrlTree(["/map-management"]);
  };
}
var convert3dGuard = settingGuard((manager) => manager.can_convert_3d());
var wayfindingGuard = settingGuard((manager) => manager.wayfinding());
var ROUTES = [
  { path: "", component: MapManagerComponent, title: "Map Management" },
  {
    path: ":level_id/3d",
    title: "Map Management",
    loadComponent: () => import("./map-3d-page.component-6MJ7VR4D.js").then((m) => m.Map3DPageComponent),
    canActivate: [convert3dGuard],
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: ":level_id/wayfinding",
    title: "Map Management",
    loadComponent: () => import("./wayfinding-page.component-NME2T26T.js").then((m) => m.WayfindingPageComponent),
    canActivate: [wayfindingGuard],
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: ":level_id",
    title: "Map Management",
    loadComponent: () => import("./map-editor-page.component-YFILTWXA.js").then((m) => m.MapEditorPageComponent),
    canDeactivate: [unsavedChangesGuard]
  }
];
export {
  ROUTES,
  convert3dGuard,
  wayfindingGuard
};
//# debugId=1b55b33a-c030-5f42-b040-cb15c351a4ba
//# sourceMappingURL=map-manager.routes-SYNMEH6J.js.map
