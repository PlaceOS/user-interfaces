import {
  videoWallCells,
  videoWallGrid,
  videoWallLayout
} from "./chunk-WRJCFM2M.js";
import {
  TranslatePipe
} from "./chunk-JFAV7RBD.js";
import {
  Component,
  Input,
  Output,
  computed,
  input,
  model,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AJK4Y3T6.js";

// apps/signage-manager/src/app/shared/video-wall-layout.component.ts
var _c0 = (a0, a1) => ({ position: a0, count: a1 });
var _c1 = (a0, a1) => ({ row: a0, column: a1 });
function VideoWallLayoutComponent_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "span", 3);
  }
  if (rf & 2) {
    const cell_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.cellClass(cell_r1));
    \u0275\u0275classProp("rounded-sm", !ctx_r1.small())("rounded-[1px]", ctx_r1.small());
    \u0275\u0275attribute("highlight", ctx_r1.isHighlighted(cell_r1) ? "" : null);
  }
}
function VideoWallLayoutComponent_For_2_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 4);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275domListener("click", function VideoWallLayoutComponent_For_2_Conditional_1_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const cell_r1 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.index.set(cell_r1.index));
    });
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const cell_r1 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.cellClass(cell_r1));
    \u0275\u0275attribute("aria-pressed", ctx_r1.isHighlighted(cell_r1))("aria-label", \u0275\u0275pipeBind2(1, 5, "SIGNAGE_MANAGER.VIDEO_WALL_POSITION", \u0275\u0275pureFunction2(8, _c0, cell_r1.index + 1, ctx_r1.grid().displays)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", cell_r1.index + 1, " ");
  }
}
function VideoWallLayoutComponent_For_2_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "span", 3);
  }
}
function VideoWallLayoutComponent_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, VideoWallLayoutComponent_For_2_Conditional_1_Conditional_0_Template, 3, 11, "button", 2)(1, VideoWallLayoutComponent_For_2_Conditional_1_Conditional_1_Template, 1, 0, "span", 3);
  }
  if (rf & 2) {
    const cell_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(cell_r1.display ? 0 : 1);
  }
}
function VideoWallLayoutComponent_For_2_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const cell_r1 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", cell_r1.index + 1, " ");
  }
}
function VideoWallLayoutComponent_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 4);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275domListener("click", function VideoWallLayoutComponent_For_2_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const cell_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggle(cell_r1));
    });
    \u0275\u0275conditionalCreate(2, VideoWallLayoutComponent_For_2_Conditional_2_Conditional_2_Template, 1, 1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const cell_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.cellClass(cell_r1));
    \u0275\u0275attribute("aria-pressed", cell_r1.display)("aria-label", \u0275\u0275pipeBind2(1, 5, cell_r1.display ? "SIGNAGE_MANAGER.VIDEO_WALL_CELL_DISPLAY" : "SIGNAGE_MANAGER.VIDEO_WALL_CELL_EMPTY", \u0275\u0275pureFunction2(8, _c1, cell_r1.row + 1, cell_r1.column + 1)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(cell_r1.display ? 2 : -1);
  }
}
function VideoWallLayoutComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, VideoWallLayoutComponent_For_2_Conditional_0_Template, 1, 7, "span", 1)(1, VideoWallLayoutComponent_For_2_Conditional_1_Template, 2, 1)(2, VideoWallLayoutComponent_For_2_Conditional_2_Template, 3, 11, "button", 2);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.mode() === "view" ? 0 : ctx_r1.mode() === "select" ? 1 : 2);
  }
}
var DISPLAY_ASPECT = 16 / 9;
var MIN_TARGET_PX = 24;
var VideoWallLayoutComponent = class _VideoWallLayoutComponent {
  constructor() {
    this.layout = model(
      "",
      ...ngDevMode ? [{ debugName: "layout" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.index = model(
      -1,
      ...ngDevMode ? [{ debugName: "index" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mode = input(
      "view",
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.size = input(
      24,
      ...ngDevMode ? [{ debugName: "size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.label = input(
      "",
      ...ngDevMode ? [{ debugName: "label" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.highlight_class = input(
      "bg-primary",
      ...ngDevMode ? [{ debugName: "highlight_class" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.grid = computed(
      () => videoWallGrid(this.layout()),
      ...ngDevMode ? [{ debugName: "grid" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.small = computed(
      () => this.size() < 64,
      ...ngDevMode ? [{ debugName: "small" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.gap = computed(
      () => this.small() ? 1 : 4,
      ...ngDevMode ? [{ debugName: "gap" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._cell_width = computed(
      () => {
        const { rows, columns } = this.grid();
        const size = this.size();
        const gap = this.gap();
        const min_width = this.mode() === "view" ? 1 : MIN_TARGET_PX * DISPLAY_ASPECT;
        return Math.max(min_width, Math.min((size - gap * (columns - 1)) / columns, (size - gap * (rows - 1)) / rows * DISPLAY_ASPECT));
      },
      ...ngDevMode ? [{ debugName: "_cell_width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.width = computed(
      () => this._cell_width() * this.grid().columns + this.gap() * (this.grid().columns - 1),
      ...ngDevMode ? [{ debugName: "width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.height = computed(
      () => this._cell_width() / DISPLAY_ASPECT * this.grid().rows + this.gap() * (this.grid().rows - 1),
      ...ngDevMode ? [{ debugName: "height" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  isHighlighted(cell) {
    return cell.display && cell.index === this.index();
  }
  cellClass(cell) {
    if (this.mode() === "edit") {
      return cell.display ? "bg-secondary text-secondary-content border-secondary" : "border-base-content/50 border-dashed bg-transparent";
    }
    if (this.isHighlighted(cell)) {
      return this.mode() === "select" ? "bg-primary text-primary-content border-primary" : this.highlight_class();
    }
    if (!cell.display)
      return "bg-transparent";
    return this.mode() === "select" ? "bg-base-200 border-base-300 hover:bg-base-300" : "bg-current opacity-35";
  }
  /** Switch a cell between a display and empty space */
  toggle(cell) {
    if (cell.display && this.grid().displays <= 1)
      return;
    const grid = videoWallCells(this.layout());
    grid[cell.row][cell.column] = !cell.display;
    this.layout.set(videoWallLayout(grid));
  }
  static {
    this.\u0275fac = function VideoWallLayoutComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VideoWallLayoutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VideoWallLayoutComponent, selectors: [["video-wall-layout"]], hostVars: 2, hostBindings: function VideoWallLayoutComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275styleProp("padding", ctx.mode() === "view" ? null : 5, "px");
      }
    }, inputs: { layout: [1, "layout"], index: [1, "index"], mode: [1, "mode"], size: [1, "size"], label: [1, "label"], highlight_class: [1, "highlight_class"] }, outputs: { layout: "layoutChange", index: "indexChange" }, decls: 3, vars: 12, consts: [[1, "m-auto", "grid", "shrink-0"], ["cell", "", 1, "block", 3, "rounded-sm", "rounded-[1px]", "class"], ["cell", "", "type", "button", 1, "flex", "min-h-0", "min-w-0", "items-center", "justify-center", "rounded-sm", "border", "text-xs", "font-medium", "transition-colors", 3, "class"], ["cell", "", 1, "block"], ["cell", "", "type", "button", 1, "flex", "min-h-0", "min-w-0", "items-center", "justify-center", "rounded-sm", "border", "text-xs", "font-medium", "transition-colors", 3, "click"]], template: function VideoWallLayoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275repeaterCreate(1, VideoWallLayoutComponent_For_2_Template, 3, 1, null, null, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("width", ctx.width(), "px")("height", ctx.height(), "px")("gap", ctx.gap(), "px")("grid-template-columns", "repeat(" + ctx.grid().columns + ", 1fr)")("grid-template-rows", "repeat(" + ctx.grid().rows + ", 1fr)");
        \u0275\u0275attribute("role", ctx.mode() === "view" ? "img" : "group")("aria-label", ctx.label() || null);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.grid().cells);
      }
    }, dependencies: [TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: inline-flex;\n  max-width: 100%;\n  overflow: auto;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=video-wall-layout.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VideoWallLayoutComponent, [{
    type: Component,
    args: [{ selector: "video-wall-layout", template: `
        <div
            class="m-auto grid shrink-0"
            [style.width.px]="width()"
            [style.height.px]="height()"
            [style.gap.px]="gap()"
            [style.grid-template-columns]="
                'repeat(' + grid().columns + ', 1fr)'
            "
            [style.grid-template-rows]="'repeat(' + grid().rows + ', 1fr)'"
            [attr.role]="mode() === 'view' ? 'img' : 'group'"
            [attr.aria-label]="label() || null"
        >
            @for (cell of grid().cells; track $index) {
                @if (mode() === 'view') {
                    <span
                        cell
                        class="block"
                        [class.rounded-sm]="!small()"
                        [class.rounded-[1px]]="small()"
                        [class]="cellClass(cell)"
                        [attr.highlight]="isHighlighted(cell) ? '' : null"
                    ></span>
                } @else if (mode() === 'select') {
                    @if (cell.display) {
                        <button
                            cell
                            type="button"
                            class="flex min-h-0 min-w-0 items-center justify-center rounded-sm border text-xs font-medium transition-colors"
                            [class]="cellClass(cell)"
                            [attr.aria-pressed]="isHighlighted(cell)"
                            [attr.aria-label]="
                                'SIGNAGE_MANAGER.VIDEO_WALL_POSITION'
                                    | translate
                                        : {
                                              position: cell.index + 1,
                                              count: grid().displays,
                                          }
                            "
                            (click)="index.set(cell.index)"
                        >
                            {{ cell.index + 1 }}
                        </button>
                    } @else {
                        <span cell class="block"></span>
                    }
                } @else {
                    <button
                        cell
                        type="button"
                        class="flex min-h-0 min-w-0 items-center justify-center rounded-sm border text-xs font-medium transition-colors"
                        [class]="cellClass(cell)"
                        [attr.aria-pressed]="cell.display"
                        [attr.aria-label]="
                            (cell.display
                                ? 'SIGNAGE_MANAGER.VIDEO_WALL_CELL_DISPLAY'
                                : 'SIGNAGE_MANAGER.VIDEO_WALL_CELL_EMPTY'
                            )
                                | translate
                                    : {
                                          row: cell.row + 1,
                                          column: cell.column + 1,
                                      }
                        "
                        (click)="toggle(cell)"
                    >
                        @if (cell.display) {
                            {{ cell.index + 1 }}
                        }
                    </button>
                }
            }
        </div>
    `, imports: [TranslatePipe], host: { "[style.padding.px]": "mode() === 'view' ? null : 5" }, styles: ["/* angular:styles/component:css;bc2f4fedd56de4e15f7aed0a0c9cd6472ca27768c1af763d94636e6e55453aa3;/home/runner/work/user-interfaces/user-interfaces/apps/signage-manager/src/app/shared/video-wall-layout.component.ts */\n:host {\n  display: inline-flex;\n  max-width: 100%;\n  overflow: auto;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=video-wall-layout.component.css.map */\n"] }]
  }], null, { layout: [{ type: Input, args: [{ isSignal: true, alias: "layout", required: false }] }, { type: Output, args: ["layoutChange"] }], index: [{ type: Input, args: [{ isSignal: true, alias: "index", required: false }] }, { type: Output, args: ["indexChange"] }], mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: false }] }], size: [{ type: Input, args: [{ isSignal: true, alias: "size", required: false }] }], label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }], highlight_class: [{ type: Input, args: [{ isSignal: true, alias: "highlight_class", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VideoWallLayoutComponent, { className: "VideoWallLayoutComponent", filePath: "apps/signage-manager/src/app/shared/video-wall-layout.component.ts", lineNumber: 118 });
})();

export {
  VideoWallLayoutComponent
};
//# debugId=85599b65-9c5f-5673-85de-88de6bb2681a
//# sourceMappingURL=chunk-BYFNM7CH.js.map
