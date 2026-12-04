import {
  MapManagementService,
  isApiUpload
} from "./chunk-YR7QJOB3.js";
import "./chunk-IO5MLQ7B.js";
import {
  unsavedChangesGuard
} from "./chunk-ZAUWVM7Y.js";
import "./chunk-IJFYJN3O.js";
import "./chunk-BKR3TIUU.js";
import "./chunk-QKU4OTGN.js";
import "./chunk-BIBCCEHM.js";
import {
  SimpleTableComponent
} from "./chunk-FTRUQ2VU.js";
import {
  SearchbarComponent
} from "./chunk-AOC7S4QF.js";
import {
  getMapDetails
} from "./chunk-J476N3GY.js";
import "./chunk-FRO3M4BD.js";
import {
  ApplicationSidebarComponent
} from "./chunk-4U2GRJEC.js";
import "./chunk-35CC6CM2.js";
import "./chunk-63MMGIJK.js";
import "./chunk-HISNXUIN.js";
import "./chunk-4AHCTCWN.js";
import "./chunk-OPMGZXXE.js";
import "./chunk-YZ3IWSYV.js";
import "./chunk-C4QPOJSI.js";
import "./chunk-2JUKINMP.js";
import "./chunk-QCS2RJJF.js";
import "./chunk-YEYLWN5J.js";
import {
  SelectComponent
} from "./chunk-PGR533QM.js";
import "./chunk-KVDCZJ77.js";
import "./chunk-63MPVGI2.js";
import "./chunk-IBDSIY6W.js";
import {
  OptionComponent
} from "./chunk-543MXGDI.js";
import "./chunk-IO7E66OI.js";
import "./chunk-7RN33YFZ.js";
import "./chunk-PAJ7TQC5.js";
import "./chunk-FC7223TD.js";
import "./chunk-KWEZX3IX.js";
import "./chunk-7JVH6K65.js";
import "./chunk-22JFZ7JV.js";
import "./chunk-X4KFT7UA.js";
import "./chunk-365GQAS6.js";
import {
  TooltipDirective
} from "./chunk-MHJE5XIB.js";
import "./chunk-2GRWJIIE.js";
import "./chunk-NCMUNP7H.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-BXG735FL.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-AZJ7RNJD.js";
import "./chunk-HB5IAXL2.js";
import "./chunk-DWCIQIE5.js";
import {
  hasMap3D
} from "./chunk-IRVSBOFO.js";
import {
  FormFieldComponent
} from "./chunk-EHC7T2Y5.js";
import "./chunk-GWEFG47A.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-MQYKH4JQ.js";
import "./chunk-23LY2HEJ.js";
import "./chunk-37WNYNPT.js";
import "./chunk-AJHVUJZU.js";
import "./chunk-DPQSMSAG.js";
import "./chunk-53EWZ2M4.js";
import "./chunk-TYYYMDJN.js";
import {
  TranslatePipe
} from "./chunk-BWI54VB4.js";
import {
  IconComponent
} from "./chunk-SLQ3T2H6.js";
import "./chunk-QXI2NTUS.js";
import {
  Clipboard,
  OrganisationService,
  firstValueWhere
} from "./chunk-E4IY4CEC.js";
import {
  i18n
} from "./chunk-NWTPQOKH.js";
import {
  notifySuccess
} from "./chunk-ICWHD4I6.js";
import "./chunk-YRZDBVH7.js";
import {
  Router
} from "./chunk-U2IFAY3G.js";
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
} from "./chunk-BKC3Q4R6.js";
import "./chunk-RQBZITXC.js";

