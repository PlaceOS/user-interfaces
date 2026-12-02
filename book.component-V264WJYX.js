import {
  VirtualConciergeButtonComponent
} from "./chunk-OTKCSUEU.js";
import {
  FooterMenuComponent,
  TopbarComponent
} from "./chunk-S5I327U2.js";
import "./chunk-76WWFM3A.js";
import "./chunk-2BJZUZXS.js";
import "./chunk-PSBVXSUY.js";
import {
  BookingFormService
} from "./chunk-XSTZANEJ.js";
import "./chunk-MCQMETAQ.js";
import "./chunk-JPKCUMAV.js";
import "./chunk-DQTHW53B.js";
import "./chunk-P7PZCGUX.js";
import "./chunk-YF42TFXT.js";
import "./chunk-DED2BLAZ.js";
import {
  EventFormService
} from "./chunk-XXMAYUSN.js";
import "./chunk-7MVFDQF3.js";
import "./chunk-TCW5RZUM.js";
import "./chunk-EBH45M35.js";
import "./chunk-DAWB2P2L.js";
import "./chunk-3XURTBTD.js";
import "./chunk-TVDVTXO6.js";
import "./chunk-7DNFJEGM.js";
import "./chunk-XKLET5UH.js";
import "./chunk-DWCIQIE5.js";
import "./chunk-BIQLTGGV.js";
import "./chunk-6QWEV37P.js";
import "./chunk-OCFGTODD.js";
import "./chunk-MI3LN6QR.js";
import "./chunk-GGBVG5WL.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-IW4JMWCQ.js";
import "./chunk-TQUX4RW7.js";
import "./chunk-A2OXQWF6.js";
import "./chunk-WM734DXH.js";
import "./chunk-EZ7CJKJZ.js";
import "./chunk-DB6PRS5B.js";
import "./chunk-B2CDTQMA.js";
import "./chunk-5IEOQCCI.js";
import {
  RouterModule,
  RouterOutlet
} from "./chunk-4YY5GWUA.js";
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
} from "./chunk-NZQEE6TC.js";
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
//# debugId=a838733b-a974-5df5-8497-e91cdba74c6e
//# sourceMappingURL=book.component-V264WJYX.js.map
