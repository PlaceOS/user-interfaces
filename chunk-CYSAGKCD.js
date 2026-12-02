import {
  AutocompleteComponent,
  AutocompleteTriggerDirective
} from "./chunk-RETMK2QH.js";
import {
  OptionComponent
} from "./chunk-SW247KAZ.js";
import {
  FormFieldComponent
} from "./chunk-AZDZO556.js";
import {
  TranslatePipe
} from "./chunk-QM7IJHFS.js";
import {
  provideValueAccessor
} from "./chunk-PBFBJONV.js";
import {
  IconComponent
} from "./chunk-N4PG4TT5.js";
import {
  Component,
  Input,
  ViewChild,
  computed,
  forwardRef,
  input,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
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
  ɵɵviewQuerySignal
} from "./chunk-KJTKPT5M.js";

// libs/form-fields/src/lib/item-list-field.component.ts
var _c0 = ["search_field"];
var _c1 = (a0) => ({ item: a0 });
function ItemListFieldComponent_For_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ItemListFieldComponent_For_4_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      const item_r4 = ctx_r2.$implicit;
      const \u0275$index_6_r5 = ctx_r2.$index;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.remove(item_r4, \u0275$index_6_r5));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(1, 1, "COMMON.REMOVE_ITEM", \u0275\u0275pureFunction1(4, _c1, item_r4)));
  }
}
function ItemListFieldComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4)(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ItemListFieldComponent_For_4_Conditional_3_Template, 4, 6, "button", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r5.disabled() ? 3 : -1);
  }
}
function ItemListFieldComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    \u0275\u0275property("value", option_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r8);
  }
}
function addChipItem(control, input2) {
  if (!control || !input2)
    return;
  const item_list = uniqueChipItems(control.value || []);
  const new_items = `${input2.value || ""}`.split(",").map((item) => item.trim()).filter((item) => !!item);
  for (const item of new_items) {
    if (!item_list.includes(item)) {
      item_list.push(item);
    }
  }
  control.setValue(item_list);
  input2.value = "";
}
function removeChipItem(control, item, item_index) {
  if (!control) {
    return;
  }
  const item_list = [...control.value || []];
  const index = item_index ?? item_list.indexOf(item);
  if (index >= 0 && index < item_list.length) {
    item_list.splice(index, 1);
    control.setValue(item_list);
  }
}
function uniqueChipItems(items) {
  return [...new Set(items)];
}
var ItemListFieldComponent = class _ItemListFieldComponent {
  constructor() {
    this.separators = input(
      ["Enter", ","],
      ...ngDevMode ? [{ debugName: "separators" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.placeholder = input(
      "",
      ...ngDevMode ? [{ debugName: "placeholder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = input(
      [],
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.value = signal(
      [],
      ...ngDevMode ? [{ debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search = signal(
      "",
      ...ngDevMode ? [{ debugName: "search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._search_field = viewChild(
      "search_field",
      ...ngDevMode ? [{ debugName: "_search_field" }] : (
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
    this.matching_options = computed(
      () => {
        const search = this.search().trim().toLowerCase();
        const selected = new Set(this.value().map((item) => `${item}`.toLowerCase()));
        return uniqueChipItems(this.options()).filter((option) => {
          const text = `${option}`.toLowerCase();
          return !selected.has(text) && (!search || text.includes(search));
        });
      },
      ...ngDevMode ? [{ debugName: "matching_options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.add = (input2) => {
      addChipItem({ value: this.value(), setValue: (i) => this.setValue(i) }, input2);
      this._clearSearch();
    };
    this.remove = (item, index) => removeChipItem({ value: this.value(), setValue: (i) => this.setValue(i) }, item, index);
  }
  /**
   * Add the text of a separator key as an item. Ignored while a suggestion
   * is highlighted, as the key picks the suggestion instead.
   */
  onKeydown(event, input2) {
    if (!this.separators().includes(event.key))
      return;
    if (event.defaultPrevented || this._autocomplete()?.active_id()) {
      return;
    }
    if (!input2.value.trim())
      return;
    event.preventDefault();
    this.add(input2);
  }
  /**
   * Add the typed text when the input loses focus. Not while suggestions
   * show, so that partly typed text is not added in place of a suggestion.
   */
  addOnBlur(input2) {
    if (!this.matching_options().length)
      this.add(input2);
  }
  /** Add a suggestion picked from the autocomplete list */
  addSuggestion(option) {
    this.setValue([...this.value(), option]);
    this._clearSearch();
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value) {
    const value = uniqueChipItems(new_value || []);
    this.value.set(value);
    if (this._onChange) {
      this._onChange(value);
    }
  }
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.value.set(uniqueChipItems(value || []));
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
  setDisabledState(disabled) {
    this.disabled.set(disabled);
  }
  /** Empty the search input so the next search starts fresh */
  _clearSearch() {
    this.search.set("");
    const field = this._search_field();
    if (field)
      field.nativeElement.value = "";
  }
  static {
    this.\u0275fac = function ItemListFieldComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ItemListFieldComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ItemListFieldComponent, selectors: [["item-list-field"]], viewQuery: function ItemListFieldComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._search_field, _c0, 5)(ctx._autocomplete, AutocompleteTriggerDirective, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { separators: [1, "separators"], placeholder: [1, "placeholder"], options: [1, "options"] }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _ItemListFieldComponent)])], decls: 12, vars: 8, consts: [["search_field", ""], ["auto", "appAutocomplete"], [1, "w-full"], ["role", "list", 1, "flex", "min-w-0", "flex-1", "flex-wrap", "items-center", "gap-2", "py-2"], ["role", "listitem", 1, "chip"], [1, "chip-input", 3, "input", "keydown", "blur", "placeholder", "appAutocomplete", "disabled"], [3, "optionSelected"], [3, "value"], [1, "chip-text"], ["type", "button", 1, "chip-action"], ["type", "button", 1, "chip-action", 3, "click"]], template: function ItemListFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "app-form-field", 2)(1, "div", 3);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275repeaterCreate(3, ItemListFieldComponent_For_4_Template, 4, 2, "span", 4, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementStart(5, "input", 5, 0);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275listener("input", function ItemListFieldComponent_Template_input_input_5_listener() {
          \u0275\u0275restoreView(_r1);
          const search_field_r7 = \u0275\u0275reference(6);
          return \u0275\u0275resetView(ctx.search.set(search_field_r7.value));
        })("keydown", function ItemListFieldComponent_Template_input_keydown_5_listener($event) {
          \u0275\u0275restoreView(_r1);
          const search_field_r7 = \u0275\u0275reference(6);
          return \u0275\u0275resetView(ctx.onKeydown($event, search_field_r7));
        })("blur", function ItemListFieldComponent_Template_input_blur_5_listener() {
          \u0275\u0275restoreView(_r1);
          const search_field_r7 = \u0275\u0275reference(6);
          return \u0275\u0275resetView(ctx.addOnBlur(search_field_r7));
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(8, "app-autocomplete", 6, 1);
        \u0275\u0275listener("optionSelected", function ItemListFieldComponent_Template_app_autocomplete_optionSelected_8_listener($event) {
          return ctx.addSuggestion($event.value);
        });
        \u0275\u0275repeaterCreate(10, ItemListFieldComponent_For_11_Template, 2, 2, "app-option", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const auto_r9 = \u0275\u0275reference(9);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", ctx.placeholder() || \u0275\u0275pipeBind1(2, 4, "FORM.ITEM_LIST_PLACEHOLDER"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.value());
        \u0275\u0275advance(2);
        \u0275\u0275property("placeholder", ctx.placeholder() || \u0275\u0275pipeBind1(7, 6, "FORM.ITEM_LIST_PLACEHOLDER"))("appAutocomplete", auto_r9)("disabled", ctx.disabled());
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.matching_options());
      }
    }, dependencies: [
      FormFieldComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      IconComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ItemListFieldComponent, [{
    type: Component,
    args: [{ selector: "item-list-field", template: `
        <app-form-field class="w-full">
            <div
                class="flex min-w-0 flex-1 flex-wrap items-center gap-2 py-2"
                role="list"
                [attr.aria-label]="
                    placeholder() || ('FORM.ITEM_LIST_PLACEHOLDER' | translate)
                "
            >
                @for (item of value(); track $index; let i = $index) {
                    <span class="chip" role="listitem">
                        <span class="chip-text">{{ item }}</span>
                        @if (!disabled()) {
                            <button
                                type="button"
                                class="chip-action"
                                [attr.aria-label]="
                                    'COMMON.REMOVE_ITEM' | translate: { item }
                                "
                                (click)="remove(item, i)"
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
                        placeholder() ||
                        ('FORM.ITEM_LIST_PLACEHOLDER' | translate)
                    "
                    [appAutocomplete]="auto"
                    [disabled]="disabled()"
                    (input)="search.set(search_field.value)"
                    (keydown)="onKeydown($event, search_field)"
                    (blur)="addOnBlur(search_field)"
                />
            </div>
        </app-form-field>
        <app-autocomplete
            #auto="appAutocomplete"
            (optionSelected)="addSuggestion($event.value)"
        >
            @for (option of matching_options(); track option) {
                <app-option [value]="option">{{ option }}</app-option>
            }
        </app-autocomplete>
    `, providers: [provideValueAccessor(() => ItemListFieldComponent)], imports: [
      FormFieldComponent,
      AutocompleteComponent,
      AutocompleteTriggerDirective,
      OptionComponent,
      IconComponent,
      TranslatePipe
    ] }]
  }], null, { separators: [{ type: Input, args: [{ isSignal: true, alias: "separators", required: false }] }], placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], options: [{ type: Input, args: [{ isSignal: true, alias: "options", required: false }] }], _search_field: [{ type: ViewChild, args: ["search_field", { isSignal: true }] }], _autocomplete: [{ type: ViewChild, args: [forwardRef(() => AutocompleteTriggerDirective), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ItemListFieldComponent, { className: "ItemListFieldComponent", filePath: "libs/form-fields/src/lib/item-list-field.component.ts", lineNumber: 139 });
})();

export {
  uniqueChipItems,
  ItemListFieldComponent
};
//# debugId=9f6dc30b-c77d-5bb1-b9ae-ea422e8ad1c0
//# sourceMappingURL=chunk-CYSAGKCD.js.map
