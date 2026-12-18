import {
  reportUsesRegion
} from "./chunk-DUAFG7W7.js";
import {
  DateRangeFieldComponent
} from "./chunk-7KL3BVGC.js";
import {
  queryParkingSpacesInZone
} from "./chunk-QXQ6ZSEM.js";
import {
  queryDeskAssetsInZone
} from "./chunk-U2OP6GQG.js";
import {
  BuildingPipe
} from "./chunk-C4ON5NBK.js";
import {
  queryLockerAssetsInZone,
  queryLockerBankAssetsInZone
} from "./chunk-JH5367UE.js";
import {
  SelectComponent
} from "./chunk-YCJCJQ24.js";
import {
  AuthenticatedImageDirective
} from "./chunk-RXI47NSM.js";
import {
  OptionComponent
} from "./chunk-RWQCBTQO.js";
import {
  SpinnerComponent
} from "./chunk-G5RFRVEH.js";
import {
  requestSpacesForZone
} from "./chunk-AAQQWX2Y.js";
import {
  TooltipDirective
} from "./chunk-6AITLTUM.js";
import {
  FormFieldComponent
} from "./chunk-NLYVPEFE.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-MAQGSQ4E.js";
import {
  queryParamsWriter
} from "./chunk-DOCQLF62.js";
import {
  TranslatePipe
} from "./chunk-SEA5JNJK.js";
import {
  IconComponent
} from "./chunk-EI6ALASU.js";
import {
  AsyncHandler,
  OrganisationService,
  SettingsService,
  jsonList,
  themedLogo
} from "./chunk-K4US7MPE.js";
import {
  endOfDay,
  metadata_exports,
  nextValueFrom,
  orThrow,
  startOfDay
} from "./chunk-D4WGAXOH.js";
import {
  ActivatedRoute
} from "./chunk-KUSGQA2R.js";
import {
  Component,
  ContentChild,
  Input,
  NgTemplateOutlet,
  Output,
  TemplateRef,
  computed,
  contentChild,
  forwardRef,
  inject,
  input,
  output,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuerySignal,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-6ACOTTYN.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/reports/report-page.component.ts
function ReportPageComponent_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementContainer(1, 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.content());
  }
}
function ReportPageComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "p", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, ctx_r0.empty_message()), " ");
  }
}
function ReportPageComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ReportPageComponent_Conditional_7_Conditional_0_Template, 2, 1, "div")(1, ReportPageComponent_Conditional_7_Conditional_1_Template, 4, 3, "div", 6);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.has_data() ? 0 : 1);
  }
}
function ReportPageComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275element(1, "app-spinner", 9);
    \u0275\u0275elementStart(2, "p", 8);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "APP.CONCIERGE.REPORTS_LOADING"), " ");
  }
}
var ReportPageComponent = class _ReportPageComponent {
  constructor() {
    this.header = input.required(
      ...ngDevMode ? [{ debugName: "header" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.empty_message = input(
      "APP.CONCIERGE.REPORTS_EMPTY",
      ...ngDevMode ? [{ debugName: "empty_message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = input(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_data = input(
      false,
      ...ngDevMode ? [{ debugName: "has_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.content = contentChild.required(
      TemplateRef,
      ...ngDevMode ? [{ debugName: "content" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logo = themedLogo();
  }
  static {
    this.\u0275fac = function ReportPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportPageComponent, selectors: [["report-page"]], contentQueries: function ReportPageComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx.content, TemplateRef, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, hostAttrs: [1, "relative", "block", "h-1/2", "w-full", "flex-1", "overflow-auto", "print:h-auto", "print:overflow-visible"], inputs: { header: [1, "header"], empty_message: [1, "empty_message"], loading: [1, "loading"], has_data: [1, "has_data"] }, decls: 9, vars: 5, consts: [[1, "w-full"], [1, "bg-base-200", "m-4", "flex", "items-center", "rounded-sm", "p-4"], ["alt", "", "auth", "", 1, "h-12", 3, "source"], [1, "flex-1"], [1, "px-2", "text-2xl", "font-medium"], [1, "flex", "h-full", "w-full", "flex-col", "items-center", "p-8"], [1, "screen-only", "flex", "h-full", "w-full", "flex-col", "items-center", "p-8"], [3, "ngTemplateOutlet"], [1, "opacity-70"], [1, "mb-4", 3, "diameter"]], template: function ReportPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "img", 2)(3, "div", 3);
        \u0275\u0275elementStart(4, "h2", 4);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(7, ReportPageComponent_Conditional_7_Template, 2, 1)(8, ReportPageComponent_Conditional_8_Template, 5, 4, "div", 5);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("source", ctx.logo());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 3, ctx.header()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 7 : 8);
      }
    }, dependencies: [
      NgTemplateOutlet,
      SpinnerComponent,
      AuthenticatedImageDirective,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportPageComponent, [{
    type: Component,
    args: [{
      selector: "report-page",
      host: {
        class: "relative block h-1/2 w-full flex-1 overflow-auto print:h-auto print:overflow-visible"
      },
      template: `
        <div class="w-full">
            <div class="bg-base-200 m-4 flex items-center rounded-sm p-4">
                <img alt="" auth class="h-12" [source]="logo()" />
                <div class="flex-1"></div>
                <h2 class="px-2 text-2xl font-medium">
                    {{ header() | translate }}
                </h2>
            </div>
        </div>
        @if (!loading()) {
            @if (has_data()) {
                <div animate.enter="motion-fade-in">
                    <ng-container [ngTemplateOutlet]="content()" />
                </div>
            } @else {
                <div
                    class="screen-only flex h-full w-full flex-col items-center p-8"
                    animate.enter="motion-fade-in"
                >
                    <p class="opacity-70">
                        {{ empty_message() | translate }}
                    </p>
                </div>
            }
        } @else {
            <div
                class="flex h-full w-full flex-col items-center p-8"
                animate.enter="motion-fade-in"
            >
                <app-spinner [diameter]="32" class="mb-4"></app-spinner>
                <p class="opacity-70">
                    {{ 'APP.CONCIERGE.REPORTS_LOADING' | translate }}
                </p>
            </div>
        }
    `,
      imports: [
        NgTemplateOutlet,
        SpinnerComponent,
        AuthenticatedImageDirective,
        TranslatePipe
      ]
    }]
  }], null, { header: [{ type: Input, args: [{ isSignal: true, alias: "header", required: true }] }], empty_message: [{ type: Input, args: [{ isSignal: true, alias: "empty_message", required: false }] }], loading: [{ type: Input, args: [{ isSignal: true, alias: "loading", required: false }] }], has_data: [{ type: Input, args: [{ isSignal: true, alias: "has_data", required: false }] }], content: [{ type: ContentChild, args: [forwardRef(() => TemplateRef), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportPageComponent, { className: "ReportPageComponent", filePath: "apps/concierge/src/app/reports/report-page.component.ts", lineNumber: 73 });
})();

// apps/concierge/src/app/reports/reports-options.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ReportsOptionsComponent_Conditional_1_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "building");
    \u0275\u0275elementStart(3, "span", 15);
    \u0275\u0275text(4, " - ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const level_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, level_r3.parent_id)?.display_name, " ");
  }
}
function ReportsOptionsComponent_Conditional_1_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 12)(1, "div", 13);
    \u0275\u0275conditionalCreate(2, ReportsOptionsComponent_Conditional_1_For_4_Conditional_2_Template, 5, 3, "div", 14);
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const level_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", level_r3.id);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.use_region ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", level_r3.display_name || level_r3.name, " ");
  }
}
function ReportsOptionsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-form-field", 3)(1, "app-select", 11);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("ngModelChange", function ReportsOptionsComponent_Conditional_1_Template_app_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setZones($event));
    });
    \u0275\u0275repeaterCreate(3, ReportsOptionsComponent_Conditional_1_For_4_Template, 5, 3, "app-option", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.zones())("placeholder", \u0275\u0275pipeBind1(2, 2, "COMMON.LEVEL_ALL"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.levels());
  }
}
function ReportsOptionsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 32);
  }
}
function ReportsOptionsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.CONCIERGE.REPORTS_GENERATE"), " ");
  }
}
function ReportsOptionsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function ReportsOptionsComponent_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.downloadWithoutCancelled.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.loading() || !(ctx_r1.can_download() ?? ctx_r1.has_data()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "APP.CONCIERGE.REPORTS_DOWNLOAD_WITHOUT_CANCELLED"), " ");
  }
}
var RESOURCE_LEVEL_CACHE_PREFIX = "concierge:reports:resource-level:";
var resource_level_cache = /* @__PURE__ */ new Map();
var ReportsOptionsComponent = class _ReportsOptionsComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._route = inject(ActivatedRoute);
    this._setQueryParams = queryParamsWriter();
    this.loading = input(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_data = input(
      false,
      ...ngDevMode ? [{ debugName: "has_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_download = input(
      ...ngDevMode ? [void 0, { debugName: "can_download" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_filtered_download = input(
      false,
      ...ngDevMode ? [{ debugName: "allow_filtered_download" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resource_type = input(
      ...ngDevMode ? [void 0, { debugName: "resource_type" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_level_selector = input(
      false,
      ...ngDevMode ? [{ debugName: "hide_level_selector" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.printing = output();
    this.generate = output();
    this.download = output();
    this.downloadWithoutCancelled = output();
    this.zones = signal(
      [],
      ...ngDevMode ? [{ debugName: "zones" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.start = signal(
      startOfDay(Date.now()).getTime(),
      ...ngDevMode ? [{ debugName: "start" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.end = signal(
      endOfDay(Date.now()).getTime(),
      ...ngDevMode ? [{ debugName: "end" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._levels = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_levels" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({
        bld: this._org.active_building(),
        region: this._org.active_region(),
        resource_type: this.resource_type()
      }),
      defaultValue: [],
      loader: async ({ params }) => {
        const { bld, region, resource_type } = params;
        const use_region = reportUsesRegion(this._settings, resource_type);
        const scope_id = use_region ? region?.id : bld?.id;
        const levels = use_region ? this._org.levelsForRegion(region) : this._org.levelsForBuilding(bld);
        return this._levelsWithResources(levels, resource_type, scope_id);
      }
    }));
    this.levels = computed(
      () => {
        if (this.resource_type() !== "parking" || !this._levels.isLoading()) {
          return this._levels.value();
        }
        const levels = this.use_region ? this._org.levelsForRegion(this._org.active_region()) : this._org.levelsForBuilding(this._org.active_building());
        return this._parkingLevels(levels);
      },
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.setStartDate = (date) => {
      if (date instanceof Date)
        date = date.valueOf();
      this.start.set(date);
      this._navigateToDates();
    };
    this.setEndDate = (date) => {
      if (date instanceof Date)
        date = date.valueOf();
      this.end.set(endOfDay(date).valueOf());
      this._navigateToDates();
    };
    this.setZones = (zones) => {
      this.zones.set(zones);
      this._setQueryParams({ zone_ids: zones.join(",") || null });
    };
  }
  /**
   * Write both dates to the URL. The date field can change the start and
   * end in the same tick, and separate merges would each start from the
   * old URL, so the second would restore the old value.
   */
  _navigateToDates() {
    this._setQueryParams({ start: this.start(), end: this.end() });
  }
  get use_region() {
    return reportUsesRegion(this._settings, this.resource_type());
  }
  get week_start() {
    return this._settings.get("app.week_start");
  }
  async _levelsWithResources(levels, resource_type, scope_id) {
    if (!resource_type)
      return levels;
    if (resource_type === "parking") {
      levels = this._parkingLevels(levels);
    }
    if (!levels.length || !scope_id)
      return [];
    const resource_zones = await this._levelResourceZones(levels, resource_type, scope_id);
    const filtered_levels = levels.filter((level) => resource_zones.has(level.id));
    return resource_type === "parking" && !filtered_levels.length ? levels : filtered_levels;
  }
  _parkingLevels(levels) {
    return levels.filter((level) => level.tags?.includes("parking"));
  }
  _levelResourceZones(levels, resource_type, scope_id) {
    const desk_store = this._settings.get("app.desks.use_assets") ? "assets" : "metadata";
    const key = `${RESOURCE_LEVEL_CACHE_PREFIX}${resource_type}:${scope_id}:${desk_store}`;
    const cached = sessionStorage.getItem(key);
    if (cached !== null) {
      return Promise.resolve(new Set(JSON.parse(cached)));
    }
    if (!resource_level_cache.has(key)) {
      resource_level_cache.set(key, this._requestResourceZones(levels, resource_type, scope_id).then((zones) => {
        sessionStorage.setItem(key, JSON.stringify([...zones]));
        return zones;
      }).catch(() => /* @__PURE__ */ new Set()));
    }
    return resource_level_cache.get(key);
  }
  async _requestResourceZones(levels, resource_type, scope_id) {
    switch (resource_type) {
      case "desks": {
        if (this._settings.get("app.desks.use_assets")) {
          const desks = await queryDeskAssetsInZone(scope_id);
          return this._zonesForResources(desks.filter((desk) => desk.bookable));
        }
        const list = await metadata_exports.childrenMetadata({ id: scope_id, name: "desks" }).then(orThrow);
        const zones = /* @__PURE__ */ new Set();
        for (const meta of list) {
          const details = jsonList(meta.metadata?.desks?.details);
          if (details.some((desk) => desk.bookable)) {
            if (meta.zone?.id)
              zones.add(meta.zone.id);
          }
        }
        return zones;
      }
      case "events":
      case "catering": {
        const spaces = await nextValueFrom(requestSpacesForZone(scope_id));
        return this._zonesForResources(spaces);
      }
      case "parking": {
        const spaces = await queryParkingSpacesInZone(scope_id);
        return this._zonesForResources(spaces);
      }
      case "lockers": {
        const [banks, lockers] = await Promise.all([
          queryLockerBankAssetsInZone(scope_id),
          queryLockerAssetsInZone(scope_id)
        ]);
        const zones = /* @__PURE__ */ new Set();
        const bookable_bank_ids = new Set(lockers.filter((locker) => locker.bookable !== false).map((locker) => locker.parent_id));
        banks.filter((bank) => bookable_bank_ids.has(bank.id)).forEach((bank) => (bank.zones || []).forEach((zone) => zones.add(zone)));
        return zones;
      }
      default:
        return new Set(levels.map((level) => level.id));
    }
  }
  _zonesForResources(resources) {
    const zones = /* @__PURE__ */ new Set();
    for (const resource2 of resources || []) {
      if (resource2.zone_id)
        zones.add(resource2.zone_id);
      for (const zone of resource2.zones || [])
        zones.add(zone);
    }
    return zones;
  }
  async ngOnInit() {
    await this._org.waitUntilInitialised();
    this.subscription("route.query", this._route.queryParamMap.subscribe((params) => {
      const zones = params.get("zone_ids")?.split(",") || [];
      const level = zones.length ? this._org.levelWithID(zones) : null;
      if (level) {
        if (level.parent_id !== this._org.building?.id) {
          this._org.building = this._org.buildings.find((bld) => bld.id === level.parent_id);
        }
        this.zones.set(zones);
      }
      if (params.has("start"))
        this.start.set(+params.get("start"));
      if (params.has("end"))
        this.end.set(+params.get("end"));
    }));
  }
  print() {
    this.printing.emit(true);
    setTimeout(() => {
      window.print();
      this.printing.emit(false);
    }, 300);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ReportsOptionsComponent_BaseFactory;
      return function ReportsOptionsComponent_Factory(__ngFactoryType__) {
        return (\u0275ReportsOptionsComponent_BaseFactory || (\u0275ReportsOptionsComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ReportsOptionsComponent)))(__ngFactoryType__ || _ReportsOptionsComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportsOptionsComponent, selectors: [["reports-options"]], inputs: { loading: [1, "loading"], has_data: [1, "has_data"], can_download: [1, "can_download"], allow_filtered_download: [1, "allow_filtered_download"], resource_type: [1, "resource_type"], hide_level_selector: [1, "hide_level_selector"] }, outputs: { printing: "printing", generate: "generate", download: "download", downloadWithoutCancelled: "downloadWithoutCancelled" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 22, vars: 23, consts: [["startDate", ""], ["endDate", ""], [1, "border-base-200", "bg-base-100", "z-20", "flex", "h-20", "w-full", "items-center", "space-x-2", "border-b", "p-4", "print:hidden"], [1, "no-subscript", "w-60"], [3, "week_start", "from"], [3, "ngModelChange", "ngModel"], ["btn", "", "ripple", "", 3, "click", "disabled"], [3, "diameter"], [1, "flex-1"], ["btn", "", "ripple", "", 3, "disabled"], ["icon", "", "ripple", "", 1, "bg-secondary", "text-secondary-content", "h-12", "w-12", "rounded-sm", 3, "click", "disabled", "appTooltip"], ["multiple", "", 3, "ngModelChange", "ngModel", "placeholder"], [3, "value"], [1, "flex", "flex-col-reverse"], [1, "text-xs", "opacity-70"], [1, "opacity-0"]], template: function ReportsOptionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2);
        \u0275\u0275conditionalCreate(1, ReportsOptionsComponent_Conditional_1_Template, 5, 4, "app-form-field", 3);
        \u0275\u0275elementStart(2, "date-range-field", 4)(3, "input", 5, 0);
        \u0275\u0275listener("ngModelChange", function ReportsOptionsComponent_Template_input_ngModelChange_3_listener($event) {
          return $event ? ctx.setStartDate($event) : "";
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(5, "input", 5, 1);
        \u0275\u0275listener("ngModelChange", function ReportsOptionsComponent_Template_input_ngModelChange_5_listener($event) {
          return $event ? ctx.setEndDate($event) : "";
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "button", 6);
        \u0275\u0275listener("click", function ReportsOptionsComponent_Template_button_click_7_listener() {
          return ctx.generate.emit();
        });
        \u0275\u0275conditionalCreate(8, ReportsOptionsComponent_Conditional_8_Template, 1, 1, "app-spinner", 7);
        \u0275\u0275conditionalCreate(9, ReportsOptionsComponent_Conditional_9_Template, 3, 3, "p");
        \u0275\u0275elementEnd();
        \u0275\u0275element(10, "div", 8);
        \u0275\u0275conditionalCreate(11, ReportsOptionsComponent_Conditional_11_Template, 3, 4, "button", 9);
        \u0275\u0275elementStart(12, "button", 10);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275listener("click", function ReportsOptionsComponent_Template_button_click_12_listener() {
          return ctx.download.emit();
        });
        \u0275\u0275elementStart(15, "icon");
        \u0275\u0275text(16, "download");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "button", 10);
        \u0275\u0275pipe(18, "translate");
        \u0275\u0275pipe(19, "translate");
        \u0275\u0275listener("click", function ReportsOptionsComponent_Template_button_click_17_listener() {
          return ctx.print();
        });
        \u0275\u0275elementStart(20, "icon");
        \u0275\u0275text(21, "print");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.hide_level_selector() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("week_start", ctx.week_start)("from", 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.start());
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275property("ngModel", ctx.end());
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", !!ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 9 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.allow_filtered_download() ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", !(ctx.can_download() ?? ctx.has_data()))("appTooltip", \u0275\u0275pipeBind1(13, 15, "APP.CONCIERGE.REPORTS_DOWNLOAD"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 17, "APP.CONCIERGE.REPORTS_DOWNLOAD"));
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", !ctx.has_data())("appTooltip", \u0275\u0275pipeBind1(18, 19, "APP.CONCIERGE.REPORTS_PRINT"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 21, "APP.CONCIERGE.REPORTS_PRINT"));
      }
    }, dependencies: [
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      DateRangeFieldComponent,
      SpinnerComponent,
      TooltipDirective,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      IconComponent,
      TranslatePipe,
      BuildingPipe
    ], styles: ["\nbutton[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding: 0 0.85rem;\n}\nbutton[icon][disabled][_ngcontent-%COMP%] {\n  background-color: var(--%NS%neutral) !important;\n}\n/*# sourceMappingURL=reports-options.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportsOptionsComponent, [{
    type: Component,
    args: [{ selector: "reports-options", template: `
        <div
            class="border-base-200 bg-base-100 z-20 flex h-20 w-full items-center space-x-2 border-b p-4 print:hidden"
        >
            @if (!hide_level_selector()) {
                <app-form-field class="no-subscript w-60">
                    <app-select
                        [ngModel]="zones()"
                        (ngModelChange)="setZones($event)"
                        [placeholder]="'COMMON.LEVEL_ALL' | translate"
                        multiple
                    >
                        @for (level of levels(); track level.id) {
                            <app-option [value]="level.id">
                                <div class="flex flex-col-reverse">
                                    @if (use_region) {
                                        <div class="text-xs opacity-70">
                                            {{
                                                (level.parent_id | building)
                                                    ?.display_name
                                            }}
                                            <span class="opacity-0"> - </span>
                                        </div>
                                    }
                                    <div>
                                        {{ level.display_name || level.name }}
                                    </div>
                                </div>
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            }
            <date-range-field [week_start]="week_start" [from]="0">
                <input
                    #startDate
                    [ngModel]="start()"
                    (ngModelChange)="$event ? setStartDate($event) : ''"
                />
                <input
                    #endDate
                    [ngModel]="end()"
                    (ngModelChange)="$event ? setEndDate($event) : ''"
                />
            </date-range-field>
            <button
                btn
                ripple
                [disabled]="!!loading()"
                (click)="generate.emit()"
            >
                @if (loading()) {
                    <app-spinner [diameter]="32"></app-spinner>
                }
                @if (!loading()) {
                    <p>
                        {{ 'APP.CONCIERGE.REPORTS_GENERATE' | translate }}
                    </p>
                }
            </button>
            <div class="flex-1"></div>
            @if (allow_filtered_download()) {
                <button
                    btn
                    ripple
                    [disabled]="loading() || !(can_download() ?? has_data())"
                    (click)="downloadWithoutCancelled.emit()"
                >
                    {{
                        'APP.CONCIERGE.REPORTS_DOWNLOAD_WITHOUT_CANCELLED'
                            | translate
                    }}
                </button>
            }
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!(can_download() ?? has_data())"
                [appTooltip]="'APP.CONCIERGE.REPORTS_DOWNLOAD' | translate"
                (click)="download.emit()"
                [attr.aria-label]="'APP.CONCIERGE.REPORTS_DOWNLOAD' | translate"
            >
                <icon>download</icon>
            </button>
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!has_data()"
                [appTooltip]="'APP.CONCIERGE.REPORTS_PRINT' | translate"
                (click)="print()"
                [attr.aria-label]="'APP.CONCIERGE.REPORTS_PRINT' | translate"
            >
                <icon>print</icon>
            </button>
        </div>
    `, imports: [
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      DateRangeFieldComponent,
      SpinnerComponent,
      TooltipDirective,
      FormsModule,
      IconComponent,
      TranslatePipe,
      BuildingPipe
    ], styles: ["/* angular:styles/component:css;77534379ac47e680c42e8c17b0426f4500d21dbaccbf136a70bf78b6c865b913;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/reports-options.component.ts */\nbutton {\n  min-width: 0;\n  padding: 0 0.85rem;\n}\nbutton[icon][disabled] {\n  background-color: var(--neutral) !important;\n}\n/*# sourceMappingURL=reports-options.component.css.map */\n"] }]
  }], null, { loading: [{ type: Input, args: [{ isSignal: true, alias: "loading", required: false }] }], has_data: [{ type: Input, args: [{ isSignal: true, alias: "has_data", required: false }] }], can_download: [{ type: Input, args: [{ isSignal: true, alias: "can_download", required: false }] }], allow_filtered_download: [{ type: Input, args: [{ isSignal: true, alias: "allow_filtered_download", required: false }] }], resource_type: [{ type: Input, args: [{ isSignal: true, alias: "resource_type", required: false }] }], hide_level_selector: [{ type: Input, args: [{ isSignal: true, alias: "hide_level_selector", required: false }] }], printing: [{ type: Output, args: ["printing"] }], generate: [{ type: Output, args: ["generate"] }], download: [{ type: Output, args: ["download"] }], downloadWithoutCancelled: [{ type: Output, args: ["downloadWithoutCancelled"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportsOptionsComponent, { className: "ReportsOptionsComponent", filePath: "apps/concierge/src/app/reports/reports-options.component.ts", lineNumber: 176 });
})();

export {
  ReportPageComponent,
  ReportsOptionsComponent
};
//# debugId=be691e61-9ee1-52bb-9db4-f51d1c0dc75b
//# sourceMappingURL=chunk-G6XVCYTP.js.map
