import {
  BindingDirective,
  ControlStateService,
  PulseOnChangeDirective,
  VolumeControlComponent
} from "./chunk-DUQVIFRP.js";
import {
  TranslatePipe
} from "./chunk-JJMUK5ZF.js";
import {
  padLength
} from "./chunk-666KWYO6.js";
import {
  IconComponent
} from "./chunk-RGOV6RJY.js";
import {
  Component,
  Pipe,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-E6VLZJPI.js";

// libs/components/src/lib/media-duration.pipe.ts
var _MediaDurationPipe = class _MediaDurationPipe {
  transform(period_length, show_ms = false) {
    const total_ms = Math.round(period_length * 1e3);
    const hours = Math.floor(total_ms / 36e5);
    const minutes = Math.floor(total_ms / 6e4) % 60;
    const seconds = Math.floor(total_ms / 1e3) % 60;
    const milliseconds = total_ms % 1e3;
    let str = `${padLength(minutes)}:${padLength(seconds)}`;
    if (show_ms) {
      str += `.${padLength(milliseconds, 3)}`;
    }
    if (hours > 0)
      str = `${padLength(hours)}:${str}`;
    return str;
  }
};
_MediaDurationPipe.\u0275fac = function MediaDurationPipe_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MediaDurationPipe)();
};
_MediaDurationPipe.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "mediaDuration", type: _MediaDurationPipe, pure: true });
var MediaDurationPipe = _MediaDurationPipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MediaDurationPipe, [{
    type: Pipe,
    args: [{
      name: "mediaDuration"
    }]
  }], null, null);
})();

