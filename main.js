import {
  legacyFlowsGuard
} from "./chunk-R6M266YK.js";
import {
  ProgressBarComponent
} from "./chunk-JHKJQ7JP.js";
import {
  NavLayoutService,
  SEARCH_SHORTCUT,
  UserControlsSidebarComponent,
  navRoutes,
  openSearchPalette,
  searchPaletteOpen
} from "./chunk-62RTCAM4.js";
import "./chunk-U2SB6V2K.js";
import "./chunk-2GJG5VM3.js";
import "./chunk-RGBB3WLL.js";
import {
  toSignal
} from "./chunk-Y7V5YGGX.js";
import "./chunk-D77LLYP3.js";
import "./chunk-DQTHW53B.js";
import "./chunk-DT5D2HUR.js";
import "./chunk-HMVY4T3Y.js";
import "./chunk-A4QFWCQF.js";
import {
  AuthenticatedImageDirective,
  UserAvatarComponent
} from "./chunk-E5W6WB7E.js";
import "./chunk-WJGGD43X.js";
import "./chunk-BQHHR7AX.js";
import "./chunk-7DNFJEGM.js";
import "./chunk-OHHN366P.js";
import "./chunk-72YSWLHW.js";
import {
  AnnounceDirective,
  PAYMENT_CHECKOUT
} from "./chunk-7LJINGC4.js";
import "./chunk-CZJSLDYQ.js";
import {
  TooltipDirective
} from "./chunk-MI3LN6QR.js";
import "./chunk-EEEPHN2D.js";
import "./chunk-EBH45M35.js";
import "./chunk-GTFL6VP5.js";
import {
  Dialog
} from "./chunk-3XURTBTD.js";
import {
  BreakpointObserver
} from "./chunk-IW4JMWCQ.js";
import {
  Overlay
} from "./chunk-TQUX4RW7.js";
import "./chunk-DWCIQIE5.js";
import {
  TranslatePipe
} from "./chunk-XHW5PF4S.js";
import "./chunk-6QWEV37P.js";
import "./chunk-OCFGTODD.js";
import "./chunk-WM734DXH.js";
import {
  AsyncHandler,
  GroupPermission,
  LazySentryErrorHandler,
  OrganisationService,
  PlaceOS_Service,
  SettingsService,
  SettingsTitleStrategy,
  UploadsService,
  authority,
  autoConfirmNativeDomain,
  continueTeamsSignIn,
  currentUser,
  current_user,
  firstValueWhere,
  getLoadingMessage,
  hasPermission,
  initialisationComplete,
  initialisationFailure,
  nativeDomainError,
  needsNativeDomain,
  onlineState,
  provideServiceWorker,
  registerActiveLocale,
  reloadOnChunkLoadError,
  retryInitialisation,
  serviceWorkerUpdate,
  setDefaultCreator,
  setMocks,
  settingSignal,
  teamsSignInRequired,
  themedLogo,
  token,
  userSignal,
  user_groups_failed,
  user_groups_loaded,
  waitForOnline,
  watchUserGroupSync
} from "./chunk-45YY3S6W.js";
import {
  LocaleService,
  firstTruthyValueFrom,
  i18n,
  log
} from "./chunk-UVIAY6XA.js";
import {
  IconComponent
} from "./chunk-A2OXQWF6.js";
import {
  toasts
} from "./chunk-B2CDTQMA.js";
import "./chunk-YRZDBVH7.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
  TitleStrategy,
  provideRouter,
  withHashLocation,
  withNavigationErrorHandler,
  withRouterConfig,
  withViewTransitions
} from "./chunk-4YY5GWUA.js";
import {
  Component,
  DOCUMENT,
  EnvironmentInjector,
  ErrorHandler,
  Injectable,
  Injector,
  LOCALE_ID,
  NgModule,
  NgTemplateOutlet,
  ViewChild,
  afterEveryRender,
  bootstrapApplication,
  computed,
  effect,
  enableProdMode,
  inject,
  makeEnvironmentProviders,
  map,
  provideAppInitializer,
  provideEnvironmentInitializer,
  provideZonelessChangeDetection,
  setClassMetadata,
  setClassMetadataAsync,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefer,
  ɵɵdeferOnIdle,
  ɵɵdeferOnImmediate,
  ɵɵdeferWhen,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomTemplate,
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
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-NZQEE6TC.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/global-banner.component.ts
function GlobalBannerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1)(1, "div", 2);
  }
  if (rf & 2) {
    const bar_color_r1 = ctx;
    \u0275\u0275styleProp("background-color", bar_color_r1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", bar_color_r1);
  }
}
function GlobalBannerComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.banner()?.content || ctx_r2.banner()?.message, " ");
  }
}
function GlobalBannerComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.banner()?.content || ctx_r2.banner()?.message, " ");
  }
}
function GlobalBannerComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "icon", 4);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, GlobalBannerComponent_Conditional_1_Conditional_3_Template, 2, 1, "div", 5)(4, GlobalBannerComponent_Conditional_1_Conditional_4_Template, 2, 1, "div", 6);
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("click", function GlobalBannerComponent_Conditional_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.close());
    });
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bg-info", ctx_r2.banner().type === "info" || !ctx_r2.banner().type)("text-info-content", ctx_r2.banner().type === "info" || !ctx_r2.banner().type)("bg-warning", ctx_r2.banner().type === "warn")("text-warning-content", ctx_r2.banner().type === "warn")("bg-error", ctx_r2.banner().type === "error")("text-error-content", ctx_r2.banner().type === "error");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.type_icon());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.banner().type === "error" ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 15, "COMMON.CLOSE"));
  }
}
var BANNER_ICONS = {
  info: "info",
  warn: "warning",
  error: "error"
};
var GlobalBannerComponent = class _GlobalBannerComponent {
  constructor() {
    this._org = inject(OrganisationService);
    this._change = signal(
      0,
      ...ngDevMode ? [{ debugName: "_change" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_setup = signal(
      false,
      ...ngDevMode ? [{ debugName: "is_setup" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.banner = settingSignal("banner");
    this.environment_bar = settingSignal("environment_bar");
    this.type_icon = computed(
      () => BANNER_ICONS[this.banner()?.type ?? "info"] ?? BANNER_ICONS.info,
      ...ngDevMode ? [{ debugName: "type_icon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._environment_bar_padding = effect(
      () => {
        document.body.classList.toggle("has-environment-bar", !!this.environment_bar());
      },
      ...ngDevMode ? [{ debugName: "_environment_bar_padding" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._banner_key = computed(
      () => {
        const banner = this.banner();
        return banner?.id || banner?.content || banner?.message || "";
      },
      ...ngDevMode ? [{ debugName: "_banner_key" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_been_closed = computed(
      () => {
        if (!this.is_setup())
          return true;
        this._change();
        return !this.banner()?.content && !this.banner()?.message || localStorage.getItem("PLACE.last_banner") === this._banner_key();
      },
      ...ngDevMode ? [{ debugName: "has_been_closed" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await this._org.waitUntilInitialised();
    setTimeout(() => this.is_setup.set(true), 500);
  }
  async close() {
    localStorage.setItem("PLACE.last_banner", this._banner_key());
    this._change.set(Date.now());
  }
  static {
    this.\u0275fac = function GlobalBannerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GlobalBannerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlobalBannerComponent, selectors: [["global-banner"]], decls: 2, vars: 2, consts: [[1, "flex", "w-full", "items-center", "space-x-4", "p-4", "print:hidden", 3, "bg-info", "text-info-content", "bg-warning", "text-warning-content", "bg-error", "text-error-content"], ["aria-hidden", "true", 1, "environment-bar", "top-0", "print:hidden"], ["aria-hidden", "true", 1, "environment-bar", "bottom-0", "print:hidden"], [1, "flex", "w-full", "items-center", "space-x-4", "p-4", "print:hidden"], ["aria-hidden", "true", 1, "text-2xl"], ["role", "alert", 1, "flex-1"], ["announce", "", 1, "flex-1"], ["icon", "", "ripple", "", 3, "click"]], template: function GlobalBannerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, GlobalBannerComponent_Conditional_0_Template, 2, 4);
        \u0275\u0275conditionalCreate(1, GlobalBannerComponent_Conditional_1_Template, 9, 17, "div", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = ctx.environment_bar()) ? 0 : -1, tmp_0_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.has_been_closed() && ctx.banner() ? 1 : -1);
      }
    }, dependencies: [IconComponent, AnnounceDirective, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.environment-bar[_ngcontent-%COMP%] {\n  height: 0.5rem;\n  left: 0;\n  pointer-events: none;\n  position: fixed;\n  width: 100%;\n  z-index: 10000;\n}\n/*# sourceMappingURL=global-banner.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlobalBannerComponent, [{
    type: Component,
    args: [{ selector: "global-banner", template: `
        @if (environment_bar(); as bar_color) {
            <div
                aria-hidden="true"
                class="environment-bar top-0 print:hidden"
                [style.background-color]="bar_color"
            ></div>
            <div
                aria-hidden="true"
                class="environment-bar bottom-0 print:hidden"
                [style.background-color]="bar_color"
            ></div>
        }
        @if (!has_been_closed() && banner()) {
            <div
                class="flex w-full items-center space-x-4 p-4 print:hidden"
                [class.bg-info]="banner().type === 'info' || !banner().type"
                [class.text-info-content]="
                    banner().type === 'info' || !banner().type
                "
                [class.bg-warning]="banner().type === 'warn'"
                [class.text-warning-content]="banner().type === 'warn'"
                [class.bg-error]="banner().type === 'error'"
                [class.text-error-content]="banner().type === 'error'"
            >
                <icon aria-hidden="true" class="text-2xl">{{
                    type_icon()
                }}</icon>
                @if (banner().type === 'error') {
                    <div role="alert" class="flex-1">
                        {{ banner()?.content || banner()?.message }}
                    </div>
                } @else {
                    <div announce class="flex-1">
                        {{ banner()?.content || banner()?.message }}
                    </div>
                }
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    (click)="close()"
                >
                    <icon>close</icon>
                </button>
            </div>
        }
    `, imports: [IconComponent, TranslatePipe, AnnounceDirective], styles: ["/* angular:styles/component:css;48adc7ab23f963363b839300791bbdc46c1dcce0d1cc0ea0f3bb781a20fc7fbc;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/global-banner.component.ts */\n:host {\n  display: block;\n  width: 100%;\n}\n.environment-bar {\n  height: 0.5rem;\n  left: 0;\n  pointer-events: none;\n  position: fixed;\n  width: 100%;\n  z-index: 10000;\n}\n/*# sourceMappingURL=global-banner.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlobalBannerComponent, { className: "GlobalBannerComponent", filePath: "libs/components/src/lib/global-banner.component.ts", lineNumber: 97 });
})();

// libs/components/src/lib/service-worker-update-card.component.ts
function ServiceWorkerUpdateCardComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aside", 0)(1, "div", 1)(2, "h2", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 3);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 4);
    \u0275\u0275listener("click", function ServiceWorkerUpdateCardComponent_Conditional_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reloadApp());
    });
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8, "refresh");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 5);
    \u0275\u0275listener("click", function ServiceWorkerUpdateCardComponent_Conditional_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissed.set(true));
    });
    \u0275\u0275elementStart(10, "icon");
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const update_state_r3 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", update_state_r3.message || "Update available", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", update_state_r3.details || "Refresh the page to get the new version of the application", " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("title", update_state_r3.action || "Reload App")("aria-label", update_state_r3.action || "Reload App");
  }
}
var ServiceWorkerUpdateCardComponent = class _ServiceWorkerUpdateCardComponent {
  constructor() {
    this.update = serviceWorkerUpdate();
    this.dismissed = signal(
      false,
      ...ngDevMode ? [{ debugName: "dismissed" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  reloadApp() {
    location.reload();
  }
  static {
    this.\u0275fac = function ServiceWorkerUpdateCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ServiceWorkerUpdateCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServiceWorkerUpdateCardComponent, selectors: [["placeos-service-worker-update-card"]], decls: 1, vars: 1, consts: [["role", "status", 1, "border-base-300", "bg-base-100", "text-base-content", "pointer-events-auto", "fixed", "right-4", "bottom-4", "z-999", "flex", "w-[20rem]", "max-w-[calc(100vw-2rem)]", "items-center", "gap-3", "rounded-lg", "border", "p-4", "shadow-xl"], [1, "min-w-0", "flex-1"], [1, "m-0", "text-sm", "leading-tight", "font-medium"], [1, "m-0", "mt-1", "text-xs", "opacity-70"], ["icon", "", "default", "", 3, "click"], ["icon", "", "dismiss", "", "title", "Dismiss", "aria-label", "Dismiss", 3, "click"]], template: function ServiceWorkerUpdateCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, ServiceWorkerUpdateCardComponent_Conditional_0_Template, 12, 4, "aside", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional((tmp_0_0 = !ctx.dismissed() && ctx.update()) ? 0 : -1, tmp_0_0);
      }
    }, dependencies: [IconComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServiceWorkerUpdateCardComponent, [{
    type: Component,
    args: [{
      selector: "placeos-service-worker-update-card",
      template: `
        @if (!dismissed() && update(); as update_state) {
            <aside
                role="status"
                class="border-base-300 bg-base-100 text-base-content pointer-events-auto fixed right-4 bottom-4 z-999 flex w-[20rem] max-w-[calc(100vw-2rem)] items-center gap-3 rounded-lg border p-4 shadow-xl"
            >
                <div class="min-w-0 flex-1">
                    <h2 class="m-0 text-sm leading-tight font-medium">
                        {{ update_state.message || 'Update available' }}
                    </h2>
                    <p class="m-0 mt-1 text-xs opacity-70">
                        {{
                            update_state.details ||
                                'Refresh the page to get the new version of the application'
                        }}
                    </p>
                </div>
                <button
                    icon
                    default
                    [attr.title]="update_state.action || 'Reload App'"
                    [attr.aria-label]="update_state.action || 'Reload App'"
                    (click)="reloadApp()"
                >
                    <icon>refresh</icon>
                </button>
                <button
                    icon
                    dismiss
                    title="Dismiss"
                    aria-label="Dismiss"
                    (click)="dismissed.set(true)"
                >
                    <icon>close</icon>
                </button>
            </aside>
        }
    `,
      imports: [IconComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServiceWorkerUpdateCardComponent, { className: "ServiceWorkerUpdateCardComponent", filePath: "libs/components/src/lib/service-worker-update-card.component.ts", lineNumber: 52 });
})();

// libs/components/src/lib/global-loading.component.ts
var NativeDomainOverlayLoaderComponent_Conditional_0_Defer_1_DepsFn = () => [
  /* @ts-ignore */
  import("./native-domain-overlay.component-6ZFIZMUG.js").then((m) => m.NativeDomainOverlayComponent)
];
function NativeDomainOverlayLoaderComponent_Conditional_0_Defer_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "native-domain-overlay", 0);
    \u0275\u0275listener("domainSet", function NativeDomainOverlayLoaderComponent_Conditional_0_Defer_0_Template_native_domain_overlay_domainSet_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDomainSet());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("serverError", ctx_r1.domain_error())("autoAccept", ctx_r1.auto_confirm());
  }
}
function NativeDomainOverlayLoaderComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domTemplate(0, NativeDomainOverlayLoaderComponent_Conditional_0_Defer_0_Template, 1, 2);
    \u0275\u0275defer(1, 0, NativeDomainOverlayLoaderComponent_Conditional_0_Defer_1_DepsFn);
    \u0275\u0275deferOnImmediate();
  }
}
function GlobalLoadingComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.SERVER_DOWN"), " ");
  }
}
function GlobalLoadingComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "p", 4);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 5);
    \u0275\u0275listener("click", function GlobalLoadingComponent_Conditional_2_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.retry());
    });
    \u0275\u0275text(4, " Try again ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.initialisation_error(), " ");
  }
}
function GlobalLoadingComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 8);
    \u0275\u0275element(4, "app-progress-bar", 9);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.message(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 2, "COMMON.LOADING"));
  }
}
function GlobalLoadingComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275conditionalCreate(1, GlobalLoadingComponent_Conditional_2_Conditional_1_Template, 5, 1, "div", 3)(2, GlobalLoadingComponent_Conditional_2_Conditional_2_Template, 6, 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-image", ctx_r1.gradient() || null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.initialisation_error() ? 1 : 2);
  }
}
var BACKGROUND_SETTLED_CLASS = "background-settled";
var BACKGROUND_SETTLE_DELAY_MS = 3e3;
var GRADIENT_CACHE_KEY = "PLACEOS.loading_gradient";
var CSS_COLOUR = /^(#[0-9a-f]{3,8}|[a-z]+|(rgba?|hsla?|oklch|oklab)\([\w\s.,%/-]+\))$/i;
function loadingGradient(colours) {
  if (!Array.isArray(colours) || colours.length < 2)
    return "";
  const valid = colours.every((colour) => typeof colour === "string" && CSS_COLOUR.test(colour.trim()));
  return valid ? `linear-gradient(to right, ${colours.join(", ")})` : "";
}
var NativeDomainOverlayLoaderComponent = class _NativeDomainOverlayLoaderComponent {
  constructor() {
    this._placeos = inject(PlaceOS_Service);
    this.show = needsNativeDomain();
    this.domain_error = nativeDomainError();
    this.auto_confirm = autoConfirmNativeDomain();
  }
  onDomainSet() {
    this._placeos.onNativeDomainSet();
  }
  static {
    this.\u0275fac = function NativeDomainOverlayLoaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NativeDomainOverlayLoaderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NativeDomainOverlayLoaderComponent, selectors: [["native-domain-overlay-loader"]], decls: 1, vars: 1, consts: [[3, "domainSet", "serverError", "autoAccept"]], template: function NativeDomainOverlayLoaderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, NativeDomainOverlayLoaderComponent_Conditional_0_Template, 3, 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.show() ? 0 : -1);
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadataAsync(NativeDomainOverlayLoaderComponent, () => [
    /* @ts-ignore */
    import("./native-domain-overlay.component-6ZFIZMUG.js").then((m) => m.NativeDomainOverlayComponent)
  ], (NativeDomainOverlayComponent) => {
    setClassMetadata(NativeDomainOverlayLoaderComponent, [{
      type: Component,
      args: [{
        selector: "native-domain-overlay-loader",
        template: `
        @if (show()) {
            @defer (on immediate) {
                <native-domain-overlay
                    [serverError]="domain_error()"
                    [autoAccept]="auto_confirm()"
                    (domainSet)="onDomainSet()"
                ></native-domain-overlay>
            }
        }
    `,
        imports: [NativeDomainOverlayComponent]
      }]
    }], null, null);
  });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NativeDomainOverlayLoaderComponent, { className: "NativeDomainOverlayLoaderComponent", filePath: "libs/components/src/lib/global-loading.component.ts", lineNumber: 75 });
})();
var GlobalLoadingComponent = class _GlobalLoadingComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this.online = signal(
      true,
      ...ngDevMode ? [{ debugName: "online" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.connection_checked = signal(
      false,
      ...ngDevMode ? [{ debugName: "connection_checked" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._needs_domain = needsNativeDomain();
    this.show_server_down = computed(
      () => this.connection_checked() && !this.online() && !this._needs_domain(),
      ...ngDevMode ? [{ debugName: "show_server_down" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.message = getLoadingMessage();
    this.initialisation_error = initialisationFailure();
    this.initialisation_complete = initialisationComplete();
    this.loading = computed(
      () => !this.initialisation_complete(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.visible = computed(
      () => this.loading() || !!this.initialisation_error(),
      ...ngDevMode ? [{ debugName: "visible" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.gradient = signal(
      localStorage.getItem(GRADIENT_CACHE_KEY) || "",
      ...ngDevMode ? [{ debugName: "gradient" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._settle_background = effect(
      () => {
        const root = document.documentElement;
        if (this.visible()) {
          this.clearTimeout("settle-background");
          root.classList.remove(BACKGROUND_SETTLED_CLASS);
          return;
        }
        this.timeout("settle-background", () => root.classList.add(BACKGROUND_SETTLED_CLASS), BACKGROUND_SETTLE_DELAY_MS);
      },
      ...ngDevMode ? [{ debugName: "_settle_background" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._track_online = effect(
      () => {
        const is_online = onlineState()();
        untracked(() => {
          this.online.set(is_online);
          if (is_online) {
            this.connection_checked.set(true);
            this.clearTimeout("initial-connection");
          }
          this.updateGradient();
        });
      },
      ...ngDevMode ? [{ debugName: "_track_online" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  retry() {
    retryInitialisation();
  }
  ngOnInit() {
    this.timeout("initial-connection", () => {
      this.online.set(onlineState()());
      this.connection_checked.set(true);
    }, 5e3);
  }
  /**
   * Settings load after this screen shows, so the colours come from the
   * domain. Keeps the last known gradient until the domain loads.
   */
  updateGradient() {
    const domain = authority();
    if (!domain)
      return;
    const gradient = loadingGradient(domain.config?.loading_gradient);
    if (gradient === this.gradient())
      return;
    this.gradient.set(gradient);
    localStorage.setItem(GRADIENT_CACHE_KEY, gradient);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275GlobalLoadingComponent_BaseFactory;
      return function GlobalLoadingComponent_Factory(__ngFactoryType__) {
        return (\u0275GlobalLoadingComponent_BaseFactory || (\u0275GlobalLoadingComponent_BaseFactory = \u0275\u0275getInheritedFactory(_GlobalLoadingComponent)))(__ngFactoryType__ || _GlobalLoadingComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlobalLoadingComponent, selectors: [["global-loading"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 2, consts: [["role", "alert", 1, "bg-error", "fixed", "top-2", "left-1/2", "z-9999", "-translate-x-1/2", "rounded-3xl", "px-4", "py-2", "text-xs", "text-white", "shadow-sm"], ["loader", "", 1, "bg-base-300", "pointer-events-auto", "fixed", "inset-0", "z-9998", "flex", "flex-col", "items-center", "justify-end", "space-y-2", "p-4", 3, "background-image"], ["loader", "", 1, "bg-base-300", "pointer-events-auto", "fixed", "inset-0", "z-9998", "flex", "flex-col", "items-center", "justify-end", "space-y-2", "p-4"], [1, "border-base-300", "bg-base-100", "w-[24rem]", "max-w-[calc(100vw-2rem)]", "rounded-lg", "border", "p-4", "text-center", "text-xs", "shadow-sm"], ["initialisation-error", "", "role", "alert"], ["type", "button", 1, "bg-primary", "text-primary-content", "mt-3", "rounded", "px-4", "py-2", 3, "click"], [1, "border-base-300", "bg-base-100", "w-[24rem]", "max-w-[calc(100vw-2rem)]", "rounded-lg", "border", "p-2", "text-center", "text-xs", "shadow-sm"], ["role", "status", 1, "text-center", "font-mono"], [1, "border-base-300", "w-[24rem]", "max-w-[calc(100vw-2rem)]", "overflow-hidden", "rounded-full", "border", "shadow-sm"], [1, "scale-150", "rounded-sm"]], template: function GlobalLoadingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "native-domain-overlay-loader");
        \u0275\u0275conditionalCreate(1, GlobalLoadingComponent_Conditional_1_Template, 3, 3, "div", 0);
        \u0275\u0275conditionalCreate(2, GlobalLoadingComponent_Conditional_2_Template, 3, 3, "div", 1);
        \u0275\u0275element(3, "placeos-service-worker-update-card");
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_server_down() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.visible() ? 2 : -1);
      }
    }, dependencies: [
      ProgressBarComponent,
      NativeDomainOverlayLoaderComponent,
      ServiceWorkerUpdateCardComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  pointer-events: none;\n}\n[loader][_ngcontent-%COMP%] {\n  background-image:\n    linear-gradient(\n      to right,\n      #0d47a1 0%,\n      #2196f3 100%);\n}\n/*# sourceMappingURL=global-loading.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlobalLoadingComponent, [{
    type: Component,
    args: [{ selector: "global-loading", template: `
        <native-domain-overlay-loader />
        @if (show_server_down()) {
            <div
                role="alert"
                class="bg-error fixed top-2 left-1/2 z-9999 -translate-x-1/2 rounded-3xl px-4 py-2 text-xs text-white shadow-sm"
            >
                {{ 'COMMON.SERVER_DOWN' | translate }}
            </div>
        }
        @if (visible()) {
            <div
                loader
                class="bg-base-300 pointer-events-auto fixed inset-0 z-9998 flex flex-col items-center justify-end space-y-2 p-4"
                [style.background-image]="gradient() || null"
            >
                @if (initialisation_error()) {
                    <div
                        class="border-base-300 bg-base-100 w-[24rem] max-w-[calc(100vw-2rem)] rounded-lg border p-4 text-center text-xs shadow-sm"
                    >
                        <p initialisation-error role="alert">
                            {{ initialisation_error() }}
                        </p>
                        <button
                            type="button"
                            class="bg-primary text-primary-content mt-3 rounded px-4 py-2"
                            (click)="retry()"
                        >
                            Try again
                        </button>
                    </div>
                } @else {
                    <div
                        class="border-base-300 bg-base-100 w-[24rem] max-w-[calc(100vw-2rem)] rounded-lg border p-2 text-center text-xs shadow-sm"
                    >
                        <p role="status" class="text-center font-mono">
                            {{ message() }}
                        </p>
                    </div>
                    <div
                        class="border-base-300 w-[24rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-full border shadow-sm"
                    >
                        <app-progress-bar
                            class="scale-150 rounded-sm"
                            [attr.aria-label]="'COMMON.LOADING' | translate"
                        ></app-progress-bar>
                    </div>
                }
            </div>
        }
        <placeos-service-worker-update-card />
    `, imports: [
      ProgressBarComponent,
      NativeDomainOverlayLoaderComponent,
      ServiceWorkerUpdateCardComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;20ed35e4d9331eb05f75050b4db1abf21c3efcb5c2a33e67ac0f1efe2c3a5f59;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/global-loading.component.ts */\n:host {\n  pointer-events: none;\n}\n[loader] {\n  background-image:\n    linear-gradient(\n      to right,\n      #0d47a1 0%,\n      #2196f3 100%);\n}\n/*# sourceMappingURL=global-loading.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlobalLoadingComponent, { className: "GlobalLoadingComponent", filePath: "libs/components/src/lib/global-loading.component.ts", lineNumber: 163 });
})();

// libs/components/src/lib/misconfigured.component.ts
var MisconfiguredComponent = class _MisconfiguredComponent {
  static {
    this.\u0275fac = function MisconfiguredComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MisconfiguredComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MisconfiguredComponent, selectors: [["app-misconfigured"]], decls: 10, vars: 9, consts: [["content", "", 1, "border-base-200", "bg-base-100", "text-base-content", "m-4", "rounded-sm", "border", "p-4", "text-center", "shadow-sm"], [1, "text-2xl"], [1, "py-4"]], template: function MisconfiguredComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(4, "p", 2);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(7, "p");
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275domElementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "COMMON.MISCONFIGURED_TITLE"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "COMMON.MISCONFIGURED_MSG"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 7, "COMMON.MISCONFIGURED_CONTACT"));
      }
    }, dependencies: [TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n[content][_ngcontent-%COMP%] {\n  width: 28em;\n  max-width: calc(100vw - 1rem);\n}\n/*# sourceMappingURL=misconfigured.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MisconfiguredComponent, [{
    type: Component,
    args: [{ selector: "app-misconfigured", template: `
        <div
            content
            class="border-base-200 bg-base-100 text-base-content m-4 rounded-sm border p-4 text-center shadow-sm"
        >
            <h3 class="text-2xl">
                {{ 'COMMON.MISCONFIGURED_TITLE' | translate }}
            </h3>
            <p class="py-4">
                {{ 'COMMON.MISCONFIGURED_MSG' | translate }}
            </p>
            <p>{{ 'COMMON.MISCONFIGURED_CONTACT' | translate }}</p>
        </div>
    `, imports: [TranslatePipe], styles: ["/* angular:styles/component:css;fd237c457decefd8e82dcc0faf53b9947137897eac5546470693a17b85a6d757;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/misconfigured.component.ts */\n:host {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n[content] {\n  width: 28em;\n  max-width: calc(100vw - 1rem);\n}\n/*# sourceMappingURL=misconfigured.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MisconfiguredComponent, { className: "MisconfiguredComponent", filePath: "libs/components/src/lib/misconfigured.component.ts", lineNumber: 36 });
})();

// libs/components/src/lib/redirect.component.ts
var RedirectComponent = class _RedirectComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._router = inject(Router);
  }
  async ngOnInit() {
    await firstTruthyValueFrom(this._settings.initialised);
    await this._org.waitUntilInitialised();
    if (!this._settings.get("app.default_route"))
      return;
    this._router.navigate(this._settings.get("app.default_route").split("/"), { replaceUrl: true });
  }
  static {
    this.\u0275fac = function RedirectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RedirectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RedirectComponent, selectors: [["page-redirect"]], decls: 0, vars: 0, template: function RedirectComponent_Template(rf, ctx) {
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RedirectComponent, [{
    type: Component,
    args: [{ selector: "page-redirect", template: `` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RedirectComponent, { className: "RedirectComponent", filePath: "libs/components/src/lib/redirect.component.ts", lineNumber: 15 });
})();

// libs/components/src/lib/unauthorised.component.ts
var _c0 = () => ["/"];
var UnauthorisedComponent = class _UnauthorisedComponent {
  static {
    this.\u0275fac = function UnauthorisedComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UnauthorisedComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UnauthorisedComponent, selectors: [["app-unauthorised"]], decls: 15, vars: 11, consts: [["unauthorised", "", 1, "absolute", "inset-0"], [1, "border-base-300", "bg-base-100", "text-base-content", "mx-auto", "my-4", "flex", "w-104", "max-w-[calc(100%-1rem)]", "flex-col", "gap-2", "rounded-xl", "border", "p-4", "text-center", "shadow-lg"], [1, "text-4xl"], [1, "py-4"], ["btn", "", 3, "routerLink"]], template: function UnauthorisedComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "403");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "h3");
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 3);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p");
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "a", 4);
        \u0275\u0275text(14, "Try Again");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, "COMMON.FORBIDDEN"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 6, "COMMON.INVALID_PAGE_PERMISSIONS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 8, "COMMON.CONTACT_ADMIN"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(10, _c0));
      }
    }, dependencies: [RouterLink, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n[unauthorised][_ngcontent-%COMP%] {\n  background-image:\n    linear-gradient(\n      to right,\n      #c62828 0%,\n      #ef5350 100%);\n}\n/*# sourceMappingURL=unauthorised.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UnauthorisedComponent, [{
    type: Component,
    args: [{ selector: "app-unauthorised", template: `
        <div unauthorised class="absolute inset-0">
            <div
                class="border-base-300 bg-base-100 text-base-content mx-auto my-4 flex w-104 max-w-[calc(100%-1rem)] flex-col gap-2 rounded-xl border p-4 text-center shadow-lg"
            >
                <h1 class="text-4xl">403</h1>
                <h3>{{ 'COMMON.FORBIDDEN' | translate }}</h3>
                <p class="py-4">
                    {{ 'COMMON.INVALID_PAGE_PERMISSIONS' | translate }}
                </p>
                <p>
                    {{ 'COMMON.CONTACT_ADMIN' | translate }}
                </p>
                <a btn [routerLink]="['/']">Try Again</a>
            </div>
        </div>
    `, imports: [TranslatePipe, RouterLink], styles: ["/* angular:styles/component:css;9e56e45d1ecd17d612bec636f553ceddd9b98cd2552edbd57d59534065beeefe;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/unauthorised.component.ts */\n:host {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n[unauthorised] {\n  background-image:\n    linear-gradient(\n      to right,\n      #c62828 0%,\n      #ef5350 100%);\n}\n/*# sourceMappingURL=unauthorised.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UnauthorisedComponent, { className: "UnauthorisedComponent", filePath: "libs/components/src/lib/unauthorised.component.ts", lineNumber: 43 });
})();

// libs/components/src/lib/authorised-user.guard.ts
var OFFLINE_FALLBACK_DELAY = 20 * 1e3;
function hasCachedCredentials() {
  try {
    return !!token();
  } catch {
    return false;
  }
}
function resolvedWithin(promise, delay) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), delay);
    promise.then(() => {
      clearTimeout(timer);
      resolve(true);
    }, () => {
      clearTimeout(timer);
      resolve(false);
    });
  });
}
var PLACEOS_APP_ACCESS = class {
};
var AuthorisedUserGuard = class _AuthorisedUserGuard {
  constructor() {
    this._router = inject(Router);
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._injector = inject(Injector);
    this._access = inject(PLACEOS_APP_ACCESS, { optional: true });
  }
  async canActivate(_next, _state) {
    return this.checkUser();
  }
  async canLoad(_route, _segments) {
    return this.checkUser();
  }
  async canActivateChild(_next, _state) {
    return this.checkUser();
  }
  async checkUser() {
    const state_ready = await this.waitForBackend(Promise.all([
      this._org.waitUntilInitialised(),
      firstValueWhere(user_groups_loaded, Boolean, this._injector)
    ]));
    if (!state_ready)
      return this.offlineAccess();
    const groups = this._access?.group ? [this._access.group] : this._settings.get("app.allow_access_groups") || [];
    const use_group_subsystem_access = await this.useGroupSubsystemAccess();
    let can_activate = false;
    if (use_group_subsystem_access) {
      const user = await this.waitForUser();
      if (!user)
        return this.offlineAccess();
      if (user_groups_failed())
        return this.offlineAccess();
      can_activate = this.checkSubsystemAccess(user);
      log("ACCESS", "Checking subsystem access", can_activate);
    } else if (!groups.length) {
      can_activate = true;
      log("ACCESS", "No access groups", can_activate);
    } else {
      const user = await this.waitForUser();
      if (!user)
        return this.offlineAccess();
      can_activate = !!(user && groups.find((_) => user.groups.includes(_)));
      log("ACCESS", "Checking access groups", can_activate);
    }
    this.storeDecision(!!can_activate);
    if (!can_activate) {
      this._router.navigate(["/unauthorised"]);
    }
    return !!can_activate;
  }
  /** Local storage key for this app's last online access decision */
  get _decision_key() {
    return `PLACEOS.access_allowed.${this._settings.app_name || ""}`;
  }
  /** Store the access decision, for use when the backend cannot be reached */
  storeDecision(allowed) {
    try {
      localStorage.setItem(this._decision_key, allowed ? "1" : "0");
    } catch {
    }
  }
  /** Whether the last online check on this device denied access */
  wasDenied() {
    try {
      return localStorage.getItem(this._decision_key) === "0";
    } catch {
      return false;
    }
  }
  /** The active user, or null if the backend could not be reached in time */
  async waitForUser() {
    const online = await this.waitForBackend(waitForOnline());
    if (!online)
      return null;
    let user = null;
    const loaded = await this.waitForBackend(firstTruthyValueFrom(current_user).then((_) => user = _));
    return loaded ? user : null;
  }
  async waitForBackend(promise) {
    return resolvedWithin(promise, OFFLINE_FALLBACK_DELAY);
  }
  /**
   * Access decision for when the backend cannot be reached, or the user's
   * permissions failed to load. Waiting forever, or a refusal, leaves a
   * fixed device on a loading or 403 screen with no way back, so a device
   * that has authenticated before is allowed through on its cached
   * session, unless the last online check on this device denied access.
   * Every API call it then makes is still checked by the server.
   */
  offlineAccess() {
    if (hasCachedCredentials() && !this.wasDenied()) {
      log("ACCESS", "Backend unreachable. Continuing with cached credentials.");
      return true;
    }
    log("ACCESS", "Backend unreachable and no cached credentials.", void 0, "warn");
    this._router.navigate(["/unauthorised"]);
    return false;
  }
  async useGroupSubsystemAccess() {
    const value = authority()?.config?.["use_group_subsystem_access"];
    return value === true || value === "true";
  }
  checkSubsystemAccess(user) {
    if (!user)
      return false;
    const subsystem = `${this._settings.get("app.access_subsystem") || ""}`.trim();
    const app_name = (subsystem || `${this._settings.app_name || ""}`).trim().toLowerCase();
    if (!app_name)
      return false;
    return hasPermission(app_name, GroupPermission.Read);
  }
  static {
    this.\u0275fac = function AuthorisedUserGuard_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthorisedUserGuard)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthorisedUserGuard, factory: _AuthorisedUserGuard.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthorisedUserGuard, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// libs/components/src/lib/controls/menu-escape.ts
var _installed = /* @__PURE__ */ new WeakSet();
function installMenuEscapeGuard(doc) {
  if (_installed.has(doc))
    return;
  _installed.add(doc);
  doc.body.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !event.defaultPrevented)
      return;
    const target = event.target;
    if (target?.closest?.(".cdk-menu, .cdk-menu-bar")) {
      event.stopImmediatePropagation();
    }
  });
}

// libs/components/src/lib/controls/ripple.ts
var RIPPLE_MS = 500;
var _installed2 = /* @__PURE__ */ new WeakSet();
var _timers = /* @__PURE__ */ new WeakMap();
function installRipple(doc) {
  if (_installed2.has(doc))
    return;
  _installed2.add(doc);
  const reduce_motion = doc.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)");
  doc.addEventListener("pointerdown", (event) => {
    const target = event.target;
    const host = target?.closest?.("[ripple]");
    if (!host || host.getAttribute("ripple") === "false" || host.matches(':disabled, [disabled]:not([disabled="false"])') || reduce_motion?.matches) {
      return;
    }
    const rect = host.getBoundingClientRect();
    const size = Math.hypot(rect.width, rect.height) * 2;
    host.style.setProperty("--ripple-size", `${size}px`);
    host.style.setProperty("--ripple-x", `${event.clientX - rect.left - size / 2}px`);
    host.style.setProperty("--ripple-y", `${event.clientY - rect.top - size / 2}px`);
    host.classList.remove("rippling");
    void host.offsetWidth;
    host.classList.add("rippling");
    clearTimeout(_timers.get(host));
    _timers.set(host, setTimeout(() => host.classList.remove("rippling"), RIPPLE_MS));
  }, { passive: true });
}

// libs/components/src/lib/controls/provide-controls.ts
function provideControls() {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      const doc = inject(DOCUMENT);
      installRipple(doc);
      installMenuEscapeGuard(doc);
      const injector = inject(EnvironmentInjector);
      const watcher = effect(() => {
        if (!toasts().length)
          return;
        watcher.destroy();
        import("./toast-outlet-V7CVGD3I.js").then(({ attachToastOutlet }) => attachToastOutlet(injector), (error) => console.error("Failed to load the toasts", error));
      }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "watcher" } : (
        /* istanbul ignore next */
        {}
      )), { injector }));
    })
  ]);
}

// node_modules/@angular/cdk/fesm2022/layout.mjs
var LayoutModule = class _LayoutModule {
  static \u0275fac = function LayoutModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LayoutModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _LayoutModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LayoutModule, [{
    type: NgModule,
    args: [{}]
  }], null, null);
})();

// apps/workplace/src/app/components/sidebar.component.ts
var _c02 = ["nav"];
var _c1 = () => ["/-"];
var _c2 = (a0) => ({ route: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function SidebarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.title());
  }
}
function SidebarComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "button", 13);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function SidebarComponent_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openSearch());
    });
    \u0275\u0275elementStart(3, "icon", 14);
    \u0275\u0275text(4, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 15);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "kbd", 16);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-base-200", !ctx_r1.search_active())("hover:bg-base-300", !ctx_r1.search_active())("bg-secondary", ctx_r1.search_active())("text-secondary-content", ctx_r1.search_active());
    \u0275\u0275property("appTooltip", ctx_r1.search_tooltip())("appTooltipDisabled", ctx_r1.wide());
    \u0275\u0275attribute("aria-expanded", ctx_r1.search_active())("aria-label", \u0275\u0275pipeBind1(2, 14, "APP.WORKPLACE.GLOBAL_SEARCH_LABEL"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 16, "APP.WORKPLACE.SEARCH_OPEN"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.shortcut);
  }
}
function SidebarComponent_For_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 17);
    \u0275\u0275elementContainer(1, 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const link_contents_r5 = \u0275\u0275reference(17);
    \u0275\u0275property("name", "nav-" + route_r4.id)("href", route_r4.url, \u0275\u0275sanitizeUrl)("appTooltip", route_r4.name)("appTooltipDisabled", ctx_r1.wide());
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", link_contents_r5)("ngTemplateOutletContext", \u0275\u0275pureFunction1(6, _c2, route_r4));
  }
}
function SidebarComponent_For_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18);
    \u0275\u0275elementContainer(1, 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const link_contents_r5 = \u0275\u0275reference(17);
    \u0275\u0275property("name", "nav-" + route_r4.id)("routerLink", route_r4.route)("appTooltip", route_r4.name)("appTooltipDisabled", ctx_r1.wide());
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", link_contents_r5)("ngTemplateOutletContext", \u0275\u0275pureFunction1(6, _c2, route_r4));
  }
}
function SidebarComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SidebarComponent_For_8_Conditional_0_Template, 2, 8, "a", 17)(1, SidebarComponent_For_8_Conditional_1_Template, 2, 8, "a", 18);
  }
  if (rf & 2) {
    const route_r4 = ctx.$implicit;
    \u0275\u0275conditional(route_r4.external ? 0 : 1);
  }
}
function SidebarComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "icon", 21);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 5);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r7 = ctx.route;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(route_r7.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(route_r7.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(route_r7.name);
  }
}
var WIDE_QUERY = "(min-width: 1024px)";
var SidebarComponent = class _SidebarComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._dialog = inject(Dialog);
    this._overlay = inject(Overlay);
    this.visible_routes = navRoutes().visible_routes;
    this.user = userSignal();
    this.logo = themedLogo();
    this._global_search = settingSignal("global_search", true);
    this.search = computed(
      () => this._global_search() !== false,
      ...ngDevMode ? [{ debugName: "search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.menu_label = computed(
      () => i18n("APP.WORKPLACE.MENU"),
      ...ngDevMode ? [{ debugName: "menu_label" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.shortcut = SEARCH_SHORTCUT;
    this.search_active = searchPaletteOpen();
    this.search_tooltip = computed(
      () => `${i18n("APP.WORKPLACE.SEARCH_OPEN")} (${this.shortcut})`,
      ...ngDevMode ? [{ debugName: "search_tooltip" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wide = toSignal(inject(BreakpointObserver).observe(WIDE_QUERY).pipe(map((state) => state.matches)), { initialValue: false });
    this.indicator = signal({ top: 0, height: 0, visible: false, animate: false }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "indicator" } : (
      /* istanbul ignore next */
      {}
    )), { equal: (a, b) => a.top === b.top && a.height === b.height && a.visible === b.visible && a.animate === b.animate }));
    this._nav = viewChild.required(
      "nav",
      ...ngDevMode ? [{ debugName: "_nav" }] : (
        /* istanbul ignore next */
        []
      )
    );
    afterEveryRender({
      read: () => {
        const link = this._nav().nativeElement.querySelector("a.active");
        const last = this.indicator();
        this.indicator.set(link ? {
          top: link.offsetTop,
          height: link.offsetHeight,
          visible: true,
          // With no last place, show the first place at once
          animate: last.height > 0
        } : __spreadProps(__spreadValues({}, last), { visible: false }));
      }
    });
  }
  /** ⌘K and Ctrl+K are handled by the search button of the hidden topbar */
  openSearch() {
    openSearchPalette(this._dialog, this._overlay);
  }
  /** Text of the page title setting */
  title() {
    return this._settings.value("page_title");
  }
  static {
    this.\u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SidebarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["workplace-sidebar"]], viewQuery: function SidebarComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._nav, _c02, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, hostAttrs: [1, "border-base-200", "bg-base-100", "relative", "z-50", "hidden", "h-full", "w-16", "shrink-0", "flex-col", "border-r", "pt-[env(safe-area-inset-top)]", "pb-[env(safe-area-inset-bottom)]", "pl-[env(safe-area-inset-left)]", "shadow-sm", "sm:flex", "lg:w-60"], decls: 18, vars: 16, consts: [["nav", ""], ["user_controls", ""], ["link_contents", ""], ["name", "nav-logo", 1, "flex", "min-h-14", "items-center", "gap-2", "px-3", "py-2", 3, "routerLink"], ["auth", "", "alt", "Logo", 1, "max-h-10", "max-w-full", "object-contain", "lg:max-w-36", 3, "source"], [1, "hidden", "truncate", "lg:block"], [1, "px-2", "pb-1"], [1, "relative", "isolate", "flex", "flex-1", "flex-col", "gap-1", "overflow-y-auto", "px-2", "py-2"], ["nav-indicator", "", "aria-hidden", "true"], ["ripple", "", 1, "border-base-200", "hover:bg-base-200", "flex", "items-center", "gap-3", "border-t", "p-3", "transition-colors"], [1, "relative", "z-10"], [3, "user"], ["type", "button", "tabindex", "-1", "aria-hidden", "true", "name", "user-section", 1, "min-w-0", "flex-1", "cursor-pointer", "text-left", "text-sm", "before:absolute", "before:inset-0", 3, "click"], ["ripple", "", "type", "button", "name", "global-search", "aria-haspopup", "dialog", "appTooltipPosition", "right", 1, "flex", "h-10", "w-full", "items-center", "justify-center", "gap-2", "rounded-lg", "lg:justify-start", "lg:px-3", 3, "click", "appTooltip", "appTooltipDisabled"], ["aria-hidden", "true", 1, "text-xl", "opacity-70"], [1, "hidden", "flex-1", "text-left", "text-sm", "opacity-60", "lg:block"], [1, "hidden", "rounded", "border", "border-current", "px-1.5", "text-xs", "opacity-60", "lg:block"], ["ripple", "", "target", "_blank", "rel", "noopener noreferrer", "appTooltipPosition", "right", 3, "name", "href", "appTooltip", "appTooltipDisabled"], ["ripple", "", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", "appTooltipPosition", "right", 3, "name", "routerLink", "appTooltip", "appTooltipDisabled"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], ["filled", "", "aria-hidden", "true", 1, "text-xl"], ["outline", "", "className", "material-symbols-outlined", "aria-hidden", "true", 1, "text-xl"]], template: function SidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "a", 3);
        \u0275\u0275element(1, "img", 4);
        \u0275\u0275conditionalCreate(2, SidebarComponent_Conditional_2_Template, 2, 1, "span", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, SidebarComponent_Conditional_3_Template, 10, 18, "div", 6);
        \u0275\u0275elementStart(4, "nav", 7, 0);
        \u0275\u0275element(6, "span", 8);
        \u0275\u0275repeaterCreate(7, SidebarComponent_For_8_Template, 2, 1, null, null, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 9)(10, "user-controls-sidebar", 10, 1);
        \u0275\u0275element(12, "a-user-avatar", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "button", 12);
        \u0275\u0275listener("click", function SidebarComponent_Template_button_click_13_listener() {
          \u0275\u0275restoreView(_r1);
          const user_controls_r6 = \u0275\u0275reference(11);
          return \u0275\u0275resetView(user_controls_r6.open());
        });
        \u0275\u0275elementStart(14, "span", 5);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(16, SidebarComponent_ng_template_16_Template, 6, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(15, _c1));
        \u0275\u0275advance();
        \u0275\u0275property("source", ctx.logo());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.title() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.search() ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", ctx.menu_label());
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("transform", "translateY(" + ctx.indicator().top + "px)")("height", ctx.indicator().height, "px")("opacity", ctx.indicator().visible ? 1 : 0)("transition", ctx.indicator().animate ? null : "none");
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.visible_routes());
        \u0275\u0275advance(5);
        \u0275\u0275property("user", ctx.user());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.user().name);
      }
    }, dependencies: [
      AuthenticatedImageDirective,
      IconComponent,
      NgTemplateOutlet,
      RouterModule,
      RouterLink,
      RouterLinkActive,
      TooltipDirective,
      UserAvatarComponent,
      UserControlsSidebarComponent,
      TranslatePipe
    ], styles: ["\n[nav-indicator][_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  inset-inline: 0.5rem;\n  z-index: -1;\n  border-radius: 0.5rem;\n  background-color: color-mix(in srgb, var(--%NS%secondary) 12%, transparent);\n  transition:\n    transform 200ms cubic-bezier(0.2, 0, 0, 1),\n    height 200ms cubic-bezier(0.2, 0, 0, 1),\n    opacity 150ms;\n}\n@media (prefers-reduced-motion: reduce) {\n  [nav-indicator][_ngcontent-%COMP%] {\n    transition: none !important;\n  }\n}\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  min-height: 2.75rem;\n  padding: 0 0.75rem;\n  border-radius: 0.5rem;\n  opacity: 0.7;\n  transition: color 150ms, opacity 150ms;\n}\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%base-200);\n  opacity: 1;\n}\nnav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  background-color: transparent;\n  color: var(--%NS%secondary);\n  font-weight: 500;\n  opacity: 1;\n}\n@media (min-width: 1024px) {\n  nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n}\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not(.active)   [filled][_ngcontent-%COMP%], \nnav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]   [outline][_ngcontent-%COMP%] {\n  display: none;\n}\n/*# sourceMappingURL=sidebar.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarComponent, [{
    type: Component,
    args: [{ selector: "workplace-sidebar", host: {
      class: "border-base-200 bg-base-100 relative z-50 hidden h-full w-16 shrink-0 flex-col border-r pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] shadow-sm sm:flex lg:w-60"
    }, template: `
        <a
            name="nav-logo"
            class="flex min-h-14 items-center gap-2 px-3 py-2"
            [routerLink]="['/-']"
        >
            <img
                auth
                class="max-h-10 max-w-full object-contain lg:max-w-36"
                alt="Logo"
                [source]="logo()"
            />
            @if (title()) {
                <span class="hidden truncate lg:block">{{ title() }}</span>
            }
        </a>
        @if (search()) {
            <div class="px-2 pb-1">
                <button
                    ripple
                    type="button"
                    name="global-search"
                    aria-haspopup="dialog"
                    class="flex h-10 w-full items-center justify-center gap-2 rounded-lg lg:justify-start lg:px-3"
                    [class.bg-base-200]="!search_active()"
                    [class.hover:bg-base-300]="!search_active()"
                    [class.bg-secondary]="search_active()"
                    [class.text-secondary-content]="search_active()"
                    [attr.aria-expanded]="search_active()"
                    [attr.aria-label]="
                        'APP.WORKPLACE.GLOBAL_SEARCH_LABEL' | translate
                    "
                    [appTooltip]="search_tooltip()"
                    [appTooltipDisabled]="wide()"
                    appTooltipPosition="right"
                    (click)="openSearch()"
                >
                    <icon class="text-xl opacity-70" aria-hidden="true"
                        >search</icon
                    >
                    <span
                        class="hidden flex-1 text-left text-sm opacity-60 lg:block"
                        >{{ 'APP.WORKPLACE.SEARCH_OPEN' | translate }}</span
                    >
                    <kbd
                        class="hidden rounded border border-current px-1.5 text-xs opacity-60 lg:block"
                        >{{ shortcut }}</kbd
                    >
                </button>
            </div>
        }
        <nav
            #nav
            class="relative isolate flex flex-1 flex-col gap-1 overflow-y-auto px-2 py-2"
            [attr.aria-label]="menu_label()"
        >
            <!-- Slides behind the links to the active link. It stays when no
                 link is active, so it can slide from where it was. -->
            <span
                nav-indicator
                aria-hidden="true"
                [style.transform]="'translateY(' + indicator().top + 'px)'"
                [style.height.px]="indicator().height"
                [style.opacity]="indicator().visible ? 1 : 0"
                [style.transition]="indicator().animate ? null : 'none'"
            ></span>
            @for (route of visible_routes(); track route.id) {
                @if (route.external) {
                    <a
                        ripple
                        [name]="'nav-' + route.id"
                        [href]="route.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        [appTooltip]="route.name"
                        [appTooltipDisabled]="wide()"
                        appTooltipPosition="right"
                    >
                        <ng-container
                            [ngTemplateOutlet]="link_contents"
                            [ngTemplateOutletContext]="{ route }"
                        />
                    </a>
                } @else {
                    <a
                        ripple
                        [name]="'nav-' + route.id"
                        [routerLink]="route.route"
                        routerLinkActive="active"
                        ariaCurrentWhenActive="page"
                        [appTooltip]="route.name"
                        [appTooltipDisabled]="wide()"
                        appTooltipPosition="right"
                    >
                        <ng-container
                            [ngTemplateOutlet]="link_contents"
                            [ngTemplateOutletContext]="{ route }"
                        />
                    </a>
                }
            }
        </nav>
        <div
            ripple
            class="border-base-200 hover:bg-base-200 flex items-center gap-3 border-t p-3 transition-colors"
        >
            <user-controls-sidebar #user_controls class="relative z-10">
                <a-user-avatar [user]="user()" />
            </user-controls-sidebar>
            <!-- Mouse target that covers the whole section. Keyboard and
                 screen reader users use the avatar button -->
            <button
                type="button"
                tabindex="-1"
                aria-hidden="true"
                name="user-section"
                class="min-w-0 flex-1 cursor-pointer text-left text-sm before:absolute before:inset-0"
                (click)="user_controls.open()"
            >
                <span class="hidden truncate lg:block">{{ user().name }}</span>
            </button>
        </div>
        <ng-template #link_contents let-route="route">
            <icon filled class="text-xl" aria-hidden="true">{{
                route.icon
            }}</icon>
            <icon
                outline
                className="material-symbols-outlined"
                class="text-xl"
                aria-hidden="true"
                >{{ route.icon }}</icon
            >
            <span class="hidden truncate lg:block">{{ route.name }}</span>
        </ng-template>
    `, imports: [
      AuthenticatedImageDirective,
      IconComponent,
      NgTemplateOutlet,
      RouterModule,
      TooltipDirective,
      TranslatePipe,
      UserAvatarComponent,
      UserControlsSidebarComponent
    ], styles: ["/* angular:styles/component:css;c18a845cad9090d2f36ee87f14f1a19fd1a51f25eb46182c649fb78d92b3f80b;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/components/sidebar.component.ts */\n[nav-indicator] {\n  position: absolute;\n  top: 0;\n  inset-inline: 0.5rem;\n  z-index: -1;\n  border-radius: 0.5rem;\n  background-color: color-mix(in srgb, var(--secondary) 12%, transparent);\n  transition:\n    transform 200ms cubic-bezier(0.2, 0, 0, 1),\n    height 200ms cubic-bezier(0.2, 0, 0, 1),\n    opacity 150ms;\n}\n@media (prefers-reduced-motion: reduce) {\n  [nav-indicator] {\n    transition: none !important;\n  }\n}\nnav a {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  min-height: 2.75rem;\n  padding: 0 0.75rem;\n  border-radius: 0.5rem;\n  opacity: 0.7;\n  transition: color 150ms, opacity 150ms;\n}\nnav a:hover {\n  background-color: var(--base-200);\n  opacity: 1;\n}\nnav a.active {\n  background-color: transparent;\n  color: var(--secondary);\n  font-weight: 500;\n  opacity: 1;\n}\n@media (min-width: 1024px) {\n  nav a {\n    justify-content: flex-start;\n  }\n}\nnav a:not(.active) [filled],\nnav a.active [outline] {\n  display: none;\n}\n/*# sourceMappingURL=sidebar.component.css.map */\n"] }]
  }], () => [], { _nav: [{ type: ViewChild, args: ["nav", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "apps/workplace/src/app/components/sidebar.component.ts", lineNumber: 272 });
})();

// apps/workplace/src/app/app.component.ts
var AppComponent_Defer_7_DepsFn = () => [
  /* @ts-ignore */
  import("./chat.component-CUIKU3IJ.js").then((m) => m.ChatComponent)
];
var AppComponent_Defer_13_DepsFn = () => [
  /* @ts-ignore */
  import("./settings-debug-panel-launcher.component-LEBYT6YJ.js").then((m) => m.SettingsDebugPanelLauncherComponent)
];
function AppComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "workplace-sidebar");
  }
}
function AppComponent_Defer_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "global-chat");
  }
}
function AppComponent_DeferError_6_Template(rf, ctx) {
}
function AppComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 4);
    \u0275\u0275listener("click", function AppComponent_Conditional_10_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.signInWithTeams());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "COMMON.SIGN_IN_PROMPT"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "COMMON.SIGN_IN"), " ");
  }
}
function AppComponent_Defer_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "settings-debug-panel-launcher", 5);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("loadSchema", ctx_r1.load_settings_schema);
  }
}
function AppComponent_DeferError_12_Template(rf, ctx) {
}
var AppComponent = class _AppComponent {
  constructor() {
    this._placeos = inject(PlaceOS_Service);
    this._uploads = inject(UploadsService);
    this.has_chat = settingSignal("chat.enabled", false);
    this.show_sidebar = inject(NavLayoutService).show_sidebar;
    this.teams_sign_in_required = teamsSignInRequired();
    this.load_settings_schema = () => import("./settings.schema-BIZJKQSI.js");
    watchUserGroupSync();
  }
  async ngOnInit() {
    setMocks(() => import("./src-6XQMBEOB.js").then(({ mocksInit }) => mocksInit()));
    await this._placeos.init();
    if (this._placeos.has_uploads)
      this._uploads.init();
    setDefaultCreator(currentUser());
  }
  signInWithTeams() {
    continueTeamsSignIn();
  }
  static {
    this.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 15, vars: 3, consts: [[1, "relative", "flex", "h-1/2", "w-full", "flex-1"], ["page-transition", "", 1, "relative", "h-full", "w-1/2", "flex-1"], [1, "fixed", "inset-0", "z-9999", "flex", "items-center", "justify-center", "p-4"], [1, "border-base-300", "bg-base-100", "w-[24rem]", "max-w-full", "rounded-lg", "border", "p-4", "text-center", "text-sm", "shadow-sm"], ["btn", "", "type", "button", 1, "mt-3", "w-full", 3, "click"], [3, "loadSchema"]], template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "global-banner");
        \u0275\u0275elementStart(1, "div", 0);
        \u0275\u0275conditionalCreate(2, AppComponent_Conditional_2_Template, 1, 0, "workplace-sidebar");
        \u0275\u0275elementStart(3, "div", 1);
        \u0275\u0275element(4, "router-outlet");
        \u0275\u0275elementEnd()();
        \u0275\u0275domTemplate(5, AppComponent_Defer_5_Template, 1, 0)(6, AppComponent_DeferError_6_Template, 0, 0);
        \u0275\u0275defer(7, 5, AppComponent_Defer_7_DepsFn, null, null, 6);
        \u0275\u0275element(9, "global-loading");
        \u0275\u0275conditionalCreate(10, AppComponent_Conditional_10_Template, 8, 6, "div", 2);
        \u0275\u0275domTemplate(11, AppComponent_Defer_11_Template, 1, 1)(12, AppComponent_DeferError_12_Template, 0, 0);
        \u0275\u0275defer(13, 11, AppComponent_Defer_13_DepsFn, null, null, 12);
        \u0275\u0275deferOnIdle();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.show_sidebar() ? 2 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275deferWhen(ctx.has_chat());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.teams_sign_in_required() ? 10 : -1);
      }
    }, dependencies: [
      RouterOutlet,
      GlobalBannerComponent,
      GlobalLoadingComponent,
      SidebarComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadataAsync(AppComponent, () => [
    /* @ts-ignore */
    import("./chat.component-CUIKU3IJ.js").then((m) => m.ChatComponent),
    /* @ts-ignore */
    import("./settings-debug-panel-launcher.component-LEBYT6YJ.js").then((m) => m.SettingsDebugPanelLauncherComponent)
  ], (ChatComponent, SettingsDebugPanelLauncherComponent) => {
    setClassMetadata(AppComponent, [{
      type: Component,
      args: [{ selector: "app-root", imports: [
        RouterOutlet,
        GlobalBannerComponent,
        GlobalLoadingComponent,
        SettingsDebugPanelLauncherComponent,
        ChatComponent,
        TranslatePipe,
        SidebarComponent
      ], template: `
        <global-banner />
        <div class="relative flex h-1/2 w-full flex-1">
            @if (show_sidebar()) {
                <workplace-sidebar />
            }
            <!-- Cross-fades on page changes (styles.css) -->
            <div page-transition class="relative h-full w-1/2 flex-1">
                <router-outlet></router-outlet>
            </div>
        </div>
        @defer (when has_chat()) {
            <global-chat />
        } @error {
            <!-- Chat is optional. If its chunk fails to download (for
                 example while offline), show nothing and do not report
                 an uncaught NG0750 error. -->
        }
        <global-loading />
        @if (teams_sign_in_required()) {
            <div
                class="fixed inset-0 z-9999 flex items-center justify-center p-4"
            >
                <div
                    class="border-base-300 bg-base-100 w-[24rem] max-w-full rounded-lg border p-4 text-center text-sm shadow-sm"
                >
                    <p>{{ 'COMMON.SIGN_IN_PROMPT' | translate }}</p>
                    <button
                        btn
                        type="button"
                        class="mt-3 w-full"
                        (click)="signInWithTeams()"
                    >
                        {{ 'COMMON.SIGN_IN' | translate }}
                    </button>
                </div>
            </div>
        }
        @defer (on idle) {
            <settings-debug-panel-launcher
                [loadSchema]="load_settings_schema"
            />
        } @error {
            <!-- The launcher is optional. If its chunk fails to download
                 (for example while offline), show nothing and do not
                 report an uncaught NG0750 error. -->
        }
    `, styles: ["/* angular:styles/component:css;2c590c9e56511a088a1469fe4b227d8190323c208f95620a03712f1a8f5bae8d;/home/runner/work/user-interfaces/user-interfaces/apps/workplace/src/app/app.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
    }], () => [], null);
  });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "apps/workplace/src/app/app.component.ts", lineNumber: 94 });
})();

