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
  routeDirections,
  saveLevelNav
} from "./chunk-ZP2ADXOL.js";
import {
  detectMap3D
} from "./chunk-FWS2I3B2.js";
import {
  collectProtectedIds
} from "./chunk-YWRUPVCO.js";
import {
  MapManagementService
} from "./chunk-USY2GMMT.js";
import "./chunk-OJS7MBAG.js";
import "./chunk-NLZORVRG.js";
import {
  CounterComponent
} from "./chunk-J3HJPEUA.js";
import "./chunk-I5H6X6UY.js";
import "./chunk-4FFM36XU.js";
import "./chunk-PL6PLFSD.js";
import "./chunk-JAYI24ZQ.js";
import {
  InteractiveMapComponent
} from "./chunk-LZPHGDH4.js";
import "./chunk-OY2CKAXK.js";
import "./chunk-4LOSBLSB.js";
import {
  openConfirmModal
} from "./chunk-JQYABJJS.js";
import "./chunk-KZCX2DKH.js";
import {
  SelectComponent
} from "./chunk-OP2S5TZU.js";
import "./chunk-XLHFU442.js";
import "./chunk-HTRAFQEU.js";
import "./chunk-ESXQWGUI.js";
import "./chunk-2LCM4KU6.js";
import "./chunk-HNBRNEKY.js";
import {
  OptionComponent
} from "./chunk-SW247KAZ.js";
import {
  SpinnerComponent
} from "./chunk-YEPPBVQ5.js";
import "./chunk-2K4EIZXM.js";
import "./chunk-LFY63E2G.js";
import "./chunk-OI65KPCW.js";
import "./chunk-AWZ6OW4J.js";
import "./chunk-7K3C5XVD.js";
import "./chunk-XNWWNYMF.js";
import "./chunk-JJ7DN462.js";
import {
  TooltipDirective
} from "./chunk-JU3IDHGQ.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-NYJ24W2G.js";
import {
  Dialog
} from "./chunk-NT2YJZTL.js";
import "./chunk-JCMBSVZG.js";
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
} from "./chunk-MCY4S3QW.js";
import "./chunk-I5HIQM4R.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel,
  RangeValueAccessor
} from "./chunk-LOGJ2STI.js";
import "./chunk-B3BTPZDF.js";
import "./chunk-BTODXMEH.js";
import "./chunk-7JR6FFZI.js";
import "./chunk-ZNCJ4HYY.js";
import "./chunk-STTMLIJ6.js";
import {
  TranslatePipe
} from "./chunk-OYOG3P6X.js";
import {
  MAP_FEATURE_DATA,
  OrganisationService
} from "./chunk-JH7TAX3Y.js";
import {
  i18n
} from "./chunk-GCC47TJI.js";
import {
  IconComponent
} from "./chunk-N4PG4TT5.js";
import "./chunk-DUD4XUF7.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-TSI22YJE.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute,
  RouterLink,
  RouterModule
} from "./chunk-FWZSCTN4.js";
import {
  Component,
  ElementRef,
  Input,
  ViewChild,
  computed,
  effect,
  inject,
  input,
  setClassMetadata,
  signal,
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
  ɵɵproperty,
  ɵɵqueryAdvance,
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
} from "./chunk-KJTKPT5M.js";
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
var _c0 = ["canvas"];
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
        \u0275\u0275viewQuerySignal(ctx._canvas, _c0, 5);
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
    \u0275\u0275element(0, "app-spinner", 13);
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
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 8);
    \u0275\u0275element(2, "span", 9);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 10);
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
    \u0275\u0275elementStart(10, "button", 11);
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
    \u0275\u0275elementStart(15, "button", 12);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_13_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.save());
    });
    \u0275\u0275conditionalCreate(18, WayfindingPageComponent_Conditional_13_Conditional_18_Template, 1, 1, "app-spinner", 13)(19, WayfindingPageComponent_Conditional_13_Conditional_19_Template, 2, 0, "icon");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-warning", ctx_r0.dirty())("bg-success", !ctx_r0.dirty());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 15, ctx_r0.dirty() ? "APP.CONCIERGE.MAPS_3D_UNSAVED" : "APP.CONCIERGE.MAPS_3D_SAVED_STATE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.can_undo() || ctx_r0.saving())("appTooltip", \u0275\u0275pipeBind1(6, 17, "APP.CONCIERGE.WAYFINDING_UNDO"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 19, "APP.CONCIERGE.WAYFINDING_UNDO"));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r0.dirty() || ctx_r0.saving())("appTooltip", \u0275\u0275pipeBind1(11, 21, "APP.CONCIERGE.MAPS_DISCARD"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 23, "APP.CONCIERGE.MAPS_DISCARD"));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r0.dirty() || !ctx_r0.grid() || ctx_r0.saving())("appTooltip", \u0275\u0275pipeBind1(16, 25, "COMMON.SAVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(17, 27, "COMMON.SAVE"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.saving() ? 18 : 19);
  }
}
function WayfindingPageComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "icon", 14);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 15);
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
    \u0275\u0275elementStart(0, "p", 25)(1, "icon", 41);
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
    \u0275\u0275elementStart(0, "button", 42);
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
    \u0275\u0275elementStart(0, "label", 43);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "input", 44);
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
    \u0275\u0275elementStart(0, "app-option", 46);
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
    \u0275\u0275elementStart(0, "app-form-field", 35)(1, "app-select", 45);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_Template_app_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.point_kind.set($event));
    });
    \u0275\u0275repeaterCreate(3, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_For_4_Template, 3, 4, "app-option", 46, \u0275\u0275repeaterTrackByIdentity);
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
    \u0275\u0275elementStart(0, "app-option", 46);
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
    \u0275\u0275elementStart(0, "label", 47);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-form-field", 48)(4, "app-select", 49);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_Template_app_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.destination_level.set($event);
      return \u0275\u0275resetView(ctx_r0.clearPreview());
    });
    \u0275\u0275elementStart(6, "app-option", 50);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_For_10_Template, 2, 2, "app-option", 46, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label", 51)(12, "input", 52);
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
    \u0275\u0275elementStart(0, "li", 55)(1, "icon", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 57);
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
    \u0275\u0275elementStart(0, "section", 36)(1, "h2", 21);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 53);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ol", 54);
    \u0275\u0275repeaterCreate(7, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_40_For_8_Template, 5, 2, "li", 55, \u0275\u0275repeaterTrackByIndex);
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
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.CONCIERGE.WAYFINDING_POINTS_EMPTY"), " ");
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_For_48_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 62);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3, "warning");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "APP.CONCIERGE.WAYFINDING_POINT_ISOLATED"))("label", \u0275\u0275pipeBind1(2, 4, "APP.CONCIERGE.WAYFINDING_POINT_ISOLATED"));
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 58);
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_For_48_Template_li_click_0_listener() {
      const point_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selected_point.set(point_r13.id));
    });
    \u0275\u0275elementStart(1, "icon", 59);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 60)(5, "input", 61);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_For_48_Template_input_ngModelChange_5_listener($event) {
      const point_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.renamePoint(point_r13.id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, WayfindingPageComponent_Conditional_15_Conditional_2_For_48_Conditional_7_Template, 4, 6, "icon", 62);
    \u0275\u0275elementStart(8, "button", 63);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_For_48_Template_button_click_8_listener() {
      const point_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.removePoint(point_r13.id));
    });
    \u0275\u0275elementStart(11, "icon");
    \u0275\u0275text(12, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const point_r13 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected-row", ctx_r0.selected_point() === point_r13.id);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-error", point_r13.kind === "fire-exit");
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 13, ctx_r0.kind_names[point_r13.kind]));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.icons[point_r13.kind]);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", "name-" + point_r13.id)("maxlength", ctx_r0.max_name)("ngModel", point_r13.name);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 15, "APP.CONCIERGE.WAYFINDING_POINT_NAME"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isolated().has(point_r13.id) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(9, 17, "COMMON.REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 19, "COMMON.REMOVE"));
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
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
    \u0275\u0275elementStart(0, "section", 20)(1, "h2", 21);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 22);
    \u0275\u0275listener("click", function WayfindingPageComponent_Conditional_15_Conditional_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.generate());
    });
    \u0275\u0275elementStart(5, "div", 23)(6, "icon");
    \u0275\u0275text(7, "auto_fix_high");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 24);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_13_Template, 5, 3, "p", 25);
    \u0275\u0275elementStart(14, "div", 26)(15, "label", 27);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "a-counter", 28);
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Template_a_counter_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setWidth($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 29)(20, "label", 30);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "a-counter", 31);
    \u0275\u0275listener("ngModelChange", function WayfindingPageComponent_Conditional_15_Conditional_2_Template_a_counter_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setFloor($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 24);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "section", 20)(28, "h2", 32);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 33);
    \u0275\u0275repeaterCreate(32, WayfindingPageComponent_Conditional_15_Conditional_2_For_33_Template, 5, 12, "button", 34, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 24);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(37, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_37_Template, 6, 5);
    \u0275\u0275conditionalCreate(38, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_38_Template, 5, 4, "app-form-field", 35);
    \u0275\u0275conditionalCreate(39, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_39_Template, 15, 14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(40, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_40_Template, 9, 4, "section", 36);
    \u0275\u0275elementStart(41, "section", 37)(42, "h2", 21);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(45, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_45_Template, 3, 3, "p", 38);
    \u0275\u0275elementStart(46, "ul", 39);
    \u0275\u0275repeaterCreate(47, WayfindingPageComponent_Conditional_15_Conditional_2_For_48_Template, 13, 21, "li", 40, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(49, WayfindingPageComponent_Conditional_15_Conditional_2_Conditional_49_Template, 3, 3, "p", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 26, "APP.CONCIERGE.WAYFINDING_AREA"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 28, ctx_r0.grid() ? "APP.CONCIERGE.WAYFINDING_REGENERATE" : "APP.CONCIERGE.WAYFINDING_GENERATE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 30, "APP.CONCIERGE.WAYFINDING_AREA_HINT"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.map_changed() ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 32, "APP.CONCIERGE.MAPS_3D_WIDTH"));
    \u0275\u0275advance(2);
    \u0275\u0275property("compact", true)("min", 1)("max", 1e4)("step", 0.01)("render_fn", ctx_r0.metres)("ngModel", ctx_r0.width_m());
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 34, "APP.CONCIERGE.WAYFINDING_FLOOR"));
    \u0275\u0275advance(2);
    \u0275\u0275property("compact", true)("min", -100)("max", 300)("ngModel", ctx_r0.floor());
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 36, "APP.CONCIERGE.WAYFINDING_FLOOR_HINT"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 38, "APP.CONCIERGE.WAYFINDING_TOOLS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.tools);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(36, 40, ctx_r0.tool_hint()), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.tool() === "walkable" || ctx_r0.tool() === "blocked" ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.tool() === "point" ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.tool() === "route" ? 39 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.preview_text() ? 40 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 42, "APP.CONCIERGE.WAYFINDING_POINTS"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.points().length ? 45 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.points());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.has_connectors() ? 49 : -1);
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "interactive-map", 18);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.level()?.map_id)("features", ctx_r0.features())("options", ctx_r0.map_options());
  }
}
function WayfindingPageComponent_Conditional_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "app-spinner", 13);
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
    \u0275\u0275elementStart(0, "div", 7)(1, "aside", 16);
    \u0275\u0275conditionalCreate(2, WayfindingPageComponent_Conditional_15_Conditional_2_Template, 50, 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 17);
    \u0275\u0275conditionalCreate(4, WayfindingPageComponent_Conditional_15_Conditional_4_Template, 1, 3, "interactive-map", 18);
    \u0275\u0275conditionalCreate(5, WayfindingPageComponent_Conditional_15_Conditional_5_Template, 4, 2, "div", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.ready() ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.level()?.map_id ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loading() ? 5 : -1);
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
    this._saved = { grid: null, points: [], floor: 0, grid_map: "" };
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
    return this.dirty();
  }
  onBeforeUnload(event) {
    if (this.dirty())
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
      grid_map: own?.data.map_id || level.map_id || ""
    };
    this._restore();
  }
  /** Put back the state as last saved */
  _restore() {
    this._history = [];
    this._history_key = "";
    this.can_undo.set(false);
    const { grid, points, floor, grid_map } = this._saved;
    this.grid.set(grid ? copyGrid(grid) : null);
    this.grid_map.set(grid_map);
    this.points.set(points);
    this.floor.set(floor);
    const width_m = grid?.width_m || (this._map ? this._map.view_box.width / this._map.unit : 0);
    this.width_m.set(Math.round(width_m * 100) / 100);
    this.revision.update((value) => value + 1);
    this.clearPreview();
    this.dirty.set(false);
  }
  _snapshot() {
    const grid = this.grid();
    return {
      grid: grid ? copyGrid(grid) : null,
      points: this.points(),
      floor: this.floor(),
      width_m: this.width_m(),
      grid_map: this.grid_map()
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
        grid_map: data.map_id || ""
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
    return __spreadProps(__spreadValues({}, grid.toData(this.floor(), points)), {
      map_id: this.grid_map()
    });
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WayfindingPageComponent, selectors: [["", "app-wayfinding-page", ""]], hostAttrs: [1, "bg-base-100", "flex", "h-full", "w-full", "flex-col"], hostBindings: function WayfindingPageComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("beforeunload", function WayfindingPageComponent_beforeunload_HostBindingHandler($event) {
          return ctx.onBeforeUnload($event);
        }, \u0275\u0275resolveWindow)("keydown.control.z", function WayfindingPageComponent_keydown_control_z_HostBindingHandler($event) {
          return ctx.onUndoKey($event);
        }, \u0275\u0275resolveWindow)("keydown.meta.z", function WayfindingPageComponent_keydown_meta_z_HostBindingHandler($event) {
          return ctx.onUndoKey($event);
        }, \u0275\u0275resolveWindow);
      }
    }, decls: 16, vars: 13, consts: [[1, "border-base-300", "bg-base-100", "flex", "min-h-16", "flex-none", "flex-wrap", "items-center", "gap-x-3", "gap-y-1", "border-b", "py-2", "pr-4", "pl-2"], ["icon", "", "ripple", "", "routerLink", "/map-management", 3, "appTooltip"], [1, "flex", "min-w-0", "flex-col", "gap-0.5"], [1, "truncate", "text-lg", "leading-6", "font-medium"], [1, "truncate", "text-xs", "leading-4", "opacity-70"], [1, "ml-auto", "flex", "items-center", "gap-2"], [1, "border-error/30", "bg-error/10", "mx-auto", "mt-8", "flex", "max-w-2xl", "flex-col", "items-center", "justify-center", "rounded", "border", "p-8", "text-center"], [1, "flex", "min-h-0", "flex-1", "flex-col-reverse", "md:flex-row"], ["role", "status", "aria-live", "polite", 1, "mr-2", "flex", "items-center", "gap-1.5", "text-sm"], ["aria-hidden", "true", 1, "size-2", "rounded-full"], ["icon", "", "default", "", "ripple", "", "undo", "", 3, "click", "disabled", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", "discard", "", 3, "click", "disabled", "appTooltip"], ["icon", "", "default", "", "ripple", "", "save", "", 3, "click", "disabled", "appTooltip"], [3, "diameter"], [1, "text-error", "text-4xl"], [1, "mt-2"], [1, "border-base-300", "bg-base-100", "flex", "max-h-[50%]", "min-h-0", "w-full", "flex-none", "flex-col", "overflow-y-auto", "border-t", "text-sm", "md:max-h-none", "md:w-80", "md:border-t-0", "md:border-r"], [1, "bg-base-200", "relative", "min-h-0", "flex-1"], [1, "absolute", "inset-0", 3, "src", "features", "options"], [1, "bg-base-100/60", "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center", "gap-2"], [1, "border-base-300", "border-b", "p-4"], [1, "mb-2", "font-medium"], ["btn", "", "ripple", "", "generate", "", 1, "w-full", 3, "click"], [1, "flex", "items-center", "gap-2"], [1, "mt-2", "text-xs", "leading-4", "opacity-70"], ["map-changed", "", "role", "alert", 1, "text-warning", "mt-2", "flex", "items-start", "gap-2", "text-xs", "leading-4"], [1, "mt-3", "flex", "items-center", "justify-between", "gap-2"], ["for", "wayfinding-width", 1, "min-w-0"], ["name", "map-width", "input_id", "wayfinding-width", 1, "w-32", "flex-none", 3, "ngModelChange", "compact", "min", "max", "step", "render_fn", "ngModel"], [1, "mt-2", "flex", "items-center", "justify-between", "gap-2"], ["for", "wayfinding-floor", 1, "min-w-0"], ["name", "floor", "input_id", "wayfinding-floor", 1, "w-32", "flex-none", 3, "ngModelChange", "compact", "min", "max", "ngModel"], ["id", "wayfinding-tools", 1, "mb-2", "font-medium"], ["role", "radiogroup", "aria-labelledby", "wayfinding-tools", 1, "grid", "grid-cols-7", "gap-1"], ["icon", "", "ripple", "", "role", "radio", 3, "selected-tool", "disabled", "appTooltip"], [1, "no-subscript", "mt-3"], ["preview", "", "aria-live", "polite", 1, "border-base-300", "border-b", "p-4"], [1, "p-4"], [1, "text-xs", "leading-4", "opacity-70"], [1, "flex", "flex-col", "gap-1"], [1, "hover:bg-base-200", "flex", "items-center", "gap-1", "rounded", "p-1", 3, "selected-row"], [1, "flex-none", "text-base"], ["icon", "", "ripple", "", "role", "radio", 3, "click", "disabled", "appTooltip"], ["for", "wayfinding-brush", 1, "mt-3", "flex", "items-center", "justify-between", "gap-2"], ["id", "wayfinding-brush", "type", "range", "min", "0.25", "max", "3", "step", "0.25", 1, "w-full", 3, "ngModelChange", "ngModel"], ["name", "point-kind", 3, "ngModelChange", "ngModel"], [3, "value"], ["id", "wayfinding-destination-label", 1, "mt-3", "block"], [1, "no-subscript"], ["id", "wayfinding-destination", "aria-labelledby", "wayfinding-destination-label", "name", "destination", 3, "ngModelChange", "placeholder", "ngModel"], ["value", ""], [1, "mt-2", "flex", "items-center", "gap-2"], ["type", "checkbox", "name", "avoid-stairs", 3, "ngModelChange", "ngModel"], [1, "mb-2"], [1, "flex", "flex-col", "gap-1.5"], [1, "flex", "items-start", "gap-2"], [1, "text-lg", "opacity-70"], [1, "pt-0.5"], [1, "hover:bg-base-200", "flex", "items-center", "gap-1", "rounded", "p-1", 3, "click"], [1, "flex-none", "text-xl", 3, "appTooltip"], [1, "no-subscript", "min-w-0", "flex-1"], [3, "ngModelChange", "name", "maxlength", "ngModel"], ["isolated-point", "", 1, "text-warning", "flex-none", "text-xl", 3, "appTooltip", "label"], ["icon", "", "ripple", "", "remove-point", "", 3, "click", "appTooltip"]], template: function WayfindingPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "a", 1);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementStart(4, "icon");
        \u0275\u0275text(5, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 2)(7, "h1", 3);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 4);
        \u0275\u0275conditionalCreate(10, WayfindingPageComponent_Conditional_10_Template, 1, 1);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(13, WayfindingPageComponent_Conditional_13_Template, 20, 29, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(14, WayfindingPageComponent_Conditional_14_Template, 5, 1, "div", 6)(15, WayfindingPageComponent_Conditional_15_Template, 6, 3, "div", 7);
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
                            [class.bg-warning]="dirty()"
                            [class.bg-success]="!dirty()"
                            aria-hidden="true"
                        ></span>
                        {{
                            (dirty()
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
                        [disabled]="!dirty() || saving()"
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
                        [disabled]="!dirty() || !grid() || saving()"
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
                    @if (level()?.map_id) {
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
      InteractiveMapComponent
    ], styles: ["/* angular:styles/component:css;4ab7d10e932f90d9b3c87a03d550a84e060039eec4f9629392b367de21c6cebb;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/map-manager/wayfinding-page.component.ts */\n.selected-tool,\n.selected-row {\n  background-color: color-mix(in srgb, var(--info) 18%, transparent);\n  box-shadow: inset 0 0 0 1px var(--info);\n}\n/*# sourceMappingURL=wayfinding-page.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WayfindingPageComponent, { className: "WayfindingPageComponent", filePath: "apps/concierge/src/app/map-manager/wayfinding-page.component.ts", lineNumber: 637 });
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
//# debugId=b571f0f4-ffb0-5817-b923-d1cf815e6b86
//# sourceMappingURL=wayfinding-page.component-GBCVJNCD.js.map