// apps/control/src/app/status-bar.component.ts
function ControlStatusBarComponent_Conditional_0_Template(rf, ctx) {
  var _a, _b, _c, _d, _e, _f;
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "div", 3)(2, "i", 4);
    \u0275\u0275twoWayListener("modelChange", function ControlStatusBarComponent_Conditional_0_Template_i_modelChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rec_status, $event) || (ctx_r1.rec_status = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "i", 5);
    \u0275\u0275twoWayListener("modelChange", function ControlStatusBarComponent_Conditional_0_Template_i_modelChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rec_title, $event) || (ctx_r1.rec_title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "i", 6);
    \u0275\u0275twoWayListener("modelChange", function ControlStatusBarComponent_Conditional_0_Template_i_modelChange_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rec_remaining, $event) || (ctx_r1.rec_remaining = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "i", 7);
    \u0275\u0275twoWayListener("modelChange", function ControlStatusBarComponent_Conditional_0_Template_i_modelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rec_next, $event) || (ctx_r1.rec_next = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 8);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 9)(9, "button", 10);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementStart(11, "icon", 11);
    \u0275\u0275text(12, "stop");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 9)(14, "button", 12);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementStart(16, "icon", 11);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 15)(23, "label");
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 16);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "mediaDuration");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 15)(30, "label");
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 16);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "mediaDuration");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("model", ctx_r1.rec_status);
    \u0275\u0275property("sys", ctx_r1.id)("mod", (_a = ctx_r1.capture_mod()) == null ? void 0 : _a.mod);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("model", ctx_r1.rec_title);
    \u0275\u0275property("sys", ctx_r1.id)("mod", (_b = ctx_r1.capture_mod()) == null ? void 0 : _b.mod);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("model", ctx_r1.rec_remaining);
    \u0275\u0275property("sys", ctx_r1.id)("mod", (_c = ctx_r1.capture_mod()) == null ? void 0 : _c.mod);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("model", ctx_r1.rec_next);
    \u0275\u0275property("sys", ctx_r1.id)("mod", (_d = ctx_r1.capture_mod()) == null ? void 0 : _d.mod);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.rec_title || "~Unnamed Recording~", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.rec_status || ctx_r1.rec_status === "stopped")("sys", ctx_r1.id)("mod", (_e = ctx_r1.capture_mod()) == null ? void 0 : _e.mod);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 39, "APP.CONTROL.RECORDING_STOP"));
    \u0275\u0275advance(5);
    \u0275\u0275property("sys", ctx_r1.id)("mod", (_f = ctx_r1.capture_mod()) == null ? void 0 : _f.mod)("exec", ctx_r1.rec_status === "playing" ? "pause" : "start");
    \u0275\u0275attribute("place-action", ctx_r1.rec_status === "playing" ? "pause" : "start")("aria-label", \u0275\u0275pipeBind1(15, 41, ctx_r1.rec_status === "playing" ? "APP.CONTROL.RECORDING_PAUSE" : "APP.CONTROL.RECORDING_START"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.rec_status === "playing" ? "pause" : "play_arrow");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-error", ctx_r1.rec_status === "playing")("text-error-content", ctx_r1.rec_status === "playing")("bg-warning", ctx_r1.rec_status === "paused")("text-warning-content", ctx_r1.rec_status === "paused")("bg-base-300", ctx_r1.rec_status === "stopped");
    \u0275\u0275property("pulseOnChange", ctx_r1.rec_status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 43, ctx_r1.rec_status === "playing" ? "APP.CONTROL.STATE_RECORDING" : ctx_r1.rec_status === "paused" ? "APP.CONTROL.STATE_PAUSED" : "APP.CONTROL.STATE_IDLE"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 45, "APP.CONTROL.REMAINING"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 47, ctx_r1.rec_remaining));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 49, "APP.CONTROL.NEXT_RECORDING"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 51, ctx_r1.rec_next));
  }
}
function ControlStatusBarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "control-volume", 2);
  }
}
var _ControlStatusBarComponent = class _ControlStatusBarComponent {
  constructor() {
    this._state = inject(ControlStateService);
    this.has_master_audio = this._state.has_master_audio;
    this.capture_mod = computed(
      () => this._state.capture_list()[0],
      ...ngDevMode ? [{ debugName: "capture_mod" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  get id() {
    return this._state.id;
  }
};
_ControlStatusBarComponent.\u0275fac = function ControlStatusBarComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ControlStatusBarComponent)();
};
_ControlStatusBarComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ControlStatusBarComponent, selectors: [["control-status-bar"]], decls: 3, vars: 2, consts: [["recording", "", 1, "divide-base-200", "text-base-content", "flex", "items-center", "divide-x", "overflow-x-auto", "text-xs", "max-sm:w-full"], [1, "flex-1"], [1, "text-base-content", "w-full", "px-4", "py-2", "sm:w-lg", "sm:max-w-[50%]"], ["hidden", ""], ["binding", "", "bind", "status", 3, "modelChange", "model", "sys", "mod"], ["binding", "", "bind", "title", 3, "modelChange", "model", "sys", "mod"], ["binding", "", "bind", "remaining", 3, "modelChange", "model", "sys", "mod"], ["binding", "", "bind", "next", 3, "modelChange", "model", "sys", "mod"], [1, "flex", "h-12", "w-24", "items-center", "justify-center", "p-2", "text-center"], [1, "flex", "h-12", "w-12", "items-center", "justify-center"], ["place-action", "stop", "icon", "", "ripple", "", "binding", "", "onEvent", "click", "exec", "stop", 1, "rounded-none", 3, "disabled", "sys", "mod"], ["aria-hidden", "true"], ["icon", "", "ripple", "", "binding", "", "onEvent", "click", 1, "rounded-none", 3, "sys", "mod", "exec"], [1, "flex", "h-12", "w-32", "flex-col", "p-2"], [1, "rounded-sm", "p-2", "text-center", "uppercase", "transition-colors", "duration-(--motion-fast)", 3, "pulseOnChange"], [1, "h-12", "p-2"], [1, ""]], template: function ControlStatusBarComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ControlStatusBarComponent_Conditional_0_Template, 36, 53, "div", 0);
    \u0275\u0275element(1, "div", 1);
    \u0275\u0275conditionalCreate(2, ControlStatusBarComponent_Conditional_2_Template, 1, 0, "control-volume", 2);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.capture_mod() ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.has_master_audio() !== false ? 2 : -1);
  }
}, dependencies: [
  BindingDirective,
  PulseOnChangeDirective,
  VolumeControlComponent,
  IconComponent,
  MediaDurationPipe,
  TranslatePipe
], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n  height: 3.5rem;\n  overflow: hidden;\n}\n@media not (min-width: 40rem), not (min-height: 30rem) {\n  [_nghost-%COMP%] {\n    flex-wrap: wrap;\n    height: auto;\n    min-height: 3.5rem;\n  }\n}\n/*# sourceMappingURL=status-bar.component.css.map */"] });
var ControlStatusBarComponent = _ControlStatusBarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ControlStatusBarComponent, [{
    type: Component,
    args: [{ selector: "control-status-bar", template: `
        @if (capture_mod()) {
            <div
                recording
                animate.enter="motion-fade-in"
                class="divide-base-200 text-base-content flex items-center divide-x overflow-x-auto text-xs max-sm:w-full"
            >
                <div hidden>
                    <i
                        binding
                        [(model)]="rec_status"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="status"
                    ></i>
                    <i
                        binding
                        [(model)]="rec_title"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="title"
                    ></i>
                    <i
                        binding
                        [(model)]="rec_remaining"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="remaining"
                    ></i>
                    <i
                        binding
                        [(model)]="rec_next"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="next"
                    ></i>
                </div>
                <div
                    class="flex h-12 w-24 items-center justify-center p-2 text-center"
                >
                    {{ rec_title || '~Unnamed Recording~' }}
                </div>
                <div class="flex h-12 w-12 items-center justify-center">
                    <button
                        place-action="stop"
                        icon
                        [attr.aria-label]="
                            'APP.CONTROL.RECORDING_STOP' | translate
                        "
                        ripple
                        class="rounded-none"
                        [disabled]="!rec_status || rec_status === 'stopped'"
                        binding
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        onEvent="click"
                        exec="stop"
                    >
                        <icon aria-hidden="true">stop</icon>
                    </button>
                </div>
                <div class="flex h-12 w-12 items-center justify-center">
                    <button
                        [attr.place-action]="
                            rec_status === 'playing' ? 'pause' : 'start'
                        "
                        icon
                        [attr.aria-label]="
                            (rec_status === 'playing'
                                ? 'APP.CONTROL.RECORDING_PAUSE'
                                : 'APP.CONTROL.RECORDING_START'
                            ) | translate
                        "
                        ripple
                        class="rounded-none"
                        binding
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        onEvent="click"
                        [exec]="rec_status === 'playing' ? 'pause' : 'start'"
                    >
                        <icon aria-hidden="true">{{
                            rec_status === 'playing' ? 'pause' : 'play_arrow'
                        }}</icon>
                    </button>
                </div>
                <div class="flex h-12 w-32 flex-col p-2">
                    <div
                        class="rounded-sm p-2 text-center uppercase transition-colors duration-(--motion-fast)"
                        [pulseOnChange]="rec_status"
                        [class.bg-error]="rec_status === 'playing'"
                        [class.text-error-content]="rec_status === 'playing'"
                        [class.bg-warning]="rec_status === 'paused'"
                        [class.text-warning-content]="rec_status === 'paused'"
                        [class.bg-base-300]="rec_status === 'stopped'"
                    >
                        {{
                            (rec_status === 'playing'
                                ? 'APP.CONTROL.STATE_RECORDING'
                                : rec_status === 'paused'
                                  ? 'APP.CONTROL.STATE_PAUSED'
                                  : 'APP.CONTROL.STATE_IDLE'
                            ) | translate
                        }}
                    </div>
                </div>
                <div class="h-12 p-2">
                    <label>{{ 'APP.CONTROL.REMAINING' | translate }}</label>
                    <div class="">{{ rec_remaining | mediaDuration }}</div>
                </div>
                <div class="h-12 p-2">
                    <label>{{
                        'APP.CONTROL.NEXT_RECORDING' | translate
                    }}</label>
                    <div class="">{{ rec_next | mediaDuration }}</div>
                </div>
            </div>
        }
        <div class="flex-1"></div>
        @if (has_master_audio() !== false) {
            <control-volume
                class="text-base-content w-full px-4 py-2 sm:w-lg sm:max-w-[50%]"
            />
        }
    `, imports: [
      BindingDirective,
      PulseOnChangeDirective,
      VolumeControlComponent,
      IconComponent,
      MediaDurationPipe,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;8c9baf9ff52f2e1947164b6f4c7220646f021b358208269c247a310a52fd5d21;/home/runner/work/user-interfaces/user-interfaces/apps/control/src/app/status-bar.component.ts */\n:host {\n  display: flex;\n  align-items: center;\n  height: 3.5rem;\n  overflow: hidden;\n}\n@media not (min-width: 40rem), not (min-height: 30rem) {\n  :host {\n    flex-wrap: wrap;\n    height: auto;\n    min-height: 3.5rem;\n  }\n}\n/*# sourceMappingURL=status-bar.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ControlStatusBarComponent, { className: "ControlStatusBarComponent", filePath: "apps/control/src/app/status-bar.component.ts", lineNumber: 167 });
})();

export {
  ControlStatusBarComponent
};
//# debugId=9600209e-e27e-55b8-ae92-55c3f50d8057
//# sourceMappingURL=chunk-MLDTYH3M.js.map