// apps/workplace/src/environments/environment.ts
var environment = {
  production: false,
  service_worker: false
};

// apps/workplace/src/app/app.routes.ts
var routes = [
  { path: "-", component: RedirectComponent },
  {
    path: "unauthorised",
    component: UnauthorisedComponent,
    title: "Unauthorised"
  },
  {
    path: "misconfigured",
    component: MisconfiguredComponent,
    title: "Misconfigured"
  },
  {
    path: "book",
    title: "Book",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./book.routes-YEJDENIA.js").then((m) => m.ROUTES)
  },
  {
    path: "explore",
    title: "Explore",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./explore.routes-6BE4GMTK.js").then((m) => m.ROUTES)
  },
  {
    path: "control",
    title: "Control",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./control.routes-6MVU2IS2.js").then((m) => m.ROUTES)
  },
  {
    path: "directory",
    title: "Directory",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./directory.routes-PRGBHY6S.js").then((m) => m.ROUTES)
  },
  {
    path: "your-bookings",
    title: "Your Bookings",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./schedule.routes-7ZX7EWRN.js").then((m) => m.ROUTES)
  },
  {
    path: "group-events",
    title: "Group Events",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./group-events.routes-XKMZLNJI.js").then((m) => m.ROUTES)
  },
  {
    path: "deals-n-offers",
    title: "Deals & Offers",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./deals.routes-IFMVSNYY.js").then((m) => m.ROUTES)
  },
  {
    path: "payments",
    title: "Payments",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./payments.routes-J3JEGHUI.js").then((m) => m.ROUTES)
  },
  {
    path: "landing",
    title: "Home",
    canMatch: [legacyFlowsGuard],
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadChildren: () => import("./landing.routes-XIHDP5UC.js").then((m) => m.ROUTES)
  },
  {
    path: "landing",
    title: "Home",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadComponent: () => import("./landing-new.component-GGLRKTLF.js").then((m) => m.LandingNewComponent)
  },
  {
    path: "team-schedule",
    canActivate: [AuthorisedUserGuard],
    canLoad: [AuthorisedUserGuard],
    loadComponent: () => import("./team-schedule.component-47DJU56M.js").then((m) => m.TeamScheduleComponent)
  },
  {
    path: "embedded/:id",
    title: "Embedded Page",
    canActivate: [AuthorisedUserGuard],
    loadComponent: () => import("./embedded-url.component-LMCHWJZW.js").then((m) => m.EmbeddedUrlComponent)
  },
  { path: "**", redirectTo: "-", pathMatch: "full" }
];

