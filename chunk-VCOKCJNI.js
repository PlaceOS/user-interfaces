import {
  runBulk
} from "./chunk-EWLCGHEM.js";
import {
  MapViewer,
  fittedMapHeight,
  getMapDetails
} from "./chunk-J476N3GY.js";
import {
  SpinnerComponent
} from "./chunk-FC7223TD.js";
import {
  TooltipDirective
} from "./chunk-MHJE5XIB.js";
import {
  hasMap3D
} from "./chunk-IRVSBOFO.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-MQYKH4JQ.js";
import {
  TranslatePipe
} from "./chunk-BWI54VB4.js";
import {
  IconComponent
} from "./chunk-SLQ3T2H6.js";
import {
  AsyncHandler,
  HotkeysService,
  MAP_FEATURE_DATA,
  MapService,
  MapsPeopleService,
  OrganisationService,
  SettingsService,
  Space,
  jsonEqual
} from "./chunk-E4IY4CEC.js";
import {
  calculateDistance,
  i18n,
  log,
  orThrowPage,
  randomString,
  systems_exports,
  unique
} from "./chunk-NWTPQOKH.js";
import {
  notifyError,
  notifyInfo,
  notifyWarn
} from "./chunk-ICWHD4I6.js";
import {
  CommonModule,
  Component,
  Injectable,
  Injector,
  Input,
  NgComponentOutlet,
  NgTemplateOutlet,
  NgZone,
  Output,
  TemplateRef,
  ViewChild,
  ViewChildren,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
  resource,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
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
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-BKC3Q4R6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/explore/src/lib/explore-state.service.ts
var ExploreStateService = class _ExploreStateService {
  get positions() {
    return this._positions();
  }
  get active_level() {
    return this._level();
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._initialised = this._org.initialised;
    this._active_levels = this._org.active_levels;
    this._active_building = this._org.active_building;
    this._overrides = computed(
      () => this._settings.overrides instanceof Function ? this._settings.overrides() : [],
      ...ngDevMode ? [{ debugName: "_overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level = signal(
      null,
      ...ngDevMode ? [{ debugName: "_level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._positions = signal(
      {
        zoom: 1,
        center: { x: 0.5, y: 0.5 }
      },
      ...ngDevMode ? [{ debugName: "_positions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._styles = signal(
      {},
      ...ngDevMode ? [{ debugName: "_styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._features = signal(
      {},
      ...ngDevMode ? [{ debugName: "_features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._actions = signal(
      {},
      ...ngDevMode ? [{ debugName: "_actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._labels = signal(
      {},
      ...ngDevMode ? [{ debugName: "_labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._options = signal(
      {
        is_public: false,
        disable: ["zones", "devices", "sensors"]
      },
      ...ngDevMode ? [{ debugName: "_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._message = signal(
      "",
      ...ngDevMode ? [{ debugName: "_message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level = this._level.asReadonly();
    this.message = this._message.asReadonly();
    this.locked_groups = computed(
      () => {
        this._overrides();
        return this._normaliseDisabledSetting("app.explore.disable");
      },
      ...ngDevMode ? [{ debugName: "locked_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_params = computed(() => ({
      level_id: this._level()?.id,
      initialised: this._initialised()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._spaces = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_spaces" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this._spaces_params(),
      loader: ({ params: { level_id, initialised }, abortSignal }) => initialised ? systems_exports.query({
        zone_id: [level_id || this._org.organisation.id],
        limit: 50
      }, { signal: abortSignal }).then(orThrowPage).then(({ data }) => data.map((_) => new Space(_))).catch((_) => []) : Promise.resolve([])
    }));
    this.spaces = computed(
      () => this._spaces.value() ?? [],
      ...ngDevMode ? [{ debugName: "spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_url = computed(
      () => this._level()?.map_id || "",
      ...ngDevMode ? [{ debugName: "map_url" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_positions = this._positions.asReadonly();
    this.map_features = computed(
      () => {
        this._overrides();
        const features = this._features();
        const disable = this._disabledGroups(this._options(), "features");
        let list = [];
        for (const key in features) {
          if (disable.includes(key) || key === "zones-canvas" && disable.includes("zones"))
            continue;
          list = list.concat(features[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_actions = computed(
      () => {
        this._overrides();
        const actions = this._actions();
        const disable = this._disabledGroups(this._options(), "actions");
        let list = [];
        for (const key in actions) {
          if (disable.includes(key))
            continue;
          list = list.concat(actions[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_labels = computed(
      () => {
        this._overrides();
        const labels = this._labels();
        const disable = this._disabledGroups(this._options(), "labels");
        let list = [];
        for (const key in labels) {
          if (disable.includes(key))
            continue;
          list = list.concat(labels[key]);
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "map_labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_styles = computed(
      () => {
        this._overrides();
        const styles = this._styles();
        const disable = this._disabledGroups(this._options(), "styles");
        let style_mappings = { text: { display: "none" } };
        for (const key in styles) {
          if (disable.includes(key))
            continue;
          style_mappings = __spreadValues(__spreadValues({}, style_mappings), styles[key]);
        }
        if (disable.includes("zones")) {
          style_mappings["#zones"] = { display: "none" };
          style_mappings["#Zones"] = { display: "none" };
        }
        return style_mappings;
      },
      ...ngDevMode ? [{ debugName: "map_styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = this._options.asReadonly();
    effect(() => {
      if (!this._initialised())
        return;
      const level_list = this._active_levels();
      if (!level_list)
        return;
      untracked(() => {
        const level = this._level();
        const has_level = level_list.find((lvl) => level?.id === lvl.id);
        if (!has_level && level_list.length) {
          this.setLevel(level_list[0].id);
        }
      });
    });
    effect(() => {
      if (!this._initialised())
        return;
      const bld = this._active_building();
      if (!bld)
        return;
      untracked(() => this.setOptions({}));
    });
  }
  setOptions(options) {
    const old_options = this._options();
    const disable = unique([
      ...this._normaliseDisabledOption(options.disable ?? old_options.disable),
      ...this._normaliseDisabledSetting("app.explore.disable")
    ]);
    this._options.set(__spreadProps(__spreadValues(__spreadValues({}, old_options), options), {
      disable,
      disable_styles: this._normaliseDisabledOption(options.disable_styles ?? old_options.disable_styles),
      disable_actions: this._normaliseDisabledOption(options.disable_actions ?? old_options.disable_actions),
      disable_labels: this._normaliseDisabledOption(options.disable_labels ?? old_options.disable_labels),
      disable_features: this._normaliseDisabledOption(options.disable_features ?? old_options.disable_features)
    }));
  }
  reset() {
    this._styles.set({});
    this._features.set({});
    this._labels.set({});
    this._actions.set({});
    this._options.set({
      is_public: false,
      disable: unique([
        "zones",
        "devices",
        "sensors",
        ...this._normaliseDisabledSetting("app.explore.disable")
      ])
    });
    this.setPositions(1, { x: 0.5, y: 0.5 });
  }
  setLevel(zone_id) {
    const lvl = this._org.levelWithID([zone_id]);
    if (lvl)
      this._level.set(lvl);
  }
  setStyles(name, styles) {
    this._styles.update((map) => __spreadProps(__spreadValues({}, map), { [name]: styles }));
  }
  setFeatures(name, features) {
    this._features.update((map) => __spreadProps(__spreadValues({}, map), { [name]: features }));
  }
  setActions(name, actions) {
    this._actions.update((map) => __spreadProps(__spreadValues({}, map), { [name]: actions }));
  }
  setLabels(name, labels) {
    this._labels.update((map) => __spreadProps(__spreadValues({}, map), { [name]: labels }));
  }
  setPositions(zoom, center) {
    this._positions.set({ zoom, center });
  }
  has(type, id, exclude = []) {
    if (type === "style") {
      const styles_map = untracked(this._styles);
      for (const group in styles_map) {
        if (exclude.includes(group))
          continue;
        const styles = styles_map[group];
        if (id in styles || `#${id}` in styles)
          return true;
      }
    } else if (type === "feature") {
      const feature_map = untracked(this._features);
      for (const group in feature_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of feature_map[group]) {
          if (feature.location === id)
            return true;
        }
      }
    } else if (type === "action") {
      const actions_map = untracked(this._actions);
      for (const group in actions_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of actions_map[group]) {
          if (feature.id === id)
            return true;
        }
      }
    } else if (type === "label") {
      const labels_map = untracked(this._labels);
      for (const group in labels_map) {
        if (exclude.includes(group))
          continue;
        for (const feature of labels_map[group]) {
          if (feature.location === id)
            return true;
        }
      }
    }
    return false;
  }
  /**
   * Combined list of disabled groups for the given resource type, merging
   * the current map options with the `app.explore.disable*` settings
   */
  _disabledGroups(options, type) {
    return unique([
      ...this._normaliseDisabledOption(options.disable),
      ...this._normaliseDisabledSetting("app.explore.disable"),
      ...this._normaliseDisabledOption(options[`disable_${type}`]),
      ...this._normaliseDisabledSetting(`app.explore.disable_${type}`)
    ]);
  }
  _normaliseDisabledSetting(name) {
    return this._normaliseDisabledOption(this._settings.get(name));
  }
  _normaliseDisabledOption(value) {
    if (value instanceof Array)
      return value.filter((_) => !!_);
    if (typeof value === "string") {
      return value.split(",").map((_) => _.trim()).filter((_) => !!_);
    }
    return [];
  }
  static {
    this.\u0275fac = function ExploreStateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExploreStateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExploreStateService, factory: _ExploreStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExploreStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// libs/components/src/lib/cisco-map.component.ts
var _c0 = ["map_container"];
function CiscoMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
var DEFAULT_ZOOM = 18.5;
var MAX_INIT_ATTEMPTS = 30;
var CiscoMapComponent = class _CiscoMapComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this.zone = input(
      void 0,
      ...ngDevMode ? [{ debugName: "zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = input(
      void 0,
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      void 0,
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      void 0,
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = input(
      DEFAULT_ZOOM,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = input(
      void 0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomChange = output();
    this.zoneChange = output();
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._mapContainer = viewChild.required(
      "map_container",
      ...ngDevMode ? [{ debugName: "_mapContainer" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await this._org.waitUntilInitialised();
    this._injectScript();
    this.timeout("init", () => this._initialiseMap());
  }
  _injectScript() {
    if (document.getElementById("cisco-spaces-maps-script"))
      return;
    const script = document.createElement("script");
    script.id = "cisco-spaces-maps-script";
    script.src = this._settings.get("app.explore.cisco_maps.script");
    document.body.appendChild(script);
  }
  /**
   * Start the map. Waits up to 30 seconds for the Cisco Spaces script, and
   * shows an error if a step fails.
   */
  async _initialiseMap(attempt = 1) {
    if (typeof SpacesDigitalMap !== "function") {
      if (attempt >= MAX_INIT_ATTEMPTS) {
        console.error("Cisco Spaces namespace is not defined");
        this.error.set(true);
        return;
      }
      this.timeout("init", () => this._initialiseMap(attempt + 1), 1e3);
      return;
    }
    try {
      const config = this._settings.get("app.explore.cisco_maps");
      const api_endpoint = config.api_endpoint;
      const headers = { "x-api-key": config.access_token };
      const b_resp = await fetch(`${api_endpoint}/buildings`, {
        method: "POST",
        headers
      });
      if (!b_resp.ok)
        throw new Error("Failed to load buildings");
      const { result } = await b_resp.json();
      const bld = result?.buildings?.[0];
      if (!bld)
        throw new Error("No building found");
      const query = new URLSearchParams({ building_id: bld.id });
      const resp = await fetch(`${api_endpoint}/sessionKey?${query}`, {
        method: "GET",
        headers
      });
      if (!resp.ok)
        throw new Error("Failed to load session key");
      const { session_key } = await resp.json();
      this._map = new SpacesDigitalMap({
        mapContainer: "cisco-map-container",
        sessionKey: session_key,
        tenantId: result.hashed_tenant_id,
        locationId: bld.hashed_id,
        defaultFloor: bld.floors?.[0]?.levelIndex,
        initialPos: bld.coordinates,
        initialZoom: 20,
        initialPitch: 65,
        initialBearing: 118,
        poiLegendHolder: "poi-switch"
      });
      console.log("Map initialized", this._map);
    } catch (e) {
      console.error("[CISCO] Failed to initialise map.", e);
      this.error.set(true);
    }
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275CiscoMapComponent_BaseFactory;
      return function CiscoMapComponent_Factory(__ngFactoryType__) {
        return (\u0275CiscoMapComponent_BaseFactory || (\u0275CiscoMapComponent_BaseFactory = \u0275\u0275getInheritedFactory(_CiscoMapComponent)))(__ngFactoryType__ || _CiscoMapComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CiscoMapComponent, selectors: [["cisco-map"]], viewQuery: function CiscoMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._mapContainer, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { zone: [1, "zone"], metadata: [1, "metadata"], options: [1, "options"], focus: [1, "focus"], zoom: [1, "zoom"], reset: [1, "reset"] }, outputs: { zoomChange: "zoomChange", zoneChange: "zoneChange" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 1, consts: [["map_container", ""], ["id", "cisco-map-container", 1, "absolute", "inset-0", "z-0"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], [1, "opacity-30"]], template: function CiscoMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, CiscoMapComponent_Conditional_2_Template, 4, 3, "div", 2);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 2 : -1);
      }
    }, dependencies: [TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CiscoMapComponent, [{
    type: Component,
    args: [{ selector: "cisco-map", template: `
        <div
            #map_container
            id="cisco-map-container"
            class="absolute inset-0 z-0"
        ></div>
        @if (error()) {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                </div>
            </div>
        }
    `, imports: [TranslatePipe] }]
  }], null, { zone: [{ type: Input, args: [{ isSignal: true, alias: "zone", required: false }] }], metadata: [{ type: Input, args: [{ isSignal: true, alias: "metadata", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }], zoomChange: [{ type: Output, args: ["zoomChange"] }], zoneChange: [{ type: Output, args: ["zoneChange"] }], _mapContainer: [{ type: ViewChild, args: ["map_container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CiscoMapComponent, { className: "CiscoMapComponent", filePath: "libs/components/src/lib/cisco-map.component.ts", lineNumber: 47 });
})();

// libs/components/src/lib/map-line-layer.ts
var SVG_NS = "http://www.w3.org/2000/svg";
var DEFAULT_COLOR = "var(--secondary, #2563eb)";
var DASH = [1, 10];
var MapLineLayer = class {
  /** @param animate Whether the dots of a line move along it */
  constructor(_animate) {
    this._animate = _animate;
    this._lines = [];
    this._paths = [];
    this.element = document.createElementNS(SVG_NS, "svg");
    this.element.setAttribute("aria-hidden", "true");
    this.element.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible";
  }
  setLines(lines) {
    this._lines = lines;
    this.element.replaceChildren();
    this._paths = lines.map((item) => {
      const color = item.color || DEFAULT_COLOR;
      const casing = this._path("var(--base-100, #fff)", 9);
      const line = this._path(color, 5);
      const end = this._path(color, 14);
      line.setAttribute("stroke-dasharray", DASH.join(" "));
      const group = document.createElementNS(SVG_NS, "g");
      if (item.opacity !== void 0) {
        group.setAttribute("opacity", `${item.opacity}`);
      }
      if (this._animate) {
        const flow = document.createElementNS(SVG_NS, "animate");
        flow.setAttribute("attributeName", "stroke-dashoffset");
        flow.setAttribute("from", "0");
        flow.setAttribute("to", `${-(DASH[0] + DASH[1])}`);
        flow.setAttribute("dur", "0.8s");
        flow.setAttribute("repeatCount", "indefinite");
        line.appendChild(flow);
      }
      group.append(casing, line, end);
      this.element.append(group);
      return { casing, line, end };
    });
  }
  /** Draw the lines for the view the projection describes */
  draw(project) {
    for (let i = 0; i < this._lines.length; i++) {
      const { points } = this._lines[i];
      const paths = this._paths[i];
      let d = "";
      let pen_down = false;
      for (const point of points) {
        const at = project(point);
        if (!at) {
          pen_down = false;
          continue;
        }
        d += `${pen_down ? "L" : "M"}${round(at.x)} ${round(at.y)}`;
        pen_down = true;
      }
      const last = points.length ? project(points[points.length - 1]) : null;
      setPath(paths.casing, d);
      setPath(paths.line, d);
      setPath(paths.end, last ? `M${round(last.x)} ${round(last.y)}h0` : "");
    }
  }
  destroy() {
    this.element.remove();
  }
  _path(color, width) {
    const path = document.createElementNS(SVG_NS, "path");
    path.style.cssText = `fill:none;stroke:${color};stroke-width:${width}px;stroke-linecap:round;stroke-linejoin:round`;
    return path;
  }
};
function setPath(path, d) {
  if (path.getAttribute("d") !== d)
    path.setAttribute("d", d);
}
function round(value) {
  return Math.round(value * 10) / 10;
}

// libs/components/src/lib/map-zoom-controls.component.ts
function MapZoomControlsComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.isometric.set(!ctx_r2.isometric());
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.rotate.emit(-45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(8, "icon");
    \u0275\u0275text(9, "rotate_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 8);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Conditional_1_Template_button_click_10_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.rotate.emit(45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "rotate_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-base-200", ctx_r2.isometric())("text-secondary", ctx_r2.isometric());
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 11, ctx_r2.isometric() ? "EXPLORE.ISOMETRIC_UNLOCK" : "EXPLORE.ISOMETRIC_LOCK"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 13, ctx_r2.isometric() ? "EXPLORE.ISOMETRIC_UNLOCK" : "EXPLORE.ISOMETRIC_LOCK"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.isometric() ? "lock" : "view_in_ar");
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 15, "EXPLORE.ROTATE_LEFT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 17, "EXPLORE.ROTATE_LEFT"));
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(11, 19, "EXPLORE.ROTATE_RIGHT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 21, "EXPLORE.ROTATE_RIGHT"));
  }
}
function MapZoomControlsComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 16);
  }
}
function MapZoomControlsComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.mode() === "3d" ? "2D" : "3D", " ");
  }
}
function MapZoomControlsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275conditionalCreate(1, MapZoomControlsComponent_Conditional_1_Conditional_1_Template, 15, 23);
    \u0275\u0275elementStart(2, "button", 4);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("click", function MapZoomControlsComponent_Conditional_1_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.mode.set(ctx_r2.mode() === "3d" ? "2d" : "3d");
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275conditionalCreate(5, MapZoomControlsComponent_Conditional_1_Conditional_5_Template, 1, 1, "app-spinner", 5)(6, MapZoomControlsComponent_Conditional_1_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.mode() === "3d" && !ctx_r2.loading3d() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(3, 5, ctx_r2.loading3d() ? "EXPLORE.VIEW_3D_LOADING" : ctx_r2.mode() === "3d" ? "EXPLORE.VIEW_2D" : "EXPLORE.VIEW_3D"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 7, ctx_r2.loading3d() ? "EXPLORE.VIEW_3D_LOADING" : ctx_r2.mode() === "3d" ? "EXPLORE.VIEW_2D" : "EXPLORE.VIEW_3D"))("aria-busy", ctx_r2.loading3d());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.loading3d() ? 5 : 6);
  }
}
var MAP_ZOOM_STEP = 1.25;
var MapZoomControlsComponent = class _MapZoomControlsComponent {
  constructor() {
    this.step = MAP_ZOOM_STEP;
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = model(
      "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = model(
      false,
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can3d = input(
      false,
      ...ngDevMode ? [{ debugName: "can3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading3d = input(
      false,
      ...ngDevMode ? [{ debugName: "loading3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rotate = output();
  }
  static {
    this.\u0275fac = function MapZoomControlsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapZoomControlsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapZoomControlsComponent, selectors: [["map-zoom-controls"]], inputs: { zoom: [1, "zoom"], reset: [1, "reset"], mode: [1, "mode"], isometric: [1, "isometric"], can3d: [1, "can3d"], loading3d: [1, "loading3d"] }, outputs: { zoom: "zoomChange", reset: "resetChange", mode: "modeChange", isometric: "isometricChange", rotate: "rotate" }, decls: 18, vars: 19, consts: [[1, "absolute", "right-2", "bottom-16", "flex", "flex-col", "gap-2"], ["view-group", "", 1, "bg-base-100", "divide-base-300", "border-base-300", "flex", "flex-col", "divide-y", "overflow-hidden", "rounded-lg", "border", "shadow-md"], [1, "bg-base-100", "divide-base-300", "border-base-300", "flex", "flex-col", "divide-y", "overflow-hidden", "rounded-lg", "border", "shadow-md"], ["icon", "", "ripple", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "toggle-3d", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", "text-sm", "font-semibold", 3, "click", "appTooltip"], [1, "mx-auto", 3, "diameter"], ["icon", "", "ripple", "", "toggle-isometric", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "rotate-left", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], ["icon", "", "ripple", "", "rotate-right", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"]], template: function MapZoomControlsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, MapZoomControlsComponent_Conditional_1_Template, 7, 9, "div", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "button", 3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_3_listener($event) {
          ctx.zoom.set(ctx.zoom() * ctx.step);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(6, "icon");
        \u0275\u0275text(7, "add");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "button", 3);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_8_listener($event) {
          ctx.zoom.set(ctx.zoom() / ctx.step);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(11, "icon");
        \u0275\u0275text(12, "remove");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "button", 3);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275listener("click", function MapZoomControlsComponent_Template_button_click_13_listener($event) {
          ctx.reset.set(ctx.reset() + 1);
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(16, "icon");
        \u0275\u0275text(17, "refresh");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.can3d() ? 1 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(4, 7, "EXPLORE.ZOOM_IN"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 9, "EXPLORE.ZOOM_IN"));
        \u0275\u0275advance(5);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(9, 11, "EXPLORE.ZOOM_OUT"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 13, "EXPLORE.ZOOM_OUT"));
        \u0275\u0275advance(5);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(14, 15, "EXPLORE.ZOOM_RESET"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(15, 17, "EXPLORE.ZOOM_RESET"));
      }
    }, dependencies: [IconComponent, TooltipDirective, SpinnerComponent, TranslatePipe], styles: ["\nbutton[_ngcontent-%COMP%] {\n  border-radius: 0;\n}\n/*# sourceMappingURL=map-zoom-controls.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapZoomControlsComponent, [{
    type: Component,
    args: [{ selector: "map-zoom-controls", template: `
        <div class="absolute right-2 bottom-16 flex flex-col gap-2">
            <!-- The view controls and the zoom controls are separate groups -->
            @if (can3d()) {
                <div
                    view-group
                    class="bg-base-100 divide-base-300 border-base-300 flex flex-col divide-y overflow-hidden rounded-lg border shadow-md"
                >
                    <!-- The 3D controls do nothing until the 3D view is on show -->
                    @if (mode() === '3d' && !loading3d()) {
                        <button
                            icon
                            ripple
                            toggle-isometric
                            [appTooltip]="
                                (isometric()
                                    ? 'EXPLORE.ISOMETRIC_UNLOCK'
                                    : 'EXPLORE.ISOMETRIC_LOCK'
                                ) | translate
                            "
                            [attr.aria-label]="
                                (isometric()
                                    ? 'EXPLORE.ISOMETRIC_UNLOCK'
                                    : 'EXPLORE.ISOMETRIC_LOCK'
                                ) | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            [class.bg-base-200]="isometric()"
                            [class.text-secondary]="isometric()"
                            (click)="
                                isometric.set(!isometric());
                                $event.stopPropagation()
                            "
                        >
                            <icon>{{
                                isometric() ? 'lock' : 'view_in_ar'
                            }}</icon>
                        </button>
                        <button
                            icon
                            ripple
                            rotate-left
                            [appTooltip]="'EXPLORE.ROTATE_LEFT' | translate"
                            [attr.aria-label]="
                                'EXPLORE.ROTATE_LEFT' | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            (click)="rotate.emit(-45); $event.stopPropagation()"
                        >
                            <icon>rotate_left</icon>
                        </button>
                        <button
                            icon
                            ripple
                            rotate-right
                            [appTooltip]="'EXPLORE.ROTATE_RIGHT' | translate"
                            [attr.aria-label]="
                                'EXPLORE.ROTATE_RIGHT' | translate
                            "
                            appTooltipPosition="left"
                            class="hover:bg-base-200"
                            (click)="rotate.emit(45); $event.stopPropagation()"
                        >
                            <icon>rotate_right</icon>
                        </button>
                    }
                    <!-- The toggle sits last so it keeps its place when the 3D controls show -->
                    <button
                        icon
                        ripple
                        toggle-3d
                        [appTooltip]="
                            (loading3d()
                                ? 'EXPLORE.VIEW_3D_LOADING'
                                : mode() === '3d'
                                  ? 'EXPLORE.VIEW_2D'
                                  : 'EXPLORE.VIEW_3D'
                            ) | translate
                        "
                        [attr.aria-label]="
                            (loading3d()
                                ? 'EXPLORE.VIEW_3D_LOADING'
                                : mode() === '3d'
                                  ? 'EXPLORE.VIEW_2D'
                                  : 'EXPLORE.VIEW_3D'
                            ) | translate
                        "
                        [attr.aria-busy]="loading3d()"
                        appTooltipPosition="left"
                        class="hover:bg-base-200 text-sm font-semibold"
                        (click)="
                            mode.set(mode() === '3d' ? '2d' : '3d');
                            $event.stopPropagation()
                        "
                    >
                        @if (loading3d()) {
                            <app-spinner class="mx-auto" [diameter]="16" />
                        } @else {
                            {{ mode() === '3d' ? '2D' : '3D' }}
                        }
                    </button>
                </div>
            }
            <div
                class="bg-base-100 divide-base-300 border-base-300 flex flex-col divide-y overflow-hidden rounded-lg border shadow-md"
            >
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_IN' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_IN' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="zoom.set(zoom() * step); $event.stopPropagation()"
                >
                    <icon>add</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_OUT' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_OUT' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="zoom.set(zoom() / step); $event.stopPropagation()"
                >
                    <icon>remove</icon>
                </button>
                <button
                    icon
                    ripple
                    [appTooltip]="'EXPLORE.ZOOM_RESET' | translate"
                    [attr.aria-label]="'EXPLORE.ZOOM_RESET' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="reset.set(reset() + 1); $event.stopPropagation()"
                >
                    <icon>refresh</icon>
                </button>
            </div>
        </div>
    `, imports: [IconComponent, TranslatePipe, TooltipDirective, SpinnerComponent], styles: ["/* angular:styles/component:css;3acd8ef39876159d073e8897fa9cab043ba04b0b5279b833ba6e69fa287e4f39;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/map-zoom-controls.component.ts */\nbutton {\n  border-radius: 0;\n}\n/*# sourceMappingURL=map-zoom-controls.component.css.map */\n"] }]
  }], null, { zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }, { type: Output, args: ["modeChange"] }], isometric: [{ type: Input, args: [{ isSignal: true, alias: "isometric", required: false }] }, { type: Output, args: ["isometricChange"] }], can3d: [{ type: Input, args: [{ isSignal: true, alias: "can3d", required: false }] }], loading3d: [{ type: Input, args: [{ isSignal: true, alias: "loading3d", required: false }] }], rotate: [{ type: Output, args: ["rotate"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapZoomControlsComponent, { className: "MapZoomControlsComponent", filePath: "libs/components/src/lib/map-zoom-controls.component.ts", lineNumber: 166 });
})();

// libs/components/src/lib/dynamic-map.component.ts
var _c02 = ["mapContainer"];
var _c1 = ["feature"];
var _c2 = ["*"];
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.selector;
var _forTrack2 = ($index, $item) => $item.name;
var _forTrack3 = ($index, $item) => $item.text;
var _forTrack4 = ($index, $item) => $item.track_id || $index;
function DynamicMapComponent_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 48);
  }
}
function DynamicMapComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
function DynamicMapComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DynamicMapComponent_Conditional_3_Conditional_0_Template, 1, 1, "app-spinner", 7);
    \u0275\u0275conditionalCreate(1, DynamicMapComponent_Conditional_3_Conditional_1_Template, 4, 3, "div", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.loading() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.error() ? 1 : -1);
  }
}
function DynamicMapComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_EMPTY"), " ");
  }
}
function DynamicMapComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "map-zoom-controls", 9);
    \u0275\u0275listener("zoomChange", function DynamicMapComponent_Conditional_6_Template_map_zoom_controls_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.zoomTo($event));
    });
    \u0275\u0275twoWayListener("resetChange", function DynamicMapComponent_Conditional_6_Template_map_zoom_controls_resetChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.reset, $event) || (ctx_r0.reset = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("zoom", ctx_r0.zoom());
    \u0275\u0275twoWayProperty("reset", ctx_r0.reset);
  }
}
function DynamicMapComponent_Conditional_7_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function DynamicMapComponent_Conditional_7_For_5_Template_button_click_0_listener() {
      const section_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleDebugSection(section_r4.key));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-white/30", ctx_r0.debug_section() === section_r4.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", section_r4.key, " (", section_r4.count, ") ");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 18);
  }
  if (rf & 2) {
    const prop_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("background", prop_r6.color);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Conditional_3_Template, 1, 2, "span", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prop_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(" " + prop_r6.name + ": " + prop_r6.value + ";");
    \u0275\u0275advance();
    \u0275\u0275conditional(prop_r6.color ? 3 : -1);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_For_3_Template, 4, 2, "div", 16, _forTrack2);
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(block_r7.selector + " {");
    \u0275\u0275advance();
    \u0275\u0275repeater(block_r7.props);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate("}");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.debug_filter().trim() ? "No matches" : "No styles");
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_For_1_Template, 6, 2, null, null, _forTrack1, false, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_ForEmpty_2_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r0.debug_style_blocks());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, " [missing on map] ");
    \u0275\u0275elementEnd();
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275listener("mouseenter", function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template_div_mouseenter_0_listener() {
      const entry_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.highlightDebugEntry(entry_r9));
    })("mouseleave", function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template_div_mouseleave_0_listener() {
      const entry_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.clearDebugHighlight(entry_r9));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Conditional_3_Template, 2, 0, "span", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r9 = ctx.$implicit;
    \u0275\u0275classProp("bg-red-500/20", entry_r9.missing)("text-red-200", entry_r9.missing)("cursor-default", entry_r9.ref);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r9.text);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r9.missing ? 3 : -1);
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.debug_detail_empty_text());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_For_1_Template, 4, 8, "div", 19, _forTrack3, false, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_ForEmpty_2_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r0.debug_detail_entries());
  }
}
function DynamicMapComponent_Conditional_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 14);
    \u0275\u0275twoWayListener("ngModelChange", function DynamicMapComponent_Conditional_7_Conditional_6_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.debug_filter, $event) || (ctx_r0.debug_filter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(1, "div", 15);
    \u0275\u0275conditionalCreate(2, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_2_Template, 3, 1)(3, DynamicMapComponent_Conditional_7_Conditional_6_Conditional_3_Template, 3, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.debug_filter);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.debug_section() === "styles" ? 2 : 3);
  }
}
function DynamicMapComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11);
    \u0275\u0275repeaterCreate(4, DynamicMapComponent_Conditional_7_For_5_Template, 2, 4, "button", 12, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DynamicMapComponent_Conditional_7_Conditional_6_Template, 4, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.debug_text(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.debug_sections());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.debug_section() ? 6 : -1);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_ng_container_0_Template, 1, 0, "ng-container", 24);
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext(2);
    const element_r11 = ctx_r9.$implicit;
    const \u0275$index_82_r12 = ctx_r9.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngComponentOutlet", element_r11.content)("ngComponentOutletInjector", ctx_r0.injectors()[\u0275$index_82_r12]);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 23);
  }
  if (rf & 2) {
    const element_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("innerHTML", element_r11.content, \u0275\u0275sanitizeHtml);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_ng_container_0_Template, 1, 0, "ng-container", 25);
  }
  if (rf & 2) {
    const element_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("ngTemplateOutlet", element_r11.content)("ngTemplateOutletContext", element_r11.data);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 22, 1);
    \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_3_Template, 1, 2, "ng-container")(4, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_4_Template, 1, 1, "div", 23)(5, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Case_5_Template, 1, 2, "ng-container");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const element_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("el-id", element_r11.location)("track-id", element_r11.track_id);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = ctx_r0.contentType(element_r11.content)) === "component" ? 3 : tmp_17_0 === "html" ? 4 : 5);
  }
}
function DynamicMapComponent_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DynamicMapComponent_Conditional_8_For_2_Conditional_0_Template, 6, 3, "div");
  }
  if (rf & 2) {
    const element_r11 = ctx.$implicit;
    \u0275\u0275conditional(element_r11 ? 0 : -1);
  }
}
function DynamicMapComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, DynamicMapComponent_Conditional_8_For_2_Template, 1, 1, null, null, _forTrack4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.features());
  }
}
var ZOOM_DURATION = 220;
var COVER_TIMEOUT = 4e3;
function reducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function copyOf(canvas) {
  if (!canvas.width || !canvas.height)
    return null;
  const copy = document.createElement("canvas");
  copy.width = canvas.width;
  copy.height = canvas.height;
  const context = copy.getContext("2d");
  if (!context)
    return null;
  context.drawImage(canvas, 0, 0);
  return copy;
}
var DynamicMapComponent = class _DynamicMapComponent {
  toggleDebugSection(section) {
    this.debug_section.update((current) => current === section ? null : section);
  }
  highlightDebugEntry(entry) {
    if (!entry.ref || entry.missing)
      return;
    this._map_viewer?.setDebugHighlight(entry.ref);
  }
  clearDebugHighlight(entry) {
    if (!entry.ref || entry.missing)
      return;
    this._map_viewer?.setDebugHighlight("");
  }
  constructor() {
    this._injector = inject(Injector);
    this._zone = inject(NgZone);
    this._map_viewer = null;
    this._viewer_version = signal(
      0,
      ...ngDevMode ? [{ debugName: "_viewer_version" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._zoom_frame = null;
    this._zoom_target = 1;
    this._cover = null;
    this._viewer_request = 0;
    this._line_layer = new MapLineLayer(!reducedMotion());
    this._last_src = "";
    this._map_container = viewChild(
      "mapContainer",
      ...ngDevMode ? [{ debugName: "_map_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._feature_elements = viewChildren("feature", __spreadValues({}, ngDevMode ? { debugName: "_feature_elements" } : (
      /* istanbul ignore next */
      {}
    )));
    this.src = input(
      "",
      ...ngDevMode ? [{ debugName: "src" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.center = model(
      { x: 0.5, y: 0.5 },
      ...ngDevMode ? [{ debugName: "center" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fixedResolution = input(
      0,
      ...ngDevMode ? [{ debugName: "fixedResolution" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug = model(
      false,
      ...ngDevMode ? [{ debugName: "debug" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.styles = input(
      {},
      ...ngDevMode ? [{ debugName: "styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = input(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labels = input(
      [],
      ...ngDevMode ? [{ debugName: "labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = input(
      [],
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.actions = input(
      [],
      ...ngDevMode ? [{ debugName: "actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      {},
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      "",
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = input(
      "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = input(
      false,
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mapInfo = output();
    this.mode3dFailed = output();
    this.loading3d = output();
    this._loading_3d = false;
    this.injectors = signal(
      [],
      ...ngDevMode ? [{ debugName: "injectors" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_interactive = computed(
      () => {
        const { disable_pan, disable_zoom } = this.options() || {};
        return !(disable_pan && disable_zoom);
      },
      ...ngDevMode ? [{ debugName: "is_interactive" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._element_mappings = signal(
      null,
      ...ngDevMode ? [{ debugName: "_element_mappings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._hotkey_sub = inject(HotkeysService).listen(["Control", "Alt", "Shift", "KeyG"], () => this.debug.update((state) => !state));
    this._debug_state = signal(
      null,
      ...ngDevMode ? [{ debugName: "_debug_state" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_text = computed(
      () => {
        const state = this._debug_state();
        if (!state)
          return "";
        const center = this.center();
        const status = this.error() ? "error" : this.loading() ? "loading" : this.src() ? "ready" : "no map";
        return [
          "MAP DEBUG (Ctrl+Alt+Shift+G)",
          `src:      ${this._middleTruncate(this.src().split("/").pop() || "\u2014", 36)}`,
          `status:   ${status}`,
          `texture:  ${state.texture} (${state.texture_mode})`,
          `aspect:   ${state.aspect}`,
          `view:     ${state.view}`,
          `zoom:     ${this.zoom().toFixed(2)}`,
          `center:   ${center.x.toFixed(3)}, ${center.y.toFixed(3)}`,
          `pointer:  ${state.pointer}`,
          `hover:    ${state.hover}`,
          `elements: ${state.elements}`,
          `overlays: ${state.overlays}`,
          `draw:     ${state.draw}`,
          ...state.extra
        ].join("\n");
      },
      ...ngDevMode ? [{ debugName: "debug_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_section = signal(
      null,
      ...ngDevMode ? [{ debugName: "debug_section" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_filter = signal(
      "",
      ...ngDevMode ? [{ debugName: "debug_filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_sections = computed(
      () => [
        { key: "styles", count: Object.keys(this.styles() || {}).length },
        { key: "features", count: (this.features() || []).length },
        { key: "labels", count: (this.labels() || []).length },
        { key: "actions", count: (this.actions() || []).length }
      ],
      ...ngDevMode ? [{ debugName: "debug_sections" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_style_blocks = computed(
      () => {
        if (this.debug_section() !== "styles")
          return [];
        const blocks = Object.entries(this.styles() || {}).map(([selector, style]) => ({
          selector,
          props: Object.entries(style).map(([name, value]) => {
            const value_text = `${value}`;
            const color = value_text.replace("!important", "").trim();
            return {
              name,
              value: value_text,
              color: typeof CSS !== "undefined" && CSS.supports("color", color) ? color : ""
            };
          })
        }));
        const filter = this.debug_filter().trim().toLowerCase();
        if (!filter)
          return blocks;
        return blocks.filter(({ selector, props }) => selector.toLowerCase().includes(filter) || props.some((prop) => `${prop.name}: ${prop.value}`.toLowerCase().includes(filter)));
      },
      ...ngDevMode ? [{ debugName: "debug_style_blocks" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_detail_entries = computed(
      () => {
        const section = this.debug_section();
        let entries;
        switch (section) {
          case "features":
            entries = this._describeFeatures();
            break;
          case "labels":
            entries = this._describeLabels();
            break;
          case "actions":
            entries = this._describeActions();
            break;
          default:
            return [];
        }
        const filter = this.debug_filter().trim().toLowerCase();
        if (filter) {
          entries = entries.filter((entry) => entry.text.toLowerCase().includes(filter));
        }
        return entries;
      },
      ...ngDevMode ? [{ debugName: "debug_detail_entries" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.debug_detail_empty_text = computed(
      () => {
        const section = this.debug_section();
        const filter = this.debug_filter().trim();
        return filter ? "No matches" : `No ${section}`;
      },
      ...ngDevMode ? [{ debugName: "debug_detail_empty_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load3DViewer = () => import("./viewer-JHQVRG2W.js").then((m) => m.Map3DViewer);
    effect(() => {
      this._viewer_version();
      const src = this.src();
      if (src && this._map_viewer) {
        if (this._last_src && this._last_src !== src) {
          this.zoom.set(1);
          this.center.set({ x: 0.5, y: 0.5 });
        }
        this._last_src = src;
        this._loadMap(src);
      }
    });
    effect(() => {
      this._viewer_version();
      const styles = this.styles() || {};
      if (this._map_viewer) {
        this._applyStyles(styles);
      }
    });
    effect(() => {
      const lines = this.lines() || [];
      this._viewer_version();
      this._line_layer.setLines(lines);
      this._drawLines();
    });
    effect(() => {
      const features = this.features() || [];
      const labels = this.labels() || [];
      const feature_elements = this._feature_elements();
      this._viewer_version();
      if (this._map_viewer) {
        this._applyOverlays(features, labels, feature_elements);
      }
    });
    effect(() => {
      this.features();
      this._updateInjectors();
    });
    effect(() => {
      this._viewer_version();
      const actions = this.actions() || [];
      if (this._map_viewer) {
        this._applyActions(actions);
      }
    });
    effect(() => {
      this._viewer_version();
      const zoom_val = this.zoom() ?? 1;
      const viewer = this._map_viewer;
      if (!viewer)
        return;
      if (this._zoom_frame !== null) {
        if (zoom_val === this._zoom_target)
          return;
        this._cancelZoom();
      }
      viewer.setZoom(zoom_val);
      if (viewer.zoom !== zoom_val)
        this.zoom.set(viewer.zoom);
    });
    effect(() => {
      this._viewer_version();
      const center_val = this.center() ?? { x: 0.5, y: 0.5 };
      const viewer = this._map_viewer;
      if (!viewer)
        return;
      viewer.setCenter(__spreadValues({}, center_val));
      const { x, y } = viewer.center;
      if (x !== center_val.x || y !== center_val.y) {
        this.center.set({ x, y });
      }
    });
    effect(() => {
      this._viewer_version();
      const megapixels = this.fixedResolution() ?? 0;
      this._map_viewer?.setFixedResolution(megapixels);
    });
    effect(() => {
      this._viewer_version();
      const options = this.options();
      this._map_viewer?.setOptions(options || {});
    });
    effect(() => {
      if (this.reset() > 0) {
        this.zoom.set(1);
        this.center.set({ x: 0.5, y: 0.5 });
        const viewer = untracked(() => this._map_viewer);
        if (viewer && "resetView" in viewer)
          viewer.resetView();
      }
    });
    effect(() => {
      const mode = this.mode();
      untracked(() => this._useViewer(mode));
    });
    effect(() => {
      this._viewer_version();
      const isometric = this.isometric();
      const viewer = this._map_viewer;
      if (viewer && "setIsometric" in viewer) {
        viewer.setIsometric(isometric);
      }
    });
    effect(() => {
      this._viewer_version();
      const focus = this.focus();
      if (focus && this._element_mappings()) {
        this._map_viewer?.focusOn(focus);
      }
    });
    effect((onCleanup) => {
      this._viewer_version();
      this._map_viewer?.setDebug(this.debug());
      if (!this.debug()) {
        this._debug_state.set(null);
        this.debug_section.set(null);
        this.debug_filter.set("");
        return;
      }
      const update = () => {
        const viewer = this._map_viewer;
        if (!viewer)
          return;
        const image = viewer.map_image;
        const info = viewer.debug_info;
        this._debug_state.set({
          texture: image ? `${image.width}\xD7${image.height}` : "none",
          texture_mode: viewer.texture_mode,
          aspect: (viewer.map?.aspect_ratio || 1).toFixed(3),
          view: `${viewer.container.clientWidth}\xD7${viewer.container.clientHeight}`,
          pointer: info.pointer ? `${info.pointer.x.toFixed(3)}, ${info.pointer.y.toFixed(3)}` : "\u2014",
          hover: info.hover_id ? `#${info.hover_id}` : "\u2014",
          elements: viewer.map?.element_bounds.size || 0,
          overlays: viewer.overlay_count,
          draw: `${info.last_draw_ms.toFixed(1)}ms \xB7 ${info.draws_last_second}/s`,
          extra: "setAngles" in viewer ? this._debug3D(viewer) : []
        });
      };
      update();
      const interval = setInterval(update, 250);
      onCleanup(() => clearInterval(interval));
    });
  }
  ngOnInit() {
    this._useViewer(this.mode());
  }
  ngOnDestroy() {
    this._cancelZoom();
    this._viewer_request++;
    this._hotkey_sub.unsubscribe();
    this._map_viewer?.destroy();
    this._map_viewer = null;
    this._line_layer.destroy();
  }
  /** Draw the lines for the view of the viewer */
  _drawLines() {
    const viewer = this._map_viewer;
    if (viewer)
      this._line_layer.draw((point) => viewer.screenPoint(point));
  }
  _cancelZoom() {
    if (this._zoom_frame !== null)
      cancelAnimationFrame(this._zoom_frame);
    this._zoom_frame = null;
  }
  /** Change the zoom as a short animation. */
  zoomTo(zoom) {
    const viewer = this._map_viewer;
    this._cancelZoom();
    const from = viewer?.zoom ?? 0;
    if (!viewer || reducedMotion() || !(from > 0) || !(zoom > 0)) {
      return this.zoom.set(zoom);
    }
    const start = performance.now();
    const step = () => {
      if (this._map_viewer !== viewer) {
        this._cancelZoom();
        this._map_viewer?.setZoom(zoom);
        return;
      }
      const progress = Math.min(1, (performance.now() - start) / ZOOM_DURATION);
      const eased = 1 - Math.pow(1 - progress, 3);
      viewer.setZoom(from * Math.pow(zoom / from, eased));
      if (progress < 1) {
        this._zoom_frame = requestAnimationFrame(step);
        return;
      }
      this._zoom_frame = null;
      this.zoom.set(viewer.zoom);
    };
    this._zoom_frame = requestAnimationFrame(step);
    this._zoom_target = zoom;
    this.zoom.set(zoom);
  }
  /**
   * Turn the 3D view about the centre of the view, in degrees clockwise.
   * An isometric view turns a quarter of a circle, to its next corner.
   */
  rotateBy(degrees) {
    const viewer = this._map_viewer;
    if (viewer && "turnBy" in viewer)
      viewer.turnBy(degrees);
  }
  /**
   * Use the viewer for a mode. The 3D viewer is loaded on first use; until
   * it arrives, and when it cannot start, the map is drawn in 2D.
   */
  async _useViewer(mode) {
    const container = this._map_container()?.nativeElement;
    if (!container)
      return;
    const request = ++this._viewer_request;
    this._setLoading3d(false);
    if (!this._map_viewer)
      this._setViewer(() => new MapViewer(container));
    const current = this._map_viewer;
    if ("setAngles" in current) {
      if (mode === "3d") {
        if (!this._cover)
          current.raise();
        return;
      }
      let cover2 = null;
      if (this._canAnimate(current)) {
        await current.lower(this._flatHeight(container, current));
        if (request !== this._viewer_request)
          return;
        cover2 = current.snapshot();
      }
      this._setViewer(() => new MapViewer(container));
      this._coverUntilDrawn(cover2);
      return;
    }
    if (mode === "2d")
      return;
    this._setLoading3d(true);
    let Map3DViewer;
    try {
      Map3DViewer = await this._load3DViewer();
    } catch (error) {
      console.warn("[MAP] 3D view failed to download.", error);
      if (request !== this._viewer_request)
        return;
      this._setLoading3d(false);
      return this.mode3dFailed.emit("load");
    }
    if (request !== this._viewer_request)
      return;
    this._setLoading3d(false);
    const last = this._map_viewer;
    const animate = !!last && this._canAnimate(last);
    const cover = animate ? copyOf(last.canvas) : null;
    const flat_height = this._flatHeight(container, last);
    try {
      this._setViewer(() => {
        const viewer = new Map3DViewer(container, {
          load: getMapDetails
        });
        if (cover)
          viewer.flatten(flat_height);
        return viewer;
      });
      this._coverUntilDrawn(cover);
    } catch (error) {
      console.warn("[MAP] 3D view failed to start.", error);
      if (!this._map_viewer) {
        this._setViewer(() => new MapViewer(container));
      }
      this.mode3dFailed.emit("unsupported");
    }
  }
  /**
   * Whether a change of view from a viewer can be animated: it has the
   * map of this component drawn, and the user has not asked for less motion.
   */
  _canAnimate(viewer) {
    return !reducedMotion() && !!viewer.map_image && !this.loading() && !this.error();
  }
  /** Height in CSS pixels at which the 2D view shows the whole map at zoom 1 */
  _flatHeight(container, viewer) {
    return fittedMapHeight(container.clientWidth || 1, container.clientHeight || 1, viewer?.map?.aspect_ratio || 1);
  }
  /**
   * Keep a picture of the last view over the new viewer until it has
   * drawn its map, so the map does not blink out between the two. A 3D
   * view that was flattened to match the picture is then raised.
   */
  _coverUntilDrawn(cover) {
    this._cover?.remove();
    this._cover = null;
    const viewer = this._map_viewer;
    if (!viewer)
      return;
    const uncover = () => {
      if (this._cover === cover)
        this._cover = null;
      cover?.remove();
      if (this._map_viewer === viewer && "raise" in viewer)
        viewer.raise();
    };
    if (!cover)
      return uncover();
    cover.style.cssText = "position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;";
    viewer.container.insertBefore(cover, viewer.overlays);
    this._cover = cover;
    const deadline = performance.now() + COVER_TIMEOUT;
    const check = () => {
      if (this._cover !== cover)
        return;
      const late = performance.now() > deadline;
      if (this._map_viewer !== viewer || this.error() || late) {
        return uncover();
      }
      if (!viewer.map_image || this.loading()) {
        return requestAnimationFrame(check);
      }
      const drawn = "ready" in viewer ? Promise.race([
        viewer.ready(),
        new Promise((done) => setTimeout(done, 1e3))
      ]) : Promise.resolve();
      drawn.then(() => requestAnimationFrame(uncover));
    };
    requestAnimationFrame(check);
  }
  _setLoading3d(loading) {
    if (loading === this._loading_3d)
      return;
    this._loading_3d = loading;
    this.loading3d.emit(loading);
  }
  /** Replace the viewer. Both kinds draw into the same container, so the old one goes first. */
  _setViewer(create) {
    this._map_viewer?.destroy();
    this._map_viewer = null;
    const viewer = this._zone.runOutsideAngular(create);
    this._map_viewer = viewer;
    viewer.container.insertBefore(this._line_layer.element, viewer.overlays);
    viewer.onOverlaysMoved = () => this._drawLines();
    viewer.onViewChange = (event) => this._zone.run(() => {
      if (this._zoom_frame === null)
        this.zoom.set(event.zoom);
      this.center.set(event.center);
    });
    this._viewer_version.update((version) => version + 1);
  }
  /**
   * Determine the type of content for rendering in template
   */
  contentType(content) {
    return typeof content === "string" ? "html" : content instanceof TemplateRef ? "template" : "component";
  }
  /** Zoom with + and -, and pan with the arrow keys */
  onKeydown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey)
      return;
    const { disable_zoom, disable_pan } = this.options() || {};
    const zoom = this.zoom() ?? 1;
    const { x, y } = this.center() ?? { x: 0.5, y: 0.5 };
    const step = 0.1 / zoom;
    const viewer = this._map_viewer;
    const pan = (across, down) => {
      if (disable_pan)
        return;
      if (viewer && "panBy" in viewer)
        viewer.panBy(across, down);
      else
        this.center.set({ x: x + step * across, y: y + step * down });
    };
    const changes = {
      "+": () => !disable_zoom && this.zoomTo(zoom * MAP_ZOOM_STEP),
      "=": () => !disable_zoom && this.zoomTo(zoom * MAP_ZOOM_STEP),
      "-": () => !disable_zoom && this.zoomTo(zoom / MAP_ZOOM_STEP),
      ArrowUp: () => pan(0, -1),
      ArrowDown: () => pan(0, 1),
      ArrowLeft: () => pan(-1, 0),
      ArrowRight: () => pan(1, 0)
    };
    if (!changes[event.key])
      return;
    event.preventDefault();
    changes[event.key]();
  }
  _loadMap(src) {
    const simp_url = src.toLowerCase();
    if (!simp_url.includes("svg") && !simp_url.includes("upload")) {
      this.loading.set(false);
      this.error.set(true);
      return;
    }
    this.loading.set(true);
    this.error.set(false);
    const viewer = this._map_viewer;
    viewer.setMap(src).then(() => {
      if (this.src() !== src || this._map_viewer !== viewer)
        return;
      this.loading.set(false);
      const mappings = Object.fromEntries(viewer.map?.element_bounds || []);
      this._element_mappings.set(mappings);
      this.mapInfo.emit(mappings);
    }).catch((e) => {
      console.warn("[MAP] Failed to load map.", e);
      if (this.src() !== src || this._map_viewer !== viewer)
        return;
      this.loading.set(false);
      this.error.set(true);
    });
  }
  _applyStyles(styles) {
    if (!this._map_viewer)
      return;
    const style_map = {};
    for (const [selector, style_obj] of Object.entries(styles)) {
      style_map[selector] = this._objectToCssText(style_obj);
    }
    this._map_viewer.setStyles(style_map);
  }
  _objectToCssText(style_obj) {
    return Object.entries(style_obj).map(([prop, value]) => {
      const kebab_prop = prop.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
      const important = `${value}`.includes("!important") ? "" : " !important";
      return `${kebab_prop}: ${value}${important}`;
    }).join("; ");
  }
  _applyOverlays(features, labels, feature_elements) {
    if (!this._map_viewer)
      return;
    const overlays = [];
    for (let i = 0; i < features.length; i++) {
      const feature = features[i];
      if (!feature.location)
        continue;
      const contents = feature_elements[i]?.nativeElement;
      if (!contents)
        continue;
      const fill_bounds = feature.hover || feature.full_size;
      overlays.push({
        ref: feature.location,
        type: fill_bounds ? "box" : "point",
        contents,
        scale_with_zoom: !fill_bounds,
        hover: feature.hover,
        z_index: feature.z_index,
        top_face: feature.top_face,
        heading: fill_bounds ? void 0 : feature.heading
      });
    }
    for (const label of labels) {
      if (!label.location || !label.content)
        continue;
      const element = document.createElement("label");
      element.className = ["map-label", ...label.css_class || []].join(" ");
      element.textContent = label.content;
      overlays.push({
        ref: label.location,
        type: "point",
        contents: element,
        scale_with_zoom: true,
        min_zoom: label.zoom_level,
        z_index: label.z_index
      });
    }
    this._map_viewer.setOverlays(overlays);
  }
  _applyActions(actions) {
    if (!this._map_viewer)
      return;
    const map_actions = [];
    for (const action of actions) {
      if (!action.id)
        continue;
      const events = this._convertActionTypes(action.action);
      if (events.length === 0)
        continue;
      const callback = (p) => {
        const synthetic_event = new CustomEvent("mapaction", {
          detail: { point: p }
        });
        action.callback(synthetic_event, { x: p.x, y: p.y });
      };
      map_actions.push({
        ref: action.id,
        events,
        priority: action.priority,
        callback
      });
    }
    this._map_viewer.setActions(map_actions);
  }
  _convertActionTypes(action_types) {
    const types = Array.isArray(action_types) ? action_types : [action_types];
    const events = [];
    for (const type of types) {
      switch (type) {
        case "click":
          events.push("click");
          break;
        case "mousedown":
        case "touchstart":
          events.push("pointerdown");
          break;
        case "mouseup":
        case "touchend":
          events.push("pointerup");
          break;
        case "enter":
          events.push("pointerenter");
          break;
        case "leave":
          events.push("pointerleave");
          break;
        case "*":
          events.push("click", "pointerdown", "pointerup", "pointerenter", "pointerleave");
          break;
        default:
          events.push(type);
      }
    }
    return unique(events);
  }
  /** Truncate the middle of a string with "..." to fit the given length */
  _middleTruncate(value, max_length) {
    if (value.length <= max_length)
      return value;
    const keep = max_length - 3;
    const front = Math.ceil(keep / 2);
    const back = keep - front;
    return `${value.slice(0, front)}...${value.slice(value.length - back)}`;
  }
  _formatLocation(location) {
    return typeof location === "string" ? `#${location}` : `${location.x.toFixed(3)}, ${location.y.toFixed(3)}`;
  }
  /** Debug panel lines for the 3D view: camera, scale, raised elements and GPU work */
  _debug3D(viewer) {
    const info = viewer.debug_info;
    const { width, depth } = viewer.size;
    const kinds = /* @__PURE__ */ new Map();
    for (const { kind } of viewer.footprints) {
      kinds.set(kind, (kinds.get(kind) || 0) + 1);
    }
    const raised = [...kinds].sort((a, b) => b[1] - a[1]).map(([kind, count]) => `${kind} ${count}`).join(", ");
    return [
      `camera:   tilt ${viewer.tilt.toFixed(1)}\xB0 \xB7 bearing ${viewer.bearing.toFixed(1)}\xB0${viewer.isometric ? " \xB7 isometric" : ""}`,
      `scale:    ${viewer.unit.toFixed(2)} units/m \xB7 ${width.toFixed(1)}\xD7${depth.toFixed(1)} m`,
      `raised:   ${viewer.footprints.length}${raised ? ` (${raised})` : ""}`,
      `surface:  ${info.surface || "\u2014"}`,
      `gpu:      ${info.draw_calls} calls \xB7 ${info.triangles.toLocaleString()} tris`
    ];
  }
  _debugRef(ref) {
    if (typeof ref !== "string") {
      return { location: this._formatLocation(ref), missing: false };
    }
    return {
      ref,
      location: this._formatLocation(ref),
      missing: !!this._element_mappings() && !this._element_mappings()?.[ref]
    };
  }
  _describeFeatures() {
    return (this.features() || []).map((feature, index) => {
      const target = this._debugRef(feature.location);
      const content = feature.content instanceof HTMLElement ? "element" : feature.content ? this.contentType(feature.content) : "none";
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          feature.track_id ? `track: ${feature.track_id}` : "",
          `content: ${content}`,
          feature.hover ? "hover" : "",
          feature.full_size ? "full-size" : "",
          feature.z_index != null ? `z: ${feature.z_index}` : "",
          feature.data && Object.keys(feature.data).length ? `data: ${Object.keys(feature.data).join(", ")}` : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  _describeLabels() {
    return (this.labels() || []).map((label, index) => {
      const target = this._debugRef(label.location);
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          `"${label.content}"`,
          label.zoom_level != null ? `zoom \u2265 ${label.zoom_level}` : "",
          label.css_class?.length ? `class: ${label.css_class.join(" ")}` : "",
          label.z_index != null ? `z: ${label.z_index}` : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  _describeActions() {
    return (this.actions() || []).map((action, index) => {
      const types = Array.isArray(action.action) ? action.action : [action.action];
      const target = this._debugRef(action.id);
      return {
        ref: target.ref,
        missing: target.missing,
        text: [
          `${index}: ${target.location}`,
          types.join(", "),
          action.priority != null ? `priority: ${action.priority}` : "",
          action.zone ? "zone" : ""
        ].filter(Boolean).join(" \xB7 ")
      };
    });
  }
  /**
   * Give each feature an injector with its data. A feature keeps its
   * injector, and so its component, while its key (track ID, or list index
   * without one) and data values stay the same. Changed data gets a new
   * injector, which rebuilds the component with the new values.
   */
  _updateInjectors() {
    const old_injectors = new Map(untracked(() => this.injectors()).map((injector, index) => [
      injector.get(MAP_FEATURE_DATA)?.track_id || index,
      injector
    ]));
    this.injectors.set((this.features() || []).map((f, index) => {
      const data = __spreadValues({ track_id: f.track_id }, f.data);
      const old = old_injectors.get(f.track_id || index);
      if (old && sameValues(old.get(MAP_FEATURE_DATA), data)) {
        return old;
      }
      return Injector.create({
        providers: [{ provide: MAP_FEATURE_DATA, useValue: data }],
        parent: this._injector
      });
    }));
  }
  static {
    this.\u0275fac = function DynamicMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DynamicMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DynamicMapComponent, selectors: [["dynamic-map"]], viewQuery: function DynamicMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._map_container, _c02, 5)(ctx._feature_elements, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { src: [1, "src"], zoom: [1, "zoom"], center: [1, "center"], fixedResolution: [1, "fixedResolution"], debug: [1, "debug"], reset: [1, "reset"], styles: [1, "styles"], features: [1, "features"], labels: [1, "labels"], lines: [1, "lines"], actions: [1, "actions"], options: [1, "options"], focus: [1, "focus"], mode: [1, "mode"], isometric: [1, "isometric"] }, outputs: { zoom: "zoomChange", center: "centerChange", debug: "debugChange", reset: "resetChange", mapInfo: "mapInfo", mode3dFailed: "mode3dFailed", loading3d: "loading3d" }, ngContentSelectors: _c2, decls: 9, vars: 11, consts: [["mapContainer", ""], ["feature", ""], ["aria-roledescription", "map", 1, "absolute", "inset-0", 3, "keydown"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], [3, "zoom", "reset"], [1, "absolute", "top-2", "right-2", "z-40", "flex", "max-h-[80%]", "max-w-[32rem]", "flex-col", "rounded", "bg-black/80", "font-mono", "text-[11px]", "leading-4", "text-white"], ["hidden", ""], [1, "absolute", "z-30", 3, "diameter"], [1, "opacity-30"], [3, "zoomChange", "resetChange", "zoom", "reset"], [1, "pointer-events-none", "p-2", "whitespace-pre"], [1, "flex", "gap-1", "px-2", "pb-2"], [1, "rounded", "border", "border-white/30", "px-1", "hover:bg-white/20", 3, "bg-white/30"], [1, "rounded", "border", "border-white/30", "px-1", "hover:bg-white/20", 3, "click"], ["placeholder", "Filter...", 1, "mx-2", "mb-2", "rounded", "border", "border-white/30", "bg-white/10", "px-1", "outline-none", "placeholder:text-white/40", 3, "ngModelChange", "ngModel"], [1, "overflow-auto", "border-t", "border-white/20", "p-2", "whitespace-pre", "select-text"], [1, "flex", "items-center"], [1, "ml-1.5", "inline-block", "h-2.5", "w-2.5", "rounded-sm", "border", "border-white/40", 3, "background"], [1, "ml-1.5", "inline-block", "h-2.5", "w-2.5", "rounded-sm", "border", "border-white/40"], [1, "rounded", "px-1", 3, "bg-red-500/20", "text-red-200", "cursor-default"], [1, "rounded", "px-1", 3, "mouseenter", "mouseleave"], [1, "ml-1", "text-red-300"], [1, "pointer-events-none", "h-full", "w-full"], [3, "innerHTML"], [4, "ngComponentOutlet", "ngComponentOutletInjector"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function DynamicMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("keydown", function DynamicMapComponent_Template_div_keydown_0_listener($event) {
          return ctx.onKeydown($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, DynamicMapComponent_Conditional_3_Template, 2, 2)(4, DynamicMapComponent_Conditional_4_Template, 4, 3, "div", 3);
        \u0275\u0275projection(5);
        \u0275\u0275conditionalCreate(6, DynamicMapComponent_Conditional_6_Template, 1, 2, "map-zoom-controls", 4);
        \u0275\u0275conditionalCreate(7, DynamicMapComponent_Conditional_7_Template, 7, 2, "div", 5);
        \u0275\u0275conditionalCreate(8, DynamicMapComponent_Conditional_8_Template, 3, 0, "div", 6);
      }
      if (rf & 2) {
        \u0275\u0275classProp("hidden", !ctx.src() || ctx.error());
        \u0275\u0275attribute("tabindex", ctx.is_interactive() ? 0 : -1)("role", ctx.is_interactive() ? "application" : "img")("aria-label", \u0275\u0275pipeBind1(2, 9, "COMMON.MAP"));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.src() ? 3 : 4);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.options()?.controls ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.debug() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.injectors().length ? 8 : -1);
      }
    }, dependencies: [
      CommonModule,
      NgComponentOutlet,
      NgTemplateOutlet,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      SpinnerComponent,
      MapZoomControlsComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\napp-spinner[_ngcontent-%COMP%] {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n/*# sourceMappingURL=dynamic-map.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DynamicMapComponent, [{
    type: Component,
    args: [{ selector: "dynamic-map", template: `
        <div
            #mapContainer
            [attr.tabindex]="is_interactive() ? 0 : -1"
            [attr.role]="is_interactive() ? 'application' : 'img'"
            aria-roledescription="map"
            [attr.aria-label]="'COMMON.MAP' | translate"
            class="absolute inset-0"
            [class.hidden]="!src() || error()"
            (keydown)="onKeydown($event)"
        ></div>
        @if (src()) {
            @if (loading()) {
                <app-spinner class="absolute z-30" [diameter]="48" />
            }
            @if (error()) {
                <div class="absolute inset-0 flex items-center justify-center">
                    <div class="opacity-30">
                        {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                    </div>
                </div>
            }
        } @else {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_EMPTY' | translate }}
                </div>
            </div>
        }
        <ng-content />
        @if (options()?.controls) {
            <map-zoom-controls
                [zoom]="zoom()"
                (zoomChange)="zoomTo($event)"
                [(reset)]="reset"
            />
        }
        @if (debug()) {
            <div
                class="absolute top-2 right-2 z-40 flex max-h-[80%] max-w-[32rem] flex-col rounded bg-black/80 font-mono text-[11px] leading-4 text-white"
            >
                <div class="pointer-events-none p-2 whitespace-pre">
                    {{ debug_text() }}
                </div>
                <div class="flex gap-1 px-2 pb-2">
                    @for (section of debug_sections(); track section.key) {
                        <button
                            class="rounded border border-white/30 px-1 hover:bg-white/20"
                            [class.bg-white/30]="
                                debug_section() === section.key
                            "
                            (click)="toggleDebugSection(section.key)"
                        >
                            {{ section.key }} ({{ section.count }})
                        </button>
                    }
                </div>
                @if (debug_section()) {
                    <input
                        class="mx-2 mb-2 rounded border border-white/30 bg-white/10 px-1 outline-none placeholder:text-white/40"
                        placeholder="Filter..."
                        [(ngModel)]="debug_filter"
                    />
                    <div
                        class="overflow-auto border-t border-white/20 p-2 whitespace-pre select-text"
                    >
                        @if (debug_section() === 'styles') {
                            @for (
                                block of debug_style_blocks();
                                track block.selector
                            ) {
                                <div>{{ block.selector + ' {' }}</div>
                                @for (prop of block.props; track prop.name) {
                                    <div class="flex items-center">
                                        <span>{{
                                            '  ' +
                                                prop.name +
                                                ': ' +
                                                prop.value +
                                                ';'
                                        }}</span>
                                        @if (prop.color) {
                                            <span
                                                class="ml-1.5 inline-block h-2.5 w-2.5 rounded-sm border border-white/40"
                                                [style.background]="prop.color"
                                            ></span>
                                        }
                                    </div>
                                }
                                <div>{{ '}' }}</div>
                            } @empty {
                                <span>{{
                                    debug_filter().trim()
                                        ? 'No matches'
                                        : 'No styles'
                                }}</span>
                            }
                        } @else {
                            @for (
                                entry of debug_detail_entries();
                                track entry.text
                            ) {
                                <div
                                    class="rounded px-1"
                                    [class.bg-red-500/20]="entry.missing"
                                    [class.text-red-200]="entry.missing"
                                    [class.cursor-default]="entry.ref"
                                    (mouseenter)="highlightDebugEntry(entry)"
                                    (mouseleave)="clearDebugHighlight(entry)"
                                >
                                    <span>{{ entry.text }}</span>
                                    @if (entry.missing) {
                                        <span class="ml-1 text-red-300">
                                            [missing on map]
                                        </span>
                                    }
                                </div>
                            } @empty {
                                <span>{{ debug_detail_empty_text() }}</span>
                            }
                        }
                    </div>
                }
            </div>
        }
        @if (injectors().length) {
            <div hidden>
                @for (
                    element of features();
                    track $any(element).track_id || $index;
                    let i = $index
                ) {
                    @if (element) {
                        <div>
                            <div
                                #feature
                                class="pointer-events-none h-full w-full"
                                [attr.el-id]="element.location"
                                [attr.track-id]="$any(element).track_id"
                            >
                                @switch (contentType(element.content)) {
                                    @case ('component') {
                                        <ng-container
                                            *ngComponentOutlet="
                                                $any(element.content);
                                                injector: injectors()[i]
                                            "
                                        ></ng-container>
                                    }
                                    @case ('html') {
                                        <div
                                            [innerHTML]="element.content"
                                        ></div>
                                    }
                                    @default {
                                        <ng-container
                                            *ngTemplateOutlet="
                                                $any(element.content);
                                                context: $any(element).data
                                            "
                                        ></ng-container>
                                    }
                                }
                            </div>
                        </div>
                    }
                }
            </div>
        }
    `, imports: [
      CommonModule,
      FormsModule,
      TranslatePipe,
      SpinnerComponent,
      MapZoomControlsComponent
    ], styles: ["/* angular:styles/component:css;1efb6abb44639128eba31ae06d27663e297711216fbcd66ee63db95903400c85;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/dynamic-map.component.ts */\n:host {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\napp-spinner {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n/*# sourceMappingURL=dynamic-map.component.css.map */\n"] }]
  }], () => [], { _map_container: [{ type: ViewChild, args: ["mapContainer", { isSignal: true }] }], _feature_elements: [{ type: ViewChildren, args: ["feature", __spreadProps(__spreadValues({}, {}), { isSignal: true })] }], src: [{ type: Input, args: [{ isSignal: true, alias: "src", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], center: [{ type: Input, args: [{ isSignal: true, alias: "center", required: false }] }, { type: Output, args: ["centerChange"] }], fixedResolution: [{ type: Input, args: [{ isSignal: true, alias: "fixedResolution", required: false }] }], debug: [{ type: Input, args: [{ isSignal: true, alias: "debug", required: false }] }, { type: Output, args: ["debugChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], styles: [{ type: Input, args: [{ isSignal: true, alias: "styles", required: false }] }], features: [{ type: Input, args: [{ isSignal: true, alias: "features", required: false }] }], labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], actions: [{ type: Input, args: [{ isSignal: true, alias: "actions", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }], isometric: [{ type: Input, args: [{ isSignal: true, alias: "isometric", required: false }] }], mapInfo: [{ type: Output, args: ["mapInfo"] }], mode3dFailed: [{ type: Output, args: ["mode3dFailed"] }], loading3d: [{ type: Output, args: ["loading3d"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DynamicMapComponent, { className: "DynamicMapComponent", filePath: "libs/components/src/lib/dynamic-map.component.ts", lineNumber: 282 });
})();
function sameValues(a, b) {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.is(a[key], b[key]));
}

// libs/components/src/lib/maps-indoors.component.ts
var _c03 = ["map_container"];
function MapsIndoorsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
function MapsIndoorsComponent_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 7);
  }
}
function MapsIndoorsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function MapsIndoorsComponent_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleDirections());
    });
    \u0275\u0275elementStart(1, "icon");
    \u0275\u0275text(2, "place");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, MapsIndoorsComponent_Conditional_3_Conditional_5_Template, 1, 0, "app-spinner", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.viewing_directions() ? "Hide" : "Show", " Directions ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading_directions() ? 5 : -1);
  }
}
var DEFAULT_ZOOM2 = 18.5;
var DEFAULT_LOCATION = "-33.8567844,151.2152967";
var STYLE_SEARCH_CONCURRENCY = 6;
var MAX_INIT_ATTEMPTS2 = 60;
var RESOURCE_MAP = {};
var MapsIndoorsComponent = class _MapsIndoorsComponent extends AsyncHandler {
  constructor() {
    super();
    this._maps_people = inject(MapsPeopleService);
    this._org = inject(OrganisationService);
    this.zoneInput = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "zoneInput" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "zone" }));
    this.zone = linkedSignal(
      this.zoneInput,
      ...ngDevMode ? [{ debugName: "zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = input(
      void 0,
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      void 0,
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      void 0,
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomInput = input(DEFAULT_ZOOM2, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "zoomInput" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "zoom" }));
    this.zoom = linkedSignal(
      this.zoomInput,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = input(
      void 0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoomChange = output();
    this.zoneChange = output();
    this.show_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.viewing_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "viewing_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading_directions = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading_directions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ignore_zoom = signal(
      false,
      ...ngDevMode ? [{ debugName: "ignore_zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._floor_list = [];
    this._styled_resources = /* @__PURE__ */ new Map();
    this._styling_run = 0;
    this._zoom_reported = false;
    this._pending_changes = {};
    this._container = viewChild(
      "map_container",
      ...ngDevMode ? [{ debugName: "_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._added_floor_selector = false;
    const data = sessionStorage.getItem("PLACEOS.mapsindoors.resources") || "{}";
    const value = JSON.parse(data);
    for (const key in value) {
      if (value.hasOwnProperty(key)) {
        RESOURCE_MAP[key] = value[key];
      }
    }
  }
  ngOnInit() {
    this.id = randomString(8);
    this._initialised.next(false);
    this._initialiseServices();
  }
  ngOnChanges(changes) {
    changes = __spreadValues(__spreadValues({}, this._pending_changes), changes);
    if (!this.is_initialised) {
      if (this.error())
        return;
      this._pending_changes = changes;
      return this.timeout("on_changes", () => this.ngOnChanges({}));
    }
    this._pending_changes = {};
    if (changes.zoneInput && this.zone()) {
      this._centerOnZone();
      this._setFloorFromZone();
    }
    if (changes.focus && this.focus()) {
      this._focusOnLocation();
    }
    if (changes.metadata) {
      this._updateMapStyling();
    }
    const zoom = this.zoom();
    if (changes.zoomInput && this._zoom_reported && zoom && !this.ignore_zoom()) {
      this._services?.mapsindoors.setZoom(zoom);
    }
    if (changes.reset) {
      this._services?.map?.setZoom(DEFAULT_ZOOM2);
      this._centerOnZone();
    }
    if (changes.options) {
      this._addFloorSelector();
    }
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._styling_run++;
    this._services?.mapsindoors.deallocate();
  }
  _setResource(id, resource2) {
    RESOURCE_MAP[id] = resource2;
    this.timeout("set_resource", () => {
      sessionStorage.setItem("PLACEOS.mapsindoors.resources", JSON.stringify(RESOURCE_MAP));
    });
  }
  /**
   * Start the map view. Waits up to a minute for the MapsIndoors SDK, then
   * shows an error.
   */
  _initialiseServices(attempt = 1) {
    if (!this._maps_people.is_ready || !window.mapsindoors) {
      if (attempt >= MAX_INIT_ATTEMPTS2) {
        this.error.set(true);
        return;
      }
      this.timeout("init", () => this._initialiseServices(attempt + 1), 1e3);
      return;
    }
    const [lat, long] = (this._org.building?.location || DEFAULT_LOCATION).split(",");
    const view_options = {
      element: this._container().nativeElement,
      center: { lat: parseFloat(lat), lng: parseFloat(long) },
      zoom: DEFAULT_ZOOM2,
      maxZoom: 24
    };
    let view_instance = null;
    switch (this._maps_people.map_service) {
      case MapService.GoogleMaps:
        log("MapsIndoors", "Using Google Maps API");
        view_instance = new mapsindoors.mapView.GoogleMapsView(view_options);
        break;
      case MapService.Mapbox:
        view_options.accessToken = this._maps_people.map_token;
        log("MapsIndoors", "Using Mapbox API");
        view_instance = new mapsindoors.mapView.MapboxView(view_options);
        break;
    }
    if (!view_instance) {
      notifyWarn(i18n("EXPLORE.MAPSINDOORS_INIT_FAILED"));
      this.error.set(true);
      return;
    }
    const provider = this._maps_people.map_service === MapService.GoogleMaps ? new mapsindoors.directions.GoogleMapsProvider() : new mapsindoors.directions.MapboxProvider(this._maps_people.map_token);
    const maps_indoors = new mapsindoors.MapsIndoors({
      mapView: view_instance
    });
    this._services = {
      mapsindoors: maps_indoors,
      view: view_instance,
      map: view_instance.getMap(),
      directions: new mapsindoors.services.DirectionsService(provider),
      directions_renderer: new mapsindoors.directions.DirectionsRenderer({
        mapsIndoors: maps_indoors
      })
    };
    this._initialised.next(true);
    if (this.zone()) {
      this._services.map.setZoom(DEFAULT_ZOOM2);
      this._centerOnZone();
    }
    this._addFloorSelector();
    this._services.mapsindoors.addListener("building_changed", (e) => this._handleBuildingChange(e));
    this._services.mapsindoors.addListener("floor_changed", (e) => this._handleLevelChange(e));
    this._services.mapsindoors.addListener("zoom_changed", (e) => this._handleZoomChange(e));
    this._services.mapsindoors.addListener("click", (e) => this._handleUserClick(e));
    this.timeout("resize", () => window.dispatchEvent(new Event("resize")), 100);
    this.timeout("focus", () => this._focusOnLocation());
    this.timeout("init_zoom", () => this._handleZoomChange(DEFAULT_ZOOM2));
  }
  clearDirections() {
    this._services.directions_renderer.setRoute(null);
    this.viewing_directions.set(false);
  }
  async toggleDirections() {
    if (this.viewing_directions()) {
      this.clearDirections();
      this._focusOnLocation();
      return;
    }
    const focus = this.focus();
    if (!focus)
      return;
    const items = await this._search(focus);
    if (!items?.length) {
      notifyError(i18n("EXPLORE.LOCATE_FAILED", { name: focus }));
      return;
    }
    this.loading_directions.set(true);
    const destination = this._coordinates(items[0]);
    const options = { timeout: 1e4, enableHighAccuracy: true };
    navigator.geolocation.getCurrentPosition(async (position) => {
      this._last_position = position;
      this.setDirectionsFromLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude
      }, destination);
    }, () => {
      if (this._last_position) {
        this.setDirectionsFromLocation({
          lat: this._last_position.coords.latitude,
          lng: this._last_position.coords.longitude
        }, destination);
        return;
      }
      this.loading_directions.set(false);
      notifyError(i18n("EXPLORE.LOCATE_CURRENT_FAILED"));
    }, options);
  }
  /**
   * Coordinates of a MapsIndoors location. Uses its GeoJSON anchor, which
   * is [lng, lat], or else the zone's building location, which is "lat,lng".
   */
  _coordinates(item) {
    const anchor = item.properties?.anchor?.coordinates;
    if (anchor)
      return { lat: anchor[1], lng: anchor[0] };
    const bld = this._org.buildings.find((bld2) => bld2.id === this.zone()?.parent_id);
    const [lat, lng] = (bld?.location || DEFAULT_LOCATION).split(",").map(parseFloat);
    return { lat, lng };
  }
  async setDirectionsFromLocation(from, to) {
    const distance = calculateDistance(to.lat, to.lng, from.lat, from.lng);
    const routeParameters = {
      origin: {
        lat: from.lat,
        lng: from.lng
      },
      destination: { lat: to.lat, lng: to.lng },
      travelMode: distance < 2 ? "WALKING" : "DRIVING"
    };
    const result = await this._services.directions.getRoute(routeParameters).catch((e) => {
      log("MapsIndoors", "Error fetching route: ", e.message || e, "warn");
      const origin_error = e instanceof TypeError && e.message?.includes("origin");
      if (!origin_error)
        return;
      notifyError(i18n("EXPLORE.LOCATE_ROUTE_FAILED", {
        error: i18n("EXPLORE.LOCATE_ORIGIN_ERROR")
      }));
    });
    this.loading_directions.set(false);
    if (!result)
      return;
    this._services.directions_renderer.setRoute(result);
    this.viewing_directions.set(true);
  }
  _handleZoomChange(level) {
    this.timeout("zoom_change", () => {
      this.ignore_zoom.set(true);
      this.zoom.set(level);
      this.zoomChange.emit(level);
      this._zoom_reported = true;
      this.timeout("reset_ignore_zoom", () => this.ignore_zoom.set(false), 50);
    }, 100);
  }
  _handleBuildingChange(building) {
    const id = building.externalId || building.id;
    log("MapsIndoors", `Building switched to "${id}"`);
    const floors = building.floors || {};
    this._floor_list = Object.keys(floors).map((key) => __spreadValues({
      index: key
    }, floors[key]));
    log("MapsIndoors", "Floor List:", this._floor_list);
    if (!this._services)
      return;
    const bld = this._org.buildings.find((_) => _.id === id || _.map_id === id);
    this.timeout("set_floor", () => {
      const has_set_floor = this._setFloorFromZone();
      if (!has_set_floor && building.defaultFloor) {
        this._handleLevelChange(building.defaultFloor);
      }
    });
    if (!bld)
      return;
    this._org.building = bld;
    this._last_building = bld.id;
  }
  async _handleLevelChange(index) {
    log("MapsIndoors", `Level switched to "${index}"`);
    const floor = this._floor_list.find((_) => _.index === index);
    const id = floor?.externalId || floor?.id;
    if (!this._services)
      return;
    const levels = this._org.active_levels();
    if (!levels)
      return;
    const new_level = levels.find((_) => _.map_id === id || _.id === id);
    if (!new_level)
      return;
    this.zone.set(new_level);
    this.zoneChange.emit(new_level);
  }
  _handleUserClick(event) {
    log("MapsIndoors", `Click occurred`, event);
    const id = event.properties?.externalId || event.properties?.roomId || event.id;
    const actions = this.metadata()?.actions || [];
    log("MapsIndoors", `Registered Actions`, actions);
    const ignore_actions = ["mousedown", "touchstart", "enter", "leave"];
    for (const action of actions) {
      if ((action.id === id || action.id === "*") && !ignore_actions.includes(action.action)) {
        action.callback(event);
        break;
      }
    }
  }
  async _search(query) {
    if (!this._services)
      return;
    return mapsindoors?.services.LocationsService.getLocations({
      q: query
    });
  }
  /**
   * Apply metadata fill colours to MapsIndoors locations. Locations that are
   * not cached are looked up a few at a time, not one after another.
   */
  async _updateMapStyling() {
    if (!this._services)
      return;
    const run = ++this._styling_run;
    const styles = this.metadata()?.styles || {};
    for (const [style_id, resource_id] of this._styled_resources) {
      if (styles[style_id]?.fill)
        continue;
      this._services.mapsindoors.setDisplayRule(resource_id, null);
      this._styled_resources.delete(style_id);
    }
    const ids = Object.keys(styles).filter((id) => styles[id].fill);
    await runBulk(ids.filter((id) => !RESOURCE_MAP[id]), async (id) => {
      const id_simple = id.replace(/#/, "");
      const list = await this._search(id_simple) || [];
      const resource2 = list.find((_) => _.properties?.externalId === id_simple || _.properties?.roomId === id_simple || _.id === id_simple);
      if (resource2)
        this._setResource(id, resource2);
    }, STYLE_SEARCH_CONCURRENCY);
    if (run !== this._styling_run || !this._services)
      return;
    for (const id of ids) {
      const resource2 = RESOURCE_MAP[id];
      if (!resource2)
        continue;
      const value = {
        extrusionHeight: 0,
        extrusionVisible: false,
        polygonVisible: true,
        polygonFillColor: styles[id].fill
      };
      this._services.mapsindoors.setDisplayRule(resource2.id, value);
      this._styled_resources.set(id, resource2.id);
    }
  }
  async _focusOnLocation() {
    const focus = this.focus();
    if (!focus)
      return;
    const items = await this._search(focus);
    this.clearDirections();
    if (!items?.length) {
      notifyError(i18n("EXPLORE.LOCATE_FAILED", { name: focus }));
      return;
    }
    const item = items.find((_) => _.properties?.externalId === this.focus()) || items[0];
    this._services.map.setZoom(DEFAULT_ZOOM2);
    this._services.map.setCenter(this._coordinates(item));
    this._services.mapsindoors.setFloor(item.properties?.floor);
    this._services.mapsindoors.highlight([item.id]);
  }
  _centerOnZone() {
    const zone = this.zone();
    if (!this._services || !zone || zone.parent_id === this._last_building || zone.id === this._last_building)
      return;
    this.timeout("set_center", () => {
      const bld = this._org.buildings.find((bld2) => bld2.id === this.zone().parent_id);
      if (!bld)
        return;
      const [lat, long] = bld?.location.split(",") || ["0", "0"];
      if (!this.focus()) {
        this._services.map.setCenter({
          lat: parseFloat(lat),
          lng: parseFloat(long)
        });
      }
      this._setFloorFromZone();
      this._last_building = this.zone().id;
    });
  }
  _setFloorFromZone() {
    const zone = this.zone();
    if (!zone.map_id || !this._services)
      return false;
    const map_id = zone.map_id;
    const floor = this._floor_list.find((_) => _.index === map_id || _.externalId === map_id || _.id === map_id);
    if (!floor)
      return false;
    this._services.mapsindoors.setFloor(floor.index);
    return true;
  }
  _addFloorSelector() {
    if (!this.options()?.controls || this._added_floor_selector)
      return;
    const element = document.createElement("div");
    new mapsindoors.FloorSelector(element, this._services.mapsindoors);
    if (this._maps_people.map_service === MapService.GoogleMaps) {
      this._services.map.controls[google.maps.ControlPosition.RIGHT_TOP].push(element);
    } else {
      this._services.map.addControl({
        onAdd: () => element,
        onRemove: () => null
      });
    }
    this._added_floor_selector = true;
  }
  static {
    this.\u0275fac = function MapsIndoorsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapsIndoorsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapsIndoorsComponent, selectors: [["maps-indoors"]], viewQuery: function MapsIndoorsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._container, _c03, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { zoneInput: [1, "zone", "zoneInput"], metadata: [1, "metadata"], options: [1, "options"], focus: [1, "focus"], zoomInput: [1, "zoom", "zoomInput"], reset: [1, "reset"] }, outputs: { zoomChange: "zoomChange", zoneChange: "zoneChange" }, features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], decls: 4, vars: 2, consts: [["map_container", ""], [1, "absolute", "inset-0", "z-0"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center"], ["btn", "", "ripple", "", 1, "border-base-200", "bg-base-100", "text-base-content", "absolute", "bottom-2", "left-2", "z-10", "space-x-2", "shadow-sm"], [1, "opacity-30"], ["btn", "", "ripple", "", 1, "border-base-200", "bg-base-100", "text-base-content", "absolute", "bottom-2", "left-2", "z-10", "space-x-2", "shadow-sm", 3, "click"], [1, "pr-2"], ["diameter", "24"]], template: function MapsIndoorsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, MapsIndoorsComponent_Conditional_2_Template, 4, 3, "div", 2);
        \u0275\u0275conditionalCreate(3, MapsIndoorsComponent_Conditional_3_Template, 6, 2, "button", 3);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.focus() && !ctx.show_directions() && ctx.options()?.controls ? 3 : -1);
      }
    }, dependencies: [SpinnerComponent, IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapsIndoorsComponent, [{
    type: Component,
    args: [{ selector: "maps-indoors", template: `
        <div #map_container class="absolute inset-0 z-0"></div>
        @if (error()) {
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="opacity-30">
                    {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
                </div>
            </div>
        }
        @if (focus() && !show_directions() && options()?.controls) {
            <button
                btn
                ripple
                class="border-base-200 bg-base-100 text-base-content absolute bottom-2 left-2 z-10 space-x-2 shadow-sm"
                (click)="toggleDirections()"
            >
                <icon>place</icon>
                <div class="pr-2">
                    {{ viewing_directions() ? 'Hide' : 'Show' }} Directions
                </div>
                @if (loading_directions()) {
                    <app-spinner diameter="24"></app-spinner>
                }
            </button>
        }
    `, imports: [SpinnerComponent, IconComponent, TranslatePipe] }]
  }], () => [], { zoneInput: [{ type: Input, args: [{ isSignal: true, alias: "zone", required: false }] }], metadata: [{ type: Input, args: [{ isSignal: true, alias: "metadata", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], zoomInput: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }], zoomChange: [{ type: Output, args: ["zoomChange"] }], zoneChange: [{ type: Output, args: ["zoneChange"] }], _container: [{ type: ViewChild, args: ["map_container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapsIndoorsComponent, { className: "MapsIndoorsComponent", filePath: "libs/components/src/lib/maps-indoors.component.ts", lineNumber: 86 });
})();

// libs/components/src/lib/interactive-map.component.ts
var _c04 = ["*", "*", "*"];
function InteractiveMapComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "maps-indoors", 3);
    \u0275\u0275listener("zoneChange", function InteractiveMapComponent_Conditional_0_Template_maps_indoors_zoneChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLevelChange($event));
    })("zoomChange", function InteractiveMapComponent_Conditional_0_Template_maps_indoors_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoom.set($event));
    });
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("zone", ctx_r1.location())("zoom", ctx_r1.zoom())("options", ctx_r1.options())("reset", ctx_r1.reset())("focus", ctx_r1.focus())("metadata", ctx_r1.metadata());
  }
}
function InteractiveMapComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "cisco-map");
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementEnd();
  }
}
function InteractiveMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dynamic-map", 4);
    \u0275\u0275listener("zoomChange", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoom.set($event));
    })("centerChange", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_centerChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.center.set($event));
    })("mode3dFailed", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_mode3dFailed_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.on3dFailed($event));
    })("loading3d", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_loading3d_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loading_3d.set($event));
    })("mapInfo", function InteractiveMapComponent_Conditional_2_Template_dynamic_map_mapInfo_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.mapInfo.emit($event));
    });
    \u0275\u0275projection(1, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.src())("zoom", ctx_r1.zoom())("center", ctx_r1.center())("reset", ctx_r1.reset())("styles", ctx_r1.styles())("features", ctx_r1.features())("lines", ctx_r1.lines())("actions", ctx_r1.actions())("labels", ctx_r1.labels())("options", ctx_r1.renderer_options())("focus", ctx_r1.focus())("fixedResolution", ctx_r1.fixedResolution())("mode", ctx_r1.mode())("isometric", ctx_r1.isometric());
  }
}
function InteractiveMapComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "map-zoom-controls", 5);
    \u0275\u0275listener("zoomChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_zoomChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoomTo($event));
    });
    \u0275\u0275twoWayListener("resetChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_resetChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.reset, $event) || (ctx_r1.reset = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("modeChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_modeChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setMode($event));
    })("isometricChange", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_isometricChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setIsometric($event));
    })("rotate", function InteractiveMapComponent_Conditional_3_Template_map_zoom_controls_rotate_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rotate($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("zoom", ctx_r1.zoom());
    \u0275\u0275twoWayProperty("reset", ctx_r1.reset);
    \u0275\u0275property("can3d", ctx_r1.can_3d())("loading3d", ctx_r1.loading_3d())("mode", ctx_r1.mode())("isometric", ctx_r1.isometric());
  }
}
var MODE_KEY = "PLACEOS.map_view_mode";
var ISOMETRIC_KEY = "PLACEOS.map_view_isometric";
function storedMode() {
  try {
    return localStorage.getItem(MODE_KEY) === "3d" ? "3d" : "2d";
  } catch {
    return "2d";
  }
}
function storedIsometric() {
  try {
    return localStorage.getItem(ISOMETRIC_KEY) === "true";
  } catch {
    return false;
  }
}
var InteractiveMapComponent = class _InteractiveMapComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._mapspeople = inject(MapsPeopleService);
    this._org = inject(OrganisationService);
    this._explore = inject(ExploreStateService);
    this.src = input(
      "",
      ...ngDevMode ? [{ debugName: "src" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zoom = model(
      1,
      ...ngDevMode ? [{ debugName: "zoom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.center = model(
      { x: 0.5, y: 0.5 },
      ...ngDevMode ? [{ debugName: "center" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reset = model(
      0,
      ...ngDevMode ? [{ debugName: "reset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.styles = input(
      {},
      ...ngDevMode ? [{ debugName: "styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = input(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labels = input(
      [],
      ...ngDevMode ? [{ debugName: "labels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lines = input(
      [],
      ...ngDevMode ? [{ debugName: "lines" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.actions = input(
      [],
      ...ngDevMode ? [{ debugName: "actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      {},
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.focus = input(
      "",
      ...ngDevMode ? [{ debugName: "focus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fixedResolution = input(
      0,
      ...ngDevMode ? [{ debugName: "fixedResolution" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rememberView = input(
      true,
      ...ngDevMode ? [{ debugName: "rememberView" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mapInfo = output();
    this.use_mapsindoors = this._mapspeople.available;
    this.has_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "has_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unsupported_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "unsupported_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.preferred_mode = linkedSignal(
      () => this.rememberView() ? storedMode() : "2d",
      ...ngDevMode ? [{ debugName: "preferred_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isometric = linkedSignal(
      () => this.rememberView() && storedIsometric(),
      ...ngDevMode ? [{ debugName: "isometric" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._allows_3d = computed(
      () => !!this.options()?.controls && !this.options()?.disable_zoom && !this.use_mapsindoors() && !this.use_cisco_maps,
      ...ngDevMode ? [{ debugName: "_allows_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_3d = computed(
      () => this._allows_3d() && this.has_3d() && !this.unsupported_3d(),
      ...ngDevMode ? [{ debugName: "can_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = computed(
      () => this.can_3d() && this.preferred_mode() === "3d" ? "3d" : "2d",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._map = viewChild(
      DynamicMapComponent,
      ...ngDevMode ? [{ debugName: "_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading_3d = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading_3d" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.metadata = computed(
      () => ({
        actions: this.actions() || [],
        labels: this.labels() || [],
        styles: this.styles() || {},
        features: this.features() || []
      }),
      ...ngDevMode ? [{ debugName: "metadata" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.location = computed(
      () => this._org.levels.find((_) => _.map_id === this.src()),
      ...ngDevMode ? [{ debugName: "location" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.renderer_options = computed(
      () => __spreadProps(__spreadValues({}, this.options() || {}), {
        controls: false
      }),
      ...ngDevMode ? [{ debugName: "renderer_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._use_cisco_maps = this._settings.signal("explore.cisco_maps.enabled", false);
    effect((onCleanup) => {
      const src = this.src();
      let current = true;
      onCleanup(() => current = false);
      if (!src || !this._allows_3d())
        return this.has_3d.set(false);
      getMapDetails(src).then((details) => hasMap3D(details.raw_data)).catch(() => false).then((has_3d) => {
        if (current)
          this.has_3d.set(has_3d);
      });
    });
  }
  /**
   * The map stays in 2D. A device that cannot draw 3D loses the switch; a
   * download that failed leaves it, so the user can try again.
   */
  on3dFailed(reason) {
    if (reason === "unsupported") {
      this.unsupported_3d.set(true);
      notifyInfo(i18n("EXPLORE.VIEW_3D_UNSUPPORTED"));
      return;
    }
    this.preferred_mode.set("2d");
    notifyError(i18n("EXPLORE.VIEW_3D_LOAD_FAILED"));
  }
  setMode(mode) {
    this.preferred_mode.set(mode);
    if (!this.rememberView())
      return;
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
    }
  }
  setIsometric(isometric) {
    this.isometric.set(isometric);
    if (!this.rememberView())
      return;
    try {
      localStorage.setItem(ISOMETRIC_KEY, `${isometric}`);
    } catch {
    }
  }
  /** Back to the 2D view with no isometric lock. Kiosks call this between visitors. */
  resetView() {
    this.setMode("2d");
    this.setIsometric(false);
  }
  rotate(degrees) {
    this._map()?.rotateBy(degrees);
  }
  /** Change the zoom, as a short animation where the map on show can. */
  zoomTo(zoom) {
    const map = this._map();
    if (map)
      map.zoomTo(zoom);
    else
      this.zoom.set(zoom);
  }
  get use_cisco_maps() {
    return this._use_cisco_maps();
  }
  onLevelChange(zone) {
    log("Map", "Level changed to:", zone?.display_name || zone?.name || zone);
    this._explore.setLevel(zone.id);
  }
  static {
    this.\u0275fac = function InteractiveMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InteractiveMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InteractiveMapComponent, selectors: [["interactive-map"]], viewQuery: function InteractiveMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._map, DynamicMapComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { src: [1, "src"], zoom: [1, "zoom"], center: [1, "center"], reset: [1, "reset"], styles: [1, "styles"], features: [1, "features"], labels: [1, "labels"], lines: [1, "lines"], actions: [1, "actions"], options: [1, "options"], focus: [1, "focus"], fixedResolution: [1, "fixedResolution"], rememberView: [1, "rememberView"] }, outputs: { zoom: "zoomChange", center: "centerChange", reset: "resetChange", mapInfo: "mapInfo" }, ngContentSelectors: _c04, decls: 4, vars: 2, consts: [[3, "zone", "zoom", "options", "reset", "focus", "metadata"], [3, "src", "zoom", "center", "reset", "styles", "features", "lines", "actions", "labels", "options", "focus", "fixedResolution", "mode", "isometric"], [3, "zoom", "reset", "can3d", "loading3d", "mode", "isometric"], [3, "zoneChange", "zoomChange", "zone", "zoom", "options", "reset", "focus", "metadata"], [3, "zoomChange", "centerChange", "mode3dFailed", "loading3d", "mapInfo", "src", "zoom", "center", "reset", "styles", "features", "lines", "actions", "labels", "options", "focus", "fixedResolution", "mode", "isometric"], [3, "zoomChange", "resetChange", "modeChange", "isometricChange", "rotate", "zoom", "reset", "can3d", "loading3d", "mode", "isometric"]], template: function InteractiveMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c04);
        \u0275\u0275conditionalCreate(0, InteractiveMapComponent_Conditional_0_Template, 2, 6, "maps-indoors", 0)(1, InteractiveMapComponent_Conditional_1_Template, 2, 0, "cisco-map")(2, InteractiveMapComponent_Conditional_2_Template, 2, 14, "dynamic-map", 1);
        \u0275\u0275conditionalCreate(3, InteractiveMapComponent_Conditional_3_Template, 1, 6, "map-zoom-controls", 2);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.use_mapsindoors() ? 0 : ctx.use_cisco_maps ? 1 : 2);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.options()?.controls ? 3 : -1);
      }
    }, dependencies: [
      MapsIndoorsComponent,
      DynamicMapComponent,
      CiscoMapComponent,
      MapZoomControlsComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InteractiveMapComponent, [{
    type: Component,
    args: [{ selector: "interactive-map", template: `
        @if (use_mapsindoors()) {
            <maps-indoors
                [zone]="location()"
                (zoneChange)="onLevelChange($event)"
                [zoom]="zoom()"
                (zoomChange)="zoom.set($event)"
                [options]="options()"
                [reset]="reset()"
                [focus]="focus()"
                [metadata]="metadata()"
            >
                <ng-content />
            </maps-indoors>
        } @else if (use_cisco_maps) {
            <cisco-map>
                <ng-content />
            </cisco-map>
        } @else {
            <dynamic-map
                [src]="src()"
                [zoom]="zoom()"
                (zoomChange)="zoom.set($event)"
                [center]="center()"
                (centerChange)="center.set($event)"
                [reset]="reset()"
                [styles]="styles()"
                [features]="features()"
                [lines]="lines()"
                [actions]="actions()"
                [labels]="labels()"
                [options]="renderer_options()"
                [focus]="focus()"
                [fixedResolution]="fixedResolution()"
                [mode]="mode()"
                [isometric]="isometric()"
                (mode3dFailed)="on3dFailed($event)"
                (loading3d)="loading_3d.set($event)"
                (mapInfo)="mapInfo.emit($event)"
            >
                <ng-content />
            </dynamic-map>
        }
        @if (options()?.controls) {
            <map-zoom-controls
                [zoom]="zoom()"
                (zoomChange)="zoomTo($event)"
                [(reset)]="reset"
                [can3d]="can_3d()"
                [loading3d]="loading_3d()"
                [mode]="mode()"
                (modeChange)="setMode($event)"
                [isometric]="isometric()"
                (isometricChange)="setIsometric($event)"
                (rotate)="rotate($event)"
            />
        }
    `, imports: [
      MapsIndoorsComponent,
      DynamicMapComponent,
      CiscoMapComponent,
      MapZoomControlsComponent
    ] }]
  }], () => [], { src: [{ type: Input, args: [{ isSignal: true, alias: "src", required: false }] }], zoom: [{ type: Input, args: [{ isSignal: true, alias: "zoom", required: false }] }, { type: Output, args: ["zoomChange"] }], center: [{ type: Input, args: [{ isSignal: true, alias: "center", required: false }] }, { type: Output, args: ["centerChange"] }], reset: [{ type: Input, args: [{ isSignal: true, alias: "reset", required: false }] }, { type: Output, args: ["resetChange"] }], styles: [{ type: Input, args: [{ isSignal: true, alias: "styles", required: false }] }], features: [{ type: Input, args: [{ isSignal: true, alias: "features", required: false }] }], labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], actions: [{ type: Input, args: [{ isSignal: true, alias: "actions", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], focus: [{ type: Input, args: [{ isSignal: true, alias: "focus", required: false }] }], fixedResolution: [{ type: Input, args: [{ isSignal: true, alias: "fixedResolution", required: false }] }], rememberView: [{ type: Input, args: [{ isSignal: true, alias: "rememberView", required: false }] }], mapInfo: [{ type: Output, args: ["mapInfo"] }], _map: [{ type: ViewChild, args: [forwardRef(() => DynamicMapComponent), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InteractiveMapComponent, { className: "InteractiveMapComponent", filePath: "libs/components/src/lib/interactive-map.component.ts", lineNumber: 127 });
})();

export {
  ExploreStateService,
  InteractiveMapComponent
};
//# debugId=9e287c58-82a1-5222-938e-369af82cdb43
//# sourceMappingURL=chunk-VCOKCJNI.js.map
