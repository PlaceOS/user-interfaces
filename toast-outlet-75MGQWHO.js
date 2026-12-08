import "./chunk-Q5KTAGFY.js";
import {
  Dialog
} from "./chunk-A7DEXZRJ.js";
import {
  ComponentPortal,
  Overlay
} from "./chunk-G4QACQ2K.js";
import "./chunk-G2T575QK.js";
import "./chunk-XM5JBBK4.js";
import {
  LiveAnnouncer
} from "./chunk-S7LYD3GQ.js";
import "./chunk-GLDGJMRT.js";
import {
  IconComponent
} from "./chunk-PWV57TUC.js";
import "./chunk-Q36QX6U3.js";
import {
  dismissToast,
  toasts
} from "./chunk-VAJ4JT3C.js";
import {
  Component,
  DestroyRef,
  effect,
  setClassMetadata,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵanimateLeave,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-D4LE3FS5.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/controls/toast-outlet.ts
var _forTrack0 = ($index, $item) => $item.id;
function ToastStackComponent_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function ToastStackComponent_For_1_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const toast_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.act(toast_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const toast_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", toast_r2.action, " ");
  }
}
function ToastStackComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275animateLeave("toast-leave");
    \u0275\u0275animateEnter("toast-enter");
    \u0275\u0275elementStart(1, "div")(2, "div", 1)(3, "div", 2);
    \u0275\u0275element(4, "icon", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ToastStackComponent_For_1_Conditional_7_Template, 2, 1, "button", 5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const toast_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classMap(toast_r2.type);
    \u0275\u0275advance(2);
    \u0275\u0275property("icon", ctx_r2.iconFor(toast_r2.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(toast_r2.message);
    \u0275\u0275advance();
    \u0275\u0275conditional(toast_r2.action ? 7 : -1);
  }
}
var TOAST_ICONS = {
  success: { type: "icon", content: "done" },
  info: { type: "icon", content: "info" },
  error: { type: "icon", content: "error" },
  warn: { type: "icon", content: "warning" },
  warning: { type: "icon", content: "warning" },
  pending: { type: "icon", content: "pending" }
};
var ToastStackComponent = class _ToastStackComponent {
  constructor() {
    this.list = toasts;
  }
  /** Icon to show at the start of a toast of the given type */
  iconFor(type) {
    return TOAST_ICONS[type] ?? TOAST_ICONS["info"];
  }
  act(toast) {
    toast.on_action();
    dismissToast(toast.id);
  }
  static {
    this.\u0275fac = function ToastStackComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ToastStackComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastStackComponent, selectors: [["app-toast-stack"]], hostAttrs: [1, "toast-stack"], decls: 2, vars: 0, consts: [[1, "toast-slot"], [1, "toast"], [1, "toast-icon"], [3, "icon"], [1, "toast-message"], ["type", "button"], ["type", "button", 3, "click"]], template: function ToastStackComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275repeaterCreate(0, ToastStackComponent_For_1_Template, 8, 5, "div", 0, _forTrack0);
      }
      if (rf & 2) {
        \u0275\u0275repeater(ctx.list());
      }
    }, dependencies: [IconComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastStackComponent, [{
    type: Component,
    args: [{
      selector: "app-toast-stack",
      template: `
        @for (toast of list(); track toast.id) {
            <!-- The slot grows and shrinks, so the other toasts slide -->
            <div
                class="toast-slot"
                animate.enter="toast-enter"
                animate.leave="toast-leave"
            >
                <div>
                    <div class="toast" [class]="toast.type">
                        <div class="toast-icon">
                            <icon [icon]="iconFor(toast.type)" />
                        </div>
                        <span class="toast-message">{{ toast.message }}</span>
                        @if (toast.action) {
                            <button type="button" (click)="act(toast)">
                                {{ toast.action }}
                            </button>
                        }
                    </div>
                </div>
            </div>
        }
    `,
      host: { class: "toast-stack" },
      imports: [IconComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastStackComponent, { className: "ToastStackComponent", filePath: "libs/components/src/lib/controls/toast-outlet.ts", lineNumber: 56 });
})();
function attachToastOutlet(injector) {
  const overlay = injector.get(Overlay);
  const announcer = injector.get(LiveAnnouncer);
  const overlay_ref = overlay.create({
    positionStrategy: overlay.position().global().centerHorizontally().bottom("0"),
    panelClass: "toast-pane"
  });
  const portal = new ComponentPortal(ToastStackComponent, null, injector);
  const raise = () => {
    const host = overlay_ref.hostElement;
    if (!overlay_ref.hasAttached() || !host.nextElementSibling)
      return;
    host.parentElement?.appendChild(host);
    if (host.hasAttribute("popover"))
      host.showPopover();
  };
  const dialog_opened = injector.get(Dialog).afterOpened.subscribe(raise);
  let last_id = -1;
  const watcher = effect(() => {
    const list = toasts();
    const newest = list[list.length - 1];
    if (!newest || newest.id <= last_id)
      return;
    last_id = newest.id;
    if (overlay_ref.hasAttached())
      raise();
    else
      overlay_ref.attach(portal);
    untracked(() => announcer.announce(newest.message, newest.type === "error" ? "assertive" : "polite"));
  }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "watcher" } : (
    /* istanbul ignore next */
    {}
  )), { injector }));
  injector.get(DestroyRef).onDestroy(() => {
    watcher.destroy();
    dialog_opened.unsubscribe();
    overlay_ref.dispose();
  });
}
export {
  ToastStackComponent,
  attachToastOutlet
};
//# debugId=55f6b0cd-c0da-53e7-8964-f6d949b254da
//# sourceMappingURL=toast-outlet-75MGQWHO.js.map
