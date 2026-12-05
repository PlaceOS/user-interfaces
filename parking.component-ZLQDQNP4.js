import {
  ExploreParkingService,
  ExploreStateService,
  InteractiveMapComponent,
  SpacesService
} from "./chunk-R2FBNG7X.js";
import "./chunk-U7CJUIDJ.js";
import {
  VirtualKeyboardComponent,
  toSignal
} from "./chunk-AZI3CDZM.js";
import "./chunk-34RS2GRR.js";
import "./chunk-ZOKKYDP7.js";
import "./chunk-7KB3HMFM.js";
import "./chunk-GTFL6VP5.js";
import {
  Dialog
} from "./chunk-FNGFQ7YZ.js";
import "./chunk-YE5RUMBX.js";
import "./chunk-X2TXSSK6.js";
import "./chunk-QKKOD4PD.js";
import "./chunk-GBRJP2X3.js";
import "./chunk-5P5EOSQ4.js";
import "./chunk-PZW7FGJQ.js";
import "./chunk-M2MZMHSU.js";
import "./chunk-W57NKKHB.js";
import "./chunk-YKGX4RER.js";
import "./chunk-YY2UTXNC.js";
import "./chunk-JF7EGIEY.js";
import {
  OrganisationService,
  log
} from "./chunk-ISFU2FVL.js";
import {
  IconComponent
} from "./chunk-EFAMNMJZ.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-CSLZZRNH.js";
import {
  Component,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-TX5LQ3GR.js";
import "./chunk-RQBZITXC.js";

// apps/map-kiosk/src/app/parking.component.ts
var ParkingComponent = class _ParkingComponent {
  constructor() {
    this._explore = inject(ExploreStateService);
    this._parking = inject(ExploreParkingService);
    this._route = inject(ActivatedRoute);
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._router = inject(Router);
    this._spaces = inject(SpacesService);
    this._query_params = toSignal(this._route.queryParamMap);
    this._ready = signal(
      false,
      ...ngDevMode ? [{ debugName: "_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._handle_query_params = effect(
      () => {
        if (!this._ready())
          return;
        const params = this._query_params();
        if (!params)
          return;
        untracked(() => this.handleQueryParams(params));
      },
      ...ngDevMode ? [{ debugName: "_handle_query_params" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.url = this._explore.map_url;
    this.styles = this._explore.map_styles;
    this.positions = this._explore.map_positions;
    this.features = this._explore.map_features;
    this.actions = this._explore.map_actions;
    this.labels = this._explore.map_labels;
    this.options = this._explore.options;
    this.active_spaces = this._parking.active_spaces;
    this.available_spaces = this._parking.available_spaces;
    this.counts = computed(
      () => {
        const spaces = this.active_spaces();
        const available = this.available_spaces();
        return {
          total: spaces.length,
          free: available.length,
          busy: spaces.length - available.length,
          percent: spaces.length ? available.length / spaces.length * 100 : 0
        };
      },
      ...ngDevMode ? [{ debugName: "counts" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    if (location.hash.includes("public=true") || location.search.includes("public=true")) {
      this._explore.setOptions({ is_public: true });
    }
    for (let i = 0; i < 100 && !this._spaces.initialised(); i++) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    this.resetKiosk(false);
    VirtualKeyboardComponent.enabled = localStorage.getItem("OSK.enabled") === "true";
    this._ready.set(true);
  }
  /** React to changes in the route query parameters */
  handleQueryParams(params) {
    if (params.has("level")) {
      log("Explore", "Level changed to:", params.get("level"));
      this._explore.setLevel(params.get("level"));
      const level = this._org.levelWithID([params.get("level")]);
      if (!level)
        return;
      const bld = this._org.buildings.find((_) => level.parent_id === _.id);
      if (!bld)
        return;
      this._org.building = bld;
    }
    this._explore.setFeatures("_located", []);
  }
  updateZoom(zoom) {
    this._explore.setPositions(zoom, this._explore.positions.center);
  }
  updateCenter(center) {
    this._explore.setPositions(this._explore.positions.zoom, center);
  }
  resetKiosk(navigate = true) {
    if (document.activeElement?.blur)
      document.activeElement?.blur();
    const level = localStorage.getItem("KIOSK.level");
    this._explore.setPositions(1, { x: 0.5, y: 0.5 });
    if (level)
      this._explore.setLevel(level);
    this._dialog.closeAll();
    if (navigate)
      this._router.navigate(["/"]);
  }
  static {
    this.\u0275fac = function ParkingComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParkingComponent, selectors: [["parking-kiosk-view"]], features: [\u0275\u0275ProvidersFeature([ExploreStateService, ExploreParkingService])], decls: 18, vars: 11, consts: [[1, "bg-base-200", "absolute", "inset-0", "flex", "flex-col", "overflow-hidden"], [1, "bg-base-100", "flex", "w-full", "items-center", "justify-center", "space-x-2", "p-4", "text-2xl"], [1, "border-info", "text-info", "rounded-sm", "border-2"], [1, "pl-2"], [1, "text-info", "text-2xl"], [1, "border-base-300", "pointer-events-none", "relative", "w-full", "flex-1", "border-y"], [3, "zoomChange", "centerChange", "src", "zoom", "center", "styles", "features", "actions", "labels"], [1, "bg-base-100", "flex", "w-full", "flex-col", "items-center", "p-2", "leading-tight"], [1, "text-3xl"], [1, "mb-2", "opacity-30"], [1, "bg-base-300", "h-4", "w-[50vw]", "rounded-full"], [1, "bg-success", "h-full", "rounded-full"]], template: function ParkingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "icon");
        \u0275\u0275text(4, "local_parking");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 3);
        \u0275\u0275text(6, "Parking Available");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "icon", 4);
        \u0275\u0275text(8, "arrow_forward");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "main", 5)(10, "interactive-map", 6);
        \u0275\u0275listener("zoomChange", function ParkingComponent_Template_interactive_map_zoomChange_10_listener($event) {
          return ctx.updateZoom($event);
        })("centerChange", function ParkingComponent_Template_interactive_map_centerChange_10_listener($event) {
          return ctx.updateCenter($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "footer", 7)(12, "div", 8);
        \u0275\u0275text(13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 9);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 10);
        \u0275\u0275element(17, "div", 11);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("src", ctx.url())("zoom", ctx.positions()?.zoom)("center", ctx.positions()?.center)("styles", ctx.styles())("features", ctx.features())("actions", ctx.actions())("labels", ctx.labels());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Free Spaces: ", ctx.counts().free);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" Total Capacity: ", ctx.counts().total, " spaces ");
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("width", ctx.counts().percent + "%");
      }
    }, dependencies: [InteractiveMapComponent, IconComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingComponent, [{
    type: Component,
    args: [{ selector: "parking-kiosk-view", template: `
        <div class="bg-base-200 absolute inset-0 flex flex-col overflow-hidden">
            <header
                class="bg-base-100 flex w-full items-center justify-center space-x-2 p-4 text-2xl"
            >
                <div class="border-info text-info rounded-sm border-2">
                    <icon>local_parking</icon>
                </div>
                <div class="pl-2">Parking Available</div>
                <icon class="text-info text-2xl">arrow_forward</icon>
            </header>
            <main
                class="border-base-300 pointer-events-none relative w-full flex-1 border-y"
            >
                <interactive-map
                    [src]="url()"
                    [zoom]="positions()?.zoom"
                    [center]="positions()?.center"
                    (zoomChange)="updateZoom($event)"
                    (centerChange)="updateCenter($event)"
                    [styles]="styles()"
                    [features]="features()"
                    [actions]="actions()"
                    [labels]="labels()"
                ></interactive-map>
            </main>
            <footer
                class="bg-base-100 flex w-full flex-col items-center p-2 leading-tight"
            >
                <div class="text-3xl">Free Spaces: {{ counts().free }}</div>
                <div class="mb-2 opacity-30">
                    Total Capacity: {{ counts().total }} spaces
                </div>
                <div class="bg-base-300 h-4 w-[50vw] rounded-full">
                    <div
                        class="bg-success h-full rounded-full"
                        [style.width]="counts().percent + '%'"
                    ></div>
                </div>
            </footer>
        </div>
    `, providers: [ExploreStateService, ExploreParkingService], imports: [InteractiveMapComponent, IconComponent] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParkingComponent, { className: "ParkingComponent", filePath: "apps/map-kiosk/src/app/parking.component.ts", lineNumber: 71 });
})();
export {
  ParkingComponent
};
//# debugId=936c2bd1-fa69-5d03-8acd-1c040348544e
//# sourceMappingURL=parking.component-ZLQDQNP4.js.map