// apps/concierge/src/app/map-manager/map-manager.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0) => ({ key: "map_id", name: " ", content: a0, size: "5.5rem", sortable: false });
var _c2 = (a0, a1) => ({ key: "name", name: a0, content: a1, size: "minmax(14rem, 1.5fr)", sticky: "start" });
var _c3 = (a0) => ({ key: "building", name: a0, size: "minmax(10rem, 1fr)" });
var _c4 = (a0, a1) => ({ key: "map_short", name: a0, content: a1, size: "minmax(12rem, 1.5fr)" });
var _c5 = (a0, a1) => ({ key: "actions", name: " ", content: a0, size: a1, sortable: false, sticky: "end" });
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
function MapManagerComponent_ng_template_38_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 28);
    \u0275\u0275listener("error", function MapManagerComponent_ng_template_38_Conditional_1_Template_img_error_0_listener() {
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
function MapManagerComponent_ng_template_38_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 27);
    \u0275\u0275text(1, "map");
    \u0275\u0275elementEnd();
  }
}
function MapManagerComponent_ng_template_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275conditionalCreate(1, MapManagerComponent_ng_template_38_Conditional_1_Template, 1, 2, "img", 26)(2, MapManagerComponent_ng_template_38_Conditional_2_Template, 2, 0, "icon", 27);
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
function MapManagerComponent_ng_template_40_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275text(2, " 3D ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("title", \u0275\u0275pipeBind1(1, 1, "APP.CONCIERGE.MAPS_3D_BADGE"));
  }
}
function MapManagerComponent_ng_template_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_40_Template_button_click_0_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.copyToClipboard(row_r6.id));
    });
    \u0275\u0275elementStart(1, "span", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, MapManagerComponent_ng_template_40_Conditional_3_Template, 3, 3, "span", 31);
    \u0275\u0275elementStart(4, "span", 32);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r6 = ctx.row;
    const data_r7 = ctx.data;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r7);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.has_3d().has(row_r6.map_id) ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r6.id, " ");
  }
}
function MapManagerComponent_ng_template_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "a", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 35);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_42_Template_button_click_3_listener() {
      const row_r9 = \u0275\u0275restoreView(_r8).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.copyToClipboard(row_r9.map_id));
    });
    \u0275\u0275elementStart(6, "icon", 36);
    \u0275\u0275text(7, "content_copy");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r9 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("href", row_r9.map_id, \u0275\u0275sanitizeUrl)("title", row_r9.map_id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r9.map_label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(4, 5, "APP.CONCIERGE.MAPS_COPY_URL"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 7, "APP.CONCIERGE.MAPS_COPY_URL"));
  }
}
function MapManagerComponent_ng_template_44_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_44_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const row_r11 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.convertTo3D(row_r11));
    });
    \u0275\u0275elementStart(3, "icon", 36);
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
function MapManagerComponent_ng_template_44_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_44_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const row_r11 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editWayfinding(row_r11));
    });
    \u0275\u0275elementStart(3, "icon", 36);
    \u0275\u0275text(4, "directions");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.WAYFINDING_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.WAYFINDING_EDIT"));
  }
}
function MapManagerComponent_ng_template_44_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "a", 45)(2, "div", 12)(3, "icon", 46);
    \u0275\u0275text(4, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 47);
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_44_ng_template_12_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r14);
      const row_r11 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editLevel(row_r11));
    });
    \u0275\u0275elementStart(9, "div", 12)(10, "icon", 46);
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
function MapManagerComponent_ng_template_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "button", 38);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function MapManagerComponent_ng_template_44_Template_button_click_1_listener() {
      const row_r11 = \u0275\u0275restoreView(_r10).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editMap(row_r11));
    });
    \u0275\u0275elementStart(4, "icon", 36);
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, MapManagerComponent_ng_template_44_Conditional_6_Template, 5, 6, "button", 39);
    \u0275\u0275conditionalCreate(7, MapManagerComponent_ng_template_44_Conditional_7_Template, 5, 6, "button", 40);
    \u0275\u0275elementStart(8, "button", 41);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementStart(10, "icon", 36);
    \u0275\u0275text(11, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, MapManagerComponent_ng_template_44_ng_template_12_Template, 15, 7, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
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
    this.actions_size = computed(
      () => {
        const extra = Number(this.can_convert_3d()) + Number(this.wayfinding());
        return ["5.5rem", "7.75rem", "10.125rem"][extra];
      },
      ...ngDevMode ? [{ debugName: "actions_size" }] : (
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapManagerComponent, selectors: [["", "app-map-manager", ""]], decls: 46, vars: 51, consts: [["thumbnail_template", ""], ["name_template", ""], ["url_template", ""], ["action_template", ""], ["menu", ""], [1, "flex", "h-px", "flex-1"], [1, "flex", "h-full", "w-1/2", "min-w-0", "flex-1", "flex-col"], [1, "flex", "items-center", "space-x-2", "px-8", "pt-4"], [1, "text-2xl", "font-medium"], [1, "w-2", "flex-1"], [3, "modelChange"], ["btn", "", "ripple", "", "target", "_blank", "rel", "opener", 1, "w-52", "whitespace-nowrap", 3, "href"], [1, "flex", "items-center", "space-x-2"], [1, "pr-2"], [1, "bg-base-100", "flex", "h-20", "items-center", "space-x-2", "px-8"], [1, "no-subscript", "w-60"], [3, "ngModelChange", "ngModel", "placeholder"], ["value", ""], [3, "value"], [1, "text-sm", "opacity-70"], [1, "content-area", "relative", "flex-1"], [1, "absolute", "inset-0", "overflow-auto"], [1, "px-8"], ["density", "comfortable", 1, "text-sm", 3, "data", "empty_message", "columns", "sortable"], [1, "h-20", "w-full"], [1, "bg-base-200", "mx-3", "flex", "h-10", "w-16", "items-center", "justify-center", "overflow-hidden", "rounded"], ["loading", "lazy", 1, "max-h-full", "max-w-full", 3, "src", "alt"], [1, "text-xl", "opacity-40"], ["loading", "lazy", 1, "max-h-full", "max-w-full", 3, "error", "src", "alt"], ["type", "button", 1, "flex", "min-w-0", "items-center", "gap-2", "px-3", "text-left", 3, "click"], [1, "truncate"], ["badge-3d", "", 1, "bg-base-200", "text-base-content", "shrink-0", "rounded", "px-1.5", "text-[0.625rem]", "leading-4", "font-semibold", 3, "title"], [1, "min-w-0", "flex-1", "truncate", "font-mono", "text-xs", "opacity-60"], [1, "flex", "min-w-0", "flex-1", "items-center", "gap-1", "px-3"], ["target", "_blank", 1, "text-info", "min-w-0", "flex-1", "truncate", "font-mono", "text-xs", "underline", 3, "href", "title"], ["icon", "", "default", "", "ripple", "", 1, "shrink-0", "text-[0.8rem]", 3, "click", "appTooltip"], [1, "text-[1.5em]"], ["row-actions", ""], ["icon", "", "default", "", "ripple", "", 1, "text-[0.8rem]", 3, "click", "appTooltip"], ["icon", "", "default", "", "ripple", "", "convert-3d", "", 1, "text-[0.8rem]", 3, "appTooltip"], ["icon", "", "default", "", "ripple", "", "wayfinding", "", 1, "text-[0.8rem]", 3, "appTooltip"], ["icon", "", "default", "", "ripple", "", 1, "text-[0.8rem]", 3, "cdkMenuTriggerFor"], ["icon", "", "default", "", "ripple", "", "convert-3d", "", 1, "text-[0.8rem]", 3, "click", "appTooltip"], ["icon", "", "default", "", "ripple", "", "wayfinding", "", 1, "text-[0.8rem]", 3, "click", "appTooltip"], ["cdkMenu", ""], ["cdkMenuItem", "", "target", "_blank", "rel", "opener", 3, "href"], [1, "text-2xl"], ["cdkMenuItem", "", 3, "click"]], template: function MapManagerComponent_Template(rf, ctx) {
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
        \u0275\u0275elementStart(29, "div", 20)(30, "div", 21)(31, "div", 22);
        \u0275\u0275element(32, "simple-table", 23);
        \u0275\u0275pipe(33, "translate");
        \u0275\u0275pipe(34, "translate");
        \u0275\u0275pipe(35, "translate");
        \u0275\u0275pipe(36, "translate");
        \u0275\u0275element(37, "div", 24);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(38, MapManagerComponent_ng_template_38_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(40, MapManagerComponent_ng_template_40_Template, 6, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(42, MapManagerComponent_ng_template_42_Template, 8, 9, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(44, MapManagerComponent_ng_template_44_Template, 14, 12, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const thumbnail_template_r16 = \u0275\u0275reference(39);
        const name_template_r17 = \u0275\u0275reference(41);
        const url_template_r18 = \u0275\u0275reference(43);
        const action_template_r19 = \u0275\u0275reference(45);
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
        \u0275\u0275advance(5);
        \u0275\u0275property("data", ctx.rows())("empty_message", \u0275\u0275pipeBind1(33, 22, "APP.CONCIERGE.MAPS_EMPTY"))("columns", \u0275\u0275pureFunction5(45, _c6, \u0275\u0275pureFunction1(32, _c1, thumbnail_template_r16), \u0275\u0275pureFunction2(34, _c2, \u0275\u0275pipeBind1(34, 24, "APP.CONCIERGE.LEVELS_NAME"), name_template_r17), \u0275\u0275pureFunction1(37, _c3, \u0275\u0275pipeBind1(35, 26, "RESOURCE.BUILDING")), \u0275\u0275pureFunction2(39, _c4, \u0275\u0275pipeBind1(36, 28, "APP.CONCIERGE.LEVELS_MAP_URL"), url_template_r18), \u0275\u0275pureFunction2(42, _c5, action_template_r19, ctx.actions_size())))("sortable", true);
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
            <main class="flex h-full w-1/2 min-w-0 flex-1 flex-col">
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
                    <!-- One element scrolls both ways, so the header and the
                         pinned columns stay in view. Padding is on the inner
                         block, because pinned columns stop at the padding
                         edge of the scroller. -->
                    <div class="absolute inset-0 overflow-auto">
                        <div class="px-8">
                            <simple-table
                                class="text-sm"
                                density="comfortable"
                                [data]="rows()"
                                [empty_message]="
                                    'APP.CONCIERGE.MAPS_EMPTY' | translate
                                "
                                [columns]="[
                                    {
                                        key: 'map_id',
                                        name: ' ',
                                        content: thumbnail_template,
                                        size: '5.5rem',
                                        sortable: false,
                                    },
                                    {
                                        key: 'name',
                                        name:
                                            'APP.CONCIERGE.LEVELS_NAME'
                                            | translate,
                                        content: name_template,
                                        size: 'minmax(14rem, 1.5fr)',
                                        sticky: 'start',
                                    },
                                    {
                                        key: 'building',
                                        name: 'RESOURCE.BUILDING' | translate,
                                        size: 'minmax(10rem, 1fr)',
                                    },
                                    {
                                        key: 'map_short',
                                        name:
                                            'APP.CONCIERGE.LEVELS_MAP_URL'
                                            | translate,
                                        content: url_template,
                                        size: 'minmax(12rem, 1.5fr)',
                                    },
                                    {
                                        key: 'actions',
                                        name: ' ',
                                        content: action_template,
                                        size: actions_size(),
                                        sortable: false,
                                        sticky: 'end',
                                    },
                                ]"
                                [sortable]="true"
                            ></simple-table>
                            <div class="h-20 w-full"></div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
        <ng-template #thumbnail_template let-row="row">
            <div
                class="bg-base-200 mx-3 flex h-10 w-16 items-center justify-center overflow-hidden rounded"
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
                    <icon class="text-xl opacity-40">map</icon>
                }
            </div>
        </ng-template>
        <!-- Name, 3D badge and ID on one line. Click to copy the ID. -->
        <ng-template #name_template let-row="row" let-data="data">
            <button
                type="button"
                class="flex min-w-0 items-center gap-2 px-3 text-left"
                (click)="copyToClipboard(row.id)"
            >
                <span class="truncate">{{ data }}</span>
                @if (has_3d().has(row.map_id)) {
                    <span
                        badge-3d
                        class="bg-base-200 text-base-content shrink-0 rounded px-1.5 text-[0.625rem] leading-4 font-semibold"
                        [title]="'APP.CONCIERGE.MAPS_3D_BADGE' | translate"
                    >
                        3D
                    </span>
                }
                <span
                    class="min-w-0 flex-1 truncate font-mono text-xs opacity-60"
                >
                    {{ row.id }}
                </span>
            </button>
        </ng-template>
        <ng-template #url_template let-row="row">
            <div class="flex min-w-0 flex-1 items-center gap-1 px-3">
                <a
                    class="text-info min-w-0 flex-1 truncate font-mono text-xs underline"
                    target="_blank"
                    [href]="row.map_id"
                    [title]="row.map_id"
                >
                    {{ row.map_label }}
                </a>
                <button
                    icon
                    default
                    ripple
                    class="shrink-0 text-[0.8rem]"
                    [appTooltip]="'APP.CONCIERGE.MAPS_COPY_URL' | translate"
                    (click)="copyToClipboard(row.map_id)"
                    [attr.aria-label]="
                        'APP.CONCIERGE.MAPS_COPY_URL' | translate
                    "
                >
                    <icon class="text-[1.5em]">content_copy</icon>
                </button>
            </div>
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    (click)="editMap(row)"
                    [appTooltip]="'APP.CONCIERGE.MAPS_EDIT' | translate"
                    [attr.aria-label]="'APP.CONCIERGE.MAPS_EDIT' | translate"
                >
                    <icon class="text-[1.5em]">edit</icon>
                </button>
                @if (can_convert_3d()) {
                    <button
                        icon
                        default
                        ripple
                        convert-3d
                        class="text-[0.8rem]"
                        (click)="convertTo3D(row)"
                        [appTooltip]="convertLabel(row) | translate"
                        [attr.aria-label]="convertLabel(row) | translate"
                    >
                        <icon class="text-[1.5em]">view_in_ar</icon>
                    </button>
                }
                @if (wayfinding()) {
                    <button
                        icon
                        default
                        ripple
                        wayfinding
                        class="text-[0.8rem]"
                        (click)="editWayfinding(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.WAYFINDING_EDIT' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.WAYFINDING_EDIT' | translate
                        "
                    >
                        <icon class="text-[1.5em]">directions</icon>
                    </button>
                }
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon class="text-[1.5em]">more_vert</icon>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapManagerComponent, { className: "MapManagerComponent", filePath: "apps/concierge/src/app/map-manager/map-manager.component.ts", lineNumber: 331 });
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
    loadComponent: () => import("./map-3d-page.component-X7PNVHNL.js").then((m) => m.Map3DPageComponent),
    canActivate: [convert3dGuard],
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: ":level_id/wayfinding",
    title: "Map Management",
    loadComponent: () => import("./wayfinding-page.component-AY2KDEUC.js").then((m) => m.WayfindingPageComponent),
    canActivate: [wayfindingGuard],
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: ":level_id",
    title: "Map Management",
    loadComponent: () => import("./map-editor-page.component-5RDWG4GH.js").then((m) => m.MapEditorPageComponent),
    canDeactivate: [unsavedChangesGuard]
  }
];
export {
  ROUTES,
  convert3dGuard,
  wayfindingGuard
};
//# debugId=d0e17940-f897-5830-a6a3-b607828b7ee1
//# sourceMappingURL=map-manager.routes-3AJSZ4TY.js.map
