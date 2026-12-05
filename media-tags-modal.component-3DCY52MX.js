import {
  ItemListFieldComponent
} from "./chunk-C22YCWEH.js";
import "./chunk-O3TCOEMB.js";
import "./chunk-4QZ6UVAG.js";
import "./chunk-2STEBBTZ.js";
import "./chunk-3SGH3FY2.js";
import "./chunk-GTFL6VP5.js";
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
import "./chunk-GPAU5KPE.js";
import "./chunk-MFZODCF3.js";
import "./chunk-IFYNPNJK.js";
import "./chunk-3DR3G2UD.js";
import "./chunk-VXSE7T3N.js";
import "./chunk-Z4Q54TWZ.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-RQXZIDM6.js";
import "./chunk-LRZIK6HJ.js";
import {
  i18n
} from "./chunk-3X6WSOPK.js";
import {
  IconComponent
} from "./chunk-E3VFKPL4.js";
import "./chunk-K32YRTJR.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-CLJ7BHKV.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AJK4Y3T6.js";
import "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/shared/media-tags-modal.component.ts
var MediaTagsModalComponent = class _MediaTagsModalComponent {
  constructor() {
    this._dialog_ref = inject(DialogRef);
    this._data = inject(DIALOG_DATA, {
      optional: true
    });
    this.tag_options = this._data?.tags || [];
    this.heading = `${i18n("COMMON.ADD")} ${i18n("COMMON.TAGS")}`;
    this.tags = signal(
      [],
      ...ngDevMode ? [{ debugName: "tags" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  addTags() {
    if (this.tags().length)
      this._dialog_ref.close(this.tags());
  }
  static {
    this.\u0275fac = function MediaTagsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MediaTagsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MediaTagsModalComponent, selectors: [["media-tags-modal"]], hostAttrs: [1, "block", "min-w-0", "max-w-112", "overflow-hidden"], decls: 17, vars: 16, consts: [[1, "bg-base-200", "m-2", "flex", "w-[calc(100%-1rem)]", "min-w-0", "items-center", "justify-between", "overflow-hidden", "rounded-sm", "p-2"], ["appDialogTitle", "", 1, "min-w-0", "flex-1", "truncate", "px-2", "text-xl", "font-medium"], ["icon", "", "type", "button", "ripple", "", "appDialogClose", "", 1, "shrink-0", 3, "aria-label"], [1, "min-w-0", "px-4", "py-2"], ["name", "media-tags", 3, "ngModelChange", "ngModel", "options", "placeholder"], [1, "border-base-300", "flex", "justify-end", "border-t", "p-2"], ["btn", "", "type", "button", "ripple", "", 1, "min-w-32", 3, "click", "disabled"]], template: function MediaTagsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "button", 2);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementStart(5, "icon");
        \u0275\u0275text(6, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(7, "div", 3)(8, "label");
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "item-list-field", 4);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275twoWayListener("ngModelChange", function MediaTagsModalComponent_Template_item_list_field_ngModelChange_11_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.tags, $event) || (ctx.tags = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "footer", 5)(14, "button", 6);
        \u0275\u0275listener("click", function MediaTagsModalComponent_Template_button_click_14_listener() {
          return ctx.addTags();
        });
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.heading, " ");
        \u0275\u0275advance();
        \u0275\u0275ariaProperty("aria-label", \u0275\u0275pipeBind1(4, 8, "COMMON.CANCEL"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 10, "COMMON.TAGS"));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.tags);
        \u0275\u0275property("options", ctx.tag_options)("placeholder", \u0275\u0275pipeBind1(12, 12, "COMMON.TAGS"));
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.tags().length);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 14, "COMMON.ADD"), " ");
      }
    }, dependencies: [
      FormsModule,
      NgControlStatus,
      NgModel,
      DialogCloseDirective,
      DialogTitleDirective,
      IconComponent,
      ItemListFieldComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MediaTagsModalComponent, [{
    type: Component,
    args: [{
      selector: "media-tags-modal",
      host: { class: "block min-w-0 max-w-112 overflow-hidden" },
      template: `
        <header
            class="bg-base-200 m-2 flex w-[calc(100%-1rem)] min-w-0 items-center justify-between overflow-hidden rounded-sm p-2"
        >
            <h2
                appDialogTitle
                class="min-w-0 flex-1 truncate px-2 text-xl font-medium"
            >
                {{ heading }}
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
            <label>{{ 'COMMON.TAGS' | translate }}</label>
            <item-list-field
                name="media-tags"
                [(ngModel)]="tags"
                [options]="tag_options"
                [placeholder]="'COMMON.TAGS' | translate"
            />
        </div>
        <footer class="border-base-300 flex justify-end border-t p-2">
            <button
                btn
                type="button"
                ripple
                class="min-w-32"
                [disabled]="!tags().length"
                (click)="addTags()"
            >
                {{ 'COMMON.ADD' | translate }}
            </button>
        </footer>
    `,
      imports: [
        FormsModule,
        DialogCloseDirective,
        DialogTitleDirective,
        IconComponent,
        ItemListFieldComponent,
        TranslatePipe
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MediaTagsModalComponent, { className: "MediaTagsModalComponent", filePath: "apps/signage-manager/src/app/shared/media-tags-modal.component.ts", lineNumber: 73 });
})();
export {
  MediaTagsModalComponent
};
//# debugId=f68e1670-d4bd-5c1c-9154-1d1e3cc69cde
//# sourceMappingURL=media-tags-modal.component-3DCY52MX.js.map
