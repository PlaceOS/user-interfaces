import {
  generateQRCode
} from "./chunk-UJSIUO42.js";
import {
  UserAvatarComponent,
  ensureHiddenCategory
} from "./chunk-HNT33DE7.js";
import {
  OptionComponent,
  SelectComponent
} from "./chunk-DT6PQTD5.js";
import {
  CheckinComponent,
  CheckinErrorComponent,
  CheckinQRScanComponent
} from "./chunk-7Y7ZPU7Q.js";
import "./chunk-TT76RJNH.js";
import {
  PageHeadingDirective
} from "./chunk-D4FDISGJ.js";
import "./chunk-S2ESFDHZ.js";
import {
  SpinnerComponent
} from "./chunk-S4CDLMFQ.js";
import {
  AuthenticatedImageDirective
} from "./chunk-QA25LG2I.js";
import "./chunk-GTFL6VP5.js";
import {
  FormFieldComponent
} from "./chunk-SI5CUHE5.js";
import {
  parseTokenFromUrl
} from "./chunk-FZ3XJSQC.js";
import {
  CheckinStateService
} from "./chunk-MIAISSST.js";
import {
  getGuestCateringItem,
  setGuestCateringItem
} from "./chunk-LNV2BHVD.js";
import {
  AnnounceDirective
} from "./chunk-FX3TXP4L.js";
import {
  VirtualKeyboardComponent
} from "./chunk-V2QTITV4.js";
import "./chunk-CGDSUKLZ.js";
import "./chunk-IYUSIY4L.js";
import {
  TranslatePipe
} from "./chunk-3WN7B3SE.js";
import {
  FormField,
  email,
  form,
  required
} from "./chunk-FUNK6F7N.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RadioControlValueAccessor
} from "./chunk-ABQJO2C3.js";
import {
  AsyncHandler,
  CateringItem,
  OrganisationService,
  SettingsService,
  asset_types_exports,
  assets_exports,
  flatten,
  i18n,
  log,
  orThrowPage,
  parseJWT,
  roundToNearestMinutes,
  setToken,
  settingSignal,
  startOfMinute,
  themedLogo,
  withTimeout
} from "./chunk-KWSRCW7Q.js";
import {
  IconComponent
} from "./chunk-KFWZOUDG.js";
import {
  notifyError,
  notifyInfo,
  notifySuccess
} from "./chunk-BYBBW3EA.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-D6UEW62J.js";
import {
  CommonModule,
  Component,
  DatePipe,
  Input,
  Output,
  Pipe,
  ViewChild,
  ViewEncapsulation,
  computed,
  effect,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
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
  ɵɵpureFunctionV,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-KYLVOTY7.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/level.pipe.ts
var LevelPipe = class _LevelPipe {
  constructor() {
    this._org = inject(OrganisationService);
  }
  transform(id) {
    return this._org.levelWithID(id instanceof Array ? id : [id]);
  }
  static {
    this.\u0275fac = function LevelPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LevelPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "level", type: _LevelPipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LevelPipe, [{
    type: Pipe,
    args: [{
      name: "level"
    }]
  }], null, null);
})();

