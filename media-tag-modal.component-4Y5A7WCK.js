import {
  FormFieldComponent
} from "./chunk-3SGH3FY2.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-45ZLNGQB.js";
import {
  TranslatePipe
} from "./chunk-R4OF5N5D.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-BI5DQZ6H.js";
import "./chunk-MFZODCF3.js";
import "./chunk-IFYNPNJK.js";
import "./chunk-VXSE7T3N.js";
import {
  FormField,
  form,
  required,
  submit
} from "./chunk-Z4Q54TWZ.js";
import "./chunk-RQXZIDM6.js";
import "./chunk-3X6WSOPK.js";
import {
  IconComponent
} from "./chunk-E3VFKPL4.js";
import "./chunk-K32YRTJR.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-AJK4Y3T6.js";
import "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/shared/media-tag-modal.component.ts
var _c0 = (a0, a1) => ({ tag: a0, count: a1 });
function MediaTagModalComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-form-field", 8);
    \u0275\u0275element(4, "input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "SIGNAGE_MANAGER.TAG_NAME"));
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.tag_form.new_tag);
    \u0275\u0275control();
  }
}
function MediaTagModalComponent_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 10);
    \u0275\u0275element(1, "input", 11);
    \u0275\u0275controlCreate();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 12);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("formField", ctx_r0.tag_form.remove_media);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "SIGNAGE_MANAGER.DELETE_TAGGED_MEDIA"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, ctx_r0.data.include_child_data ? "SIGNAGE_MANAGER.DELETE_TAGGED_MEDIA_CHILD_GROUPS_HINT" : "SIGNAGE_MANAGER.DELETE_TAGGED_MEDIA_HINT"), " ");
  }
}
function MediaTagModalComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, MediaTagModalComponent_Conditional_10_Conditional_3_Template, 7, 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 2, "SIGNAGE_MANAGER.REMOVE_MEDIA_TAG_DESCRIPTION", \u0275\u0275pureFunction2(6, _c0, ctx_r0.data.tag, ctx_r0.data.count), ctx_r0.data.count), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.data.can_delete_media ? 3 : -1);
  }
}
var MediaTagModalComponent = class _MediaTagModalComponent {
  constructor() {
    this._dialog_ref = inject(DialogRef);
    this.data = inject(DIALOG_DATA);
    this.is_rename = this.data.action === "rename";
    this.tag_model = signal(
      {
        new_tag: this.data.tag,
        remove_media: false
      },
      ...ngDevMode ? [{ debugName: "tag_model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tag_form = form(this.tag_model, (path) => {
      required(path.new_tag);
    });
    this.rename_disabled = () => {
      const new_tag = this.tag_model().new_tag.trim();
      return this.is_rename && (this.tag_form().invalid() || !new_tag || new_tag === this.data.tag);
    };
  }
  confirm() {
    if (this.rename_disabled())
      return;
    submit(this.tag_form, async () => {
      const model = this.tag_model();
      const result = this.is_rename ? { action: "rename", new_tag: model.new_tag.trim() } : { action: "remove", remove_media: model.remove_media };
      this._dialog_ref.close(result);
    });
  }
  static {
    this.\u0275fac = function MediaTagModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MediaTagModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MediaTagModalComponent, selectors: [["media-tag-modal"]], hostAttrs: [1, "block", "min-w-0", "max-w-112", "overflow-hidden"], decls: 18, vars: 16, consts: [[1, "bg-base-200", "m-2", "flex", "w-[calc(100%-1rem)]", "min-w-0", "items-center", "justify-between", "overflow-hidden", "rounded-sm", "p-2"], ["appDialogTitle", "", 1, "min-w-0", "flex-1", "truncate", "px-2", "text-xl", "font-medium"], ["icon", "", "type", "button", "ripple", "", "appDialogClose", "", 1, "shrink-0", 3, "aria-label"], [1, "min-w-0", "px-4", "py-2"], [1, "border-base-300", "flex", "justify-end", "gap-2", "border-t", "p-2"], ["btn", "", "type", "button", "ripple", "", "appDialogClose", "", 1, "inverse", "min-w-32"], ["btn", "", "type", "button", "ripple", "", 1, "min-w-32", 3, "click", "disabled"], ["for", "media-tag-name"], [1, "w-full"], ["id", "media-tag-name", 3, "formField"], [1, "mt-4", "flex", "items-center", "gap-2"], ["type", "checkbox", 3, "formField"], [1, "text-base-content/70", "mt-1", "text-sm"]], template: function MediaTagModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 2);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementStart(6, "icon");
        \u0275\u0275text(7, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(8, "div", 3);
        \u0275\u0275conditionalCreate(9, MediaTagModalComponent_Conditional_9_Template, 5, 4)(10, MediaTagModalComponent_Conditional_10_Template, 4, 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "footer", 4)(12, "button", 5);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "button", 6);
        \u0275\u0275listener("click", function MediaTagModalComponent_Template_button_click_15_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 8, ctx.is_rename ? "SIGNAGE_MANAGER.RENAME_MEDIA_TAG" : "SIGNAGE_MANAGER.REMOVE_MEDIA_TAG"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275ariaProperty("aria-label", \u0275\u0275pipeBind1(5, 10, "COMMON.CANCEL"));
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.is_rename ? 9 : 10);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 12, "COMMON.CANCEL"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275classProp("error", !ctx.is_rename);
        \u0275\u0275property("disabled", ctx.rename_disabled());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 14, ctx.is_rename ? "SIGNAGE_MANAGER.RENAME_MEDIA_TAG" : "COMMON.REMOVE"), " ");
      }
    }, dependencies: [
      FormField,
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      FormFieldComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MediaTagModalComponent, [{
    type: Component,
    args: [{
      selector: "media-tag-modal",
      host: { class: "block min-w-0 max-w-112 overflow-hidden" },
      template: `
        <header
            class="bg-base-200 m-2 flex w-[calc(100%-1rem)] min-w-0 items-center justify-between overflow-hidden rounded-sm p-2"
        >
            <h2
                appDialogTitle
                class="min-w-0 flex-1 truncate px-2 text-xl font-medium"
            >
                {{
                    (is_rename
                        ? 'SIGNAGE_MANAGER.RENAME_MEDIA_TAG'
                        : 'SIGNAGE_MANAGER.REMOVE_MEDIA_TAG'
                    ) | translate
                }}
            </h2>
            <button
                icon
                type="button"
                ripple
                appDialogClose
                class="shrink-0"
                [aria-label]="'COMMON.CANCEL' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        <div class="min-w-0 px-4 py-2">
            @if (is_rename) {
                <label for="media-tag-name">{{
                    'SIGNAGE_MANAGER.TAG_NAME' | translate
                }}</label>
                <app-form-field class="w-full">
                    <input id="media-tag-name" [formField]="tag_form.new_tag" />
                </app-form-field>
            } @else {
                <p>
                    {{
                        'SIGNAGE_MANAGER.REMOVE_MEDIA_TAG_DESCRIPTION'
                            | translate
                                : { tag: data.tag, count: data.count }
                                : data.count
                    }}
                </p>
                @if (data.can_delete_media) {
                    <label class="mt-4 flex items-center gap-2"
                        ><input
                            type="checkbox"
                            [formField]="tag_form.remove_media"
                        />
                        {{ 'SIGNAGE_MANAGER.DELETE_TAGGED_MEDIA' | translate }}
                    </label>
                    <p class="text-base-content/70 mt-1 text-sm">
                        {{
                            (data.include_child_data
                                ? 'SIGNAGE_MANAGER.DELETE_TAGGED_MEDIA_CHILD_GROUPS_HINT'
                                : 'SIGNAGE_MANAGER.DELETE_TAGGED_MEDIA_HINT'
                            ) | translate
                        }}
                    </p>
                }
            }
        </div>
        <footer class="border-base-300 flex justify-end gap-2 border-t p-2">
            <button
                btn
                type="button"
                ripple
                class="inverse min-w-32"
                appDialogClose
            >
                {{ 'COMMON.CANCEL' | translate }}
            </button>
            <button
                btn
                type="button"
                ripple
                class="min-w-32"
                [class.error]="!is_rename"
                [disabled]="rename_disabled()"
                (click)="confirm()"
            >
                {{
                    (is_rename
                        ? 'SIGNAGE_MANAGER.RENAME_MEDIA_TAG'
                        : 'COMMON.REMOVE'
                    ) | translate
                }}
            </button>
        </footer>
    `,
      imports: [
        FormField,
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        TranslatePipe
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MediaTagModalComponent, { className: "MediaTagModalComponent", filePath: "apps/signage-manager/src/app/shared/media-tag-modal.component.ts", lineNumber: 128 });
})();
export {
  MediaTagModalComponent
};
//# debugId=20a3e869-5419-5fbb-9519-3971040f2c0b
//# sourceMappingURL=media-tag-modal.component-4Y5A7WCK.js.map
