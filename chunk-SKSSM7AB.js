import {
  FEATURE_MENU_ITEMS,
  NavLayoutService,
  UserControlsSidebarComponent,
  isSearchShortcut,
  navRoutes,
  openSearchPalette,
  searchPaletteOpen
} from "./chunk-5YU4UDHM.js";
import {
  AuthenticatedImageDirective,
  UserAvatarComponent
} from "./chunk-AUFYGYJU.js";
import {
  PaymentsService
} from "./chunk-GVJ2YBGD.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-EBH45M35.js";
import {
  Dialog
} from "./chunk-3XURTBTD.js";
import {
  TranslatePipe
} from "./chunk-OYFPGICZ.js";
import {
  TooltipDirective
} from "./chunk-MI3LN6QR.js";
import {
  Overlay
} from "./chunk-TQUX4RW7.js";
import {
  IconComponent
} from "./chunk-A2OXQWF6.js";
import {
  OrganisationService
} from "./chunk-YX2DNGXU.js";
import {
  AsyncHandler,
  SettingsService,
  settingSignal,
  themedLogo,
  userSignal
} from "./chunk-LAEN4AT3.js";
import {
  i18n
} from "./chunk-2KZLZ2VM.js";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule
} from "./chunk-4YY5GWUA.js";
import {
  Component,
  DestroyRef,
  ElementRef,
  Input,
  NgTemplateOutlet,
  Output,
  ViewChild,
  afterNextRender,
  computed,
  effect,
  forwardRef,
  inject,
  model,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-NZQEE6TC.js";

// apps/workplace/src/app/landing-new/landing-features.ts
function landingFeatures() {
  const feature_list = settingSignal("features", []);
  const feature_groups = settingSignal("feature_groups", {});
  const user = userSignal();
  return computed(() => {
    const groups = user()?.groups || [];
    const limits = feature_groups() || {};
    return (feature_list() || []).filter((name) => !limits[name]?.length || limits[name].some((_) => groups.includes(_)));
  });
}
function availableNowTabs(features, hide_spaces, hide_rooms) {
  const tabs = [];
  if (!hide_spaces && features.includes("desks"))
    tabs.push("desks");
  if (!hide_rooms && features.includes("spaces"))
    tabs.push("rooms");
  if (!hide_spaces && features.includes("lockers"))
    tabs.push("lockers");
  return tabs;
}
var QUICK_LINKS = [
  {
    feature: "desks",
    route: ["/book", "desk"],
    icon: "desk",
    name: "APP.WORKPLACE.QUICK_LINK_DESKS"
  },
  {
    feature: "spaces",
    route: ["/book", "meeting"],
    icon: "meeting_room",
    name: "APP.WORKPLACE.QUICK_LINK_ROOMS"
  },
  {
    feature: "parking",
    route: ["/book", "parking"],
    icon: "directions_car",
    name: "APP.WORKPLACE.QUICK_LINK_PARKING"
  },
  {
    feature: "lockers",
    route: ["/book", "locker"],
    icon: "lock",
    name: "APP.WORKPLACE.QUICK_LINK_LOCKERS"
  }
];
function hasQuickActions(features, show_quick_book, show_quick_links) {
  return show_quick_book && features.includes("desks") || show_quick_links && QUICK_LINKS.some((link) => features.includes(link.feature));
}

// apps/workplace/src/app/components/footer-menu.component.ts
var _c0 = (a0) => ["/embedded", a0];
var _c1 = (a0) => [a0];
var _c2 = () => ["/explore"];
var _forTrack0 = ($index, $item) => $item.id;
function FooterMenuComponent_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4)(1, "icon", 5);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 7);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("name", "footer-nav-" + item_r3.id)("routerLink", item_r3.route);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 5, item_r3.name), " ");
  }
}
function FooterMenuComponent_Conditional_0_For_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8)(1, "icon", 5);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 7);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("name", "footer-nav-embed-" + item_r4.id)("href", item_r4.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.icon || "open_in_browser");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.icon || "open_in_browser");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 5, item_r4.name), " ");
  }
}
function FooterMenuComponent_Conditional_0_For_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4)(1, "icon", 5);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 6);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 7);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("name", "footer-nav-embed-" + item_r4.id)("routerLink", \u0275\u0275pureFunction1(7, _c0, item_r4.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.icon || "open_in_browser");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.icon || "open_in_browser");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 5, item_r4.name), " ");
  }
}
function FooterMenuComponent_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, FooterMenuComponent_Conditional_0_For_5_Conditional_0_Template, 8, 7, "a", 8)(1, FooterMenuComponent_Conditional_0_For_5_Conditional_1_Template, 8, 9, "a", 4);
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275conditional(item_r4.external ? 0 : 1);
  }
}
function FooterMenuComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275listener("click", function FooterMenuComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.show_book_items.set(false);
      return \u0275\u0275resetView(ctx_r1.blur_backdrop.set(false));
    });
    \u0275\u0275elementStart(1, "div", 3);
    \u0275\u0275repeaterCreate(2, FooterMenuComponent_Conditional_0_For_3_Template, 8, 7, "a", 4, _forTrack0);
    \u0275\u0275repeaterCreate(4, FooterMenuComponent_Conditional_0_For_5_Template, 2, 1, null, null, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("dark", ctx_r1.dark_mode());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.menu_items());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.menu_embeds());
  }
}
function FooterMenuComponent_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 15)(1, "icon", 10);
    \u0275\u0275text(2, "place");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 11);
    \u0275\u0275text(4, "place");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 12);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(4, _c2));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 2, "APP.WORKPLACE.MENU_EXPLORE"));
  }
}
function FooterMenuComponent_Conditional_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 16);
  }
}
function FooterMenuComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "a", 9)(2, "icon", 10);
    \u0275\u0275text(3, "home");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "icon", 11);
    \u0275\u0275text(5, "home");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 12);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 13);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("click", function FooterMenuComponent_Conditional_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.show_book_items.set(!ctx_r1.show_book_items()));
    });
    \u0275\u0275elementStart(11, "icon", 14);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, FooterMenuComponent_Conditional_1_Conditional_13_Template, 8, 5, "a", 15)(14, FooterMenuComponent_Conditional_1_Conditional_14_Template, 1, 0, "div", 16);
    \u0275\u0275elementStart(15, "div", 17);
    \u0275\u0275element(16, "div", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("dark", ctx_r1.dark_mode());
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(21, _c1, ctx_r1.default_page()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 17, "APP.WORKPLACE.MENU_HOME"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-base-200", !ctx_r1.show_book_items())("border-info!", ctx_r1.show_book_items())("bg-info", ctx_r1.show_book_items())("text-info-content", ctx_r1.show_book_items())("shadow-md", ctx_r1.show_book_items());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 19, "APP.WORKPLACE.MENU"))("aria-expanded", ctx_r1.show_book_items());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.show_book_items() ? "close" : "add");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.features().includes("explore") ? 13 : 14);
  }
}
var FOOTER_MENU_ORDER = [
  "spaces",
  "desks",
  "parking",
  "parking-requests",
  "visitor-invite",
  "schedule",
  "group-events",
  "lockers",
  "control",
  "deals-n-offers",
  "payments",
  "team-schedule"
];
var FOOTER_MENU_ITEMS = FOOTER_MENU_ORDER.flatMap((id) => FEATURE_MENU_ITEMS.filter((item) => item.id === id).map((item) => ({
  id: item.id,
  route: item.route,
  icon: item.footer_icon || item.icon,
  name: item.name
})));
var FooterMenuComponent = class _FooterMenuComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._payments = inject(PaymentsService);
    this.blur_backdrop = model(
      false,
      ...ngDevMode ? [{ debugName: "blur_backdrop" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_book_items = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_book_items" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.dark_mode = computed(
      () => this._settings.theme_signal() === "dark",
      ...ngDevMode ? [{ debugName: "dark_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._user_features = landingFeatures();
    this.features = computed(
      () => this._user_features().filter((name) => name !== "payments" || this._payments.is_enabled()),
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.default_page = computed(
      () => {
        this._org.active_building();
        return this._settings.get("app.default_route") || "/landing";
      },
      ...ngDevMode ? [{ debugName: "default_page" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.menu_embeds = computed(
      () => {
        this._org.active_building();
        return (this._settings.get("app.menu_embeds") || []).filter((item) => item?.id && item?.name && item?.url);
      },
      ...ngDevMode ? [{ debugName: "menu_embeds" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.menu_items = computed(
      () => {
        const features = this.features();
        return FOOTER_MENU_ITEMS.filter((item) => features.includes(item.id));
      },
      ...ngDevMode ? [{ debugName: "menu_items" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.footer_item_count = computed(
      () => this.features().length + this.menu_embeds().length,
      ...ngDevMode ? [{ debugName: "footer_item_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275FooterMenuComponent_BaseFactory;
      return function FooterMenuComponent_Factory(__ngFactoryType__) {
        return (\u0275FooterMenuComponent_BaseFactory || (\u0275FooterMenuComponent_BaseFactory = \u0275\u0275getInheritedFactory(_FooterMenuComponent)))(__ngFactoryType__ || _FooterMenuComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FooterMenuComponent, selectors: [["footer-menu"]], inputs: { blur_backdrop: [1, "blur_backdrop"] }, outputs: { blur_backdrop: "blur_backdropChange" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 2, vars: 2, consts: [[1, "border-base-100", "fixed", "inset-0", "bottom-16", "z-30", "border-t"], [1, "border-base-200", "bg-base-100", "relative", "z-60", "flex", "min-h-16", "w-full", "items-center", "justify-center", "gap-3", "border-t", "px-2", "pr-[max(0.5rem,env(safe-area-inset-right))]", "pb-[env(safe-area-inset-bottom)]", "pl-[max(0.5rem,env(safe-area-inset-left))]", "shadow-sm", "sm:hidden"], [1, "border-base-100", "fixed", "inset-0", "bottom-16", "z-30", "border-t", 3, "click"], [1, "border-base-100", "bg-base-100", "absolute", "inset-x-0", "bottom-0", "grid", "max-h-[60vh]", "grid-cols-2", "gap-4", "overflow-y-auto", "rounded-t-xl", "border-t", "p-4"], ["ripple", "", "routerLinkActive", "active", 1, "bg-base-100", "border-base-300", "hover:bg-base-200", "flex", "h-32", "w-full", "flex-col", "items-center", "justify-center", "gap-2", "rounded-2xl", "border", "p-2", "shadow-lg", 3, "name", "routerLink"], ["filled", "", 1, "text-4xl"], ["outline", "", "className", "material-symbols-outlined", 1, "text-base-400", "text-4xl"], [1, "text-center", "text-sm"], ["ripple", "", "target", "_blank", "rel", "noopener noreferrer", 1, "bg-base-100", "border-base-300", "hover:bg-base-200", "flex", "h-32", "w-full", "flex-col", "items-center", "justify-center", "gap-2", "rounded-2xl", "border", "p-2", "shadow-lg", 3, "name", "href"], ["ripple", "", "name", "footer-nav-home", "routerLinkActive", "text-secondary active font-medium bg-secondary/10", 1, "relative", "flex", "flex-1", "flex-col", "items-center", "justify-center", "rounded-lg", 3, "routerLink"], ["filled", "", "aria-hidden", "true", 1, "text-2xl"], ["outline", "", "className", "material-symbols-outlined", "aria-hidden", "true", 1, "m-0!", "text-2xl"], [1, "text-sm"], ["ripple", "", 1, "border-base-300", "z-10", "mb-4", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-full", "border", 3, "click"], ["aria-hidden", "true", 1, "text-2xl"], ["ripple", "", "name", "footer-nav-explore", "routerLinkActive", "text-secondary active font-medium bg-secondary/10", 1, "relative", "flex", "flex-1", "flex-col", "items-center", "justify-center", "rounded-lg", 3, "routerLink"], [1, "flex-1"], [1, "absolute", "top-0", "left-1/2", "h-2", "w-24", "-translate-x-1/2", "-translate-y-full", "overflow-hidden"], [1, "border-base-200", "bg-base-100", "mx-auto", "h-16", "w-16", "rounded-full", "border-t", "shadow-sm"]], template: function FooterMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, FooterMenuComponent_Conditional_0_Template, 6, 1, "div", 0);
        \u0275\u0275conditionalCreate(1, FooterMenuComponent_Conditional_1_Template, 17, 23, "div", 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.show_book_items() && ctx.footer_item_count() > 1 ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.footer_item_count() > 1 ? 1 : -1);
      }
    }, dependencies: [IconComponent, RouterModule, RouterLink, RouterLinkActive, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  position: relative;\n  z-index: 20;\n}\na[_ngcontent-%COMP%]:not(.active)   [filled][_ngcontent-%COMP%], \na.active[_ngcontent-%COMP%]   [outline][_ngcontent-%COMP%] {\n  display: none;\n}\na.active[_ngcontent-%COMP%] {\n  background: var(--%NS%brand-200) !important;\n  color: #fff !important;\n}\n/*# sourceMappingURL=footer-menu.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FooterMenuComponent, [{
    type: Component,
    args: [{ selector: "footer-menu", template: `
        @if (show_book_items() && footer_item_count() > 1) {
            <div
                class="border-base-100 fixed inset-0 bottom-16 z-30 border-t"
                [attr.dark]="dark_mode()"
                (click)="show_book_items.set(false); blur_backdrop.set(false)"
            >
                <div
                    class="border-base-100 bg-base-100 absolute inset-x-0 bottom-0 grid max-h-[60vh] grid-cols-2 gap-4 overflow-y-auto rounded-t-xl border-t p-4"
                >
                    @for (item of menu_items(); track item.id) {
                        <a
                            ripple
                            [name]="'footer-nav-' + item.id"
                            [routerLink]="item.route"
                            routerLinkActive="active"
                            class="bg-base-100 border-base-300 hover:bg-base-200 flex h-32 w-full flex-col items-center justify-center gap-2 rounded-2xl border p-2 shadow-lg"
                        >
                            <icon class="text-4xl" filled>{{ item.icon }}</icon>
                            <icon
                                outline
                                class="text-base-400 text-4xl"
                                className="material-symbols-outlined"
                                >{{ item.icon }}</icon
                            >
                            <div class="text-center text-sm">
                                {{ item.name | translate }}
                            </div>
                        </a>
                    }
                    @for (item of menu_embeds(); track item.id) {
                        @if (item.external) {
                            <a
                                ripple
                                [name]="'footer-nav-embed-' + item.id"
                                [href]="item.url"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="bg-base-100 border-base-300 hover:bg-base-200 flex h-32 w-full flex-col items-center justify-center gap-2 rounded-2xl border p-2 shadow-lg"
                            >
                                <icon class="text-4xl" filled>{{
                                    item.icon || 'open_in_browser'
                                }}</icon>
                                <icon
                                    outline
                                    class="text-base-400 text-4xl"
                                    className="material-symbols-outlined"
                                    >{{ item.icon || 'open_in_browser' }}</icon
                                >
                                <div class="text-center text-sm">
                                    {{ item.name | translate }}
                                </div>
                            </a>
                        } @else {
                            <a
                                ripple
                                [name]="'footer-nav-embed-' + item.id"
                                [routerLink]="['/embedded', item.id]"
                                routerLinkActive="active"
                                class="bg-base-100 border-base-300 hover:bg-base-200 flex h-32 w-full flex-col items-center justify-center gap-2 rounded-2xl border p-2 shadow-lg"
                            >
                                <icon class="text-4xl" filled>{{
                                    item.icon || 'open_in_browser'
                                }}</icon>
                                <icon
                                    outline
                                    class="text-base-400 text-4xl"
                                    className="material-symbols-outlined"
                                    >{{ item.icon || 'open_in_browser' }}</icon
                                >
                                <div class="text-center text-sm">
                                    {{ item.name | translate }}
                                </div>
                            </a>
                        }
                    }
                </div>
            </div>
        }
        @if (footer_item_count() > 1) {
            <div
                class="border-base-200 bg-base-100 relative z-60 flex min-h-16 w-full items-center justify-center gap-3 border-t px-2 pr-[max(0.5rem,env(safe-area-inset-right))] pb-[env(safe-area-inset-bottom)] pl-[max(0.5rem,env(safe-area-inset-left))] shadow-sm sm:hidden"
                [attr.dark]="dark_mode()"
            >
                <a
                    ripple
                    class="relative flex flex-1 flex-col items-center justify-center rounded-lg"
                    [routerLink]="[default_page()]"
                    name="footer-nav-home"
                    routerLinkActive="text-secondary active font-medium bg-secondary/10"
                >
                    <icon filled class="text-2xl" aria-hidden="true">home</icon>
                    <icon
                        outline
                        className="material-symbols-outlined"
                        class="m-0! text-2xl"
                        aria-hidden="true"
                        >home</icon
                    >
                    <span class="text-sm">{{
                        'APP.WORKPLACE.MENU_HOME' | translate
                    }}</span>
                </a>
                <button
                    ripple
                    class="border-base-300 z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full border"
                    [attr.aria-label]="'APP.WORKPLACE.MENU' | translate"
                    [attr.aria-expanded]="show_book_items()"
                    (click)="show_book_items.set(!show_book_items())"
                    [class.bg-base-200]="!show_book_items()"
                    [class.border-info!]="show_book_items()"
                    [class.bg-info]="show_book_items()"
                    [class.text-info-content]="show_book_items()"
                    [class.shadow-md]="show_book_items()"
                >
                    <icon class="text-2xl" aria-hidden="true">{{
                        show_book_items() ? 'close' : 'add'
                    }}</icon>
                </button>
                @if (features().includes('explore')) {
                    <a
                        ripple
                        name="footer-nav-explore"
                        class="relative flex flex-1 flex-col items-center justify-center rounded-lg"
                        [routerLink]="['/explore']"
                        routerLinkActive="text-secondary active font-medium bg-secondary/10"
                    >
                        <icon filled class="text-2xl" aria-hidden="true"
                            >place</icon
                        >
                        <icon
                            outline
                            className="material-symbols-outlined"
                            class="m-0! text-2xl"
                            aria-hidden="true"
                            >place</icon
                        >
                        <span class="text-sm">{{
                            'APP.WORKPLACE.MENU_EXPLORE' | translate
                        }}</span>
                    </a>
                } @else {
                    <!-- Keeps the menu button in the centre -->
                    <div class="flex-1"></div>
                }
                <div
                    class="absolute top-0 left-1/2 h-2 w-24 -translate-x-1/2 -translate-y-full overflow-hidden"
                >
                    <div
                        class="border-base-200 bg-base-100 mx-auto h-16 w-16 rounded-full border-t shadow-sm"
                    ></div>
                </div>
            </div>
        }
    `, imports: [TranslatePipe, IconComponent, RouterModule], styles: ["/* angular:styles/component:css;cc7cf53beb643ba1a774415ac9d09bf81e358e5febfcc85579a4011a50be70c7;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/components/footer-menu.component.ts */\n:host {\n  position: relative;\n  z-index: 20;\n}\na:not(.active) [filled],\na.active [outline] {\n  display: none;\n}\na.active {\n  background: var(--brand-200) !important;\n  color: #fff !important;\n}\n/*# sourceMappingURL=footer-menu.component.css.map */\n"] }]
  }], null, { blur_backdrop: [{ type: Input, args: [{ isSignal: true, alias: "blur_backdrop", required: false }] }, { type: Output, args: ["blur_backdropChange"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FooterMenuComponent, { className: "FooterMenuComponent", filePath: "apps/workplace/src/app/components/footer-menu.component.ts", lineNumber: 216 });
})();

// apps/workplace/src/app/components/global-search.component.ts
var GlobalSearchComponent = class _GlobalSearchComponent {
  constructor() {
    this._dialog = inject(Dialog);
    this._overlay = inject(Overlay);
    this.active = searchPaletteOpen();
  }
  open() {
    openSearchPalette(this._dialog, this._overlay);
  }
  onShortcut(event) {
    if (!isSearchShortcut(event))
      return;
    event.preventDefault();
    this.open();
  }
  static {
    this.\u0275fac = function GlobalSearchComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GlobalSearchComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlobalSearchComponent, selectors: [["global-search"]], hostBindings: function GlobalSearchComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function GlobalSearchComponent_keydown_HostBindingHandler($event) {
          return ctx.onShortcut($event);
        }, \u0275\u0275resolveWindow);
      }
    }, decls: 4, vars: 10, consts: [["icon", "", "ripple", "", "type", "button", "name", "global-search", "aria-haspopup", "dialog", 1, "h-10", "w-10", "rounded-full", 3, "click"], [1, "text-2xl"]], template: function GlobalSearchComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "button", 0);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275listener("click", function GlobalSearchComponent_Template_button_click_0_listener() {
          return ctx.open();
        });
        \u0275\u0275elementStart(2, "icon", 1);
        \u0275\u0275text(3, "search");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("bg-base-200", !ctx.active())("bg-secondary", ctx.active())("text-secondary-content", ctx.active());
        \u0275\u0275attribute("aria-expanded", ctx.active())("aria-label", \u0275\u0275pipeBind1(1, 8, "APP.WORKPLACE.GLOBAL_SEARCH_LABEL"));
      }
    }, dependencies: [IconComponent, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 3rem;\n}\n/*# sourceMappingURL=global-search.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlobalSearchComponent, [{
    type: Component,
    args: [{ selector: "global-search", host: { "(window:keydown)": "onShortcut($event)" }, template: `
        <button
            icon
            ripple
            type="button"
            name="global-search"
            aria-haspopup="dialog"
            class="h-10 w-10 rounded-full"
            [class.bg-base-200]="!active()"
            [class.bg-secondary]="active()"
            [class.text-secondary-content]="active()"
            [attr.aria-expanded]="active()"
            [attr.aria-label]="'APP.WORKPLACE.GLOBAL_SEARCH_LABEL' | translate"
            (click)="open()"
        >
            <icon class="text-2xl">search</icon>
        </button>
    `, imports: [IconComponent, TranslatePipe], styles: ["/* angular:styles/component:css;71d860a11636cd411c5d49300d84a2798c60d6750301bb58cd8c544448028fa8;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/components/global-search.component.ts */\n:host {\n  display: block;\n  width: 3rem;\n}\n/*# sourceMappingURL=global-search.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlobalSearchComponent, { className: "GlobalSearchComponent", filePath: "apps/workplace/src/app/components/global-search.component.ts", lineNumber: 47 });
})();

// apps/workplace/src/app/components/top-menu.component.ts
var _c02 = ["menuContainer"];
var _c12 = (a0) => ({ route: a0 });
function _forTrack02($index, $item) {
  return this.trackRoute($item);
}
function TopMenuComponent_Conditional_0_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 7);
    \u0275\u0275elementContainer(1, 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const route_contents_r4 = \u0275\u0275reference(5);
    \u0275\u0275property("name", "nav-" + route_r3.id)("href", route_r3.url, \u0275\u0275sanitizeUrl)("appTooltip", route_r3.name);
    \u0275\u0275attribute("aria-label", route_r3.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", route_contents_r4)("ngTemplateOutletContext", \u0275\u0275pureFunction1(6, _c12, route_r3));
  }
}
function TopMenuComponent_Conditional_0_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275elementContainer(1, 9);
    \u0275\u0275element(2, "div", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const route_contents_r4 = \u0275\u0275reference(5);
    \u0275\u0275property("name", "nav-" + route_r3.id)("routerLink", route_r3.route)("appTooltip", route_r3.name);
    \u0275\u0275attribute("aria-label", route_r3.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", route_contents_r4)("ngTemplateOutletContext", \u0275\u0275pureFunction1(6, _c12, route_r3));
  }
}
function TopMenuComponent_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TopMenuComponent_Conditional_0_For_3_Conditional_0_Template, 2, 8, "a", 7)(1, TopMenuComponent_Conditional_0_For_3_Conditional_1_Template, 3, 8, "a", 8);
  }
  if (rf & 2) {
    const route_r3 = ctx.$implicit;
    \u0275\u0275conditional(route_r3.external ? 0 : 1);
  }
}
function TopMenuComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6, 3);
    \u0275\u0275listener("resize", function TopMenuComponent_Conditional_0_Template_div_resize_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.checkMenu());
    }, \u0275\u0275resolveWindow);
    \u0275\u0275repeaterCreate(2, TopMenuComponent_Conditional_0_For_3_Template, 2, 1, null, null, _forTrack02, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("opacity-0", ctx_r1.mobile_menu() || ctx_r1.checking())("h-0!", ctx_r1.mobile_menu());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.visible_routes());
  }
}
function TopMenuComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "button", 11)(2, "icon", 12);
    \u0275\u0275text(3, "menu");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const menu_r5 = \u0275\u0275reference(3);
    \u0275\u0275advance();
    \u0275\u0275property("cdkMenuTriggerFor", menu_r5);
    \u0275\u0275attribute("aria-label", ctx_r1.menu_label());
  }
}
function TopMenuComponent_ng_template_2_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275elementContainer(1, 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const mobile_route_contents_r7 = \u0275\u0275reference(7);
    \u0275\u0275property("href", route_r6.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", mobile_route_contents_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction1(3, _c12, route_r6));
  }
}
function TopMenuComponent_ng_template_2_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 15);
    \u0275\u0275elementContainer(1, 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const mobile_route_contents_r7 = \u0275\u0275reference(7);
    \u0275\u0275property("routerLink", route_r6.route);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", mobile_route_contents_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction1(3, _c12, route_r6));
  }
}
function TopMenuComponent_ng_template_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TopMenuComponent_ng_template_2_For_2_Conditional_0_Template, 2, 5, "a", 14)(1, TopMenuComponent_ng_template_2_For_2_Conditional_1_Template, 2, 5, "a", 15);
  }
  if (rf & 2) {
    const route_r6 = ctx.$implicit;
    \u0275\u0275conditional(route_r6.external ? 0 : 1);
  }
}
function TopMenuComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, TopMenuComponent_ng_template_2_For_2_Template, 2, 1, null, null, _forTrack02, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.visible_routes());
  }
}
function TopMenuComponent_ng_template_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r8 = \u0275\u0275nextContext().route;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(route_r8.name);
  }
}
function TopMenuComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "icon", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, TopMenuComponent_ng_template_4_Conditional_4_Template, 2, 1, "span", 18);
  }
  if (rf & 2) {
    const route_r8 = ctx.route;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("mx-auto", ctx_r1.hide_text());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(route_r8.icon);
    \u0275\u0275advance();
    \u0275\u0275classProp("mx-auto", ctx_r1.hide_text());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", route_r8.icon, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.hide_text() ? 4 : -1);
  }
}
function TopMenuComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "icon", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 21);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const route_r9 = ctx.route;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(route_r9.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", route_r9.icon, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(route_r9.name);
  }
}
var TOP_MENU_FEATURE_ALIASES = {
  "parking-requests": ["parking", "parking-requests"]
};
function hasActiveTopMenuFeature(type, features) {
  const feature_names = TOP_MENU_FEATURE_ALIASES[type] || [type];
  return feature_names.some((_) => features.includes(_));
}
function topMenuFeatureForUrl(url, default_page) {
  if (url.includes(default_page))
    return "home";
  if (url.includes("book/desk"))
    return "desks";
  if (url.includes("book/locker"))
    return "lockers";
  if (url.includes("book/parking-request"))
    return "parking-requests";
  if (url.includes("book/parking"))
    return "parking";
  if (url.includes("explore"))
    return "explore";
  if (url.includes("schedule"))
    return "schedule";
  return "";
}
function hasLoadedTopMenuSettings(state) {
  return !!state.settings_initialised && !!state.org_initialised && state.has_region_context && state.has_building_context && state.override_count >= state.required_override_count;
}
var TopMenuComponent = class _TopMenuComponent {
  constructor() {
    this._element = inject(ElementRef);
    this._org = inject(OrganisationService);
    this._router = inject(Router);
    this._settings = inject(SettingsService);
    this._destroy_ref = inject(DestroyRef);
    this.menu = viewChild(
      "menuContainer",
      ...ngDevMode ? [{ debugName: "menu" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.building = this._org.active_building;
    this.settings_initialised = signal(
      this._settings.is_initialised,
      ...ngDevMode ? [{ debugName: "settings_initialised" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.settings_ready = computed(
      () => {
        const region = this._org.active_region();
        const building = this._org.active_building();
        const overrides = this._settings.overrides();
        const has_region_context = !this._org.regions.length || !!region?.id;
        const required_overrides = (this._org.settings?.length || 0) + 2;
        return hasLoadedTopMenuSettings({
          settings_initialised: this.settings_initialised(),
          org_initialised: this._org.initialised(),
          has_region_context,
          has_building_context: !!building?.id,
          override_count: overrides.length,
          required_override_count: required_overrides
        });
      },
      ...ngDevMode ? [{ debugName: "settings_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.previous_size = signal(
      9999,
      ...ngDevMode ? [{ debugName: "previous_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.checking = signal(
      false,
      ...ngDevMode ? [{ debugName: "checking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mobile_menu = signal(
      false,
      ...ngDevMode ? [{ debugName: "mobile_menu" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_text = signal(
      false,
      ...ngDevMode ? [{ debugName: "hide_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._nav = navRoutes();
    this.default_page = this._nav.default_page;
    this.features = this._nav.features;
    this.routes = this._nav.routes;
    this.visible_routes = this._nav.visible_routes;
    this.url = signal(
      this._router.url,
      ...ngDevMode ? [{ debugName: "url" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.type = computed(
      () => topMenuFeatureForUrl(this.url(), this.default_page()),
      ...ngDevMode ? [{ debugName: "type" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.trackRoute = (route) => route.id;
    this.menu_label = computed(
      () => i18n("APP.WORKPLACE.MENU"),
      ...ngDevMode ? [{ debugName: "menu_label" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._check_menu_timer = null;
    this.checking.set(true);
    const settings_sub = this._settings.initialised.subscribe((value) => this.settings_initialised.set(value));
    const route_sub = this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd)
        this.url.set(this._router.url);
    });
    this._destroy_ref.onDestroy(() => {
      settings_sub.unsubscribe();
      route_sub.unsubscribe();
    });
    effect(() => {
      this.building();
      this.visible_routes();
      this._checkRoute();
    });
    afterNextRender(() => {
      this._scheduleCheckMenu(300);
    });
  }
  _checkRoute() {
    if (!this.settings_ready()) {
      this._scheduleCheckMenu(300);
      return;
    }
    const type = this.type();
    const features = this.features();
    if (type && type !== "home" && !hasActiveTopMenuFeature(type, features)) {
      this._router.navigate(["/"]);
    }
    this._scheduleCheckMenu(300);
  }
  _scheduleCheckMenu(delay) {
    if (this._check_menu_timer) {
      clearTimeout(this._check_menu_timer);
    }
    this._check_menu_timer = setTimeout(() => this.checkMenu(), delay);
  }
  checkMenu() {
    const menu_el = this.menu();
    const menu_width = menu_el?.nativeElement?.offsetWidth || 0;
    const container_width = this._element.nativeElement.parentElement?.offsetWidth || 0;
    this.checking.set(false);
    if (menu_width > container_width && !this.hide_text()) {
      this.hide_text.set(true);
      this._scheduleCheckMenu(20);
      this.checking.set(true);
      this.previous_size.set(container_width);
      return;
    }
    if (this.hide_text()) {
      this.mobile_menu.set(menu_width > container_width);
    }
    if (container_width > this.previous_size() && this.hide_text()) {
      this.hide_text.set(false);
      this._scheduleCheckMenu(20);
      this.checking.set(true);
    }
    this.previous_size.set(container_width);
  }
  static {
    this.\u0275fac = function TopMenuComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TopMenuComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopMenuComponent, selectors: [["top-menu"]], viewQuery: function TopMenuComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.menu, _c02, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 8, vars: 2, consts: [["menu", ""], ["route_contents", ""], ["mobile_route_contents", ""], ["menuContainer", ""], ["menu", "", 1, "text-base-content", "flex", "h-full", "w-full", "min-w-full", "items-center", "justify-center", "overflow-hidden", 3, "opacity-0", "h-0!"], [1, "absolute", "inset-y-0", "-right-20", "left-0", "flex", "items-center", "justify-end"], ["menu", "", 1, "text-base-content", "flex", "h-full", "w-full", "min-w-full", "items-center", "justify-center", "overflow-hidden", 3, "resize"], ["ripple", "", "target", "_blank", "rel", "noopener noreferrer", "appTooltipPosition", "below", 1, "relative", "flex", "items-center", "justify-center", "space-x-2", "px-8", 3, "name", "href", "appTooltip"], ["ripple", "", "routerLinkActive", "text-secondary active", "appTooltipPosition", "below", 1, "relative", "flex", "items-center", "justify-center", "space-x-2", "px-8", 3, "name", "routerLink", "appTooltip"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], ["bar", "", 1, "bg-secondary", "absolute", "inset-x-0", "bottom-0", "h-0.5"], ["icon", "", "default", "", "ripple", "", 3, "cdkMenuTriggerFor"], ["aria-hidden", "true"], ["cdkMenu", ""], ["cdkMenuItem", "", "target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["cdkMenuItem", "", "routerLinkActive", "bg-info-light! active", 3, "routerLink"], ["filled", "", "aria-hidden", "true", 1, "text-xl"], ["outline", "", "className", "material-symbols-outlined", "aria-hidden", "true", 1, "m-0!", "text-xl"], [1, "truncate"], [1, "flex", "items-center", "space-x-2"], ["outline", "", "className", "material-symbols-outlined", "aria-hidden", "true", 1, "text-xl"], [1, "truncate", "pr-4"]], template: function TopMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, TopMenuComponent_Conditional_0_Template, 4, 4, "div", 4);
        \u0275\u0275conditionalCreate(1, TopMenuComponent_Conditional_1_Template, 4, 2, "div", 5);
        \u0275\u0275template(2, TopMenuComponent_ng_template_2_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(4, TopMenuComponent_ng_template_4_Template, 5, 7, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(6, TopMenuComponent_ng_template_6_Template, 7, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.routes().length > 1 ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mobile_menu() ? 1 : -1);
      }
    }, dependencies: [
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      IconComponent,
      RouterModule,
      RouterLink,
      RouterLinkActive,
      TooltipDirective,
      NgTemplateOutlet
    ], styles: ["\n[menu][_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  height: 3.5rem;\n  shrink: 1;\n}\n[bar][_ngcontent-%COMP%] {\n  display: none;\n}\n.active[_ngcontent-%COMP%]    > [bar][_ngcontent-%COMP%] {\n  display: block;\n}\na[_ngcontent-%COMP%]:not([cdkMenuItem]):not(.active) {\n  opacity: 0.6;\n}\na[_ngcontent-%COMP%]:not([cdkMenuItem]):not(.active):hover {\n  border-radius: 0.5rem;\n  margin-top: 0.25rem;\n  margin-bottom: 0.25rem;\n  height: 3rem;\n  background-color: var(--%NS%base-200);\n  opacity: 0.4;\n}\na[_ngcontent-%COMP%]:not(.active)   [filled][_ngcontent-%COMP%], \na.active[_ngcontent-%COMP%]   [outline][_ngcontent-%COMP%] {\n  display: none;\n}\n/*# sourceMappingURL=top-menu.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopMenuComponent, [{
    type: Component,
    args: [{ selector: "top-menu", template: `
        @if (routes().length > 1) {
            <div
                #menuContainer
                menu
                [class.opacity-0]="mobile_menu() || checking()"
                [class.h-0!]="mobile_menu()"
                (window:resize)="checkMenu()"
                class="text-base-content flex h-full w-full min-w-full items-center justify-center overflow-hidden"
            >
                @for (route of visible_routes(); track trackRoute(route)) {
                    @if (route.external) {
                        <a
                            ripple
                            [name]="'nav-' + route.id"
                            class="relative flex items-center justify-center space-x-2 px-8"
                            [href]="route.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            [appTooltip]="route.name"
                            [attr.aria-label]="route.name"
                            appTooltipPosition="below"
                        >
                            <ng-container
                                [ngTemplateOutlet]="route_contents"
                                [ngTemplateOutletContext]="{ route }"
                            />
                        </a>
                    } @else {
                        <a
                            ripple
                            [name]="'nav-' + route.id"
                            class="relative flex items-center justify-center space-x-2 px-8"
                            [routerLink]="route.route"
                            routerLinkActive="text-secondary active"
                            [appTooltip]="route.name"
                            [attr.aria-label]="route.name"
                            appTooltipPosition="below"
                        >
                            <ng-container
                                [ngTemplateOutlet]="route_contents"
                                [ngTemplateOutletContext]="{ route }"
                            />
                            <div
                                bar
                                class="bg-secondary absolute inset-x-0 bottom-0 h-0.5"
                            ></div>
                        </a>
                    }
                }
            </div>
        }
        @if (mobile_menu()) {
            <div
                class="absolute inset-y-0 -right-20 left-0 flex items-center justify-end"
            >
                <button
                    icon
                    default
                    ripple
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="menu_label()"
                >
                    <icon aria-hidden="true">menu</icon>
                </button>
            </div>
        }
        <ng-template #menu
            ><div cdkMenu>
                @for (route of visible_routes(); track trackRoute(route)) {
                    @if (route.external) {
                        <a
                            cdkMenuItem
                            [href]="route.url"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <ng-container
                                [ngTemplateOutlet]="mobile_route_contents"
                                [ngTemplateOutletContext]="{ route }"
                            />
                        </a>
                    } @else {
                        <a
                            cdkMenuItem
                            [routerLink]="route.route"
                            routerLinkActive="bg-info-light! active"
                        >
                            <ng-container
                                [ngTemplateOutlet]="mobile_route_contents"
                                [ngTemplateOutletContext]="{ route }"
                            />
                        </a>
                    }
                }</div
        ></ng-template>
        <ng-template #route_contents let-route="route">
            <icon
                filled
                class="text-xl"
                aria-hidden="true"
                [class.mx-auto]="hide_text()"
                >{{ route.icon }}</icon
            >
            <icon
                outline
                className="material-symbols-outlined"
                aria-hidden="true"
                [class.mx-auto]="hide_text()"
                class="m-0! text-xl"
            >
                {{ route.icon }}
            </icon>
            @if (!hide_text()) {
                <span class="truncate">{{ route.name }}</span>
            }
        </ng-template>
        <ng-template #mobile_route_contents let-route="route">
            <div class="flex items-center space-x-2">
                <icon filled class="text-xl" aria-hidden="true">{{
                    route.icon
                }}</icon>
                <icon
                    outline
                    className="material-symbols-outlined"
                    aria-hidden="true"
                    class="text-xl"
                >
                    {{ route.icon }}
                </icon>
                <div class="truncate pr-4">{{ route.name }}</div>
            </div>
        </ng-template>
    `, imports: [
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      IconComponent,
      RouterModule,
      TooltipDirective,
      NgTemplateOutlet
    ], styles: ["/* angular:styles/component:css;b5907a0855e51aaff4c7f000a1ed430762076e60c290f8d867a542072440e5fd;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/components/top-menu.component.ts */\n[menu] > * {\n  height: 3.5rem;\n  shrink: 1;\n}\n[bar] {\n  display: none;\n}\n.active > [bar] {\n  display: block;\n}\na:not([cdkMenuItem]):not(.active) {\n  opacity: 0.6;\n}\na:not([cdkMenuItem]):not(.active):hover {\n  border-radius: 0.5rem;\n  margin-top: 0.25rem;\n  margin-bottom: 0.25rem;\n  height: 3rem;\n  background-color: var(--base-200);\n  opacity: 0.4;\n}\na:not(.active) [filled],\na.active [outline] {\n  display: none;\n}\n/*# sourceMappingURL=top-menu.component.css.map */\n"] }]
  }], () => [], { menu: [{ type: ViewChild, args: ["menuContainer", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopMenuComponent, { className: "TopMenuComponent", filePath: "apps/workplace/src/app/components/top-menu.component.ts", lineNumber: 245 });
})();

// apps/workplace/src/app/components/topbar.component.ts
var _c03 = () => ["/-"];
function TopbarComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.title);
  }
}
function TopbarComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "global-search");
  }
}
var EMPTY = [];
var TopbarComponent = class _TopbarComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._nav_layout = inject(NavLayoutService);
    this.sidebar_enabled = this._nav_layout.sidebar_enabled;
    this.user = userSignal();
    this.user_controls = viewChild(
      UserControlsSidebarComponent,
      ...ngDevMode ? [{ debugName: "user_controls" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logo = themedLogo();
    inject(DestroyRef).onDestroy(this._nav_layout.addTopbar());
  }
  /** Text to display for page title */
  get title() {
    return this._settings.value("page_title");
  }
  /** Text to display for page title */
  get search() {
    return this._settings.get("app.global_search") !== false;
  }
  get new_features() {
    return !!this._settings.get("app.new_features");
  }
  get features() {
    return this._settings.get("app.features") || EMPTY;
  }
  static {
    this.\u0275fac = function TopbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TopbarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopbarComponent, selectors: [["topbar"]], viewQuery: function TopbarComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.user_controls, UserControlsSidebarComponent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 10, vars: 10, consts: [["topbar", "", 1, "border-base-200", "bg-base-100", "relative", "z-50", "flex", "min-h-14", "items-center", "justify-between", "border-b", "pt-[env(safe-area-inset-top)]", "pr-[env(safe-area-inset-right)]", "pl-[env(safe-area-inset-left)]", "shadow-sm", 2, "view-transition-name", "workplace-topbar"], ["name", "nav-logo", 1, "flex", "h-full", "w-48", "items-center", "p-2", 3, "routerLink"], ["auth", "", "alt", "Logo", 1, "h-10", "sm:block", 3, "source"], [1, "relative", "hidden", "h-full", "w-1/2", "flex-1", "items-center", "justify-center", "sm:flex"], [1, "flex", "w-48", "items-center", "justify-end"], [1, "mr-2"], [3, "user"]], template: function TopbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "a", 1);
        \u0275\u0275element(2, "img", 2);
        \u0275\u0275conditionalCreate(3, TopbarComponent_Conditional_3_Template, 2, 1, "span");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275element(5, "top-menu");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 4);
        \u0275\u0275conditionalCreate(7, TopbarComponent_Conditional_7_Template, 1, 0, "global-search");
        \u0275\u0275elementStart(8, "user-controls-sidebar", 5);
        \u0275\u0275element(9, "a-user-avatar", 6);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("sm:hidden", ctx.sidebar_enabled());
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(9, _c03));
        \u0275\u0275advance();
        \u0275\u0275classProp("hidden", ctx.title);
        \u0275\u0275property("source", ctx.logo());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.title ? 3 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.search ? 7 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("user", ctx.user());
      }
    }, dependencies: [
      GlobalSearchComponent,
      TopMenuComponent,
      AuthenticatedImageDirective,
      RouterModule,
      RouterLink,
      UserAvatarComponent,
      UserControlsSidebarComponent
    ], styles: ["\n.flex-3[_ngcontent-%COMP%] {\n  flex: 3 3 0%;\n}\n/*# sourceMappingURL=topbar.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopbarComponent, [{
    type: Component,
    args: [{ selector: "topbar", template: `
        <!-- Stays still on page changes (styles.css) -->
        <div
            topbar
            style="view-transition-name: workplace-topbar"
            [class.sm:hidden]="sidebar_enabled()"
            class="border-base-200 bg-base-100 relative z-50 flex min-h-14 items-center justify-between border-b pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] shadow-sm"
        >
            <a
                name="nav-logo"
                class="flex h-full w-48 items-center p-2"
                [routerLink]="['/-']"
            >
                <img
                    auth
                    class="h-10 sm:block"
                    [class.hidden]="title"
                    alt="Logo"
                    [source]="logo()"
                />
                @if (title) {
                    <span>{{ title }}</span>
                }
            </a>
            <div
                class="relative hidden h-full w-1/2 flex-1 items-center justify-center sm:flex"
            >
                <top-menu />
            </div>
            <div class="flex w-48 items-center justify-end">
                @if (search) {
                    <global-search />
                }
                <user-controls-sidebar class="mr-2">
                    <a-user-avatar [user]="user()" />
                </user-controls-sidebar>
            </div>
        </div>
    `, imports: [
      GlobalSearchComponent,
      TopMenuComponent,
      AuthenticatedImageDirective,
      RouterModule,
      UserAvatarComponent,
      UserControlsSidebarComponent
    ], styles: ["/* angular:styles/component:css;a44fe1a1620c24b3fe7fa535fb11a46fbe2a82fc133187e049f6c240e05155eb;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/components/topbar.component.ts */\n.flex-3 {\n  flex: 3 3 0%;\n}\n/*# sourceMappingURL=topbar.component.css.map */\n"] }]
  }], () => [], { user_controls: [{ type: ViewChild, args: [forwardRef(() => UserControlsSidebarComponent), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopbarComponent, { className: "TopbarComponent", filePath: "apps/workplace/src/app/components/topbar.component.ts", lineNumber: 72 });
})();

export {
  landingFeatures,
  availableNowTabs,
  QUICK_LINKS,
  hasQuickActions,
  FooterMenuComponent,
  TopbarComponent
};
//# debugId=43c59ee8-903b-5794-8494-de08808fe6dc
//# sourceMappingURL=chunk-SKSSM7AB.js.map
