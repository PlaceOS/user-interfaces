import {
  minuteClock
} from "./chunk-YPWVUDRO.js";
import {
  AuthenticatedImageDirective
} from "./chunk-RINSNRJV.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-VJE52FY3.js";
import {
  PageHeadingDirective
} from "./chunk-D4FDISGJ.js";
import {
  TooltipDirective
} from "./chunk-DEZ4IJWI.js";
import "./chunk-GTFL6VP5.js";
import {
  VirtualKeyboardComponent
} from "./chunk-24L7KM3X.js";
import {
  TranslatePipe
} from "./chunk-34EHONUU.js";
import "./chunk-CGDSUKLZ.js";
import "./chunk-IYUSIY4L.js";
import {
  IconComponent
} from "./chunk-KFWZOUDG.js";
import "./chunk-LLIX6HP7.js";
import {
  AsyncHandler,
  LocaleService,
  SettingsService,
  isPublicMode,
  settingSignal
} from "./chunk-S5B52HQQ.js";
import "./chunk-FZP6EMFU.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute,
  RouterLink,
  RouterModule
} from "./chunk-D6UEW62J.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  DatePipe,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-KYLVOTY7.js";
import "./chunk-RQBZITXC.js";

// apps/visitor-kiosk/src/app/welcome.component.ts
var _c0 = () => ["/checkin"];
var _c1 = () => ["/checkout"];
var _c2 = () => ["/register"];
var _c3 = (a0) => ["/explore", a0];
function WelcomeComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 6)(1, "div", 7)(2, "div", 8);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "icon", 9);
    \u0275\u0275text(6, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(4, _c2));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "APP.VISITOR_KIOSK.REGISTER"), " ");
  }
}
function WelcomeComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 6)(1, "div", 7)(2, "div", 8);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "icon", 9);
    \u0275\u0275text(6, "place");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c3, ctx_r0.level()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "APP.VISITOR_KIOSK.EXPLORE"), " ");
  }
}
function WelcomeComponent_Conditional_26_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, " Language ");
    \u0275\u0275elementEnd();
  }
}
function WelcomeComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 11)(1, "div", 14)(2, "icon", 15);
    \u0275\u0275text(3, "language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 16)(5, "div");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, WelcomeComponent_Conditional_26_Conditional_8_Template, 2, 0, "div", 17);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 18);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const menu_r2 = \u0275\u0275reference(28);
    \u0275\u0275property("cdkMenuTriggerFor", menu_r2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, "COMMON.LANGUAGE"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275\u0275pipeBind1(9, 7, "COMMON.LANGUAGE") !== "Language" ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(11, 9, ctx_r0.active_locale()));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 11, ctx_r0.active_locale()), " ");
  }
}
function WelcomeComponent_ng_template_27_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lang_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("lang", lang_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lang_r4.local, " ");
  }
}
function WelcomeComponent_ng_template_27_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function WelcomeComponent_ng_template_27_For_2_Template_button_click_0_listener() {
      const lang_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setLocale(lang_r4.id));
    });
    \u0275\u0275elementStart(1, "div", 22)(2, "div", 23);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, WelcomeComponent_ng_template_27_For_2_Conditional_7_Template, 2, 2, "div", 24);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const lang_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275classProp("mt-2", \u0275\u0275pipeBind1(3, 4, lang_r4.name) !== lang_r4.local);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, lang_r4.name));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275\u0275pipeBind1(8, 8, lang_r4.name) !== lang_r4.local ? 7 : -1);
  }
}
function WelcomeComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275repeaterCreate(1, WelcomeComponent_ng_template_27_For_2_Template, 9, 10, "button", 20, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.locales());
  }
}
function WelcomeComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 12);
  }
}
function WelcomeComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "div", 25)(2, "h2", 26);
    \u0275\u0275text(3, " Public mode is enabled ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 27);
    \u0275\u0275text(5, " Welcome actions are disabled while this kiosk is in public mode. ");
    \u0275\u0275elementEnd()()();
  }
}
var WelcomeComponent = class _WelcomeComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this.route = inject(ActivatedRoute);
    this._settings = inject(SettingsService);
    this._locale = inject(LocaleService);
    this._cdr = inject(ChangeDetectorRef);
    this.now = minuteClock();
    this.level = signal(
      "",
      ...ngDevMode ? [{ debugName: "level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level_sync = effect(
      () => {
        const level = this._settings.listen("KIOSK.level")();
        if (level)
          this.level.set(level);
      },
      ...ngDevMode ? [{ debugName: "_level_sync" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_explore = settingSignal("hide_explore");
    this.background = settingSignal("welcome_background");
    this.can_register = settingSignal("allow_self_registration");
    this.hide_building_image = settingSignal("hide_building_image");
    this.welcome_message = settingSignal("welcome_message");
    this.locales = settingSignal("locales", []);
    this.is_public_mode = isPublicMode;
    this.locale = signal(
      this._locale.locale,
      ...ngDevMode ? [{ debugName: "locale" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reloading = signal(
      false,
      ...ngDevMode ? [{ debugName: "reloading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_locale = computed(
      () => {
        const locale_list = this.locales();
        const locale = this.locale();
        for (const item of locale_list) {
          if (item.id === locale)
            return item.name;
        }
        return "LANGUAGE.ENGLISH";
      },
      ...ngDevMode ? [{ debugName: "active_locale" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.setLocale = (code) => {
      this.locale.set(code);
      this._locale.setLocale(code);
      localStorage.setItem("PLACEOS.locale", code);
      this.reloading.set(true);
      setTimeout(() => location.reload(), 300);
    };
  }
  ngOnInit() {
    this.level.set(localStorage?.getItem("KIOSK.level"));
    const query_params = this.route.snapshot.queryParamMap;
    if (query_params.has("osk")) {
      const osk_enabled = query_params.get("osk") === "true";
      localStorage.setItem("OSK.enabled", `${osk_enabled}`);
      VirtualKeyboardComponent.enabled = osk_enabled;
    }
    this.timeout("check", () => this._cdr.detectChanges(), 1e3);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275WelcomeComponent_BaseFactory;
      return function WelcomeComponent_Factory(__ngFactoryType__) {
        return (\u0275WelcomeComponent_BaseFactory || (\u0275WelcomeComponent_BaseFactory = \u0275\u0275getInheritedFactory(_WelcomeComponent)))(__ngFactoryType__ || _WelcomeComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WelcomeComponent, selectors: [["app-welcome"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 31, vars: 29, consts: [["menu", ""], [1, "absolute", "inset-0", "flex", "items-center", "overflow-hidden", "p-8"], ["auth", "", "alt", "", 1, "absolute", "top-1/2", "left-1/2", "min-h-full", "min-w-full", "-translate-x-1/2", "-translate-y-1/2", 3, "source"], [1, "z-10", "flex", "w-[60%]", "flex-col", "justify-center", "space-y-8"], ["pageHeading", "", 1, "motion-rise-in", "mb-4", "space-y-4", "text-6xl", "text-white", 3, "innerHTML"], ["actions", "", 1, "motion-rise-in", "flex", "flex-wrap", "items-center", "gap-4", "font-medium"], ["btn", "", "ripple", "", 1, "bg-base-100", "border-base-100", "text-base-content", "min-w-40", "border", "whitespace-nowrap", 3, "routerLink"], [1, "flex", "items-center", "space-x-2"], [1, "ml-2"], ["aria-hidden", "true", 1, "text-2xl"], [1, "absolute", "top-4", "right-4", "text-2xl", "text-white"], [1, "absolute", "top-4", "left-4", 3, "cdkMenuTriggerFor"], ["src", "assets/img/building.webp", "alt", "", 1, "absolute", "right-0", "bottom-0", "w-[60%]"], [1, "bg-base-300/90", "text-base-content", "absolute", "inset-0", "z-20", "flex", "items-center", "justify-center", "p-8", "text-center"], [1, "flex", "items-center", "justify-between"], ["aria-hidden", "true", 1, "text-2xl", "text-white"], [1, "ml-2", "text-left", "leading-tight", "text-white"], ["lang", "en", 1, "text-xs", "opacity-70"], [1, "bg-base-200", "ml-4", "max-w-24", "truncate", "rounded-sm", "px-2", "py-1", "text-sm", 3, "appTooltip"], ["cdkMenu", ""], ["cdkMenuItem", ""], ["cdkMenuItem", "", 3, "click"], [1, "flex", "h-14", "min-w-[24rem]", "items-center", "justify-between", "space-x-8"], [1, "leading-tight"], [1, "text-xs", "opacity-70"], [1, "max-w-xl", "space-y-2"], [1, "text-3xl", "font-semibold"], [1, "text-lg", "opacity-80"]], template: function WelcomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275element(1, "img", 2);
        \u0275\u0275elementStart(2, "div", 3);
        \u0275\u0275element(3, "h1", 4);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementStart(5, "div", 5)(6, "a", 6)(7, "div", 7)(8, "div", 8);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "icon", 9);
        \u0275\u0275text(12, "chevron_right");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "a", 6)(14, "div", 7)(15, "div", 8);
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "icon", 9);
        \u0275\u0275text(19, "chevron_right");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(20, WelcomeComponent_Conditional_20_Template, 7, 5, "a", 6);
        \u0275\u0275conditionalCreate(21, WelcomeComponent_Conditional_21_Template, 7, 6, "a", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 10);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "date");
        \u0275\u0275pipe(25, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(26, WelcomeComponent_Conditional_26_Template, 14, 13, "button", 11);
        \u0275\u0275template(27, WelcomeComponent_ng_template_27_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275conditionalCreate(29, WelcomeComponent_Conditional_29_Template, 1, 0, "img", 12);
        \u0275\u0275conditionalCreate(30, WelcomeComponent_Conditional_30_Template, 6, 0, "div", 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("motion-fade-out", ctx.reloading());
        \u0275\u0275advance();
        \u0275\u0275property("source", ctx.background());
        \u0275\u0275advance(2);
        \u0275\u0275property("innerHTML", ctx.welcome_message() || \u0275\u0275pipeBind1(4, 15, "APP.VISITOR_KIOSK.WELCOME_MESSAGE"), \u0275\u0275sanitizeHtml);
        \u0275\u0275advance(3);
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(27, _c0));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 17, "COMMON.CHECK_IN"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(28, _c1));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 19, "COMMON.CHECK_OUT"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.can_register() ? 20 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.level() && !ctx.hide_explore() ? 21 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(24, 21, ctx.now(), "mediumDate"), " ", \u0275\u0275pipeBind2(25, 24, ctx.now(), "shortTime"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.locales().length > 1 ? 26 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.hide_building_image() ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.is_public_mode() ? 30 : -1);
      }
    }, dependencies: [
      PageHeadingDirective,
      CommonModule,
      IconComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      RouterModule,
      RouterLink,
      AuthenticatedImageDirective,
      DatePipe,
      TranslatePipe
    ], styles: ["\na[_ngcontent-%COMP%] {\n  height: 3.5rem;\n}\n[actions][_ngcontent-%COMP%] {\n  animation-delay: var(--%NS%motion-fast);\n  animation-fill-mode: backwards;\n}\n/*# sourceMappingURL=welcome.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WelcomeComponent, [{
    type: Component,
    args: [{ selector: "app-welcome", template: `
        <div
            class="absolute inset-0 flex items-center overflow-hidden p-8"
            [class.motion-fade-out]="reloading()"
        >
            <img
                auth
                alt=""
                [source]="background()"
                class="absolute top-1/2 left-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2"
            />
            <div class="z-10 flex w-[60%] flex-col justify-center space-y-8">
                <h1
                    pageHeading
                    class="motion-rise-in mb-4 space-y-4 text-6xl text-white"
                    [innerHTML]="
                        welcome_message() ||
                        ('APP.VISITOR_KIOSK.WELCOME_MESSAGE' | translate)
                    "
                ></h1>
                <div
                    actions
                    class="motion-rise-in flex flex-wrap items-center gap-4 font-medium"
                >
                    <a
                        btn
                        ripple
                        [routerLink]="['/checkin']"
                        class="bg-base-100 border-base-100 text-base-content min-w-40 border whitespace-nowrap"
                    >
                        <div class="flex items-center space-x-2">
                            <div class="ml-2">
                                {{ 'COMMON.CHECK_IN' | translate }}
                            </div>
                            <icon class="text-2xl" aria-hidden="true"
                                >chevron_right</icon
                            >
                        </div>
                    </a>
                    <a
                        btn
                        ripple
                        [routerLink]="['/checkout']"
                        class="bg-base-100 border-base-100 text-base-content min-w-40 border whitespace-nowrap"
                    >
                        <div class="flex items-center space-x-2">
                            <div class="ml-2">
                                {{ 'COMMON.CHECK_OUT' | translate }}
                            </div>
                            <icon class="text-2xl" aria-hidden="true"
                                >chevron_right</icon
                            >
                        </div>
                    </a>
                    @if (can_register()) {
                        <a
                            btn
                            ripple
                            [routerLink]="['/register']"
                            class="bg-base-100 border-base-100 text-base-content min-w-40 border whitespace-nowrap"
                        >
                            <div class="flex items-center space-x-2">
                                <div class="ml-2">
                                    {{
                                        'APP.VISITOR_KIOSK.REGISTER' | translate
                                    }}
                                </div>
                                <icon class="text-2xl" aria-hidden="true"
                                    >chevron_right</icon
                                >
                            </div>
                        </a>
                    }
                    @if (level() && !hide_explore()) {
                        <a
                            btn
                            ripple
                            [routerLink]="['/explore', level()]"
                            class="bg-base-100 border-base-100 text-base-content min-w-40 border whitespace-nowrap"
                        >
                            <div class="flex items-center space-x-2">
                                <div class="ml-2">
                                    {{
                                        'APP.VISITOR_KIOSK.EXPLORE' | translate
                                    }}
                                </div>
                                <icon class="text-2xl" aria-hidden="true"
                                    >place</icon
                                >
                            </div>
                        </a>
                    }
                </div>
            </div>
            <div class="absolute top-4 right-4 text-2xl text-white">
                {{ now() | date: 'mediumDate' }} {{ now() | date: 'shortTime' }}
            </div>
            @if (locales().length > 1) {
                <button
                    class="absolute top-4 left-4"
                    [cdkMenuTriggerFor]="menu"
                >
                    <div class="flex items-center justify-between">
                        <icon class="text-2xl text-white" aria-hidden="true"
                            >language</icon
                        >
                        <div class="ml-2 text-left leading-tight text-white">
                            <div>{{ 'COMMON.LANGUAGE' | translate }}</div>
                            @if (
                                ('COMMON.LANGUAGE' | translate) !== 'Language'
                            ) {
                                <div class="text-xs opacity-70" lang="en">
                                    Language
                                </div>
                            }
                        </div>
                        <div
                            class="bg-base-200 ml-4 max-w-24 truncate rounded-sm px-2 py-1 text-sm"
                            [appTooltip]="active_locale() | translate"
                        >
                            {{ active_locale() | translate }}
                        </div>
                    </div>
                </button>
            }
            <ng-template #menu
                ><div cdkMenu>
                    @for (lang of locales(); track lang) {
                        <button cdkMenuItem (click)="setLocale(lang.id)">
                            <div
                                class="flex h-14 min-w-[24rem] items-center justify-between space-x-8"
                            >
                                <div
                                    class="leading-tight"
                                    [class.mt-2]="
                                        (lang.name | translate) !== lang.local
                                    "
                                >
                                    <div>{{ lang.name | translate }}</div>
                                    @if (
                                        (lang.name | translate) !== lang.local
                                    ) {
                                        <div
                                            class="text-xs opacity-70"
                                            [attr.lang]="lang.id"
                                        >
                                            {{ lang.local }}
                                        </div>
                                    }
                                </div>
                                <!-- <div class="text-3xl">{{ lang.flag }}</div> -->
                            </div>
                        </button>
                    }
                </div></ng-template
            >
            @if (!hide_building_image()) {
                <img
                    src="assets/img/building.webp"
                    alt=""
                    class="absolute right-0 bottom-0 w-[60%]"
                />
            }
            @if (is_public_mode()) {
                <div
                    animate.enter="motion-fade-in"
                    class="bg-base-300/90 text-base-content absolute inset-0 z-20 flex items-center justify-center p-8 text-center"
                >
                    <div class="max-w-xl space-y-2">
                        <h2 class="text-3xl font-semibold">
                            Public mode is enabled
                        </h2>
                        <p class="text-lg opacity-80">
                            Welcome actions are disabled while this kiosk is in
                            public mode.
                        </p>
                    </div>
                </div>
            }
        </div>
    `, imports: [
      PageHeadingDirective,
      CommonModule,
      TranslatePipe,
      IconComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      RouterModule,
      AuthenticatedImageDirective
    ], styles: ["/* angular:styles/component:css;d76514550cc6ff543938c639e294299de8ee2d8b8a6b54423b310425d1bee4d2;/home/runner/work/user-interfaces/user-interfaces/apps/visitor-kiosk/src/app/welcome.component.ts */\na {\n  height: 3.5rem;\n}\n[actions] {\n  animation-delay: var(--motion-fast);\n  animation-fill-mode: backwards;\n}\n/*# sourceMappingURL=welcome.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WelcomeComponent, { className: "WelcomeComponent", filePath: "apps/visitor-kiosk/src/app/welcome.component.ts", lineNumber: 241 });
})();
export {
  WelcomeComponent
};
//# debugId=39be0a83-3e34-57e2-aaa5-7c39f8743941
//# sourceMappingURL=welcome.component-TXRW25RW.js.map