// libs/users/src/lib/user-label.component.ts
var _c0 = (a0) => ({ host_name: a0 });
var _c1 = (a0) => ({ location: a0 });
function UserLabelComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const level_r1 = \u0275\u0275readContextLet(14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "APP.VISITOR_KIOSK.LABEL_LOCATION", \u0275\u0275pureFunction1(4, _c1, level_r1.display_name || level_r1.name)), " ");
  }
}
function UserLabelComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.user()?.pass_number);
  }
}
function UserLabelComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 14);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.user().qr_code, \u0275\u0275sanitizeUrl);
  }
}
var UserLabelComponent = class _UserLabelComponent {
  constructor() {
    this.user = input(
      {},
      ...ngDevMode ? [{ debugName: "user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.width = input(
      25,
      ...ngDevMode ? [{ debugName: "width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.height = input(
      15,
      ...ngDevMode ? [{ debugName: "height" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.landscape = computed(
      () => this.width() > this.height(),
      ...ngDevMode ? [{ debugName: "landscape" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logo = themedLogo();
  }
  print() {
    console.log("Printing user label...");
  }
  static {
    this.\u0275fac = function UserLabelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserLabelComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserLabelComponent, selectors: [["user-label"]], inputs: { user: [1, "user"], width: [1, "width"], height: [1, "height"] }, decls: 30, vars: 39, consts: [[1, "user-label", "border-neutral", "bg-base-100", "relative", "m-[0.5em]", "rounded-[0.75em]", "border", "p-[1em]"], [1, "flex", "h-full", "flex-col", "leading-tight"], [1, "border-base-400", "bg-base-200", "mb-[0.25em]", "flex", "h-[5em]", "w-[5em]", "items-center", "justify-center", "overflow-hidden", "rounded-full", "border"], [1, "text-[2.25em]", 3, "user"], [1, "mb-[0.25em]", "text-[1.5em]", "text-black"], [1, "text-black"], [1, "absolute", "bottom-[1em]", "left-[1em]", "mt-[0.5em]", "w-[8em]", "rounded-[0.5em]", "border", "border-black", "px-[0.5em]", "py-[0.25em]", "text-center", "font-medium", "text-black", "uppercase"], [1, "absolute", "top-[1em]", "right-[1em]", "flex", "flex-col", "items-end", "space-y-[0.5em]"], ["auth", "", "alt", "Logo", 1, "h-[3em]", "object-contain", 3, "src"], [1, "text-right", "text-[0.75em]", "text-black"], [1, "text-right", "text-black"], [1, "absolute", "right-[1em]", "bottom-[1em]", "flex", "items-end"], [1, "text-right", "leading-tight", "font-medium", "text-black"], [1, "border-base-200", "relative", "flex", "h-[4em]", "w-[4em]", "items-center", "justify-center", "rounded-[0.5em]", "border"], [1, "h-[3.5em]", "w-[3.5em]", "object-contain", "object-center", 3, "src"]], template: function UserLabelComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275element(3, "a-user-avatar", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 4);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 5);
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 6);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "div", 7);
        \u0275\u0275element(13, "img", 8);
        \u0275\u0275declareLet(14);
        \u0275\u0275pipe(15, "level");
        \u0275\u0275conditionalCreate(16, UserLabelComponent_Conditional_16_Template, 3, 6, "div", 9);
        \u0275\u0275elementStart(17, "pre", 10);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(19, UserLabelComponent_Conditional_19_Template, 2, 1, "pre", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 11)(21, "div", 12)(22, "div");
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div");
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "date");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "div", 13);
        \u0275\u0275conditionalCreate(29, UserLabelComponent_Conditional_29_Template, 1, 1, "img", 14);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("width", ctx.width() + "em")("height", ctx.height() + "em");
        \u0275\u0275advance(3);
        \u0275\u0275property("user", ctx.user());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.user().name, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(8, 23, "APP.VISITOR_KIOSK.LABEL_HOST", \u0275\u0275pureFunction1(37, _c0, ctx.user()?.host)), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 26, "RESOURCE.VISITOR"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275styleProp("max-width", ctx.landscape() ? "8em" : "");
        \u0275\u0275property("src", ctx.logo(), \u0275\u0275sanitizeUrl);
        \u0275\u0275advance();
        const level_r3 = \u0275\u0275storeLet(\u0275\u0275pipeBind1(15, 28, ctx.user().zones));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(level_r3 ? 16 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.user()?.extra_details);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.user()?.pass_number ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("space-x-[0", !ctx.landscape())("space-y-[0", ctx.landscape())("flex-col", ctx.landscape());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(24, 31, ctx.user().date, "shortTime"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(27, 34, ctx.user().date, "mediumDate"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.user().qr_code ? 29 : -1);
      }
    }, dependencies: [
      CommonModule,
      UserAvatarComponent,
      AuthenticatedImageDirective,
      DatePipe,
      TranslatePipe,
      LevelPipe
    ], styles: ["/* angular:styles/component:css;725153a99cf1545964099fddfcea602bed4f1c33b32c3fcd6d11ef23d4316b5e;/home/runner/work/user-interfaces/user-interfaces/libs/users/src/lib/user-label.component.ts */\n:host {\n  font-size: 1rem;\n}\n/*# sourceMappingURL=user-label.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserLabelComponent, [{
    type: Component,
    args: [{ selector: `user-label`, template: `
        <div
            class="user-label border-neutral bg-base-100 relative m-[0.5em] rounded-[0.75em] border p-[1em]"
            [style.width]="width() + 'em'"
            [style.height]="height() + 'em'"
        >
            <div class="flex h-full flex-col leading-tight">
                <div
                    class="border-base-400 bg-base-200 mb-[0.25em] flex h-[5em] w-[5em] items-center justify-center overflow-hidden rounded-full border"
                >
                    <a-user-avatar
                        class="text-[2.25em]"
                        [user]="user()"
                    ></a-user-avatar>
                </div>
                <div class="mb-[0.25em] text-[1.5em] text-black">
                    {{ user().name }}
                </div>
                <div class="text-black">
                    {{
                        'APP.VISITOR_KIOSK.LABEL_HOST'
                            | translate
                                : {
                                      host_name: user()?.host,
                                  }
                    }}
                </div>
            </div>
            <div
                class="absolute bottom-[1em] left-[1em] mt-[0.5em] w-[8em] rounded-[0.5em] border border-black px-[0.5em] py-[0.25em] text-center font-medium text-black uppercase"
            >
                {{ 'RESOURCE.VISITOR' | translate }}
            </div>
            <div
                class="absolute top-[1em] right-[1em] flex flex-col items-end space-y-[0.5em]"
            >
                <img
                    auth
                    class="h-[3em] object-contain"
                    [style.max-width]="landscape() ? '8em' : ''"
                    alt="Logo"
                    [src]="logo()"
                />
                @let level = user().zones | level;
                @if (level) {
                    <div class="text-right text-[0.75em] text-black">
                        {{
                            'APP.VISITOR_KIOSK.LABEL_LOCATION'
                                | translate
                                    : {
                                          location:
                                              level.display_name || level.name,
                                      }
                        }}
                    </div>
                }
                <pre class="text-right text-black">{{
                    user()?.extra_details
                }}</pre>
                @if (user()?.pass_number) {
                    <pre class="text-right text-[0.75em] text-black">{{
                        user()?.pass_number
                    }}</pre>
                }
            </div>
            <div
                class="absolute right-[1em] bottom-[1em] flex items-end"
                [class.space-x-[0.5em]]="!landscape()"
                [class.space-y-[0.5em]]="landscape()"
                [class.flex-col]="landscape()"
            >
                <div class="text-right leading-tight font-medium text-black">
                    <div>
                        {{ user().date | date: 'shortTime' }}
                    </div>
                    <div>
                        {{ user().date | date: 'mediumDate' }}
                    </div>
                </div>
                <div
                    class="border-base-200 relative flex h-[4em] w-[4em] items-center justify-center rounded-[0.5em] border"
                >
                    @if (user().qr_code) {
                        <img
                            class="h-[3.5em] w-[3.5em] object-contain object-center"
                            [src]="user().qr_code"
                        />
                    }
                </div>
            </div>
        </div>
    `, encapsulation: ViewEncapsulation.None, imports: [
      CommonModule,
      UserAvatarComponent,
      TranslatePipe,
      LevelPipe,
      AuthenticatedImageDirective
    ], styles: ["/* angular:styles/component:css;725153a99cf1545964099fddfcea602bed4f1c33b32c3fcd6d11ef23d4316b5e;/home/runner/work/user-interfaces/user-interfaces/libs/users/src/lib/user-label.component.ts */\n:host {\n  font-size: 1rem;\n}\n/*# sourceMappingURL=user-label.component.css.map */\n"] }]
  }], null, { user: [{ type: Input, args: [{ isSignal: true, alias: "user", required: false }] }], width: [{ type: Input, args: [{ isSignal: true, alias: "width", required: false }] }], height: [{ type: Input, args: [{ isSignal: true, alias: "height", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserLabelComponent, { className: "UserLabelComponent", filePath: "libs/users/src/lib/user-label.component.ts", lineNumber: 135 });
})();

// apps/visitor-kiosk/src/app/checkin/checkin-covid.component.ts
var _c02 = () => ["/welcome"];
var CheckinCovidComponent = class _CheckinCovidComponent {
  constructor() {
    this._router = inject(Router);
    this._checkin = inject(CheckinStateService);
    this.contact = signal(
      "",
      ...ngDevMode ? [{ debugName: "contact" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.symptoms = signal(
      "",
      ...ngDevMode ? [{ debugName: "symptoms" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async confirm() {
    const symptoms = this.symptoms();
    const contact = this.contact();
    if (!symptoms || !contact)
      return notifyError("Please select yes or no for each question");
    try {
      await this._checkin.updateGuest({
        covid: contact === "true",
        symptoms: symptoms === "true"
      });
    } catch (err) {
      console.error("Error saving COVID-19 answers.", err);
      return notifyError("Error saving answers, please try again");
    }
    if (symptoms === "false" && contact === "false") {
      this._router.navigate(["/checkin", "results"]);
    } else {
      this._checkin.setError("Please get tested for COVID-19 and self-isolate at home for 14 days");
      this._router.navigate(["/checkin", "error"]);
    }
  }
  static {
    this.\u0275fac = function CheckinCovidComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CheckinCovidComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckinCovidComponent, selectors: [["", "checkin-covid", ""]], decls: 62, vars: 10, consts: [["step-card", "", 1, "bg-base-100", "relative", "overflow-x-hidden", "overflow-y-auto", "rounded-sm", "p-4"], ["pageHeading", "", 1, "mb-4", "text-xl", "font-medium"], [1, "list-inside", "list-decimal"], ["id", "checkin-covid-symptoms"], [1, "mb-4", "list-inside", "list-disc", "px-4"], ["role", "radiogroup", "aria-labelledby", "checkin-covid-symptoms", 1, "flex", "gap-4"], [1, "flex", "items-center", "gap-2"], ["type", "radio", "name", "covid-symptoms", "value", "true", 3, "ngModelChange", "ngModel"], ["type", "radio", "name", "covid-symptoms", "value", "false", 3, "ngModelChange", "ngModel"], [1, "my-4"], ["id", "checkin-covid-contact"], ["role", "radiogroup", "aria-labelledby", "checkin-covid-contact", 1, "flex", "gap-4"], ["type", "radio", "name", "covid-contact", "value", "true", 3, "ngModelChange", "ngModel"], ["type", "radio", "name", "covid-contact", "value", "false", 3, "ngModelChange", "ngModel"], ["btn", "", "ripple", "", 3, "click"], ["icon", "", "ripple", "", 1, "absolute", "top-0", "right-0", 3, "routerLink"]], template: function CheckinCovidComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1", 1);
        \u0275\u0275text(2, " COVID Disclaimer ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "ol", 2)(4, "li")(5, "span", 3);
        \u0275\u0275text(6, "Do you have any of the following symptoms?");
        \u0275\u0275elementEnd();
        \u0275\u0275element(7, "br")(8, "br");
        \u0275\u0275elementStart(9, "ul", 4)(10, "li");
        \u0275\u0275text(11, "Fever");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "li");
        \u0275\u0275text(13, "Cough");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "li");
        \u0275\u0275text(15, "Shortness of breath");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "li");
        \u0275\u0275text(17, "Chills");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "li");
        \u0275\u0275text(19, "Body aches");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "li");
        \u0275\u0275text(21, "Sore or scratchy throat");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "li");
        \u0275\u0275text(23, "Headache");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "li");
        \u0275\u0275text(25, "Runny nose");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "li");
        \u0275\u0275text(27, "Muscle pain");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "li");
        \u0275\u0275text(29, "Vomitting");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "li");
        \u0275\u0275text(31, "Nausea");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "li");
        \u0275\u0275text(33, "Diarrhoa");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "li");
        \u0275\u0275text(35, "Loss of taste or smell");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "div", 5)(37, "label", 6)(38, "input", 7);
        \u0275\u0275twoWayListener("ngModelChange", function CheckinCovidComponent_Template_input_ngModelChange_38_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.symptoms, $event) || (ctx.symptoms = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275text(39, " Yes ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "label", 6)(41, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function CheckinCovidComponent_Template_input_ngModelChange_41_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.symptoms, $event) || (ctx.symptoms = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275text(42, " No ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(43, "hr", 9);
        \u0275\u0275elementStart(44, "li")(45, "span", 10);
        \u0275\u0275text(46, "Have you been in contact with a COVID-19 case in the last 14 days or been asked to self-isolate by a health offical?");
        \u0275\u0275elementEnd();
        \u0275\u0275element(47, "br")(48, "br");
        \u0275\u0275elementStart(49, "div", 11)(50, "label", 6)(51, "input", 12);
        \u0275\u0275twoWayListener("ngModelChange", function CheckinCovidComponent_Template_input_ngModelChange_51_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.contact, $event) || (ctx.contact = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275text(52, " Yes ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "label", 6)(54, "input", 13);
        \u0275\u0275twoWayListener("ngModelChange", function CheckinCovidComponent_Template_input_ngModelChange_54_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.contact, $event) || (ctx.contact = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275text(55, " No ");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(56, "button", 14);
        \u0275\u0275listener("click", function CheckinCovidComponent_Template_button_click_56_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(57, "Confirm");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "a", 15);
        \u0275\u0275pipe(59, "translate");
        \u0275\u0275elementStart(60, "icon");
        \u0275\u0275text(61, "close");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(38);
        \u0275\u0275twoWayProperty("ngModel", ctx.symptoms);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.symptoms);
        \u0275\u0275control();
        \u0275\u0275advance(10);
        \u0275\u0275twoWayProperty("ngModel", ctx.contact);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.contact);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(9, _c02));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(59, 7, "COMMON.CLOSE"))("disabled", !ctx.symptoms() && !ctx.contact());
      }
    }, dependencies: [
      PageHeadingDirective,
      IconComponent,
      RouterModule,
      RouterLink,
      FormsModule,
      DefaultValueAccessor,
      RadioControlValueAccessor,
      NgControlStatus,
      NgModel,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%]    > div[_ngcontent-%COMP%] {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n  max-height: calc(100% - 2rem);\n}\nbutton[_ngcontent-%COMP%] {\n  margin: 1rem 11rem 0;\n  width: 8rem;\n}\n/*# sourceMappingURL=checkin-covid.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckinCovidComponent, [{
    type: Component,
    args: [{ selector: "[checkin-covid]", template: `
        <div
            step-card
            class="bg-base-100 relative overflow-x-hidden overflow-y-auto rounded-sm p-4"
        >
            <h1 pageHeading class="mb-4 text-xl font-medium">
                COVID Disclaimer
            </h1>
            <ol class="list-inside list-decimal">
                <li>
                    <span id="checkin-covid-symptoms"
                        >Do you have any of the following symptoms?</span
                    ><br /><br />
                    <ul class="mb-4 list-inside list-disc px-4">
                        <li>Fever</li>
                        <li>Cough</li>
                        <li>Shortness of breath</li>
                        <li>Chills</li>
                        <li>Body aches</li>
                        <li>Sore or scratchy throat</li>
                        <li>Headache</li>
                        <li>Runny nose</li>
                        <li>Muscle pain</li>
                        <li>Vomitting</li>
                        <li>Nausea</li>
                        <li>Diarrhoa</li>
                        <li>Loss of taste or smell</li>
                    </ul>
                    <div
                        role="radiogroup"
                        aria-labelledby="checkin-covid-symptoms"
                        class="flex gap-4"
                    >
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-symptoms"
                                value="true"
                                [(ngModel)]="symptoms"
                            />
                            Yes
                        </label>
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-symptoms"
                                value="false"
                                [(ngModel)]="symptoms"
                            />
                            No
                        </label>
                    </div>
                </li>
                <hr class="my-4" />
                <li>
                    <span id="checkin-covid-contact"
                        >Have you been in contact with a COVID-19 case in the
                        last 14 days or been asked to self-isolate by a health
                        offical?</span
                    ><br /><br />
                    <div
                        role="radiogroup"
                        aria-labelledby="checkin-covid-contact"
                        class="flex gap-4"
                    >
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-contact"
                                value="true"
                                [(ngModel)]="contact"
                            />
                            Yes
                        </label>
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-contact"
                                value="false"
                                [(ngModel)]="contact"
                            />
                            No
                        </label>
                    </div>
                </li>
            </ol>
            <button btn ripple (click)="confirm()">Confirm</button>
            <a
                icon
                ripple
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                [attr.disabled]="!symptoms() && !contact()"
                class="absolute top-0 right-0"
                [routerLink]="['/welcome']"
            >
                <icon>close</icon>
            </a>
        </div>
    `, imports: [
      PageHeadingDirective,
      TranslatePipe,
      IconComponent,
      RouterModule,
      FormsModule
    ], styles: ["/* angular:styles/component:css;00ca51ab2b0fca9ea7629e0f0e281c691c3476e0efceaf2ab9b0d2c29f476cb0;/home/runner/work/user-interfaces/user-interfaces/apps/visitor-kiosk/src/app/checkin/checkin-covid.component.ts */\n:host > div {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n  max-height: calc(100% - 2rem);\n}\nbutton {\n  margin: 1rem 11rem 0;\n  width: 8rem;\n}\n/*# sourceMappingURL=checkin-covid.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckinCovidComponent, { className: "CheckinCovidComponent", filePath: "apps/visitor-kiosk/src/app/checkin/checkin-covid.component.ts", lineNumber: 132 });
})();

// apps/visitor-kiosk/src/app/checkin/checkin-details.component.ts
var _c03 = () => ["/welcome"];
function CheckinDetailsComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "FORM.HOST"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.host_name());
  }
}
function CheckinDetailsComponent_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "label", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 19);
    \u0275\u0275element(5, "input", 20);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "BOOKINGS.PASS_NUMBER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r1.form.pass_number)("placeholder", \u0275\u0275pipeBind1(6, 5, "BOOKINGS.VISITOR_PASS_PLACEHOLDER"));
    \u0275\u0275control();
  }
}
function CheckinDetailsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 0);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "h1", 2);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, CheckinDetailsComponent_Conditional_0_Conditional_4_Template, 6, 4, "div", 3);
    \u0275\u0275elementStart(5, "div", 4)(6, "label", 5);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-form-field");
    \u0275\u0275element(10, "input", 6);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(12, "div", 7);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 4)(16, "label", 8);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "app-form-field");
    \u0275\u0275element(20, "input", 9);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(22, "div", 7);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 4)(26, "label", 10);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "app-form-field");
    \u0275\u0275element(30, "input", 11);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 4)(33, "label", 12);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "app-form-field");
    \u0275\u0275element(37, "input", 13);
    \u0275\u0275pipe(38, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(39, CheckinDetailsComponent_Conditional_0_Conditional_39_Template, 7, 7, "div", 4);
    \u0275\u0275elementStart(40, "button", 14);
    \u0275\u0275listener("click", function CheckinDetailsComponent_Conditional_0_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateGuest());
    });
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "a", 15);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275elementStart(45, "icon");
    \u0275\u0275text(46, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 20, "APP.VISITOR_KIOSK.CONFIRM_DETAILS"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.host_name() ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 22, "FORM.NAME"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r1.form.name)("placeholder", \u0275\u0275pipeBind1(11, 24, "FORM.NAME"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 26, "FORM.NAME_REQUIRED"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 28, "FORM.EMAIL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r1.form.email)("placeholder", \u0275\u0275pipeBind1(21, 30, "FORM.EMAIL"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 32, "FORM.EMAIL_REQUIRED"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 34, "APP.VISITOR_KIOSK.PHONE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r1.form.phone)("placeholder", \u0275\u0275pipeBind1(31, 36, "APP.VISITOR_KIOSK.PHONE"));
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 38, "COMMON.ORGANISATION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r1.form.organisation)("placeholder", \u0275\u0275pipeBind1(38, 40, "COMMON.ORGANISATION"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.allow_pass_number() ? 39 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(42, 42, "APP.VISITOR_KIOSK.CONTINUE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(46, _c03));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(44, 44, "COMMON.CLOSE"));
  }
}
function CheckinDetailsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "div", 21);
    \u0275\u0275element(2, "app-spinner", 22);
    \u0275\u0275elementStart(3, "div", 23);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("diameter", 48);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 2, "APP.VISITOR_KIOSK.CHECKIN_LOADING"), " ");
  }
}
var CheckinDetailsComponent = class _CheckinDetailsComponent {
  constructor() {
    this._checkin = inject(CheckinStateService);
    this._router = inject(Router);
    this.form = form(this._checkin.form, (p) => {
      required(p.name, { message: "Name is required" });
      required(p.email, { message: "Email is required" });
      email(p.email, { message: "Email is invalid" });
    });
    this.host_name = computed(
      () => this._checkin.event()?.user_name || this._checkin.form().host,
      ...ngDevMode ? [{ debugName: "host_name" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ready_form = computed(
      () => !this.loading(),
      ...ngDevMode ? [{ debugName: "ready_form" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.induction_after_details = settingSignal("induction_after_details", false);
    this.allow_pass_number = settingSignal("allow_pass_number", false);
    this.induction_enabled = settingSignal("induction_enabled", false);
    this.induction_details = settingSignal("induction_details");
    this.allow_printing_label = settingSignal("allow_printing_label");
    this.allow_user_photo_setting = settingSignal("allow_user_photo", false);
    this.induction_available = computed(
      () => this.induction_enabled() && this.induction_details(),
      ...ngDevMode ? [{ debugName: "induction_available" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_user_photo = computed(
      () => this.allow_user_photo_setting() && this.allow_printing_label() !== false,
      ...ngDevMode ? [{ debugName: "allow_user_photo" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    const form_value = this._checkin.form();
    if (this._checkin.metadata === "registered") {
      this.updateGuest(false);
    } else {
      !form_value.email ? this.previous() : "";
    }
  }
  /**
   * Save the form details, then check in the guest.
   * Opens the induction first if it must come after the details.
   * On failure, shows an error and shows the form again.
   */
  async updateGuest(update = true) {
    if (update && this.form().invalid()) {
      this.form().markAsTouched();
      return;
    }
    this.loading.set(true);
    try {
      if (update) {
        await this._checkin.updateGuest().catch((e) => {
          notifyError(e);
          throw e;
        });
      }
      if (this.induction_after_details() && this.induction_available() && this._checkin.event()?.induction !== "accepted") {
        this._router.navigate(["/checkin", "induction"]);
        return;
      }
      await this._checkin.checkinGuest();
      this._router.navigate([
        "/checkin",
        this.allow_user_photo() ? "photo" : "results"
      ]);
    } catch {
    } finally {
      this.loading.set(false);
    }
  }
  previous() {
    this._router.navigate(["/checkin", "scan"]);
  }
  static {
    this.\u0275fac = function CheckinDetailsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CheckinDetailsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckinDetailsComponent, selectors: [["", "checkin-details", ""]], decls: 2, vars: 1, consts: [["autocomplete", "off", "step-card", "", 1, "bg-base-100", "relative", "flex", "w-xl", "flex-col", "items-center", "overflow-hidden", "rounded-sm", "p-4", "shadow-sm"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center"], ["pageHeading", "", 1, "m-4", "text-2xl"], ["field", "", 1, "mb-4", "flex", "flex-col"], ["field", "", 1, "flex", "flex-col"], ["for", "details-name"], ["id", "details-name", "keyboard", "", "autocomplete", "off", 3, "formField", "placeholder"], ["error", ""], ["for", "details-email"], ["id", "details-email", "keyboard", "", "type", "email", "autocomplete", "off", 3, "formField", "placeholder"], ["for", "details-phone"], ["id", "details-phone", "keyboard", "", "type", "tel", "autocomplete", "off", 3, "formField", "placeholder"], ["for", "details-org"], ["id", "details-org", "keyboard", "", "autocomplete", "off", 3, "formField", "placeholder"], ["next", "", "type", "button", "btn", "", "ripple", "", 3, "click"], ["icon", "", "ripple", "", 1, "absolute", "top-0", "right-0", 3, "routerLink"], [1, "text-sm", "font-medium"], [1, "text-lg"], ["for", "details-pass"], [1, "w-full"], ["id", "details-pass", "keyboard", "", "autocomplete", "off", 3, "formField", "placeholder"], ["step-card", "", 1, "bg-base-100", "flex", "flex-col", "items-center", "space-y-2", "rounded-sm", "p-16", "shadow-sm"], ["aria-hidden", "true", 3, "diameter"], ["announce", "", 1, "my-4", "text-lg"]], template: function CheckinDetailsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, CheckinDetailsComponent_Conditional_0_Template, 47, 47, "form", 0)(1, CheckinDetailsComponent_Conditional_1_Template, 6, 4, "div", 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.ready_form() ? 0 : 1);
      }
    }, dependencies: [
      PageHeadingDirective,
      AnnounceDirective,
      IconComponent,
      SpinnerComponent,
      RouterModule,
      RouterLink,
      FormFieldComponent,
      FormField,
      VirtualKeyboardComponent,
      TranslatePipe
    ], styles: ["\nform[_ngcontent-%COMP%] {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n}\n[field][_ngcontent-%COMP%] {\n  width: calc(100% - 2rem);\n}\nbutton[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  width: 8rem;\n}\n/*# sourceMappingURL=checkin-details.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckinDetailsComponent, [{
    type: Component,
    args: [{ selector: "[checkin-details]", template: `
        @if (ready_form()) {
            <form
                autocomplete="off"
                step-card
                animate.enter="motion-fade-in"
                class="bg-base-100 relative flex w-xl flex-col items-center overflow-hidden rounded-sm p-4 shadow-sm"
            >
                <h1 pageHeading class="m-4 text-2xl">
                    {{ 'APP.VISITOR_KIOSK.CONFIRM_DETAILS' | translate }}
                </h1>
                @if (host_name()) {
                    <div field class="mb-4 flex flex-col">
                        <div class="text-sm font-medium">
                            {{ 'FORM.HOST' | translate }}
                        </div>
                        <div class="text-lg">{{ host_name() }}</div>
                    </div>
                }
                <div field class="flex flex-col">
                    <label for="details-name">
                        {{ 'FORM.NAME' | translate }}
                    </label>
                    <app-form-field>
                        <input
                            id="details-name"
                            keyboard
                            autocomplete="off"
                            [formField]="form.name"
                            [placeholder]="'FORM.NAME' | translate"
                        />
                        <div error>
                            {{ 'FORM.NAME_REQUIRED' | translate }}
                        </div>
                    </app-form-field>
                </div>
                <div field class="flex flex-col">
                    <label for="details-email">
                        {{ 'FORM.EMAIL' | translate }}
                    </label>
                    <app-form-field>
                        <input
                            id="details-email"
                            keyboard
                            type="email"
                            autocomplete="off"
                            [formField]="form.email"
                            [placeholder]="'FORM.EMAIL' | translate"
                        />
                        <div error>{{ 'FORM.EMAIL_REQUIRED' | translate }}</div>
                    </app-form-field>
                </div>
                <div field class="flex flex-col">
                    <label for="details-phone">
                        {{ 'APP.VISITOR_KIOSK.PHONE' | translate }}
                    </label>
                    <app-form-field>
                        <input
                            id="details-phone"
                            keyboard
                            type="tel"
                            autocomplete="off"
                            [formField]="form.phone"
                            [placeholder]="
                                'APP.VISITOR_KIOSK.PHONE' | translate
                            "
                        />
                    </app-form-field>
                </div>
                <div field class="flex flex-col">
                    <label for="details-org">
                        {{ 'COMMON.ORGANISATION' | translate }}
                    </label>
                    <app-form-field>
                        <input
                            id="details-org"
                            keyboard
                            autocomplete="off"
                            [formField]="form.organisation"
                            [placeholder]="'COMMON.ORGANISATION' | translate"
                        />
                    </app-form-field>
                </div>
                @if (allow_pass_number()) {
                    <div field class="flex flex-col">
                        <label for="details-pass">
                            {{ 'BOOKINGS.PASS_NUMBER' | translate }}
                        </label>
                        <app-form-field class="w-full">
                            <input
                                id="details-pass"
                                keyboard
                                autocomplete="off"
                                [formField]="form.pass_number"
                                [placeholder]="
                                    'BOOKINGS.VISITOR_PASS_PLACEHOLDER'
                                        | translate
                                "
                            />
                        </app-form-field>
                    </div>
                }
                <button next type="button" btn ripple (click)="updateGuest()">
                    {{ 'APP.VISITOR_KIOSK.CONTINUE' | translate }}
                </button>
                <a
                    icon
                    ripple
                    class="absolute top-0 right-0"
                    [routerLink]="['/welcome']"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </a>
            </form>
        } @else {
            <div
                animate.enter="motion-fade-in"
                class="absolute inset-0 flex flex-col items-center justify-center"
            >
                <div
                    step-card
                    class="bg-base-100 flex flex-col items-center space-y-2 rounded-sm p-16 shadow-sm"
                >
                    <app-spinner
                        [diameter]="48"
                        aria-hidden="true"
                    ></app-spinner>
                    <div class="my-4 text-lg" announce>
                        {{ 'APP.VISITOR_KIOSK.CHECKIN_LOADING' | translate }}
                    </div>
                </div>
            </div>
        }
    `, imports: [
      PageHeadingDirective,
      AnnounceDirective,
      TranslatePipe,
      IconComponent,
      SpinnerComponent,
      RouterModule,
      FormFieldComponent,
      FormField,
      VirtualKeyboardComponent
    ], styles: ["/* angular:styles/component:css;a33792e615dc48068535fd49c6ab78561fd4fd12d78fb032c7f5187e35f7c658;/home/runner/work/user-interfaces/user-interfaces/apps/visitor-kiosk/src/app/checkin/checkin-details.component.ts */\nform {\n  width: 32rem;\n  max-width: calc(100vw - 2rem);\n}\n[field] {\n  width: calc(100% - 2rem);\n}\nbutton {\n  margin-bottom: 1rem;\n  width: 8rem;\n}\n/*# sourceMappingURL=checkin-details.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckinDetailsComponent, { className: "CheckinDetailsComponent", filePath: "apps/visitor-kiosk/src/app/checkin/checkin-details.component.ts", lineNumber: 187 });
})();

// apps/visitor-kiosk/src/app/checkin/checkin-induction.component.ts
var _c04 = () => ["/welcome"];
function CheckinInductionComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(4, _c04));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.CLOSE"));
  }
}
var CheckinInductionComponent = class _CheckinInductionComponent {
  constructor() {
    this._checkin = inject(CheckinStateService);
    this._router = inject(Router);
    this._org = inject(OrganisationService);
    this._allow_user_photo = settingSignal("allow_user_photo", false);
    this._allow_printing_label = settingSignal("allow_printing_label");
    this._induction_enabled = settingSignal("induction_enabled", false);
    this.event = this._checkin.event;
    this.agree = signal(
      false,
      ...ngDevMode ? [{ debugName: "agree" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.induction_details = settingSignal("induction_details");
    this.induction_after_details = settingSignal("induction_after_details", false);
    this.allow_user_photo = computed(
      () => this._allow_user_photo() && this._allow_printing_label() !== false,
      ...ngDevMode ? [{ debugName: "allow_user_photo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_enabled = computed(
      () => !!(this._induction_enabled() && this.induction_details()),
      ...ngDevMode ? [{ debugName: "is_enabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await this._org.waitUntilInitialised();
    const event = this.event();
    if (!event) {
      this._router.navigate(["/checkin"]);
      return;
    }
    if (!this.is_enabled() || event.induction === "accepted") {
      if (this.induction_after_details()) {
        this._router.navigate(["/checkin", "results"]);
      } else {
        this._router.navigate(["/checkin", "details"]);
      }
    }
  }
  async decline() {
    if (this.loading())
      return;
    this.loading.set(true);
    const declined = await this._checkin.declineInduction().then(() => true).catch((err) => {
      console.error("Error declining induction.", err);
      notifyError("Error declining induction");
      return false;
    });
    this.loading.set(false);
    if (!declined)
      return;
    this._checkin.setError(i18n("APP.VISITOR_KIOSK.INDUCTION_DECLINED"));
    notifyInfo("Induction declined successfully");
    this._router.navigate(["/checkin", "error"]);
  }
  async continue() {
    if (this.loading())
      return;
    this.loading.set(true);
    const completed = await this._checkin.completeInduction().then(() => true).catch((err) => {
      console.error("Error completing induction.", err);
      notifyError("Error completing induction");
      return false;
    });
    if (!completed) {
      this.loading.set(false);
      return;
    }
    notifySuccess("Induction completed successfully");
    if (this.induction_after_details()) {
      const checked_in = await this._checkin.checkinGuest().then(() => true).catch(() => false);
      this.loading.set(false);
      if (!checked_in)
        return;
      this._router.navigate([
        "/checkin",
        this.allow_user_photo() ? "photo" : "results"
      ]);
    } else {
      this.loading.set(false);
      this._router.navigate(["/checkin", "details"]);
    }
  }
  static {
    this.\u0275fac = function CheckinInductionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CheckinInductionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckinInductionComponent, selectors: [["", "checkin-induction", ""]], decls: 18, vars: 17, consts: [["step-card", "", 1, "bg-base-100", "relative", "flex", "w-lg", "flex-col", "items-center", "overflow-hidden", "rounded-sm", "p-4", "shadow-sm"], ["pageHeading", "", 1, "my-4"], [1, "border-base-300", "max-h-[50vh]", "w-full", "overflow-x-hidden", "overflow-y-auto", "rounded-sm", "border", "p-4", "text-sm", "whitespace-pre-wrap", "opacity-70"], [1, "my-4", "flex", "items-center", "gap-2"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "justify-center", "space-x-2"], ["btn", "", "ripple", "", 1, "clear", "w-32", "underline", 3, "click", "disabled"], ["btn", "", "ripple", "", 1, "w-32", 3, "click", "disabled"], ["icon", "", "ripple", "", 1, "absolute", "top-0", "right-0", 3, "routerLink"]], template: function CheckinInductionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "label", 3)(7, "input", 4);
        \u0275\u0275twoWayListener("ngModelChange", function CheckinInductionComponent_Template_input_ngModelChange_7_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.agree, $event) || (ctx.agree = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 5)(11, "button", 6);
        \u0275\u0275listener("click", function CheckinInductionComponent_Template_button_click_11_listener() {
          return ctx.decline();
        });
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "button", 7);
        \u0275\u0275listener("click", function CheckinInductionComponent_Template_button_click_14_listener() {
          return ctx.continue();
        });
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(17, CheckinInductionComponent_Conditional_17_Template, 4, 5, "a", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "APP.VISITOR_KIOSK.INDUCTION_MSG"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.induction_details(), " ");
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.agree);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 11, "APP.VISITOR_KIOSK.ACCEPT_TERMS"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 13, "APP.VISITOR_KIOSK.DECLINE"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", !ctx.agree() || ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 15, "COMMON.ACCEPT"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 17 : -1);
      }
    }, dependencies: [
      PageHeadingDirective,
      IconComponent,
      FormsModule,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgModel,
      RouterModule,
      RouterLink,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckinInductionComponent, [{
    type: Component,
    args: [{ selector: "[checkin-induction]", template: `
        <div
            step-card
            class="bg-base-100 relative flex w-lg flex-col items-center overflow-hidden rounded-sm p-4 shadow-sm"
        >
            <h1 pageHeading class="my-4">
                {{ 'APP.VISITOR_KIOSK.INDUCTION_MSG' | translate }}
            </h1>
            <div
                class="border-base-300 max-h-[50vh] w-full overflow-x-hidden overflow-y-auto rounded-sm border p-4 text-sm whitespace-pre-wrap opacity-70"
            >
                {{ induction_details() }}
            </div>
            <label class="my-4 flex items-center gap-2">
                <input type="checkbox" [(ngModel)]="agree" />
                {{ 'APP.VISITOR_KIOSK.ACCEPT_TERMS' | translate }}
            </label>
            <div class="flex items-center justify-center space-x-2">
                <button
                    btn
                    ripple
                    class="clear w-32 underline"
                    [disabled]="loading()"
                    (click)="decline()"
                >
                    {{ 'APP.VISITOR_KIOSK.DECLINE' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="w-32"
                    [disabled]="!agree() || loading()"
                    (click)="continue()"
                >
                    {{ 'COMMON.ACCEPT' | translate }}
                </button>
            </div>
            @if (!loading()) {
                <a
                    icon
                    ripple
                    class="absolute top-0 right-0"
                    [routerLink]="['/welcome']"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </a>
            }
        </div>
    `, imports: [
      PageHeadingDirective,
      TranslatePipe,
      IconComponent,
      FormsModule,
      RouterModule
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckinInductionComponent, { className: "CheckinInductionComponent", filePath: "apps/visitor-kiosk/src/app/checkin/checkin-induction.component.ts", lineNumber: 77 });
})();

// apps/visitor-kiosk/src/app/components/take-photo.component.ts
var _c05 = ["video"];
var _c12 = ["canvas"];
function TakePhotoComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 5);
  }
}
function TakePhotoComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "icon", 9);
    \u0275\u0275text(2, "videocam_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 10);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "APP.VISITOR_KIOSK.CAMERA_OFF"), " ");
  }
}
function TakePhotoComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275element(1, "app-spinner", 11);
    \u0275\u0275elementStart(2, "div", 12);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "APP.VISITOR_KIOSK.PLEASE_WAIT"), " ");
  }
}
function TakePhotoComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275listener("click", function TakePhotoComponent_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.back.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 14);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275listener("click", function TakePhotoComponent_Conditional_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.takePhoto());
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.back_text() || \u0275\u0275pipeBind1(2, 3, "COMMON.BACK"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading() || ctx_r1.camera_error());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, "APP.VISITOR_KIOSK.TAKE_PHOTO_ACTION"), " ");
  }
}
function TakePhotoComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275listener("click", function TakePhotoComponent_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelPhoto());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 15);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275listener("click", function TakePhotoComponent_Conditional_10_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.acceptPhoto());
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "APP.VISITOR_KIOSK.RETAKE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "COMMON.ACCEPT"), " ");
  }
}
var FIRST_FRAME_TIMEOUT_MS = 1e4;
function stopTracks(stream) {
  for (const track of stream.getTracks()) {
    track.stop();
  }
}
var TakePhotoComponent = class _TakePhotoComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this.back_text = input(
      "",
      ...ngDevMode ? [{ debugName: "back_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.captured = output();
    this.back = output();
    this.has_photo = signal(
      false,
      ...ngDevMode ? [{ debugName: "has_photo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.camera_error = signal(
      false,
      ...ngDevMode ? [{ debugName: "camera_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._destroyed = false;
    this._video_el = viewChild(
      "video",
      ...ngDevMode ? [{ debugName: "_video_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._canvas_el = viewChild(
      "canvas",
      ...ngDevMode ? [{ debugName: "_canvas_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.constraints = {
      audio: false,
      video: {
        aspectRatio: { ideal: 1, exact: 1 }
      }
    };
    this.image_url = signal(
      null,
      ...ngDevMode ? [{ debugName: "image_url" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.loading.set(true);
    this.startCapture();
  }
  ngOnDestroy() {
    this._destroyed = true;
    this.stopCapture();
  }
  async startCapture() {
    this.image_url.set(null);
    this.camera_error.set(false);
    try {
      const media = navigator.mediaDevices;
      if (!media)
        throw new Error("Camera API is not available.");
      const stream = await media.getUserMedia(this.constraints);
      if (this._destroyed)
        return stopTracks(stream);
      const video = this._video_el().nativeElement;
      video.srcObject = stream;
      if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        await withTimeout(new Promise((resolve) => video.addEventListener("loadeddata", resolve, {
          once: true
        })), FIRST_FRAME_TIMEOUT_MS, "Camera did not show a frame.");
      }
    } catch (error) {
      console.error("Unable to start camera.", error);
      this.stopCapture();
      if (!this._destroyed)
        this.camera_error.set(true);
    } finally {
      if (!this._destroyed)
        this.loading.set(false);
    }
  }
  stopCapture() {
    const el = this._video_el().nativeElement;
    if (!el?.srcObject)
      return;
    stopTracks(el.srcObject);
  }
  takePhoto() {
    const vid_el = this._video_el().nativeElement;
    if (vid_el.readyState < HTMLMediaElement.HAVE_CURRENT_DATA)
      return;
    const { videoWidth, videoHeight } = vid_el;
    this.loading.set(true);
    const canvas = this._canvas_el().nativeElement;
    const ctx = canvas.getContext("2d");
    const cw = canvas.width;
    const ch = canvas.height;
    const min_dim = Math.min(videoWidth, videoHeight);
    const sw = Math.min(min_dim, canvas.width);
    const sh = Math.min(min_dim, canvas.height);
    const sx = (videoWidth - sw) / 2;
    const sy = (videoHeight - sh) / 2;
    ctx.drawImage(vid_el, sx, sy, sw, sh, 0, 0, cw, ch);
    this.has_photo.set(true);
    this.stopCapture();
    this.loading.set(false);
  }
  /** Fades the photo out and starts the camera again */
  cancelPhoto() {
    this.loading.set(true);
    this.has_photo.set(false);
    this.startCapture();
  }
  acceptPhoto() {
    const canvas = this._canvas_el().nativeElement;
    try {
      this.image_url.set(canvas.toDataURL("image/jpeg", 0.75));
      this.captured.emit(this.image_url());
    } catch (err) {
      console.error("Failed to convert canvas blob into JPEG image. Error: ", err);
      this.captured.emit(null);
      this.cancelPhoto();
    }
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275TakePhotoComponent_BaseFactory;
      return function TakePhotoComponent_Factory(__ngFactoryType__) {
        return (\u0275TakePhotoComponent_BaseFactory || (\u0275TakePhotoComponent_BaseFactory = \u0275\u0275getInheritedFactory(_TakePhotoComponent)))(__ngFactoryType__ || _TakePhotoComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TakePhotoComponent, selectors: [["a-take-photo"]], viewQuery: function TakePhotoComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._video_el, _c05, 5)(ctx._canvas_el, _c12, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { back_text: [1, "back_text"] }, outputs: { captured: "captured", back: "back" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 11, vars: 7, consts: [["video", ""], ["canvas", ""], ["name", "camera", 1, "border-base-300", "bg-base-200", "relative", "flex", "h-88", "w-88", "flex-col", "items-center", "justify-center", "overflow-hidden", "rounded-full", "border-2"], ["id", "video", "autoplay", "", 1, "absolute", "top-1/2", "left-1/2", "mx-auto", "min-h-full", "min-w-full", "-translate-x-1/2", "-translate-y-1/2", "object-cover"], ["id", "canvas", "width", "400", "height", "400", 1, "absolute", "top-1/2", "left-1/2", "mx-auto", "h-full", "w-full", "-translate-x-1/2", "-translate-y-1/2", "object-cover"], ["shutter", "", "aria-hidden", "true"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center", "space-y-2", "p-8", "text-center", "opacity-70"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", "justify-center", "space-y-4"], [1, "mt-4", "flex", "w-full", "items-center", "justify-center", "space-x-2"], ["aria-hidden", "true", 1, "text-6xl"], ["announce", ""], ["diameter", "32", "aria-hidden", "true"], ["announce", "", 1, "text"], ["btn", "", "ripple", "", 1, "inverse", "flex-1", 3, "click"], ["btn", "", "ripple", "", 1, "take-photo", "flex-1", 3, "click", "disabled"], ["btn", "", "ripple", "", 1, "flex-1", 3, "click"]], template: function TakePhotoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2);
        \u0275\u0275element(1, "video", 3, 0)(3, "canvas", 4, 1);
        \u0275\u0275conditionalCreate(5, TakePhotoComponent_Conditional_5_Template, 1, 0, "div", 5);
        \u0275\u0275conditionalCreate(6, TakePhotoComponent_Conditional_6_Template, 6, 3, "div", 6)(7, TakePhotoComponent_Conditional_7_Template, 5, 3, "div", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 8);
        \u0275\u0275conditionalCreate(9, TakePhotoComponent_Conditional_9_Template, 6, 7)(10, TakePhotoComponent_Conditional_10_Template, 6, 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275classProp("opacity-0", ctx.has_photo());
        \u0275\u0275advance(2);
        \u0275\u0275classProp("opacity-0", !ctx.has_photo());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.has_photo() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.camera_error() ? 6 : ctx.loading() ? 7 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.has_photo() ? 9 : 10);
      }
    }, dependencies: [
      AnnounceDirective,
      IconComponent,
      SpinnerComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n[name=camera][_ngcontent-%COMP%] {\n  width: 22.5rem;\n  height: 25rem;\n}\nvideo[_ngcontent-%COMP%], \ncanvas[_ngcontent-%COMP%] {\n  transition: opacity var(--%NS%motion-base) var(--%NS%motion-ease);\n}\n[shutter][_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background: white;\n  opacity: 0;\n  animation: _ngcontent-%COMP%_shutter var(--%NS%motion-base) ease-out;\n}\n@keyframes _ngcontent-%COMP%_shutter {\n  from {\n    opacity: 0.8;\n  }\n}\nbutton[_ngcontent-%COMP%] {\n  width: 8rem;\n}\n/*# sourceMappingURL=take-photo.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TakePhotoComponent, [{
    type: Component,
    args: [{ selector: "a-take-photo", template: `
        <div
            name="camera"
            class="border-base-300 bg-base-200 relative flex h-88 w-88 flex-col items-center justify-center overflow-hidden rounded-full border-2"
        >
            <video
                id="video"
                #video
                autoplay
                [class.opacity-0]="has_photo()"
                class="absolute top-1/2 left-1/2 mx-auto min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
            ></video>
            <canvas
                id="canvas"
                #canvas
                width="400"
                height="400"
                class="absolute top-1/2 left-1/2 mx-auto h-full w-full -translate-x-1/2 -translate-y-1/2 object-cover"
                [class.opacity-0]="!has_photo()"
            ></canvas>
            @if (has_photo()) {
                <div shutter aria-hidden="true"></div>
            }
            @if (camera_error()) {
                <div
                    animate.enter="motion-fade-in"
                    class="absolute inset-0 flex flex-col items-center justify-center space-y-2 p-8 text-center opacity-70"
                >
                    <icon class="text-6xl" aria-hidden="true"
                        >videocam_off</icon
                    >
                    <p announce>
                        {{ 'APP.VISITOR_KIOSK.CAMERA_OFF' | translate }}
                    </p>
                </div>
            } @else if (loading()) {
                <div
                    animate.enter="motion-fade-in"
                    class="absolute inset-0 flex flex-col items-center justify-center space-y-4"
                >
                    <app-spinner diameter="32" aria-hidden="true"></app-spinner>
                    <div class="text" announce>
                        {{ 'APP.VISITOR_KIOSK.PLEASE_WAIT' | translate }}
                    </div>
                </div>
            }
        </div>
        <div class="mt-4 flex w-full items-center justify-center space-x-2">
            @if (!has_photo()) {
                <button
                    animate.enter="motion-fade-in"
                    class="inverse flex-1"
                    btn
                    ripple
                    (click)="back.emit()"
                >
                    {{ back_text() || ('COMMON.BACK' | translate) }}
                </button>
                <button
                    animate.enter="motion-fade-in"
                    class="take-photo flex-1"
                    btn
                    ripple
                    [disabled]="loading() || camera_error()"
                    (click)="takePhoto()"
                >
                    {{ 'APP.VISITOR_KIOSK.TAKE_PHOTO_ACTION' | translate }}
                </button>
            } @else {
                <button
                    animate.enter="motion-fade-in"
                    class="inverse flex-1"
                    btn
                    ripple
                    (click)="cancelPhoto()"
                >
                    {{ 'APP.VISITOR_KIOSK.RETAKE' | translate }}
                </button>
                <button
                    animate.enter="motion-fade-in"
                    btn
                    ripple
                    class="flex-1"
                    (click)="acceptPhoto()"
                >
                    {{ 'COMMON.ACCEPT' | translate }}
                </button>
            }
        </div>
    `, imports: [
      AnnounceDirective,
      TranslatePipe,
      IconComponent,
      SpinnerComponent
    ], styles: ["/* angular:styles/component:css;3abadf5605daa6499b40fb1524faf4b14ecf220bc7f5935fe1f8814cb9bef33b;/home/runner/work/user-interfaces/user-interfaces/apps/visitor-kiosk/src/app/components/take-photo.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n[name=camera] {\n  width: 22.5rem;\n  height: 25rem;\n}\nvideo,\ncanvas {\n  transition: opacity var(--motion-base) var(--motion-ease);\n}\n[shutter] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background: white;\n  opacity: 0;\n  animation: shutter var(--motion-base) ease-out;\n}\n@keyframes shutter {\n  from {\n    opacity: 0.8;\n  }\n}\nbutton {\n  width: 8rem;\n}\n/*# sourceMappingURL=take-photo.component.css.map */\n"] }]
  }], null, { back_text: [{ type: Input, args: [{ isSignal: true, alias: "back_text", required: false }] }], captured: [{ type: Output, args: ["captured"] }], back: [{ type: Output, args: ["back"] }], _video_el: [{ type: ViewChild, args: ["video", { isSignal: true }] }], _canvas_el: [{ type: ViewChild, args: ["canvas", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TakePhotoComponent, { className: "TakePhotoComponent", filePath: "apps/visitor-kiosk/src/app/components/take-photo.component.ts", lineNumber: 167 });
})();

// apps/visitor-kiosk/src/app/checkin/checkin-photo.component.ts
function CheckinPhotoComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "h1", 2);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a-take-photo", 3);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("captured", function CheckinPhotoComponent_Conditional_0_Template_a_take_photo_captured_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handlePhoto($event));
    })("back", function CheckinPhotoComponent_Conditional_0_Template_a_take_photo_back_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.skip());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "APP.VISITOR_KIOSK.TAKE_PHOTO"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("back_text", \u0275\u0275pipeBind1(5, 4, "APP.VISITOR_KIOSK.SKIP"));
  }
}
function CheckinPhotoComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275element(1, "app-spinner", 4);
    \u0275\u0275elementStart(2, "div", 5);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 48);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "APP.VISITOR_KIOSK.PRINT_LOADING"), " ");
  }
}
var CheckinPhotoComponent = class _CheckinPhotoComponent {
  constructor() {
    this._checkin = inject(CheckinStateService);
    this._router = inject(Router);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.loading.set(false);
  }
  skip() {
    this._router.navigate(["/checkin", "results"]);
  }
  async handlePhoto(event) {
    if (!event)
      return notifyError("Error saving image, please try again");
    this.loading.set(true);
    this._checkin.setPhoto(event);
    this.loading.set(false);
    this._router.navigate(["/checkin", "results"]);
  }
  static {
    this.\u0275fac = function CheckinPhotoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CheckinPhotoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckinPhotoComponent, selectors: [["checkin-photo"]], decls: 2, vars: 1, consts: [["step-card", "", 1, "bg-base-100", "relative", "flex", "w-[24rem]", "flex-col", "items-center", "overflow-hidden", "rounded-sm", "p-4", "shadow-sm"], [1, "m-auto", "flex", "flex-col", "items-center"], ["pageHeading", "", 1, "mb-4", "text-xl"], [3, "captured", "back", "back_text"], ["aria-hidden", "true", 3, "diameter"], ["announce", "", 1, "my-4", "text-lg", "text-white"]], template: function CheckinPhotoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, CheckinPhotoComponent_Conditional_0_Template, 6, 6, "div", 0)(1, CheckinPhotoComponent_Conditional_1_Template, 5, 4, "div", 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(!ctx.loading() ? 0 : 1);
      }
    }, dependencies: [
      PageHeadingDirective,
      AnnounceDirective,
      SpinnerComponent,
      TakePhotoComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckinPhotoComponent, [{
    type: Component,
    args: [{ selector: "checkin-photo", template: `
        @if (!loading()) {
            <div
                step-card
                animate.enter="motion-fade-in"
                class="bg-base-100 relative flex w-[24rem] flex-col items-center overflow-hidden rounded-sm p-4 shadow-sm"
            >
                <h1 pageHeading class="mb-4 text-xl">
                    {{ 'APP.VISITOR_KIOSK.TAKE_PHOTO' | translate }}
                </h1>
                <a-take-photo
                    (captured)="handlePhoto($event)"
                    [back_text]="'APP.VISITOR_KIOSK.SKIP' | translate"
                    (back)="skip()"
                ></a-take-photo>
            </div>
        } @else {
            <div
                animate.enter="motion-fade-in"
                class="m-auto flex flex-col items-center"
            >
                <app-spinner [diameter]="48" aria-hidden="true"></app-spinner>
                <div class="my-4 text-lg text-white" announce>
                    {{ 'APP.VISITOR_KIOSK.PRINT_LOADING' | translate }}
                </div>
            </div>
        }
    `, imports: [
      PageHeadingDirective,
      AnnounceDirective,
      TranslatePipe,
      SpinnerComponent,
      TakePhotoComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckinPhotoComponent, { className: "CheckinPhotoComponent", filePath: "apps/visitor-kiosk/src/app/checkin/checkin-photo.component.ts", lineNumber: 52 });
})();

// libs/assets/src/lib/catering-assets.fn.ts
var CATERING_CATEGORY_NAME = "_CATERING_";
var CATERING_TYPE_PREFIX = "CATERING:";
var STANDALONE_CATERER_NAME = "_STANDALONE_";
var STANDALONE_CATERER_LABEL = "standalone";
var _catering_category_id_promise = null;
var _catering_types_promise = null;
function fromCateringTypeName(type_name = "") {
  const name = type_name.startsWith(CATERING_TYPE_PREFIX) ? type_name.slice(CATERING_TYPE_PREFIX.length) : type_name;
  return name === STANDALONE_CATERER_NAME ? STANDALONE_CATERER_LABEL : name;
}
function isCateringTypeName(type_name = "") {
  return type_name.startsWith(CATERING_TYPE_PREFIX);
}
function resolveCateringCategoryId() {
  if (!_catering_category_id_promise) {
    const request = ensureHiddenCategory(CATERING_CATEGORY_NAME).then((category) => category.id);
    request.catch(() => {
      if (_catering_category_id_promise === request) {
        _catering_category_id_promise = null;
      }
    });
    _catering_category_id_promise = request;
  }
  return _catering_category_id_promise;
}
function query_catering_types() {
  if (!_catering_types_promise) {
    const request = resolveCateringCategoryId().then((category_id) => asset_types_exports.query({ category_id, limit: 500 }).then(orThrowPage)).then((_) => _.data.filter((type) => isCateringTypeName(type.name || ""))).catch(() => {
      if (_catering_types_promise === request) {
        _catering_types_promise = null;
      }
      return [];
    });
    _catering_types_promise = request;
  }
  return _catering_types_promise;
}
function toCateringItem(asset, caterer) {
  const details = asset.other_data || {};
  return new CateringItem({
    id: asset.id,
    name: asset.name || asset.identifier || asset.id,
    caterer,
    category: details.category || "",
    description: details.description || "",
    unit_price: +details.unit_price || 0,
    quantity: +details.quantity || 0,
    options: details.options instanceof Array ? details.options : [],
    tags: details.tags instanceof Array ? details.tags : [],
    accept_points: !!details.accept_points,
    discount_cap: +details.discount_cap || 0,
    images: asset.images instanceof Array ? asset.images : details.images instanceof Array ? details.images : [],
    hide_for_zones: details.hide_for_zones instanceof Array ? details.hide_for_zones : []
  });
}
async function queryCateringItems(zone_id, options = {}) {
  if (!zone_id)
    return [];
  const types = await query_catering_types();
  if (!types.length)
    return [];
  const results = await Promise.all(types.map((type) => assets_exports.query({ zone_id, type_id: type.id, limit: 500 }, { signal: options.signal }).then(orThrowPage).then((assets) => assets.data.map((asset) => toCateringItem(asset, fromCateringTypeName(type.name || ""))))));
  return flatten(results).sort((a, b) => a.name.localeCompare(b.name));
}

// apps/visitor-kiosk/src/app/checkin/checkin-preferences.component.ts
var _c06 = () => ["/welcome"];
function CheckinPreferencesComponent_Conditional_0_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("value", item_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r3.name, " ");
  }
}
function CheckinPreferencesComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275text(1, " You have already selected a beverage. ");
    \u0275\u0275elementEnd();
  }
}
function CheckinPreferencesComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "h1", 2);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 3)(5, "app-form-field", 3)(6, "app-select", 4);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function CheckinPreferencesComponent_Conditional_0_Template_app_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.beverage, $event) || (ctx_r1.beverage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(8, CheckinPreferencesComponent_Conditional_0_For_9_Template, 2, 2, "app-option", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, CheckinPreferencesComponent_Conditional_0_Conditional_10_Template, 2, 0, "div", 6);
    \u0275\u0275elementStart(11, "div", 7)(12, "button", 8);
    \u0275\u0275listener("click", function CheckinPreferencesComponent_Conditional_0_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.update());
    });
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "a", 9);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementStart(17, "icon");
    \u0275\u0275text(18, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 8, "APP.VISITOR_KIOSK.BEVERAGE_MSG"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.beverage);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(7, 10, "APP.VISITOR_KIOSK.BEVERAGE_SELECT"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.menu());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.has_beverage() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.has_beverage());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 12, ctx_r1.beverage() ? "COMMON.SAVE" : "APP.VISITOR_KIOSK.CONTINUE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(16, _c06));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(16, 14, "COMMON.CLOSE"));
  }
}
function CheckinPreferencesComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275element(1, "app-spinner", 10);
    \u0275\u0275elementStart(2, "div", 11);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, ctx_r1.type() === "menu" ? "APP.VISITOR_KIOSK.BEVERAGE_MENU_LOADING" : "APP.VISITOR_KIOSK.BEVERAGE_LOADING"), " ");
  }
}
var CheckinPreferencesComponent = class _CheckinPreferencesComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._checkin = inject(CheckinStateService);
    this._org = inject(OrganisationService);
    this._last_jwt = "";
    this.saving = signal(
      false,
      ...ngDevMode ? [{ debugName: "saving" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._visitor_ready = signal(
      false,
      ...ngDevMode ? [{ debugName: "_visitor_ready" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.type = signal(
      "menu",
      ...ngDevMode ? [{ debugName: "type" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.existing_beverage = signal(
      null,
      ...ngDevMode ? [{ debugName: "existing_beverage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.beverage = signal(
      null,
      ...ngDevMode ? [{ debugName: "beverage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_beverage = computed(
      () => !!this.existing_beverage(),
      ...ngDevMode ? [{ debugName: "has_beverage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.event = this._checkin.event;
    this._link_bld_id = signal(
      "",
      ...ngDevMode ? [{ debugName: "_link_bld_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bld_id = computed(
      () => this._link_bld_id() || this._org.active_building()?.id || "",
      ...ngDevMode ? [{ debugName: "bld_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.menu = signal(
      [],
      ...ngDevMode ? [{ debugName: "menu" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this.saving() || !this.menu().length || !this._visitor_ready(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_standalone = settingSignal("standalone_visitor_location", "");
    this._load_menu = effect(
      async (onCleanup) => {
        const bld = this.bld_id();
        const controller = new AbortController();
        onCleanup(() => controller.abort());
        if (!bld) {
          this.menu.set([]);
          return;
        }
        const menu = await queryCateringItems(bld, {
          signal: controller.signal
        }).catch(() => []);
        if (controller.signal.aborted)
          return;
        const drinks = menu.filter((_) => (_.tags || []).find((_2) => _2.toLowerCase() === "drink" || _2.toLowerCase() === "drinks" || _2.toLowerCase() === "beverage"));
        this.menu.set(drinks);
        if (drinks.length)
          return;
        notifyError("No menu available");
        this.next();
      },
      ...ngDevMode ? [{ debugName: "_load_menu" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.type.set("menu");
    this.loadJwtFromRoute().then(() => this.loadExistingBeverage()).then(() => this._visitor_ready.set(true)).catch(() => void 0);
  }
  async update() {
    this.type.set("save");
    if (!this.beverage())
      return this.next();
    const booking = this._checkin.event();
    if (!booking)
      return notifyError(i18n("APP.VISITOR_KIOSK.LOAD_ERROR"));
    this.saving.set(true);
    const email2 = booking.asset_id;
    const catering_item = new CateringItem(__spreadProps(__spreadValues({}, this.beverage()), {
      quantity: 1
    }));
    const saved = await setGuestCateringItem(email2, catering_item, booking.id).then(() => true).catch((err) => {
      console.error("Error saving beverage.", err);
      notifyError("Error saving beverage");
      return false;
    });
    this.saving.set(false);
    if (!saved)
      return;
    notifySuccess(i18n("APP.VISITOR_KIOSK.BEVERAGE_SUCCESS"));
    this.next();
  }
  next() {
    this._router.navigate(["/welcome"]);
  }
  handleError(message) {
    this._checkin.setError(message?.statusText || message);
    this._router.navigate(["/checkin", "error"]);
  }
  async loadJwtFromRoute() {
    const params = this._route.snapshot.queryParamMap;
    const jwt = params.get("jwt") || params.get("token") || parseTokenFromUrl(window.location.href);
    if (!jwt || jwt === this._last_jwt)
      return;
    this._last_jwt = jwt;
    setToken(jwt);
    const data = parseJWT(jwt);
    const user = data.u;
    if (!user)
      return;
    const email2 = user.e;
    const [event_id, , bld_zone] = user.r || [];
    this._link_bld_id.set(bld_zone || "");
    await this._checkin.loadGuestAndEvent(email2, event_id).catch((err) => {
      this.handleError("Unable to find visitor or a meeting associated with the given email address.");
      throw err;
    });
  }
  async loadExistingBeverage() {
    const event = this.event();
    if (!event)
      return this.next();
    if (!event.linked_event && !this.allow_standalone()) {
      log("CHECKIN", "Visitor booking does not support catering.", void 0, "info");
    }
    const existing = await getGuestCateringItem(event.asset_id, event.id).catch(() => null);
    if (existing) {
      this.existing_beverage.set(existing);
      this.beverage.set(existing);
    }
  }
  static {
    this.\u0275fac = function CheckinPreferencesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CheckinPreferencesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckinPreferencesComponent, selectors: [["checkin-preferences"]], decls: 2, vars: 1, consts: [["step-card", "", 1, "bg-base-100", "relative", "flex", "w-xl", "flex-col", "items-center", "overflow-hidden", "rounded-sm", "p-4", "shadow-sm"], ["step-card", "", 1, "bg-base-100", "relative", "flex", "h-80", "w-md", "flex-col", "items-center", "justify-center", "space-y-2", "overflow-hidden", "rounded-sm", "p-8", "shadow-sm"], ["pageHeading", "", "id", "checkin-preferences-title", 1, "mb-2", "w-full", "text-xl"], [1, "w-full"], ["aria-labelledby", "checkin-preferences-title", 3, "ngModelChange", "ngModel", "placeholder"], [3, "value"], [1, "bg-warning", "text-warning-content", "rounded-sm", "px-2", "py-1"], [1, "flex", "w-full", "items-center", "justify-end"], ["btn", "", "ripple", "", 1, "w-32", 3, "click", "disabled"], ["icon", "", "ripple", "", 1, "absolute", "top-2", "right-2", 3, "routerLink"], ["aria-hidden", "true", 3, "diameter"], ["announce", ""]], template: function CheckinPreferencesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, CheckinPreferencesComponent_Conditional_0_Template, 19, 17, "div", 0)(1, CheckinPreferencesComponent_Conditional_1_Template, 5, 4, "div", 1);
      }
      if (rf & 2) {
        \u0275\u0275conditional(!ctx.loading() ? 0 : 1);
      }
    }, dependencies: [
      PageHeadingDirective,
      AnnounceDirective,
      FormsModule,
      NgControlStatus,
      NgModel,
      IconComponent,
      SpinnerComponent,
      RouterModule,
      RouterLink,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%]    > div[_ngcontent-%COMP%] {\n  max-width: calc(100vw - 2rem);\n}\n/*# sourceMappingURL=checkin-preferences.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckinPreferencesComponent, [{
    type: Component,
    args: [{ selector: "checkin-preferences", template: `
        @if (!loading()) {
            <div
                step-card
                animate.enter="motion-fade-in"
                class="bg-base-100 relative flex w-xl flex-col items-center overflow-hidden rounded-sm p-4 shadow-sm"
            >
                <h1
                    pageHeading
                    id="checkin-preferences-title"
                    class="mb-2 w-full text-xl"
                >
                    {{ 'APP.VISITOR_KIOSK.BEVERAGE_MSG' | translate }}
                </h1>
                <div class="w-full">
                    <app-form-field class="w-full">
                        <app-select
                            aria-labelledby="checkin-preferences-title"
                            [(ngModel)]="beverage"
                            [placeholder]="
                                'APP.VISITOR_KIOSK.BEVERAGE_SELECT' | translate
                            "
                        >
                            @for (item of menu(); track item) {
                                <app-option [value]="item">
                                    {{ item.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                @if (has_beverage()) {
                    <div
                        animate.enter="motion-fade-in"
                        class="bg-warning text-warning-content rounded-sm px-2 py-1"
                    >
                        You have already selected a beverage.
                    </div>
                }
                <div class="flex w-full items-center justify-end">
                    <button
                        btn
                        ripple
                        class="w-32"
                        [disabled]="has_beverage()"
                        (click)="update()"
                    >
                        {{
                            (beverage()
                                ? 'COMMON.SAVE'
                                : 'APP.VISITOR_KIOSK.CONTINUE'
                            ) | translate
                        }}
                    </button>
                </div>
                <a
                    icon
                    ripple
                    class="absolute top-2 right-2"
                    [routerLink]="['/welcome']"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </a>
            </div>
        } @else {
            <div
                step-card
                animate.enter="motion-fade-in"
                class="bg-base-100 relative flex h-80 w-md flex-col items-center justify-center space-y-2 overflow-hidden rounded-sm p-8 shadow-sm"
            >
                <app-spinner [diameter]="32" aria-hidden="true"></app-spinner>
                <div announce>
                    {{
                        (type() === 'menu'
                            ? 'APP.VISITOR_KIOSK.BEVERAGE_MENU_LOADING'
                            : 'APP.VISITOR_KIOSK.BEVERAGE_LOADING'
                        ) | translate
                    }}
                </div>
            </div>
        }
    `, imports: [
      PageHeadingDirective,
      AnnounceDirective,
      FormsModule,
      TranslatePipe,
      IconComponent,
      SpinnerComponent,
      RouterModule,
      FormFieldComponent,
      SelectComponent,
      OptionComponent
    ], styles: ["/* angular:styles/component:css;45a1e70cbb4b993091add757337674b51f7e2cd5d8c6d8ffd9f9f0736356a592;/home/runner/work/user-interfaces/user-interfaces/apps/visitor-kiosk/src/app/checkin/checkin-preferences.component.ts */\n:host > div {\n  max-width: calc(100vw - 2rem);\n}\n/*# sourceMappingURL=checkin-preferences.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckinPreferencesComponent, { className: "CheckinPreferencesComponent", filePath: "apps/visitor-kiosk/src/app/checkin/checkin-preferences.component.ts", lineNumber: 143 });
})();

// apps/visitor-kiosk/src/app/checkin/checkin-result.component.ts
var _c07 = (a0, a1, a2, a3, a4, a5, a6, a7, a8, a9) => ({ name: a0, email: a1, photo: a2, title: a3, host: a4, zones: a5, date: a6, extra_details: a7, pass_number: a8, qr_code: a9 });
function CheckinResultsComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function CheckinResultsComponent_Conditional_0_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.print());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.VISITOR_KIOSK.PRINT_LABEL"), " ");
  }
}
function CheckinResultsComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function CheckinResultsComponent_Conditional_0_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.next());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "APP.VISITOR_KIOSK.BEVERAGES"), " ");
  }
}
function CheckinResultsComponent_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "user-label", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r5 = \u0275\u0275readContextLet(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-size", ctx_r2.label_size().scale + "mm");
    \u0275\u0275property("user", \u0275\u0275pureFunctionV(5, _c07, [ev_r5?.asset_name || ev_r5?.description, ev_r5?.asset_id, ctx_r2.photo(), ev_r5?.title, ev_r5?.user_name || ev_r5.user_email, ev_r5?.zones, ev_r5?.date || ctx_r2.date(), ev_r5?.extension_data?.extra_details, ev_r5?.extension_data?.pass_number, ctx_r2.qr_code()]))("width", ctx_r2.label_size().width)("height", ctx_r2.label_size().height);
  }
}
function CheckinResultsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275declareLet(1);
    \u0275\u0275elementStart(2, "icon", 1);
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h1", 2);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "div", 3);
    \u0275\u0275elementStart(8, "div", 4);
    \u0275\u0275conditionalCreate(9, CheckinResultsComponent_Conditional_0_Conditional_9_Template, 3, 3, "button", 5);
    \u0275\u0275conditionalCreate(10, CheckinResultsComponent_Conditional_0_Conditional_10_Template, 3, 3, "button", 6);
    \u0275\u0275elementStart(11, "button", 7);
    \u0275\u0275listener("click", function CheckinResultsComponent_Conditional_0_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.done());
    });
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(14, CheckinResultsComponent_Conditional_0_Conditional_14_Template, 2, 16, "div", 8);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    const ev_r6 = \u0275\u0275storeLet(ctx_r2.event());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, ev_r6.extension_data?.self_registered ? "APP.VISITOR_KIOSK.CHECKED_IN_MSG_SELF_REG" : "APP.VISITOR_KIOSK.CHECKED_IN_MSG"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", ctx_r2.result_template(), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.allow_printing_label ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.allow_beverages() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 9, "APP.VISITOR_KIOSK.CONFIRM"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.printing() ? 14 : -1);
  }
}
var DEFAULT_TEMPLATE = `
<p class="text-center">
    Welcome, you have a meeting at {{ time }} with {{ host_name }}.
    <br />{{ host_name }} has been notified and will be with you shortly.
</p>
<p class="text-center">{{ can_use_lift }}</p>
`;
var CheckinResultsComponent = class _CheckinResultsComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._router = inject(Router);
    this._date = inject(DatePipe);
    this._checkin = inject(CheckinStateService);
    this.qr_code = signal(
      "",
      ...ngDevMode ? [{ debugName: "qr_code" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.date = signal(
      Date.now(),
      ...ngDevMode ? [{ debugName: "date" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.zones = signal(
      [],
      ...ngDevMode ? [{ debugName: "zones" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.booking = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allow_beverages = signal(
      false,
      ...ngDevMode ? [{ debugName: "allow_beverages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.printing = signal(
      false,
      ...ngDevMode ? [{ debugName: "printing" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.label_size = signal(
      { width: 25, height: 15, scale: 4 },
      ...ngDevMode ? [{ debugName: "label_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.event = this._checkin.event;
    this.guest = this._checkin.guest;
    this.photo = this._checkin.photo;
    this.level = computed(
      () => {
        const event = this.event();
        this._org.initialised();
        return event ? this._org.levelWithID(event.zones) : null;
      },
      ...ngDevMode ? [{ debugName: "level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.result_template = computed(
      () => {
        const event = this.event();
        const guest = this.guest();
        if (!event || !guest)
          return DEFAULT_TEMPLATE;
        let template = this._settings.get("app.checked_in_template");
        if (!template)
          template = DEFAULT_TEMPLATE;
        let updated_template = template.replace(/{{ title }}/g, event?.title || "").replace(/{{ room_name }}/g, event?.extension_data?.location_id || "").replace(/{{ host_name }}/g, event?.user_name || "").replace(/{{ host_email }}/g, event?.user_email || "").replace(/{{ visitor_name }}/g, guest?.name || "").replace(/{{ visitor_email }}/g, guest?.email || "").replace(/{{ can_use_lift }}/g, event?.extension_data?.can_use_lift ? `Please use the visitor access lift over there` : `Please wait in the lobby.`);
        try {
          const date = event.date || event.event_start * 1e3 || event.booking_start * 1e3 || startOfMinute(Date.now());
          updated_template = updated_template.replace(/{{ date }}/g, this._date.transform(date, "mediumDate")).replace(/{{ time }}/g, this._date.transform(date, this.time_format));
        } catch {
        }
        return updated_template;
      },
      ...ngDevMode ? [{ debugName: "result_template" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.print = () => {
      this.printing.set(true);
      this.qr_code.set(generateQRCode(this.booking()?.asset_id));
      window.addEventListener("afterprint", () => this.printing.set(false), {
        once: true
      });
      this.timeout("print", () => window.print());
    };
  }
  get time_format() {
    return this._settings.time_format;
  }
  get now() {
    return startOfMinute(roundToNearestMinutes(Date.now(), { nearestTo: 5 }));
  }
  get allow_printing_label() {
    return this._settings.get("app.allow_printing_label") !== false;
  }
  async ngOnInit() {
    const event = this._checkin.event();
    !event ? this.previous() : "";
    if (!event)
      return;
    this.date.set(event.date || event.booking_start * 1e3);
    this.zones.set(event.zones);
    this.booking.set(event);
    const standalone_location = this._settings.get("app.standalone_visitor_location");
    this.allow_beverages.set(this._settings.get("app.allow_beverages") && (event.linked_event || standalone_location));
    const label_size = this._settings.get("app.visitor_label_size") || {};
    this.label_size.set({
      width: label_size.width || 25,
      height: label_size.height || 15,
      scale: label_size.scale || 4
    });
  }
  previous() {
    this._router.navigate(["/checkin"]);
  }
  done() {
    this._router.navigate(["/welcome"]);
  }
  async next() {
    const event = this._checkin.event();
    const standalone_location = this._settings.get("app.standalone_visitor_location");
    this._settings.get("app.allow_beverages") && (event.linked_event || standalone_location) ? this._router.navigate(["/checkin", "preferences"]) : this._router.navigate(["/welcome"]);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275CheckinResultsComponent_BaseFactory;
      return function CheckinResultsComponent_Factory(__ngFactoryType__) {
        return (\u0275CheckinResultsComponent_BaseFactory || (\u0275CheckinResultsComponent_BaseFactory = \u0275\u0275getInheritedFactory(_CheckinResultsComponent)))(__ngFactoryType__ || _CheckinResultsComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckinResultsComponent, selectors: [["checkin-results"]], features: [\u0275\u0275ProvidersFeature([DatePipe]), \u0275\u0275InheritDefinitionFeature], decls: 1, vars: 1, consts: [["step-card", "", 1, "bg-base-100", "relative", "flex", "w-xl", "flex-col", "items-center", "space-y-4", "overflow-hidden", "rounded-sm", "p-4", "shadow-sm", "print:hidden"], ["aria-hidden", "true", 1, "success-mark", "text-success", "text-6xl"], ["pageHeading", "", 1, "text-xl"], [1, "", 3, "innerHTML"], [1, "flex", "items-center", "space-x-2"], ["btn", "", "ripple", "", 1, "w-32"], ["btn", "", "ripple", "", 1, "inverse", "w-32"], ["btn", "", "ripple", "", 1, "w-32", 3, "click"], [1, "print-only", "fixed", "top-0", "left-0"], ["btn", "", "ripple", "", 1, "inverse", "w-32", 3, "click"], [3, "user", "width", "height"]], template: function CheckinResultsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, CheckinResultsComponent_Conditional_0_Template, 15, 11);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.event() ? 0 : -1);
      }
    }, dependencies: [
      PageHeadingDirective,
      CommonModule,
      IconComponent,
      UserLabelComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%]    > div[_ngcontent-%COMP%] {\n  max-width: calc(100vw - 2rem);\n}\n.success-mark[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_success-pop calc(var(--%NS%motion-base) * 2) cubic-bezier(0.34, 1.56, 0.64, 1) backwards;\n}\n@keyframes _ngcontent-%COMP%_success-pop {\n  from {\n    opacity: 0;\n    transform: scale(0.5);\n  }\n}\n/*# sourceMappingURL=checkin-result.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckinResultsComponent, [{
    type: Component,
    args: [{ selector: "checkin-results", template: `
        @if (event()) {
            <div
                step-card
                class="bg-base-100 relative flex w-xl flex-col items-center space-y-4 overflow-hidden rounded-sm p-4 shadow-sm print:hidden"
            >
                @let ev = event();
                <icon
                    class="success-mark text-success text-6xl"
                    aria-hidden="true"
                    >check_circle</icon
                >
                <h1 pageHeading class="text-xl">
                    {{
                        (ev.extension_data?.self_registered
                            ? 'APP.VISITOR_KIOSK.CHECKED_IN_MSG_SELF_REG'
                            : 'APP.VISITOR_KIOSK.CHECKED_IN_MSG'
                        ) | translate
                    }}
                </h1>
                <div class="" [innerHTML]="result_template()"></div>
                <div class="flex items-center space-x-2">
                    @if (allow_printing_label) {
                        <button btn ripple class="w-32" (click)="print()">
                            {{ 'APP.VISITOR_KIOSK.PRINT_LABEL' | translate }}
                        </button>
                    }
                    @if (allow_beverages()) {
                        <button
                            btn
                            ripple
                            class="inverse w-32"
                            (click)="next()"
                        >
                            {{ 'APP.VISITOR_KIOSK.BEVERAGES' | translate }}
                        </button>
                    }
                    <button btn ripple class="w-32" (click)="done()">
                        {{ 'APP.VISITOR_KIOSK.CONFIRM' | translate }}
                    </button>
                </div>
            </div>
            @if (printing()) {
                <div class="print-only fixed top-0 left-0">
                    <user-label
                        [user]="
                            $any({
                                name: ev?.asset_name || ev?.description,
                                email: ev?.asset_id,
                                photo: photo(),
                                title: ev?.title,
                                host: ev?.user_name || ev.user_email,
                                zones: ev?.zones,
                                date: ev?.date || date(),
                                extra_details:
                                    ev?.extension_data?.extra_details,
                                pass_number: ev?.extension_data?.pass_number,
                                qr_code: qr_code(),
                            })
                        "
                        [width]="label_size().width"
                        [height]="label_size().height"
                        [style.font-size]="label_size().scale + 'mm'"
                    />
                </div>
            }
        }
    `, providers: [DatePipe], imports: [
      PageHeadingDirective,
      CommonModule,
      IconComponent,
      TranslatePipe,
      UserLabelComponent
    ], styles: ["/* angular:styles/component:css;47dc63d28134374794e066fd7fa1e2cd33a745d2085c654bbcd4a9508f2f3cd3;/home/runner/work/user-interfaces/user-interfaces/apps/visitor-kiosk/src/app/checkin/checkin-result.component.ts */\n:host > div {\n  max-width: calc(100vw - 2rem);\n}\n.success-mark {\n  animation: success-pop calc(var(--motion-base) * 2) cubic-bezier(0.34, 1.56, 0.64, 1) backwards;\n}\n@keyframes success-pop {\n  from {\n    opacity: 0;\n    transform: scale(0.5);\n  }\n}\n/*# sourceMappingURL=checkin-result.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckinResultsComponent, { className: "CheckinResultsComponent", filePath: "apps/visitor-kiosk/src/app/checkin/checkin-result.component.ts", lineNumber: 124 });
})();

// apps/visitor-kiosk/src/app/checkin/checkin.routes.ts
var ROUTES = [
  {
    path: "",
    component: CheckinComponent,
    children: [
      {
        path: "scan",
        component: CheckinQRScanComponent,
        data: { flow: "checkin" }
      },
      { path: "details", component: CheckinDetailsComponent },
      { path: "preferences", component: CheckinPreferencesComponent },
      { path: "photo", component: CheckinPhotoComponent },
      { path: "results", component: CheckinResultsComponent },
      { path: "error", component: CheckinErrorComponent },
      { path: "covid", component: CheckinCovidComponent },
      { path: "induction", component: CheckinInductionComponent },
      { path: "**", redirectTo: "scan" }
    ]
  },
  { path: "**", redirectTo: "" }
];
export {
  ROUTES
};
//# debugId=3dbdcddc-0eee-5b10-bb60-791292324af7
//# sourceMappingURL=checkin.routes-7B5UKIS2.js.map
