import {
  Component,
  DomSanitizer,
  Input,
  Pipe,
  SecurityContext,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-J5J7JRBD.js";

// libs/common/src/lib/notifications.ts
var MAX_TOASTS = 3;
var TOAST_DURATION_MS = 5e3;
var next_id = 0;
var _logging = true;
var _filter = null;
var _toasts = signal(
  [],
  ...ngDevMode ? [{ debugName: "_toasts" }] : (
    /* istanbul ignore next */
    []
  )
);
var _timers = /* @__PURE__ */ new Map();
var toasts = _toasts.asReadonly();
function dismissToast(id) {
  clearTimeout(_timers.get(id));
  _timers.delete(id);
  _toasts.update((list) => list.filter((toast) => toast.id !== id));
}
function notify(type, message, action = "OK", on_action, config = {}) {
  if (_filter && !_filter(type, message)) {
    _logging && console.debug(`Suppressed ${type}: ${message}`);
    return;
  }
  const id = next_id++;
  const toast = {
    id,
    type,
    message,
    action: action || "",
    on_action: on_action || (() => dismissToast(id))
  };
  const list = [..._toasts(), toast];
  for (const old of list.slice(0, -MAX_TOASTS))
    dismissToast(old.id);
  _toasts.update((current) => [...current, toast]);
  const duration = config.duration ?? TOAST_DURATION_MS;
  if (duration > 0) {
    _timers.set(id, setTimeout(() => dismissToast(id), duration));
  }
}
function notifySuccess(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  if (typeof msg !== "string")
    msg = "Success";
  notify("success", msg, action, on_action, config);
}
function notifyError(msg, action, on_action, config = {}) {
  if (typeof msg !== "string") {
    const value = msg;
    const text = [value?.error, value?.message].find((_) => typeof _ === "string" && _.length > 0);
    msg = text || "An error occurred";
  }
  _logging && console.debug(msg);
  notify("error", msg, action, on_action, config);
}
function notifyWarn(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  notify("warn", msg, action, on_action, config);
}
function notifyInfo(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  notify("info", msg, action, on_action, config);
}

// libs/components/src/lib/safe.pipe.ts
var SafePipe = class _SafePipe {
  constructor() {
    this.sanitizer = inject(DomSanitizer);
  }
  /**
   * Marks the string as trusted, so it can be injected into a template.
   * A `url` or `resource` that runs script, such as `javascript:`, is not
   * trusted. It becomes `null` for `url` and an empty URL for `resource`.
   * The type has no default, so each `html` use is explicit. Never pass
   * user content as `html`. Bind it to `[innerHTML]` without this pipe,
   * so Angular sanitises it.
   * @param value String to trust
   * @param type Type of value to trust. `resource`, `url`, `style` or `html`
   */
  transform(value, type) {
    switch (type) {
      case "resource":
        return this.sanitizer.bypassSecurityTrustResourceUrl(this._isSafeUrl(value) ? value : "");
      case "url":
        return this._isSafeUrl(value) ? this.sanitizer.bypassSecurityTrustUrl(value) : null;
      case "style":
        return this.sanitizer.bypassSecurityTrustStyle(value);
      case "html":
        return this.sanitizer.bypassSecurityTrustHtml(value);
    }
  }
  /** True when Angular's URL check leaves the URL as is */
  _isSafeUrl(url) {
    return this.sanitizer.sanitize(SecurityContext.URL, url) === url;
  }
  static {
    this.\u0275fac = function SafePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SafePipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "safe", type: _SafePipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SafePipe, [{
    type: Pipe,
    args: [{
      name: "safe"
    }]
  }], null, null);
})();

