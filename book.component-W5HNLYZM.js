import {
  VirtualConciergeButtonComponent
} from "./chunk-5H5SXBTO.js";
import {
  FooterMenuComponent,
  TopbarComponent
} from "./chunk-ISCDGDY4.js";
import "./chunk-OCHBEZVN.js";
import "./chunk-POJW46FM.js";
import "./chunk-FCU3A2EG.js";
import "./chunk-DQTHW53B.js";
import "./chunk-NCDS2255.js";
import {
  BookingFormService
} from "./chunk-5CFFAPHE.js";
import "./chunk-5HDD2R3B.js";
import "./chunk-PBERUGTZ.js";
import "./chunk-Y3OVKIHX.js";
import {
  EventFormService
} from "./chunk-72QJXDNZ.js";
import "./chunk-I6SLNQJX.js";
import "./chunk-WQ5J32XL.js";
import "./chunk-PMKFXG7U.js";
import "./chunk-S5JAFZYZ.js";
import "./chunk-XVMAJR7P.js";
import "./chunk-HH55LTO7.js";
import "./chunk-DWCIQIE5.js";
import "./chunk-564B6TWJ.js";
import "./chunk-DANCENPS.js";
import "./chunk-ZMPKRKVT.js";
import "./chunk-2VFSCRFJ.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-CJUZRNDK.js";
import "./chunk-GBNN3BLG.js";
import "./chunk-2FK2HKE7.js";
import "./chunk-BZH26VLA.js";
import "./chunk-ZQ6EOFK7.js";
import "./chunk-JJ7C52QO.js";
import "./chunk-GSE6D365.js";
import "./chunk-ILZ2II6U.js";
import "./chunk-VRYUQ4CR.js";
import "./chunk-O2T62OYL.js";
import {
  RouterModule,
  RouterOutlet
} from "./chunk-FJXPZUYT.js";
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
//# debugId=a232ab7a-50e0-5f3c-a083-4a34cfc086ec
//# sourceMappingURL=book.component-W5HNLYZM.js.map
