import {
  MAX_GRID_SIDE,
  MAX_NAME_LENGTH,
  MAX_POINTS,
  NavBuilding,
  NavGrid,
  POINT_KINDS,
  WAYFINDING_VERSION,
  directionIcon,
  directionTexts,
  fitsMap,
  loadBuildingNav,
  mapCorners,
  mapToGeo,
  parseLatLng,
  parsePlacement,
  routeDirections,
  saveLevelNav
} from "./chunk-25UQ7PRA.js";
import {
  detectMap3D
} from "./chunk-FWS2I3B2.js";
import {
  collectProtectedIds
} from "./chunk-YWRUPVCO.js";
import {
  MapManagementService
} from "./chunk-YR7QJOB3.js";
import "./chunk-IO5MLQ7B.js";
import {
  CounterComponent
} from "./chunk-SOLHSJZ7.js";
import "./chunk-IJFYJN3O.js";
import "./chunk-BKR3TIUU.js";
import "./chunk-QKU4OTGN.js";
import "./chunk-BIBCCEHM.js";
import {
  InteractiveMapComponent
} from "./chunk-VCOKCJNI.js";
import "./chunk-EWLCGHEM.js";
import {
  getMapDetails
} from "./chunk-J476N3GY.js";
import {
  openConfirmModal
} from "./chunk-FRO3M4BD.js";
import "./chunk-HISNXUIN.js";
import "./chunk-OPMGZXXE.js";
import "./chunk-YZ3IWSYV.js";
import "./chunk-2JUKINMP.js";
import "./chunk-QCS2RJJF.js";
import "./chunk-YEYLWN5J.js";
import {
  SelectComponent
} from "./chunk-PGR533QM.js";
import "./chunk-IBDSIY6W.js";
import {
  OptionComponent
} from "./chunk-543MXGDI.js";
import "./chunk-IO7E66OI.js";
import "./chunk-7RN33YFZ.js";
import {
  SpinnerComponent
} from "./chunk-FC7223TD.js";
import "./chunk-KWEZX3IX.js";
import "./chunk-7JVH6K65.js";
import "./chunk-22JFZ7JV.js";
import "./chunk-X4KFT7UA.js";
import "./chunk-365GQAS6.js";
import {
  TooltipDirective
} from "./chunk-MHJE5XIB.js";
import "./chunk-NCMUNP7H.js";
import "./chunk-GTFL6VP5.js";
import {
  Dialog
} from "./chunk-AZJ7RNJD.js";
import "./chunk-HB5IAXL2.js";
import {
  parseMap
} from "./chunk-ZIBUBL5Q.js";
import "./chunk-ONDFPZMH.js";
import {
  LINEAR_KINDS,
  effectiveAnnotation,
  mapUnit
} from "./chunk-IRVSBOFO.js";
import {
  FormFieldComponent
} from "./chunk-EHC7T2Y5.js";
import "./chunk-GWEFG47A.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel,
  RangeValueAccessor
} from "./chunk-MQYKH4JQ.js";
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
  MAP_FEATURE_DATA,
  OrganisationService
} from "./chunk-E4IY4CEC.js";
import {
  i18n
} from "./chunk-NWTPQOKH.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-ICWHD4I6.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute,
  RouterLink,
  RouterModule
} from "./chunk-U2IFAY3G.js";
import {
  Component,
  ElementRef,
  Input,
  Output,
  ViewChild,
  ViewEncapsulation,
  afterNextRender,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-BKC3Q4R6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/map-route.component.ts
function MapRouteComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "svg", 0);
    \u0275\u0275domElement(1, "path", 1)(2, "path", 2)(3, "path", 3);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("d", ctx_r0.path());
    \u0275\u0275advance();
    \u0275\u0275classProp("evacuation", ctx_r0.variant() === "evacuation");
    \u0275\u0275attribute("d", ctx_r0.path());
    \u0275\u0275advance();
    \u0275\u0275classProp("evacuation", ctx_r0.variant() === "evacuation");
    \u0275\u0275attribute("d", ctx_r0.ends());
  }
}
var MapRouteComponent = class _MapRouteComponent {
  constructor() {
    this.points = input(
      [],
      ...ngDevMode ? [{ debugName: "points" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.variant = input(
      "route",
      ...ngDevMode ? [{ debugName: "variant" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.path = computed(
      () => {
        const points = this.points();
        if (points.length < 2)
          return "";
        return points.map((p, i) => `${i ? "L" : "M"}${round(p.x)} ${round(p.y)}`).join(" ");
      },
      ...ngDevMode ? [{ debugName: "path" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ends = computed(
      () => {
        const points = this.points();
        if (points.length < 2)
          return "";
        const end = points[points.length - 1];
        return `M${round(end.x)} ${round(end.y)}h0`;
      },
      ...ngDevMode ? [{ debugName: "ends" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function MapRouteComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapRouteComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapRouteComponent, selectors: [["map-route"]], inputs: { points: [1, "points"], variant: [1, "variant"] }, decls: 1, vars: 1, consts: [["viewBox", "0 0 1 1", "preserveAspectRatio", "none", "aria-hidden", "true", 1, "absolute", "inset-0", "h-full", "w-full", "overflow-visible"], ["vector-effect", "non-scaling-stroke", 1, "route-casing"], ["vector-effect", "non-scaling-stroke", 1, "route-line"], ["vector-effect", "non-scaling-stroke", 1, "route-end"]], template: function MapRouteComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, MapRouteComponent_Conditional_0_Template, 4, 7, ":svg:svg", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.path() ? 0 : -1);
      }
    }, styles: ["\n[_nghost-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\npath[_ngcontent-%COMP%] {\n  fill: none;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.route-casing[_ngcontent-%COMP%] {\n  stroke: var(--%NS%base-100, #fff);\n  stroke-width: 9px;\n}\n.route-line[_ngcontent-%COMP%] {\n  stroke: var(--%NS%secondary, #2563eb);\n  stroke-width: 5px;\n  stroke-dasharray: 1 10;\n  animation: _ngcontent-%COMP%_route-flow 0.8s linear infinite;\n}\n.route-end[_ngcontent-%COMP%] {\n  stroke: var(--%NS%secondary, #2563eb);\n  stroke-width: 14px;\n}\n.evacuation[_ngcontent-%COMP%] {\n  stroke: var(--%NS%error, #dc2626);\n}\n@keyframes _ngcontent-%COMP%_route-flow {\n  to {\n    stroke-dashoffset: -11;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .route-line[_ngcontent-%COMP%] {\n    animation: none;\n    stroke-dasharray: none;\n  }\n}\n/*# sourceMappingURL=map-route.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapRouteComponent, [{
    type: Component,
    args: [{ selector: "map-route", template: `
        @if (path()) {
            <svg
                class="absolute inset-0 h-full w-full overflow-visible"
                viewBox="0 0 1 1"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    class="route-casing"
                    [attr.d]="path()"
                    vector-effect="non-scaling-stroke"
                />
                <path
                    class="route-line"
                    [class.evacuation]="variant() === 'evacuation'"
                    [attr.d]="path()"
                    vector-effect="non-scaling-stroke"
                />
                <!-- Zero length lines with round caps draw round dots in a stretched view box -->
                <path
                    class="route-end"
                    [class.evacuation]="variant() === 'evacuation'"
                    [attr.d]="ends()"
                    vector-effect="non-scaling-stroke"
                />
            </svg>
        }
    `, styles: ["/* angular:styles/component:css;24f1c3c25a878b17d4c15eefb90bbf59b0270531f659be0e6dc08d7f8324f18f;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/map-route.component.ts */\n:host {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\npath {\n  fill: none;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.route-casing {\n  stroke: var(--base-100, #fff);\n  stroke-width: 9px;\n}\n.route-line {\n  stroke: var(--secondary, #2563eb);\n  stroke-width: 5px;\n  stroke-dasharray: 1 10;\n  animation: route-flow 0.8s linear infinite;\n}\n.route-end {\n  stroke: var(--secondary, #2563eb);\n  stroke-width: 14px;\n}\n.evacuation {\n  stroke: var(--error, #dc2626);\n}\n@keyframes route-flow {\n  to {\n    stroke-dashoffset: -11;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .route-line {\n    animation: none;\n    stroke-dasharray: none;\n  }\n}\n/*# sourceMappingURL=map-route.component.css.map */\n"] }]
  }], null, { points: [{ type: Input, args: [{ isSignal: true, alias: "points", required: false }] }], variant: [{ type: Input, args: [{ isSignal: true, alias: "variant", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapRouteComponent, { className: "MapRouteComponent", filePath: "libs/components/src/lib/map-route.component.ts", lineNumber: 81 });
})();
function round(value) {
  return Math.round(value * 1e5) / 1e5;
}

// libs/wayfinding/src/lib/generate.ts
var DEFAULT_CELL_M = 0.25;
function generateGrid(blockers, options) {
  const { view_box, unit } = options;
  if (!(unit > 0) || !(view_box.width > 0) || !(view_box.height > 0)) {
    throw new Error("Map scale is needed to generate a wayfinding grid");
  }
  const width_m = view_box.width / unit;
  const height_m = view_box.height / unit;
  const cell_m = Math.max(options.cell_m || DEFAULT_CELL_M, Math.max(width_m, height_m) / MAX_GRID_SIDE);
  const cols = Math.min(MAX_GRID_SIDE, Math.max(1, Math.round(width_m / cell_m)));
  const rows = Math.min(MAX_GRID_SIDE, Math.max(1, Math.round(height_m / cell_m)));
  const walkable = new Uint8Array(cols * rows).fill(1);
  const sx = cols / view_box.width;
  const sy = rows / view_box.height;
  const toGrid = (p) => [
    (p[0] - view_box.x) * sx,
    (p[1] - view_box.y) * sy
  ];
  for (const blocker of blockers) {
    const rings = blocker.rings.filter((ring) => ring.length >= 3).map((ring) => ring.map(toGrid));
    if (rings.length)
      fillRings(rings, walkable, cols, rows);
    const radius = Math.max(0.75, blocker.width / 2 * Math.max(sx, sy));
    for (const line of blocker.lines) {
      const points = line.map(toGrid);
      for (let i = 1; i < points.length; i++) {
        strokeSegment(points[i - 1], points[i], radius, walkable, cols, rows);
      }
    }
  }
  return new NavGrid(cols, rows, width_m, height_m, walkable);
}
function fillRings(rings, walkable, cols, rows) {
  let min_y = Infinity;
  let max_y = -Infinity;
  for (const ring of rings) {
    for (const [, y] of ring) {
      min_y = Math.min(min_y, y);
      max_y = Math.max(max_y, y);
    }
  }
  const first = Math.max(0, Math.ceil(min_y - 0.5));
  const last = Math.min(rows - 1, Math.floor(max_y - 0.5));
  const crossings = [];
  for (let row = first; row <= last; row++) {
    const y = row + 0.5;
    crossings.length = 0;
    for (const ring of rings) {
      for (let i = 0; i < ring.length; i++) {
        const [x1, y1] = ring[i];
        const [x2, y2] = ring[(i + 1) % ring.length];
        if (y1 <= y === y2 <= y)
          continue;
        crossings.push(x1 + (y - y1) / (y2 - y1) * (x2 - x1));
      }
    }
    crossings.sort((a, b) => a - b);
    for (let i = 0; i + 1 < crossings.length; i += 2) {
      const from = Math.max(0, Math.ceil(crossings[i] - 0.5));
      const to = Math.min(cols - 1, Math.floor(crossings[i + 1] - 0.5));
      if (to >= from)
        walkable.fill(0, row * cols + from, row * cols + to + 1);
    }
  }
}
function strokeSegment(a, b, radius, walkable, cols, rows) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length_sq = dx * dx + dy * dy;
  const radius_sq = radius * radius;
  const col_from = Math.max(0, Math.floor(Math.min(a[0], b[0]) - radius));
  const col_to = Math.min(cols - 1, Math.floor(Math.max(a[0], b[0]) + radius));
  const row_from = Math.max(0, Math.floor(Math.min(a[1], b[1]) - radius));
  const row_to = Math.min(rows - 1, Math.floor(Math.max(a[1], b[1]) + radius));
  for (let row = row_from; row <= row_to; row++) {
    for (let col = col_from; col <= col_to; col++) {
      const px = col + 0.5 - a[0];
      const py = row + 0.5 - a[1];
      const t = length_sq ? Math.max(0, Math.min(1, (px * dx + py * dy) / length_sq)) : 0;
      const ex = px - t * dx;
      const ey = py - t * dy;
      if (ex * ex + ey * ey <= radius_sq)
        walkable[row * cols + col] = 0;
    }
  }
}

// libs/components/src/lib/outdoor-map.component.ts
var _c0 = ["container"];
function OutdoorMapComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "EXPLORE.MAP_FAILED_TO_LOAD"), " ");
  }
}
var STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
var WORKER_PATH = "assets/maplibre/maplibre-gl-worker.mjs";
var OVERLAY_PX = 2048;
var MAX_OVERLAYS = 8;
var LINE_SOURCE = "outdoor-lines";
var LINE_LAYER = "outdoor-lines";
var DASHED_LAYER = "outdoor-lines-dashed";
var EDIT_SOURCE = "outdoor-edit";
var EDIT_FILL = "outdoor-edit-fill";
var EDIT_LINE = "outdoor-edit-line";
var EDIT_HANDLE = "outdoor-edit-handle";
var HANDLE_AT = { x: 0.5, y: -0.15 };
var OutdoorMapComponent = class _OutdoorMapComponent {
  constructor() {
    this.overlays = input(
      [],
      ...ngDevMode ? [{ debugName: "overlays" }] : (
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
    this.padding = input(
      {
        top: 48,
        right: 48,
        bottom: 48,
        left: 48
      },
      ...ngDevMode ? [{ debugName: "padding" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fit = input(
      "always",
      ...ngDevMode ? [{ debugName: "fit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.edit = input(
      null,
      ...ngDevMode ? [{ debugName: "edit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.placementChange = output();
    this.failed = signal(
      false,
      ...ngDevMode ? [{ debugName: "failed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._container = viewChild.required(
      "container",
      ...ngDevMode ? [{ debugName: "_container" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._host = inject(ElementRef);
    this._map = signal(
      null,
      ...ngDevMode ? [{ debugName: "_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._shown = /* @__PURE__ */ new Map();
    this._overlay_change = 0;
    this._destroyed = false;
    this._instance = null;
    this._fitted = false;
    afterNextRender(() => void this._load());
    effect(() => {
      const map = this._map();
      const overlays = this.overlays();
      if (map)
        untracked(() => void this._syncOverlays(map, overlays));
    });
    effect(() => {
      const map = this._map();
      const lines = this.lines();
      if (map)
        untracked(() => this._syncLines(map, lines));
    });
    effect(() => {
      const map = this._map();
      const edit = this.edit();
      if (map)
        untracked(() => this._drawEdit(map, edit));
    });
    effect(() => {
      const map = this._map();
      const bounds = fitBounds(this.overlays(), this.lines());
      const padding = this.padding();
      const once = this.fit() === "once";
      if (!map || !bounds || once && this._fitted)
        return;
      this._fitted = true;
      untracked(() => map.fitBounds(bounds, { padding, maxZoom: 19, duration: 0 }));
    });
  }
  /** Centre of the view, or `null` before the map loads */
  centre() {
    const centre = this._map()?.getCenter();
    return centre ? { lat: centre.lat, lng: centre.lng } : null;
  }
  ngOnDestroy() {
    this._destroyed = true;
    this._instance?.remove();
    this._instance = null;
    this._map.set(null);
  }
  async _load() {
    const container = this._container().nativeElement;
    try {
      const lib = await import("./maplibre-gl-ZH3GQGDL.js");
      if (this._destroyed)
        return;
      lib.setWorkerUrl(new URL(WORKER_PATH, document.baseURI).href);
      const map = new lib.Map({
        container,
        style: STYLE_URL,
        attributionControl: { compact: false },
        center: [0, 0],
        zoom: 1
      });
      this._instance = map;
      let style_loaded = false;
      map.once("style.load", () => style_loaded = true);
      map.on("error", (event) => {
        console.error("Outdoor map error", event.error);
        if (this._map() || "tile" in event)
          return;
        if (style_loaded && !("sourceId" in event))
          return;
        this.failed.set(true);
      });
      map.on("load", () => {
        if (this._destroyed || this.failed())
          return;
        this._addLineLayers(map);
        this._addEditLayers(map);
        this._map.set(map);
      });
    } catch (error) {
      console.error("Outdoor map failed to load", error);
      this.failed.set(true);
    }
  }
  _addLineLayers(map) {
    map.addSource(LINE_SOURCE, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] }
    });
    const paint = {
      "line-color": ["get", "color"],
      "line-width": 5
    };
    const layout = { "line-cap": "round", "line-join": "round" };
    map.addLayer({
      id: LINE_LAYER,
      type: "line",
      source: LINE_SOURCE,
      filter: ["!", ["get", "dashed"]],
      paint,
      layout
    });
    map.addLayer({
      id: DASHED_LAYER,
      type: "line",
      source: LINE_SOURCE,
      filter: ["get", "dashed"],
      paint: __spreadProps(__spreadValues({}, paint), { "line-dasharray": [0.1, 2] }),
      layout
    });
  }
  _syncLines(map, lines) {
    map.getSource(LINE_SOURCE)?.setData({
      type: "FeatureCollection",
      features: lines.filter((line) => line.points.length > 1).map((line) => ({
        type: "Feature",
        properties: {
          color: cssColor(this._host.nativeElement, line.color),
          dashed: !!line.dashed
        },
        geometry: {
          type: "LineString",
          coordinates: line.points.map((p) => [p.lng, p.lat])
        }
      }))
    });
  }
  /** Add new floor plans and remove old ones. Plans draw below the lines. */
  async _syncOverlays(map, overlays) {
    const change = ++this._overlay_change;
    const wanted = new Map(overlays.slice(0, MAX_OVERLAYS).map((item) => [item.id, item]));
    for (const [id, url] of this._shown) {
      const item = wanted.get(id);
      if (item && item.map_url === url) {
        map.getSource(id)?.setCoordinates(lngLats(item.corners));
        continue;
      }
      if (map.getLayer(id))
        map.removeLayer(id);
      if (map.getSource(id))
        map.removeSource(id);
      this._shown.delete(id);
    }
    for (const item of wanted.values()) {
      if (this._shown.has(item.id))
        continue;
      const image = await drawPlan(item.map_url).catch(() => "");
      if (change !== this._overlay_change || this._destroyed)
        return;
      if (!image)
        continue;
      map.addSource(item.id, {
        type: "image",
        url: image,
        coordinates: lngLats(item.corners)
      });
      map.addLayer({
        id: item.id,
        type: "raster",
        source: item.id,
        paint: { "raster-opacity": 0.9 }
      }, LINE_LAYER);
      this._shown.set(item.id, item.map_url);
    }
  }
  _addEditLayers(map) {
    const color = cssColor(this._host.nativeElement, "var(--secondary, #2563eb)");
    map.addSource(EDIT_SOURCE, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] }
    });
    map.addLayer({
      id: EDIT_FILL,
      type: "fill",
      source: EDIT_SOURCE,
      filter: ["==", ["get", "kind"], "plan"],
      paint: { "fill-color": color, "fill-opacity": 0.08 }
    });
    map.addLayer({
      id: EDIT_LINE,
      type: "line",
      source: EDIT_SOURCE,
      filter: ["!=", ["get", "kind"], "handle"],
      paint: { "line-color": color, "line-width": 2 }
    });
    map.addLayer({
      id: EDIT_HANDLE,
      type: "circle",
      source: EDIT_SOURCE,
      filter: ["==", ["get", "kind"], "handle"],
      paint: {
        "circle-radius": 9,
        "circle-color": "#fff",
        "circle-stroke-color": color,
        "circle-stroke-width": 3
      }
    });
    const canvas = map.getCanvas();
    for (const [layer, cursor] of [
      [EDIT_FILL, "move"],
      [EDIT_HANDLE, "grab"]
    ]) {
      map.on("mouseenter", layer, () => canvas.style.cursor = cursor);
      map.on("mouseleave", layer, () => canvas.style.cursor = "");
    }
    map.getCanvasContainer().addEventListener("pointerdown", (event) => this._startDrag(map, event));
  }
  /** Outline and rotate handle of the plan of `edit`, at a place */
  _drawEdit(map, edit, placement = edit?.placement) {
    const source = map.getSource(EDIT_SOURCE);
    if (!source)
      return;
    if (!edit || !placement) {
      source.setData({ type: "FeatureCollection", features: [] });
      return;
    }
    const corners = mapCorners(edit.size, placement);
    const point = (p) => [p.lng, p.lat];
    const top = mapToGeo({ x: 0.5, y: 0 }, edit.size, placement);
    const handle = mapToGeo(HANDLE_AT, edit.size, placement);
    source.setData({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { kind: "plan" },
          geometry: {
            type: "Polygon",
            coordinates: [[...corners, corners[0]].map(point)]
          }
        },
        {
          type: "Feature",
          properties: { kind: "stem" },
          geometry: {
            type: "LineString",
            coordinates: [point(top), point(handle)]
          }
        },
        {
          type: "Feature",
          properties: { kind: "handle" },
          geometry: { type: "Point", coordinates: point(handle) }
        }
      ]
    });
  }
  /**
   * Drag the plan of `edit` by its outline, or turn it by its handle. The
   * map does not pan during the drag. The plan moves at once, and the new
   * place goes out when the drag ends.
   */
  _startDrag(map, event) {
    const edit = this.edit();
    if (!edit || !event.isPrimary || event.button !== 0)
      return;
    const container = map.getCanvasContainer();
    const pixel = (e) => {
      const rect = container.getBoundingClientRect();
      return [e.clientX - rect.left, e.clientY - rect.top];
    };
    const hit = map.queryRenderedFeatures(pixel(event), {
      layers: [EDIT_HANDLE, EDIT_FILL]
    });
    if (!hit.length)
      return;
    const turn = hit.some((feature) => feature.layer.id === EDIT_HANDLE);
    const from = edit.placement;
    map.dragPan.disable();
    container.setPointerCapture(event.pointerId);
    const image = map.getSource(edit.overlay_id);
    const start = map.unproject(pixel(event));
    let draft = null;
    const show = (placement) => {
      image?.setCoordinates(lngLats(mapCorners(edit.size, placement)));
      this._drawEdit(map, edit, placement);
    };
    const move = (e) => {
      draft = draggedPlacement(from, start, map.unproject(pixel(e)), turn);
      show(draft);
    };
    const stop = () => {
      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerup", end);
      container.removeEventListener("pointercancel", cancel);
      map.dragPan.enable();
    };
    const end = () => {
      stop();
      if (draft)
        this.placementChange.emit(roundPlacement(draft));
    };
    const cancel = () => {
      stop();
      show(from);
    };
    container.addEventListener("pointermove", move);
    container.addEventListener("pointerup", end);
    container.addEventListener("pointercancel", cancel);
  }
  static {
    this.\u0275fac = function OutdoorMapComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OutdoorMapComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OutdoorMapComponent, selectors: [["outdoor-map"]], viewQuery: function OutdoorMapComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._container, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { overlays: [1, "overlays"], lines: [1, "lines"], padding: [1, "padding"], fit: [1, "fit"], edit: [1, "edit"] }, outputs: { placementChange: "placementChange" }, decls: 3, vars: 2, consts: [["container", ""], [1, "absolute", "inset-0"], ["role", "alert", 1, "bg-base-100", "absolute", "inset-0", "flex", "items-center", "justify-center", "p-4", "text-center"]], template: function OutdoorMapComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 1, 0);
        \u0275\u0275conditionalCreate(2, OutdoorMapComponent_Conditional_2_Template, 3, 3, "p", 2);
      }
      if (rf & 2) {
        \u0275\u0275attribute("inert", ctx.failed() ? "" : null);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.failed() ? 2 : -1);
      }
    }, dependencies: [TranslatePipe], styles: ["/* angular:styles/component:css;6c91c541b64e6bc46cb4c9a911face0faf1508ac8fc05128b51c97ee7d2030ff;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/outdoor-map.component.ts */\noutdoor-map {\n  display: block;\n  position: relative;\n  overflow: hidden;\n}\noutdoor-map .maplibregl-canvas {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\noutdoor-map .maplibregl-ctrl-bottom-right {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  z-index: 2;\n}\noutdoor-map .maplibregl-ctrl-attrib {\n  background: rgb(255 255 255 / 0.8);\n  color: rgb(0 0 0 / 0.75);\n  font-size: 0.75rem;\n  padding: 0 0.25rem;\n}\noutdoor-map .maplibregl-ctrl-attrib a {\n  color: inherit;\n}\n/*# sourceMappingURL=outdoor-map.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OutdoorMapComponent, [{
    type: Component,
    args: [{ selector: "outdoor-map", template: `
        <div
            #container
            class="absolute inset-0"
            [attr.inert]="failed() ? '' : null"
        ></div>
        @if (failed()) {
            <p
                role="alert"
                class="bg-base-100 absolute inset-0 flex items-center justify-center p-4 text-center"
            >
                {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
            </p>
        }
    `, imports: [TranslatePipe], encapsulation: ViewEncapsulation.None, styles: ["/* angular:styles/component:css;6c91c541b64e6bc46cb4c9a911face0faf1508ac8fc05128b51c97ee7d2030ff;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/outdoor-map.component.ts */\noutdoor-map {\n  display: block;\n  position: relative;\n  overflow: hidden;\n}\noutdoor-map .maplibregl-canvas {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\noutdoor-map .maplibregl-ctrl-bottom-right {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  z-index: 2;\n}\noutdoor-map .maplibregl-ctrl-attrib {\n  background: rgb(255 255 255 / 0.8);\n  color: rgb(0 0 0 / 0.75);\n  font-size: 0.75rem;\n  padding: 0 0.25rem;\n}\noutdoor-map .maplibregl-ctrl-attrib a {\n  color: inherit;\n}\n/*# sourceMappingURL=outdoor-map.component.css.map */\n"] }]
  }], () => [], { overlays: [{ type: Input, args: [{ isSignal: true, alias: "overlays", required: false }] }], lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: false }] }], padding: [{ type: Input, args: [{ isSignal: true, alias: "padding", required: false }] }], fit: [{ type: Input, args: [{ isSignal: true, alias: "fit", required: false }] }], edit: [{ type: Input, args: [{ isSignal: true, alias: "edit", required: false }] }], placementChange: [{ type: Output, args: ["placementChange"] }], _container: [{ type: ViewChild, args: ["container", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OutdoorMapComponent, { className: "OutdoorMapComponent", filePath: "libs/components/src/lib/outdoor-map.component.ts", lineNumber: 143 });
})();
function lngLats(corners) {
  const [a, b, c, d] = corners.map((p) => [p.lng, p.lat]);
  return [a, b, c, d];
}
function draggedPlacement(from, start, point, turn) {
  if (turn)
    return __spreadProps(__spreadValues({}, from), { bearing: bearingTo(from, point) });
  return __spreadProps(__spreadValues({}, from), {
    lat: from.lat + point.lat - start.lat,
    lng: from.lng + point.lng - start.lng
  });
}
function bearingTo(from, to) {
  const east = (to.lng - from.lng) * Math.cos(from.lat * Math.PI / 180);
  const north = to.lat - from.lat;
  const degrees = Math.atan2(east, north) * 180 / Math.PI;
  return (degrees % 360 + 360) % 360;
}
function roundPlacement(placement) {
  const round2 = (value, places) => Math.round(value * 10 ** places) / 10 ** places;
  return {
    lat: round2(placement.lat, 6),
    lng: round2(placement.lng, 6),
    bearing: round2(placement.bearing, 1)
  };
}
function fitBounds(overlays, lines) {
  const all = [
    ...overlays.flatMap((item) => item.corners),
    ...lines.flatMap((line) => line.points)
  ];
  if (!all.length)
    return null;
  const lngs = all.map((p) => p.lng);
  const lats = all.map((p) => p.lat);
  return [
    [Math.min(...lngs), Math.min(...lats)],
    [Math.max(...lngs), Math.max(...lats)]
  ];
}
function cssColor(host, color) {
  const probe = document.createElement("span");
  probe.style.color = color;
  host.appendChild(probe);
  const computed2 = getComputedStyle(probe).color;
  probe.remove();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context)
    return computed2 || "#2563eb";
  context.fillStyle = computed2 || "#2563eb";
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return `rgba(${r}, ${g}, ${b}, ${a / 255})`;
}
async function drawPlan(map_url) {
  const { raw_data, aspect_ratio } = await getMapDetails(map_url);
  if (!raw_data)
    return "";
  const aspect = aspect_ratio > 0 ? aspect_ratio : 1;
  const width = Math.round(aspect >= 1 ? OVERLAY_PX : OVERLAY_PX * aspect);
  const height = Math.round(aspect >= 1 ? OVERLAY_PX / aspect : OVERLAY_PX);
  const doc = new DOMParser().parseFromString(raw_data, "image/svg+xml");
  const root = doc.documentElement;
  root.setAttribute("width", `${width}`);
  root.setAttribute("height", `${height}`);
  root.setAttribute("preserveAspectRatio", "none");
  const blob = new Blob([new XMLSerializer().serializeToString(doc)], {
    type: "image/svg+xml"
  });
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")?.drawImage(image, 0, 0, width, height);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

// apps/concierge/src/app/map-manager/wayfinding-map.ts
var BLOCKING_KINDS = /* @__PURE__ */ new Set([
  "wall",
  "glass",
  "partition",
  "desk",
  "furniture"
]);
function readWayfindingMap(svg_text, options = {}, blocked_ids = []) {
  const blocked = new Set(blocked_ids);
  const map = parseMap(svg_text);
  let unit = mapUnit(map.svg);
  if (!unit)
    unit = detectMap3D(map, options).unit;
  const blockers = [];
  for (const shape of map.shapes) {
    const id = shape.element.closest("[id]")?.getAttribute("id") || "";
    if (blocked.has(id)) {
      for (const polygon of shape.polygons) {
        blockers.push({
          rings: [polygon.outer, ...polygon.holes],
          lines: [],
          width: 0
        });
      }
      continue;
    }
    const kind = effectiveAnnotation(shape.element)?.kind;
    if (!kind || !BLOCKING_KINDS.has(kind))
      continue;
    const filled = shape.has_fill || !LINEAR_KINDS.has(kind);
    const lines = shape.subpaths.map((sub) => sub.closed ? [...sub.points, sub.points[0]] : sub.points);
    if (filled && shape.polygons.length) {
      for (const polygon of shape.polygons) {
        blockers.push({
          rings: [polygon.outer, ...polygon.holes],
          lines: [],
          width: 0
        });
      }
    }
    if (shape.has_stroke || !filled || !shape.polygons.length) {
      blockers.push({
        rings: [],
        lines,
        width: shape.stroke_width
      });
    }
  }
  return { view_box: map.view_box, unit, blockers };
}
function guessFloor(name) {
  const lower = name.toLowerCase();
  if (/\b(ground|lobby)\b|^g$|\bg\b/.test(lower))
    return 0;
  const basement = /\b(basement|b)\s*(\d+)/.exec(lower);
  if (basement)
    return -parseInt(basement[2], 10);
  const number = /-?\d+/.exec(lower);
  return number ? parseInt(number[0], 10) : 0;
}

// apps/concierge/src/app/map-manager/wayfinding-overlay.component.ts
var _c02 = ["canvas"];
var _forTrack0 = ($index, $item) => $item.id;
function WayfindingOverlayComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "map-route", 2);
  }
  if (rf & 2) {
    const line_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("points", line_r1)("variant", ctx_r1.host.route_variant());
  }
}
function WayfindingOverlayComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 6);
  }
  if (rf & 2) {
    const marker_r3 = ctx;
    \u0275\u0275styleProp("left", marker_r3.x * 100, "%")("top", marker_r3.y * 100, "%");
  }
}
function WayfindingOverlayComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("pointerdown", function WayfindingOverlayComponent_For_7_Template_button_pointerdown_0_listener($event) {
      const point_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointDown($event, point_r5.id));
    })("pointermove", function WayfindingOverlayComponent_For_7_Template_button_pointermove_0_listener($event) {
      const point_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointMove($event, point_r5.id));
    })("pointerup", function WayfindingOverlayComponent_For_7_Template_button_pointerup_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointUp($event));
    });
    \u0275\u0275elementStart(1, "icon", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const point_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", point_r5.x * 100, "%")("top", point_r5.y * 100, "%");
    \u0275\u0275classProp("text-error", point_r5.kind === "fire-exit")("text-base-content", point_r5.kind !== "fire-exit")("ring-2", ctx_r1.host.selected_point() === point_r5.id || ctx_r1.host.isolated().has(point_r5.id))("ring-info", ctx_r1.host.selected_point() === point_r5.id)("ring-warning", ctx_r1.host.selected_point() !== point_r5.id && ctx_r1.host.isolated().has(point_r5.id));
    \u0275\u0275property("title", point_r5.name);
    \u0275\u0275attribute("aria-label", point_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.icons[point_r5.kind]);
  }
}
var POINT_ICONS = {
  exit: "door_open",
  "fire-exit": "local_fire_department",
  lift: "elevator",
  stairs: "stairs"
};
var WALKABLE_TINT = [34, 197, 94, 70];
var WayfindingOverlayComponent = class _WayfindingOverlayComponent {
  constructor() {
    this.host = inject(MAP_FEATURE_DATA).host;
    this.icons = POINT_ICONS;
    this._canvas = viewChild.required(
      "canvas",
      ...ngDevMode ? [{ debugName: "_canvas" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._element = inject(ElementRef);
    this._dragging_point = "";
    this._frame = 0;
    effect((onCleanup) => {
      this.host.revision();
      const grid = this.host.grid();
      const canvas = this._canvas().nativeElement;
      cancelAnimationFrame(this._frame);
      this._frame = requestAnimationFrame(() => drawGrid(canvas, grid));
      onCleanup(() => cancelAnimationFrame(this._frame));
    });
  }
  /** Map position of a pointer event, from the bounds of the overlay */
  _position(event) {
    const rect = this._element.nativeElement.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    };
  }
  onDown(event) {
    event.stopPropagation();
    event.target.setPointerCapture?.(event.pointerId);
    this.host.pointerDown(this._position(event));
  }
  onMove(event) {
    if (!(event.buttons & 1))
      return;
    this.host.pointerMove(this._position(event));
  }
  onUp(event) {
    event.target.releasePointerCapture?.(event.pointerId);
    this.host.pointerUp();
  }
  onPointDown(event, id) {
    event.stopPropagation();
    event.target.setPointerCapture?.(event.pointerId);
    this._dragging_point = id;
    this.host.selectPoint(id);
  }
  onPointMove(event, id) {
    if (this._dragging_point !== id || !(event.buttons & 1))
      return;
    this.host.movePoint(id, this._position(event));
  }
  onPointUp(event) {
    event.target.releasePointerCapture?.(event.pointerId);
    this._dragging_point = "";
    this.host.pointerUp();
  }
  static {
    this.\u0275fac = function WayfindingOverlayComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WayfindingOverlayComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WayfindingOverlayComponent, selectors: [["wayfinding-overlay"]], viewQuery: function WayfindingOverlayComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._canvas, _c02, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 8, vars: 5, consts: [["canvas", ""], [1, "absolute", "inset-0", "h-full", "w-full", 2, "image-rendering", "pixelated"], [3, "points", "variant"], ["input-layer", "", 1, "absolute", "inset-0", 3, "pointerdown", "pointermove", "pointerup", "pointercancel"], [1, "bg-secondary", "absolute", "size-3", "-translate-1/2", "rounded-full", "ring-2", "ring-white", 3, "left", "top"], ["nav-point", "", "type", "button", 1, "bg-base-100", "absolute", "flex", "size-7", "-translate-1/2", "items-center", "justify-center", "rounded-full", "shadow", 3, "text-error", "text-base-content", "ring-2", "ring-info", "ring-warning", "left", "top", "title"], [1, "bg-secondary", "absolute", "size-3", "-translate-1/2", "rounded-full", "ring-2", "ring-white"], ["nav-point", "", "type", "button", 1, "bg-base-100", "absolute", "flex", "size-7", "-translate-1/2", "items-center", "justify-center", "rounded-full", "shadow", 3, "pointerdown", "pointermove", "pointerup", "title"], [1, "text-lg"]], template: function WayfindingOverlayComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "canvas", 1, 0);
        \u0275\u0275repeaterCreate(2, WayfindingOverlayComponent_For_3_Template, 1, 2, "map-route", 2, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275listener("pointerdown", function WayfindingOverlayComponent_Template_div_pointerdown_4_listener($event) {
          return ctx.onDown($event);
        })("pointermove", function WayfindingOverlayComponent_Template_div_pointermove_4_listener($event) {
          return ctx.onMove($event);
        })("pointerup", function WayfindingOverlayComponent_Template_div_pointerup_4_listener($event) {
          return ctx.onUp($event);
        })("pointercancel", function WayfindingOverlayComponent_Template_div_pointercancel_4_listener($event) {
          return ctx.onUp($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, WayfindingOverlayComponent_Conditional_5_Template, 1, 4, "div", 4);
        \u0275\u0275repeaterCreate(6, WayfindingOverlayComponent_For_7_Template, 3, 17, "button", 5, _forTrack0);
      }
      if (rf & 2) {
        let tmp_4_0;
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.host.routes());
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("pointer-events", ctx.host.tool() === "pan" ? "none" : "auto")("cursor", ctx.host.tool() === "pan" ? "" : "crosshair");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_4_0 = ctx.host.marker()) ? 5 : -1, tmp_4_0);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.host.points());
      }
    }, dependencies: [MapRouteComponent, IconComponent], styles: ["\n[_nghost-%COMP%] {\n  position: absolute;\n  inset: 0;\n}\n[nav-point][_ngcontent-%COMP%] {\n  pointer-events: auto;\n  touch-action: none;\n}\n[input-layer][_ngcontent-%COMP%] {\n  touch-action: none;\n}\n/*# sourceMappingURL=wayfinding-overlay.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WayfindingOverlayComponent, [{
    type: Component,
    args: [{ selector: "wayfinding-overlay", template: `
        <canvas
            #canvas
            class="absolute inset-0 h-full w-full"
            style="image-rendering: pixelated"
        ></canvas>
        @for (line of host.routes(); track $index) {
            <map-route [points]="line" [variant]="host.route_variant()" />
        }
        <div
            input-layer
            class="absolute inset-0"
            [style.pointer-events]="host.tool() === 'pan' ? 'none' : 'auto'"
            [style.cursor]="host.tool() === 'pan' ? '' : 'crosshair'"
            (pointerdown)="onDown($event)"
            (pointermove)="onMove($event)"
            (pointerup)="onUp($event)"
            (pointercancel)="onUp($event)"
        ></div>
        @if (host.marker(); as marker) {
            <div
                class="bg-secondary absolute size-3 -translate-1/2 rounded-full ring-2 ring-white"
                [style.left.%]="marker.x * 100"
                [style.top.%]="marker.y * 100"
            ></div>
        }
        @for (point of host.points(); track point.id) {
            <button
                nav-point
                type="button"
                class="bg-base-100 absolute flex size-7 -translate-1/2 items-center justify-center rounded-full shadow"
                [class.text-error]="point.kind === 'fire-exit'"
                [class.text-base-content]="point.kind !== 'fire-exit'"
                [class.ring-2]="
                    host.selected_point() === point.id ||
                    host.isolated().has(point.id)
                "
                [class.ring-info]="host.selected_point() === point.id"
                [class.ring-warning]="
                    host.selected_point() !== point.id &&
                    host.isolated().has(point.id)
                "
                [style.left.%]="point.x * 100"
                [style.top.%]="point.y * 100"
                [attr.aria-label]="point.name"
                [title]="point.name"
                (pointerdown)="onPointDown($event, point.id)"
                (pointermove)="onPointMove($event, point.id)"
                (pointerup)="onPointUp($event)"
            >
                <icon class="text-lg">{{ icons[point.kind] }}</icon>
            </button>
        }
    `, imports: [MapRouteComponent, IconComponent], styles: ["/* angular:styles/component:css;8f78c2873760c53da1e38d5ae4bdaa755e4829d549518301866d81cb5f3d2af2;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/map-manager/wayfinding-overlay.component.ts */\n:host {\n  position: absolute;\n  inset: 0;\n}\n[nav-point] {\n  pointer-events: auto;\n  touch-action: none;\n}\n[input-layer] {\n  touch-action: none;\n}\n/*# sourceMappingURL=wayfinding-overlay.component.css.map */\n"] }]
  }], () => [], { _canvas: [{ type: ViewChild, args: ["canvas", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WayfindingOverlayComponent, { className: "WayfindingOverlayComponent", filePath: "apps/concierge/src/app/map-manager/wayfinding-overlay.component.ts", lineNumber: 138 });
})();
function drawGrid(canvas, grid) {
  const context = canvas.getContext("2d");
  if (!context)
    return;
  if (!grid) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }
  if (canvas.width !== grid.cols)
    canvas.width = grid.cols;
  if (canvas.height !== grid.rows)
    canvas.height = grid.rows;
  const image = context.createImageData(grid.cols, grid.rows);
  const { data } = image;
  const [r, g, b, a] = WALKABLE_TINT;
  for (let i = 0; i < grid.walkable.length; i++) {
    if (!grid.walkable[i])
      continue;
    const offset = i * 4;
    data[offset] = r;
    data[offset + 1] = g;
    data[offset + 2] = b;
    data[offset + 3] = a;
  }
  context.putImageData(image, 0, 0);
}

