import {
  bulkItemName
} from "./chunk-4OEZILW5.js";
import {
  AnnounceDirective
} from "./chunk-6UOUVITU.js";
import {
  SpinnerComponent
} from "./chunk-5O4ZDFX5.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-45ZLNGQB.js";
import {
  TranslatePipe
} from "./chunk-MWS7RS5U.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-BI5DQZ6H.js";
import "./chunk-W4UOUIRC.js";
import "./chunk-3DR3G2UD.js";
import "./chunk-MFZODCF3.js";
import "./chunk-IFYNPNJK.js";
import "./chunk-VXSE7T3N.js";
import "./chunk-3GVLYZK4.js";
import "./chunk-IUTFV5YL.js";
import "./chunk-LRMMSBV4.js";
import {
  i18n
} from "./chunk-7EOHBWN4.js";
import {
  IconComponent
} from "./chunk-E3VFKPL4.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-PQRNBVJK.js";
import "./chunk-YRZDBVH7.js";
import {
  hr
} from "./chunk-567JJCP4.js";
import "./chunk-CLJ7BHKV.js";
import {
  Component,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-AJK4Y3T6.js";
import {
  __spreadValues
} from "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/shared/bulk-media-upload-modal.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0) => ({ item: a0 });
var _c2 = (a0, a1) => ({ current: a0, total: a1 });
var _forTrack0 = ($index, $item) => $item.id;
function BulkMediaUploadModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275ariaProperty("aria-label", \u0275\u0275pipeBind1(1, 1, "SIGNAGE_MANAGER.BULK_UPLOAD_CLOSE_ARIA"));
  }
}
function BulkMediaUploadModalComponent_For_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r1.error);
  }
}
function BulkMediaUploadModalComponent_For_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r1.formatted_size, " ");
  }
}
function BulkMediaUploadModalComponent_For_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "div", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("transform", "scaleX(" + row_r1.progress / 100 + ")");
  }
}
function BulkMediaUploadModalComponent_For_7_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "app-spinner", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r1.progress, "% ");
  }
}
function BulkMediaUploadModalComponent_For_7_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 15);
    \u0275\u0275text(1, " check_circle ");
    \u0275\u0275elementEnd();
  }
}
function BulkMediaUploadModalComponent_For_7_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 16);
    \u0275\u0275text(1, " error ");
    \u0275\u0275elementEnd();
  }
}
function BulkMediaUploadModalComponent_For_7_Case_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function BulkMediaUploadModalComponent_For_7_Case_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const row_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeRow(row_r1));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "delete");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.uploading());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(1, 2, "COMMON.REMOVE_ITEM", \u0275\u0275pureFunction1(5, _c1, row_r1.name)));
  }
}
function BulkMediaUploadModalComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "icon", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 9)(4, "div", 10);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 11);
    \u0275\u0275conditionalCreate(7, BulkMediaUploadModalComponent_For_7_Conditional_7_Template, 2, 1, "span", 12)(8, BulkMediaUploadModalComponent_For_7_Conditional_8_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, BulkMediaUploadModalComponent_For_7_Conditional_9_Template, 2, 2, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, BulkMediaUploadModalComponent_For_7_Case_10_Template, 4, 1, "div", 14)(11, BulkMediaUploadModalComponent_For_7_Case_11_Template, 2, 0, "icon", 15)(12, BulkMediaUploadModalComponent_For_7_Case_12_Template, 2, 0, "icon", 16)(13, BulkMediaUploadModalComponent_For_7_Case_13_Template, 4, 7, "button", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const row_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r1.item.media_type === "video" ? "movie" : "image", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", row_r1.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(row_r1.status === "error" ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(row_r1.status === "uploading" ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = row_r1.status) === "uploading" ? 10 : tmp_14_0 === "done" ? 11 : tmp_14_0 === "error" ? 12 : 13);
  }
}
function BulkMediaUploadModalComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "SIGNAGE_MANAGER.BULK_UPLOAD_STOPPING"), " ");
  }
}
function BulkMediaUploadModalComponent_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "SIGNAGE_MANAGER.BULK_UPLOAD_UPLOADING", \u0275\u0275pureFunction2(4, _c2, ctx_r2.done_count() + ctx_r2.error_count() + 1, ctx_r2.rows().length)), " ");
  }
}
function BulkMediaUploadModalComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275conditionalCreate(1, BulkMediaUploadModalComponent_Conditional_9_Conditional_1_Template, 2, 3)(2, BulkMediaUploadModalComponent_Conditional_9_Conditional_2_Template, 2, 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 23);
    \u0275\u0275listener("click", function BulkMediaUploadModalComponent_Conditional_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.stop());
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.stopping() ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.stopping());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, "COMMON.CANCEL"), " ");
  }
}
function BulkMediaUploadModalComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r2.done_count() || ctx_r2.error_count() ? "COMMON.CLOSE" : "COMMON.CANCEL"), " ");
  }
}
function itemDetails(item) {
  if (item.file)
    return hr(item.file.size);
  const { width, height } = item.metadata;
  return `${width} \xD7 ${height}`;
}
function uploadErrorMessage(error) {
  if (error instanceof Error && error.message)
    return error.message;
  if (typeof error === "string" && error)
    return error;
  if (error && typeof error === "object") {
    const details = error;
    const value = details.error || details.message || details.statusText;
    if (typeof value === "string" && value)
      return value;
  }
  return i18n("SIGNAGE_MANAGER.SVC_MEDIA_UPLOAD_FAILED");
}
var BulkMediaUploadModalComponent = class _BulkMediaUploadModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this.rows = signal(
      this._data.items.map((item, index) => ({
        id: index,
        item,
        name: bulkItemName(item),
        formatted_size: itemDetails(item),
        status: "pending",
        progress: 0,
        error: ""
      })),
      ...ngDevMode ? [{ debugName: "rows" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.auto_start = !!this._data.auto_start;
    this.uploading = signal(
      false,
      ...ngDevMode ? [{ debugName: "uploading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.stopping = signal(
      false,
      ...ngDevMode ? [{ debugName: "stopping" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.done_count = computed(
      () => this.rows().filter((_) => _.status === "done").length,
      ...ngDevMode ? [{ debugName: "done_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error_count = computed(
      () => this.rows().filter((_) => _.status === "error").length,
      ...ngDevMode ? [{ debugName: "error_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.remaining_count = computed(
      () => this.rows().filter((_) => _.status === "pending" || _.status === "error").length,
      ...ngDevMode ? [{ debugName: "remaining_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    if (this.auto_start)
      void this.uploadAll();
  }
  removeRow(row) {
    this.rows.update((rows) => rows.filter((_) => _.id !== row.id));
    if (!this.rows().length)
      this._dialog_ref.close();
  }
  _patchRow(id, changes) {
    this.rows.update((rows) => rows.map((_) => _.id === id ? __spreadValues(__spreadValues({}, _), changes) : _));
  }
  /** Stop the upload after the current file. The file in flight completes. */
  stop() {
    if (this.uploading())
      this.stopping.set(true);
  }
  async uploadAll() {
    if (this.uploading())
      return;
    this.uploading.set(true);
    this._dialog_ref.disableClose = true;
    for (const row of this.rows()) {
      if (this.stopping())
        break;
      if (row.status !== "pending" && row.status !== "error")
        continue;
      this._patchRow(row.id, {
        status: "uploading",
        progress: 0,
        error: ""
      });
      try {
        await this._data.onUpload(row.item, (progress) => this._patchRow(row.id, {
          progress: Math.min(100, Math.floor(progress))
        }));
        this._patchRow(row.id, { status: "done", progress: 100 });
      } catch (error) {
        this._patchRow(row.id, {
          status: "error",
          error: uploadErrorMessage(error)
        });
      }
    }
    this._dialog_ref.disableClose = false;
    this.uploading.set(false);
    const stopped = this.stopping();
    this.stopping.set(false);
    const failed = this.error_count();
    if (failed) {
      notifyError(i18n("SIGNAGE_MANAGER.BULK_UPLOAD_FAILED", { count: failed }));
      return;
    }
    if (stopped && this.remaining_count())
      return;
    notifySuccess(i18n("SIGNAGE_MANAGER.BULK_UPLOAD_SUCCESS", {
      count: this.done_count()
    }));
    this._dialog_ref.close(this.done_count());
  }
  static {
    this.\u0275fac = function BulkMediaUploadModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BulkMediaUploadModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BulkMediaUploadModalComponent, selectors: [["bulk-media-upload-modal"]], decls: 14, vars: 12, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "w-[calc(100%-1rem)]", "rounded-sm", "border-none", "p-2"], ["appDialogTitle", "", 1, "px-2", "text-xl", "font-medium"], ["icon", "", "type", "button", "ripple", "", "appDialogClose", "", 3, "aria-label"], [1, "max-h-[65vh]", "w-[32rem]", "max-w-full", "space-y-2", "overflow-auto", "px-4", "pt-2", "pb-4", "max-md:h-auto", "max-md:w-auto", "max-md:flex-1"], [1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "rounded-sm", "border", "p-2"], [1, "border-base-200", "flex", "items-center", "justify-end", "space-x-2", "border-t", "px-4", "py-2"], ["btn", "", "ripple", "", "type", "button", "appDialogClose", "", 1, "inverse", "w-32"], ["btn", "", "ripple", "", "type", "button", 1, "min-w-32", 3, "click", "disabled"], [1, "text-base-content/60", "shrink-0", "text-2xl"], [1, "min-w-0", "flex-1"], [1, "truncate"], [1, "text-base-content/70", "truncate", "text-xs"], [1, "text-error"], [1, "bg-base-300", "mt-1", "h-1", "overflow-hidden", "rounded-full"], [1, "flex", "shrink-0", "items-center", "space-x-2"], ["label", "Uploaded", 1, "text-success", "shrink-0", "text-2xl"], [1, "text-error", "shrink-0", "text-2xl"], ["icon", "", "type", "button", "ripple", "", 1, "shrink-0", 3, "disabled"], [1, "bg-primary", "h-full", "origin-left", "transition-transform", "duration-(--motion-base)", "ease-(--motion-ease)"], [1, "font-mono", "text-xs"], ["diameter", "24"], ["icon", "", "type", "button", "ripple", "", 1, "shrink-0", 3, "click", "disabled"], ["announce", "", 1, "text-base-content/70", "flex-1", "text-sm"], ["btn", "", "ripple", "", "type", "button", 1, "inverse", "w-32", 3, "click", "disabled"]], template: function BulkMediaUploadModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, BulkMediaUploadModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3);
        \u0275\u0275repeaterCreate(6, BulkMediaUploadModalComponent_For_7_Template, 14, 5, "div", 4, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "footer", 5);
        \u0275\u0275conditionalCreate(9, BulkMediaUploadModalComponent_Conditional_9_Template, 6, 5)(10, BulkMediaUploadModalComponent_Conditional_10_Template, 3, 3, "button", 6);
        \u0275\u0275elementStart(11, "button", 7);
        \u0275\u0275listener("click", function BulkMediaUploadModalComponent_Template_button_click_11_listener() {
          return ctx.uploadAll();
        });
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "SIGNAGE_MANAGER.BULK_UPLOAD_TITLE"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.uploading() ? 4 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.rows());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.uploading() ? 9 : 10);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.uploading() || !ctx.remaining_count());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 7, ctx.error_count() ? "SIGNAGE_MANAGER.BULK_UPLOAD_RETRY" : "SIGNAGE_MANAGER.BULK_UPLOAD_START", \u0275\u0275pureFunction1(10, _c0, ctx.remaining_count())), " ");
      }
    }, dependencies: [
      AnnounceDirective,
      DialogCloseDirective,
      DialogTitleDirective,
      SpinnerComponent,
      IconComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BulkMediaUploadModalComponent, [{
    type: Component,
    args: [{
      selector: "bulk-media-upload-modal",
      template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 appDialogTitle class="px-2 text-xl font-medium">
                {{ 'SIGNAGE_MANAGER.BULK_UPLOAD_TITLE' | translate }}
            </h2>
            @if (!uploading()) {
                <button
                    icon
                    type="button"
                    ripple
                    appDialogClose
                    [aria-label]="
                        'SIGNAGE_MANAGER.BULK_UPLOAD_CLOSE_ARIA' | translate
                    "
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        <div
            class="max-h-[65vh] w-[32rem] max-w-full space-y-2 overflow-auto px-4 pt-2 pb-4 max-md:h-auto max-md:w-auto max-md:flex-1"
        >
            @for (row of rows(); track row.id) {
                <div
                    class="border-base-300 flex w-full items-center space-x-2 rounded-sm border p-2"
                >
                    <icon class="text-base-content/60 shrink-0 text-2xl">
                        {{
                            row.item.media_type === 'video' ? 'movie' : 'image'
                        }}
                    </icon>
                    <div class="min-w-0 flex-1">
                        <div class="truncate">
                            {{ row.name }}
                        </div>
                        <div class="text-base-content/70 truncate text-xs">
                            @if (row.status === 'error') {
                                <span class="text-error">{{ row.error }}</span>
                            } @else {
                                {{ row.formatted_size }}
                            }
                        </div>
                        @if (row.status === 'uploading') {
                            <div
                                class="bg-base-300 mt-1 h-1 overflow-hidden rounded-full"
                            >
                                <div
                                    class="bg-primary h-full origin-left transition-transform duration-(--motion-base) ease-(--motion-ease)"
                                    [style.transform]="
                                        'scaleX(' + row.progress / 100 + ')'
                                    "
                                ></div>
                            </div>
                        }
                    </div>
                    @switch (row.status) {
                        @case ('uploading') {
                            <div class="flex shrink-0 items-center space-x-2">
                                <div class="font-mono text-xs">
                                    {{ row.progress }}%
                                </div>
                                <app-spinner diameter="24" />
                            </div>
                        }
                        @case ('done') {
                            <icon
                                class="text-success shrink-0 text-2xl"
                                label="Uploaded"
                            >
                                check_circle
                            </icon>
                        }
                        @case ('error') {
                            <icon class="text-error shrink-0 text-2xl">
                                error
                            </icon>
                        }
                        @default {
                            <button
                                icon
                                type="button"
                                ripple
                                class="shrink-0"
                                [disabled]="uploading()"
                                (click)="removeRow(row)"
                                [attr.aria-label]="
                                    'COMMON.REMOVE_ITEM'
                                        | translate: { item: row.name }
                                "
                            >
                                <icon>delete</icon>
                            </button>
                        }
                    }
                </div>
            }
        </div>
        <footer
            class="border-base-200 flex items-center justify-end space-x-2 border-t px-4 py-2"
        >
            @if (uploading()) {
                <div class="text-base-content/70 flex-1 text-sm" announce>
                    @if (stopping()) {
                        {{ 'SIGNAGE_MANAGER.BULK_UPLOAD_STOPPING' | translate }}
                    } @else {
                        {{
                            'SIGNAGE_MANAGER.BULK_UPLOAD_UPLOADING'
                                | translate
                                    : {
                                          current:
                                              done_count() + error_count() + 1,
                                          total: rows().length,
                                      }
                        }}
                    }
                </div>
                <button
                    btn
                    ripple
                    type="button"
                    class="inverse w-32"
                    [disabled]="stopping()"
                    (click)="stop()"
                >
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
            } @else {
                <button
                    btn
                    ripple
                    type="button"
                    class="inverse w-32"
                    appDialogClose
                >
                    {{
                        (done_count() || error_count()
                            ? 'COMMON.CLOSE'
                            : 'COMMON.CANCEL'
                        ) | translate
                    }}
                </button>
            }
            <button
                btn
                ripple
                type="button"
                class="min-w-32"
                [disabled]="uploading() || !remaining_count()"
                (click)="uploadAll()"
            >
                {{
                    (error_count()
                        ? 'SIGNAGE_MANAGER.BULK_UPLOAD_RETRY'
                        : 'SIGNAGE_MANAGER.BULK_UPLOAD_START'
                    ) | translate: { count: remaining_count() }
                }}
            </button>
        </footer>
    `,
      imports: [
        AnnounceDirective,
        DialogCloseDirective,
        DialogTitleDirective,
        SpinnerComponent,
        IconComponent,
        TranslatePipe
      ]
    }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BulkMediaUploadModalComponent, { className: "BulkMediaUploadModalComponent", filePath: "apps/signage-manager/src/app/shared/bulk-media-upload-modal.component.ts", lineNumber: 237 });
})();
export {
  BulkMediaUploadModalComponent
};
//# debugId=5d37afbc-760c-5b90-b82f-ec7e1dc84794
//# sourceMappingURL=bulk-media-upload-modal.component-6HC4TXKG.js.map