// libs/components/src/lib/icon.component.ts
var _c0 = ["*"];
function IconComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "i");
    \u0275\u0275text(1);
    \u0275\u0275projection(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r0.class_ref());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.icon()?.content, " ");
  }
}
function IconComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "img", 2);
    \u0275\u0275pipe(1, "safe");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("src", \u0275\u0275pipeBind2(1, 1, ctx_r0.icon().src, "resource"), \u0275\u0275sanitizeUrl);
  }
}
var CLASS_MAP = {
  rounded: "material-symbols-rounded",
  outlined: "material-symbols-outlined",
  sharp: "material-symbols-sharp"
};
var IconComponent = class _IconComponent {
  constructor() {
    this.className = input(
      "material-symbols-rounded",
      ...ngDevMode ? [{ debugName: "className" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.icon = input(
      void 0,
      ...ngDevMode ? [{ debugName: "icon" }] : (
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
    this.class_ref = computed(
      () => CLASS_MAP[this.icon()?.class] || CLASS_MAP[this.className()] || this.className(),
      ...ngDevMode ? [{ debugName: "class_ref" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function IconComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IconComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _IconComponent, selectors: [["icon"], ["i", "icon", ""]], hostVars: 3, hostBindings: function IconComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-hidden", ctx.label() ? null : "true")("role", ctx.label() ? "img" : null)("aria-label", ctx.label() || null);
      }
    }, inputs: { className: [1, "className"], icon: [1, "icon"], label: [1, "label"] }, ngContentSelectors: _c0, decls: 3, vars: 2, consts: [[1, "flex", "h-[1.25em]", "max-h-[1.25em]", "w-[1.25em]", "max-w-[1.25em]", "items-center", "justify-center", "overflow-hidden"], [3, "class"], ["alt", "", 1, "h-[1em]", "w-[1em]", 3, "src"]], template: function IconComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, IconComponent_Conditional_1_Template, 3, 3, "i", 1);
        \u0275\u0275conditionalCreate(2, IconComponent_Conditional_2_Template, 2, 4, "img", 2);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.icon() || ctx.icon().type !== "img" ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.icon() && ctx.icon().type === "img" ? 2 : -1);
      }
    }, dependencies: [SafePipe], styles: ["\ni[_ngcontent-%COMP%] {\n  font-size: 1em;\n}\n/*# sourceMappingURL=icon.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IconComponent, [{
    type: Component,
    args: [{ selector: "icon,i[icon]", host: {
      "[attr.aria-hidden]": 'label() ? null : "true"',
      "[attr.role]": 'label() ? "img" : null',
      "[attr.aria-label]": "label() || null"
    }, template: `
        <div
            class="flex h-[1.25em] max-h-[1.25em] w-[1.25em] max-w-[1.25em] items-center justify-center overflow-hidden"
        >
            @if (!icon() || icon().type !== 'img') {
                <i [class]="class_ref()">
                    {{ icon()?.content }}
                    <ng-content></ng-content>
                </i>
            }
            @if (icon() && icon().type === 'img') {
                <img
                    class="h-[1em] w-[1em]"
                    alt=""
                    [src]="icon().src | safe: 'resource'"
                />
            }
        </div>
    `, imports: [SafePipe], styles: ["/* angular:styles/component:css;9dcb326dcc2b3d8b68e7d89ef488eb28abc701fb0e2ab3f372b27f7bf732088c;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/icon.component.ts */\ni {\n  font-size: 1em;\n}\n/*# sourceMappingURL=icon.component.css.map */\n"] }]
  }], null, { className: [{ type: Input, args: [{ isSignal: true, alias: "className", required: false }] }], icon: [{ type: Input, args: [{ isSignal: true, alias: "icon", required: false }] }], label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(IconComponent, { className: "IconComponent", filePath: "libs/components/src/lib/icon.component.ts", lineNumber: 52 });
})();

export {
  toasts,
  dismissToast,
  notifySuccess,
  notifyError,
  notifyWarn,
  notifyInfo,
  SafePipe,
  IconComponent
};
//# debugId=b4099765-04ef-5941-9f8f-b6501ad5a201
//# sourceMappingURL=chunk-HJ5H3TNN.js.map
