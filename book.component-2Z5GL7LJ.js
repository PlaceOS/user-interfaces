import {
  VirtualConciergeButtonComponent
} from "./chunk-6UC3O6VK.js";
import {
  FooterMenuComponent,
  TopbarComponent
} from "./chunk-GY25R2AG.js";
import "./chunk-3SAXMOCK.js";
import "./chunk-3TYNQWS5.js";
import "./chunk-VTFD5WIX.js";
import "./chunk-VXNGK5HC.js";
import "./chunk-EDAONVPJ.js";
import "./chunk-CPBUDYU7.js";
import "./chunk-DQTHW53B.js";
import "./chunk-WND747QR.js";
import "./chunk-65NPZ5IY.js";
import "./chunk-HMRYAK5V.js";
import "./chunk-6YP4PGHX.js";
import {
  EventFormService
} from "./chunk-KSQ3TMCC.js";
import "./chunk-ZVPMNVTK.js";
import "./chunk-7DNFJEGM.js";
import {
  BookingFormService
} from "./chunk-BWGZCDKV.js";
import "./chunk-7E6HI2SH.js";
import "./chunk-7LJINGC4.js";
import "./chunk-CZJSLDYQ.js";
import "./chunk-MI3LN6QR.js";
import "./chunk-4YQ6RBS4.js";
import "./chunk-EBH45M35.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-3XURTBTD.js";
import "./chunk-IW4JMWCQ.js";
import "./chunk-TQUX4RW7.js";
import "./chunk-DWCIQIE5.js";
import "./chunk-XHW5PF4S.js";
import "./chunk-6QWEV37P.js";
import "./chunk-OCFGTODD.js";
import "./chunk-WM734DXH.js";
import "./chunk-ZV7TZHPY.js";
import "./chunk-UVIAY6XA.js";
import "./chunk-A2OXQWF6.js";
import "./chunk-B2CDTQMA.js";
import "./chunk-YRZDBVH7.js";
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
//# debugId=7e342f61-d455-5d73-a865-99eca75cd7c7
//# sourceMappingURL=book.component-2Z5GL7LJ.js.map
