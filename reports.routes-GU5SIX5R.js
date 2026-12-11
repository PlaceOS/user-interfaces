import {
  ApplicationSidebarComponent
} from "./chunk-VPTUHEQU.js";
import "./chunk-PU6V7Y6O.js";
import "./chunk-5M5YCN6H.js";
import "./chunk-RE62HJ7Q.js";
import "./chunk-2HHQDMVI.js";
import "./chunk-HP6ZWHG4.js";
import "./chunk-VDC7LCWG.js";
import "./chunk-Q4ZNX7RG.js";
import "./chunk-IYTMBHEG.js";
import "./chunk-467GCFT6.js";
import "./chunk-INAOQ6DB.js";
import "./chunk-5TFBK6RO.js";
import "./chunk-CMY5CI4E.js";
import "./chunk-WEBZDLP2.js";
import "./chunk-BRNN3A34.js";
import "./chunk-GIHID2XY.js";
import "./chunk-XNMYMCO5.js";
import "./chunk-EKBVF44Y.js";
import "./chunk-DP7XNZHD.js";
import "./chunk-GTFL6VP5.js";
import "./chunk-WWUH2QOJ.js";
import "./chunk-4VQ5S3SC.js";
import "./chunk-DWCIQIE5.js";
import "./chunk-VVI5VARX.js";
import "./chunk-YRIFQADD.js";
import "./chunk-MGUL37CD.js";
import "./chunk-PWOFARTP.js";
import "./chunk-OXPYBXRQ.js";
import "./chunk-JRANQWHP.js";
import "./chunk-RH7UEB5Q.js";
import "./chunk-2WIM6TUU.js";
import "./chunk-XZHWZ5AD.js";
import "./chunk-W75DQ2VM.js";
import "./chunk-JQZITA7V.js";
import "./chunk-WPR2YM2T.js";
import "./chunk-YGTZBFG7.js";
import "./chunk-AZOBHBFL.js";
import "./chunk-YRZDBVH7.js";
import {
  RouterModule,
  RouterOutlet
} from "./chunk-7A6ZF5LY.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart
} from "./chunk-DADP5DOX.js";
import "./chunk-RQBZITXC.js";

// apps/concierge/src/app/reports/reports.component.ts
var ReportsComponent = class _ReportsComponent {
  static {
    this.\u0275fac = function ReportsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportsComponent, selectors: [["", "app-new-reports", ""]], decls: 4, vars: 0, consts: [[1, "flex", "h-px", "flex-1"], [1, "screen-only"], [1, "relative", "flex", "h-full", "w-1/2", "flex-1", "flex-col"]], template: function ReportsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-sidebar", 1);
        \u0275\u0275elementStart(2, "main", 2);
        \u0275\u0275element(3, "router-outlet");
        \u0275\u0275elementEnd()();
      }
    }, dependencies: [ApplicationSidebarComponent, RouterModule, RouterOutlet], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--%NS%base-100);\n}\nmain[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:not(router-outlet) {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=reports.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportsComponent, [{
    type: Component,
    args: [{ selector: "[app-new-reports]", template: `
        <div class="flex h-px flex-1">
            <app-sidebar class="screen-only"></app-sidebar>
            <main class="relative flex h-full w-1/2 flex-1 flex-col">
                <router-outlet></router-outlet>
            </main>
        </div>
    `, imports: [ApplicationSidebarComponent, RouterModule], styles: ["/* angular:styles/component:css;44e11ff46627a3b2bfefe3a1edd6f5469f436fdf5d9b15ce617acb04266d4e63;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/reports/reports.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--base-100);\n}\nmain > *:not(router-outlet) {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=reports.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportsComponent, { className: "ReportsComponent", filePath: "apps/concierge/src/app/reports/reports.component.ts", lineNumber: 35 });
})();

// apps/concierge/src/app/reports/reports.routes.ts
var children = [
  { path: "", redirectTo: "desks", pathMatch: "full" },
  {
    path: "bookings",
    loadComponent: () => import("./report-spaces.component-WDV2MOET.js").then((m) => m.ReportSpacesComponent),
    title: "Booking Reports"
  },
  {
    path: "attendance",
    loadComponent: () => import("./site-attendance-report.component-W5BZC66L.js").then((m) => m.SiteAttendanceReportComponent),
    title: "Attendance Reports"
  },
  {
    path: "desks",
    loadComponent: () => import("./report-desks.component-5HGO6WVF.js").then((m) => m.ReportDesksComponent),
    title: "Desk Reports"
  },
  {
    path: "parking",
    loadComponent: () => import("./parking-report.component-E5V2JAGB.js").then((m) => m.ParkingReportComponent),
    title: "Parking Reports"
  },
  {
    path: "lockers",
    loadComponent: () => import("./lockers-report.component-B4RA4FBA.js").then((m) => m.LockersReportComponent),
    title: "Locker Reports"
  },
  {
    path: "catering",
    loadComponent: () => import("./catering-report.component-I3GQMSUO.js").then((m) => m.CateringReportComponent),
    title: "Catering Reports"
  },
  {
    path: "contact-tracing",
    loadComponent: () => import("./contact-tracing-report.component-L5OW3V3W.js").then((m) => m.ContactTracingReportComponent),
    title: "Contact Tracing Reports"
  },
  {
    path: "assets",
    loadComponent: () => import("./assets-report.component-5ITNPXTY.js").then((m) => m.AssetsReportComponent),
    title: "Asset Reports"
  },
  {
    path: "visitors",
    loadComponent: () => import("./visitors-report.component-UH6IDZFG.js").then((m) => m.VisitorsReportComponent),
    title: "Visitor Reports"
  },
  {
    path: "user",
    loadComponent: () => import("./user-report.component-23V7RVKZ.js").then((m) => m.UserReportComponent),
    title: "User Booking Reports"
  },
  {
    path: ":id",
    loadComponent: () => import("./custom-report.component-KZXTB3LM.js").then((m) => m.CustomReportComponent),
    title: "Reports"
  },
  { path: "**", redirectTo: "desks", pathMatch: "full" }
];
var ROUTES = [
  { path: "", component: ReportsComponent, children }
];
export {
  ROUTES
};
//# debugId=386f9d4a-6edd-5aa0-ad0e-6fb395b0b979
//# sourceMappingURL=reports.routes-GU5SIX5R.js.map
