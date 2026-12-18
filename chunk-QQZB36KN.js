import {
  FormFieldComponent
} from "./chunk-NLYVPEFE.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-MAQGSQ4E.js";
import {
  TranslatePipe
} from "./chunk-SEA5JNJK.js";
import {
  IconComponent
} from "./chunk-EI6ALASU.js";
import {
  Component,
  Input,
  Output,
  computed,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-6ACOTTYN.js";

// apps/concierge/src/app/ui/searchbar.component.ts
function SearchbarComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function SearchbarComponent_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      const field_r3 = \u0275\u0275reference(2);
      ctx_r1.setValue("");
      return \u0275\u0275resetView(field_r3.focus());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLEAR"));
  }
}
function SearchbarComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 4);
    \u0275\u0275text(1, "search");
    \u0275\u0275elementEnd();
  }
}
var SearchbarComponent = class _SearchbarComponent {
  constructor() {
    this._internal_model = signal(
      "",
      ...ngDevMode ? [{ debugName: "_internal_model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.model = input(
      void 0,
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.value = computed(
      () => {
        const external_value = this.model();
        return external_value === void 0 ? this._internal_model() : external_value;
      },
      ...ngDevMode ? [{ debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.modelChange = output();
  }
  setValue(value) {
    this._internal_model.set(value);
    this.modelChange.emit(value);
  }
  static {
    this.\u0275fac = function SearchbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchbarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchbarComponent, selectors: [["searchbar"]], inputs: { model: [1, "model"] }, outputs: { modelChange: "modelChange" }, decls: 7, vars: 8, consts: [["field", ""], [1, "no-subscript"], ["data-shortcut", "search", 3, "keydown.escape", "ngModelChange", "placeholder", "ngModel"], ["type", "button", "suffix", "", "icon", ""], ["suffix", "", 1, "text-xl"], ["type", "button", "suffix", "", "icon", "", 3, "click"]], template: function SearchbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-form-field", 1)(1, "input", 2, 0);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275listener("keydown.escape", function SearchbarComponent_Template_input_keydown_escape_1_listener() {
          return ctx.setValue("");
        })("ngModelChange", function SearchbarComponent_Template_input_ngModelChange_1_listener($event) {
          return ctx.setValue($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(5, SearchbarComponent_Conditional_5_Template, 4, 3, "button", 3)(6, SearchbarComponent_Conditional_6_Template, 2, 0, "icon", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(3, 4, "COMMON.SEARCH"))("ngModel", ctx.value());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 6, "COMMON.SEARCH"));
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.value() ? 5 : 6);
      }
    }, dependencies: [FormFieldComponent, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchbarComponent, [{
    type: Component,
    args: [{ selector: "searchbar", template: `
        <app-form-field class="no-subscript">
            <input
                #field
                data-shortcut="search"
                [attr.aria-label]="'COMMON.SEARCH' | translate"
                (keydown.escape)="setValue('')"
                [placeholder]="'COMMON.SEARCH' | translate"
                [ngModel]="value()"
                (ngModelChange)="setValue($event)"
            />
            @if (value()) {
                <button
                    type="button"
                    suffix
                    icon
                    [attr.aria-label]="'COMMON.CLEAR' | translate"
                    (click)="setValue(''); field.focus()"
                >
                    <icon>close</icon>
                </button>
            } @else {
                <icon class="text-xl" suffix>search</icon>
            }
        </app-form-field>
    `, imports: [FormFieldComponent, FormsModule, IconComponent, TranslatePipe] }]
  }], null, { model: [{ type: Input, args: [{ isSignal: true, alias: "model", required: false }] }], modelChange: [{ type: Output, args: ["modelChange"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchbarComponent, { className: "SearchbarComponent", filePath: "apps/concierge/src/app/ui/searchbar.component.ts", lineNumber: 40 });
})();

export {
  SearchbarComponent
};
//# debugId=743fdfa9-29ba-524d-98dc-c961c043880e
//# sourceMappingURL=chunk-QQZB36KN.js.map