// apps/workplace/src/app/page-transitions.ts
var MAX_ROUTE_DEPTH = 16;
function routePath(root) {
  const segments = [];
  let route = root;
  for (let depth = 0; route && depth < MAX_ROUTE_DEPTH; depth++) {
    segments.push(...route.url.map(({ path }) => path));
    route = route.firstChild;
  }
  return segments.join("/");
}
function onPageTransitionCreated({ transition, from, to }) {
  if (routePath(from) === routePath(to))
    transition.skipTransition();
}

// apps/workplace/src/app/app.config.ts
var appConfig = {
  providers: [
    provideControls(),
    provideZonelessChangeDetection(),
    provideAppInitializer(() => registerActiveLocale(inject(LocaleService).locale)),
    provideRouter(
      routes,
      withHashLocation(),
      withRouterConfig({ paramsInheritanceStrategy: "always" }),
      withNavigationErrorHandler((e) => reloadOnChunkLoadError(e.error)),
      // Page change animations are in styles.css
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: onPageTransitionCreated
      })
    ),
    // Wraps ngsw-worker.js so video and audio skip it, see the script
    provideServiceWorker("service-worker.js", {
      enabled: environment.production && environment.service_worker
    }),
    {
      provide: ErrorHandler,
      useClass: LazySentryErrorHandler
    },
    {
      provide: LOCALE_ID,
      deps: [LocaleService],
      useFactory: (localeService) => localeService.locale
    },
    { provide: TitleStrategy, useClass: SettingsTitleStrategy },
    // Users book for themselves here, so new bookings take a payment
    { provide: PAYMENT_CHECKOUT, useValue: true }
  ]
};

// apps/workplace/src/main.ts
if (environment.production) {
  enableProdMode();
}
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# debugId=0c04ddcd-d559-59a3-b3f7-3aff051e95cd
//# sourceMappingURL=main.js.map
