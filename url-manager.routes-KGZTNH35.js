import {
  queryAllShortURLs
} from "./chunk-RF53Q5FT.js";
import {
  PrintableComponent
} from "./chunk-OISEOGW2.js";
import {
  confirmAction,
  errorText
} from "./chunk-6IVOONKJ.js";
import {
  SimpleTableComponent
} from "./chunk-M5XPWK6Z.js";
import "./chunk-IWX5XGHT.js";
import {
  ApplicationSidebarComponent,
  RichTextInputComponent
} from "./chunk-YOODAMSY.js";
import "./chunk-ORF5ZDNW.js";
import "./chunk-OTWNDFCU.js";
import {
  FullscreenModalShellComponent
} from "./chunk-HISNXUIN.js";
import "./chunk-4AHCTCWN.js";
import "./chunk-C4QPOJSI.js";
import "./chunk-YEYLWN5J.js";
import "./chunk-PGR533QM.js";
import "./chunk-KVDCZJ77.js";
import "./chunk-FD2HTFKT.js";
import "./chunk-ZZLSOKY2.js";
import "./chunk-543MXGDI.js";
import {
  SettingsToggleComponent
} from "./chunk-IO7E66OI.js";
import "./chunk-7RN33YFZ.js";
import "./chunk-PAJ7TQC5.js";
import "./chunk-FC7223TD.js";
import "./chunk-KWEZX3IX.js";
import "./chunk-MHJE5XIB.js";
import {
  CustomTooltipComponent
} from "./chunk-KIBJQKVA.js";
import "./chunk-NCMUNP7H.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-BXG735FL.js";
import "./chunk-GTFL6VP5.js";
import {
  DIALOG_DATA,
  Dialog,
  DialogRef
} from "./chunk-AZJ7RNJD.js";
import "./chunk-HB5IAXL2.js";
import "./chunk-DWCIQIE5.js";
import {
  FormFieldComponent
} from "./chunk-EHC7T2Y5.js";
import {
  FormField,
  form,
  required
} from "./chunk-GWEFG47A.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-MQYKH4JQ.js";
import "./chunk-23LY2HEJ.js";
import "./chunk-37WNYNPT.js";
import "./chunk-AJHVUJZU.js";
import "./chunk-DPQSMSAG.js";
import "./chunk-53EWZ2M4.js";
import "./chunk-TYYYMDJN.js";
import {
  TranslatePipe
} from "./chunk-BWI54VB4.js";
import {
  IconComponent
} from "./chunk-SLQ3T2H6.js";
import {
  SafePipe
} from "./chunk-QXI2NTUS.js";
import {
  AsyncHandler,
  deleteShortURL,
  getShortUrlQRCode,
  saveShortURL
} from "./chunk-ICDFTTFB.js";
import {
  getInvalidSignalFields,
  i18n
} from "./chunk-NWTPQOKH.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-ICWHD4I6.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-U2IFAY3G.js";
import {
  Component,
  Injectable,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction5,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-BKC3Q4R6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/url-management/url-modal.component.ts
var ShortUrlModalComponent = class _ShortUrlModalComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.model = signal(
      {
        id: this._data?.id || "",
        name: this._data?.name || "",
        description: this._data?.description || "",
        uri: this._data?.uri || "",
        enabled: this._data?.enabled ?? true
      },
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = form(this.model, (p) => {
      required(p.name);
      required(p.uri);
    });
  }
  async save() {
    this.form().markAsTouched();
    if (!this.form().valid()) {
      return notifyError(`Some form fields are invalid. [${getInvalidSignalFields(this.form, this.model).join(", ")}]`);
    }
    const data = this.model();
    this.loading.set(true);
    try {
      this._dialog_ref.close(await saveShortURL(data));
    } catch (e) {
      notifyError(`Error saving Short URL: ${errorText(e)}`);
    } finally {
      this.loading.set(false);
    }
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ShortUrlModalComponent_BaseFactory;
      return function ShortUrlModalComponent_Factory(__ngFactoryType__) {
        return (\u0275ShortUrlModalComponent_BaseFactory || (\u0275ShortUrlModalComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ShortUrlModalComponent)))(__ngFactoryType__ || _ShortUrlModalComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShortUrlModalComponent, selectors: [["short-url-modal"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 30, vars: 25, consts: [[3, "confirm", "heading", "loading"], [1, "flex", "flex-col"], ["for", "url-modal-name"], ["id", "url-modal-name", "placeholder", "Name", 3, "formField"], ["for", "url-modal-uri"], ["id", "url-modal-uri", 3, "placeholder", "formField"], ["for", "url-modal-description", "id", "url-modal-description-label"], ["role", "group", "aria-labelledby", "url-modal-description-label", "placeholder", "URL description...", 3, "formField"], [1, "item-center", "flex", "space-x-4", "py-4"], [1, "flex-1", 3, "label", "formField"], [1, "flex-1"]], template: function ShortUrlModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("confirm", function ShortUrlModalComponent_Template_fullscreen_modal_shell_confirm_0_listener() {
          return ctx.save();
        });
        \u0275\u0275elementStart(3, "form")(4, "div", 1)(5, "label", 2);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "app-form-field");
        \u0275\u0275element(11, "input", 3);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 1)(13, "label", 4);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275elementStart(16, "span");
        \u0275\u0275text(17, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "app-form-field");
        \u0275\u0275element(19, "input", 5);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "div", 1)(22, "label", 6);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275element(25, "rich-text-input", 7);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 8);
        \u0275\u0275element(27, "settings-toggle", 9);
        \u0275\u0275pipe(28, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275element(29, "div", 10);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 11, ctx.model().id ? "APP.CONCIERGE.URLS_EDIT" : "APP.CONCIERGE.URLS_ADD"))("loading", ctx.loading() ? \u0275\u0275pipeBind1(2, 13, "APP.CONCIERGE.URLS_SAVING") : "");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 15, "FORM.NAME"));
        \u0275\u0275advance(5);
        \u0275\u0275property("formField", ctx.form.name);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 17, "APP.CONCIERGE.URLS_URI"));
        \u0275\u0275advance(5);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(20, 19, "APP.CONCIERGE.URLS_URI"))("formField", ctx.form.uri);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 21, "COMMON.DESCRIPTION"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("formField", ctx.form.description);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275property("label", \u0275\u0275pipeBind1(28, 23, "COMMON.ENABLED"))("formField", ctx.form.enabled);
        \u0275\u0275control();
      }
    }, dependencies: [
      FullscreenModalShellComponent,
      SettingsToggleComponent,
      RichTextInputComponent,
      FormFieldComponent,
      FormField,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShortUrlModalComponent, [{
    type: Component,
    args: [{ selector: "short-url-modal", template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.URLS_EDIT'
                    : 'APP.CONCIERGE.URLS_ADD'
                ) | translate
            "
            (confirm)="save()"
            [loading]="
                loading() ? ('APP.CONCIERGE.URLS_SAVING' | translate) : ''
            "
        >
            <form>
                <div class="flex flex-col">
                    <label for="url-modal-name">
                        {{ 'FORM.NAME' | translate }}<span>*</span>
                    </label>
                    <app-form-field>
                        <input
                            id="url-modal-name"
                            placeholder="Name"
                            [formField]="form.name"
                        />
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="url-modal-uri">
                        {{ 'APP.CONCIERGE.URLS_URI' | translate }}<span>*</span>
                    </label>
                    <app-form-field>
                        <input
                            id="url-modal-uri"
                            [placeholder]="'APP.CONCIERGE.URLS_URI' | translate"
                            [formField]="form.uri"
                        />
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label
                        for="url-modal-description"
                        id="url-modal-description-label"
                    >
                        {{ 'COMMON.DESCRIPTION' | translate }}
                    </label>
                    <rich-text-input
                        role="group"
                        aria-labelledby="url-modal-description-label"
                        [formField]="form.description"
                        placeholder="URL description..."
                    ></rich-text-input>
                </div>
                <div class="item-center flex space-x-4 py-4">
                    <settings-toggle
                        class="flex-1"
                        [label]="'COMMON.ENABLED' | translate"
                        [formField]="form.enabled"
                    >
                    </settings-toggle>
                    <div class="flex-1"></div>
                </div>
                <!-- <div class="flex flex-col" *ngIf="form.controls.valid_from">
            <label for="url-modal-uri" >{{ 'APP.CONCIERGE.VALID_FROM' | translate }}</label>
            <a-date-field formControlName="valid_from"></a-date-field>
          </div>
          <div class="flex flex-col" *ngIf="form.controls.valid_to">
            <label for="url-modal-uri" >
              {{'COMMON.VALID_UNTIL' | translate}}<span>*</span>
            </label>
            <a-date-field
              formControlName="valid_until"
              [from]="form.value.valid_from"
            ></a-date-field>
          </div> -->
            </form>
        </fullscreen-modal-shell>
    `, imports: [
      FullscreenModalShellComponent,
      SettingsToggleComponent,
      RichTextInputComponent,
      FormFieldComponent,
      TranslatePipe,
      FormField
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShortUrlModalComponent, { className: "ShortUrlModalComponent", filePath: "apps/concierge/src/app/url-management/url-modal.component.ts", lineNumber: 109 });
})();

// apps/concierge/src/app/url-management/url-management.service.ts
var UrlManagementService = class _UrlManagementService extends AsyncHandler {
  constructor() {
    super();
    this._dialog = inject(Dialog);
    this._change = signal(
      0,
      ...ngDevMode ? [{ debugName: "_change" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.options = signal(
      {},
      ...ngDevMode ? [{ debugName: "options" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.url_list = signal(
      [],
      ...ngDevMode ? [{ debugName: "url_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.qr_codes = signal(
      {},
      ...ngDevMode ? [{ debugName: "qr_codes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._search = computed(
      () => this.options().search,
      ...ngDevMode ? [{ debugName: "_search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const search = this._search();
      this._change();
      this.timeout("load", () => this._load(search), 300);
    });
  }
  setFilters(options) {
    this.options.set(__spreadValues(__spreadValues({}, this.options()), options));
  }
  setSearchString(search) {
    this.options.set(__spreadProps(__spreadValues({}, this.options()), { search }));
  }
  editURL(url) {
    const ref = this._dialog.open(ShortUrlModalComponent, {
      data: url
    });
    ref.closed.subscribe(() => this._change.set(Date.now()));
  }
  async removeURL(url) {
    const removed = await confirmAction(this._dialog, {
      title: i18n("APP.CONCIERGE.URLS_REMOVE_TITLE"),
      content: i18n("APP.CONCIERGE.URLS_REMOVE_MSG", {
        name: url.name
      }),
      icon: { content: "delete_forever" },
      confirm_text: i18n("COMMON.REMOVE")
    }, {
      loading: i18n("APP.CONCIERGE.URLS_REMOVE_LOADING"),
      action: () => deleteShortURL(url.id),
      error: (e) => i18n("APP.CONCIERGE.URLS_REMOVE_ERROR", {
        error: errorText(e)
      })
    });
    if (!removed)
      return;
    notifySuccess(i18n("APP.CONCIERGE.URLS_REMOVE_SUCCESS"));
    this._change.set(Date.now());
  }
  async loadQrCode(item) {
    if (this.qr_codes()[item.id])
      return;
    const code = await getShortUrlQRCode(item.id);
    this.qr_codes.update((codes) => __spreadProps(__spreadValues({}, codes), {
      [item.id]: code
    }));
  }
  /** Load the list. A new load cancels the load in progress. */
  async _load(search) {
    this._load_controller?.abort();
    const controller = new AbortController();
    this._load_controller = controller;
    const list = await queryAllShortURLs({ q: search, limit: 200 }, { signal: controller.signal }).catch((e) => {
      if (controller.signal.aborted)
        return null;
      throw e;
    });
    if (!list)
      return;
    this.url_list.set(list);
    for (const item of list) {
      this.loadQrCode(item);
    }
  }
  static {
    this.\u0275fac = function UrlManagementService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UrlManagementService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UrlManagementService, factory: _UrlManagementService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UrlManagementService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// apps/concierge/src/app/url-management/url-list.component.ts
var _c0 = (a0) => ({ key: "name", name: a0, size: "minmax(10rem, 1.5fr)", sticky: "start" });
var _c1 = (a0, a1) => ({ key: "uri", name: a0, content: a1, size: "minmax(14rem, 2fr)", priority: 1 });
var _c2 = (a0) => ({ key: "user_name", name: a0, size: "minmax(8rem, 1fr)", priority: 3 });
var _c3 = (a0) => ({ key: "description", name: a0, size: "minmax(10rem, 2fr)", priority: 2 });
var _c4 = (a0) => ({ key: "actions", name: " ", content: a0, size: "5.5rem", sortable: false, sticky: "end" });
var _c5 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
function UrlListComponent_ng_template_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r1 = \u0275\u0275nextContext().data;
    \u0275\u0275property("href", data_r1, \u0275\u0275sanitizeUrl)("title", data_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", data_r1, " ");
  }
}
function UrlListComponent_ng_template_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8)(1, "span", 9);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 10);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"));
  }
}
function UrlListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, UrlListComponent_ng_template_7_Conditional_0_Template, 2, 3, "a", 7)(1, UrlListComponent_ng_template_7_Conditional_1_Template, 6, 3, "span", 8);
  }
  if (rf & 2) {
    const data_r1 = ctx.data;
    \u0275\u0275conditional(data_r1 ? 0 : 1);
  }
}
function UrlListComponent_ng_template_9_ng_template_5_ng_template_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 19);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "safe");
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext(3).row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("alt", \u0275\u0275pipeBind1(1, 2, "COMMON.QR_CODE"))("src", \u0275\u0275pipeBind2(2, 4, ctx_r3.qr_codes()[row_r3.id] || "", "resource"), \u0275\u0275sanitizeUrl);
  }
}
function UrlListComponent_ng_template_9_ng_template_5_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18);
    \u0275\u0275pipe(1, "safe");
    \u0275\u0275conditionalCreate(2, UrlListComponent_ng_template_9_ng_template_5_ng_template_2_Conditional_2_Template, 3, 7, "img", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext(2).row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("href", \u0275\u0275pipeBind2(1, 3, "/r/" + row_r3.id.split("-")[1], "url"), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.qr_codes()[row_r3.id] ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r3.name || row_r3.id, " ");
  }
}
function UrlListComponent_ng_template_9_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16);
    \u0275\u0275template(2, UrlListComponent_ng_template_9_ng_template_5_ng_template_2_Template, 5, 6, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 17);
    \u0275\u0275listener("click", function UrlListComponent_ng_template_9_ng_template_5_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.print());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const print_content_r6 = \u0275\u0275reference(3);
    \u0275\u0275advance();
    \u0275\u0275property("content", print_content_r6);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "APP.CONCIERGE.URLS_PRINT_QR"), " ");
  }
}
function UrlListComponent_ng_template_9_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "button", 22);
    \u0275\u0275listener("click", function UrlListComponent_ng_template_9_ng_template_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const row_r3 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.edit(row_r3));
    });
    \u0275\u0275elementStart(2, "div", 23)(3, "icon");
    \u0275\u0275text(4, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 22);
    \u0275\u0275listener("click", function UrlListComponent_ng_template_9_ng_template_11_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const row_r3 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.remove(row_r3));
    });
    \u0275\u0275elementStart(9, "div", 24)(10, "icon", 25);
    \u0275\u0275text(11, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 2, "APP.CONCIERGE.URLS_EDIT"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 4, "APP.CONCIERGE.URLS_REMOVE"));
  }
}
function UrlListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "button", 12);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function UrlListComponent_ng_template_9_Template_button_click_1_listener() {
      const row_r3 = \u0275\u0275restoreView(_r2).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.loadQrCode(row_r3));
    });
    \u0275\u0275elementStart(3, "icon", 13);
    \u0275\u0275text(4, "qr_code");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, UrlListComponent_ng_template_9_ng_template_5_Template, 7, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "button", 14);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementStart(9, "icon", 13);
    \u0275\u0275text(10, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, UrlListComponent_ng_template_9_ng_template_11_Template, 15, 6, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const qr_menu_r8 = \u0275\u0275reference(6);
    const menu_r9 = \u0275\u0275reference(12);
    \u0275\u0275advance();
    \u0275\u0275property("content", qr_menu_r8);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "COMMON.SHOW_QR_CODE"));
    \u0275\u0275advance(6);
    \u0275\u0275property("cdkMenuTriggerFor", menu_r9);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 6, "COMMON.MORE_OPTIONS"));
  }
}
var UrlListComponent = class _UrlListComponent {
  constructor() {
    this._manager = inject(UrlManagementService);
    this.features = this._manager.url_list;
    this.qr_codes = this._manager.qr_codes;
    this.edit = (region) => this._manager.editURL(region);
    this.remove = (region) => this._manager.removeURL(region);
    this.loadQrCode = (item) => this._manager.loadQrCode(item);
  }
  print() {
    window.print();
  }
  static {
    this.\u0275fac = function UrlListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UrlListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UrlListComponent, selectors: [["short-url-list"]], decls: 11, vars: 32, consts: [["url_template", ""], ["action_template", ""], ["qr_menu", ""], ["menu", ""], ["print_content", ""], [1, "absolute", "inset-0", "px-8"], [1, "pb-12", "text-sm", 3, "fill", "data", "empty_message", "columns", "sortable"], ["link", "", 1, "min-w-0", "truncate", "px-3", "font-mono", "text-xs", 3, "href", "title"], [1, "px-3", "opacity-50"], ["aria-hidden", "true"], [1, "sr-only"], ["row-actions", ""], ["icon", "", "default", "", "ripple", "", "customTooltip", "", 1, "text-[0.8rem]", 3, "click", "content"], [1, "text-[1.5em]"], ["icon", "", "default", "", "ripple", "", 1, "text-[0.8rem]", 3, "cdkMenuTriggerFor"], [1, "bg-base-100", "rounded-sm", "py-2", "shadow-sm"], ["printable", "", 1, "", 3, "content"], ["btn", "", "ripple", "", 1, "mx-4", "my-2", "w-[calc(100%-2rem)]", 3, "click"], ["target", "_blank", "ref", "noopener noreferrer", 1, "border-base-200", "bg-base-100", "mx-4", "my-2", "block", "rounded-lg", "border", "p-2", 3, "href"], [1, "mx-auto", "w-48", 3, "alt", "src"], [1, "bg-base-200", "mx-4", "mt-2", "w-[calc(100%-2rem)]", "rounded-sm", "p-2", "text-center", "font-mono", "text-sm"], ["cdkMenu", ""], ["cdkMenuItem", "", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "flex", "items-center", "space-x-2", "text-red-500"], [1, "text-error"]], template: function UrlListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 5);
        \u0275\u0275element(1, "simple-table", 6);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, UrlListComponent_ng_template_7_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(9, UrlListComponent_ng_template_9_Template, 13, 8, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const url_template_r10 = \u0275\u0275reference(8);
        const action_template_r11 = \u0275\u0275reference(10);
        \u0275\u0275advance();
        \u0275\u0275property("fill", true)("data", ctx.features())("empty_message", \u0275\u0275pipeBind1(2, 5, "APP.CONCIERGE.URLS_EMPTY"))("columns", \u0275\u0275pureFunction5(26, _c5, \u0275\u0275pureFunction1(15, _c0, \u0275\u0275pipeBind1(3, 7, "FORM.NAME")), \u0275\u0275pureFunction2(17, _c1, \u0275\u0275pipeBind1(4, 9, "APP.CONCIERGE.URLS_URI"), url_template_r10), \u0275\u0275pureFunction1(20, _c2, \u0275\u0275pipeBind1(5, 11, "APP.CONCIERGE.URLS_USER_NAME")), \u0275\u0275pureFunction1(22, _c3, \u0275\u0275pipeBind1(6, 13, "COMMON.DESCRIPTION")), \u0275\u0275pureFunction1(24, _c4, action_template_r11)))("sortable", true);
      }
    }, dependencies: [
      SimpleTableComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      IconComponent,
      CustomTooltipComponent,
      PrintableComponent,
      TranslatePipe,
      SafePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UrlListComponent, [{
    type: Component,
    args: [{ selector: "short-url-list", template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="absolute inset-0 px-8">
            <simple-table
                class="pb-12 text-sm"
                [fill]="true"
                [data]="features()"
                [empty_message]="'APP.CONCIERGE.URLS_EMPTY' | translate"
                [columns]="[
                    {
                        key: 'name',
                        name: 'FORM.NAME' | translate,
                        size: 'minmax(10rem, 1.5fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'uri',
                        name: 'APP.CONCIERGE.URLS_URI' | translate,
                        content: url_template,
                        size: 'minmax(14rem, 2fr)',
                        priority: 1,
                    },
                    {
                        key: 'user_name',
                        name: 'APP.CONCIERGE.URLS_USER_NAME' | translate,
                        size: 'minmax(8rem, 1fr)',
                        priority: 3,
                    },
                    {
                        key: 'description',
                        name: 'COMMON.DESCRIPTION' | translate,
                        size: 'minmax(10rem, 2fr)',
                        priority: 2,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: '5.5rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
            ></simple-table>
        </div>
        <ng-template #url_template let-data="data">
            @if (data) {
                <a
                    link
                    [href]="data"
                    [title]="data"
                    class="min-w-0 truncate px-3 font-mono text-xs"
                >
                    {{ data }}
                </a>
            } @else {
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            }
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    customTooltip
                    [content]="qr_menu"
                    [attr.aria-label]="'COMMON.SHOW_QR_CODE' | translate"
                    (click)="loadQrCode(row)"
                >
                    <icon class="text-[1.5em]">qr_code</icon>
                </button>
                <ng-template #qr_menu>
                    <div class="bg-base-100 rounded-sm py-2 shadow-sm">
                        <div class="" printable [content]="print_content">
                            <ng-template #print_content>
                                <a
                                    [href]="
                                        '/r/' + row.id.split('-')[1]
                                            | safe: 'url'
                                    "
                                    target="_blank"
                                    ref="noopener noreferrer"
                                    class="border-base-200 bg-base-100 mx-4 my-2 block rounded-lg border p-2"
                                >
                                    @if (qr_codes()[row.id]) {
                                        <img
                                            [alt]="'COMMON.QR_CODE' | translate"
                                            class="mx-auto w-48"
                                            [src]="
                                                qr_codes()[row.id] || ''
                                                    | safe: 'resource'
                                            "
                                        />
                                    }
                                </a>
                                <div
                                    class="bg-base-200 mx-4 mt-2 w-[calc(100%-2rem)] rounded-sm p-2 text-center font-mono text-sm"
                                >
                                    {{ row.name || row.id }}
                                </div>
                            </ng-template>
                        </div>
                        <button
                            btn
                            ripple
                            class="mx-4 my-2 w-[calc(100%-2rem)]"
                            (click)="print()"
                        >
                            {{ 'APP.CONCIERGE.URLS_PRINT_QR' | translate }}
                        </button>
                    </div>
                </ng-template>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon class="text-[1.5em]">more_vert</icon>
                </button>
                <ng-template #menu
                    ><div cdkMenu>
                        <button cdkMenuItem (click)="edit(row)">
                            <div class="flex items-center space-x-2">
                                <icon>edit</icon>
                                <span>{{
                                    'APP.CONCIERGE.URLS_EDIT' | translate
                                }}</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="remove(row)">
                            <div
                                class="flex items-center space-x-2 text-red-500"
                            >
                                <icon class="text-error">delete</icon>
                                <span>{{
                                    'APP.CONCIERGE.URLS_REMOVE' | translate
                                }}</span>
                            </div>
                        </button>
                    </div></ng-template
                >
            </div>
        </ng-template>
    `, imports: [
      SimpleTableComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      IconComponent,
      TranslatePipe,
      CustomTooltipComponent,
      SafePipe,
      PrintableComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UrlListComponent, { className: "UrlListComponent", filePath: "apps/concierge/src/app/url-management/url-list.component.ts", lineNumber: 185 });
})();

// apps/concierge/src/app/url-management/url-manager.component.ts
var UrlManagerComponent = class _UrlManagerComponent {
  constructor() {
    this._state = inject(UrlManagementService);
    this.search_term = signal(
      "",
      ...ngDevMode ? [{ debugName: "search_term" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.new = () => this._state.editURL();
  }
  updateSearch(value) {
    this._state.setSearchString(value);
  }
  static {
    this.\u0275fac = function UrlManagerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UrlManagerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UrlManagerComponent, selectors: [["", "app-short-url-manager", ""]], decls: 14, vars: 7, consts: [[1, "flex", "h-px", "flex-1", "print:hidden"], [1, "flex", "h-full", "w-1/2", "flex-1", "flex-col"], [1, "mb-2", "flex", "items-center", "justify-between", "px-8", "pt-4", "pb-2"], [1, "text-2xl", "font-medium"], ["btn", "", "ripple", "", "data-shortcut", "new", 3, "click"], [1, "flex", "justify-end", "px-8", "pb-4"], [1, "no-subscript"], ["data-shortcut", "search", "placeholder", "Search", 3, "ngModelChange", "ngModel"], [1, "relative", "block", "h-1/2", "w-full", "flex-1"]], template: function UrlManagerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-sidebar");
        \u0275\u0275elementStart(2, "main", 1)(3, "header", 2)(4, "h2", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "button", 4);
        \u0275\u0275listener("click", function UrlManagerComponent_Template_button_click_7_listener() {
          return ctx.new();
        });
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 5)(11, "app-form-field", 6)(12, "input", 7);
        \u0275\u0275twoWayListener("ngModelChange", function UrlManagerComponent_Template_input_ngModelChange_12_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.search_term, $event) || (ctx.search_term = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function UrlManagerComponent_Template_input_ngModelChange_12_listener($event) {
          return ctx.updateSearch($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275element(13, "short-url-list", 8);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 3, "APP.CONCIERGE.URLS_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "APP.CONCIERGE.URLS_ADD"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.search_term);
        \u0275\u0275control();
      }
    }, dependencies: [
      ApplicationSidebarComponent,
      FormFieldComponent,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      UrlListComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--%NS%base-100);\n}\nmain[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 50%;\n  height: 100%;\n}\n/*# sourceMappingURL=url-manager.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UrlManagerComponent, [{
    type: Component,
    args: [{ selector: "[app-short-url-manager]", template: `
        <div class="flex h-px flex-1 print:hidden">
            <app-sidebar></app-sidebar>
            <main class="flex h-full w-1/2 flex-1 flex-col">
                <header
                    class="mb-2 flex items-center justify-between px-8 pt-4 pb-2"
                >
                    <h2 class="text-2xl font-medium">
                        {{ 'APP.CONCIERGE.URLS_HEADER' | translate }}
                    </h2>
                    <button btn ripple data-shortcut="new" (click)="new()">
                        {{ 'APP.CONCIERGE.URLS_ADD' | translate }}
                    </button>
                </header>
                <div class="flex justify-end px-8 pb-4">
                    <app-form-field class="no-subscript">
                        <input
                            data-shortcut="search"
                            placeholder="Search"
                            [(ngModel)]="search_term"
                            (ngModelChange)="updateSearch($event)"
                        />
                    </app-form-field>
                </div>
                <short-url-list
                    class="relative block h-1/2 w-full flex-1"
                ></short-url-list>
            </main>
        </div>
    `, imports: [
      ApplicationSidebarComponent,
      FormFieldComponent,
      FormsModule,
      TranslatePipe,
      UrlListComponent
    ], styles: ["/* angular:styles/component:css;eaf073ba0fb44aa2f6709bd6d668704c74f64dcfb371feee05ed8ef33d09a72b;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/url-management/url-manager.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--base-100);\n}\nmain {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 50%;\n  height: 100%;\n}\n/*# sourceMappingURL=url-manager.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UrlManagerComponent, { className: "UrlManagerComponent", filePath: "apps/concierge/src/app/url-management/url-manager.component.ts", lineNumber: 67 });
})();

// apps/concierge/src/app/url-management/url-manager.routes.ts
var ROUTES = [
  { path: "", component: UrlManagerComponent, title: "URL Management" }
];
export {
  ROUTES
};
//# debugId=16f19fd2-fdc6-5d22-9d60-1422ad32f5c0
//# sourceMappingURL=url-manager.routes-KGZTNH35.js.map
