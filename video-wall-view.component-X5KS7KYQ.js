import {
  ICON_MAP,
  NextMeetingComponent
} from "./chunk-TFP2WSA6.js";
import {
  ControlConnectingComponent,
  ControlStateService,
  SplashComponent,
  TopbarHeaderComponent,
  VolumeControlComponent,
  errorText
} from "./chunk-DUQVIFRP.js";
import {
  toSignal
} from "./chunk-TUWAMY3B.js";
import "./chunk-7QVJJOHY.js";
import "./chunk-KQQPWMIW.js";
import "./chunk-BOQMGWDO.js";
import "./chunk-U5NH3S5F.js";
import "./chunk-VV6VKB57.js";
import "./chunk-KR6DLDEA.js";
import "./chunk-DARB426U.js";
import "./chunk-PHELQZXE.js";
import "./chunk-UQTQCARJ.js";
import "./chunk-RQNCGXIK.js";
import "./chunk-MCBNBEIP.js";
import "./chunk-VGS37IMQ.js";
import "./chunk-EDXY7BKP.js";
import "./chunk-WMBT7V7Y.js";
import "./chunk-VYK336FM.js";
import {
  TranslatePipe
} from "./chunk-JJMUK5ZF.js";
import {
  i18n
} from "./chunk-666KWYO6.js";
import "./chunk-EOUTRJNR.js";
import {
  notifyError
} from "./chunk-BKKNBOY3.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-VUM6UGTS.js";
import "./chunk-6V4V6WSO.js";
import "./chunk-U7LGKEQF.js";
import {
  IconComponent
} from "./chunk-RGOV6RJY.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-JNB7DERN.js";
import {
  Component,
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
  ɵɵanimateEnter,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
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
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-E6VLZJPI.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/control/src/app/video-wall/video-wall.ts
var VIDEO_WALL_MAX_WINDOWS = 64;
var VIDEO_WALL_MAX_PRESETS = 32;
function placeWallWindows(wall) {
  if (!(wall == null ? void 0 : wall.windows) || !(wall.width > 0) || !(wall.height > 0))
    return [];
  return Object.entries(wall.windows).slice(0, VIDEO_WALL_MAX_WINDOWS).map(([id, frame]) => ({
    id,
    top: frame.top / wall.height * 100,
    left: frame.left / wall.width * 100,
    width: frame.width / wall.width * 100,
    height: frame.height / wall.height * 100,
    z_index: frame.z_index ?? 0
  }));
}
function wallPresets(wall) {
  return Object.entries((wall == null ? void 0 : wall.presets) || {}).slice(0, VIDEO_WALL_MAX_PRESETS).map(([id, name]) => ({ id, name: name || id }));
}
function notifyRouteFailure(route) {
  return route == null ? void 0 : route.catch((error) => notifyError(i18n("APP.CONTROL.ROUTE_ERROR", { error: errorText(error) })));
}

// apps/control/src/app/video-wall/video-wall.component.ts
var _c0 = ["area"];
var _c1 = (a0) => ({ name: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function VideoWallComponent_Conditional_2_For_2_Conditional_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function VideoWallComponent_Conditional_2_For_2_Conditional_10_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const item_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.followAudio(item_r2.id));
    });
    \u0275\u0275elementStart(2, "icon", 12);
    \u0275\u0275text(3, " volume_up ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r2.audio_following() === item_r2.id ? "bg-primary" : "bg-white/10");
    \u0275\u0275attribute("aria-pressed", ctx_r2.audio_following() === item_r2.id)("aria-label", \u0275\u0275pipeBind2(1, 4, "APP.CONTROL.VIDEO_WALL_AUDIO", \u0275\u0275pureFunction1(7, _c1, item_r2.name)));
  }
}
function VideoWallComponent_Conditional_2_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, VideoWallComponent_Conditional_2_For_2_Conditional_10_Conditional_0_Template, 4, 9, "button", 10);
    \u0275\u0275elementStart(1, "button", 11);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function VideoWallComponent_Conditional_2_For_2_Conditional_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const item_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearWindow(item_r2.id));
    });
    \u0275\u0275elementStart(3, "icon", 12);
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.audio_following() != null ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(2, 2, "APP.CONTROL.DISPLAY_CLEAR", \u0275\u0275pureFunction1(5, _c1, item_r2.name)));
  }
}
function VideoWallComponent_Conditional_2_For_2_Template(rf, ctx) {
  var _a, _b;
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 1)(2, "button", 6);
    \u0275\u0275listener("click", function VideoWallComponent_Conditional_2_For_2_Template_button_click_2_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.tapWindow(item_r2));
    });
    \u0275\u0275elementStart(3, "span", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "icon", 8);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 9);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, VideoWallComponent_Conditional_2_For_2_Conditional_10_Template, 5, 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("top", item_r2.top, "%")("left", item_r2.left, "%")("width", item_r2.width, "%")("height", item_r2.height, "%")("z-index", item_r2.z_index);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r2.tones[item_r2.tone]);
    \u0275\u0275classProp("border-primary!", item_r2.highlight);
    \u0275\u0275property("disabled", item_r2.locked);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r2.name, ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r2.locked ? "lock" : ((_a = item_r2.input) == null ? void 0 : _a.icon) || ctx_r2.icons[(_b = item_r2.input) == null ? void 0 : _b.type] || "desktop_windows", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r2.source_name || \u0275\u0275pipeBind1(9, 19, item_r2.locked ? "APP.CONTROL.INPUT_EMPTY" : "APP.CONTROL.VIDEO_WALL_TAP"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r2.source && !item_r2.locked ? 10 : -1);
  }
}
function VideoWallComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275repeaterCreate(1, VideoWallComponent_Conditional_2_For_2_Template, 11, 21, "div", 4, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const size_r6 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", size_r6.width, "px")("height", size_r6.height, "px");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.windows());
  }
}
var WINDOW_TONES = {
  filled: "border-white/15 bg-white/10",
  empty: "border-dashed border-white/25 text-white/60",
  locked: "border-white/10 bg-white/5 text-white/40"
};
var _VideoWallComponent = class _VideoWallComponent {
  constructor() {
    this._state = inject(ControlStateService);
    this._area = viewChild(
      "area",
      ...ngDevMode ? [{ debugName: "_area" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._area_size = signal(
      { width: 0, height: 0 },
      ...ngDevMode ? [{ debugName: "_area_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wall = input(
      null,
      ...ngDevMode ? [{ debugName: "wall" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.icons = ICON_MAP;
    this.tones = WINDOW_TONES;
    this.audio_following = this._state.audio_following;
    this.windows = computed(
      () => {
        const outputs = this._state.output_data();
        const inputs = this._state.available_inputs();
        const following = this.audio_following();
        const pending = this._state.active_output();
        return placeWallWindows(this.wall()).map((place) => {
          const output = outputs.find((_) => _.id === place.id);
          const source = (output == null ? void 0 : output.source) || "";
          const input2 = source ? inputs.find((_) => _.id === source || _.ref === source) : void 0;
          const locked = !!(output == null ? void 0 : output.locked);
          return __spreadProps(__spreadValues({}, place), {
            name: (output == null ? void 0 : output.name) || place.id,
            locked,
            source,
            input: input2,
            source_name: (input2 == null ? void 0 : input2.name) || source,
            tone: locked ? "locked" : source ? "filled" : "empty",
            /** Whether the window plays the room audio, or waits for an input */
            highlight: !locked && (pending === place.id || !!source && following === place.id)
          });
        });
      },
      ...ngDevMode ? [{ debugName: "windows" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wall_size = computed(
      () => {
        const wall = this.wall();
        const { width, height } = this._area_size();
        if (!wall || !(wall.width > 0) || !(wall.height > 0))
          return null;
        if (!width || !height)
          return null;
        const scale = Math.min(width / wall.width, height / wall.height);
        return { width: wall.width * scale, height: wall.height * scale };
      },
      ...ngDevMode ? [{ debugName: "wall_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect((onCleanup) => {
      var _a;
      const element = (_a = this._area()) == null ? void 0 : _a.nativeElement;
      if (!element)
        return;
      const observer = new ResizeObserver(([entry]) => this._area_size.set({
        width: entry.contentRect.width,
        height: entry.contentRect.height
      }));
      observer.observe(element);
      onCleanup(() => observer.disconnect());
    });
  }
  /** Route the selected input to the window */
  tapWindow(item) {
    if (item.locked)
      return;
    notifyRouteFailure(this._state.setOutput(item.id));
  }
  clearWindow(id) {
    notifyRouteFailure(this._state.unroute(id));
  }
  followAudio(id) {
    this._state.followAudio(id);
  }
};
_VideoWallComponent.\u0275fac = function VideoWallComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VideoWallComponent)();
};
_VideoWallComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VideoWallComponent, selectors: [["video-wall"]], viewQuery: function VideoWallComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuerySignal(ctx._area, _c0, 5);
  }
  if (rf & 2) {
    \u0275\u0275queryAdvance();
  }
}, inputs: { wall: [1, "wall"] }, decls: 3, vars: 1, consts: [["area", ""], [1, "relative", "h-full", "w-full"], ["wall", "", 1, "absolute", "top-0", "right-0", "bottom-0", "left-0", "m-auto", 3, "width", "height"], ["wall", "", 1, "absolute", "top-0", "right-0", "bottom-0", "left-0", "m-auto"], [1, "absolute", "p-1", 3, "top", "left", "width", "height", "z-index"], [1, "absolute", "p-1"], ["ripple", "", "wall-window", "", "type", "button", 1, "absolute", "top-0", "left-0", "flex", "h-full", "w-full", "flex-col", "items-center", "justify-center", "gap-1", "overflow-hidden", "rounded-md", "border-2", "p-2", "text-white", "transition-colors", "duration-(--motion-fast)", 3, "click", "disabled"], [1, "sr-only"], ["aria-hidden", "true", 1, "text-3xl"], [1, "max-w-full", "truncate", "text-sm", "font-medium"], ["icon", "", "ripple", "", "audio", "", "type", "button", 1, "absolute", "top-2", "left-2", "z-10", "rounded-md", "text-white", 3, "class"], ["icon", "", "ripple", "", "clear", "", "type", "button", 1, "absolute", "top-2", "right-2", "z-10", "text-white/80", 3, "click"], ["aria-hidden", "true"], ["icon", "", "ripple", "", "audio", "", "type", "button", 1, "absolute", "top-2", "left-2", "z-10", "rounded-md", "text-white", 3, "click"]], template: function VideoWallComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1, 0);
    \u0275\u0275conditionalCreate(2, VideoWallComponent_Conditional_2_Template, 3, 4, "div", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_1_0 = ctx.wall_size()) ? 2 : -1, tmp_1_0);
  }
}, dependencies: [IconComponent, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=video-wall.component.css.map */"] });
var VideoWallComponent = _VideoWallComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VideoWallComponent, [{
    type: Component,
    args: [{ selector: "video-wall", template: `
        <div #area class="relative h-full w-full">
            @if (wall_size(); as size) {
                <!-- Not inset-0: Chrome 86 has no inset property -->
                <div
                    wall
                    class="absolute top-0 right-0 bottom-0 left-0 m-auto"
                    [style.width.px]="size.width"
                    [style.height.px]="size.height"
                >
                    @for (item of windows(); track item.id) {
                        <div
                            class="absolute p-1"
                            [style.top.%]="item.top"
                            [style.left.%]="item.left"
                            [style.width.%]="item.width"
                            [style.height.%]="item.height"
                            [style.z-index]="item.z_index"
                        >
                            <div class="relative h-full w-full">
                                <button
                                    ripple
                                    wall-window
                                    type="button"
                                    class="absolute top-0 left-0 flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-md border-2 p-2 text-white transition-colors duration-(--motion-fast)"
                                    [class]="tones[item.tone]"
                                    [class.border-primary!]="item.highlight"
                                    [disabled]="item.locked"
                                    (click)="tapWindow(item)"
                                >
                                    <!-- Screen readers read the window name, then the visible text -->
                                    <span class="sr-only"
                                        >{{ item.name }}:</span
                                    >
                                    <icon aria-hidden="true" class="text-3xl">
                                        {{
                                            item.locked
                                                ? 'lock'
                                                : item.input?.icon ||
                                                  icons[item.input?.type] ||
                                                  'desktop_windows'
                                        }}
                                    </icon>
                                    <span
                                        class="max-w-full truncate text-sm font-medium"
                                    >
                                        {{
                                            item.source_name ||
                                                ((item.locked
                                                    ? 'APP.CONTROL.INPUT_EMPTY'
                                                    : 'APP.CONTROL.VIDEO_WALL_TAP'
                                                ) | translate)
                                        }}
                                    </span>
                                </button>
                                @if (item.source && !item.locked) {
                                    @if (audio_following() != null) {
                                        <button
                                            icon
                                            ripple
                                            audio
                                            type="button"
                                            class="absolute top-2 left-2 z-10 rounded-md text-white"
                                            [class]="
                                                audio_following() === item.id
                                                    ? 'bg-primary'
                                                    : 'bg-white/10'
                                            "
                                            [attr.aria-pressed]="
                                                audio_following() === item.id
                                            "
                                            [attr.aria-label]="
                                                'APP.CONTROL.VIDEO_WALL_AUDIO'
                                                    | translate
                                                        : { name: item.name }
                                            "
                                            (click)="followAudio(item.id)"
                                        >
                                            <icon aria-hidden="true">
                                                volume_up
                                            </icon>
                                        </button>
                                    }
                                    <button
                                        icon
                                        ripple
                                        clear
                                        type="button"
                                        class="absolute top-2 right-2 z-10 text-white/80"
                                        [attr.aria-label]="
                                            'APP.CONTROL.DISPLAY_CLEAR'
                                                | translate: { name: item.name }
                                        "
                                        (click)="clearWindow(item.id)"
                                    >
                                        <icon aria-hidden="true">close</icon>
                                    </button>
                                }
                            </div>
                        </div>
                    }
                </div>
            }
        </div>
    `, imports: [IconComponent, TranslatePipe], styles: ["/* angular:styles/component:css;aca37b045377af9e61ae87ec9ceba230614f528def48741d3190431076d12a3b;/home/runner/work/user-interfaces/user-interfaces/apps/control/src/app/video-wall/video-wall.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=video-wall.component.css.map */\n"] }]
  }], () => [], { _area: [{ type: ViewChild, args: ["area", { isSignal: true }] }], wall: [{ type: Input, args: [{ isSignal: true, alias: "wall", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VideoWallComponent, { className: "VideoWallComponent", filePath: "apps/control/src/app/video-wall/video-wall.component.ts", lineNumber: 153 });
})();

// apps/control/src/app/video-wall/video-wall-view.component.ts
var _c02 = (a0) => ["/tabbed", a0];
var _c12 = (a0) => ({ number: a0 });
var _c2 = (a0) => ["/panel", a0, "call"];
var _forTrack02 = ($index, $item) => $item.id;
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_10_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_10_For_5_Template_button_click_0_listener() {
      const $index_r3 = \u0275\u0275restoreView(_r2).$index;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.wall_index.set($index_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const $index_r3 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("bg-base-100", $index_r3 === ctx_r3.active_index())("text-primary", $index_r3 === ctx_r3.active_index())("shadow-sm", $index_r3 === ctx_r3.active_index());
    \u0275\u0275attribute("aria-pressed", $index_r3 === ctx_r3.active_index());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r5.name || \u0275\u0275pipeBind2(2, 8, "APP.CONTROL.VIDEO_WALL_NUMBER", \u0275\u0275pureFunction1(11, _c12, $index_r3 + 1)), " ");
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 23);
    \u0275\u0275repeaterCreate(4, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_10_For_5_Template, 3, 13, "button", 24, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.CONTROL.VIDEO_WALLS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.walls());
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_12_For_5_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_12_For_5_Template_button_click_0_listener() {
      const preset_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.setLayout(preset_r7.id));
    });
    \u0275\u0275elementStart(1, "icon", 30);
    \u0275\u0275text(2, " view_quilt ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const preset_r7 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(4);
    const active_r8 = ((_a = ctx_r3.active_wall()) == null ? void 0 : _a.preset) === preset_r7.id;
    \u0275\u0275classProp("border-base-300", !active_r8)("border-primary", active_r8)("text-primary", active_r8);
    \u0275\u0275property("disabled", ctx_r3.busy());
    \u0275\u0275attribute("aria-pressed", active_r8);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", preset_r7.name, " ");
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 27);
    \u0275\u0275repeaterCreate(4, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_12_For_5_Template, 5, 9, "button", 28, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.CONTROL.VIDEO_WALL_LAYOUTS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.presets());
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_For_20_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function ControlVideoWallViewComponent_Conditional_0_Conditional_0_For_20_Template_button_click_0_listener() {
      const input_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.selectInput(input_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const input_r10 = ctx.$implicit;
    const selected_r11 = ((_a = \u0275\u0275nextContext(3).system()) == null ? void 0 : _a.selected_input) === input_r10.id;
    \u0275\u0275classProp("bg-base-content", selected_r11)("text-base-100", selected_r11)("border-base-content", selected_r11);
    \u0275\u0275attribute("aria-pressed", selected_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", input_r10.name, " ");
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "video-wall", 13);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("wall", ctx_r3.active_wall());
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "APP.CONTROL.VIDEO_WALL_EMPTY"), " ");
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18)(1, "icon", 17);
    \u0275\u0275text(2, " videocam ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c2, ctx_r3.id()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "APP.CONTROL.VIDEO_WALL_CALL"), " ");
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_39_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "control-volume", 33);
    \u0275\u0275elementStart(2, "span", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((_a = ctx_r3.system()) == null ? void 0 : _a.volume) || 0, "% ");
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "topbar-header", 1)(2, "a", 2)(3, "icon", 3);
    \u0275\u0275text(4, "tv");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 4)(9, "div", 5);
    \u0275\u0275conditionalCreate(10, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_10_Template, 6, 3);
    \u0275\u0275element(11, "div", 6);
    \u0275\u0275conditionalCreate(12, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_12_Template, 6, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 7)(14, "section", 8)(15, "h2", 9);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 10);
    \u0275\u0275repeaterCreate(19, ControlVideoWallViewComponent_Conditional_0_Conditional_0_For_20_Template, 2, 8, "button", 11, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 12);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(24, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_24_Template, 1, 1, "video-wall", 13)(25, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_25_Template, 4, 3, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 15)(27, "a", 16)(28, "icon", 17);
    \u0275\u0275text(29, " tv ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(32, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_32_Template, 5, 6, "a", 18);
    \u0275\u0275elementStart(33, "button", 19);
    \u0275\u0275listener("click", function ControlVideoWallViewComponent_Conditional_0_Conditional_0_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.clearWall());
    });
    \u0275\u0275elementStart(34, "icon", 17);
    \u0275\u0275text(35, " close ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(38, "div", 20);
    \u0275\u0275conditionalCreate(39, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Conditional_39_Template, 4, 1, "div", 21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(23, _c02, ctx_r3.id()));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 13, "APP.CONTROL.VIDEO_WALL_STANDARD"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r3.walls().length > 1 ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.presets().length ? 12 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 15, "APP.CONTROL.INPUTS_AVAILABLE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.inputs());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 17, "APP.CONTROL.VIDEO_WALL_HINT"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.active_wall() ? 24 : 25);
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(25, _c02, ctx_r3.id()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 19, "APP.CONTROL.VIDEO_WALL_STANDARD"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.has_video_call() ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.wall_routes().length);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 21, "APP.CONTROL.VIDEO_WALL_CLEAR"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.has_master_audio() !== false ? 39 : -1);
  }
}
function ControlVideoWallViewComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "control-splash");
    \u0275\u0275element(1, "next-meeting", 35);
    \u0275\u0275elementEnd();
  }
}
function ControlVideoWallViewComponent_Conditional_0_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ControlVideoWallViewComponent_Conditional_0_Conditional_0_Template, 40, 27, "div", 0)(1, ControlVideoWallViewComponent_Conditional_0_Conditional_1_Template, 2, 0, "control-splash");
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional(((_a = ctx_r3.system()) == null ? void 0 : _a.active) ? 0 : 1);
  }
}
function ControlVideoWallViewComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "control-connecting");
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementEnd();
  }
}
var _ControlVideoWallViewComponent = class _ControlVideoWallViewComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._state = inject(ControlStateService);
    this._param_map = toSignal(this._route.paramMap, {
      initialValue: this._route.snapshot.paramMap
    });
    this.system = this._state.system;
    this.id = this._state.system_id;
    this.inputs = computed(
      () => {
        const mics = this._state.mic_list();
        return this._state.available_inputs().filter((input2) => !mics.some((_) => _.id === input2.id));
      },
      ...ngDevMode ? [{ debugName: "inputs" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_master_audio = this._state.has_master_audio;
    this.has_video_call = computed(
      () => (this._state.tabs() || []).some((_) => _.controls === "vidconf-controls"),
      ...ngDevMode ? [{ debugName: "has_video_call" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.busy = signal(
      false,
      ...ngDevMode ? [{ debugName: "busy" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wall_index = signal(
      0,
      ...ngDevMode ? [{ debugName: "wall_index" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.walls = computed(
      () => {
        const walls = this._state.video_walls();
        return Array.isArray(walls) ? walls : [];
      },
      ...ngDevMode ? [{ debugName: "walls" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_index = computed(
      () => Math.max(0, Math.min(this.wall_index(), this.walls().length - 1)),
      ...ngDevMode ? [{ debugName: "active_index" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_wall = computed(
      () => this.walls()[this.active_index()] ?? null,
      ...ngDevMode ? [{ debugName: "active_wall" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.presets = computed(
      () => wallPresets(this.active_wall()),
      ...ngDevMode ? [{ debugName: "presets" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wall_routes = computed(
      () => {
        const outputs = this._state.output_data();
        return placeWallWindows(this.active_wall()).map((place) => outputs.find((_) => _.id === place.id)).filter((_) => !!(_ == null ? void 0 : _.source) && !_.locked);
      },
      ...ngDevMode ? [{ debugName: "wall_routes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const params = this._param_map();
      if (params.has("system"))
        this._state.setID(params.get("system"));
    });
  }
  /** Select an input. A window that waits for an input shows it. */
  selectInput(input2) {
    notifyRouteFailure(this._state.setOutputSource(input2.id));
  }
  /** Change the active wall to a layout preset */
  async setLayout(preset) {
    if (this.busy())
      return;
    this.busy.set(true);
    await this._state.setWallLayout(preset, this.active_index());
    this.busy.set(false);
  }
  /** Clear every window of the active wall that is not locked */
  clearWall() {
    return notifyRouteFailure(Promise.all(this.wall_routes().map((_) => this._state.unroute(_.id))));
  }
};
_ControlVideoWallViewComponent.\u0275fac = function ControlVideoWallViewComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ControlVideoWallViewComponent)();
};
_ControlVideoWallViewComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ControlVideoWallViewComponent, selectors: [["app-control-video-wall-view"]], decls: 2, vars: 1, consts: [[1, "bg-base-200", "text-base-content", "absolute", "top-0", "right-0", "bottom-0", "left-0", "flex", "flex-col", "pt-[env(safe-area-inset-top)]", "pr-[env(safe-area-inset-right)]", "pb-[env(safe-area-inset-bottom)]", "pl-[env(safe-area-inset-left)]"], [1, "bg-base-100"], ["btn", "", "ripple", "", "standard-mode", "", 1, "mr-2", "space-x-2", "whitespace-nowrap", 3, "routerLink"], ["aria-hidden", "true"], [1, "flex", "min-h-0", "flex-1", "flex-col", "gap-3", "overflow-auto", "p-3", "sm:p-4"], [1, "flex", "flex-wrap", "items-center", "gap-3"], [1, "flex-1"], [1, "flex", "flex-col", "gap-3", "sm:min-h-0", "sm:flex-1", "sm:flex-row"], ["sources", "", "aria-labelledby", "video-wall-sources", 1, "bg-base-100", "flex", "max-h-56", "shrink-0", "flex-col", "rounded-md", "p-3", "shadow-sm", "sm:max-h-none", "sm:w-56"], ["id", "video-wall-sources", 1, "px-1", "pb-2", "text-xs", "font-medium", "tracking-wide", "uppercase", "opacity-60"], [1, "min-h-0", "flex-1", "space-y-2", "overflow-auto"], ["ripple", "", "source", "", "type", "button", 1, "border-base-300", "w-full", "truncate", "rounded-md", "border", "px-3", "py-3", "text-left", "transition-colors", "duration-(--motion-fast)", 3, "bg-base-content", "text-base-100", "border-base-content"], [1, "px-1", "pt-3", "text-xs", "opacity-60"], [1, "min-h-64", "flex-1", "rounded-md", "bg-black/85", "p-2", 3, "wall"], [1, "bg-base-100", "flex", "min-h-64", "flex-1", "items-center", "justify-center", "rounded-md", "p-8", "opacity-60", "shadow-sm"], [1, "flex", "flex-wrap", "items-stretch", "gap-3"], ["ripple", "", "standard-mode", "", 1, "bg-base-100", "flex", "h-24", "w-32", "flex-col", "items-center", "justify-center", "gap-2", "rounded-md", "text-sm", "shadow-sm", "sm:hidden", 3, "routerLink"], ["aria-hidden", "true", 1, "text-primary", "text-2xl"], ["ripple", "", "video-call", "", 1, "bg-base-100", "flex", "h-24", "w-32", "flex-col", "items-center", "justify-center", "gap-2", "rounded-md", "text-sm", "shadow-sm", 3, "routerLink"], ["ripple", "", "clear-wall", "", "type", "button", 1, "bg-base-100", "flex", "h-24", "w-32", "flex-col", "items-center", "justify-center", "gap-2", "rounded-md", "text-sm", "shadow-sm", 3, "click", "disabled"], [1, "hidden", "flex-1", "sm:block"], [1, "bg-base-100", "flex", "min-w-64", "flex-1", "items-center", "gap-3", "rounded-md", "px-4", "shadow-sm", "sm:max-w-sm", "sm:flex-none"], ["id", "video-wall-list", 1, "text-xs", "font-medium", "tracking-wide", "uppercase", "opacity-60"], ["wall-list", "", "role", "group", "aria-labelledby", "video-wall-list", 1, "bg-base-300", "flex", "rounded-md", "p-1"], ["ripple", "", "type", "button", 1, "rounded-sm", "px-4", "py-2", "font-medium", "transition-colors", "duration-(--motion-fast)", 3, "bg-base-100", "text-primary", "shadow-sm"], ["ripple", "", "type", "button", 1, "rounded-sm", "px-4", "py-2", "font-medium", "transition-colors", "duration-(--motion-fast)", 3, "click"], ["id", "video-wall-layouts", 1, "text-xs", "font-medium", "tracking-wide", "uppercase", "opacity-60"], ["wall-presets", "", "role", "group", "aria-labelledby", "video-wall-layouts", 1, "flex", "flex-wrap", "gap-2"], ["ripple", "", "type", "button", 1, "bg-base-100", "flex", "h-16", "w-28", "flex-col", "items-center", "justify-center", "gap-1", "rounded-md", "border", "text-sm", "transition-colors", "duration-(--motion-fast)", 3, "border-base-300", "border-primary", "text-primary", "disabled"], ["ripple", "", "type", "button", 1, "bg-base-100", "flex", "h-16", "w-28", "flex-col", "items-center", "justify-center", "gap-1", "rounded-md", "border", "text-sm", "transition-colors", "duration-(--motion-fast)", 3, "click", "disabled"], ["aria-hidden", "true", 1, "text-2xl"], [1, "max-w-full", "truncate", "px-1"], ["ripple", "", "source", "", "type", "button", 1, "border-base-300", "w-full", "truncate", "rounded-md", "border", "px-3", "py-3", "text-left", "transition-colors", "duration-(--motion-fast)", 3, "click"], [1, "min-w-0", "flex-1"], [1, "w-10", "text-right", "text-sm"], [1, "mt-8"]], template: function ControlVideoWallViewComponent_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ControlVideoWallViewComponent_Conditional_0_Template, 2, 1)(1, ControlVideoWallViewComponent_Conditional_1_Template, 1, 0, "control-connecting");
  }
  if (rf & 2) {
    \u0275\u0275conditional(((_a = ctx.system()) == null ? void 0 : _a.connected) ? 0 : 1);
  }
}, dependencies: [
  TopbarHeaderComponent,
  VideoWallComponent,
  ControlConnectingComponent,
  NextMeetingComponent,
  SplashComponent,
  VolumeControlComponent,
  IconComponent,
  RouterLink,
  TranslatePipe
], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=video-wall-view.component.css.map */"] });
var ControlVideoWallViewComponent = _ControlVideoWallViewComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ControlVideoWallViewComponent, [{
    type: Component,
    args: [{ selector: "app-control-video-wall-view", template: `
        @if (system()?.connected) {
            @if (system()?.active) {
                <!-- Not inset-0: Chrome 86 has no inset property -->
                <div
                    animate.enter="motion-fade-in"
                    class="bg-base-200 text-base-content absolute top-0 right-0 bottom-0 left-0 flex flex-col pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]"
                >
                    <topbar-header class="bg-base-100">
                        <a
                            btn
                            ripple
                            standard-mode
                            class="mr-2 space-x-2 whitespace-nowrap"
                            [routerLink]="['/tabbed', id()]"
                        >
                            <icon aria-hidden="true">tv</icon>
                            <span>{{
                                'APP.CONTROL.VIDEO_WALL_STANDARD' | translate
                            }}</span>
                        </a>
                    </topbar-header>
                    <div
                        class="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3 sm:p-4"
                    >
                        <div class="flex flex-wrap items-center gap-3">
                            @if (walls().length > 1) {
                                <span
                                    id="video-wall-list"
                                    class="text-xs font-medium tracking-wide uppercase opacity-60"
                                >
                                    {{ 'APP.CONTROL.VIDEO_WALLS' | translate }}
                                </span>
                                <div
                                    wall-list
                                    role="group"
                                    aria-labelledby="video-wall-list"
                                    class="bg-base-300 flex rounded-md p-1"
                                >
                                    @for (item of walls(); track $index) {
                                        <button
                                            ripple
                                            type="button"
                                            class="rounded-sm px-4 py-2 font-medium transition-colors duration-(--motion-fast)"
                                            [class.bg-base-100]="
                                                $index === active_index()
                                            "
                                            [class.text-primary]="
                                                $index === active_index()
                                            "
                                            [class.shadow-sm]="
                                                $index === active_index()
                                            "
                                            [attr.aria-pressed]="
                                                $index === active_index()
                                            "
                                            (click)="wall_index.set($index)"
                                        >
                                            {{
                                                item.name ||
                                                    ('APP.CONTROL.VIDEO_WALL_NUMBER'
                                                        | translate
                                                            : {
                                                                  number:
                                                                      $index +
                                                                      1,
                                                              })
                                            }}
                                        </button>
                                    }
                                </div>
                            }
                            <div class="flex-1"></div>
                            @if (presets().length) {
                                <span
                                    id="video-wall-layouts"
                                    class="text-xs font-medium tracking-wide uppercase opacity-60"
                                >
                                    {{
                                        'APP.CONTROL.VIDEO_WALL_LAYOUTS'
                                            | translate
                                    }}
                                </span>
                                <div
                                    wall-presets
                                    role="group"
                                    aria-labelledby="video-wall-layouts"
                                    class="flex flex-wrap gap-2"
                                >
                                    @for (
                                        preset of presets();
                                        track preset.id
                                    ) {
                                        @let active =
                                            active_wall()?.preset === preset.id;
                                        <button
                                            ripple
                                            type="button"
                                            class="bg-base-100 flex h-16 w-28 flex-col items-center justify-center gap-1 rounded-md border text-sm transition-colors duration-(--motion-fast)"
                                            [class.border-base-300]="!active"
                                            [class.border-primary]="active"
                                            [class.text-primary]="active"
                                            [attr.aria-pressed]="active"
                                            [disabled]="busy()"
                                            (click)="setLayout(preset.id)"
                                        >
                                            <icon
                                                aria-hidden="true"
                                                class="text-2xl"
                                            >
                                                view_quilt
                                            </icon>
                                            <span
                                                class="max-w-full truncate px-1"
                                            >
                                                {{ preset.name }}
                                            </span>
                                        </button>
                                    }
                                </div>
                            }
                        </div>
                        <div
                            class="flex flex-col gap-3 sm:min-h-0 sm:flex-1 sm:flex-row"
                        >
                            <section
                                sources
                                aria-labelledby="video-wall-sources"
                                class="bg-base-100 flex max-h-56 shrink-0 flex-col rounded-md p-3 shadow-sm sm:max-h-none sm:w-56"
                            >
                                <h2
                                    id="video-wall-sources"
                                    class="px-1 pb-2 text-xs font-medium tracking-wide uppercase opacity-60"
                                >
                                    {{
                                        'APP.CONTROL.INPUTS_AVAILABLE'
                                            | translate
                                    }}
                                </h2>
                                <div
                                    class="min-h-0 flex-1 space-y-2 overflow-auto"
                                >
                                    @for (input of inputs(); track input.id) {
                                        @let selected =
                                            system()?.selected_input ===
                                            input.id;
                                        <button
                                            ripple
                                            source
                                            type="button"
                                            class="border-base-300 w-full truncate rounded-md border px-3 py-3 text-left transition-colors duration-(--motion-fast)"
                                            [class.bg-base-content]="selected"
                                            [class.text-base-100]="selected"
                                            [class.border-base-content]="
                                                selected
                                            "
                                            [attr.aria-pressed]="selected"
                                            (click)="selectInput(input)"
                                        >
                                            {{ input.name }}
                                        </button>
                                    }
                                </div>
                                <p class="px-1 pt-3 text-xs opacity-60">
                                    {{
                                        'APP.CONTROL.VIDEO_WALL_HINT'
                                            | translate
                                    }}
                                </p>
                            </section>
                            @if (active_wall()) {
                                <video-wall
                                    class="min-h-64 flex-1 rounded-md bg-black/85 p-2"
                                    [wall]="active_wall()"
                                ></video-wall>
                            } @else {
                                <div
                                    class="bg-base-100 flex min-h-64 flex-1 items-center justify-center rounded-md p-8 opacity-60 shadow-sm"
                                >
                                    <p>
                                        {{
                                            'APP.CONTROL.VIDEO_WALL_EMPTY'
                                                | translate
                                        }}
                                    </p>
                                </div>
                            }
                        </div>
                        <div class="flex flex-wrap items-stretch gap-3">
                            <a
                                ripple
                                standard-mode
                                class="bg-base-100 flex h-24 w-32 flex-col items-center justify-center gap-2 rounded-md text-sm shadow-sm sm:hidden"
                                [routerLink]="['/tabbed', id()]"
                            >
                                <icon
                                    aria-hidden="true"
                                    class="text-primary text-2xl"
                                >
                                    tv
                                </icon>
                                {{
                                    'APP.CONTROL.VIDEO_WALL_STANDARD'
                                        | translate
                                }}
                            </a>
                            @if (has_video_call()) {
                                <a
                                    ripple
                                    video-call
                                    class="bg-base-100 flex h-24 w-32 flex-col items-center justify-center gap-2 rounded-md text-sm shadow-sm"
                                    [routerLink]="['/panel', id(), 'call']"
                                >
                                    <icon
                                        aria-hidden="true"
                                        class="text-primary text-2xl"
                                    >
                                        videocam
                                    </icon>
                                    {{
                                        'APP.CONTROL.VIDEO_WALL_CALL'
                                            | translate
                                    }}
                                </a>
                            }
                            <button
                                ripple
                                clear-wall
                                type="button"
                                class="bg-base-100 flex h-24 w-32 flex-col items-center justify-center gap-2 rounded-md text-sm shadow-sm"
                                [disabled]="!wall_routes().length"
                                (click)="clearWall()"
                            >
                                <icon
                                    aria-hidden="true"
                                    class="text-primary text-2xl"
                                >
                                    close
                                </icon>
                                {{ 'APP.CONTROL.VIDEO_WALL_CLEAR' | translate }}
                            </button>
                            <div class="hidden flex-1 sm:block"></div>
                            @if (has_master_audio() !== false) {
                                <div
                                    class="bg-base-100 flex min-w-64 flex-1 items-center gap-3 rounded-md px-4 shadow-sm sm:max-w-sm sm:flex-none"
                                >
                                    <control-volume class="min-w-0 flex-1" />
                                    <span class="w-10 text-right text-sm">
                                        {{ system()?.volume || 0 }}%
                                    </span>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            } @else {
                <control-splash>
                    <next-meeting class="mt-8" />
                </control-splash>
            }
        } @else {
            <control-connecting animate.enter="motion-fade-in" />
        }
    `, imports: [
      TopbarHeaderComponent,
      VideoWallComponent,
      ControlConnectingComponent,
      NextMeetingComponent,
      SplashComponent,
      VolumeControlComponent,
      IconComponent,
      TranslatePipe,
      RouterLink
    ], styles: ["/* angular:styles/component:css;a0278d656cc1bdd07c33c55001dc59726deee41b81864010503289c8a8544343;/home/runner/work/user-interfaces/user-interfaces/apps/control/src/app/video-wall/video-wall-view.component.ts */\n:host {\n  display: block;\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=video-wall-view.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ControlVideoWallViewComponent, { className: "ControlVideoWallViewComponent", filePath: "apps/control/src/app/video-wall/video-wall-view.component.ts", lineNumber: 314 });
})();
export {
  ControlVideoWallViewComponent
};
//# debugId=a3c764a8-c327-592e-9608-00ea972e0337
//# sourceMappingURL=video-wall-view.component-X5KS7KYQ.js.map
