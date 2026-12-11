import {
  searchGuests,
  searchStaff
} from "./chunk-7RRD4I5I.js";
import {
  AutocompleteComponent,
  AutocompleteTriggerDirective
} from "./chunk-M5PBHMII.js";
import {
  openConfirmModal
} from "./chunk-KAYEWEFN.js";
import {
  escapeHtml
} from "./chunk-VPTUHEQU.js";
import {
  UserAvatarComponent
} from "./chunk-5M5YCN6H.js";
import {
  outputToObservable
} from "./chunk-VH4HRHAM.js";
import {
  OptionComponent
} from "./chunk-467GCFT6.js";
import {
  provideValueAccessor
} from "./chunk-5TFBK6RO.js";
import {
  SpinnerComponent
} from "./chunk-WEBZDLP2.js";
import {
  DialogCloseDirective
} from "./chunk-BRNN3A34.js";
import {
  USER_DOMAIN,
  generateUserForm
} from "./chunk-7EWZPMG5.js";
import {
  TooltipDirective
} from "./chunk-GIHID2XY.js";
import {
  DIALOG_DATA,
  Dialog
} from "./chunk-WWUH2QOJ.js";
import {
  FormFieldComponent
} from "./chunk-VVI5VARX.js";
import {
  FormField
} from "./chunk-YRIFQADD.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RadioControlValueAccessor
} from "./chunk-MGUL37CD.js";
import {
  TranslatePipe
} from "./chunk-XZHWZ5AD.js";
import {
  IconComponent
} from "./chunk-W75DQ2VM.js";
import {
  AsyncHandler,
  SettingsService,
  User,
  authority,
  currentUser,
  toVisitorInternalOrExternal
} from "./chunk-WPR2YM2T.js";
import {
  csvToJson,
  downloadFile,
  i18n,
  orThrowPage,
  unique,
  users_exports
} from "./chunk-YGTZBFG7.js";
import {
  notifyError
} from "./chunk-AZOBHBFL.js";
import {
  CommonModule,
  Component,
  Input,
  Output,
  ViewChild,
  computed,
  debounced,
  filter,
  forwardRef,
  inject,
  input,
  model,
  output,
  resource,
  setClassMetadata,
  signal,
  take,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-DADP5DOX.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/users/src/lib/user-form.component.ts
function UserFormComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 3);
    \u0275\u0275text(2, " Name");
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-form-field");
    \u0275\u0275element(7, "input", 4);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(8, "div", 5);
    \u0275\u0275text(9, "Name is required");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.hasError("name"));
    \u0275\u0275advance(6);
    \u0275\u0275property("formField", ctx_r0.form().name);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 6);
    \u0275\u0275text(2, " Email");
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-form-field");
    \u0275\u0275element(7, "input", 7);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(8, "div", 5);
    \u0275\u0275text(9, "A valid email is required");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.hasError("email"));
    \u0275\u0275advance(6);
    \u0275\u0275property("formField", ctx_r0.form().email);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field");
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(9, "div", 5);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.hasError("organisation"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "COMMON.ORGANISATION"));
    \u0275\u0275advance(6);
    \u0275\u0275property("formField", ctx_r0.form().organisation);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 7, "COMMON.ORGANISATION"), " is required ");
  }
}
function UserFormComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 10);
    \u0275\u0275text(2, " Phone: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-form-field");
    \u0275\u0275element(4, "input", 11);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(5, "div", 5);
    \u0275\u0275text(6, "Phone format is invalid");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.hasError("phone"));
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.form().phone);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 2);
    \u0275\u0275element(1, "input", 12);
    \u0275\u0275controlCreate();
    \u0275\u0275text(2, " Assistance required ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("formField", ctx_r0.form().assistance_required);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 2);
    \u0275\u0275element(1, "input", 12);
    \u0275\u0275controlCreate();
    \u0275\u0275text(2, " Visit expected ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("formField", ctx_r0.form().visit_expected);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 0);
    \u0275\u0275conditionalCreate(1, UserFormComponent_Conditional_0_Conditional_1_Template, 10, 3, "div", 1);
    \u0275\u0275conditionalCreate(2, UserFormComponent_Conditional_0_Conditional_2_Template, 10, 3, "div", 1);
    \u0275\u0275conditionalCreate(3, UserFormComponent_Conditional_0_Conditional_3_Template, 12, 9, "div", 1);
    \u0275\u0275conditionalCreate(4, UserFormComponent_Conditional_0_Conditional_4_Template, 7, 3, "div", 1);
    \u0275\u0275conditionalCreate(5, UserFormComponent_Conditional_0_Conditional_5_Template, 3, 1, "label", 2);
    \u0275\u0275conditionalCreate(6, UserFormComponent_Conditional_0_Conditional_6_Template, 3, 1, "label", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().name ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().email ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().organisation ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().phone ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().assistance_required ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().visit_expected ? 6 : -1);
  }
}
var UserFormComponent = class _UserFormComponent {
  constructor() {
    this.form = input(
      void 0,
      ...ngDevMode ? [{ debugName: "form" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  hasError(name) {
    const field = this.form()?.[name];
    return !!field && field().invalid() && field().touched();
  }
  static {
    this.\u0275fac = function UserFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserFormComponent, selectors: [["user-form"]], inputs: { form: [1, "form"] }, decls: 1, vars: 1, consts: [["user-form", "", 1, "w-full"], [1, "flex", "w-full", "flex-col"], [1, "flex", "w-full", "items-center", "gap-2", "py-2"], ["for", "name"], ["id", "name", "placeholder", "Name", 3, "formField"], ["error", ""], ["for", "email"], ["id", "email", "placeholder", "Email Address", 3, "formField"], ["for", "org"], ["id", "org", "placeholder", "e.g. Conteso", 3, "formField"], ["for", "phone"], ["id", "phone", "type", "tel", "placeholder", "Phone", 3, "formField"], ["type", "checkbox", 3, "formField"]], template: function UserFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, UserFormComponent_Conditional_0_Template, 7, 6, "form", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.form() ? 0 : -1);
      }
    }, dependencies: [FormFieldComponent, FormField, TranslatePipe], styles: ["\n[_nghost-%COMP%], \napp-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=user-form.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserFormComponent, [{
    type: Component,
    args: [{ selector: "user-form", template: `
        @if (form()) {
            <form user-form class="w-full">
                @if (form().name) {
                    <div class="flex w-full flex-col">
                        <label for="name" [class.error]="hasError('name')">
                            Name<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                id="name"
                                placeholder="Name"
                                [formField]="form().name"
                            />
                            <div error>Name is required</div>
                        </app-form-field>
                    </div>
                }
                @if (form().email) {
                    <div class="flex w-full flex-col">
                        <label for="email" [class.error]="hasError('email')">
                            Email<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                id="email"
                                placeholder="Email Address"
                                [formField]="form().email"
                            />
                            <div error>A valid email is required</div>
                        </app-form-field>
                    </div>
                }
                @if (form().organisation) {
                    <div class="flex w-full flex-col">
                        <label
                            for="org"
                            [class.error]="hasError('organisation')"
                        >
                            {{ 'COMMON.ORGANISATION' | translate
                            }}<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                id="org"
                                placeholder="e.g. Conteso"
                                [formField]="form().organisation"
                            />
                            <div error>
                                {{ 'COMMON.ORGANISATION' | translate }} is
                                required
                            </div>
                        </app-form-field>
                    </div>
                }
                @if (form().phone) {
                    <div class="flex w-full flex-col">
                        <label for="phone" [class.error]="hasError('phone')">
                            Phone:
                        </label>
                        <app-form-field>
                            <input
                                id="phone"
                                type="tel"
                                placeholder="Phone"
                                [formField]="form().phone"
                            />
                            <div error>Phone format is invalid</div>
                        </app-form-field>
                    </div>
                }
                @if (form().assistance_required) {
                    <label class="flex w-full items-center gap-2 py-2">
                        <input
                            type="checkbox"
                            [formField]="form().assistance_required"
                        />
                        Assistance required
                    </label>
                }
                @if (form().visit_expected) {
                    <label class="flex w-full items-center gap-2 py-2">
                        <input
                            type="checkbox"
                            [formField]="form().visit_expected"
                        />
                        Visit expected
                    </label>
                }
            </form>
        }
    `, imports: [FormFieldComponent, FormField, TranslatePipe], styles: ["/* angular:styles/component:css;6d02723fae774257519bbdfc32c1025f596e7e3778c13a61aa00aa3a0b858f2b;/home/runner/work/user-interfaces/user-interfaces/libs/users/src/lib/user-form.component.ts */\n:host,\napp-form-field {\n  width: 100%;\n}\n/*# sourceMappingURL=user-form.component.css.map */\n"] }]
  }], null, { form: [{ type: Input, args: [{ isSignal: true, alias: "form", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserFormComponent, { className: "UserFormComponent", filePath: "libs/users/src/lib/user-form.component.ts", lineNumber: 112 });
})();

// libs/users/src/lib/new-user-modal.component.ts
function NewUserModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function NewUserModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 3);
    \u0275\u0275element(1, "user-form", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("form", ctx_r0.form());
  }
}
function NewUserModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 4);
    \u0275\u0275element(1, "app-spinner", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "COMMON.USER_SAVING"));
  }
}
function NewUserModalComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 5)(1, "button", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 9);
    \u0275\u0275listener("click", function NewUserModalComponent_Conditional_7_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveChanges());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "COMMON.CANCEL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "COMMON.SAVE"), " ");
  }
}
var NewUserModalComponent = class _NewUserModalComponent extends AsyncHandler {
  constructor() {
    super();
    this._data = inject(DIALOG_DATA);
    this.event = output();
    this.user = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "user" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = signal(
      generateUserForm(new User()),
      ...ngDevMode ? [{ debugName: "form" }] : (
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
    const user = this._data.user || {};
    this.user.set(user);
    this.form.set(generateUserForm(user));
  }
  saveChanges() {
    const form = this.form();
    if (!form)
      return;
    form().markAsTouched();
    if (form().valid()) {
      const new_user = new User(__spreadProps(__spreadValues({}, form().value()), {
        is_external: true
      }));
      this.event.emit({ reason: "done", metadata: new_user });
    }
  }
  static {
    this.\u0275fac = function NewUserModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NewUserModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NewUserModalComponent, selectors: [["new-user-modal"]], outputs: { event: "event" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 8, vars: 6, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "w-[calc(100%-1rem)]", "rounded-sm", "border-none", "p-2"], [1, "px-2", "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "flex", "w-full", "min-w-[24rem]", "flex-col", "items-center", "px-4"], [1, "flex", "w-full", "flex-col", "items-center", "space-y-2", "p-2"], [1, "border-base-200", "flex", "w-full", "items-center", "justify-end", "space-x-2", "border-t", "p-2"], [3, "form"], ["diameter", "32"], ["btn", "", "ripple", "", "appDialogClose", "", 1, "inverse"], ["btn", "", "ripple", "", 3, "click"]], template: function NewUserModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, NewUserModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, NewUserModalComponent_Conditional_5_Template, 2, 1, "main", 3)(6, NewUserModalComponent_Conditional_6_Template, 5, 3, "main", 4);
        \u0275\u0275conditionalCreate(7, NewUserModalComponent_Conditional_7_Template, 7, 6, "footer", 5);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, ctx.user()?.id ? "COMMON.USER_EDIT" : "COMMON.USER_NEW"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 5 : 6);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 7 : -1);
      }
    }, dependencies: [
      UserFormComponent,
      DialogCloseDirective,
      IconComponent,
      SpinnerComponent,
      TranslatePipe
    ], styles: ["\nmain[_ngcontent-%COMP%] {\n  min-height: 20em !important;\n  width: 100%;\n}\nfooter[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-width: 8em;\n}\n/*# sourceMappingURL=new-user-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NewUserModalComponent, [{
    type: Component,
    args: [{ selector: "new-user-modal", template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{
                    (user()?.id ? 'COMMON.USER_EDIT' : 'COMMON.USER_NEW')
                        | translate
                }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main class="flex w-full min-w-[24rem] flex-col items-center px-4">
                <user-form [form]="form()"></user-form>
            </main>
        } @else {
            <main class="flex w-full flex-col items-center space-y-2 p-2">
                <app-spinner diameter="32"></app-spinner>
                <p>{{ 'COMMON.USER_SAVING' | translate }}</p>
            </main>
        }
        @if (!loading()) {
            <footer
                class="border-base-200 flex w-full items-center justify-end space-x-2 border-t p-2"
            >
                <button btn ripple class="inverse" appDialogClose>
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button btn ripple (click)="saveChanges()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `, imports: [
      TranslatePipe,
      UserFormComponent,
      DialogCloseDirective,
      IconComponent,
      SpinnerComponent
    ], styles: ["/* angular:styles/component:css;d1500f659b91dd2b74c0cb226624db0e8f324134dbaaf267a69f046570069bff;/home/runner/work/user-interfaces/user-interfaces/libs/users/src/lib/new-user-modal.component.ts */\nmain {\n  min-height: 20em !important;\n  width: 100%;\n}\nfooter button {\n  min-width: 8em;\n}\n/*# sourceMappingURL=new-user-modal.component.css.map */\n"] }]
  }], () => [], { event: [{ type: Output, args: ["event"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NewUserModalComponent, { className: "NewUserModalComponent", filePath: "libs/users/src/lib/new-user-modal.component.ts", lineNumber: 78 });
})();

// libs/form-fields/src/lib/user-list-field.component.ts
var _c0 = ["search_field"];
var _c1 = ["*"];
var _c2 = (a0) => ({ item: a0 });
var _c3 = (a0) => ({ email: a0 });
var _c4 = () => ({ standalone: true });
var _forTrack0 = ($index, $item) => $item.id || $item.email;
function UserListFieldComponent_For_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function UserListFieldComponent_For_6_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const $index_r3 = \u0275\u0275nextContext().$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.removeUser($index_r3));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(1, 1, "COMMON.REMOVE_ITEM", \u0275\u0275pureFunction1(4, _c2, item_r5.name || item_r5.email)));
  }
}
function UserListFieldComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15)(1, "span", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, UserListFieldComponent_For_6_Conditional_3_Template, 4, 6, "button", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bg-warning", item_r5.is_external)("text-warning-content", item_r5.is_external);
    \u0275\u0275property("appTooltip", item_r5.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.name || item_r5.email);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.disabled() ? 3 : -1);
  }
}
function UserListFieldComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 9);
  }
}
function UserListFieldComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r3.search());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 2, "FORM.USER_LIST_ADD_EXTERNAL", \u0275\u0275pureFunction1(5, _c3, ctx_r3.search())), " ");
  }
}
function UserListFieldComponent_For_15_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " (");
    \u0275\u0275elementStart(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, ") ");
  }
  if (rf & 2) {
    const user_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r7.username);
  }
}
function UserListFieldComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 12)(1, "div", 19);
    \u0275\u0275element(2, "a-user-avatar", 20);
    \u0275\u0275elementStart(3, "div", 21)(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 22);
    \u0275\u0275text(7);
    \u0275\u0275conditionalCreate(8, UserListFieldComponent_For_15_Conditional_8_Template, 4, 1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const user_r7 = ctx.$implicit;
    \u0275\u0275property("value", user_r7);
    \u0275\u0275advance(2);
    \u0275\u0275property("user", user_r7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r7.email, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(user_r7.username && user_r7.username !== user_r7.email ? 8 : -1);
  }
}
function UserListFieldComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "button", 24);
    \u0275\u0275listener("click", function UserListFieldComponent_Conditional_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openNewUserModal());
    });
    \u0275\u0275elementStart(2, "div", 25)(3, "span", 26);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 27);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "button", 28);
    \u0275\u0275listener("click", function UserListFieldComponent_Conditional_16_Template_button_click_9_listener($event) {
      \u0275\u0275restoreView(_r8);
      const file_input_r9 = \u0275\u0275reference(18);
      return \u0275\u0275resetView($event.target !== file_input_r9 ? file_input_r9.click() : void 0);
    });
    \u0275\u0275elementStart(10, "div", 25)(11, "span", 26);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 27);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "input", 29, 2);
    \u0275\u0275listener("change", function UserListFieldComponent_Conditional_16_Template_input_change_17_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addUsersFromFile($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "button", 30);
    \u0275\u0275listener("click", function UserListFieldComponent_Conditional_16_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      ctx_r3.downloadCSVTemplate();
      return \u0275\u0275resetView(ctx_r3.download.emit());
    });
    \u0275\u0275elementStart(20, "div", 25)(21, "span", 26);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 27);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275projection(27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.disabled());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 10, "FORM.USER_BTN_ADD_EXTERNAL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 12, "FORM.USER_BTN_ADD_EXTERNAL_SIMPLE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.disabled());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 14, "FORM.USER_BTN_UPLOAD"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 16, "FORM.USER_BTN_UPLOAD_SIMPLE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.disabled());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.disabled());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 18, "FORM.USER_BTN_TEMPLATE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 20, "FORM.USER_BTN_TEMPLATE_SIMPLE"), " ");
  }
}
function UserListFieldComponent_Conditional_17_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 32)(1, "input", 33);
    \u0275\u0275listener("ngModelChange", function UserListFieldComponent_Conditional_17_For_6_Template_input_ngModelChange_1_listener($event) {
      const item_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setAttendeeInternational(item_r11, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r3.getAttendeeInternational(item_r11))("ngModelOptions", \u0275\u0275pureFunction0(4, _c4))("disabled", ctx_r3.disabled());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r11.name || item_r11.email, " ");
  }
}
function UserListFieldComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31);
    \u0275\u0275repeaterCreate(5, UserListFieldComponent_Conditional_17_For_6_Template, 3, 5, "label", 32, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "BOOKINGS.INTERNATIONAL_VISITORS"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.active_list());
  }
}
function UserListFieldComponent_Conditional_18_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 36);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementStart(5, "label", 32)(6, "input", 37);
    \u0275\u0275listener("ngModelChange", function UserListFieldComponent_Conditional_18_For_6_Template_input_ngModelChange_6_listener($event) {
      const item_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setAttendeeType(item_r13, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "label", 32)(10, "input", 38);
    \u0275\u0275listener("ngModelChange", function UserListFieldComponent_Conditional_18_For_6_Template_input_ngModelChange_10_listener($event) {
      const item_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setAttendeeType(item_r13, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r13 = ctx.$implicit;
    const $index_r14 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r13.name || item_r13.email);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 14, "BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL"));
    \u0275\u0275advance(3);
    \u0275\u0275property("name", ctx_r3.radio_name + "-" + $index_r14)("ngModel", ctx_r3.getAttendeeType(item_r13))("ngModelOptions", \u0275\u0275pureFunction0(20, _c4))("disabled", ctx_r3.disabled());
    \u0275\u0275attribute("name", ctx_r3.radio_name + "-" + $index_r14);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 16, "COMMON.TYPE_INTERNAL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("name", ctx_r3.radio_name + "-" + $index_r14)("ngModel", ctx_r3.getAttendeeType(item_r13))("ngModelOptions", \u0275\u0275pureFunction0(21, _c4))("disabled", ctx_r3.disabled());
    \u0275\u0275attribute("name", ctx_r3.radio_name + "-" + $index_r14);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 18, "COMMON.TYPE_EXTERNAL"), " ");
  }
}
function UserListFieldComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 34);
    \u0275\u0275repeaterCreate(5, UserListFieldComponent_Conditional_18_For_6_Template, 13, 22, "div", 35, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.active_list());
  }
}
function validateEmail(email) {
  const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
}
var next_id = 0;
var ACCEPTED_FILE_TYPES = ["text/csv", "text/plain"];
var MAX_SAVED_VISITORS = 50;
var MAX_CSV_ROWS = 500;
var CSV_PREVIEW_COUNT = 5;
function isCsvFile(file) {
  return /\.csv$/i.test(file.name || "") || ACCEPTED_FILE_TYPES.includes(file.type);
}
var COUNTRY_SECOND_LEVEL = ["ac", "co", "com", "edu", "gov", "net", "org"];
function defaultInternalDomains(email = "") {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain)
    return [];
  const labels = domain.split(".");
  const country_domain = labels.length > 2 && labels[labels.length - 1].length === 2 && COUNTRY_SECOND_LEVEL.includes(labels[labels.length - 2]);
  const root = labels.slice(country_domain ? -3 : -2).join(".");
  return unique([domain, root]);
}
function isInternalEmail(email = "", domains) {
  const domain = email.split("@")[1]?.toLowerCase() || "";
  return domains.some((item) => {
    const internal = `${item}`.toLowerCase().replace(/^[@.]/, "");
    return !!internal && (domain === internal || domain.endsWith(`.${internal}`));
  });
}
var UserListFieldComponent = class _UserListFieldComponent extends AsyncHandler {
  async searchStaff(q, signal2) {
    return this._use_basic_user_search() ? users_exports.query({ q, authority_id: authority()?.id }, { signal: signal2 }).then(orThrowPage).then((_) => _.data.map((u) => new User(u))) : searchStaff(q, { signal: signal2, exclude_guests: false });
  }
  constructor() {
    super();
    this._dialog = inject(Dialog);
    this._settings = inject(SettingsService);
    this.time = input(
      Date.now(),
      ...ngDevMode ? [{ debugName: "time" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = model(
      void 0,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.limit = input(
      3,
      ...ngDevMode ? [{ debugName: "limit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.guests = input(
      false,
      ...ngDevMode ? [{ debugName: "guests" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.guests_only = input(
      false,
      ...ngDevMode ? [{ debugName: "guests_only" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_actions = input(
      false,
      ...ngDevMode ? [{ debugName: "hide_actions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.flags = input(
      false,
      ...ngDevMode ? [{ debugName: "flags" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.custom_template = input(
      false,
      ...ngDevMode ? [{ debugName: "custom_template" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.new_user = output();
    this.download = output();
    this._separators = ["Enter", ","];
    this.radio_name = `user-list-type-${next_id++}`;
    this.search = signal(
      "",
      ...ngDevMode ? [{ debugName: "search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._search_el = viewChild(
      "search_field",
      ...ngDevMode ? [{ debugName: "_search_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._autocomplete = viewChild(
      AutocompleteTriggerDirective,
      ...ngDevMode ? [{ debugName: "_autocomplete" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._use_basic_user_search = this._settings.signal("basic_user_search", false);
    this._allow_international = this._settings.signal("events.allow_international", false);
    this._allow_internal_or_external = this._settings.signal("events.allow_attendee_internal_or_external", false);
    this.show_international = computed(
      () => this.flags() && !!this._allow_international(),
      ...ngDevMode ? [{ debugName: "show_international" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_internal_or_external = computed(
      () => this.flags() && !!this._allow_internal_or_external(),
      ...ngDevMode ? [{ debugName: "show_internal_or_external" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._debounced_search = debounced(this.search, 300);
    this._user_search = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_user_search" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({ q: this._debounced_search.value() }),
      loader: async ({ params: { q }, abortSignal }) => {
        if (!q || q.length < this.limit())
          return [];
        try {
          if (!this.guests())
            return await this.searchStaff(q, abortSignal);
          const [staff_results, guests] = await Promise.all([
            this.searchStaff(q, abortSignal),
            searchGuests(q, { signal: abortSignal })
          ]);
          const staff = this.guests_only() ? [] : staff_results;
          const visitors_list = [];
          const visitors = this._settings.get("visitor-invitees") || [];
          const search = q.toLowerCase();
          for (const item of visitors) {
            if (typeof item !== "string")
              continue;
            const [email, name, company, international] = item.split("|");
            const text = `${email} ${name}`.toLowerCase();
            if (!text.includes(search))
              continue;
            visitors_list.push({
              email,
              name,
              company,
              international: international === "1"
            });
          }
          return unique(staff.concat(guests).concat(visitors_list), "email");
        } catch {
          return [];
        }
      }
    }));
    this.user_list = computed(
      () => [...this._user_search.value() ?? []].sort((a, b) => (a.name || "").localeCompare(b.name || "")),
      ...ngDevMode ? [{ debugName: "user_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._user_search.isLoading(),
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_list = signal(
      [],
      ...ngDevMode ? [{ debugName: "active_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search_valid_email = computed(
      () => validateEmail(this.search()),
      ...ngDevMode ? [{ debugName: "search_valid_email" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Update the search text. The search request is debounced */
  updateSearch(new_value = "") {
    this.search.set(new_value);
  }
  /**
   * Add the typed email as a user on a separator key. Ignored while an
   * option is highlighted, as the key picks the option instead.
   */
  onKeydown(event, input2) {
    if (!this._separators.includes(event.key))
      return;
    if (event.defaultPrevented || this._autocomplete()?.active_id()) {
      return;
    }
    if (!input2.value.trim())
      return;
    event.preventDefault();
    this.addUserFromEmail(input2.value.trim());
  }
  addUserFromEmail(email = "") {
    if (!email)
      email = this.search();
    if (!validateEmail(email))
      return;
    const user = new User({ id: email, email, name: email.split("@")[0] });
    this.addUser(user);
    const { name, organisation } = user;
    const visitor_details = `${email}|${name}|${organisation}|0`;
    const old_visitors = this._settings.get("visitor-invitees") || [];
    this._settings.saveUserSetting("visitor-invitees", [
      ...old_visitors.filter((_) => typeof _ === "string" && _.split("|")[0].toLowerCase() !== email.toLowerCase()),
      visitor_details
    ].slice(-MAX_SAVED_VISITORS));
    this.timeout("clear_search", () => {
      this.search.set("");
      this._search_el().nativeElement.value = "";
    }, 100);
  }
  /**
   * Add user to the user list
   * @param user
   */
  addUser(user) {
    this.addUsers([user]);
  }
  /**
   * Add users to the user list. A user that is already in the list is
   * replaced. The form value changes once for the whole list.
   * A user keeps its `visit_expected` value. It is `true` when not set.
   */
  addUsers(users) {
    let list = this.active_list();
    for (const user of users) {
      const user_id = user.id || user.email;
      list = [
        ...list.filter((_) => (_.id || _.email) !== user_id),
        new User(__spreadProps(__spreadValues({}, user), {
          id: user.id || user.email,
          visit_expected: user.visit_expected ?? true
        }))
      ];
    }
    this.setValue(list);
    this.timeout("clear_search", () => {
      this.search.set("");
      this._search_el().nativeElement.value = "";
    }, 100);
  }
  /**
   * Remove the user at the given position in the list.
   *
   * Removal is positional rather than identity based. Visitor lists are built
   * from booking data where `id`/`email` can be blank or shared between
   * entries, and an identity filter then drops every matching row instead of
   * the one the user clicked. (PPT-2634)
   * @param index Index of the user in `active_list`
   */
  removeUser(index) {
    const list = [...this.active_list()];
    if (index < 0 || index >= list.length)
      return;
    list.splice(index, 1);
    this.setValue(list);
  }
  /** Whether the given user is flagged as an international visitor */
  getAttendeeInternational(item) {
    return !!item?.extension_data?.international;
  }
  /** Internal/external type of the given user. Defaults to `internal` */
  getAttendeeType(item) {
    return toVisitorInternalOrExternal(item?.extension_data?.visitor_internal_or_external);
  }
  /** Flag the given user as international, or not */
  setAttendeeInternational(item, international) {
    this._setAttendeeFlags(item, { international: !!international });
  }
  /** Set the internal/external type of the given user */
  setAttendeeType(item, type) {
    this._setAttendeeFlags(item, {
      visitor_internal_or_external: toVisitorInternalOrExternal(type)
    });
  }
  /**
   * Replace the user with a copy that holds the new flags, and emit the
   * updated list. The user is copied, not changed, because it can be shared
   * with a cached event, and a cancelled edit must not change that event.
   */
  _setAttendeeFlags(item, flags) {
    if (!item)
      return;
    this.setValue(this.active_list().map((user) => user === item ? new User(__spreadProps(__spreadValues({}, user), {
      extension_data: __spreadValues(__spreadValues({}, user.extension_data), flags)
    })) : user));
  }
  /**
   * Load CSV file and populate the user list with the contents
   * @param event File input field event
   */
  addUsersFromFile(event) {
    if (event.target) {
      const file = event.target.files[0];
      if (file) {
        if (!isCsvFile(file)) {
          notifyError(i18n("FORM.USER_CSV_ONLY"));
          return;
        }
        const reader = new FileReader();
        reader.readAsText(file, "UTF-8");
        reader.addEventListener("load", (evt) => {
          this.processCsvData(evt.srcElement.result, file.name);
          event.target.value = "";
        });
        reader.addEventListener("error", (_) => notifyError(i18n("FORM.FILE_READ_ERROR")));
      }
    }
  }
  /**
   * Read users from CSV data, then add them after the user confirms a
   * preview. Only the first `MAX_CSV_ROWS` rows are read.
   * @param data CSV data
   * @param file_name Name of the file, for the preview
   */
  async processCsvData(data, file_name = "") {
    const rows = (csvToJson(data || "") || []).filter((row) => Object.values(row).some((value) => value !== "" && value != null));
    if (!rows.length) {
      notifyError(i18n("FORM.USER_CSV_EMPTY", { name: file_name }));
      return;
    }
    const list = rows.slice(0, MAX_CSV_ROWS);
    const id = currentUser()?.staff_id || "unknown";
    const users = [];
    for (const el of list) {
      el.name = el.name || [el.first_name, el.last_name].filter((_) => !!_).join(" ");
      const display = (el.name || `${Math.floor(Math.random() * 99999999)}`).split(" ").join("_").toLowerCase();
      if (!el.email) {
        const domain = USER_DOMAIN.replace(/^@/, "");
        el.email = `${display}+${id}@guest.${domain}`;
      }
      const internal_domains = this._settings.get("app.bookings.internal_emails") || defaultInternalDomains(currentUser()?.email);
      el.visit_expected = el.visit_expected ?? !isInternalEmail(el.email, internal_domains);
      el.phone = el.phone == null ? "" : `${el.phone}`;
      users.push(new User(el));
    }
    const confirmed = await this.confirmCsvImport(users, file_name, rows.length > list.length);
    if (confirmed)
      this.addUsers(users);
  }
  /**
   * Show the users read from a CSV file, and return whether the user wants
   * to add them
   * @param users Users read from the file
   * @param file_name Name of the file
   * @param limited Whether rows after `MAX_CSV_ROWS` were left out
   */
  async confirmCsvImport(users, file_name, limited) {
    const shown = users.slice(0, CSV_PREVIEW_COUNT).map((user) => `<li>${escapeHtml(user.name)} (${escapeHtml(user.email)})</li>`).join("");
    const more = users.length - CSV_PREVIEW_COUNT;
    const content = [
      `<p>${escapeHtml(i18n("FORM.USER_CSV_PREVIEW", {
        count: users.length,
        name: file_name
      }))}</p>`,
      `<ul class="my-2 text-left">${shown}</ul>`,
      more > 0 ? `<p>${escapeHtml(i18n("FORM.USER_CSV_PREVIEW_MORE", { count: more }))}</p>` : "",
      limited ? `<p>${escapeHtml(i18n("FORM.USER_CSV_ROW_LIMIT", { count: MAX_CSV_ROWS }))}</p>` : ""
    ].join("");
    const result = await openConfirmModal({
      title: i18n("FORM.USER_CSV_PREVIEW_TITLE"),
      content,
      icon: { content: "upload_file" }
    }, this._dialog);
    result.close?.();
    return result.reason === "done";
  }
  /* istanbul ignore next */
  /** Download template CSV file */
  downloadCSVTemplate() {
    if (this.custom_template())
      return;
    const template = `Organisation,First Name,Last Name,Email,Phone,Assistance Required,Visit Expected
Fake Org,John,Smith,john.smith@example.com,01234567898,false,true`;
    downloadFile("template.csv", template);
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value) {
    this.active_list.set(new_value || []);
    if (this._onChange) {
      this._onChange(new_value || []);
    }
  }
  /* istanbul ignore next */
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.active_list.set(value || []);
  }
  setDisabledState(disabled) {
    this.disabled.set(disabled);
  }
  /* istanbul ignore next */
  /**
   * Registers a callback function that is called when the control's value changes in the UI.
   * @param fn The callback function to register
   */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /* istanbul ignore next */
  /**
   * Registers a callback function is called by the forms API on initialization to update the form model on blur.
   * @param fn The callback function to register
   */
  registerOnTouched(fn) {
    this._onTouch = fn;
  }
  /** Add the picked user, or the typed email of an external user */
  onOptionSelected(value) {
    if (typeof value === "string") {
      if (value)
        this.addUserFromEmail(value);
    } else if (value && typeof value === "object" && "email" in value) {
      this.addUser(value);
    }
  }
  displayFn(item) {
    return item?.name || "";
  }
  /**
   * Open modal to add or update user details
   */
  openNewUserModal(user = new User()) {
    const ref = this._dialog.open(NewUserModalComponent, {
      width: "auto",
      height: "auto",
      data: { user }
    });
    const event = ref.componentInstance?.event;
    if (!event)
      return;
    outputToObservable(event).pipe(filter((_) => _.reason === "done"), take(1)).subscribe((event2) => {
      this.addUser(event2.metadata);
      ref.close();
    });
  }
  static {
    this.\u0275fac = function UserListFieldComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserListFieldComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserListFieldComponent, selectors: [["a-user-list-field"]], viewQuery: function UserListFieldComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._search_el, _c0, 5)(ctx._autocomplete, AutocompleteTriggerDirective, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { time: [1, "time"], disabled: [1, "disabled"], limit: [1, "limit"], guests: [1, "guests"], guests_only: [1, "guests_only"], hide_actions: [1, "hide_actions"], flags: [1, "flags"], custom_template: [1, "custom_template"] }, outputs: { disabled: "disabledChange", new_user: "new_user", download: "download" }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _UserListFieldComponent)]), \u0275\u0275InheritDefinitionFeature], ngContentSelectors: _c1, decls: 19, vars: 15, consts: [["search_field", ""], ["auto", "appAutocomplete"], ["file_input", ""], ["form-field", "", 1, "mb-4"], ["search", ""], [1, "w-full"], ["role", "list", 1, "flex", "min-w-0", "flex-1", "flex-wrap", "items-center", "gap-2", "py-2"], ["user", "", "role", "listitem", 1, "chip", 3, "bg-warning", "text-warning-content", "appTooltip"], ["name", "user_email", 1, "chip-input", 3, "ngModelChange", "keydown", "placeholder", "ngModel", "disabled", "appAutocomplete"], ["diameter", "24", "suffix", ""], [3, "optionSelected"], [3, "value"], [1, "leading-tight", 3, "value"], ["actions", "", 1, "-mt-4", "flex", "items-center", "space-x-2"], [1, "mt-2", "flex", "flex-col"], ["user", "", "role", "listitem", 1, "chip", 3, "appTooltip"], [1, "chip-text"], ["type", "button", "remove", "", 1, "chip-action"], ["type", "button", "remove", "", 1, "chip-action", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "-ml-2", 3, "user"], [1, "leading-tight"], [1, "text-xs", "opacity-30"], [1, "truncate"], ["btn", "", "ripple", "", "type", "button", "name", "new-contact", 1, "inverse", "flex-1", "sm:flex-none", 3, "click", "disabled"], [1, "flex", "items-center", "justify-center"], [1, "hidden", "sm:inline"], [1, "inline", "sm:hidden"], ["btn", "", "ripple", "", "type", "button", "name", "upload-csv", 1, "inverse", "relative", "flex-1", "sm:flex-none", 3, "click", "disabled"], ["tabindex", "-1", "aria-hidden", "true", "type", "file", "accept", ".csv,text/csv", 1, "absolute", "inset-0", "opacity-0", 3, "change", "disabled"], ["btn", "", "ripple", "", "type", "button", "name", "download-template", 1, "inverse", "flex-1", "sm:flex-none", 3, "click", "disabled"], [1, "flex", "flex-wrap", "gap-x-4", "gap-y-2"], [1, "flex", "items-center", "gap-2"], ["type", "checkbox", 3, "ngModelChange", "ngModel", "ngModelOptions", "disabled"], [1, "flex", "flex-col", "gap-y-2"], [1, "flex", "flex-wrap", "items-center", "gap-x-4"], ["role", "radiogroup", 1, "flex", "items-center", "gap-4"], ["type", "radio", "value", "internal", 3, "ngModelChange", "name", "ngModel", "ngModelOptions", "disabled"], ["type", "radio", "value", "external", 3, "ngModelChange", "name", "ngModel", "ngModelOptions", "disabled"]], template: function UserListFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "app-form-field", 5)(3, "div", 6);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275repeaterCreate(5, UserListFieldComponent_For_6_Template, 4, 7, "span", 7, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementStart(7, "input", 8, 0);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275listener("ngModelChange", function UserListFieldComponent_Template_input_ngModelChange_7_listener($event) {
          return ctx.updateSearch($event);
        })("keydown", function UserListFieldComponent_Template_input_keydown_7_listener($event) {
          \u0275\u0275restoreView(_r1);
          const search_field_r6 = \u0275\u0275reference(8);
          return \u0275\u0275resetView(ctx.onKeydown($event, search_field_r6));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(10, UserListFieldComponent_Conditional_10_Template, 1, 0, "app-spinner", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "app-autocomplete", 10, 1);
        \u0275\u0275listener("optionSelected", function UserListFieldComponent_Template_app_autocomplete_optionSelected_11_listener($event) {
          return ctx.onOptionSelected($event.value);
        });
        \u0275\u0275conditionalCreate(13, UserListFieldComponent_Conditional_13_Template, 3, 7, "app-option", 11);
        \u0275\u0275repeaterCreate(14, UserListFieldComponent_For_15_Template, 9, 5, "app-option", 12, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(16, UserListFieldComponent_Conditional_16_Template, 28, 22, "div", 13);
        \u0275\u0275conditionalCreate(17, UserListFieldComponent_Conditional_17_Template, 7, 3, "div", 14);
        \u0275\u0275conditionalCreate(18, UserListFieldComponent_Conditional_18_Template, 7, 3, "div", 14);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const auto_r15 = \u0275\u0275reference(12);
        \u0275\u0275attribute("disabled", ctx.disabled());
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 11, "FORM.USER_SELECTION"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.active_list());
        \u0275\u0275advance(2);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 13, "FORM.USER_LIST_PLACEHOLDER"))("ngModel", ctx.search())("disabled", ctx.disabled())("appAutocomplete", auto_r15);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 10 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.search_valid_email() ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.user_list());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.hide_actions() ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_international() && ctx.active_list().length ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_internal_or_external() && ctx.active_list().length ? 18 : -1);
      }
    }, dependencies: [
      CommonModule,
      FormFieldComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      SpinnerComponent,
      FormsModule,
      DefaultValueAccessor,
      CheckboxControlValueAccessor,
      RadioControlValueAccessor,
      NgControlStatus,
      NgModel,
      IconComponent,
      TooltipDirective,
      UserAvatarComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserListFieldComponent, [{
    type: Component,
    args: [{ selector: "a-user-list-field", template: `
        <div class="mb-4" form-field [attr.disabled]="disabled()">
            <div search>
                <app-form-field class="w-full">
                    <div
                        class="flex min-w-0 flex-1 flex-wrap items-center gap-2 py-2"
                        role="list"
                        [attr.aria-label]="'FORM.USER_SELECTION' | translate"
                    >
                        @for (item of active_list(); track $index) {
                            <span
                                user
                                class="chip"
                                role="listitem"
                                [class.bg-warning]="item.is_external"
                                [class.text-warning-content]="item.is_external"
                                [appTooltip]="item.email"
                            >
                                <span class="chip-text">{{
                                    item.name || item.email
                                }}</span>
                                @if (!disabled()) {
                                    <button
                                        type="button"
                                        remove
                                        class="chip-action"
                                        [attr.aria-label]="
                                            'COMMON.REMOVE_ITEM'
                                                | translate
                                                    : {
                                                          item:
                                                              item.name ||
                                                              item.email,
                                                      }
                                        "
                                        (click)="removeUser($index)"
                                    >
                                        <icon>cancel</icon>
                                    </button>
                                }
                            </span>
                        }
                        <input
                            #search_field
                            class="chip-input"
                            [placeholder]="
                                'FORM.USER_LIST_PLACEHOLDER' | translate
                            "
                            name="user_email"
                            [ngModel]="search()"
                            (ngModelChange)="updateSearch($event)"
                            [disabled]="disabled()"
                            [appAutocomplete]="auto"
                            (keydown)="onKeydown($event, search_field)"
                        />
                    </div>
                    @if (loading()) {
                        <app-spinner diameter="24" suffix></app-spinner>
                    }
                </app-form-field>
                <app-autocomplete
                    #auto="appAutocomplete"
                    (optionSelected)="onOptionSelected($event.value)"
                >
                    @if (search_valid_email()) {
                        <!--
                            The email is the option value. Picking an option writes its
                            value to the input, so the search text is gone by the time
                            a click handler would run
                        -->
                        <app-option [value]="search()">
                            {{
                                'FORM.USER_LIST_ADD_EXTERNAL'
                                    | translate: { email: search() }
                            }}
                        </app-option>
                    }
                    @for (user of user_list(); track user) {
                        <app-option [value]="user" class="leading-tight">
                            <div class="flex items-center space-x-2">
                                <a-user-avatar class="-ml-2" [user]="user" />
                                <div class="leading-tight">
                                    <div>{{ user.name }}</div>
                                    <div class="text-xs opacity-30">
                                        {{ user.email }}
                                        @if (
                                            user.username &&
                                            user.username !== user.email
                                        ) {
                                            (<span class="truncate">{{
                                                user.username
                                            }}</span
                                            >)
                                        }
                                    </div>
                                </div>
                            </div>
                        </app-option>
                    }
                </app-autocomplete>
            </div>
            @if (!hide_actions()) {
                <div class="-mt-4 flex items-center space-x-2" actions>
                    <button
                        btn
                        ripple
                        type="button"
                        name="new-contact"
                        class="inverse flex-1 sm:flex-none"
                        [disabled]="disabled()"
                        (click)="openNewUserModal()"
                    >
                        <div class="flex items-center justify-center">
                            <span class="hidden sm:inline">
                                {{ 'FORM.USER_BTN_ADD_EXTERNAL' | translate }}
                            </span>
                            <span class="inline sm:hidden">
                                {{
                                    'FORM.USER_BTN_ADD_EXTERNAL_SIMPLE'
                                        | translate
                                }}
                            </span>
                        </div>
                    </button>
                    <!--
                        The button is the control. The file input on top takes mouse clicks
                        and dropped files, and the button opens it for keyboard users
                    -->
                    <button
                        btn
                        ripple
                        type="button"
                        name="upload-csv"
                        class="inverse relative flex-1 sm:flex-none"
                        [disabled]="disabled()"
                        (click)="
                            $event.target !== file_input
                                ? file_input.click()
                                : undefined
                        "
                    >
                        <div class="flex items-center justify-center">
                            <span class="hidden sm:inline">
                                {{ 'FORM.USER_BTN_UPLOAD' | translate }}
                            </span>
                            <span class="inline sm:hidden">
                                {{ 'FORM.USER_BTN_UPLOAD_SIMPLE' | translate }}
                            </span>
                        </div>
                        <input
                            #file_input
                            tabindex="-1"
                            aria-hidden="true"
                            class="absolute inset-0 opacity-0"
                            type="file"
                            accept=".csv,text/csv"
                            [disabled]="disabled()"
                            (change)="addUsersFromFile($event)"
                        />
                    </button>
                    <button
                        btn
                        ripple
                        type="button"
                        name="download-template"
                        class="inverse flex-1 sm:flex-none"
                        [disabled]="disabled()"
                        (click)="downloadCSVTemplate(); download.emit()"
                    >
                        <div class="flex items-center justify-center">
                            <span class="hidden sm:inline">
                                {{ 'FORM.USER_BTN_TEMPLATE' | translate }}
                            </span>
                            <span class="inline sm:hidden">
                                {{
                                    'FORM.USER_BTN_TEMPLATE_SIMPLE' | translate
                                }}
                            </span>
                        </div>
                    </button>
                    <ng-content />
                </div>
            }
            @if (show_international() && active_list().length) {
                <div class="mt-2 flex flex-col">
                    <label>{{
                        'BOOKINGS.INTERNATIONAL_VISITORS' | translate
                    }}</label>
                    <div class="flex flex-wrap gap-x-4 gap-y-2">
                        @for (
                            item of active_list();
                            track item.id || item.email
                        ) {
                            <label class="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    [ngModel]="getAttendeeInternational(item)"
                                    (ngModelChange)="
                                        setAttendeeInternational(item, $event)
                                    "
                                    [ngModelOptions]="{
                                        standalone: true,
                                    }"
                                    [disabled]="disabled()"
                                />
                                {{ item.name || item.email }}
                            </label>
                        }
                    </div>
                </div>
            }
            @if (show_internal_or_external() && active_list().length) {
                <div class="mt-2 flex flex-col">
                    <label>{{
                        'BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL' | translate
                    }}</label>
                    <div class="flex flex-col gap-y-2">
                        @for (
                            item of active_list();
                            track item.id || item.email
                        ) {
                            <div class="flex flex-wrap items-center gap-x-4">
                                <span>{{ item.name || item.email }}</span>
                                <div
                                    role="radiogroup"
                                    class="flex items-center gap-4"
                                    [attr.aria-label]="
                                        'BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL'
                                            | translate
                                    "
                                >
                                    <label class="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            [name]="radio_name + '-' + $index"
                                            [attr.name]="
                                                radio_name + '-' + $index
                                            "
                                            value="internal"
                                            [ngModel]="getAttendeeType(item)"
                                            (ngModelChange)="
                                                setAttendeeType(item, $event)
                                            "
                                            [ngModelOptions]="{
                                                standalone: true,
                                            }"
                                            [disabled]="disabled()"
                                        />
                                        {{ 'COMMON.TYPE_INTERNAL' | translate }}
                                    </label>
                                    <label class="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            [name]="radio_name + '-' + $index"
                                            [attr.name]="
                                                radio_name + '-' + $index
                                            "
                                            value="external"
                                            [ngModel]="getAttendeeType(item)"
                                            (ngModelChange)="
                                                setAttendeeType(item, $event)
                                            "
                                            [ngModelOptions]="{
                                                standalone: true,
                                            }"
                                            [disabled]="disabled()"
                                        />
                                        {{ 'COMMON.TYPE_EXTERNAL' | translate }}
                                    </label>
                                </div>
                            </div>
                        }
                    </div>
                </div>
            }
        </div>
    `, providers: [provideValueAccessor(() => UserListFieldComponent)], imports: [
      CommonModule,
      FormFieldComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      SpinnerComponent,
      FormsModule,
      TranslatePipe,
      IconComponent,
      TooltipDirective,
      UserAvatarComponent
    ] }]
  }], () => [], { time: [{ type: Input, args: [{ isSignal: true, alias: "time", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }, { type: Output, args: ["disabledChange"] }], limit: [{ type: Input, args: [{ isSignal: true, alias: "limit", required: false }] }], guests: [{ type: Input, args: [{ isSignal: true, alias: "guests", required: false }] }], guests_only: [{ type: Input, args: [{ isSignal: true, alias: "guests_only", required: false }] }], hide_actions: [{ type: Input, args: [{ isSignal: true, alias: "hide_actions", required: false }] }], flags: [{ type: Input, args: [{ isSignal: true, alias: "flags", required: false }] }], custom_template: [{ type: Input, args: [{ isSignal: true, alias: "custom_template", required: false }] }], new_user: [{ type: Output, args: ["new_user"] }], download: [{ type: Output, args: ["download"] }], _search_el: [{ type: ViewChild, args: ["search_field", { isSignal: true }] }], _autocomplete: [{ type: ViewChild, args: [forwardRef(() => AutocompleteTriggerDirective), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserListFieldComponent, { className: "UserListFieldComponent", filePath: "libs/form-fields/src/lib/user-list-field.component.ts", lineNumber: 415 });
})();

export {
  UserListFieldComponent
};
//# debugId=1920b162-0669-52c0-9eea-f16a16748cb3
//# sourceMappingURL=chunk-7LO4NU4Q.js.map
