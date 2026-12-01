import {
  VirtualConciergeButtonComponent
} from "./chunk-NTWX4FKI.js";
import {
  FooterMenuComponent,
  TopbarComponent
} from "./chunk-YQNFRVUN.js";
import "./chunk-B5K6IN73.js";
import "./chunk-MHO7DN2W.js";
import "./chunk-GDBVK2MD.js";
import "./chunk-Q4MOBINR.js";
import "./chunk-DQTHW53B.js";
import "./chunk-4IINNK2W.js";
import {
  BookingFormService
} from "./chunk-IE3FCXZP.js";
import "./chunk-HAAGSXYR.js";
import "./chunk-5TARXFF3.js";
import "./chunk-V64DINJA.js";
import {
  EventFormService
} from "./chunk-S2SUQR7D.js";
import "./chunk-XOU4T2DE.js";
import "./chunk-LLWKW3EZ.js";
import "./chunk-PMKFXG7U.js";
import "./chunk-YRCCCXG3.js";
import "./chunk-HYW3RE46.js";
import "./chunk-WC2HF3M5.js";
import "./chunk-HH55LTO7.js";
import "./chunk-DWCIQIE5.js";
import "./chunk-2FK2HKE7.js";
import "./chunk-G32BIUCA.js";
import "./chunk-BC5GNI36.js";
import "./chunk-CBJRBFTC.js";
import "./chunk-EY37BRAF.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-FHQ6UDD7.js";
import "./chunk-ZQ6EOFK7.js";
import "./chunk-JJ7C52QO.js";
import "./chunk-GW7XCNXP.js";
import "./chunk-SM5JGPPS.js";
import "./chunk-VRYUQ4CR.js";
import "./chunk-O2T62OYL.js";
import "./chunk-5IEOQCCI.js";
import {
  RouterModule,
  RouterOutlet
} from "./chunk-CZYORRHZ.js";
import {
  Component,
  DestroyRef,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart
} from "./chunk-RFJCPNEX.js";
import "./chunk-RQBZITXC.js";

// apps/workplace/src/app/book/book.component.ts
function BookComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "topbar");
  }
}
function BookComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "footer-menu");
  }
}
var BookComponent = class _BookComponent {
  get hide_nav() {
    return localStorage.getItem("PlaceOS.hide_nav") === "true";
  }
  constructor() {
    const booking_form = inject(BookingFormService);
    const event_form = inject(EventFormService);
    inject(DestroyRef).onDestroy(() => {
      booking_form.releaseNetwork();
      event_form.releaseNetwork();
    });
  }
  static {
    this.\u0275fac = function BookComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BookComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookComponent, selectors: [["placeos-book"]], decls: 6, vars: 2, consts: [[1, "flex", "h-1/2", "flex-1", "flex-col-reverse", "sm:flex-row"], [1, "flex", "h-1/2", "flex-1", "flex-col", "overflow-hidden", "sm:h-auto"]], template: function BookComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, BookComponent_Conditional_0_Template, 1, 0, "topbar");
        \u0275\u0275elementStart(1, "div", 0)(2, "main", 1);
        \u0275\u0275element(3, "router-outlet");
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "virtual-concierge-button");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, BookComponent_Conditional_5_Template, 1, 0, "footer-menu");
      }
      if (rf & 2) {
        \u0275\u0275conditional(!ctx.hide_nav ? 0 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(!ctx.hide_nav ? 5 : -1);
      }
    }, dependencies: [
      RouterModule,
      RouterOutlet,
      FooterMenuComponent,
      TopbarComponent,
      VirtualConciergeButtonComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=book.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookComponent, [{
    type: Component,
    args: [{ selector: "placeos-book", template: `
        @if (!hide_nav) {
            <topbar />
        }
        <div class="flex h-1/2 flex-1 flex-col-reverse sm:flex-row">
            <main class="flex h-1/2 flex-1 flex-col overflow-hidden sm:h-auto">
                <router-outlet></router-outlet>
            </main>
            <virtual-concierge-button />
        </div>
        @if (!hide_nav) {
            <footer-menu />
        }
    `, imports: [
      RouterModule,
      FooterMenuComponent,
      TopbarComponent,
      VirtualConciergeButtonComponent
    ], styles: ["/* angular:styles/component:css;2c590c9e56511a088a1469fe4b227d8190323c208f95620a03712f1a8f5bae8d;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/book/book.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=book.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookComponent, { className: "BookComponent", filePath: "apps/workplace/src/app/book/book.component.ts", lineNumber: 42 });
})();
export {
  BookComponent
};
//# debugId=a722f8ee-6354-5f2a-9790-99d842c8a101
//# sourceMappingURL=book.component-3JETXNSZ.js.map
