import {
  VirtualConciergeButtonComponent
} from "./chunk-STSZXQP7.js";
import {
  FooterMenuComponent,
  TopbarComponent
} from "./chunk-ODCN7722.js";
import "./chunk-EH36XZIJ.js";
import "./chunk-6NCPYPCT.js";
import "./chunk-BH2DWIB5.js";
import "./chunk-RTHI4JMS.js";
import "./chunk-DQTHW53B.js";
import "./chunk-MSMCESMU.js";
import {
  BookingFormService
} from "./chunk-WP7DJIAR.js";
import "./chunk-YHGFU55D.js";
import "./chunk-6BW6CEYM.js";
import "./chunk-A6GUQQVC.js";
import {
  EventFormService
} from "./chunk-7JVCMWIU.js";
import "./chunk-ZWIV24IL.js";
import "./chunk-I2HMYCEB.js";
import "./chunk-PMKFXG7U.js";
import "./chunk-YRCCCXG3.js";
import "./chunk-DAIBLL5D.js";
import "./chunk-FGRRDFJ7.js";
import "./chunk-HH55LTO7.js";
import "./chunk-DWCIQIE5.js";
import "./chunk-2FK2HKE7.js";
import "./chunk-TDKB3N2H.js";
import "./chunk-TVWTFZ2D.js";
import "./chunk-CBJRBFTC.js";
import "./chunk-WVTL7LN4.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-FHQ6UDD7.js";
import "./chunk-ZQ6EOFK7.js";
import "./chunk-JJ7C52QO.js";
import "./chunk-234HD6EN.js";
import "./chunk-7HUVCXCC.js";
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
//# sourceMappingURL=book.component-JUXR4YAQ.js.map
