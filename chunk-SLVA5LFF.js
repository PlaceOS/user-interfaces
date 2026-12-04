import {
  DialogCloseDirective,
  DialogTitleDirective,
  SpinnerComponent
} from "./chunk-LUFGCENX.js";
import {
  DIALOG_DATA
} from "./chunk-3XURTBTD.js";
import {
  TranslatePipe
} from "./chunk-2ZXDXG5U.js";
import {
  IconComponent,
  SafePipe
} from "./chunk-A2OXQWF6.js";
import {
  Component,
  DestroyRef,
  Input,
  ViewChild,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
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
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-NZQEE6TC.js";

// libs/components/src/lib/controls/inline-note.component.ts
var _c0 = ["*"];
var NOTE_STYLES = {
  info: {
    box: "border-info bg-info/10",
    panel: "bg-info text-info-content",
    icon: "info"
  },
  warning: {
    box: "border-warning bg-warning/10",
    panel: "bg-warning text-warning-content",
    icon: "warning"
  },
  error: {
    box: "border-error bg-error/10",
    panel: "bg-error text-error-content",
    icon: "error"
  }
};
var InlineNoteComponent = class _InlineNoteComponent {
  constructor() {
    this.type = input(
      "info",
      ...ngDevMode ? [{ debugName: "type" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.icon = input(
      "",
      ...ngDevMode ? [{ debugName: "icon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.style = computed(
      () => NOTE_STYLES[this.type()],
      ...ngDevMode ? [{ debugName: "style" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function InlineNoteComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InlineNoteComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InlineNoteComponent, selectors: [["app-inline-note"]], hostAttrs: [1, "block"], inputs: { type: [1, "type"], icon: [1, "icon"] }, ngContentSelectors: _c0, decls: 6, vars: 5, consts: [[1, "flex", "overflow-hidden", "rounded-lg", "border"], [1, "flex", "w-14", "shrink-0", "items-center", "justify-center", "text-2xl"], [1, "text-base-content", "flex-1", "px-4", "py-3", "text-sm"]], template: function InlineNoteComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "icon");
        \u0275\u0275text(3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275projection(5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.style().box);
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.style().panel);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.icon() || ctx.style().icon);
      }
    }, dependencies: [IconComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InlineNoteComponent, [{
    type: Component,
    args: [{
      selector: "app-inline-note",
      template: `
        <div
            class="flex overflow-hidden rounded-lg border"
            [class]="style().box"
        >
            <div
                class="flex w-14 shrink-0 items-center justify-center text-2xl"
                [class]="style().panel"
            >
                <icon>{{ icon() || style().icon }}</icon>
            </div>
            <div class="text-base-content flex-1 px-4 py-3 text-sm">
                <ng-content />
            </div>
        </div>
    `,
      host: { class: "block" },
      imports: [IconComponent]
    }]
  }], null, { type: [{ type: Input, args: [{ isSignal: true, alias: "type", required: false }] }], icon: [{ type: Input, args: [{ isSignal: true, alias: "icon", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InlineNoteComponent, { className: "InlineNoteComponent", filePath: "libs/components/src/lib/controls/inline-note.component.ts", lineNumber: 54 });
})();

// libs/components/src/lib/fullscreen-embed.component.ts
var _c02 = ["frame"];
function FullscreenEmbedComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header", 2)(1, "button", 7);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2", 8);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 9);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function FullscreenEmbedComponent_Conditional_1_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.retry());
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "refresh");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 3, "COMMON.CLOSE"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.title, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 5, "COMMON.RELOAD"));
  }
}
function FullscreenEmbedComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function FullscreenEmbedComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-inline-note", 10)(1, "div", 12)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 13);
    \u0275\u0275listener("click", function FullscreenEmbedComponent_Conditional_8_Conditional_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.retry());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "COMMON.EMBED_SLOW"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "COMMON.RETRY"), " ");
  }
}
function FullscreenEmbedComponent_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 11);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 40)("label", \u0275\u0275pipeBind1(1, 2, "COMMON.LOADING"));
  }
}
function FullscreenEmbedComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275conditionalCreate(1, FullscreenEmbedComponent_Conditional_8_Conditional_1_Template, 8, 6, "app-inline-note", 10)(2, FullscreenEmbedComponent_Conditional_8_Conditional_2_Template, 2, 4, "app-spinner", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.slow() ? 1 : 2);
  }
}
var EMBED_SLOW_MS = 2e4;
var FullscreenEmbedComponent = class _FullscreenEmbedComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._frame = viewChild(
      "frame",
      ...ngDevMode ? [{ debugName: "_frame" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._slow_timer = 0;
    this.embed_url = typeof this._data === "string" ? this._data : this._data?.url || "";
    this.title = typeof this._data === "string" ? "" : this._data?.title || "";
    this.loaded = signal(
      false,
      ...ngDevMode ? [{ debugName: "loaded" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.slow = signal(
      false,
      ...ngDevMode ? [{ debugName: "slow" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._waitForLoad();
    inject(DestroyRef).onDestroy(() => clearTimeout(this._slow_timer));
  }
  /**
   * Load handler of the frame. WebKit also fires it for the empty page that
   * a new frame starts with, so that load does not hide the spinner. The
   * location of a page on another site can't be read, which means it loaded.
   */
  onLoad(frame) {
    try {
      if (frame.contentWindow?.location.href === "about:blank")
        return;
    } catch {
    }
    clearTimeout(this._slow_timer);
    this.loaded.set(true);
    this.slow.set(false);
  }
  /** Loads the page again */
  retry() {
    const frame = this._frame()?.nativeElement;
    if (!frame)
      return;
    this._waitForLoad();
    frame.src = frame.src;
  }
  _waitForLoad() {
    clearTimeout(this._slow_timer);
    this.loaded.set(false);
    this.slow.set(false);
    this._slow_timer = window.setTimeout(() => this.slow.set(true), EMBED_SLOW_MS);
  }
  static {
    this.\u0275fac = function FullscreenEmbedComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FullscreenEmbedComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FullscreenEmbedComponent, selectors: [["fullscreen-embed"]], viewQuery: function FullscreenEmbedComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._frame, _c02, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 9, vars: 9, consts: [["frame", ""], [1, "bg-base-200", "relative", "flex", "h-dvh", "w-screen", "flex-col"], [1, "border-base-300", "bg-base-100", "flex", "min-h-14", "shrink-0", "items-center", "gap-2", "border-b", "pt-[env(safe-area-inset-top)]", "pr-[calc(env(safe-area-inset-right)+0.5rem)]", "pl-[calc(env(safe-area-inset-left)+0.5rem)]"], ["icon", "", "ripple", "", "appDialogClose", "", 1, "border-base-300", "bg-base-100", "absolute", "top-[calc(env(safe-area-inset-top)+0.5rem)]", "left-[calc(env(safe-area-inset-left)+0.5rem)]", "z-10", "rounded", "border"], [1, "relative", "min-h-0", "flex-1"], [1, "h-full", "w-full", 3, "load", "title", "src"], [1, "bg-base-200", "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center", "gap-4", "p-4"], ["icon", "", "ripple", "", "appDialogClose", ""], ["appDialogTitle", "", 1, "min-w-0", "flex-1", "truncate", "text-lg"], ["icon", "", "ripple", "", 3, "click"], ["type", "warning", 1, "max-w-md"], [3, "diameter", "label"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], ["btn", "", "ripple", "", 3, "click"]], template: function FullscreenEmbedComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275conditionalCreate(1, FullscreenEmbedComponent_Conditional_1_Template, 11, 7, "header", 2)(2, FullscreenEmbedComponent_Conditional_2_Template, 4, 3, "button", 3);
        \u0275\u0275elementStart(3, "div", 4)(4, "iframe", 5, 0);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275pipe(7, "safe");
        \u0275\u0275listener("load", function FullscreenEmbedComponent_Template_iframe_load_4_listener() {
          \u0275\u0275restoreView(_r1);
          const frame_r4 = \u0275\u0275reference(5);
          return \u0275\u0275resetView(ctx.onLoad(frame_r4));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, FullscreenEmbedComponent_Conditional_8_Template, 3, 1, "div", 6);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.title ? 1 : 2);
        \u0275\u0275advance(3);
        \u0275\u0275property("title", ctx.title || \u0275\u0275pipeBind1(6, 4, "APP.WORKPLACE.EMBED_TITLE"))("src", \u0275\u0275pipeBind2(7, 6, ctx.embed_url, "resource"), \u0275\u0275sanitizeResourceUrl);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(!ctx.loaded() ? 8 : -1);
      }
    }, dependencies: [
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      SpinnerComponent,
      InlineNoteComponent,
      SafePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FullscreenEmbedComponent, [{
    type: Component,
    args: [{ selector: "fullscreen-embed", template: `
        <div class="bg-base-200 relative flex h-dvh w-screen flex-col">
            @if (title) {
                <header
                    class="border-base-300 bg-base-100 flex min-h-14 shrink-0 items-center gap-2 border-b pt-[env(safe-area-inset-top)] pr-[calc(env(safe-area-inset-right)+0.5rem)] pl-[calc(env(safe-area-inset-left)+0.5rem)]"
                >
                    <button
                        icon
                        ripple
                        appDialogClose
                        [attr.aria-label]="'COMMON.CLOSE' | translate"
                    >
                        <icon>close</icon>
                    </button>
                    <h2 appDialogTitle class="min-w-0 flex-1 truncate text-lg">
                        {{ title }}
                    </h2>
                    <!-- A frame also loads for an error page, so reload stays here -->
                    <button
                        icon
                        ripple
                        [attr.aria-label]="'COMMON.RELOAD' | translate"
                        (click)="retry()"
                    >
                        <icon>refresh</icon>
                    </button>
                </header>
            } @else {
                <button
                    icon
                    ripple
                    appDialogClose
                    class="border-base-300 bg-base-100 absolute top-[calc(env(safe-area-inset-top)+0.5rem)] left-[calc(env(safe-area-inset-left)+0.5rem)] z-10 rounded border"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
            <div class="relative min-h-0 flex-1">
                <iframe
                    #frame
                    class="h-full w-full"
                    [title]="title || ('APP.WORKPLACE.EMBED_TITLE' | translate)"
                    [src]="embed_url | safe: 'resource'"
                    (load)="onLoad(frame)"
                ></iframe>
                @if (!loaded()) {
                    <div
                        class="bg-base-200 absolute inset-0 flex flex-col items-center justify-center gap-4 p-4"
                    >
                        @if (slow()) {
                            <app-inline-note type="warning" class="max-w-md">
                                <div
                                    class="flex flex-wrap items-center justify-between gap-2"
                                >
                                    <span>{{
                                        'COMMON.EMBED_SLOW' | translate
                                    }}</span>
                                    <button btn ripple (click)="retry()">
                                        {{ 'COMMON.RETRY' | translate }}
                                    </button>
                                </div>
                            </app-inline-note>
                        } @else {
                            <app-spinner
                                [diameter]="40"
                                [label]="'COMMON.LOADING' | translate"
                            />
                        }
                    </div>
                }
            </div>
        </div>
    `, imports: [
      IconComponent,
      SafePipe,
      TranslatePipe,
      DialogCloseDirective,
      DialogTitleDirective,
      SpinnerComponent,
      InlineNoteComponent
    ] }]
  }], () => [], { _frame: [{ type: ViewChild, args: ["frame", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FullscreenEmbedComponent, { className: "FullscreenEmbedComponent", filePath: "libs/components/src/lib/fullscreen-embed.component.ts", lineNumber: 121 });
})();

export {
  FullscreenEmbedComponent
};
//# debugId=9e7552cb-bf50-581e-9b37-eaf77861ae20
//# sourceMappingURL=chunk-SLVA5LFF.js.map