// apps/concierge/src/app/map-manager/wayfinding-page.component.ts
var _c03 = (a0, a1) => ({ min: a0, max: a1 });
var _forTrack02 = ($index, $item) => $item.id;
function WayfindingPageComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r0.building()?.display_name || ctx_r0.building()?.name, " \xB7 ");
  }
}
function WayfindingPageComponent_Conditional_13_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 14);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 20);
  }
}
function WayfindingPageComponent_Conditional_13_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon");
    \u0275\u0275text(1, "save");
    \u0275\u0275elementEnd();
  }
}
function WayfindingPageComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "p", 9);
    \u0275\u0275element(2, "span", 10);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 11);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_13_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.undo());
    });
    \u0275\u0275elementStart(8, "icon");
    \u0275\u0275text(9, "undo");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 12);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_13_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.discard());
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "delete");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 13);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_13_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.save());
    });
    \u0275\u0275conditionalCreate(18, WayfindingPageComponent_Conditional_13_Conditional_18_Template, 1, 1, "app-spinner", 14)(19, WayfindingPageComponent_Conditional_13_Conditional_19_Template, 2, 0, "icon");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-warning", ctx_r0.unsaved())("bg-success", !ctx_r0.unsaved());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 15, ctx_r0.unsaved() ? "APP.CONCIERGE.MAPS_3D_UNSAVED" : "APP.CONCIERGE.MAPS_3D_SAVED_STATE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.can_undo() || ctx_r0.saving())("appTooltip", \u0275\u0275pipeBind1(6, 17, "APP.CONCIERGE.WAYFINDING_UNDO"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 19, "APP.CONCIERGE.WAYFINDING_UNDO"));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r0.unsaved() || ctx_r0.saving())("appTooltip", \u0275\u0275pipeBind1(11, 21, "APP.CONCIERGE.MAPS_DISCARD"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 23, "APP.CONCIERGE.MAPS_DISCARD"));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r0.unsaved() || !ctx_r0.grid() || ctx_r0.saving())("appTooltip", \u0275\u0275pipeBind1(16, 25, "COMMON.SAVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(17, 27, "COMMON.SAVE"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.saving() ? 18 : 19);
  }
}
function WayfindingPageComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "icon", 15);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27)(1, "icon", 49);
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "APP.CONCIERGE.WAYFINDING_MAP_CHANGED"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_For_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_For_33_Template_button_click_0_listener() {
      const option_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.setTool(option_r5.id));
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected-tool", ctx_r0.tool() === option_r5.id);
    \u0275\u0275property("disabled", !ctx_r0.grid() && option_r5.id !== "pan")("appTooltip", \u0275\u0275pipeBind1(1, 8, option_r5.name));
    \u0275\u0275attribute("tool", option_r5.id)("aria-checked", ctx_r0.tool() === option_r5.id)("aria-label", \u0275\u0275pipeBind1(2, 10, option_r5.name));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(option_r5.icon);
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 51);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "input", 52);
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_37_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.brush_m.set(+$event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "APP.CONCIERGE.WAYFINDING_BRUSH"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.metres(ctx_r0.brush_m()));
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.brush_m());
    \u0275\u0275control();
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 54);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const kind_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", kind_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, ctx_r0.kind_names[kind_r8]), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-form-field", 37)(1, "app-select", 53);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_Template_app_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.point_kind.set($event));
    });
    \u0275\u0275repeaterCreate(3, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_For_4_Template, 3, 4, "app-option", 54, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.point_kind());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 2, "APP.CONCIERGE.WAYFINDING_TOOL_POINT"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.kinds);
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r10 = ctx.$implicit;
    \u0275\u0275property("value", item_r10.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r10.display_name || item_r10.name);
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 55);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-form-field", 56)(4, "app-select", 57);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_Template_app_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.destination_level.set($event);
      return \u0275\u0275resetView(ctx_r0.clearPreview());
    });
    \u0275\u0275elementStart(6, "app-option", 58);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_For_10_Template, 2, 2, "app-option", 54, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label", 59)(12, "input", 60);
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.avoid_stairs.set($event);
      return \u0275\u0275resetView(ctx_r0.clearPreview());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 6, "APP.CONCIERGE.WAYFINDING_DESTINATION"));
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(5, 8, "APP.CONCIERGE.WAYFINDING_THIS_LEVEL"))("ngModel", ctx_r0.destination_level());
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 10, "APP.CONCIERGE.WAYFINDING_THIS_LEVEL"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.other_levels());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r0.avoid_stairs());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 12, "APP.CONCIERGE.WAYFINDING_AVOID_STAIRS"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_40_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 63)(1, "icon", 64);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 65);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r11.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r11.text);
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 38)(1, "h2", 23);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 61);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ol", 62);
    \u0275\u0275repeaterCreate(7, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_40_For_8_Template, 5, 2, "li", 63, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "APP.CONCIERGE.WAYFINDING_PREVIEW"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.preview_text());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.steps());
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_For_49_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 68);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("id", "wayfinding-" + field_r13.id + "-error");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 2, "APP.CONCIERGE.WAYFINDING_GEO_RANGE", \u0275\u0275pureFunction2(5, _c03, field_r13.min, field_r13.max)), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_For_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 66);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-form-field", 56)(4, "input", 67, 0);
    \u0275\u0275listener("input", function WayfindingPageComponent_Conditional_15_Conditional_2_For_49_Template_input_input_4_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.geo_typing.set(true));
    })("change", function WayfindingPageComponent_Conditional_15_Conditional_2_For_49_Template_input_change_4_listener() {
      const field_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const geo_input_r14 = \u0275\u0275reference(5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.setGeo(field_r13.id, geo_input_r14.value));
    })("blur", function WayfindingPageComponent_Conditional_15_Conditional_2_For_49_Template_input_blur_4_listener() {
      const field_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const geo_input_r14 = \u0275\u0275reference(5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(geo_input_r14.value = "" + (ctx_r0.geo()?.[field_r13.id] ?? ""));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, WayfindingPageComponent_Conditional_15_Conditional_2_For_49_Conditional_6_Template, 3, 8, "p", 68);
  }
  if (rf & 2) {
    const field_r13 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("for", "wayfinding-" + field_r13.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 11, field_r13.name));
    \u0275\u0275advance(3);
    \u0275\u0275property("id", "wayfinding-" + field_r13.id)("name", "geo-" + field_r13.id)("step", field_r13.step)("min", field_r13.min)("max", field_r13.max)("value", ctx_r0.geo()?.[field_r13.id] ?? "");
    \u0275\u0275attribute("aria-invalid", ctx_r0.geo_error() === field_r13.id || null)("aria-describedby", ctx_r0.geo_error() === field_r13.id ? "wayfinding-" + field_r13.id + "-error" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.geo_error() === field_r13.id ? 6 : -1);
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 69);
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_51_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.useBuildingLocation());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.CONCIERGE.WAYFINDING_USE_BUILDING_LOCATION"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_52_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.clearGeo());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.CLEAR"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 44)(1, "input", 71);
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_53_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.world_map.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.world_map());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "APP.CONCIERGE.WAYFINDING_SHOW_WORLD_MAP"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 72);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 73);
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_54_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.placeAtMapCentre());
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "APP.CONCIERGE.WAYFINDING_DRAG_HINT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "APP.CONCIERGE.WAYFINDING_PLACE_AT_CENTRE"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 46);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.CONCIERGE.WAYFINDING_POINTS_EMPTY"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_For_62_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 78);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3, "warning");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.WAYFINDING_POINT_ISOLATED"))("label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.WAYFINDING_POINT_ISOLATED"));
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_For_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 74);
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_For_62_Template_li_click_0_listener() {
      const point_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selected_point.set(point_r20.id));
    });
    \u0275\u0275elementStart(1, "icon", 75);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 76)(5, "input", 77);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_For_62_Template_input_ngModelChange_5_listener($event) {
      const point_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.renamePoint(point_r20.id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, WayfindingPageComponent_Conditional_15_Conditional_2_For_62_Conditional_7_Template, 4, 6, "icon", 78);
    \u0275\u0275elementStart(8, "button", 79);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_For_62_Template_button_click_8_listener() {
      const point_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.removePoint(point_r20.id));
    });
    \u0275\u0275elementStart(11, "icon");
    \u0275\u0275text(12, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const point_r20 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected-row", ctx_r0.selected_point() === point_r20.id);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-error", point_r20.kind === "fire-exit");
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 13, ctx_r0.kind_names[point_r20.kind]));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.icons[point_r20.kind]);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", "name-" + point_r20.id)("maxlength", ctx_r0.max_name)("ngModel", point_r20.name);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 15, "APP.CONCIERGE.WAYFINDING_POINT_NAME"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isolated().has(point_r20.id) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(9, 17, "COMMON.REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 19, "COMMON.REMOVE"));
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.CONCIERGE.WAYFINDING_CONNECT_HINT"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 22)(1, "h2", 23);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 24);
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.generate());
    });
    \u0275\u0275elementStart(5, "div", 25)(6, "icon");
    \u0275\u0275text(7, "auto_fix_high");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 26);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_13_Template, 5, 3, "p", 27);
    \u0275\u0275elementStart(14, "div", 28)(15, "label", 29);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "a-counter", 30);
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Template_a_counter_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setWidth($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 31)(20, "label", 32);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "a-counter", 33);
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Template_a_counter_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setFloor($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 26);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "section", 22)(28, "h2", 34);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 35);
    \u0275\u0275repeaterCreate(32, WayfindingPageComponent_Conditional_15_Conditional_2_For_33_Template, 5, 12, "button", 36, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 26);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(37, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_37_Template, 6, 5);
    \u0275\u0275conditionalCreate(38, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_Template, 5, 4, "app-form-field", 37);
    \u0275\u0275conditionalCreate(39, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_Template, 15, 14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(40, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_40_Template, 9, 4, "section", 38);
    \u0275\u0275elementStart(41, "section", 39)(42, "h2", 23);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "p", 40);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(48, WayfindingPageComponent_Conditional_15_Conditional_2_For_49_Template, 7, 13, null, null, _forTrack02);
    \u0275\u0275elementStart(50, "div", 41);
    \u0275\u0275conditionalCreate(51, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_51_Template, 3, 3, "button", 42);
    \u0275\u0275conditionalCreate(52, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_52_Template, 3, 3, "button", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(53, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_53_Template, 4, 4, "label", 44);
    \u0275\u0275conditionalCreate(54, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_54_Template, 6, 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "section", 45)(56, "h2", 23);
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(59, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_59_Template, 3, 3, "p", 46);
    \u0275\u0275elementStart(60, "ul", 47);
    \u0275\u0275repeaterCreate(61, WayfindingPageComponent_Conditional_15_Conditional_2_For_62_Template, 13, 21, "li", 48, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(63, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_63_Template, 3, 3, "p", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 32, "APP.CONCIERGE.WAYFINDING_AREA"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 34, ctx_r0.grid() ? "APP.CONCIERGE.WAYFINDING_REGENERATE" : "APP.CONCIERGE.WAYFINDING_GENERATE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 36, "APP.CONCIERGE.WAYFINDING_AREA_HINT"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.map_changed() ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 38, "APP.CONCIERGE.MAPS_3D_WIDTH"));
    \u0275\u0275advance(2);
    \u0275\u0275property("compact", true)("min", 1)("max", 1e4)("step", 0.01)("render_fn", ctx_r0.metres)("ngModel", ctx_r0.width_m());
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 40, "APP.CONCIERGE.WAYFINDING_FLOOR"));
    \u0275\u0275advance(2);
    \u0275\u0275property("compact", true)("min", -100)("max", 300)("ngModel", ctx_r0.floor());
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 42, "APP.CONCIERGE.WAYFINDING_FLOOR_HINT"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 44, "APP.CONCIERGE.WAYFINDING_TOOLS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.tools);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(36, 46, ctx_r0.tool_hint()), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.tool() === "walkable" || ctx_r0.tool() === "blocked" ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.tool() === "point" ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.tool() === "route" ? 39 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.preview_text() ? 40 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 48, "APP.CONCIERGE.WAYFINDING_PLACE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(47, 50, "APP.CONCIERGE.WAYFINDING_PLACE_HINT"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.geo_fields);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.building_centre() ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.geo() ? 52 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.world_size() ? 53 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.world_map() && ctx_r0.world_size() ? 54 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(58, 52, "APP.CONCIERGE.WAYFINDING_POINTS"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.points().length ? 59 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.points());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.has_connectors() ? 63 : -1);
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "outdoor-map", 80);
    \u0275\u0275listener("placementChange", function WayfindingPageComponent_Conditional_15_Conditional_4_Template_outdoor_map_placementChange_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.placeOnWorldMap($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("overlays", ctx_r0.world_overlays())("edit", ctx_r0.world_edit());
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "interactive-map", 20);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.level()?.map_id)("features", ctx_r0.features())("options", ctx_r0.map_options());
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "app-spinner", 14);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.loading());
  }
}
function WayfindingPageComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "aside", 17);
    \u0275\u0275conditionalCreate(2, WayfindingPageComponent_Conditional_15_Conditional_2_Template, 64, 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18);
    \u0275\u0275conditionalCreate(4, WayfindingPageComponent_Conditional_15_Conditional_4_Template, 1, 2, "outdoor-map", 19)(5, WayfindingPageComponent_Conditional_15_Conditional_5_Template, 1, 3, "interactive-map", 20);
    \u0275\u0275conditionalCreate(6, WayfindingPageComponent_Conditional_15_Conditional_6_Template, 4, 2, "div", 21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.ready() ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.world_map() && ctx_r0.world_size() ? 4 : ctx_r0.level()?.map_id ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.loading() ? 6 : -1);
  }
}
var TOOLS = [
  { id: "pan", icon: "pan_tool", name: "APP.CONCIERGE.WAYFINDING_TOOL_PAN" },
  {
    id: "walkable",
    icon: "brush",
    name: "APP.CONCIERGE.WAYFINDING_TOOL_WALKABLE"
  },
  {
    id: "blocked",
    icon: "block",
    name: "APP.CONCIERGE.WAYFINDING_TOOL_BLOCKED"
  },
  {
    id: "block-area",
    icon: "format_color_fill",
    name: "APP.CONCIERGE.WAYFINDING_TOOL_BLOCK_AREA"
  },
  {
    id: "point",
    icon: "add_location_alt",
    name: "APP.CONCIERGE.WAYFINDING_TOOL_POINT"
  },
  {
    id: "route",
    icon: "route",
    name: "APP.CONCIERGE.WAYFINDING_TOOL_ROUTE"
  },
  {
    id: "evacuate",
    icon: "emergency",
    name: "APP.CONCIERGE.WAYFINDING_TOOL_EVACUATE"
  }
];
var MAX_UNDO = 20;
var KIND_NAMES = {
  exit: "APP.CONCIERGE.WAYFINDING_KIND_EXIT",
  "fire-exit": "APP.CONCIERGE.WAYFINDING_KIND_FIRE_EXIT",
  lift: "APP.CONCIERGE.WAYFINDING_KIND_LIFT",
  stairs: "APP.CONCIERGE.WAYFINDING_KIND_STAIRS"
};
var WayfindingPageComponent = class _WayfindingPageComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._manager = inject(MapManagementService);
    this._map = null;
    this._others = [];
    this._saved = { grid: null, points: [], floor: 0, grid_map: "", geo: null };
    this._last_paint = null;
    this._history = [];
    this._history_key = "";
    this._press = 0;
    this._route_start = null;
    this.tools = TOOLS;
    this.kinds = POINT_KINDS;
    this.kind_names = KIND_NAMES;
    this.icons = POINT_ICONS;
    this.max_name = MAX_NAME_LENGTH;
    this.metres = (value) => value == null || `${value}` === "" ? "\u2013" : `${+(+value).toFixed(2)} m`;
    this.geo_fields = [
      {
        id: "lat",
        name: "APP.CONCIERGE.WAYFINDING_LATITUDE",
        step: 1e-6,
        min: -90,
        max: 90
      },
      {
        id: "lng",
        name: "APP.CONCIERGE.WAYFINDING_LONGITUDE",
        step: 1e-6,
        min: -180,
        max: 180
      },
      {
        id: "bearing",
        name: "APP.CONCIERGE.WAYFINDING_BEARING",
        step: 0.1,
        min: -360,
        max: 360
      }
    ];
    this.level_id = signal(
      "",
      ...ngDevMode ? [{ debugName: "level_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level = signal(
      null,
      ...ngDevMode ? [{ debugName: "level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      "",
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ready = signal(
      false,
      ...ngDevMode ? [{ debugName: "ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.saving = signal(
      false,
      ...ngDevMode ? [{ debugName: "saving" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.dirty = signal(
      false,
      ...ngDevMode ? [{ debugName: "dirty" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_undo = signal(
      false,
      ...ngDevMode ? [{ debugName: "can_undo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.grid = signal(
      null,
      ...ngDevMode ? [{ debugName: "grid" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.grid_map = signal(
      "",
      ...ngDevMode ? [{ debugName: "grid_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_changed = computed(
      () => !!this.grid() && this.grid_map() !== (this.level()?.map_id || ""),
      ...ngDevMode ? [{ debugName: "map_changed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.revision = signal(
      0,
      ...ngDevMode ? [{ debugName: "revision" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.points = signal(
      [],
      ...ngDevMode ? [{ debugName: "points" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.floor = signal(
      0,
      ...ngDevMode ? [{ debugName: "floor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.width_m = signal(
      0,
      ...ngDevMode ? [{ debugName: "width_m" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.geo = signal(
      null,
      ...ngDevMode ? [{ debugName: "geo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.geo_typing = signal(
      false,
      ...ngDevMode ? [{ debugName: "geo_typing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.geo_error = signal(
      null,
      ...ngDevMode ? [{ debugName: "geo_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unsaved = computed(
      () => this.dirty() || this.geo_typing(),
      ...ngDevMode ? [{ debugName: "unsaved" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.world_map = signal(
      false,
      ...ngDevMode ? [{ debugName: "world_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected_point = signal(
      "",
      ...ngDevMode ? [{ debugName: "selected_point" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tool = signal(
      "pan",
      ...ngDevMode ? [{ debugName: "tool" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.brush_m = signal(
      0.5,
      ...ngDevMode ? [{ debugName: "brush_m" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.point_kind = signal(
      "exit",
      ...ngDevMode ? [{ debugName: "point_kind" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.destination_level = signal(
      "",
      ...ngDevMode ? [{ debugName: "destination_level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.avoid_stairs = signal(
      false,
      ...ngDevMode ? [{ debugName: "avoid_stairs" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.marker = signal(
      null,
      ...ngDevMode ? [{ debugName: "marker" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.preview = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "preview" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.route_variant = signal(
      "route",
      ...ngDevMode ? [{ debugName: "route_variant" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.building = computed(
      () => this._manager.building(this.level() || void 0),
      ...ngDevMode ? [{ debugName: "building" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.building_centre = computed(
      () => parseLatLng(this.building()?.location),
      ...ngDevMode ? [{ debugName: "building_centre" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.world_size = computed(
      () => {
        this.revision();
        const width_m = this.width_m();
        const view_box = this._map?.view_box;
        if (!this.level()?.map_id || !(width_m > 0) || !view_box?.width) {
          return null;
        }
        return {
          width_m,
          height_m: width_m * view_box.height / view_box.width
        };
      },
      ...ngDevMode ? [{ debugName: "world_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.world_placement = computed(
      () => {
        const centre = this.building_centre();
        return this.geo() ?? (centre ? __spreadProps(__spreadValues({}, centre), { bearing: 0 }) : null);
      },
      ...ngDevMode ? [{ debugName: "world_placement" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.world_overlays = computed(
      () => {
        const url = this.level()?.map_id;
        const size = this.world_size();
        const placement = this.world_placement();
        if (!url || !size || !placement)
          return [];
        return [
          { id: "level", map_url: url, corners: mapCorners(size, placement) }
        ];
      },
      ...ngDevMode ? [{ debugName: "world_overlays" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.world_edit = computed(
      () => {
        const size = this.world_size();
        const placement = this.world_placement();
        return size && placement ? { overlay_id: "level", placement, size } : null;
      },
      ...ngDevMode ? [{ debugName: "world_edit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._outdoor_map = viewChild(
      OutdoorMapComponent,
      ...ngDevMode ? [{ debugName: "_outdoor_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.other_levels = computed(
      () => this._org.levelsForBuilding(this.building()).filter((item) => item.id !== this.level_id()),
      ...ngDevMode ? [{ debugName: "other_levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isolated = computed(
      () => {
        this.revision();
        const grid = this.grid();
        if (!grid)
          return /* @__PURE__ */ new Set();
        return new Set(this.points().filter((point) => !grid.inMainArea(point)).map((point) => point.id));
      },
      ...ngDevMode ? [{ debugName: "isolated" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_connectors = computed(
      () => this.points().some((point) => point.kind === "lift" || point.kind === "stairs"),
      ...ngDevMode ? [{ debugName: "has_connectors" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.map_options = computed(
      () => ({
        controls: false,
        disable_pan: this.tool() !== "pan"
      }),
      ...ngDevMode ? [{ debugName: "map_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tool_hint = computed(
      () => `${TOOLS.find((item) => item.id === this.tool())?.name}_HINT`,
      ...ngDevMode ? [{ debugName: "tool_hint" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.routes = computed(
      () => (this.preview()?.legs || []).filter((leg) => leg.level_id === this.level_id()).map((leg) => leg.points),
      ...ngDevMode ? [{ debugName: "routes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.steps = computed(
      () => {
        const route = this.preview();
        if (!route)
          return [];
        const sizes = new Map(this._navLevels().map((item) => [item.id, item.data]));
        const steps = routeDirections(route, sizes);
        const texts = directionTexts(steps, (id) => this._levelName(id), route.end_point?.name || "");
        return steps.map((step, i) => ({
          icon: directionIcon(step),
          text: texts[i]
        }));
      },
      ...ngDevMode ? [{ debugName: "steps" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.preview_text = computed(
      () => {
        const route = this.preview();
        if (route === void 0)
          return "";
        if (route === null)
          return i18n("APP.CONCIERGE.WAYFINDING_NO_ROUTE");
        return i18n("APP.CONCIERGE.WAYFINDING_ROUTE_LENGTH", {
          distance: Math.round(route.distance_m)
        });
      },
      ...ngDevMode ? [{ debugName: "preview_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = computed(
      () => [
        {
          track_id: "wayfinding-overlay",
          location: { x: 0, y: 0, w: 1, h: 1 },
          full_size: true,
          content: WayfindingOverlayComponent,
          z_index: 10,
          data: { host: this }
        }
      ],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  hasUnsavedChanges() {
    return this.unsaved();
  }
  onBeforeUnload(event) {
    if (this.unsaved())
      event.preventDefault();
  }
  async ngOnInit() {
    this.loading.set(i18n("APP.CONCIERGE.MAPS_LOADING"));
    this.level_id.set(this._route.snapshot.paramMap.get("level_id") || "");
    await this._org.waitUntilInitialised();
    const level = this._manager.level(this.level_id());
    if (!level) {
      this.loading.set("");
      return this.error.set(i18n("APP.CONCIERGE.MAPS_NO_LEVEL"));
    }
    this.level.set(level);
    if (!level.map_id) {
      this.loading.set("");
      return this.error.set(i18n("APP.CONCIERGE.MAPS_NO_MAP"));
    }
    try {
      await this._load(level);
      this.ready.set(true);
    } catch (error) {
      this.error.set(`${i18n("APP.CONCIERGE.MAPS_LOAD_ERROR")} ${errorText(error)}`);
    } finally {
      this.loading.set("");
    }
  }
  async _load(level) {
    const [text, bound, levels] = await Promise.all([
      this._manager.loadMapText(level),
      collectProtectedIds(this._manager.protectedIdSources(level)),
      loadBuildingNav(level.parent_id)
    ]);
    const ids = bound.ids();
    this._map = readWayfindingMap(text, {
      desk_ids: ids.filter((_) => _.kind === "desk").map((_) => _.id),
      space_ids: ids.filter((_) => _.kind === "room").map((_) => _.id),
      area_ids: ids.filter((_) => ["parking", "poi"].includes(_.kind)).map((_) => _.id)
    }, ids.filter((_) => _.kind === "parking").map((_) => _.id));
    this._others = levels.filter((item) => item.id !== level.id && fitsMap(item));
    const own = levels.find((item) => item.id === level.id);
    const grid = own ? NavGrid.fromData(own.data) : null;
    this._saved = {
      grid,
      points: own?.data.points || [],
      floor: own?.data.floor ?? guessFloor(level.display_name || level.name),
      // Data saved before the map URL was kept fits the current map
      grid_map: own?.data.map_id || level.map_id || "",
      geo: own?.data.geo ?? null
    };
    this._restore();
  }
  /** Put back the state as last saved */
  _restore() {
    this._history = [];
    this._history_key = "";
    this.can_undo.set(false);
    const { grid, points, floor, grid_map, geo } = this._saved;
    this.grid.set(grid ? copyGrid(grid) : null);
    this.grid_map.set(grid_map);
    this.geo.set(geo);
    this.points.set(points);
    this.floor.set(floor);
    const width_m = grid?.width_m || (this._map ? this._map.view_box.width / this._map.unit : 0);
    this.width_m.set(Math.round(width_m * 100) / 100);
    this.revision.update((value) => value + 1);
    this.clearPreview();
    this.dirty.set(false);
    this.geo_typing.set(false);
    this.geo_error.set(null);
  }
  _snapshot() {
    const grid = this.grid();
    return {
      grid: grid ? copyGrid(grid) : null,
      points: this.points(),
      floor: this.floor(),
      width_m: this.width_m(),
      grid_map: this.grid_map(),
      geo: this.geo()
    };
  }
  /** Keep a state for Undo, before a change */
  _keep(snapshot, key = "") {
    this._history_key = key;
    this._history.push(snapshot);
    if (this._history.length > MAX_UNDO)
      this._history.shift();
    this.can_undo.set(true);
  }
  /** Keep the current state for Undo, unless the change joins the last one */
  _remember(key = "") {
    if (key && key === this._history_key)
      return;
    this._keep(this._snapshot(), key);
  }
  /** Put back the state before the last change */
  undo() {
    const snapshot = this._history.pop();
    if (!snapshot)
      return;
    this._history_key = "";
    this.can_undo.set(this._history.length > 0);
    this.grid.set(snapshot.grid);
    this.points.set(snapshot.points);
    this.floor.set(snapshot.floor);
    this.width_m.set(snapshot.width_m);
    this.grid_map.set(snapshot.grid_map);
    this.geo.set(snapshot.geo);
    this.revision.update((value) => value + 1);
    this._changed();
  }
  /** Ctrl+Z or Cmd+Z, except in text fields, which have their own undo */
  onUndoKey(event) {
    const target = event.target;
    if (target?.closest('input, textarea, [contenteditable="true"]')) {
      return;
    }
    event.preventDefault();
    this.undo();
  }
  _changed() {
    this.dirty.set(true);
    this.clearPreview();
  }
  async generate() {
    if (!this._map)
      return;
    if (this.grid() && !await this._confirm(i18n("APP.CONCIERGE.WAYFINDING_REGENERATE"), i18n("APP.CONCIERGE.WAYFINDING_REGENERATE_CONFIRM"))) {
      return;
    }
    const { view_box, blockers } = this._map;
    const unit = view_box.width / (this.width_m() || 1);
    const before = this._snapshot();
    try {
      this.grid.set(generateGrid(blockers, { view_box, unit }));
      this.grid_map.set(this.level()?.map_id || "");
    } catch (error) {
      notifyError(errorText(error));
      return;
    }
    this._keep(before);
    this.revision.update((value) => value + 1);
    this._changed();
  }
  /** Change the scale. The cells stay, their size changes. */
  setWidth(width_m) {
    if (!(width_m > 0) || width_m === this.width_m())
      return;
    this._remember("width");
    this.width_m.set(width_m);
    const grid = this.grid();
    if (grid) {
      const height_m = grid.height_m / grid.width_m * width_m;
      this.grid.set(new NavGrid(grid.cols, grid.rows, width_m, height_m, grid.walkable));
    }
    this._changed();
  }
  setFloor(floor) {
    if (!Number.isFinite(floor) || floor === this.floor())
      return;
    this._remember("floor");
    this.floor.set(Math.round(floor));
    this._changed();
  }
  /**
   * Change a field of the place on the earth. A map with no place yet
   * starts from the building location. An empty value is left out. A value
   * out of range is left out and sets `geo_error`. Each change is one step
   * for Undo.
   */
  setGeo(field, value) {
    this.geo_typing.set(false);
    this.geo_error.set(null);
    if (!value.trim())
      return;
    const centre = this.building_centre() ?? { lat: 0, lng: 0 };
    const next = parsePlacement(__spreadProps(__spreadValues({}, this.geo() ?? __spreadProps(__spreadValues({}, centre), { bearing: 0 })), {
      [field]: +value
    }));
    if (!next) {
      this.geo_error.set(field);
      return;
    }
    if (JSON.stringify(next) === JSON.stringify(this.geo()))
      return;
    this._remember();
    this.geo.set(next);
    this._changed();
  }
  /** Put the centre of the map at the building location */
  useBuildingLocation() {
    const centre = this.building_centre();
    if (!centre)
      return;
    this._remember();
    this.geo.set(__spreadProps(__spreadValues({}, centre), { bearing: this.geo()?.bearing ?? 0 }));
    this._changed();
  }
  /** Place the map where it was dragged or turned to on the world map */
  placeOnWorldMap(placement) {
    const next = parsePlacement(placement);
    if (!next || JSON.stringify(next) === JSON.stringify(this.geo())) {
      return;
    }
    this._remember();
    this.geo.set(next);
    this._changed();
  }
  /**
   * Put the centre of the map at the centre of the world map view, as for
   * a map with no place yet
   */
  placeAtMapCentre() {
    const centre = this._outdoor_map()?.centre();
    if (!centre)
      return;
    this.placeOnWorldMap(__spreadProps(__spreadValues({}, centre), {
      bearing: this.world_placement()?.bearing ?? 0
    }));
  }
  /** Remove the place, so routes use the building location */
  clearGeo() {
    if (!this.geo())
      return;
    this._remember();
    this.geo.set(null);
    this._changed();
  }
  setTool(tool) {
    this.tool.set(tool);
    this.clearPreview();
  }
  clearPreview() {
    this._route_start = null;
    this.marker.set(null);
    this.preview.set(void 0);
  }
  pointerDown(position) {
    const grid = this.grid();
    if (!grid)
      return;
    this._press++;
    switch (this.tool()) {
      case "walkable":
      case "blocked":
        this._last_paint = position;
        this._paint(grid, position, position);
        return;
      case "block-area":
        return this._blockArea(grid, position);
      case "point":
        return this._addPoint(position);
      case "evacuate":
        return this._previewEvacuation(position);
      case "route":
        return this._previewRoute(position);
    }
  }
  pointerMove(position) {
    const grid = this.grid();
    if (!grid || !this._last_paint)
      return;
    this._paint(grid, this._last_paint, position);
    this._last_paint = position;
  }
  pointerUp() {
    this._last_paint = null;
  }
  _blockArea(grid, position) {
    const before = this._snapshot();
    if (!grid.blockArea(position)) {
      notifyError(i18n("APP.CONCIERGE.WAYFINDING_BLOCK_TOO_NARROW"));
      return;
    }
    this._keep(before);
    this.revision.update((value) => value + 1);
    this._changed();
  }
  /** Paint along a line, in steps of half the brush, so a fast drag leaves no gaps */
  _paint(grid, from, to) {
    this._remember(`paint-${this._press}`);
    const radius = this.brush_m() / 2;
    const walkable = this.tool() === "walkable";
    const steps = Math.min(200, Math.ceil(grid.metres(from, to) / Math.max(0.05, radius / 2)));
    for (let i = 0; i <= steps; i++) {
      const t = steps ? i / steps : 0;
      grid.paint({
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t
      }, radius, walkable);
    }
    this.revision.update((value) => value + 1);
    this._changed();
  }
  _addPoint(position) {
    if (this.points().length >= MAX_POINTS) {
      notifyError(i18n("APP.CONCIERGE.WAYFINDING_TOO_MANY_POINTS"));
      return;
    }
    this._remember();
    const kind = this.point_kind();
    const count = this.points().filter((point2) => point2.kind === kind).length + 1;
    const point = __spreadValues({
      id: `${kind}-${Date.now().toString(36)}`,
      kind,
      name: `${i18n(KIND_NAMES[kind])} ${count}`
    }, position);
    this.points.update((list) => [...list, point]);
    this.selected_point.set(point.id);
    this._changed();
  }
  selectPoint(id) {
    this._press++;
    this.selected_point.set(id);
  }
  movePoint(id, position) {
    this._remember(`move-${this._press}`);
    this.points.update((list) => list.map((point) => point.id === id ? __spreadValues(__spreadValues({}, point), position) : point));
    this._changed();
  }
  renamePoint(id, name) {
    this._remember(`name-${id}`);
    this.points.update((list) => list.map((point) => point.id === id ? __spreadProps(__spreadValues({}, point), { name: name.slice(0, MAX_NAME_LENGTH) }) : point));
    this._changed();
  }
  removePoint(id) {
    this._remember();
    this.points.update((list) => list.filter((point) => point.id !== id));
    this._changed();
  }
  /** The levels with wayfinding data, this one as it is being edited */
  _navLevels() {
    const grid = this.grid();
    if (!grid)
      return this._others;
    const own = {
      id: this.level_id(),
      // The grid is passed as is, so the cells need no encoding
      data: {
        version: WAYFINDING_VERSION,
        floor: this.floor(),
        width_m: grid.width_m,
        height_m: grid.height_m,
        cols: grid.cols,
        rows: grid.rows,
        cells: "",
        points: [...this.points()]
      },
      grid
    };
    return [...this._others, own];
  }
  _previewEvacuation(position) {
    const building = new NavBuilding(this._navLevels());
    this.route_variant.set("evacuation");
    this.marker.set(null);
    this.preview.set(building.evacuationRoutes({
      level_id: this.level_id(),
      position
    })[0] ?? null);
  }
  _previewRoute(position) {
    const building = new NavBuilding(this._navLevels());
    const options = { avoid_stairs: this.avoid_stairs() };
    this.route_variant.set("route");
    const destination = this.destination_level();
    if (destination) {
      this.marker.set(null);
      this.preview.set(building.routeToNearest({ level_id: this.level_id(), position }, (_, level) => level.id === destination, options));
      return;
    }
    if (!this._route_start) {
      this._route_start = position;
      this.marker.set(position);
      this.preview.set(void 0);
      return;
    }
    const start = this._route_start;
    this._route_start = null;
    this.marker.set(null);
    this.preview.set(building.route({ level_id: this.level_id(), position: start }, { level_id: this.level_id(), position }, options));
  }
  _levelName(id) {
    const level = this._org.levelWithID([id]);
    return level?.display_name || level?.name || id;
  }
  async discard() {
    if (!await this._confirm(i18n("APP.CONCIERGE.MAPS_DISCARD"), i18n("APP.CONCIERGE.WAYFINDING_DISCARD_CONFIRM"))) {
      return;
    }
    this._restore();
  }
  async save() {
    const grid = this.grid();
    if (!grid || this.saving())
      return;
    this.saving.set(true);
    const data = this._data(grid);
    try {
      await saveLevelNav(this.level_id(), data);
      this._saved = {
        grid: NavGrid.fromData(data),
        points: data.points,
        floor: data.floor,
        grid_map: data.map_id || "",
        geo: data.geo ?? null
      };
      const now = this.grid();
      if (now && JSON.stringify(this._data(now)) === JSON.stringify(data)) {
        this.points.set(data.points);
        this.dirty.set(false);
      }
      notifySuccess(i18n("APP.CONCIERGE.WAYFINDING_SAVED"));
    } catch (error) {
      notifyError(`${i18n("APP.CONCIERGE.WAYFINDING_SAVE_ERROR")} ${errorText(error)}`);
    } finally {
      this.saving.set(false);
    }
  }
  /** Level data to save, with the names trimmed and the map of the grid */
  _data(grid) {
    const points = this.points().map((point) => __spreadProps(__spreadValues({}, point), {
      name: point.name.trim()
    }));
    const geo = this.geo();
    return __spreadValues(__spreadProps(__spreadValues({}, grid.toData(this.floor(), points)), {
      map_id: this.grid_map()
    }), geo ? { geo } : {});
  }
  async _confirm(title, content) {
    const ref = await openConfirmModal({
      title,
      content,
      confirm_text: i18n("COMMON.CONFIRM"),
      icon: { content: "warning" }
    }, this._dialog);
    ref.close();
    return ref.reason === "done";
  }
  static {
    this.\u0275fac = function WayfindingPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WayfindingPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WayfindingPageComponent, selectors: [["", "app-wayfinding-page", ""]], viewQuery: function WayfindingPageComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._outdoor_map, OutdoorMapComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, hostAttrs: [1, "bg-base-100", "flex", "h-full", "w-full", "flex-col"], hostBindings: function WayfindingPageComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("beforeunload", function WayfindingPageComponent_beforeunload_HostBindingHandler($event) {
          return ctx.onBeforeUnload($event);
        }, \u0275\u0275resolveWindow)("keydown.control.z", function WayfindingPageComponent_keydown_control_z_HostBindingHandler($event) {
          return ctx.onUndoKey($event);
        }, \u0275\u0275resolveWindow)("keydown.meta.z", function WayfindingPageComponent_keydown_meta_z_HostBindingHandler($event) {
          return ctx.onUndoKey($event);
        }, \u0275\u0275resolveWindow);
      }
    }, decls: 16, vars: 13, consts: [["geo_input", ""], [1, "border-base-300", "bg-base-100", "flex", "min-h-16", "flex-none", "flex-wrap", "items-center", "gap-x-3", "gap-y-1", "border-b", "py-2", "pr-4", "pl-2"], ["icon", "", "ripple", "", "routerLink", "/map-management", 3, "appTooltip"], [1, "flex", "min-w-0", "flex-col", "gap-0.5"], [1, "truncate", "text-lg", "leading-6", "font-medium"], [1, "truncate", "text-xs", "leading-4", "opacity-70"], [1, "ml-auto", "flex", "items-center", "gap-2"], [1, "border-error/30", "bg-error/10", "mx-auto", "mt-8", "flex", "max-w-2xl", "flex-col", "items-center", "justify-center", "rounded", "border", "p-8", "text-center"], [1, "flex", "min-h-0", "flex-1", "flex-col-reverse", "md:flex-row"], ["role", "status", "aria-live", "polite", 1, "mr-2", "flex", "items-center", "gap-1.5", "text-sm"], ["aria-hidden", "true", 1, "size-2", "rounded-full"], ["icon", "", "default", "", "ripple", "", "undo", "", 3, "click", "disabled", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", "discard", "", 3, "click", "disabled", "appTooltip"], ["icon", "", "default", "", "ripple", "", "save", "", 3, "click", "disabled", "appTooltip"], [3, "diameter"], [1, "text-error", "text-4xl"], [1, "mt-2"], [1, "border-base-300", "bg-base-100", "flex", "max-h-[50%]", "min-h-0", "w-full", "flex-none", "flex-col", "overflow-y-auto", "border-t", "text-sm", "md:max-h-none", "md:w-80", "md:border-t-0", "md:border-r"], [1, "bg-base-200", "relative", "min-h-0", "flex-1"], ["fit", "once", 1, "absolute", "inset-0", 3, "overlays", "edit"], [1, "absolute", "inset-0", 3, "src", "features", "options"], [1, "bg-base-100/60", "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center", "gap-2"], [1, "border-base-300", "border-b", "p-4"], [1, "mb-2", "font-medium"], ["btn", "", "ripple", "", "generate", "", 1, "w-full", 3, "click"], [1, "flex", "items-center", "gap-2"], [1, "mt-2", "text-xs", "leading-4", "opacity-70"], ["map-changed", "", "role", "alert", 1, "text-warning", "mt-2", "flex", "items-start", "gap-2", "text-xs", "leading-4"], [1, "mt-3", "flex", "items-center", "justify-between", "gap-2"], ["for", "wayfinding-width", 1, "min-w-0"], ["name", "map-width", "input_id", "wayfinding-width", 1, "w-32", "flex-none", 3, "ngModelChange", "compact", "min", "max", "step", "render_fn", "ngModel"], [1, "mt-2", "flex", "items-center", "justify-between", "gap-2"], ["for", "wayfinding-floor", 1, "min-w-0"], ["name", "floor", "input_id", "wayfinding-floor", 1, "w-32", "flex-none", 3, "ngModelChange", "compact", "min", "max", "ngModel"], ["id", "wayfinding-tools", 1, "mb-2", "font-medium"], ["role", "radiogroup", "aria-labelledby", "wayfinding-tools", 1, "grid", "grid-cols-7", "gap-1"], ["icon", "", "ripple", "", "role", "radio", 3, "selected-tool", "disabled", "appTooltip"], [1, "no-subscript", "mt-3"], ["preview", "", "aria-live", "polite", 1, "border-base-300", "border-b", "p-4"], ["place", "", 1, "border-base-300", "border-b", "p-4"], [1, "mb-3", "text-xs", "leading-4", "opacity-70"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], ["btn", "", "ripple", "", "use-building-location", "", 1, "inverse", "flex-1"], ["btn", "", "ripple", "", "clear-place", "", 1, "inverse"], [1, "mt-3", "flex", "items-center", "gap-2"], [1, "p-4"], [1, "text-xs", "leading-4", "opacity-70"], [1, "flex", "flex-col", "gap-1"], [1, "hover:bg-base-200", "flex", "items-center", "gap-1", "rounded", "p-1", 3, "selected-row"], [1, "flex-none", "text-base"], ["icon", "", "ripple", "", "role", "radio", 3, "click", "disabled", "appTooltip"], ["for", "wayfinding-brush", 1, "mt-3", "flex", "items-center", "justify-between", "gap-2"], ["id", "wayfinding-brush", "type", "range", "min", "0.25", "max", "3", "step", "0.25", 1, "w-full", 3, "ngModelChange", "ngModel"], ["name", "point-kind", 3, "ngModelChange", "ngModel"], [3, "value"], ["id", "wayfinding-destination-label", 1, "mt-3", "block"], [1, "no-subscript"], ["id", "wayfinding-destination", "aria-labelledby", "wayfinding-destination-label", "name", "destination", 3, "ngModelChange", "placeholder", "ngModel"], ["value", ""], [1, "mt-2", "flex", "items-center", "gap-2"], ["type", "checkbox", "name", "avoid-stairs", 3, "ngModelChange", "ngModel"], [1, "mb-2"], [1, "flex", "flex-col", "gap-1.5"], [1, "flex", "items-start", "gap-2"], [1, "text-lg", "opacity-70"], [1, "pt-0.5"], [1, "mt-2", "block", 3, "for"], ["type", "number", 3, "input", "change", "blur", "id", "name", "step", "min", "max", "value"], ["role", "alert", 1, "text-error", "mt-1", "text-xs", 3, "id"], ["btn", "", "ripple", "", "use-building-location", "", 1, "inverse", "flex-1", 3, "click"], ["btn", "", "ripple", "", "clear-place", "", 1, "inverse", 3, "click"], ["type", "checkbox", "role", "switch", "name", "world-map", 3, "ngModelChange", "ngModel"], [1, "mt-3", "text-xs", "leading-4", "opacity-70"], ["btn", "", "ripple", "", "place-at-centre", "", 1, "inverse", "mt-2", "w-full", 3, "click"], [1, "hover:bg-base-200", "flex", "items-center", "gap-1", "rounded", "p-1", 3, "click"], [1, "flex-none", "text-xl", 3, "appTooltip"], [1, "no-subscript", "min-w-0", "flex-1"], [3, "ngModelChange", "name", "maxlength", "ngModel"], ["isolated-point", "", 1, "text-warning", "flex-none", "text-xl", 3, "appTooltip", "label"], ["icon", "", "ripple", "", "remove-point", "", 3, "click", "appTooltip"], ["fit", "once", 1, "absolute", "inset-0", 3, "placementChange", "overlays", "edit"]], template: function WayfindingPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "a", 2);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementStart(4, "icon");
        \u0275\u0275text(5, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 3)(7, "h1", 4);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 5);
        \u0275\u0275conditionalCreate(10, WayfindingPageComponent_Conditional_10_Template, 1, 1);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(13, WayfindingPageComponent_Conditional_13_Template, 20, 29, "div", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(14, WayfindingPageComponent_Conditional_14_Template, 5, 1, "div", 7)(15, WayfindingPageComponent_Conditional_15_Template, 7, 3, "div", 8);
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 7, "APP.CONCIERGE.MAPS_BACK"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 9, "APP.CONCIERGE.MAPS_BACK"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", ctx.level()?.display_name || ctx.level()?.name || ctx.level_id(), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.building() ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 11, "APP.CONCIERGE.WAYFINDING_SUBTITLE"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.ready() ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 14 : 15);
      }
    }, dependencies: [
      RouterModule,
      RouterLink,
      FormsModule,
      DefaultValueAccessor,
      RangeValueAccessor,
      CheckboxControlValueAccessor,
      NgControlStatus,
      MaxLengthValidator,
      NgModel,
      IconComponent,
      TooltipDirective,
      SpinnerComponent,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CounterComponent,
      InteractiveMapComponent,
      OutdoorMapComponent,
      TranslatePipe
    ], styles: ["\n.selected-tool[_ngcontent-%COMP%], \n.selected-row[_ngcontent-%COMP%] {\n  background-color: color-mix(in srgb, var(--%NS%info) 18%, transparent);\n  box-shadow: inset 0 0 0 1px var(--%NS%info);\n}\n/*# sourceMappingURL=wayfinding-page.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WayfindingPageComponent, [{
    type: Component,
    args: [{ selector: "[app-wayfinding-page]", host: {
      class: "bg-base-100 flex h-full w-full flex-col",
      "(window:beforeunload)": "onBeforeUnload($event)",
      "(window:keydown.control.z)": "onUndoKey($event)",
      "(window:keydown.meta.z)": "onUndoKey($event)"
    }, template: `
        <header
            class="border-base-300 bg-base-100 flex min-h-16 flex-none flex-wrap items-center gap-x-3 gap-y-1 border-b py-2 pr-4 pl-2"
        >
            <a
                icon
                ripple
                routerLink="/map-management"
                [appTooltip]="'APP.CONCIERGE.MAPS_BACK' | translate"
                [attr.aria-label]="'APP.CONCIERGE.MAPS_BACK' | translate"
            >
                <icon>arrow_back</icon>
            </a>
            <div class="flex min-w-0 flex-col gap-0.5">
                <h1 class="truncate text-lg leading-6 font-medium">
                    {{ level()?.display_name || level()?.name || level_id() }}
                </h1>
                <div class="truncate text-xs leading-4 opacity-70">
                    @if (building()) {
                        {{ building()?.display_name || building()?.name }}
                        &middot;
                    }
                    {{ 'APP.CONCIERGE.WAYFINDING_SUBTITLE' | translate }}
                </div>
            </div>
            @if (ready()) {
                <div class="ml-auto flex items-center gap-2">
                    <p
                        class="mr-2 flex items-center gap-1.5 text-sm"
                        role="status"
                        aria-live="polite"
                    >
                        <span
                            class="size-2 rounded-full"
                            [class.bg-warning]="unsaved()"
                            [class.bg-success]="!unsaved()"
                            aria-hidden="true"
                        ></span>
                        {{
                            (unsaved()
                                ? 'APP.CONCIERGE.MAPS_3D_UNSAVED'
                                : 'APP.CONCIERGE.MAPS_3D_SAVED_STATE'
                            ) | translate
                        }}
                    </p>
                    <button
                        icon
                        default
                        ripple
                        undo
                        [disabled]="!can_undo() || saving()"
                        (click)="undo()"
                        [appTooltip]="
                            'APP.CONCIERGE.WAYFINDING_UNDO' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.WAYFINDING_UNDO' | translate
                        "
                    >
                        <icon>undo</icon>
                    </button>
                    <button
                        icon
                        default
                        error
                        ripple
                        discard
                        [disabled]="!unsaved() || saving()"
                        (click)="discard()"
                        [appTooltip]="'APP.CONCIERGE.MAPS_DISCARD' | translate"
                        [attr.aria-label]="
                            'APP.CONCIERGE.MAPS_DISCARD' | translate
                        "
                    >
                        <icon>delete</icon>
                    </button>
                    <button
                        icon
                        default
                        ripple
                        save
                        [disabled]="!unsaved() || !grid() || saving()"
                        (click)="save()"
                        [appTooltip]="'COMMON.SAVE' | translate"
                        [attr.aria-label]="'COMMON.SAVE' | translate"
                    >
                        @if (saving()) {
                            <app-spinner [diameter]="20" />
                        } @else {
                            <icon>save</icon>
                        }
                    </button>
                </div>
            }
        </header>
        @if (error()) {
            <div
                class="border-error/30 bg-error/10 mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center rounded border p-8 text-center"
            >
                <icon class="text-error text-4xl">error</icon>
                <p class="mt-2">{{ error() }}</p>
            </div>
        } @else {
            <div class="flex min-h-0 flex-1 flex-col-reverse md:flex-row">
                <aside
                    class="border-base-300 bg-base-100 flex max-h-[50%] min-h-0 w-full flex-none flex-col overflow-y-auto border-t text-sm md:max-h-none md:w-80 md:border-t-0 md:border-r"
                >
                    @if (ready()) {
                        <section class="border-base-300 border-b p-4">
                            <h2 class="mb-2 font-medium">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_AREA' | translate
                                }}
                            </h2>
                            <button
                                btn
                                ripple
                                generate
                                class="w-full"
                                (click)="generate()"
                            >
                                <div class="flex items-center gap-2">
                                    <icon>auto_fix_high</icon>
                                    {{
                                        (grid()
                                            ? 'APP.CONCIERGE.WAYFINDING_REGENERATE'
                                            : 'APP.CONCIERGE.WAYFINDING_GENERATE'
                                        ) | translate
                                    }}
                                </div>
                            </button>
                            <p class="mt-2 text-xs leading-4 opacity-70">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_AREA_HINT'
                                        | translate
                                }}
                            </p>
                            @if (map_changed()) {
                                <p
                                    map-changed
                                    role="alert"
                                    class="text-warning mt-2 flex items-start gap-2 text-xs leading-4"
                                >
                                    <icon class="flex-none text-base"
                                        >warning</icon
                                    >
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_MAP_CHANGED'
                                            | translate
                                    }}
                                </p>
                            }
                            <div
                                class="mt-3 flex items-center justify-between gap-2"
                            >
                                <label for="wayfinding-width" class="min-w-0">{{
                                    'APP.CONCIERGE.MAPS_3D_WIDTH' | translate
                                }}</label>
                                <a-counter
                                    [compact]="true"
                                    name="map-width"
                                    input_id="wayfinding-width"
                                    class="w-32 flex-none"
                                    [min]="1"
                                    [max]="10000"
                                    [step]="0.01"
                                    [render_fn]="metres"
                                    [ngModel]="width_m()"
                                    (ngModelChange)="setWidth($event)"
                                />
                            </div>
                            <div
                                class="mt-2 flex items-center justify-between gap-2"
                            >
                                <label for="wayfinding-floor" class="min-w-0">{{
                                    'APP.CONCIERGE.WAYFINDING_FLOOR' | translate
                                }}</label>
                                <a-counter
                                    [compact]="true"
                                    name="floor"
                                    input_id="wayfinding-floor"
                                    class="w-32 flex-none"
                                    [min]="-100"
                                    [max]="300"
                                    [ngModel]="floor()"
                                    (ngModelChange)="setFloor($event)"
                                />
                            </div>
                            <p class="mt-2 text-xs leading-4 opacity-70">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_FLOOR_HINT'
                                        | translate
                                }}
                            </p>
                        </section>
                        <section class="border-base-300 border-b p-4">
                            <h2 class="mb-2 font-medium" id="wayfinding-tools">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_TOOLS' | translate
                                }}
                            </h2>
                            <div
                                role="radiogroup"
                                aria-labelledby="wayfinding-tools"
                                class="grid grid-cols-7 gap-1"
                            >
                                @for (option of tools; track option.id) {
                                    <button
                                        icon
                                        ripple
                                        role="radio"
                                        [attr.tool]="option.id"
                                        [attr.aria-checked]="
                                            tool() === option.id
                                        "
                                        [class.selected-tool]="
                                            tool() === option.id
                                        "
                                        [disabled]="
                                            !grid() && option.id !== 'pan'
                                        "
                                        [appTooltip]="option.name | translate"
                                        [attr.aria-label]="
                                            option.name | translate
                                        "
                                        (click)="setTool(option.id)"
                                    >
                                        <icon>{{ option.icon }}</icon>
                                    </button>
                                }
                            </div>
                            <p class="mt-2 text-xs leading-4 opacity-70">
                                {{ tool_hint() | translate }}
                            </p>
                            @if (
                                tool() === 'walkable' || tool() === 'blocked'
                            ) {
                                <label
                                    for="wayfinding-brush"
                                    class="mt-3 flex items-center justify-between gap-2"
                                >
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_BRUSH'
                                            | translate
                                    }}
                                    <span>{{ metres(brush_m()) }}</span>
                                </label>
                                <input
                                    id="wayfinding-brush"
                                    type="range"
                                    class="w-full"
                                    min="0.25"
                                    max="3"
                                    step="0.25"
                                    [ngModel]="brush_m()"
                                    (ngModelChange)="brush_m.set(+$event)"
                                />
                            }
                            @if (tool() === 'point') {
                                <app-form-field class="no-subscript mt-3">
                                    <app-select
                                        name="point-kind"
                                        [attr.aria-label]="
                                            'APP.CONCIERGE.WAYFINDING_TOOL_POINT'
                                                | translate
                                        "
                                        [ngModel]="point_kind()"
                                        (ngModelChange)="point_kind.set($event)"
                                    >
                                        @for (kind of kinds; track kind) {
                                            <app-option [value]="kind">
                                                {{
                                                    kind_names[kind] | translate
                                                }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            }
                            @if (tool() === 'route') {
                                <label
                                    id="wayfinding-destination-label"
                                    class="mt-3 block"
                                    >{{
                                        'APP.CONCIERGE.WAYFINDING_DESTINATION'
                                            | translate
                                    }}</label
                                >
                                <app-form-field class="no-subscript">
                                    <app-select
                                        id="wayfinding-destination"
                                        aria-labelledby="wayfinding-destination-label"
                                        name="destination"
                                        [placeholder]="
                                            'APP.CONCIERGE.WAYFINDING_THIS_LEVEL'
                                                | translate
                                        "
                                        [ngModel]="destination_level()"
                                        (ngModelChange)="
                                            destination_level.set($event);
                                            clearPreview()
                                        "
                                    >
                                        <app-option value="">{{
                                            'APP.CONCIERGE.WAYFINDING_THIS_LEVEL'
                                                | translate
                                        }}</app-option>
                                        @for (
                                            item of other_levels();
                                            track item.id
                                        ) {
                                            <app-option [value]="item.id">{{
                                                item.display_name || item.name
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                                <label class="mt-2 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="avoid-stairs"
                                        [ngModel]="avoid_stairs()"
                                        (ngModelChange)="
                                            avoid_stairs.set($event);
                                            clearPreview()
                                        "
                                    />
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_AVOID_STAIRS'
                                            | translate
                                    }}
                                </label>
                            }
                        </section>
                        @if (preview_text()) {
                            <section
                                preview
                                class="border-base-300 border-b p-4"
                                aria-live="polite"
                            >
                                <h2 class="mb-2 font-medium">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_PREVIEW'
                                            | translate
                                    }}
                                </h2>
                                <p class="mb-2">{{ preview_text() }}</p>
                                <ol class="flex flex-col gap-1.5">
                                    @for (step of steps(); track $index) {
                                        <li class="flex items-start gap-2">
                                            <icon class="text-lg opacity-70">{{
                                                step.icon
                                            }}</icon>
                                            <span class="pt-0.5">{{
                                                step.text
                                            }}</span>
                                        </li>
                                    }
                                </ol>
                            </section>
                        }
                        <section place class="border-base-300 border-b p-4">
                            <h2 class="mb-2 font-medium">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_PLACE' | translate
                                }}
                            </h2>
                            <p class="mb-3 text-xs leading-4 opacity-70">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_PLACE_HINT'
                                        | translate
                                }}
                            </p>
                            @for (field of geo_fields; track field.id) {
                                <label
                                    class="mt-2 block"
                                    [for]="'wayfinding-' + field.id"
                                    >{{ field.name | translate }}</label
                                >
                                <app-form-field class="no-subscript">
                                    <!-- Typing marks the page as changed. The value is kept when the field changes. An empty or out of range value is not kept, so the field shows the kept value again on blur, and an out of range value shows an error. -->
                                    <input
                                        #geo_input
                                        type="number"
                                        [id]="'wayfinding-' + field.id"
                                        [name]="'geo-' + field.id"
                                        [step]="field.step"
                                        [min]="field.min"
                                        [max]="field.max"
                                        [value]="geo()?.[field.id] ?? ''"
                                        [attr.aria-invalid]="
                                            geo_error() === field.id || null
                                        "
                                        [attr.aria-describedby]="
                                            geo_error() === field.id
                                                ? 'wayfinding-' +
                                                  field.id +
                                                  '-error'
                                                : null
                                        "
                                        (input)="geo_typing.set(true)"
                                        (change)="
                                            setGeo(field.id, geo_input.value)
                                        "
                                        (blur)="
                                            geo_input.value =
                                                '' + (geo()?.[field.id] ?? '')
                                        "
                                    />
                                </app-form-field>
                                @if (geo_error() === field.id) {
                                    <p
                                        role="alert"
                                        class="text-error mt-1 text-xs"
                                        [id]="
                                            'wayfinding-' + field.id + '-error'
                                        "
                                    >
                                        {{
                                            'APP.CONCIERGE.WAYFINDING_GEO_RANGE'
                                                | translate
                                                    : {
                                                          min: field.min,
                                                          max: field.max,
                                                      }
                                        }}
                                    </p>
                                }
                            }
                            <div class="mt-3 flex flex-wrap gap-2">
                                @if (building_centre()) {
                                    <button
                                        btn
                                        ripple
                                        use-building-location
                                        class="inverse flex-1"
                                        (click)="useBuildingLocation()"
                                    >
                                        {{
                                            'APP.CONCIERGE.WAYFINDING_USE_BUILDING_LOCATION'
                                                | translate
                                        }}
                                    </button>
                                }
                                @if (geo()) {
                                    <button
                                        btn
                                        ripple
                                        clear-place
                                        class="inverse"
                                        (click)="clearGeo()"
                                    >
                                        {{ 'COMMON.CLEAR' | translate }}
                                    </button>
                                }
                            </div>
                            @if (world_size()) {
                                <label class="mt-3 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        role="switch"
                                        name="world-map"
                                        [ngModel]="world_map()"
                                        (ngModelChange)="world_map.set($event)"
                                    />
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_SHOW_WORLD_MAP'
                                            | translate
                                    }}
                                </label>
                            }
                            @if (world_map() && world_size()) {
                                <p class="mt-3 text-xs leading-4 opacity-70">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_DRAG_HINT'
                                            | translate
                                    }}
                                </p>
                                <button
                                    btn
                                    ripple
                                    place-at-centre
                                    class="inverse mt-2 w-full"
                                    (click)="placeAtMapCentre()"
                                >
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_PLACE_AT_CENTRE'
                                            | translate
                                    }}
                                </button>
                            }
                        </section>
                        <section class="p-4">
                            <h2 class="mb-2 font-medium">
                                {{
                                    'APP.CONCIERGE.WAYFINDING_POINTS'
                                        | translate
                                }}
                            </h2>
                            @if (!points().length) {
                                <p class="text-xs leading-4 opacity-70">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_POINTS_EMPTY'
                                            | translate
                                    }}
                                </p>
                            }
                            <ul class="flex flex-col gap-1">
                                @for (point of points(); track point.id) {
                                    <li
                                        class="hover:bg-base-200 flex items-center gap-1 rounded p-1"
                                        [class.selected-row]="
                                            selected_point() === point.id
                                        "
                                        (click)="selected_point.set(point.id)"
                                    >
                                        <icon
                                            class="flex-none text-xl"
                                            [class.text-error]="
                                                point.kind === 'fire-exit'
                                            "
                                            [appTooltip]="
                                                kind_names[point.kind]
                                                    | translate
                                            "
                                            >{{ icons[point.kind] }}</icon
                                        >
                                        <app-form-field
                                            class="no-subscript min-w-0 flex-1"
                                        >
                                            <input
                                                [name]="'name-' + point.id"
                                                [attr.aria-label]="
                                                    'APP.CONCIERGE.WAYFINDING_POINT_NAME'
                                                        | translate
                                                "
                                                [maxlength]="max_name"
                                                [ngModel]="point.name"
                                                (ngModelChange)="
                                                    renamePoint(
                                                        point.id,
                                                        $event
                                                    )
                                                "
                                            />
                                        </app-form-field>
                                        @if (isolated().has(point.id)) {
                                            <icon
                                                isolated-point
                                                class="text-warning flex-none text-xl"
                                                [appTooltip]="
                                                    'APP.CONCIERGE.WAYFINDING_POINT_ISOLATED'
                                                        | translate
                                                "
                                                [label]="
                                                    'APP.CONCIERGE.WAYFINDING_POINT_ISOLATED'
                                                        | translate
                                                "
                                                >warning</icon
                                            >
                                        }
                                        <button
                                            icon
                                            ripple
                                            remove-point
                                            [appTooltip]="
                                                'COMMON.REMOVE' | translate
                                            "
                                            [attr.aria-label]="
                                                'COMMON.REMOVE' | translate
                                            "
                                            (click)="removePoint(point.id)"
                                        >
                                            <icon>close</icon>
                                        </button>
                                    </li>
                                }
                            </ul>
                            @if (has_connectors()) {
                                <p class="mt-2 text-xs leading-4 opacity-70">
                                    {{
                                        'APP.CONCIERGE.WAYFINDING_CONNECT_HINT'
                                            | translate
                                    }}
                                </p>
                            }
                        </section>
                    }
                </aside>
                <div class="bg-base-200 relative min-h-0 flex-1">
                    @if (world_map() && world_size()) {
                        <outdoor-map
                            class="absolute inset-0"
                            fit="once"
                            [overlays]="world_overlays()"
                            [edit]="world_edit()"
                            (placementChange)="placeOnWorldMap($event)"
                        />
                    } @else if (level()?.map_id) {
                        <interactive-map
                            class="absolute inset-0"
                            [src]="level()?.map_id"
                            [features]="features()"
                            [options]="map_options()"
                        />
                    }
                    @if (loading()) {
                        <div
                            class="bg-base-100/60 absolute inset-0 flex flex-col items-center justify-center gap-2"
                        >
                            <app-spinner [diameter]="32" />
                            <p>{{ loading() }}</p>
                        </div>
                    }
                </div>
            </div>
        }
    `, imports: [
      RouterModule,
      FormsModule,
      IconComponent,
      TranslatePipe,
      TooltipDirective,
      SpinnerComponent,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CounterComponent,
      InteractiveMapComponent,
      OutdoorMapComponent
    ], styles: ["/* angular:styles/component:css;4ab7d10e932f90d9b3c87a03d550a84e060039eec4f9629392b367de21c6cebb;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/map-manager/wayfinding-page.component.ts */\n.selected-tool,\n.selected-row {\n  background-color: color-mix(in srgb, var(--info) 18%, transparent);\n  box-shadow: inset 0 0 0 1px var(--info);\n}\n/*# sourceMappingURL=wayfinding-page.component.css.map */\n"] }]
  }], null, { _outdoor_map: [{ type: ViewChild, args: [forwardRef(() => OutdoorMapComponent), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WayfindingPageComponent, { className: "WayfindingPageComponent", filePath: "apps/concierge/src/app/map-manager/wayfinding-page.component.ts", lineNumber: 793 });
})();
function copyGrid(grid) {
  return new NavGrid(grid.cols, grid.rows, grid.width_m, grid.height_m, grid.walkable.slice());
}
function errorText(error) {
  if (typeof error === "string")
    return error;
  if (error instanceof Error)
    return error.message;
  return "";
}
export {
  WayfindingPageComponent
};
//# debugId=94e62026-9c26-5de9-89f7-da755160f62b
//# sourceMappingURL=wayfinding-page.component-AY2KDEUC.js.map
