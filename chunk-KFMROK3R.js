import {
  WFHSettingsModalComponent
} from "./chunk-7OJZ5XRO.js";
import {
  FullscreenModalShellComponent
} from "./chunk-GOBBWGME.js";
import {
  parse
} from "./chunk-I2YCDCQ4.js";
import {
  UserAvatarComponent
} from "./chunk-QOZVT6DY.js";
import {
  SelectComponent
} from "./chunk-H7W4DLKJ.js";
import {
  AuthenticatedImageDirective
} from "./chunk-S2ZLETOE.js";
import {
  OptionComponent
} from "./chunk-SW247KAZ.js";
import {
  SpinnerComponent
} from "./chunk-XP4WECMJ.js";
import {
  CustomTooltipComponent,
  CustomTooltipData
} from "./chunk-J2AKW3SJ.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-3ATKTWTY.js";
import {
  SettingsToggleComponent
} from "./chunk-4VVAQISU.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-JJ7DN462.js";
import {
  TooltipDirective
} from "./chunk-JU3IDHGQ.js";
import {
  DIALOG_DATA,
  Dialog,
  DialogRef
} from "./chunk-NT2YJZTL.js";
import {
  OverlayContainer
} from "./chunk-JCMBSVZG.js";
import {
  marked
} from "./chunk-DWCIQIE5.js";
import {
  FormFieldComponent
} from "./chunk-Z6CCE3O7.js";
import {
  FormField,
  email,
  form,
  required
} from "./chunk-KXNR554X.js";
import {
  AnnounceDirective
} from "./chunk-BQ2FKTPH.js";
import {
  KeyboardShortcutsService
} from "./chunk-KLWL4UUC.js";
import {
  CdkTrapFocus
} from "./chunk-ZNCJ4HYY.js";
import {
  TranslatePipe
} from "./chunk-XFVD4JFR.js";
import {
  CheckboxControlValueAccessor,
  Clipboard,
  DefaultValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgModel,
  OrganisationService,
  RadioControlValueAccessor,
  RangeValueAccessor,
  UploadsService,
  hasNewVersion,
  provideValueAccessor
} from "./chunk-VCN242GK.js";
import {
  AsyncHandler,
  J,
  LocaleService,
  SettingsService,
  VERSION,
  addDays,
  ah,
  currentUser,
  current_user,
  errorMessage,
  et,
  firstTruthyValueFrom,
  format,
  i18n,
  isBefore,
  lo,
  randomString,
  reloadUserData,
  set,
  settingSignal,
  startOfDay,
  startOfMinute,
  themedLogo,
  unique,
  userSignal,
  user_group_names
} from "./chunk-3Q6MIQ2X.js";
import {
  IconComponent
} from "./chunk-N4PG4TT5.js";
import {
  notifyError,
  notifyInfo,
  notifySuccess
} from "./chunk-H3M56MJD.js";
import {
  RouterLink,
  RouterLinkActive,
  RouterModule
} from "./chunk-FWZSCTN4.js";
import {
  CommonModule,
  Component,
  DOCUMENT,
  DatePipe,
  DomSanitizer,
  ElementRef,
  HostListener,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  Output,
  Pipe,
  SecurityContext,
  ViewChild,
  booleanAttribute,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  output,
  resource,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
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
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-KJTKPT5M.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/changelog-modal.component.ts
function ChangelogModalComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("innerHTML", ctx_r0.changelog(), \u0275\u0275sanitizeHtml);
  }
}
function ChangelogModalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "icon", 3);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275text(4, "No changelog");
    \u0275\u0275elementEnd()();
  }
}
var ChangelogModalComponent = class _ChangelogModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.changelog = computed(
      () => marked(this._data.changelog || "", { async: false }),
      ...ngDevMode ? [{ debugName: "changelog" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function ChangelogModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChangelogModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChangelogModalComponent, selectors: [["changelog-modal"]], decls: 3, vars: 3, consts: [[3, "heading", "hide_confirm"], [1, "markdown", 3, "innerHTML"], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-2"], [1, "text-3xl"], [1, "text"]], template: function ChangelogModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
        \u0275\u0275conditionalCreate(1, ChangelogModalComponent_Conditional_1_Template, 1, 1, "div", 1)(2, ChangelogModalComponent_Conditional_2_Template, 5, 0, "div", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("heading", "Changelog")("hide_confirm", true);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.changelog() ? 1 : 2);
      }
    }, dependencies: [FullscreenModalShellComponent, IconComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangelogModalComponent, [{
    type: Component,
    args: [{ selector: "changelog-modal", template: `
        <fullscreen-modal-shell [heading]="'Changelog'" [hide_confirm]="true">
            @if (changelog()) {
                <div class="markdown" [innerHTML]="changelog()"></div>
            } @else {
                <div
                    class="flex flex-col items-center justify-center space-y-2"
                >
                    <icon class="text-3xl">close</icon>
                    <div class="text">No changelog</div>
                </div>
            }
        </fullscreen-modal-shell>
    `, imports: [FullscreenModalShellComponent, IconComponent] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChangelogModalComponent, { className: "ChangelogModalComponent", filePath: "libs/components/src/lib/changelog-modal.component.ts", lineNumber: 31 });
})();

// libs/components/src/lib/changelog.service.ts
var ChangelogService = class _ChangelogService {
  constructor() {
    this._document = inject(DOCUMENT);
    this._dialog = inject(Dialog);
    this._changelog = signal(
      null,
      ...ngDevMode ? [{ debugName: "_changelog" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.available = computed(
      () => this._changelog() !== null,
      ...ngDevMode ? [{ debugName: "available" }] : (
        /* istanbul ignore next */
        []
      )
    );
    void this._load();
  }
  view() {
    const changelog = this._changelog();
    if (changelog === null)
      return;
    this._dialog.open(ChangelogModalComponent, { data: { changelog } });
  }
  async _load() {
    try {
      const url = new URL("CHANGELOG.md", this._document.baseURI);
      const response = await fetch(url);
      if (!response.ok)
        return;
      this._changelog.set(await response.text());
    } catch {
    }
  }
  static {
    this.\u0275fac = function ChangelogService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChangelogService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ChangelogService, factory: _ChangelogService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangelogService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// libs/form-fields/src/lib/escape-html.ts
function escapeHtml(text) {
  return `${text ?? ""}`.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// libs/components/src/lib/controls/chip-list.component.ts
function ChipListComponent_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ChipListComponent_For_1_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const item_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.remove(item_r3));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.REMOVE") + " " + item_r3);
  }
}
function ChipListComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1)(1, "span", 3);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ChipListComponent_For_1_Conditional_3_Template, 4, 3, "button", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.is_disabled() ? 3 : -1);
  }
}
var ChipListComponent = class _ChipListComponent {
  constructor() {
    this._onChange = () => void 0;
    this._onTouched = () => void 0;
    this.value = model(
      [],
      ...ngDevMode ? [{ debugName: "value" }] : (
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
    this.inputId = input(
      null,
      ...ngDevMode ? [{ debugName: "inputId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.separators = input(
      ["Enter", ","],
      ...ngDevMode ? [{ debugName: "separators" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "disabled" } : (
      /* istanbul ignore next */
      {}
    )), { transform: booleanAttribute }));
    this.list = computed(
      () => this.value() || [],
      ...ngDevMode ? [{ debugName: "list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._form_disabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "_form_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_disabled = computed(
      () => this.disabled() || this._form_disabled(),
      ...ngDevMode ? [{ debugName: "is_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  onKeydown(event, element) {
    if (this.separators().includes(event.key)) {
      if (!element.value.trim())
        return;
      event.preventDefault();
      this.addText(element);
    } else if (event.key === "Backspace" && !element.value) {
      if (event.repeat)
        return;
      const items = this.list();
      if (items.length)
        this.remove(items[items.length - 1]);
    }
  }
  /** Add the text of the input as an item and clear the input */
  addText(element) {
    this._onTouched();
    const item = element.value.trim();
    if (!item)
      return;
    if (!this.list().includes(item))
      this._set([...this.list(), item]);
    element.value = "";
  }
  remove(item) {
    this._set(this.list().filter((existing) => existing !== item));
  }
  writeValue(value) {
    this.value.set(value || []);
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  setDisabledState(disabled) {
    this._form_disabled.set(disabled);
  }
  _set(value) {
    this.value.set(value);
    this._onChange(value);
  }
  static {
    this.\u0275fac = function ChipListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChipListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChipListComponent, selectors: [["app-chip-list"]], hostAttrs: ["role", "list"], inputs: { value: [1, "value"], placeholder: [1, "placeholder"], inputId: [1, "inputId"], separators: [1, "separators"], disabled: [1, "disabled"] }, outputs: { value: "valueChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _ChipListComponent),
        multi: true
      }
    ])], decls: 4, vars: 3, consts: [["text_input", ""], ["role", "listitem", 1, "chip"], [1, "chip-input", 3, "keydown", "blur", "id", "placeholder", "disabled"], [1, "chip-text"], ["type", "button", 1, "chip-action"], ["type", "button", 1, "chip-action", 3, "click"]], template: function ChipListComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275repeaterCreate(0, ChipListComponent_For_1_Template, 4, 2, "span", 1, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementStart(2, "input", 2, 0);
        \u0275\u0275listener("keydown", function ChipListComponent_Template_input_keydown_2_listener($event) {
          \u0275\u0275restoreView(_r1);
          const text_input_r5 = \u0275\u0275reference(3);
          return \u0275\u0275resetView(ctx.onKeydown($event, text_input_r5));
        })("blur", function ChipListComponent_Template_input_blur_2_listener() {
          \u0275\u0275restoreView(_r1);
          const text_input_r5 = \u0275\u0275reference(3);
          return \u0275\u0275resetView(ctx.addText(text_input_r5));
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275repeater(ctx.list());
        \u0275\u0275advance(2);
        \u0275\u0275property("id", ctx.inputId())("placeholder", ctx.placeholder())("disabled", ctx.is_disabled());
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChipListComponent, [{
    type: Component,
    args: [{
      selector: "app-chip-list",
      template: `
        @for (item of list(); track item) {
            <span class="chip" role="listitem">
                <span class="chip-text">{{ item }}</span>
                @if (!is_disabled()) {
                    <button
                        type="button"
                        class="chip-action"
                        [attr.aria-label]="
                            ('COMMON.REMOVE' | translate) + ' ' + item
                        "
                        (click)="remove(item)"
                    >
                        <icon>cancel</icon>
                    </button>
                }
            </span>
        }
        <input
            #text_input
            class="chip-input"
            [id]="inputId()"
            [placeholder]="placeholder()"
            [disabled]="is_disabled()"
            (keydown)="onKeydown($event, text_input)"
            (blur)="addText(text_input)"
        />
    `,
      imports: [IconComponent, TranslatePipe],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => ChipListComponent),
          multi: true
        }
      ],
      host: { role: "list" }
    }]
  }], null, { value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: Output, args: ["valueChange"] }], placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], inputId: [{ type: Input, args: [{ isSignal: true, alias: "inputId", required: false }] }], separators: [{ type: Input, args: [{ isSignal: true, alias: "separators", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChipListComponent, { className: "ChipListComponent", filePath: "libs/components/src/lib/controls/chip-list.component.ts", lineNumber: 61 });
})();

// libs/components/src/lib/image-viewer.component.ts
var ImageViewerComponent = class _ImageViewerComponent {
  constructor() {
    this.url = inject(DIALOG_DATA);
  }
  static {
    this.\u0275fac = function ImageViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ImageViewerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ImageViewerComponent, selectors: [["image-viewer"]], decls: 6, vars: 4, consts: [[1, "bg-base-200", "h-screen", "w-screen"], ["auth", "", "alt", "", 1, "h-full", "w-full", "object-contain", "object-center", 3, "source"], ["icon", "", "ripple", "", "appDialogClose", "", 1, "bg-base-100", "absolute", "top-1", "right-1"]], template: function ImageViewerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "img", 1);
        \u0275\u0275elementStart(2, "button", 2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementStart(4, "icon");
        \u0275\u0275text(5, "close");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("source", ctx.url);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 2, "COMMON.CLOSE"));
      }
    }, dependencies: [
      IconComponent,
      AuthenticatedImageDirective,
      DialogCloseDirective,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ImageViewerComponent, [{
    type: Component,
    args: [{ selector: "image-viewer", template: `
        <div class="bg-base-200 h-screen w-screen">
            <img
                auth
                alt=""
                class="h-full w-full object-contain object-center"
                [source]="url"
            />
            <button
                class="bg-base-100 absolute top-1 right-1"
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </div>
    `, imports: [
      IconComponent,
      AuthenticatedImageDirective,
      DialogCloseDirective,
      TranslatePipe
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ImageViewerComponent, { className: "ImageViewerComponent", filePath: "libs/components/src/lib/image-viewer.component.ts", lineNumber: 37 });
})();

// libs/form-fields/src/lib/file-checks.ts
function matchesAccept(file, accept = "") {
  const rules = accept.split(",").map((rule) => rule.trim().toLowerCase()).filter((rule) => !!rule);
  if (!rules.length)
    return true;
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return rules.some((rule) => rule.startsWith(".") ? name.endsWith(rule) : rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule);
}
function checkFile(file, { accept, max_size }) {
  if (!matchesAccept(file, accept)) {
    notifyError(i18n("FORM.FILE_TYPE_NOT_ALLOWED", { name: file.name }));
    return false;
  }
  if (max_size > 0 && file.size > max_size) {
    const size = `${Math.round(max_size / 1024 / 1024 * 10) / 10} MB`;
    notifyError(i18n("FORM.FILE_TOO_LARGE", { name: file.name, size }));
    return false;
  }
  return true;
}

// libs/form-fields/src/lib/watch-upload.ts
function watchUpload(uploads, file, injector, on_change) {
  const upload = uploads.uploadFileWithProgress(file);
  const watcher = effect(() => {
    const value = upload();
    if (!value)
      return;
    const details = value instanceof Error ? {
      id: "",
      name: file.name,
      progress: 0,
      link: "",
      formatted_size: "",
      size: file.size,
      upload: null,
      error: value.message || "Upload failed"
    } : value;
    untracked(() => on_change(details));
    if (details.error || details.progress >= 100)
      watcher.destroy();
  }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "watcher" } : (
    /* istanbul ignore next */
    {}
  )), { injector }));
}

// libs/form-fields/src/lib/image-list-field.component.ts
var _c0 = ["image_list"];
var _c1 = ["file_input"];
var _forTrack0 = ($index, $item) => $item.key;
function ImageListFieldComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "img", 14);
    \u0275\u0275elementStart(2, "div", 15);
    \u0275\u0275element(3, "div", 16);
    \u0275\u0275elementStart(4, "div", 17)(5, "button", 18);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_For_11_Template_button_click_5_listener() {
      const url_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.copyLink(url_r2));
    });
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 18);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_For_11_Template_button_click_9_listener() {
      const url_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewImage(url_r2));
    });
    \u0275\u0275elementStart(11, "icon");
    \u0275\u0275text(12, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 19);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_For_11_Template_button_click_13_listener() {
      const url_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeImage(url_r2));
    });
    \u0275\u0275elementStart(15, "icon");
    \u0275\u0275text(16, "close");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const url_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("transform", "translate(-" + ctx_r2.offset() + "00%)");
    \u0275\u0275advance();
    \u0275\u0275property("source", url_r2);
    \u0275\u0275advance(4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 7, "COMMON.COPY_LINK"));
    \u0275\u0275advance(4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 9, "COMMON.VIEW"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.disabled());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 11, "COMMON.REMOVE"));
  }
}
function ImageListFieldComponent_For_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 21);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", item_r5.progress)("diameter", 64);
  }
}
function ImageListFieldComponent_For_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 22);
    \u0275\u0275text(1, "warning");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("label", item_r5.error);
  }
}
function ImageListFieldComponent_For_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "icon", 24);
    \u0275\u0275text(2, "refresh");
    \u0275\u0275elementEnd()();
  }
}
function ImageListFieldComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275listener("click", function ImageListFieldComponent_For_13_Template_div_click_0_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.retryUpload(item_r5));
    });
    \u0275\u0275conditionalCreate(1, ImageListFieldComponent_For_13_Conditional_1_Template, 1, 2, "app-spinner", 21);
    \u0275\u0275conditionalCreate(2, ImageListFieldComponent_For_13_Conditional_2_Template, 2, 1, "icon", 22);
    \u0275\u0275conditionalCreate(3, ImageListFieldComponent_For_13_Conditional_3_Template, 3, 0, "div", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("transform", "translate(-" + ctx_r2.offset() + "00%)");
    \u0275\u0275property("appTooltip", item_r5.error);
    \u0275\u0275advance();
    \u0275\u0275conditional(!item_r5.error ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.error ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.error ? 3 : -1);
  }
}
function ImageListFieldComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousOffset());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.offset() === 0);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.PREVIOUS"));
  }
}
function ImageListFieldComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ImageListFieldComponent_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextOffset());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.offset() >= ctx_r2.length() - ctx_r2.view_space());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.NEXT"));
  }
}
var ImageListFieldComponent = class _ImageListFieldComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._clipboard = inject(Clipboard);
    this._uploads = inject(UploadsService);
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
    this.list = signal(
      [],
      ...ngDevMode ? [{ debugName: "list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploads = signal(
      [],
      ...ngDevMode ? [{ debugName: "uploads" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.offset = signal(
      0,
      ...ngDevMode ? [{ debugName: "offset" }] : (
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
    this.max_size = input(
      0,
      ...ngDevMode ? [{ debugName: "max_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.dragging = signal(
      false,
      ...ngDevMode ? [{ debugName: "dragging" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.view_space = signal(
      0,
      ...ngDevMode ? [{ debugName: "view_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.length = computed(
      () => this.list().length + this.uploads().length + 1,
      ...ngDevMode ? [{ debugName: "length" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._list_el = viewChild(
      "image_list",
      ...ngDevMode ? [{ debugName: "_list_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._file_input = viewChild(
      "file_input",
      ...ngDevMode ? [{ debugName: "_file_input" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.registerOnChange = (fn) => this._onChange = fn;
    this.registerOnTouched = (fn) => this._onTouch = fn;
    this.setDisabledState = (s) => this.disabled.set(s);
  }
  ngAfterViewInit() {
    this.updateViewSpace();
  }
  updateViewSpace() {
    this.timeout("init_view_space", () => {
      const box = this._list_el()?.nativeElement?.getBoundingClientRect();
      if (!box)
        return;
      this.view_space.set(Math.floor(box.width / 152));
    }, 100);
  }
  copyLink(url) {
    this._clipboard.copy(url);
    notifyInfo(i18n("COMMON.LINK_COPIED"));
  }
  viewImage(url) {
    this._dialog.open(ImageViewerComponent, { data: url });
  }
  removeImage(url) {
    this.setValue(this.list().filter((_) => _ !== url));
  }
  addImageUrl(url) {
    this.setValue(unique([...this.list(), url]));
  }
  /**
   * Upload a failed file again. The upload service stops tracking an upload
   * after it fails, so this starts a new upload in place of a resume.
   */
  retryUpload(item) {
    if (this.disabled() || !item.error)
      return;
    this._removeUpload(item.key);
    this._uploadFile(item.file);
  }
  previousOffset() {
    this.offset.update((value) => value - 1);
  }
  nextOffset() {
    this.offset.update((value) => value + 1);
  }
  uploadImages(event) {
    const element = event.target;
    if (!element?.files?.length)
      return;
    const limits = { accept: "image/*", max_size: this.max_size() };
    for (let i = 0; i < element.files.length; i++) {
      if (checkFile(element.files[i], limits))
        this._uploadFile(element.files[i]);
    }
    const input2 = this._file_input()?.nativeElement;
    if (input2)
      input2.value = "";
  }
  setValue(value) {
    const list = value || [];
    this.list.set(list);
    if (this._onChange)
      this._onChange(list);
  }
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.list.set(value || []);
  }
  /** Start an upload and show its progress until it completes or fails */
  _uploadFile(file) {
    const key = randomString(8);
    this.uploads.update((list) => [...list, { key, file, progress: 0 }]);
    watchUpload(this._uploads, file, this._injector, (details) => {
      if (details.error) {
        notifyError(i18n("FORM.UPLOAD_FAILED", {
          name: file.name,
          error: details.error
        }));
      } else if (details.progress >= 100) {
        this._removeUpload(key);
        this.addImageUrl(details.link);
        return;
      }
      this.uploads.update((list) => list.map((item) => item.key === key ? __spreadProps(__spreadValues({}, item), {
        progress: details.progress,
        error: details.error
      }) : item));
    });
  }
  _removeUpload(key) {
    this.uploads.update((list) => list.filter((_) => _.key !== key));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ImageListFieldComponent_BaseFactory;
      return function ImageListFieldComponent_Factory(__ngFactoryType__) {
        return (\u0275ImageListFieldComponent_BaseFactory || (\u0275ImageListFieldComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ImageListFieldComponent)))(__ngFactoryType__ || _ImageListFieldComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ImageListFieldComponent, selectors: [["image-list-field"]], viewQuery: function ImageListFieldComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._list_el, _c0, 5)(ctx._file_input, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { max_size: [1, "max_size"] }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _ImageListFieldComponent)]), \u0275\u0275InheritDefinitionFeature], decls: 20, vars: 20, consts: [["image_list", ""], ["file_input", ""], ["images", "", 1, "relative", "mb-2", "flex", "w-full", "items-center", "space-x-2", "overflow-hidden", "py-2", 3, "resize"], ["image", "", 1, "border-base-200", "hover:border-base-300", "hover:bg-base-200", "relative", "flex", "h-32", "w-36", "shrink-0", "cursor-pointer", "flex-col", "items-center", "justify-center", "rounded-xl", "border-2", "border-dashed"], [1, "text-4xl", "opacity-60"], [1, "px-4", "text-center", "opacity-60"], ["type", "file", "accept", "image/*", "multiple", "", 1, "absolute", "inset-0", "h-32", "w-32", "cursor-pointer", "opacity-0", 3, "dragenter", "dragleave", "drop", "change", "disabled"], ["image", "", 1, "bg-base-200", "relative", "h-32", "w-36", "shrink-0", "overflow-hidden", "rounded-sm", "bg-cover", "bg-center", 3, "transform"], ["upload", "", 1, "border-base-content/10", "bg-base-200", "flex", "h-32", "w-36", "shrink-0", "items-center", "justify-center", "rounded-sm", "border", "bg-cover", "bg-center", 3, "transform", "appTooltip"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "left-0", "-translate-y-1/2", "transform", 3, "disabled"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "right-0", "-translate-y-1/2", "transform", 3, "disabled"], [1, "w-full"], [3, "valueChange", "placeholder", "disabled", "value"], ["image", "", 1, "bg-base-200", "relative", "h-32", "w-36", "shrink-0", "overflow-hidden", "rounded-sm", "bg-cover", "bg-center"], ["auth", "", "alt", "", 1, "pointer-events-none", "absolute", "top-1/2", "left-1/2", "z-10", "-translate-x-1/2", "-translate-y-1/2", "object-contain", 3, "source"], ["overlay", "", 1, "text-base-100", "absolute", "inset-0", "z-20"], ["bg", "", 1, "absolute", "inset-0", "bg-black", "opacity-0"], ["actions", "", 1, "absolute", "top-0", "right-0", "left-0", "flex", "items-center", "justify-center", "space-x-2", "opacity-0"], ["icon", "", 3, "click"], ["icon", "", "type", "button", 3, "click", "disabled"], ["upload", "", 1, "border-base-content/10", "bg-base-200", "flex", "h-32", "w-36", "shrink-0", "items-center", "justify-center", "rounded-sm", "border", "bg-cover", "bg-center", 3, "click", "appTooltip"], [3, "value", "diameter"], [1, "text-error", "text-6xl", 3, "label"], ["overlay", "", 1, "text-base-100", "hover:bg-base-content/50", "absolute", "inset-0", "flex", "items-center", "justify-center"], [1, "text-3xl", "opacity-0"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "left-0", "-translate-y-1/2", "transform", 3, "click", "disabled"], ["icon", "", "ripple", "", 1, "bg-base-100", "absolute", "top-1/2", "right-0", "-translate-y-1/2", "transform", 3, "click", "disabled"]], template: function ImageListFieldComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275listener("resize", function ImageListFieldComponent_Template_div_resize_0_listener() {
          return ctx.updateViewSpace();
        }, \u0275\u0275resolveWindow);
        \u0275\u0275elementStart(2, "div", 3)(3, "icon", 4);
        \u0275\u0275text(4, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 5);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "input", 6, 1);
        \u0275\u0275listener("dragenter", function ImageListFieldComponent_Template_input_dragenter_8_listener() {
          return ctx.dragging.set(true);
        })("dragleave", function ImageListFieldComponent_Template_input_dragleave_8_listener() {
          return ctx.dragging.set(false);
        })("drop", function ImageListFieldComponent_Template_input_drop_8_listener() {
          return ctx.dragging.set(false);
        })("change", function ImageListFieldComponent_Template_input_change_8_listener($event) {
          return ctx.uploadImages($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275repeaterCreate(10, ImageListFieldComponent_For_11_Template, 17, 13, "div", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275repeaterCreate(12, ImageListFieldComponent_For_13_Template, 4, 6, "div", 8, _forTrack0);
        \u0275\u0275conditionalCreate(14, ImageListFieldComponent_Conditional_14_Template, 4, 4, "button", 9);
        \u0275\u0275conditionalCreate(15, ImageListFieldComponent_Conditional_15_Template, 4, 4, "button", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "app-form-field", 11)(17, "app-chip-list", 12);
        \u0275\u0275pipe(18, "translate");
        \u0275\u0275pipe(19, "translate");
        \u0275\u0275listener("valueChange", function ImageListFieldComponent_Template_app_chip_list_valueChange_17_listener($event) {
          return ctx.setValue([...$event]);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("transform", "translate(-" + ctx.offset() + "00%)");
        \u0275\u0275classProp("border-primary", ctx.dragging())("bg-base-200", ctx.dragging());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 14, "COMMON.IMAGE_UPLOADS"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.disabled());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.list());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.uploads());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.length() > ctx.view_space() ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.length() > ctx.view_space() ? 15 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(18, 16, "COMMON.IMAGE_ADD_URL"))("disabled", ctx.disabled())("value", ctx.list());
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 18, "COMMON.IMAGES"));
      }
    }, dependencies: [
      FormFieldComponent,
      ChipListComponent,
      SpinnerComponent,
      TooltipDirective,
      IconComponent,
      AuthenticatedImageDirective,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  width: 100%;\n}\n[overlay][_ngcontent-%COMP%] {\n  transition: background 200ms;\n}\n[image][_ngcontent-%COMP%]:hover   [actions][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]:focus-within   [actions][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]:hover    > icon[_ngcontent-%COMP%] {\n  opacity: 1 !important;\n}\n[image][_ngcontent-%COMP%]:hover   [bg][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]:focus-within   [bg][_ngcontent-%COMP%] {\n  opacity: 0.4 !important;\n}\n[actions][_ngcontent-%COMP%], \n[image][_ngcontent-%COMP%]    > icon[_ngcontent-%COMP%] {\n  transition: opacity 200ms;\n}\n[image][_ngcontent-%COMP%] {\n  transition: transform 200ms;\n}\n/*# sourceMappingURL=image-list-field.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ImageListFieldComponent, [{
    type: Component,
    args: [{ selector: "image-list-field", template: `
        <div
            images
            #image_list
            class="relative mb-2 flex w-full items-center space-x-2 overflow-hidden py-2"
            (window:resize)="updateViewSpace()"
        >
            <div
                image
                class="border-base-200 hover:border-base-300 hover:bg-base-200 relative flex h-32 w-36 shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed"
                [class.border-primary]="dragging()"
                [class.bg-base-200]="dragging()"
                [style.transform]="'translate(-' + offset() + '00%)'"
            >
                <icon class="text-4xl opacity-60">add</icon>
                <p class="px-4 text-center opacity-60">
                    {{ 'COMMON.IMAGE_UPLOADS' | translate }}
                </p>
                <input
                    #file_input
                    type="file"
                    accept="image/*"
                    (dragenter)="dragging.set(true)"
                    (dragleave)="dragging.set(false)"
                    (drop)="dragging.set(false)"
                    multiple
                    class="absolute inset-0 h-32 w-32 cursor-pointer opacity-0"
                    [disabled]="disabled()"
                    (change)="uploadImages($event)"
                />
            </div>
            @for (url of list(); track url; let i = $index) {
                <div
                    image
                    class="bg-base-200 relative h-32 w-36 shrink-0 overflow-hidden rounded-sm bg-cover bg-center"
                    [style.transform]="'translate(-' + offset() + '00%)'"
                >
                    <img
                        auth
                        alt=""
                        [source]="url"
                        class="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 object-contain"
                    />
                    <div overlay class="text-base-100 absolute inset-0 z-20">
                        <div
                            bg
                            class="absolute inset-0 bg-black opacity-0"
                        ></div>
                        <div
                            actions
                            class="absolute top-0 right-0 left-0 flex items-center justify-center space-x-2 opacity-0"
                        >
                            <button
                                icon
                                (click)="copyLink(url)"
                                [attr.aria-label]="
                                    'COMMON.COPY_LINK' | translate
                                "
                            >
                                <icon>link</icon>
                            </button>
                            <button
                                icon
                                (click)="viewImage(url)"
                                [attr.aria-label]="'COMMON.VIEW' | translate"
                            >
                                <icon>visibility</icon>
                            </button>
                            <button
                                icon
                                type="button"
                                [disabled]="disabled()"
                                (click)="removeImage(url)"
                                [attr.aria-label]="'COMMON.REMOVE' | translate"
                            >
                                <icon>close</icon>
                            </button>
                        </div>
                    </div>
                </div>
            }
            @for (item of uploads(); track item.key) {
                <div
                    upload
                    class="border-base-content/10 bg-base-200 flex h-32 w-36 shrink-0 items-center justify-center rounded-sm border bg-cover bg-center"
                    [style.transform]="'translate(-' + offset() + '00%)'"
                    [appTooltip]="item.error"
                    (click)="retryUpload(item)"
                >
                    @if (!item.error) {
                        <app-spinner
                            [value]="item.progress"
                            [diameter]="64"
                        ></app-spinner>
                    }
                    @if (item.error) {
                        <icon class="text-error text-6xl" [label]="item.error"
                            >warning</icon
                        >
                    }
                    @if (item.error) {
                        <div
                            overlay
                            class="text-base-100 hover:bg-base-content/50 absolute inset-0 flex items-center justify-center"
                        >
                            <icon class="text-3xl opacity-0">refresh</icon>
                        </div>
                    }
                </div>
            }
            @if (length() > view_space()) {
                <button
                    icon
                    ripple
                    [disabled]="offset() === 0"
                    class="bg-base-100 absolute top-1/2 left-0 -translate-y-1/2 transform"
                    (click)="previousOffset()"
                    [attr.aria-label]="'COMMON.PREVIOUS' | translate"
                >
                    <icon>chevron_left</icon>
                </button>
            }
            @if (length() > view_space()) {
                <button
                    icon
                    ripple
                    [disabled]="offset() >= length() - view_space()"
                    class="bg-base-100 absolute top-1/2 right-0 -translate-y-1/2 transform"
                    (click)="nextOffset()"
                    [attr.aria-label]="'COMMON.NEXT' | translate"
                >
                    <icon>chevron_right</icon>
                </button>
            }
        </div>
        <app-form-field class="w-full">
            <app-chip-list
                [attr.aria-label]="'COMMON.IMAGES' | translate"
                [placeholder]="'COMMON.IMAGE_ADD_URL' | translate"
                [disabled]="disabled()"
                [value]="list()"
                (valueChange)="setValue([...$event])"
            />
        </app-form-field>
    `, providers: [provideValueAccessor(() => ImageListFieldComponent)], imports: [
      FormFieldComponent,
      ChipListComponent,
      SpinnerComponent,
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      AuthenticatedImageDirective
    ], styles: ["/* angular:styles/component:css;cb7bd11156081758b8cc251ecd282740ff7855108866254d55cbf4ed7c590e27;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/image-list-field.component.ts */\n:host {\n  width: 100%;\n}\n[overlay] {\n  transition: background 200ms;\n}\n[image]:hover [actions],\n[image]:focus-within [actions],\n[image]:hover > icon {\n  opacity: 1 !important;\n}\n[image]:hover [bg],\n[image]:focus-within [bg] {\n  opacity: 0.4 !important;\n}\n[actions],\n[image] > icon {\n  transition: opacity 200ms;\n}\n[image] {\n  transition: transform 200ms;\n}\n/*# sourceMappingURL=image-list-field.component.css.map */\n"] }]
  }], null, { max_size: [{ type: Input, args: [{ isSignal: true, alias: "max_size", required: false }] }], _list_el: [{ type: ViewChild, args: ["image_list", { isSignal: true }] }], _file_input: [{ type: ViewChild, args: ["file_input", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ImageListFieldComponent, { className: "ImageListFieldComponent", filePath: "libs/form-fields/src/lib/image-list-field.component.ts", lineNumber: 237 });
})();

// libs/form-fields/src/lib/rich-text-input.component.ts
var _c02 = ["editor"];
function RichTextInputComponent_Conditional_2_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Conditional_55_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.insertImage());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "image");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 20);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Conditional_55_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.insertAttachment());
    });
    \u0275\u0275elementStart(6, "icon");
    \u0275\u0275text(7, "attachment");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.INSERT_IMAGE"));
    \u0275\u0275advance(4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 4, "COMMON.ATTACH_FILE"));
  }
}
function RichTextInputComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "select", 5);
    \u0275\u0275listener("change", function RichTextInputComponent_Conditional_2_Template_select_change_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFontFace($event));
    });
    \u0275\u0275elementStart(2, "option", 6);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "option", 7);
    \u0275\u0275text(6, "Arial");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "option", 8);
    \u0275\u0275text(8, "Helvetica");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "option", 9);
    \u0275\u0275text(10, "Georgia");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "option", 10);
    \u0275\u0275text(12, "Times New Roman");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "select", 11);
    \u0275\u0275listener("change", function RichTextInputComponent_Conditional_2_Template_select_change_13_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFontSize($event));
    });
    \u0275\u0275elementStart(14, "option", 12);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 13);
    \u0275\u0275text(18, "12");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 14);
    \u0275\u0275text(20, "14");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 15);
    \u0275\u0275text(22, "16");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 16);
    \u0275\u0275text(24, "18");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "option", 17);
    \u0275\u0275text(26, "24");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "option", 18);
    \u0275\u0275text(28, "32");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "option", 19);
    \u0275\u0275text(30, "48");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 20);
    \u0275\u0275pipe(32, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleBold());
    });
    \u0275\u0275elementStart(33, "icon");
    \u0275\u0275text(34, "format_bold");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "button", 20);
    \u0275\u0275pipe(36, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleItalic());
    });
    \u0275\u0275elementStart(37, "icon");
    \u0275\u0275text(38, "format_italic");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "button", 20);
    \u0275\u0275pipe(40, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleUnderline());
    });
    \u0275\u0275elementStart(41, "icon");
    \u0275\u0275text(42, "format_underlined");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 20);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.makeUnorderedList());
    });
    \u0275\u0275elementStart(45, "icon");
    \u0275\u0275text(46, "format_list_bulleted");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 20);
    \u0275\u0275pipe(48, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.makeOrderedList());
    });
    \u0275\u0275elementStart(49, "icon");
    \u0275\u0275text(50, "format_list_numbered");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "button", 20);
    \u0275\u0275pipe(52, "translate");
    \u0275\u0275listener("click", function RichTextInputComponent_Conditional_2_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.insertLink());
    });
    \u0275\u0275elementStart(53, "icon");
    \u0275\u0275text(54, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(55, RichTextInputComponent_Conditional_2_Conditional_55_Template, 8, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 39, "FORM.FONT"), " ");
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 41, "FORM.FONT_SIZE"), " ");
    \u0275\u0275advance(16);
    \u0275\u0275classProp("border-info", ctx_r1.toolbar_state().bold)("text-info", ctx_r1.toolbar_state().bold);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(32, 43, "COMMON.BOLD"))("aria-pressed", !!ctx_r1.toolbar_state().bold);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("border-info", ctx_r1.toolbar_state().italic)("text-info", ctx_r1.toolbar_state().italic);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(36, 45, "COMMON.ITALIC"))("aria-pressed", !!ctx_r1.toolbar_state().italic);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("border-info", ctx_r1.toolbar_state().underline)("text-info", ctx_r1.toolbar_state().underline);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(40, 47, "COMMON.UNDERLINE"))("aria-pressed", !!ctx_r1.toolbar_state().underline);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("border-info", ctx_r1.toolbar_state().unordered_list)("text-info", ctx_r1.toolbar_state().unordered_list);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(44, 49, "COMMON.BULLETED_LIST"))("aria-pressed", !!ctx_r1.toolbar_state().unordered_list);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("border-info", ctx_r1.toolbar_state().ordered_list)("text-info", ctx_r1.toolbar_state().ordered_list);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(48, 51, "COMMON.NUMBERED_LIST"))("aria-pressed", !!ctx_r1.toolbar_state().ordered_list);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("border-info", ctx_r1.toolbar_state().link)("text-info", ctx_r1.toolbar_state().link);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(52, 53, "COMMON.INSERT_LINK"))("aria-pressed", !!ctx_r1.toolbar_state().link);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.images_allowed() ? 55 : -1);
  }
}
var LINK_PROTOCOLS = ["http:", "https:", "mailto:"];
function isEmptyHtml(html) {
  const template = document.createElement("template");
  template.innerHTML = html || "";
  return !template.content.textContent?.trim() && !template.content.querySelector("img");
}
function toLinkUrl(value) {
  const text = value.trim();
  if (!text)
    return null;
  const with_protocol = text.includes("://") || /^mailto:/i.test(text) ? text : `https://${text}`;
  try {
    const url = new URL(with_protocol);
    return LINK_PROTOCOLS.includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
var RichTextInputComponent = class _RichTextInputComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._uploads = inject(UploadsService);
    this._dom_sanitizer = inject(DomSanitizer);
    this.placeholder = input(
      "",
      ...ngDevMode ? [{ debugName: "placeholder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.readonly = input(
      false,
      ...ngDevMode ? [{ debugName: "readonly" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.images_allowed = input(
      false,
      ...ngDevMode ? [{ debugName: "images_allowed" }] : (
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
    this.is_empty = signal(
      true,
      ...ngDevMode ? [{ debugName: "is_empty" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_readonly = computed(
      () => this.readonly() || this.disabled(),
      ...ngDevMode ? [{ debugName: "is_readonly" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._editor_el = viewChild(
      "editor",
      ...ngDevMode ? [{ debugName: "_editor_el" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._onChange = () => void 0;
    this._onTouch = () => void 0;
    this.toolbar_state = signal(
      {
        bold: false,
        italic: false,
        underline: false,
        unordered_list: false,
        ordered_list: false,
        link: false
      },
      ...ngDevMode ? [{ debugName: "toolbar_state" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.registerOnChange = (fn) => this._onChange = fn;
    this.registerOnTouched = (fn) => this._onTouch = fn;
    this._syncValue = () => {
      if (!this._editor)
        return;
      const html = this._editor.getHTML();
      this._updateEmptyState(html);
      this.setValue(isEmptyHtml(html) ? "" : html);
    };
    this._handleTouched = () => {
      if (!this._editor)
        return;
      this._onTouch();
    };
    this._refreshToolbarState = () => {
      if (!this._editor)
        return;
      this.toolbar_state.set({
        bold: this._editor.hasFormat("B"),
        italic: this._editor.hasFormat("I"),
        underline: this._editor.hasFormat("U"),
        unordered_list: this._editor.hasFormat("UL"),
        ordered_list: this._editor.hasFormat("OL"),
        link: this._editor.hasFormat("A")
      });
    };
    this._blockImageClick = (event) => {
      if (this.is_readonly() && event.target?.nodeName === "IMG") {
        event.stopPropagation();
      }
    };
  }
  setDisabledState(disabled) {
    this.disabled.set(disabled);
    this._setReadonlyState();
  }
  ngOnChanges(changes) {
    if (changes.placeholder)
      this._setPlaceholder();
    if (changes.readonly && this._editor) {
      this._setReadonlyState();
    }
  }
  ngAfterViewInit() {
    this.timeout("init", () => this._initialiseEditor());
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value) {
    this._onChange(new_value);
  }
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.timeout("write", () => {
      if (this._editor) {
        this._editor.setHTML(value || "");
        this._setPlaceholder();
        this._updateEmptyState();
      } else
        this.timeout("write", () => this.writeValue(value));
    });
  }
  toggleBold() {
    this._toggleFormat("B", () => this._editor.removeBold(), () => this._editor.bold());
  }
  toggleItalic() {
    this._toggleFormat("I", () => this._editor.removeItalic(), () => this._editor.italic());
  }
  toggleUnderline() {
    this._toggleFormat("U", () => this._editor.removeUnderline(), () => this._editor.underline());
  }
  makeUnorderedList() {
    this._toggleFormat("UL", () => this._editor.removeList(), () => this._editor.makeUnorderedList());
  }
  makeOrderedList() {
    this._toggleFormat("OL", () => this._editor.removeList(), () => this._editor.makeOrderedList());
  }
  insertLink() {
    if (!this._editor)
      return;
    if (this._editor.hasFormat("A")) {
      this._editor.removeLink();
      this._syncValue();
      this._refreshToolbarState();
      return;
    }
    const input_url = prompt(i18n("FORM.LINK_URL_PROMPT"));
    if (!input_url)
      return;
    const link_url = toLinkUrl(input_url);
    if (!link_url) {
      notifyError(i18n("FORM.LINK_PROTOCOL_ERROR"));
      return;
    }
    this._editor.makeLink(link_url);
    this._syncValue();
    this._refreshToolbarState();
  }
  setFontFace(event) {
    if (!this._editor)
      return;
    const font_face = event.target.value;
    if (!font_face)
      return;
    this._editor.setFontFace(font_face === "default" ? "inherit" : font_face);
    this._syncValue();
  }
  setFontSize(event) {
    if (!this._editor)
      return;
    const font_size = event.target.value;
    if (!font_size)
      return;
    this._editor.setFontSize(font_size);
    this._syncValue();
  }
  insertImage() {
    this._embedFile(true);
  }
  insertAttachment() {
    this._embedFile(false);
  }
  async _initialiseEditor() {
    const _editor_el = this._editor_el()?.nativeElement;
    if (!_editor_el) {
      return this.timeout("init", () => this._initialiseEditor());
    }
    const { default: Squire } = await import("./squire-MD3NS2LG.js");
    if (this._editor) {
      this._editor.destroy();
    }
    _editor_el.innerHTML = "";
    _editor_el.removeEventListener("click", this._blockImageClick, true);
    _editor_el.addEventListener("click", this._blockImageClick, true);
    this._editor = new Squire(_editor_el, {
      blockTag: "div",
      sanitizeToDOMFragment: (html) => {
        const sanitized_html = this._dom_sanitizer.sanitize(SecurityContext.HTML, html || "") || "";
        const template = document.createElement("template");
        template.innerHTML = sanitized_html;
        return template.content.cloneNode(true);
      }
    });
    this._editor.addEventListener("input", this._syncValue);
    this._editor.addEventListener("blur", this._handleTouched);
    this._editor.addEventListener("cursor", this._refreshToolbarState);
    this._editor.addEventListener("select", this._refreshToolbarState);
    this._editor.addEventListener("pathChange", this._refreshToolbarState);
    this._setReadonlyState();
    this._setPlaceholder();
    this._updateEmptyState();
    this._refreshToolbarState();
  }
  _embedFile(images_only) {
    if (!this._editor)
      return;
    const file_input = document.createElement("input");
    file_input.setAttribute("type", "file");
    if (images_only)
      file_input.setAttribute("accept", "image/*");
    file_input.click();
    file_input.onchange = () => {
      const file = file_input.files?.[0];
      if (!file)
        return;
      this._uploads.uploadFileToCompletion(file, true).then((upload_id) => {
        if (!upload_id)
          return;
        const link = `${location.origin}/api/engine/v2/uploads/${encodeURIComponent(upload_id)}/url`;
        this._setAuth();
        this._insertUploadedFile(link, file, images_only);
        this._syncValue();
      }).catch((error) => {
        notifyError(i18n("FORM.UPLOAD_FAILED", {
          name: file.name,
          error: error?.message || i18n("FORM.ERROR_UNKNOWN")
        }));
      });
    };
  }
  _setReadonlyState() {
    this._setRootAttribute("contenteditable", `${!this.is_readonly()}`);
  }
  /** Show the placeholder only while the editor has no content */
  _updateEmptyState(html = this._editor?.getHTML() || "") {
    this.is_empty.set(isEmptyHtml(html));
  }
  _setPlaceholder() {
    this._setRootAttribute("data-placeholder", this.placeholder() || "");
  }
  /**
   * Set an attribute on the editor element. Squire watches the attributes
   * of this element, so change them through `modifyDocument`, or Squire
   * sends an `input` event and the form gets a change the user did not make.
   */
  _setRootAttribute(name, value) {
    const _editor_el = this._editor_el()?.nativeElement;
    if (!_editor_el)
      return;
    const update = () => _editor_el.setAttribute(name, value);
    if (this._editor)
      this._editor.modifyDocument(update);
    else
      update();
  }
  _toggleFormat(format2, disable_action, enable_action) {
    if (!this._editor)
      return;
    if (this._editor.hasFormat(format2))
      disable_action();
    else
      enable_action();
    this._syncValue();
    this._refreshToolbarState();
  }
  _insertUploadedFile(link, file, images_only) {
    const is_image = file.type.startsWith("image/");
    const name = escapeHtml(file.name);
    const src = escapeHtml(link);
    if (images_only || is_image) {
      this._editor.insertHTML(`<img src="${src}" alt="${name}" />`);
      return;
    }
    this._editor.insertHTML(`<a href="${src}" target="_blank" rel="noopener noreferrer">${name}</a>`);
  }
  _setAuth() {
    const tkn = J();
    document.cookie = `${tkn === "x-api-key" ? "api-key=" + encodeURIComponent(et()) : "bearer_token=" + encodeURIComponent(tkn)};max-age=30;path=/api/engine/v2/uploads;samesite=strict;${location.protocol === "https:" ? "secure;" : ""}`;
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275RichTextInputComponent_BaseFactory;
      return function RichTextInputComponent_Factory(__ngFactoryType__) {
        return (\u0275RichTextInputComponent_BaseFactory || (\u0275RichTextInputComponent_BaseFactory = \u0275\u0275getInheritedFactory(_RichTextInputComponent)))(__ngFactoryType__ || _RichTextInputComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RichTextInputComponent, selectors: [["rich-text-input"]], viewQuery: function RichTextInputComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._editor_el, _c02, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { placeholder: [1, "placeholder"], readonly: [1, "readonly"], images_allowed: [1, "images_allowed"] }, features: [\u0275\u0275ProvidersFeature([provideValueAccessor(() => _RichTextInputComponent)]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], decls: 5, vars: 3, consts: [["container", ""], ["editor", ""], [1, "w-full"], [1, "border-base-300", "bg-base-100", "flex", "flex-wrap", "items-center", "gap-1", "rounded-t", "border", "p-2"], [1, "squire-editor"], [1, "border-base-300", "bg-base-100", "rounded", "border", "p-2", "text-sm", 3, "change"], ["value", "default"], ["value", "Arial"], ["value", "Helvetica"], ["value", "Georgia"], ["value", "Times New Roman"], [1, "border-base-300", "bg-base-100", "min-w-24", "rounded", "border", "p-2", "text-sm", 3, "change"], ["value", ""], ["value", "12px"], ["value", "14px"], ["value", "16px"], ["value", "18px"], ["value", "24px"], ["value", "32px"], ["value", "48px"], ["icon", "", "type", "button", 1, "border-base-300", "rounded", "border", "px-2", "py-1", "text-sm", 3, "click"]], template: function RichTextInputComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275conditionalCreate(2, RichTextInputComponent_Conditional_2_Template, 56, 55, "div", 3);
        \u0275\u0275element(3, "div", 4, 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("is-empty", ctx.is_empty());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.is_readonly() ? 2 : -1);
      }
    }, dependencies: [IconComponent, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n[_nghost-%COMP%]     .squire-editor {\n  position: relative;\n  border-radius: 0.25rem;\n  border: 1px solid var(--%NS%base-300);\n  padding: 0.5rem;\n  min-height: 8rem;\n  width: 100%;\n  outline: none;\n}\n[_nghost-%COMP%]     .is-empty > .squire-editor::before {\n  content: attr(data-placeholder);\n  position: absolute;\n  top: 0.5rem;\n  left: 0.5rem;\n  pointer-events: none;\n  color: var(--%NS%base-content);\n  opacity: 0.5;\n}\n[_nghost-%COMP%]     .squire-editor ul {\n  list-style-type: disc;\n  margin: 0.5rem 0;\n  padding-left: 1.5rem;\n}\n[_nghost-%COMP%]     .squire-editor ol {\n  list-style-type: decimal;\n  margin: 0.5rem 0;\n  padding-left: 1.5rem;\n}\n[_nghost-%COMP%]     .squire-editor li {\n  margin: 0.125rem 0;\n}\n/*# sourceMappingURL=rich-text-input.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RichTextInputComponent, [{
    type: Component,
    args: [{ selector: "rich-text-input", template: `
        <div #container class="w-full" [class.is-empty]="is_empty()">
            @if (!is_readonly()) {
                <div
                    class="border-base-300 bg-base-100 flex flex-wrap items-center gap-1 rounded-t border p-2"
                >
                    <select
                        class="border-base-300 bg-base-100 rounded border p-2 text-sm"
                        (change)="setFontFace($event)"
                    >
                        <option value="default">
                            {{ 'FORM.FONT' | translate }}
                        </option>
                        <option value="Arial">Arial</option>
                        <option value="Helvetica">Helvetica</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Times New Roman">Times New Roman</option>
                    </select>
                    <select
                        class="border-base-300 bg-base-100 min-w-24 rounded border p-2 text-sm"
                        (change)="setFontSize($event)"
                    >
                        <option value="">
                            {{ 'FORM.FONT_SIZE' | translate }}
                        </option>
                        <option value="12px">12</option>
                        <option value="14px">14</option>
                        <option value="16px">16</option>
                        <option value="18px">18</option>
                        <option value="24px">24</option>
                        <option value="32px">32</option>
                        <option value="48px">48</option>
                    </select>
                    <button
                        icon
                        type="button"
                        class="border-base-300 rounded border px-2 py-1 text-sm"
                        [class.border-info]="toolbar_state().bold"
                        [class.text-info]="toolbar_state().bold"
                        (click)="toggleBold()"
                        [attr.aria-label]="'COMMON.BOLD' | translate"
                        [attr.aria-pressed]="!!toolbar_state().bold"
                    >
                        <icon>format_bold</icon>
                    </button>
                    <button
                        icon
                        type="button"
                        class="border-base-300 rounded border px-2 py-1 text-sm"
                        [class.border-info]="toolbar_state().italic"
                        [class.text-info]="toolbar_state().italic"
                        (click)="toggleItalic()"
                        [attr.aria-label]="'COMMON.ITALIC' | translate"
                        [attr.aria-pressed]="!!toolbar_state().italic"
                    >
                        <icon>format_italic</icon>
                    </button>
                    <button
                        icon
                        type="button"
                        class="border-base-300 rounded border px-2 py-1 text-sm"
                        [class.border-info]="toolbar_state().underline"
                        [class.text-info]="toolbar_state().underline"
                        (click)="toggleUnderline()"
                        [attr.aria-label]="'COMMON.UNDERLINE' | translate"
                        [attr.aria-pressed]="!!toolbar_state().underline"
                    >
                        <icon>format_underlined</icon>
                    </button>
                    <button
                        icon
                        type="button"
                        class="border-base-300 rounded border px-2 py-1 text-sm"
                        [class.border-info]="toolbar_state().unordered_list"
                        [class.text-info]="toolbar_state().unordered_list"
                        (click)="makeUnorderedList()"
                        [attr.aria-label]="'COMMON.BULLETED_LIST' | translate"
                        [attr.aria-pressed]="!!toolbar_state().unordered_list"
                    >
                        <icon>format_list_bulleted</icon>
                    </button>
                    <button
                        icon
                        type="button"
                        class="border-base-300 rounded border px-2 py-1 text-sm"
                        [class.border-info]="toolbar_state().ordered_list"
                        [class.text-info]="toolbar_state().ordered_list"
                        (click)="makeOrderedList()"
                        [attr.aria-label]="'COMMON.NUMBERED_LIST' | translate"
                        [attr.aria-pressed]="!!toolbar_state().ordered_list"
                    >
                        <icon>format_list_numbered</icon>
                    </button>
                    <button
                        icon
                        type="button"
                        class="border-base-300 rounded border px-2 py-1 text-sm"
                        [class.border-info]="toolbar_state().link"
                        [class.text-info]="toolbar_state().link"
                        (click)="insertLink()"
                        [attr.aria-label]="'COMMON.INSERT_LINK' | translate"
                        [attr.aria-pressed]="!!toolbar_state().link"
                    >
                        <icon>link</icon>
                    </button>
                    @if (images_allowed()) {
                        <button
                            icon
                            type="button"
                            class="border-base-300 rounded border px-2 py-1 text-sm"
                            (click)="insertImage()"
                            [attr.aria-label]="
                                'COMMON.INSERT_IMAGE' | translate
                            "
                        >
                            <icon>image</icon>
                        </button>
                        <button
                            icon
                            type="button"
                            class="border-base-300 rounded border px-2 py-1 text-sm"
                            (click)="insertAttachment()"
                            [attr.aria-label]="'COMMON.ATTACH_FILE' | translate"
                        >
                            <icon>attachment</icon>
                        </button>
                    }
                </div>
            }
            <div #editor class="squire-editor"></div>
        </div>
    `, providers: [provideValueAccessor(() => RichTextInputComponent)], imports: [IconComponent, TranslatePipe], styles: ["/* angular:styles/component:css;22f86659b0594c59ed3e6bb3476977a22fac0885c55c63c9389492334e7d20a8;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/rich-text-input.component.ts */\n:host {\n  display: block;\n  width: 100%;\n}\n:host ::ng-deep .squire-editor {\n  position: relative;\n  border-radius: 0.25rem;\n  border: 1px solid var(--base-300);\n  padding: 0.5rem;\n  min-height: 8rem;\n  width: 100%;\n  outline: none;\n}\n:host ::ng-deep .is-empty > .squire-editor::before {\n  content: attr(data-placeholder);\n  position: absolute;\n  top: 0.5rem;\n  left: 0.5rem;\n  pointer-events: none;\n  color: var(--base-content);\n  opacity: 0.5;\n}\n:host ::ng-deep .squire-editor ul {\n  list-style-type: disc;\n  margin: 0.5rem 0;\n  padding-left: 1.5rem;\n}\n:host ::ng-deep .squire-editor ol {\n  list-style-type: decimal;\n  margin: 0.5rem 0;\n  padding-left: 1.5rem;\n}\n:host ::ng-deep .squire-editor li {\n  margin: 0.125rem 0;\n}\n/*# sourceMappingURL=rich-text-input.component.css.map */\n"] }]
  }], null, { placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], readonly: [{ type: Input, args: [{ isSignal: true, alias: "readonly", required: false }] }], images_allowed: [{ type: Input, args: [{ isSignal: true, alias: "images_allowed", required: false }] }], _editor_el: [{ type: ViewChild, args: ["editor", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RichTextInputComponent, { className: "RichTextInputComponent", filePath: "libs/form-fields/src/lib/rich-text-input.component.ts", lineNumber: 243 });
})();

// libs/form-fields/src/lib/support-ticket-modal.component.ts
function SupportTicketModalComponent_For_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bld_r1 = ctx.$implicit;
    \u0275\u0275property("value", bld_r1.display_name || bld_r1.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", bld_r1.display_name || bld_r1.name, " ");
  }
}
function SupportTicketModalComponent_Conditional_38_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    \u0275\u0275property("value", type_r2?.name || type_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r2.name || type_r2, " ");
  }
}
function SupportTicketModalComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 7)(5, "app-select", 3);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275repeaterCreate(7, SupportTicketModalComponent_Conditional_38_For_8_Template, 2, 2, "app-option", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "COMMON.SUPPORT_TYPE"));
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "COMMON.SUPPORT_TYPE"))("formField", ctx_r2.form.issue_type);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.support_request_types());
  }
}
function SupportTicketModalComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.DESCRIPTION_REQUIRED"), " ");
  }
}
function SupportTicketModalComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "image-list-field", 14);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "COMMON.IMAGES"));
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r2.form.images);
    \u0275\u0275control();
  }
}
var SupportTicketModalComponent = class _SupportTicketModalComponent {
  constructor() {
    this._dialog_ref = inject(DialogRef);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._sanitizer = inject(DomSanitizer);
    this._support_email = this._settings.signal("support_email", "support@place.tech");
    this._support_issue_types = this._settings.signal("support_issue_types", []);
    this._allow_images = this._settings.signal("allow_support_ticket_images", false);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.model = signal(
      {
        name: "",
        email: "",
        location: "",
        description: "",
        issue_type: "",
        images: []
      },
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = form(this.model, (p) => {
      required(p.name);
      required(p.email);
      email(p.email);
      required(p.description);
    });
    this.desc_error = signal(
      false,
      ...ngDevMode ? [{ debugName: "desc_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.support_email = this._support_email;
    this.support_request_types = this._support_issue_types;
    this.allow_images = this._allow_images;
    this.buildings = this._org.building_list;
  }
  ngOnInit() {
    const user = currentUser();
    if (user) {
      this.model.update((m) => __spreadProps(__spreadValues({}, m), {
        name: user.name,
        email: user.email
      }));
    }
    if (this._org.building) {
      this.model.update((m) => __spreadProps(__spreadValues({}, m), {
        location: this._org.building.display_name || this._org.building.name
      }));
    }
  }
  async submit() {
    this.form().markAsTouched();
    this._updateDescError();
    if (!this.form().valid())
      return;
    const mod = this._org.module("smtp", "Mailer");
    if (!mod)
      return notifyError(i18n("COMMON.SUPPORT_NO_MAILER"));
    this.loading.set(true);
    try {
      const { name, email: email2, location: location2, description, images, issue_type } = this.model();
      const image_urls = images.map((url) => new URL(url, globalThis.location.origin).href);
      const safe_description = this._sanitizer.sanitize(SecurityContext.HTML, description) || "";
      const support_email = this.support_request_types().find((type) => type.name === issue_type)?.email || this.support_email();
      const header = i18n("COMMON.SUPPORT_MAIL_HEADER", {
        issue_type: issue_type ? " - " + issue_type : ""
      });
      await mod.execute("send_mail", [
        support_email,
        header,
        `${name}
${email2}

${location2}

${description.replace(/<[^>]+>/g, "")}

${image_urls.join("\n")}`,
        `<p>${escapeHtml(name)}</p><p>${escapeHtml(email2)}</p><p>${escapeHtml(location2)}</p><p>${safe_description}</p>${image_urls.map(escapeHtml).join("<br>")}`,
        [],
        [],
        [],
        [],
        null,
        `${email2}`
      ]);
      this._dialog_ref.close();
      notifySuccess(i18n("COMMON.SUPPORT_SUCCESS"));
    } catch (error) {
      notifyError(i18n("COMMON.SUPPORT_FAILED", {
        error: error?.message || i18n("FORM.ERROR_UNKNOWN")
      }));
    } finally {
      this.loading.set(false);
    }
  }
  _updateDescError() {
    this.desc_error.set(this.form.description().invalid() && this.form.description().touched());
  }
  static {
    this.\u0275fac = function SupportTicketModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupportTicketModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SupportTicketModalComponent, selectors: [["support-ticket-modal"]], decls: 52, vars: 47, consts: [[3, "confirm", "heading", "loading", "confirm_text"], [1, "flex", "flex-wrap", "items-center", "sm:space-x-2"], [1, "flex", "flex-1", "flex-col"], [3, "placeholder", "formField"], ["error", ""], ["type", "email", 3, "placeholder", "formField"], [1, "flex", "flex-col"], [1, "w-full"], [3, "value"], [1, ""], [1, "mb-4"], ["error", "", 1, "my-2", "text-xs"], [1, "pt-4"], [1, "mb-2", "text-center", "text-xs", "italic"], [3, "formField"]], template: function SupportTicketModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275listener("confirm", function SupportTicketModalComponent_Template_fullscreen_modal_shell_confirm_0_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(3, "form")(4, "div", 1)(5, "div", 2)(6, "label");
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "app-form-field");
        \u0275\u0275element(12, "input", 3);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(14, "div", 4);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "div", 2)(18, "label");
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275elementStart(21, "span");
        \u0275\u0275text(22, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "app-form-field");
        \u0275\u0275element(24, "input", 5);
        \u0275\u0275pipe(25, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(26, "div", 4);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "translate");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(29, "div", 6)(30, "label");
        \u0275\u0275text(31);
        \u0275\u0275pipe(32, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "app-form-field", 7)(34, "app-select", 3);
        \u0275\u0275pipe(35, "translate");
        \u0275\u0275repeaterCreate(36, SupportTicketModalComponent_For_37_Template, 2, 2, "app-option", 8, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(38, SupportTicketModalComponent_Conditional_38_Template, 9, 7, "div", 6);
        \u0275\u0275elementStart(39, "div", 9)(40, "label", 10);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "translate");
        \u0275\u0275elementStart(43, "span");
        \u0275\u0275text(44, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(45, "rich-text-input", 3);
        \u0275\u0275pipe(46, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(47, SupportTicketModalComponent_Conditional_47_Template, 3, 3, "div", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(48, SupportTicketModalComponent_Conditional_48_Template, 5, 4, "div", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "div", 13);
        \u0275\u0275text(50);
        \u0275\u0275pipe(51, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 21, "COMMON.CONTROLS_SUPPORT"))("loading", ctx.loading() ? "true" : "")("confirm_text", \u0275\u0275pipeBind1(2, 23, "COMMON.SUBMIT"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 25, "FORM.NAME"));
        \u0275\u0275advance(5);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(13, 27, "FORM.NAME"))("formField", ctx.form.name);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 29, "FORM.NAME_REQUIRED"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 31, "FORM.EMAIL"));
        \u0275\u0275advance(5);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(25, 33, "FORM.EMAIL"))("formField", ctx.form.email);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 35, "FORM.EMAIL_REQUIRED"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 37, "COMMON.LOCATION"));
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(35, 39, "COMMON.LOCATION"))("formField", ctx.form.location);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.buildings());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.support_request_types().length ? 38 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(42, 41, "COMMON.SUPPORT_DESCRIPTION"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(46, 43, "COMMON.SUPPORT_DESCRIPTION"))("formField", ctx.form.description);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.desc_error() ? 47 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.allow_images() ? 48 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 45, "COMMON.SUPPORT_MSG"), " ");
      }
    }, dependencies: [
      CommonModule,
      FormFieldComponent,
      FormField,
      RichTextInputComponent,
      ImageListFieldComponent,
      SelectComponent,
      OptionComponent,
      FullscreenModalShellComponent,
      TranslatePipe
    ], styles: ["\napp-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=support-ticket-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupportTicketModalComponent, [{
    type: Component,
    args: [{ selector: "support-ticket-modal", template: `
        <fullscreen-modal-shell
            [heading]="'COMMON.CONTROLS_SUPPORT' | translate"
            [loading]="loading() ? 'true' : ''"
            [confirm_text]="'COMMON.SUBMIT' | translate"
            (confirm)="submit()"
        >
            <form>
                <div class="flex flex-wrap items-center sm:space-x-2">
                    <div class="flex flex-1 flex-col">
                        <label
                            >{{ 'FORM.NAME' | translate }}<span>*</span></label
                        >
                        <app-form-field>
                            <input
                                [placeholder]="'FORM.NAME' | translate"
                                [formField]="form.name"
                            />
                            <div error>
                                {{ 'FORM.NAME_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex flex-1 flex-col">
                        <label
                            >{{ 'FORM.EMAIL' | translate }}<span>*</span></label
                        >
                        <app-form-field>
                            <input
                                type="email"
                                [placeholder]="'FORM.EMAIL' | translate"
                                [formField]="form.email"
                            />
                            <div error>
                                {{ 'FORM.EMAIL_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                </div>
                <div class="flex flex-col">
                    <label>{{ 'COMMON.LOCATION' | translate }}</label>
                    <app-form-field class="w-full">
                        <app-select
                            [placeholder]="'COMMON.LOCATION' | translate"
                            [formField]="form.location"
                        >
                            @for (bld of buildings(); track bld) {
                                <app-option
                                    [value]="bld.display_name || bld.name"
                                >
                                    {{ bld.display_name || bld.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                @if (support_request_types().length) {
                    <div class="flex flex-col">
                        <label>{{ 'COMMON.SUPPORT_TYPE' | translate }}</label>
                        <app-form-field class="w-full">
                            <app-select
                                [placeholder]="
                                    'COMMON.SUPPORT_TYPE' | translate
                                "
                                [formField]="form.issue_type"
                            >
                                @for (
                                    type of support_request_types();
                                    track type
                                ) {
                                    <app-option [value]="type?.name || type">
                                        {{ type.name || type }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                }
                <div class="">
                    <label class="mb-4">
                        {{ 'COMMON.SUPPORT_DESCRIPTION' | translate }}
                        <span>*</span>
                    </label>
                    <rich-text-input
                        [placeholder]="'COMMON.SUPPORT_DESCRIPTION' | translate"
                        [formField]="form.description"
                    ></rich-text-input>
                    @if (desc_error()) {
                        <div error class="my-2 text-xs">
                            {{ 'COMMON.DESCRIPTION_REQUIRED' | translate }}
                        </div>
                    }
                </div>
                @if (allow_images()) {
                    <div class="pt-4">
                        <label class="mb-4">{{
                            'COMMON.IMAGES' | translate
                        }}</label>
                        <image-list-field
                            [formField]="form.images"
                        ></image-list-field>
                    </div>
                }
            </form>
            <div class="mb-2 text-center text-xs italic">
                {{ 'COMMON.SUPPORT_MSG' | translate }}
            </div>
        </fullscreen-modal-shell>
    `, imports: [
      CommonModule,
      FormFieldComponent,
      FormField,
      RichTextInputComponent,
      ImageListFieldComponent,
      SelectComponent,
      OptionComponent,
      TranslatePipe,
      FullscreenModalShellComponent
    ], styles: ["/* angular:styles/component:css;4e539d73ce64dc567242b126c1c8bdc83ef94e87fe5ea02bf031339e60c46644;/home/runner/work/user-interfaces/user-interfaces/libs/form-fields/src/lib/support-ticket-modal.component.ts */\napp-form-field {\n  width: 100%;\n}\n/*# sourceMappingURL=support-ticket-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SupportTicketModalComponent, { className: "SupportTicketModalComponent", filePath: "libs/form-fields/src/lib/support-ticket-modal.component.ts", lineNumber: 164 });
})();

// libs/components/src/lib/accessibility-tooltip.component.ts
function AccessibilityTooltipComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-toggle", 6);
    \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Conditional_8_Template_settings_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setDarkMode($event));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "icon", 8);
    \u0275\u0275text(3, "mode_night");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275controlCreate();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.dark_mode())("toggle", true);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "COMMON.DARK_MODE"));
  }
}
function AccessibilityTooltipComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-toggle", 6);
    \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Conditional_9_Template_settings_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setLocatable($event));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "icon", 8);
    \u0275\u0275text(3, "emergency_share");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275controlCreate();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.locatable())("toggle", true);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "COMMON.LOCATABLE"));
  }
}
function AccessibilityTooltipComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 10)(4, "span", 11);
    \u0275\u0275text(5, "A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 12);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Conditional_17_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applySetting("font_size", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(8, "span", 2);
    \u0275\u0275text(9, "A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 13);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "COMMON.TEXT_SIZE_MSG"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r1.font_size());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 6, "COMMON.TEXT_SIZE"));
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.font_size(), "px ");
  }
}
var AccessibilityTooltipComponent = class _AccessibilityTooltipComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._data = inject(CustomTooltipData);
    this._settings = inject(SettingsService);
    this.accessible = signal(
      false,
      ...ngDevMode ? [{ debugName: "accessible" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.locatable = signal(
      false,
      ...ngDevMode ? [{ debugName: "locatable" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_locate = settingSignal("allow_locatability_option", true);
    this._allow_dark_mode = this._settings.signal("allow_dark_mode", false);
    this._font_size = this._settings.signal("font_size", 16, true);
    this._accessible = this._settings.signal("accessible", false, true);
    this._theme = this._settings.theme_signal;
    this.dark_mode = computed(
      () => this._theme() === "dark",
      ...ngDevMode ? [{ debugName: "dark_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_change_dark_mode = computed(
      () => !!this._allow_dark_mode(),
      ...ngDevMode ? [{ debugName: "can_change_dark_mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.font_size = this._font_size;
    this.applySetting = (n, v) => this.timeout("apply_setting", () => {
      this._settings.saveUserSetting(n, v);
      if (n === "accessible") {
        this.accessible.set(v);
      }
    }, 500);
    this.close = () => this._data?.close();
    this.setLocatable = (l) => {
      this._settings.updateLocatable(l);
      this.locatable.set(l);
    };
  }
  async ngOnInit() {
    this.accessible.set(!!this._accessible());
    this.subscription("user", current_user.subscribe((u) => {
      this.locatable.set(u.locatable);
    }));
  }
  setDarkMode(state) {
    const theme = this._theme();
    if (state && theme !== "dark")
      this._settings.setTheme("dark");
    else if (!state && theme === "dark")
      this._settings.setTheme("light");
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275AccessibilityTooltipComponent_BaseFactory;
      return function AccessibilityTooltipComponent_Factory(__ngFactoryType__) {
        return (\u0275AccessibilityTooltipComponent_BaseFactory || (\u0275AccessibilityTooltipComponent_BaseFactory = \u0275\u0275getInheritedFactory(_AccessibilityTooltipComponent)))(__ngFactoryType__ || _AccessibilityTooltipComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessibilityTooltipComponent, selectors: [["accessibility-tooltip"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 18, vars: 11, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "max-h-[65vh]", "w-[20rem]", "flex-col", "overflow-auto", "rounded-sm", "pb-3", "shadow-sm"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-3", "text-left", 3, "click"], [1, "text-2xl"], [1, ""], [1, "space-y-2", "p-2"], [3, "ngModel", "toggle"], [3, "ngModelChange", "ngModel", "toggle"], [1, "flex", "items-center", "space-x-2"], [1, "-ml-2", "text-xl"], [1, "bg-base-200", "px-8", "py-4", "text-center"], [1, "flex", "items-center", "space-x-4", "px-4"], [1, "text-sm"], ["type", "range", "min", "10", "max", "24", "step", "2", 1, "w-1/2", "flex-1", 3, "ngModelChange", "ngModel"], [1, "bg-base-300", "text-base-content", "my-2", "rounded-sm", "px-2", "py-1", "text-base"]], template: function AccessibilityTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function AccessibilityTooltipComponent_Template_button_click_1_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275conditionalCreate(8, AccessibilityTooltipComponent_Conditional_8_Template, 7, 5, "settings-toggle", 5);
        \u0275\u0275conditionalCreate(9, AccessibilityTooltipComponent_Conditional_9_Template, 7, 5, "settings-toggle", 5);
        \u0275\u0275elementStart(10, "settings-toggle", 6);
        \u0275\u0275listener("ngModelChange", function AccessibilityTooltipComponent_Template_settings_toggle_ngModelChange_10_listener($event) {
          return ctx.applySetting("accessible", $event);
        });
        \u0275\u0275elementStart(11, "div", 7)(12, "icon", 8);
        \u0275\u0275text(13, "playlist_add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div");
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, AccessibilityTooltipComponent_Conditional_17_Template, 12, 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 7, "COMMON.CONTROLS_ACCESSIBILITY"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.can_change_dark_mode() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.can_locate() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.accessible())("toggle", true);
        \u0275\u0275control();
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 9, "COMMON.TEXT_SIZE"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.accessible() ? 17 : -1);
      }
    }, dependencies: [
      SettingsToggleComponent,
      IconComponent,
      FormsModule,
      DefaultValueAccessor,
      RangeValueAccessor,
      NgControlStatus,
      NgModel,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessibilityTooltipComponent, [{
    type: Component,
    args: [{ selector: "accessibility-tooltip", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex max-h-[65vh] w-[20rem] flex-col overflow-auto rounded-sm pb-3 shadow-sm"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-3 text-left"
                (click)="close()"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="">
                    {{ 'COMMON.CONTROLS_ACCESSIBILITY' | translate }}
                </div>
            </button>
            <div class="space-y-2 p-2">
                @if (can_change_dark_mode()) {
                    <settings-toggle
                        [ngModel]="dark_mode()"
                        (ngModelChange)="setDarkMode($event)"
                        [toggle]="true"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="-ml-2 text-xl">mode_night</icon>
                            <div>{{ 'COMMON.DARK_MODE' | translate }}</div>
                        </div>
                    </settings-toggle>
                }
                @if (can_locate()) {
                    <settings-toggle
                        [ngModel]="locatable()"
                        (ngModelChange)="setLocatable($event)"
                        [toggle]="true"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="-ml-2 text-xl">emergency_share</icon>
                            <div>{{ 'COMMON.LOCATABLE' | translate }}</div>
                        </div>
                    </settings-toggle>
                }
                <settings-toggle
                    [ngModel]="accessible()"
                    (ngModelChange)="applySetting('accessible', $event)"
                    [toggle]="true"
                >
                    <div class="flex items-center space-x-2">
                        <icon class="-ml-2 text-xl">playlist_add</icon>
                        <div>{{ 'COMMON.TEXT_SIZE' | translate }}</div>
                    </div>
                </settings-toggle>
            </div>
            @if (accessible()) {
                <div class="bg-base-200 px-8 py-4 text-center">
                    {{ 'COMMON.TEXT_SIZE_MSG' | translate }}
                </div>
                <div class="flex items-center space-x-4 px-4">
                    <span class="text-sm">A</span>
                    <input
                        type="range"
                        class="w-1/2 flex-1"
                        min="10"
                        max="24"
                        step="2"
                        [attr.aria-label]="'COMMON.TEXT_SIZE' | translate"
                        [ngModel]="font_size()"
                        (ngModelChange)="applySetting('font_size', $event)"
                    />
                    <span class="text-2xl">A</span>
                    <span
                        class="bg-base-300 text-base-content my-2 rounded-sm px-2 py-1 text-base"
                    >
                        {{ font_size() }}px
                    </span>
                </div>
            }
        </div>
    `, imports: [
      SettingsToggleComponent,
      IconComponent,
      TranslatePipe,
      FormsModule
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessibilityTooltipComponent, { className: "AccessibilityTooltipComponent", filePath: "libs/components/src/lib/accessibility-tooltip.component.ts", lineNumber: 102 });
})();

// libs/components/src/lib/building-select.component.ts
function BuildingSelectComponent_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 7)(1, "input", 8);
    \u0275\u0275listener("click", function BuildingSelectComponent_For_16_Template_input_click_1_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pick(item_r2.id));
    })("keydown.enter", function BuildingSelectComponent_For_16_Template_input_keydown_enter_1_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pick(item_r2.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", item_r2.id)("checked", item_r2.id === ctx_r2.active()?.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r2.display_name || item_r2.name, " ");
  }
}
var BuildingSelectComponent = class _BuildingSelectComponent {
  constructor() {
    this._data = inject(CustomTooltipData);
    this._org = inject(OrganisationService);
    this.is_region = this._data?.data === "region";
    this.label = this.is_region ? "COMMON.REGION_SELECT" : "COMMON.BUILDING_SELECT";
    this.items = this.is_region ? this._org.region_list : this._org.active_buildings;
    this.active = this.is_region ? this._org.active_region : this._org.active_building;
    this.arrow_key = false;
    this.close = () => this._data?.close();
  }
  /** Make the item with the given ID active, then close the tooltip */
  async pick(id) {
    if (this.arrow_key)
      return;
    if (this.is_region) {
      const region = this._org.region_list().find((_) => _.id === id);
      await this._org.setRegion(region);
      this._org.setBuilding(this._org.building, true);
    } else {
      const bld = this._org.active_buildings().find((_) => _.id === id);
      this._org.setBuilding(bld, true);
    }
    this.close();
  }
  static {
    this.\u0275fac = function BuildingSelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BuildingSelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BuildingSelectComponent, selectors: [["building-select"]], decls: 17, vars: 10, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "max-h-[65vh]", "w-74", "flex-col", "overflow-auto", "rounded-sm", "pb-3", "shadow-sm"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-3", "text-left", 3, "click"], [1, "text-2xl"], [1, "leading-tight"], [1, "text-xs", "opacity-30"], [1, "px-4", "py-2", "text-xs", "opacity-60"], ["role", "radiogroup", 1, "flex", "flex-col", "space-y-2", "px-2", 3, "keydown", "keyup"], [1, "flex", "items-center", "gap-3", "px-2", "py-1"], ["type", "radio", "name", "building-select", 3, "click", "keydown.enter", "value", "checked"]], template: function BuildingSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function BuildingSelectComponent_Template_button_click_1_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3)(5, "div");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 5);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 6);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275listener("keydown", function BuildingSelectComponent_Template_div_keydown_13_listener($event) {
          return ctx.arrow_key = $event.key.startsWith("Arrow");
        })("keyup", function BuildingSelectComponent_Template_div_keyup_13_listener() {
          return ctx.arrow_key = false;
        });
        \u0275\u0275repeaterCreate(15, BuildingSelectComponent_For_16_Template, 3, 3, "label", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", ctx.active()?.display_name || ctx.active()?.name, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, ctx.is_region ? "RESOURCE.REGION" : "RESOURCE.BUILDING"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 6, ctx.label), " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 8, ctx.label));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.items());
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BuildingSelectComponent, [{
    type: Component,
    args: [{ selector: "building-select", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex max-h-[65vh] w-74 flex-col overflow-auto rounded-sm pb-3 shadow-sm"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-3 text-left"
                (click)="close()"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="leading-tight">
                    <div>
                        {{ active()?.display_name || active()?.name }}
                    </div>
                    <div class="text-xs opacity-30">
                        {{
                            (is_region
                                ? 'RESOURCE.REGION'
                                : 'RESOURCE.BUILDING'
                            ) | translate
                        }}
                    </div>
                </div>
            </button>
            <div class="px-4 py-2 text-xs opacity-60">
                {{ label | translate }}
            </div>
            <div
                role="radiogroup"
                [attr.aria-label]="label | translate"
                class="flex flex-col space-y-2 px-2"
                (keydown)="arrow_key = $event.key.startsWith('Arrow')"
                (keyup)="arrow_key = false"
            >
                @for (item of items(); track item) {
                    <label class="flex items-center gap-3 px-2 py-1">
                        <input
                            type="radio"
                            name="building-select"
                            [value]="item.id"
                            [checked]="item.id === active()?.id"
                            (click)="pick(item.id)"
                            (keydown.enter)="pick(item.id)"
                        />
                        {{ item.display_name || item.name }}
                    </label>
                }
            </div>
        </div>
    `, imports: [IconComponent, TranslatePipe] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BuildingSelectComponent, { className: "BuildingSelectComponent", filePath: "libs/components/src/lib/building-select.component.ts", lineNumber: 69 });
})();

// libs/components/src/lib/desk-height-presets.component.ts
function DeskHeightPresetsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.DESK_HEIGHT_NOT_SET"), " ");
  }
}
function DeskHeightPresetsComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function DeskHeightPresetsComponent_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.SAVE"), " ");
  }
}
var DeskHeightPresetsComponent = class _DeskHeightPresetsComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this.show_close = model(
      false,
      ...ngDevMode ? [{ debugName: "show_close" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.close = output();
    this.not_set = signal(
      false,
      ...ngDevMode ? [{ debugName: "not_set" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.desk_sitting_height = signal(
      71,
      ...ngDevMode ? [{ debugName: "desk_sitting_height" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.desk_standing_height = signal(
      101,
      ...ngDevMode ? [{ debugName: "desk_standing_height" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.not_set.set(!this._settings.get("desk_sitting_height") && !this._settings.get("desk_standing_height"));
    this.desk_sitting_height.set(this._settings.get("desk_sitting_height") || 71);
    this.desk_standing_height.set(this._settings.get("desk_standing_height") || 101);
  }
  onClose() {
    this.saveSetting("desk_sitting_height", this.desk_sitting_height());
    this.saveSetting("desk_standing_height", this.desk_standing_height());
    this.close.emit();
  }
  /** Text of a desk height, e.g. `72.0cm` */
  formatLabel(value) {
    return `${value.toFixed(1)}cm`;
  }
  saveSetting(name, value) {
    this._settings.saveUserSetting(name, value);
  }
  static {
    this.\u0275fac = function DeskHeightPresetsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DeskHeightPresetsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeskHeightPresetsComponent, selectors: [["desk-height-presets"]], inputs: { show_close: [1, "show_close"] }, outputs: { show_close: "show_closeChange", close: "close" }, decls: 27, vars: 21, consts: [[1, "bg-base-100", "relative", "w-[20rem]", "rounded-sm", "p-4", "shadow-sm"], [1, "mb-2", "text-lg"], [1, "mb-4", "text-xs", "opacity-60"], [1, "bg-warning", "text-warning-content", "-mx-2", "mb-4", "rounded-sm", "p-2", "text-xs"], [1, "mt-2", "flex", "flex-col"], ["for", "desk-sitting-height"], [1, "flex", "items-center", "space-x-2"], ["type", "range", "min", "60", "max", "80", "step", "0.5", "id", "desk-sitting-height", 1, "flex-1", 3, "ngModelChange", "ngModel"], [1, "w-12", "text-right", "text-sm"], ["for", "desk-standing-height"], [1, "mr-2", "flex", "items-center", "space-x-2"], ["type", "range", "min", "90", "max", "120", "step", "0.5", "id", "desk-standing-height", 1, "flex-1", 3, "ngModelChange", "ngModel"], [1, "mr-2", "w-12", "text-right", "text-sm"], ["btn", "", "ripple", "", 1, "mt-2", "w-full"], ["btn", "", "ripple", "", 1, "mt-2", "w-full", 3, "click"]], template: function DeskHeightPresetsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, DeskHeightPresetsComponent_Conditional_7_Template, 3, 3, "div", 3);
        \u0275\u0275elementStart(8, "div", 2);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 4)(12, "label", 5);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 6)(16, "input", 7);
        \u0275\u0275listener("ngModelChange", function DeskHeightPresetsComponent_Template_input_ngModelChange_16_listener($event) {
          ctx.desk_sitting_height.set($event);
          return ctx.saveSetting("desk_sitting_height", $event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(17, "div", 8);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "label", 9);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 10)(23, "input", 11);
        \u0275\u0275listener("ngModelChange", function DeskHeightPresetsComponent_Template_input_ngModelChange_23_listener($event) {
          ctx.desk_standing_height.set($event);
          return ctx.saveSetting("desk_standing_height", $event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(24, "div", 12);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(26, DeskHeightPresetsComponent_Conditional_26_Template, 3, 3, "button", 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 11, "COMMON.DESK_HEIGHT_TITLE"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 13, "COMMON.DESK_HEIGHT_MSG"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.not_set() && ctx.show_close() ? 7 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 15, "COMMON.DESK_HEIGHT_INFO"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 17, "COMMON.DESK_HEIGHT_SITTING"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngModel", ctx.desk_sitting_height());
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.formatLabel(ctx.desk_sitting_height()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 19, "COMMON.DESK_HEIGHT_STANDING"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngModel", ctx.desk_standing_height());
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.formatLabel(ctx.desk_standing_height()), " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_close() ? 26 : -1);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, RangeValueAccessor, NgControlStatus, NgModel, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeskHeightPresetsComponent, [{
    type: Component,
    args: [{ selector: "desk-height-presets", template: `
        <div class="bg-base-100 relative w-[20rem] rounded-sm p-4 shadow-sm">
            <div class="mb-2 text-lg">
                {{ 'COMMON.DESK_HEIGHT_TITLE' | translate }}
            </div>
            <div class="mb-4 text-xs opacity-60">
                {{ 'COMMON.DESK_HEIGHT_MSG' | translate }}
            </div>
            @if (not_set() && show_close()) {
                <div
                    class="bg-warning text-warning-content -mx-2 mb-4 rounded-sm p-2 text-xs"
                >
                    {{ 'COMMON.DESK_HEIGHT_NOT_SET' | translate }}
                </div>
            }
            <div class="mb-4 text-xs opacity-60">
                {{ 'COMMON.DESK_HEIGHT_INFO' | translate }}
            </div>
            <div class="mt-2 flex flex-col">
                <label for="desk-sitting-height">{{
                    'COMMON.DESK_HEIGHT_SITTING' | translate
                }}</label>
                <div class="flex items-center space-x-2">
                    <input
                        type="range"
                        min="60"
                        max="80"
                        step="0.5"
                        class="flex-1"
                        id="desk-sitting-height"
                        [ngModel]="desk_sitting_height()"
                        (ngModelChange)="
                            desk_sitting_height.set($event);
                            saveSetting('desk_sitting_height', $event)
                        "
                    />
                    <div class="w-12 text-right text-sm">
                        {{ formatLabel(desk_sitting_height()) }}
                    </div>
                </div>
                <label for="desk-standing-height">{{
                    'COMMON.DESK_HEIGHT_STANDING' | translate
                }}</label>
                <div class="mr-2 flex items-center space-x-2">
                    <input
                        type="range"
                        min="90"
                        max="120"
                        step="0.5"
                        class="flex-1"
                        id="desk-standing-height"
                        [ngModel]="desk_standing_height()"
                        (ngModelChange)="
                            desk_standing_height.set($event);
                            saveSetting('desk_standing_height', $event)
                        "
                    />
                    <div class="mr-2 w-12 text-right text-sm">
                        {{ formatLabel(desk_standing_height()) }}
                    </div>
                </div>
            </div>
            @if (show_close()) {
                <button btn ripple (click)="onClose()" class="mt-2 w-full">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            }
        </div>
    `, imports: [TranslatePipe, FormsModule] }]
  }], null, { show_close: [{ type: Input, args: [{ isSignal: true, alias: "show_close", required: false }] }, { type: Output, args: ["show_closeChange"] }], close: [{ type: Output, args: ["close"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeskHeightPresetsComponent, { className: "DeskHeightPresetsComponent", filePath: "libs/components/src/lib/desk-height-presets.component.ts", lineNumber: 87 });
})();

// libs/components/src/lib/help-tooltip.component.ts
function HelpTooltipComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4)(1, "div", 5);
    \u0275\u0275element(2, "icon", 6);
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const tile_r1 = ctx.$implicit;
    \u0275\u0275property("href", tile_r1.link, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("icon", tile_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tile_r1.name);
  }
}
var HelpTooltipComponent = class _HelpTooltipComponent {
  constructor() {
    this._data = inject(CustomTooltipData);
    this._settings = inject(SettingsService);
    this._tiles = this._settings.signal("help", []);
    this.close = () => {
      this._data?.close();
    };
  }
  /** Tiles to display on the help page */
  get tiles() {
    return this._tiles();
  }
  static {
    this.\u0275fac = function HelpTooltipComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HelpTooltipComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HelpTooltipComponent, selectors: [["help-tooltip"]], decls: 9, vars: 3, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "w-74", "flex-col", "rounded-sm", "shadow-sm", 3, "click"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-4", "text-left"], [1, "text-2xl"], [1, ""], ["ripple", "", "target", "_blank", "rel", "noopener noreferrer", 1, "w-full", "p-2", "text-left", 3, "href"], [1, "hover:bg-base-200", "flex", "w-full", "items-center", "space-x-2", "rounded-sm", "p-2"], [1, "text-xl", 3, "icon"]], template: function HelpTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function HelpTooltipComponent_Template_div_click_0_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(1, "button", 1)(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275repeaterCreate(7, HelpTooltipComponent_For_8_Template, 5, 3, "a", 4, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 1, "COMMON.CONTROLS_HELP"));
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.tiles);
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HelpTooltipComponent, [{
    type: Component,
    args: [{ selector: "help-tooltip", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex w-74 flex-col rounded-sm shadow-sm"
            (click)="close()"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-4 text-left"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="">{{ 'COMMON.CONTROLS_HELP' | translate }}</div>
            </button>
            @for (tile of tiles; track tile) {
                <a
                    ripple
                    class="w-full p-2 text-left"
                    target="_blank"
                    rel="noopener noreferrer"
                    [href]="tile.link"
                >
                    <div
                        class="hover:bg-base-200 flex w-full items-center space-x-2 rounded-sm p-2"
                    >
                        <icon class="text-xl" [icon]="tile.icon"></icon>
                        <div>{{ tile.name }}</div>
                    </div>
                </a>
            }
        </div>
    `, imports: [TranslatePipe, IconComponent] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HelpTooltipComponent, { className: "HelpTooltipComponent", filePath: "libs/components/src/lib/help-tooltip.component.ts", lineNumber: 44 });
})();

// libs/components/src/lib/language-tooltip.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function LanguageSelectComponent_For_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lang_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lang_r2.local, " ");
  }
}
function LanguageSelectComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function LanguageSelectComponent_For_11_Template_button_click_0_listener() {
      const lang_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setLocale(lang_r2.id));
    });
    \u0275\u0275elementStart(1, "div", 7);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, LanguageSelectComponent_For_11_Conditional_6_Template, 2, 1, "div", 8);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const lang_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("mt-2", \u0275\u0275pipeBind1(2, 8, lang_r2.name) !== lang_r2.local)("border", ctx_r2.active_locale === lang_r2.id)("border-info", ctx_r2.active_locale === lang_r2.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 10, lang_r2.name));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275\u0275pipeBind1(7, 12, lang_r2.name) !== lang_r2.local ? 6 : -1);
  }
}
var LanguageSelectComponent = class _LanguageSelectComponent {
  constructor() {
    this._data = inject(CustomTooltipData);
    this._settings = inject(SettingsService);
    this._locale = inject(LocaleService);
    this._locales = this._settings.signal("locales", []);
    this.setLocale = (code) => {
      this._locale.setLocale(code);
      localStorage.setItem("PLACEOS.locale", code);
      setTimeout(() => location.reload(), 300);
    };
    this.close = () => this._data?.close();
  }
  get active_locale() {
    return this._locale.locale;
  }
  get locales() {
    return this._locales();
  }
  static {
    this.\u0275fac = function LanguageSelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LanguageSelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LanguageSelectComponent, selectors: [["language-select"]], decls: 12, vars: 6, consts: [[1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "max-h-[65vh]", "w-74", "flex-col", "overflow-auto", "rounded-sm", "pb-3", "shadow-sm", 3, "click"], ["back", "", "type", "button", "ripple", "", 1, "border-base-300", "flex", "w-full", "items-center", "space-x-2", "border-b", "px-2", "py-3", "text-left"], [1, "text-2xl"], [1, ""], [1, "px-4", "py-2", "text-xs", "opacity-60"], ["ripple", "", 1, "flex", "h-14", "items-center", "justify-between", "space-x-8", "px-2", "text-left"], ["ripple", "", 1, "flex", "h-14", "items-center", "justify-between", "space-x-8", "px-2", "text-left", 3, "click"], [1, "hover:bg-base-200", "flex", "flex-1", "items-center", "justify-between", "rounded-sm", "p-2", "leading-tight"], [1, "bg-base-300", "rounded-sm", "px-2", "py-1", "text-xs", "opacity-60"]], template: function LanguageSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function LanguageSelectComponent_Template_div_click_0_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(1, "button", 1)(2, "icon", 2);
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(10, LanguageSelectComponent_For_11_Template, 8, 14, "button", 5, _forTrack02);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, "COMMON.LANGUAGE"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, "COMMON.LANGUAGE_SELECT"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.locales);
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LanguageSelectComponent, [{
    type: Component,
    args: [{ selector: "language-select", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex max-h-[65vh] w-74 flex-col overflow-auto rounded-sm pb-3 shadow-sm"
            (click)="close()"
        >
            <button
                back
                type="button"
                ripple
                class="border-base-300 flex w-full items-center space-x-2 border-b px-2 py-3 text-left"
            >
                <icon class="text-2xl">arrow_back</icon>
                <div class="">{{ 'COMMON.LANGUAGE' | translate }}</div>
            </button>
            <div class="px-4 py-2 text-xs opacity-60">
                {{ 'COMMON.LANGUAGE_SELECT' | translate }}
            </div>
            @for (lang of locales; track lang.id) {
                <button
                    ripple
                    (click)="setLocale(lang.id)"
                    class="flex h-14 items-center justify-between space-x-8 px-2 text-left"
                >
                    <div
                        class="hover:bg-base-200 flex flex-1 items-center justify-between rounded-sm p-2 leading-tight"
                        [class.mt-2]="(lang.name | translate) !== lang.local"
                        [class.border]="active_locale === lang.id"
                        [class.border-info]="active_locale === lang.id"
                    >
                        <div>{{ lang.name | translate }}</div>
                        @if ((lang.name | translate) !== lang.local) {
                            <div
                                class="bg-base-300 rounded-sm px-2 py-1 text-xs opacity-60"
                            >
                                {{ lang.local }}
                            </div>
                        }
                    </div>
                    <!-- <div class="text-3xl">{{ lang.flag }}</div> -->
                </button>
            }
        </div>
    `, imports: [TranslatePipe, IconComponent] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LanguageSelectComponent, { className: "LanguageSelectComponent", filePath: "libs/components/src/lib/language-tooltip.component.ts", lineNumber: 55 });
})();

// libs/components/src/lib/user-parking-tooltip.component.ts
var UserParkingTooltipComponent = class _UserParkingTooltipComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._tooltip = inject(CustomTooltipData, { optional: true });
    this.plate_number = signal(
      "",
      ...ngDevMode ? [{ debugName: "plate_number" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await firstTruthyValueFrom(this._settings.initialised);
    this.plate_number.set(this._settings.get("plate_number") || "");
  }
  save() {
    this._settings.saveUserSetting("plate_number", this.plate_number());
    notifySuccess(i18n("COMMON.PARKING_SETTINGS_SAVE"));
    this._tooltip?.close();
  }
  static {
    this.\u0275fac = function UserParkingTooltipComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserParkingTooltipComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserParkingTooltipComponent, selectors: [["user-parking-tooltip"]], decls: 14, vars: 13, consts: [[1, "border-base-300", "bg-base-100", "min-w-[20rem]", "space-y-2", "rounded-md", "border", "p-2"], [1, "border-base-300", "border-b", "text-lg", "font-medium"], [1, "flex", "flex-col"], ["for", "user-parking-plate-number"], [1, "no-subscript"], ["id", "user-parking-plate-number", 3, "ngModelChange", "ngModel", "placeholder"], ["btn", "", "ripple", "", 1, "w-full", 3, "click"]], template: function UserParkingTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2)(5, "label", 3);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "app-form-field", 4)(9, "input", 5);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275twoWayListener("ngModelChange", function UserParkingTooltipComponent_Template_input_ngModelChange_9_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.plate_number, $event) || (ctx.plate_number = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "button", 6);
        \u0275\u0275listener("click", function UserParkingTooltipComponent_Template_button_click_11_listener() {
          return ctx.save();
        });
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "COMMON.CONTROLS_PARKING"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, "BOOKINGS.PARKING_PLATE_NUMBER"));
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.plate_number);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(10, 9, "BOOKINGS.PARKING_PLATE_NUMBER"));
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 11, "COMMON.SAVE"), " ");
      }
    }, dependencies: [FormFieldComponent, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserParkingTooltipComponent, [{
    type: Component,
    args: [{ selector: "user-parking-tooltip", template: `
        <div
            class="border-base-300 bg-base-100 min-w-[20rem] space-y-2 rounded-md border p-2"
        >
            <h3 class="border-base-300 border-b text-lg font-medium">
                {{ 'COMMON.CONTROLS_PARKING' | translate }}
            </h3>
            <div class="flex flex-col">
                <label for="user-parking-plate-number">{{
                    'BOOKINGS.PARKING_PLATE_NUMBER' | translate
                }}</label>
                <app-form-field class="no-subscript">
                    <input
                        id="user-parking-plate-number"
                        [(ngModel)]="plate_number"
                        [placeholder]="
                            'BOOKINGS.PARKING_PLATE_NUMBER' | translate
                        "
                    />
                </app-form-field>
            </div>
            <button btn ripple class="w-full" (click)="save()">
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </div>
    `, imports: [FormFieldComponent, TranslatePipe, FormsModule] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserParkingTooltipComponent, { className: "UserParkingTooltipComponent", filePath: "libs/components/src/lib/user-parking-tooltip.component.ts", lineNumber: 44 });
})();

// libs/components/src/lib/work-location-tooltip.component.ts
function WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_For_2_Template_button_click_0_listener() {
      const loc_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const \u0275$index_23_r3 = \u0275\u0275nextContext(2).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setLocation(\u0275$index_23_r3, loc_r2.id));
    });
    \u0275\u0275elementStart(1, "div", 19)(2, "icon", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const loc_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(loc_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, loc_r2.name), " ");
  }
}
function WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275repeaterCreate(1, WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_For_2_Template, 7, 4, "button", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.locations());
  }
}
function WorkLocationTooltipComponent_Conditional_13_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 15);
  }
}
function WorkLocationTooltipComponent_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "icon", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 12)(5, "button", 13)(6, "div");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "icon");
    \u0275\u0275text(9, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, WorkLocationTooltipComponent_Conditional_13_For_2_ng_template_10_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(12, "div", 14);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(16, WorkLocationTooltipComponent_Conditional_13_For_2_Conditional_16_Template, 1, 0, "div", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r5 = ctx.$implicit;
    const \u0275$index_23_r3 = ctx.$index;
    const work_menu_r6 = \u0275\u0275reference(11);
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-30", ctx_r3.now > ctx_r3.timeFrom(block_r5.end_time));
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-base-200", ctx_r3.now < ctx_r3.timeFrom(block_r5.start_time) || ctx_r3.now > ctx_r3.timeFrom(block_r5.end_time))("bg-info", ctx_r3.now >= ctx_r3.timeFrom(block_r5.start_time) && ctx_r3.now <= ctx_r3.timeFrom(block_r5.end_time))("text-info-content", ctx_r3.now >= ctx_r3.timeFrom(block_r5.start_time) && ctx_r3.now <= ctx_r3.timeFrom(block_r5.end_time));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.location_icon(ctx_r3.timeFrom(block_r5.start_time)));
    \u0275\u0275advance(2);
    \u0275\u0275property("cdkMenuTriggerFor", work_menu_r6);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.location(ctx_r3.timeFrom(block_r5.start_time)), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(14, 14, ctx_r3.timeFrom(block_r5.start_time), "shortTime"), " \u2013 ", \u0275\u0275pipeBind2(15, 17, ctx_r3.timeFrom(block_r5.end_time), "shortTime"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(\u0275$index_23_r3 > 0 ? 16 : -1);
  }
}
function WorkLocationTooltipComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, WorkLocationTooltipComponent_Conditional_13_For_2_Template, 17, 20, "div", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.active_preference?.blocks);
  }
}
function WorkLocationTooltipComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "icon", 21);
    \u0275\u0275text(2, "event_busy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 22);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 2, "COMMON.WORK_LOCATION_EMPTY"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.WORK_LOCATION_EDIT_INFO"), " ");
  }
}
async function saveTodayWorkLocation(preference, index, location2) {
  const user = currentUser();
  const date = format(Date.now(), "yyyy-MM-dd");
  const new_overrides = __spreadProps(__spreadValues({}, user.work_overrides), {
    [date]: __spreadProps(__spreadValues({}, preference), {
      blocks: [
        ...preference.blocks.slice(0, index),
        __spreadProps(__spreadValues({}, preference.blocks[index]), { location: location2 }),
        ...preference.blocks.slice(index + 1)
      ]
    })
  });
  for (const key in new_overrides) {
    const key_date = parse(key, "yyyy-MM-dd", /* @__PURE__ */ new Date());
    if (!new_overrides[key].blocks.length || isBefore(key_date, addDays(startOfDay(Date.now()), -1))) {
      delete new_overrides[key];
    }
  }
  try {
    await ah(user.id, __spreadProps(__spreadValues({}, user), { work_overrides: new_overrides }));
  } catch {
    notifyError("Unable to save your work location.");
    return user.work_overrides;
  }
  reloadUserData();
  return new_overrides;
}
var WorkLocationTooltipComponent = class _WorkLocationTooltipComponent {
  constructor() {
    this._dialog = inject(Dialog);
    this._user = userSignal();
    this.locations = signal(
      [],
      ...ngDevMode ? [{ debugName: "locations" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.settings = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.overrides = signal(
      {},
      ...ngDevMode ? [{ debugName: "overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  get active_preference() {
    const date = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
    if (this.overrides()[date])
      return this.overrides()[date];
    return this.settings()?.find((pref) => pref.day_of_week === (/* @__PURE__ */ new Date()).getDay());
  }
  get now() {
    return startOfMinute(Date.now()).getTime();
  }
  ngOnInit() {
    const user = currentUser();
    this.settings.set(user.work_preferences);
    this.overrides.set(user.work_overrides);
    this.locations.set([
      { id: "wfo", name: i18n("COMMON.WORK_OFFICE"), icon: "business" },
      { id: "wfh", name: i18n("COMMON.WORK_HOME"), icon: "home" },
      { id: "aol", name: i18n("COMMON.WORK_LEAVE"), icon: "event_busy" },
      { id: "sick", name: i18n("COMMON.WORK_SICK"), icon: "sick" }
    ]);
  }
  location_icon(time) {
    return this._user().location_icon(time + 1 * 60 * 1e3);
  }
  location(time) {
    return this._user().location_name_time(time + 1 * 60 * 1e3);
  }
  timeFrom(hours) {
    return startOfMinute(set(/* @__PURE__ */ new Date(), {
      hours: Math.floor(hours),
      minutes: hours * 60 % 60,
      seconds: 0,
      milliseconds: 0
    })).getTime();
  }
  editSettings() {
    this._dialog.open(WFHSettingsModalComponent);
  }
  async setLocation(index, location2) {
    this.overrides.set(await saveTodayWorkLocation(this.active_preference, index, location2));
  }
  static {
    this.\u0275fac = function WorkLocationTooltipComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WorkLocationTooltipComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WorkLocationTooltipComponent, selectors: [["work-location-tooltip"]], decls: 15, vars: 14, consts: [["work_menu", ""], [1, "bg-base-100", "relative", "-top-12", "-right-1", "flex", "w-74", "flex-col", "overflow-hidden", "rounded-sm", "shadow-sm"], [1, "flex", "items-center", "justify-between", "px-2"], [1, "px-2", "py-4", "font-medium"], ["icon", "", "ripple", "", "appTooltipPosition", "left", 1, "hover:bg-base-200", 3, "click", "appTooltip"], [1, "px-4", "text-sm", "font-medium"], [1, "pb-2"], [1, "flex", "w-full", "flex-col", "items-center", "justify-center", "space-y-2", "p-8", "opacity-30"], [1, "relative", "flex", "items-center", "px-4", "py-2", 3, "opacity-30"], [1, "relative", "flex", "items-center", "px-4", "py-2"], [1, "bg-base-200", "z-20", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full"], [1, "text-2xl"], [1, "ml-2", "flex-1"], ["ripple", "", 1, "hover:bg-base-200", "flex", "items-center", "space-x-2", "rounded-sm", "px-2", "py-1", "font-medium", 3, "cdkMenuTriggerFor"], [1, "px-2", "text-xs", "opacity-60"], [1, "border-base-200", "absolute", "-top-2", "left-7", "h-4", "w-0", "-translate-x-px", "border-l-2", "border-dashed"], ["cdkMenu", ""], ["cdkMenuItem", ""], ["cdkMenuItem", "", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "pr-8"], [1, "text-6xl"], [1, "text-center", "text-sm"]], template: function WorkLocationTooltipComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h3", 3);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 4);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275pipe(7, "translate");
        \u0275\u0275listener("click", function WorkLocationTooltipComponent_Template_button_click_5_listener() {
          return ctx.editSettings();
        });
        \u0275\u0275elementStart(8, "icon");
        \u0275\u0275text(9, "edit_note");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "h3", 5);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(13, WorkLocationTooltipComponent_Conditional_13_Template, 3, 0, "div", 6)(14, WorkLocationTooltipComponent_Conditional_14_Template, 9, 6, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "COMMON.WORK_LOCATION"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 7, "COMMON.WORK_LOCATION_EDIT"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 9, "COMMON.WORK_LOCATION_EDIT"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 11, ctx.now, "fullDate"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.active_preference?.blocks?.length ? 13 : 14);
      }
    }, dependencies: [
      CommonModule,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      IconComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkLocationTooltipComponent, [{
    type: Component,
    args: [{ selector: "work-location-tooltip", template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex w-74 flex-col overflow-hidden rounded-sm shadow-sm"
        >
            <div class="flex items-center justify-between px-2">
                <h3 class="px-2 py-4 font-medium">
                    {{ 'COMMON.WORK_LOCATION' | translate }}
                </h3>
                <button
                    [attr.aria-label]="'COMMON.WORK_LOCATION_EDIT' | translate"
                    icon
                    ripple
                    [appTooltip]="'COMMON.WORK_LOCATION_EDIT' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="editSettings()"
                >
                    <icon>edit_note</icon>
                </button>
            </div>
            <h3 class="px-4 text-sm font-medium">
                {{ now | date: 'fullDate' }}
            </h3>
            @if (active_preference?.blocks?.length) {
                <div class="pb-2">
                    @for (
                        block of active_preference?.blocks;
                        track block;
                        let i = $index
                    ) {
                        <div
                            class="relative flex items-center px-4 py-2"
                            [class.opacity-30]="now > timeFrom(block.end_time)"
                        >
                            <div
                                class="bg-base-200 z-20 flex h-10 w-10 items-center justify-center rounded-full"
                                [class.bg-base-200]="
                                    now < timeFrom(block.start_time) ||
                                    now > timeFrom(block.end_time)
                                "
                                [class.bg-info]="
                                    now >= timeFrom(block.start_time) &&
                                    now <= timeFrom(block.end_time)
                                "
                                [class.text-info-content]="
                                    now >= timeFrom(block.start_time) &&
                                    now <= timeFrom(block.end_time)
                                "
                            >
                                <icon class="text-2xl">{{
                                    location_icon(timeFrom(block.start_time))
                                }}</icon>
                            </div>
                            <div class="ml-2 flex-1">
                                <button
                                    ripple
                                    class="hover:bg-base-200 flex items-center space-x-2 rounded-sm px-2 py-1 font-medium"
                                    [cdkMenuTriggerFor]="work_menu"
                                >
                                    <div>
                                        {{
                                            location(timeFrom(block.start_time))
                                        }}
                                    </div>
                                    <icon>expand_more</icon>
                                </button>
                                <ng-template #work_menu
                                    ><div cdkMenu>
                                        @for (loc of locations(); track loc) {
                                            <button
                                                cdkMenuItem
                                                (click)="setLocation(i, loc.id)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl">{{
                                                        loc.icon
                                                    }}</icon>
                                                    <div class="pr-8">
                                                        {{
                                                            loc.name | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                        }
                                    </div></ng-template
                                >
                                <div class="px-2 text-xs opacity-60">
                                    {{
                                        timeFrom(block.start_time)
                                            | date: 'shortTime'
                                    }}
                                    &ndash;
                                    {{
                                        timeFrom(block.end_time)
                                            | date: 'shortTime'
                                    }}
                                </div>
                            </div>
                            @if (i > 0) {
                                <div
                                    class="border-base-200 absolute -top-2 left-7 h-4 w-0 -translate-x-px border-l-2 border-dashed"
                                ></div>
                            }
                        </div>
                    }
                </div>
            } @else {
                <div
                    class="flex w-full flex-col items-center justify-center space-y-2 p-8 opacity-30"
                >
                    <icon class="text-6xl">event_busy</icon>
                    <p class="text-center text-sm">
                        {{ 'COMMON.WORK_LOCATION_EMPTY' | translate }}
                    </p>
                    <p class="text-center text-sm">
                        {{ 'COMMON.WORK_LOCATION_EDIT_INFO' | translate }}
                    </p>
                </div>
            }
        </div>
    `, imports: [
      CommonModule,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      TranslatePipe,
      IconComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WorkLocationTooltipComponent, { className: "WorkLocationTooltipComponent", filePath: "libs/components/src/lib/work-location-tooltip.component.ts", lineNumber: 208 });
})();

// libs/components/src/lib/user-controls.component.ts
function UserControlsComponent_Conditional_7_ng_template_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_7_ng_template_14_For_2_Template_button_click_0_listener() {
      const loc_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.setLocation(loc_r2.id));
    });
    \u0275\u0275elementStart(1, "div", 31)(2, "icon", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 32);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const loc_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(loc_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, loc_r2.name), " ");
  }
}
function UserControlsComponent_Conditional_7_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275repeaterCreate(1, UserControlsComponent_Conditional_7_ng_template_14_For_2_Template, 7, 4, "button", 29, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.pref_locations());
  }
}
function UserControlsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "h3", 20);
    \u0275\u0275text(2, " Today's Work Location ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21)(4, "div", 22)(5, "div", 23)(6, "icon", 24);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 25)(9, "button", 26)(10, "div");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "icon");
    \u0275\u0275text(13, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, UserControlsComponent_Conditional_7_ng_template_14_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(16, "div", 27);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const work_menu_r4 = \u0275\u0275reference(15);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.location_icon(ctx_r2.timeFrom(ctx_r2.active_block().start_time)));
    \u0275\u0275advance(2);
    \u0275\u0275property("cdkMenuTriggerFor", work_menu_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.location(ctx_r2.timeFrom(ctx_r2.active_block().start_time)), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(18, 5, ctx_r2.timeFrom(ctx_r2.active_block().start_time), "shortTime"), " \u2013 ", \u0275\u0275pipeBind2(19, 8, ctx_r2.timeFrom(ctx_r2.active_block().end_time), "shortTime"), " ");
  }
}
function UserControlsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "layers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 35);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "icon", 36);
    \u0275\u0275text(9, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.building_select);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r2.region()?.display_name || ctx_r2.region()?.name, " ");
  }
}
function UserControlsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "business");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 35);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "icon", 36);
    \u0275\u0275text(9, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.building_select);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r2.building()?.display_name || ctx_r2.building()?.name, " ");
  }
}
function UserControlsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "help");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.help_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 2, "COMMON.CONTROLS_HELP"), " ");
  }
}
function UserControlsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "share_location");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.work_location_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 2, "COMMON.WORK_LOCATION"), " ");
  }
}
function UserControlsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "mode_night");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, "chevron_right");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("border-b!", !ctx_r2.locales().length || !ctx_r2.desk_height());
    \u0275\u0275property("content", ctx_r2.accessibility_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.CONTROLS_ACCESSIBILITY"), " ");
  }
}
function UserControlsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "desk");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const desk_height_tooltip_r5 = \u0275\u0275reference(15);
    \u0275\u0275classProp("border-b!", !ctx_r2.locales().length);
    \u0275\u0275property("content", desk_height_tooltip_r5);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.CONTROLS_DESKS"), " ");
  }
}
function UserControlsComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "desk-height-presets");
  }
}
function UserControlsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "parking_sign");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 37);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon", 36);
    \u0275\u0275text(10, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("border-b!", !ctx_r2.locales().length);
    \u0275\u0275property("content", ctx_r2.parking_tooltip);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.CONTROLS_PARKING"), " ");
  }
}
function UserControlsComponent_Conditional_17_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Language ");
    \u0275\u0275elementEnd();
  }
}
function UserControlsComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "button", 13)(2, "div", 33)(3, "div", 34)(4, "icon");
    \u0275\u0275text(5, "language");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 38)(7, "div")(8, "div");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, UserControlsComponent_Conditional_17_Conditional_11_Template, 2, 0, "div", 39);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 40);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "icon", 36);
    \u0275\u0275text(18, " chevron_right ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("content", ctx_r2.language_tooltip);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 5, "COMMON.LANGUAGE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275\u0275pipeBind1(12, 7, "COMMON.LANGUAGE") !== "Language" ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(14, 9, ctx_r2.active_locale));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 11, ctx_r2.active_locale), " ");
  }
}
function UserControlsComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.newSupportTicket());
    });
    \u0275\u0275elementStart(1, "div", 33)(2, "div", 34)(3, "icon");
    \u0275\u0275text(4, "support_agent");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 37);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 1, "COMMON.CONTROLS_SUPPORT"), " ");
  }
}
function UserControlsComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.reloadPage());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.CONTROLS_NEW_VERSION"), " ");
  }
}
function UserControlsComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function UserControlsComponent_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewChangelog());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r2.changelog_available());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.version.hash, " ");
  }
}
function UserControlsComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.version.hash);
  }
}
var UserControlsComponent = class _UserControlsComponent {
  constructor() {
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._changelog = inject(ChangelogService);
    this._locale = inject(LocaleService);
    this._user = userSignal();
    this.building = this._org.active_building;
    this.region = this._org.active_region;
    this.regions = this._org.region_list;
    this.sidebar = input(
      false,
      ...ngDevMode ? [{ debugName: "sidebar" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.accessibility = settingSignal("allow_accessibility_changes", true);
    this.show_changelog = settingSignal("show_changelog", true);
    this.changelog_available = this._changelog.available;
    this.viewChangelog = () => this._changelog.view();
    this.building_select = BuildingSelectComponent;
    this.help_tooltip = HelpTooltipComponent;
    this.accessibility_tooltip = AccessibilityTooltipComponent;
    this.language_tooltip = LanguageSelectComponent;
    this.work_location_tooltip = WorkLocationTooltipComponent;
    this.parking_tooltip = UserParkingTooltipComponent;
    this.features = settingSignal("features", []);
    this._locales = this._settings.signal("locales", []);
    this._desk_height = this._settings.signal("desks.height_enabled", false);
    this._use_region = this._settings.signal("use_region", false);
    this._disable_building_select = this._settings.signal("disable_building_select", false);
    this.pref_locations = signal(
      [],
      ...ngDevMode ? [{ debugName: "pref_locations" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.work_prefs = signal(
      [],
      ...ngDevMode ? [{ debugName: "work_prefs" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.overrides = signal(
      {},
      ...ngDevMode ? [{ debugName: "overrides" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._active_preference = computed(
      () => {
        const date = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
        const day = (/* @__PURE__ */ new Date()).getDay();
        return this.overrides()[date] || this.work_prefs().find((pref) => pref.day_of_week === day);
      },
      ...ngDevMode ? [{ debugName: "_active_preference" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_index = computed(
      () => this._active_preference()?.blocks?.findIndex((_) => this.now >= this.timeFrom(_.start_time) && this.now < this.timeFrom(_.end_time)),
      ...ngDevMode ? [{ debugName: "active_index" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_block = computed(
      () => this._active_preference()?.blocks?.[this.active_index()],
      ...ngDevMode ? [{ debugName: "active_block" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.locales = this._locales;
    this.desk_height = this._desk_height;
    this.use_region = this._use_region;
    this.disable_building_select = this._disable_building_select;
  }
  location_icon(time) {
    return this.user.location_icon(time + 1 * 60 * 1e3);
  }
  location(time) {
    return this.user.location_name_time(time + 1 * 60 * 1e3);
  }
  timeFrom(hours) {
    return startOfMinute(set(/* @__PURE__ */ new Date(), {
      hours: Math.floor(hours),
      minutes: hours * 60 % 60,
      seconds: 0,
      milliseconds: 0
    })).getTime();
  }
  get user() {
    return this._user();
  }
  get groups() {
    return this.user?.groups?.join("\n") || "";
  }
  get version() {
    return VERSION;
  }
  get active_locale() {
    const locale_list = this.locales();
    const locale = this._locale.locale;
    for (const item of locale_list) {
      if (item.id === locale)
        return item.name;
    }
    return "LANGUAGE.ENGLISH";
  }
  get now() {
    return startOfMinute(Date.now()).getTime();
  }
  get has_new_version() {
    return hasNewVersion();
  }
  ngOnInit() {
    const user = currentUser();
    this.work_prefs.set(user?.work_preferences || []);
    this.overrides.set(user?.work_overrides || {});
    this.pref_locations.set([
      { id: "wfo", name: i18n("COMMON.WORK_OFFICE"), icon: "business" },
      { id: "wfh", name: i18n("COMMON.WORK_HOME"), icon: "home" },
      { id: "aol", name: i18n("COMMON.WORK_LEAVE"), icon: "event_busy" },
      { id: "sick", name: i18n("COMMON.WORK_SICK"), icon: "sick" }
    ]);
  }
  logout() {
    lo();
  }
  reloadPage() {
    location.reload();
  }
  newSupportTicket() {
    if (this._settings.get("app.external_support_url")) {
      window.open(this._settings.get("app.external_support_url"), "_blank", "noopener,noreferrer");
    } else {
      this._dialog.open(SupportTicketModalComponent);
    }
  }
  openWfhModal() {
    this._dialog.open(WFHSettingsModalComponent);
  }
  /** Set the location of the current time block for today */
  async setLocation(location2) {
    this.overrides.set(await saveTodayWorkLocation(this._active_preference(), this.active_index(), location2));
  }
  formatLabel(value) {
    return `${value.toFixed(1)}cm`;
  }
  static {
    this.\u0275fac = function UserControlsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserControlsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserControlsComponent, selectors: [["user-controls"]], inputs: { sidebar: [1, "sidebar"] }, decls: 35, vars: 32, consts: [["desk_height_tooltip", ""], ["work_menu", ""], [1, "divide-base-200", "border-base-300", "bg-base-100", "relative", "mt-1", "flex", "flex-col", "divide-y", "overflow-auto", "rounded-sm", "border", "shadow-sm"], ["avatar", "", 1, "flex", "w-full", "min-w-72", "flex-col", "items-center", "p-2"], [1, "text-2xl", 3, "user", "appTooltip"], [1, ""], [1, "truncate", "text-xs", "opacity-60"], [1, "border-base-200", "w-full", "rounded-sm", "border-y", "py-2"], ["customTooltip", "", "data", "region", 1, "relative", 3, "content"], ["customTooltip", "", 1, "relative", 3, "content"], ["customTooltip", "", 3, "content"], ["customTooltip", "", 3, "content", "border-b!"], ["customTooltip", "", 1, "border-b!", 3, "content"], ["btn", "", "ripple", "", 1, "clear", "h-14", "w-full", "text-left"], [1, "flex", "flex-col", "items-center", "p-4"], [1, "mb-4", "flex", "items-center", "justify-center", "space-x-2"], ["btn", "", "ripple", "", 1, "inverse", 3, "click"], ["btn", "", "ripple", ""], [1, "w-full", "text-xs", "opacity-60"], [1, "m-0", "border-none", "bg-none", "p-0", "text-xs", "underline", 3, "disabled"], [1, "w-full", "px-4", "pb-2", "text-sm", "font-medium"], [1, "w-full"], [1, "relative", "flex", "items-center", "px-4", "py-2"], [1, "bg-info", "text-info-content", "z-20", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full"], [1, "text-2xl"], [1, "ml-2", "flex-1"], ["ripple", "", 1, "hover:bg-base-200", "flex", "items-center", "space-x-2", "rounded-sm", "px-2", "py-1", "font-medium", 3, "cdkMenuTriggerFor"], [1, "px-2", "text-xs", "opacity-60"], ["cdkMenu", ""], ["cdkMenuItem", ""], ["cdkMenuItem", "", 3, "click"], [1, "flex", "items-center", "space-x-2"], [1, "pr-8"], [1, "flex", "w-full", "items-center", "space-x-2"], [1, "bg-base-200", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-full"], [1, "w-px", "flex-1", "truncate"], [1, "text-2xl", "opacity-60"], [1, "flex-1"], [1, "flex", "flex-1", "items-center", "justify-between", "space-x-4"], [1, "text-xs", "opacity-30"], [1, "bg-base-200", "max-w-24", "truncate", "rounded-sm", "px-2", "py-1", "text-sm", 3, "appTooltip"], ["btn", "", "ripple", "", 1, "clear", "h-14", "w-full", "text-left", 3, "click"], ["btn", "", "ripple", "", 3, "click"], [1, "m-0", "border-none", "bg-none", "p-0", "text-xs", "underline", 3, "click", "disabled"]], template: function UserControlsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
        \u0275\u0275element(2, "a-user-avatar", 4);
        \u0275\u0275elementStart(3, "div", 5);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 6);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, UserControlsComponent_Conditional_7_Template, 20, 11, "div", 7);
        \u0275\u0275conditionalCreate(8, UserControlsComponent_Conditional_8_Template, 10, 2, "div", 8);
        \u0275\u0275conditionalCreate(9, UserControlsComponent_Conditional_9_Template, 10, 2, "div", 9);
        \u0275\u0275conditionalCreate(10, UserControlsComponent_Conditional_10_Template, 11, 4, "div", 10);
        \u0275\u0275conditionalCreate(11, UserControlsComponent_Conditional_11_Template, 11, 4, "div", 10);
        \u0275\u0275conditionalCreate(12, UserControlsComponent_Conditional_12_Template, 11, 6, "div", 11);
        \u0275\u0275conditionalCreate(13, UserControlsComponent_Conditional_13_Template, 11, 6, "div", 11);
        \u0275\u0275template(14, UserControlsComponent_ng_template_14_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275conditionalCreate(16, UserControlsComponent_Conditional_16_Template, 11, 6, "div", 11);
        \u0275\u0275conditionalCreate(17, UserControlsComponent_Conditional_17_Template, 19, 13, "div", 12);
        \u0275\u0275conditionalCreate(18, UserControlsComponent_Conditional_18_Template, 8, 3, "button", 13);
        \u0275\u0275elementStart(19, "div", 14)(20, "div", 15)(21, "button", 16);
        \u0275\u0275listener("click", function UserControlsComponent_Template_button_click_21_listener() {
          return ctx.logout();
        });
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(24, UserControlsComponent_Conditional_24_Template, 3, 3, "button", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 18);
        \u0275\u0275elementContainerStart(26);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "translate");
        \u0275\u0275elementContainerEnd();
        \u0275\u0275conditionalCreate(29, UserControlsComponent_Conditional_29_Template, 2, 2, "button", 19)(30, UserControlsComponent_Conditional_30_Template, 2, 1, "span");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 18);
        \u0275\u0275text(32);
        \u0275\u0275pipe(33, "date");
        \u0275\u0275pipe(34, "date");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("border", !ctx.sidebar());
        \u0275\u0275advance(2);
        \u0275\u0275property("user", ctx.user)("appTooltip", ctx.groups);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.user?.name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.user?.email, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("wfh") && ctx.active_block() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.regions()?.length ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.disable_building_select() && !ctx.use_region() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("help") ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("wfh") ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.accessibility() ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.desk_height() ? 13 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.features().includes("parking-controls") ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.locales().length > 1 ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.features().includes("support-ticket") ? 18 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 22, "COMMON.CONTROLS_SIGN_OUT"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.has_new_version ? 24 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 24, "COMMON.CONTROLS_VERSION"), ": ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.show_changelog() ? 29 : 30);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(33, 26, ctx.version.time, "longDate"), " (", \u0275\u0275pipeBind2(34, 29, ctx.version.time, "shortTime"), ") ");
      }
    }, dependencies: [
      CommonModule,
      IconComponent,
      CustomTooltipComponent,
      TooltipDirective,
      UserAvatarComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      DeskHeightPresetsComponent,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserControlsComponent, [{
    type: Component,
    args: [{ selector: "user-controls", template: `
        <div
            class="divide-base-200 border-base-300 bg-base-100 relative mt-1 flex flex-col divide-y overflow-auto rounded-sm border shadow-sm"
            [class.border]="!sidebar()"
        >
            <div avatar class="flex w-full min-w-72 flex-col items-center p-2">
                <a-user-avatar
                    class="text-2xl"
                    [user]="user"
                    [appTooltip]="groups"
                ></a-user-avatar>
                <div class="">{{ user?.name }}</div>
                <div class="truncate text-xs opacity-60">
                    {{ user?.email }}
                </div>
            </div>
            @if (features().includes('wfh') && active_block()) {
                <div class="border-base-200 w-full rounded-sm border-y py-2">
                    <h3 class="w-full px-4 pb-2 text-sm font-medium">
                        Today's Work Location
                    </h3>
                    <div class="w-full">
                        <div class="relative flex items-center px-4 py-2">
                            <div
                                class="bg-info text-info-content z-20 flex h-10 w-10 items-center justify-center rounded-full"
                            >
                                <icon class="text-2xl">{{
                                    location_icon(
                                        timeFrom(active_block().start_time)
                                    )
                                }}</icon>
                            </div>
                            <div class="ml-2 flex-1">
                                <button
                                    ripple
                                    class="hover:bg-base-200 flex items-center space-x-2 rounded-sm px-2 py-1 font-medium"
                                    [cdkMenuTriggerFor]="work_menu"
                                >
                                    <div>
                                        {{
                                            location(
                                                timeFrom(
                                                    active_block().start_time
                                                )
                                            )
                                        }}
                                    </div>
                                    <icon>expand_more</icon>
                                </button>
                                <ng-template #work_menu
                                    ><div cdkMenu>
                                        @for (
                                            loc of pref_locations();
                                            track loc
                                        ) {
                                            <button
                                                cdkMenuItem
                                                (click)="setLocation(loc.id)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl">{{
                                                        loc.icon
                                                    }}</icon>
                                                    <div class="pr-8">
                                                        {{
                                                            loc.name | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                        }
                                    </div></ng-template
                                >
                                <div class="px-2 text-xs opacity-60">
                                    {{
                                        timeFrom(active_block().start_time)
                                            | date: 'shortTime'
                                    }}
                                    &ndash;
                                    {{
                                        timeFrom(active_block().end_time)
                                            | date: 'shortTime'
                                    }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            }
            @if (regions()?.length) {
                <div
                    customTooltip
                    [content]="building_select"
                    data="region"
                    class="relative"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>layers</icon>
                            </div>
                            <div class="w-px flex-1 truncate">
                                {{ region()?.display_name || region()?.name }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (!disable_building_select() && !use_region()) {
                <div customTooltip [content]="building_select" class="relative">
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>business</icon>
                            </div>
                            <div class="w-px flex-1 truncate">
                                {{
                                    building()?.display_name || building()?.name
                                }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (features().includes('help')) {
                <div customTooltip [content]="help_tooltip">
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>help</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.CONTROLS_HELP' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (features().includes('wfh')) {
                <div customTooltip [content]="work_location_tooltip">
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>share_location</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.WORK_LOCATION' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60"
                                >chevron_right</icon
                            >
                        </div>
                    </button>
                </div>
            }
            @if (accessibility()) {
                <div
                    customTooltip
                    [content]="accessibility_tooltip"
                    [class.border-b!]="!locales().length || !desk_height()"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>mode_night</icon>
                            </div>
                            <div class="flex-1">
                                {{
                                    'COMMON.CONTROLS_ACCESSIBILITY' | translate
                                }}
                            </div>
                            <icon class="text-2xl opacity-60"
                                >chevron_right</icon
                            >
                        </div>
                    </button>
                </div>
            }
            @if (desk_height()) {
                <div
                    customTooltip
                    [content]="desk_height_tooltip"
                    [class.border-b!]="!locales().length"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>desk</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.CONTROLS_DESKS' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            <ng-template #desk_height_tooltip>
                <desk-height-presets></desk-height-presets>
            </ng-template>

            @if (features().includes('parking-controls')) {
                <div
                    customTooltip
                    [content]="parking_tooltip"
                    [class.border-b!]="!locales().length"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>parking_sign</icon>
                            </div>
                            <div class="flex-1">
                                {{ 'COMMON.CONTROLS_PARKING' | translate }}
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }
            @if (locales().length > 1) {
                <div
                    customTooltip
                    [content]="language_tooltip"
                    class="border-b!"
                >
                    <button btn ripple class="clear h-14 w-full text-left">
                        <div class="flex w-full items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon>language</icon>
                            </div>
                            <div
                                class="flex flex-1 items-center justify-between space-x-4"
                            >
                                <div>
                                    <div>
                                        {{ 'COMMON.LANGUAGE' | translate }}
                                    </div>
                                    @if (
                                        ('COMMON.LANGUAGE' | translate) !==
                                        'Language'
                                    ) {
                                        <div class="text-xs opacity-30">
                                            Language
                                        </div>
                                    }
                                </div>
                                <div
                                    class="bg-base-200 max-w-24 truncate rounded-sm px-2 py-1 text-sm"
                                    [appTooltip]="active_locale | translate"
                                >
                                    {{ active_locale | translate }}
                                </div>
                            </div>
                            <icon class="text-2xl opacity-60">
                                chevron_right
                            </icon>
                        </div>
                    </button>
                </div>
            }

            @if (features().includes('support-ticket')) {
                <button
                    btn
                    ripple
                    class="clear h-14 w-full text-left"
                    (click)="newSupportTicket()"
                >
                    <div class="flex w-full items-center space-x-2">
                        <div
                            class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                        >
                            <icon>support_agent</icon>
                        </div>
                        <div class="flex-1">
                            {{ 'COMMON.CONTROLS_SUPPORT' | translate }}
                        </div>
                    </div>
                </button>
            }
            <div class="flex flex-col items-center p-4">
                <div class="mb-4 flex items-center justify-center space-x-2">
                    <button btn ripple class="inverse" (click)="logout()">
                        {{ 'COMMON.CONTROLS_SIGN_OUT' | translate }}
                    </button>
                    @if (has_new_version) {
                        <button btn ripple (click)="reloadPage()">
                            {{ 'COMMON.CONTROLS_NEW_VERSION' | translate }}
                        </button>
                    }
                </div>
                <div class="w-full text-xs opacity-60">
                    <ng-container>
                        {{ 'COMMON.CONTROLS_VERSION' | translate }}:
                    </ng-container>
                    @if (show_changelog()) {
                        <button
                            class="m-0 border-none bg-none p-0 text-xs underline"
                            [disabled]="!changelog_available()"
                            (click)="viewChangelog()"
                        >
                            {{ version.hash }}
                        </button>
                    } @else {
                        <span>{{ version.hash }}</span>
                    }
                </div>
                <div class="w-full text-xs opacity-60">
                    {{ version.time | date: 'longDate' }}
                    ({{ version.time | date: 'shortTime' }})
                </div>
            </div>
        </div>
    `, imports: [
      CommonModule,
      TranslatePipe,
      IconComponent,
      CustomTooltipComponent,
      TooltipDirective,
      UserAvatarComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      DeskHeightPresetsComponent
    ] }]
  }], null, { sidebar: [{ type: Input, args: [{ isSignal: true, alias: "sidebar", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserControlsComponent, { className: "UserControlsComponent", filePath: "libs/components/src/lib/user-controls.component.ts", lineNumber: 414 });
})();

// libs/components/src/lib/user-controls-sidebar.component.ts
var _c03 = ["panel"];
var _c12 = ["layer"];
var _c2 = ["*"];
function UserControlsSidebarComponent_ProjectionFallback_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 4);
    \u0275\u0275text(1, "person");
    \u0275\u0275elementEnd();
  }
}
function UserControlsSidebarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3, 0)(2, "button", 5);
    \u0275\u0275listener("click", function UserControlsSidebarComponent_Conditional_4_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7, 1);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275element(7, "user-controls", 8);
    \u0275\u0275elementStart(8, "button", 9);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275listener("click", function UserControlsSidebarComponent_Conditional_4_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(10, "icon", 4);
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("opacity-50", ctx_r1.is_open())("opacity-0", !ctx_r1.is_open());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("translate-x-0", ctx_r1.is_open())("translate-x-full", !ctx_r1.is_open());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 11, "COMMON.USER_CONTROLS"));
    \u0275\u0275advance(3);
    \u0275\u0275property("sidebar", true);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(9, 13, "COMMON.CLOSE"));
  }
}
var UserControlsSidebarComponent = class _UserControlsSidebarComponent {
  constructor() {
    this._overlay_container = inject(OverlayContainer);
    this._close_timeout = null;
    this._return_focus = null;
    this._panel = viewChild(
      "panel",
      ...ngDevMode ? [{ debugName: "_panel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._layer = viewChild(
      "layer",
      ...ngDevMode ? [{ debugName: "_layer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_open = signal(
      false,
      ...ngDevMode ? [{ debugName: "is_open" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_rendered = signal(
      false,
      ...ngDevMode ? [{ debugName: "is_rendered" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Show the sidebar and move keyboard focus into it */
  open() {
    if (this.is_open())
      return;
    if (this._close_timeout) {
      clearTimeout(this._close_timeout);
      this._close_timeout = null;
    }
    this._return_focus = document.activeElement;
    this.is_rendered.set(true);
    requestAnimationFrame(() => {
      this._layer()?.nativeElement.togglePopover?.(true);
      this.is_open.set(true);
      this._panel()?.nativeElement.focus({ preventScroll: true });
    });
  }
  /** Hide the sidebar and give focus back to the element that opened it */
  close() {
    this.is_open.set(false);
    this._return_focus?.focus();
    this._return_focus = null;
    this._close_timeout = setTimeout(() => {
      this.is_rendered.set(false);
      this._close_timeout = null;
    }, 200);
  }
  /**
   * Escape closes only the top layer. Menus, dialogs and tooltips over the
   * sidebar handle the key first, so leave it to them.
   */
  onEscape(event) {
    if (!this.is_open() || event.defaultPrevented)
      return;
    const overlays = this._overlay_container.getContainerElement();
    if (overlays.contains(event.target))
      return;
    this.close();
  }
  static {
    this.\u0275fac = function UserControlsSidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserControlsSidebarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserControlsSidebarComponent, selectors: [["user-controls-sidebar"]], viewQuery: function UserControlsSidebarComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._panel, _c03, 5)(ctx._layer, _c12, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, hostBindings: function UserControlsSidebarComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function UserControlsSidebarComponent_keydown_escape_HostBindingHandler($event) {
          return ctx.onEscape($event);
        }, \u0275\u0275resolveDocument);
      }
    }, ngContentSelectors: _c2, decls: 5, vars: 5, consts: [["layer", ""], ["panel", ""], ["icon", "", "ripple", "", "avatar", "", "type", "button", "name", "user-controls", "aria-haspopup", "dialog", 1, "bg-base-200", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full", 3, "click"], ["popover", "manual", 1, "fixed", "inset-0", "m-0", "h-full", "max-h-none", "w-full", "max-w-none", "overflow-hidden", "border-0", "bg-transparent", "p-0", "text-inherit"], [1, "text-2xl"], ["type", "button", "aria-label", "Close user controls", 1, "absolute", "inset-0", "bg-black", "transition-opacity", "duration-200", "starting:opacity-0", 3, "click"], [1, "absolute", "inset-y-0", "right-0", "flex", "max-w-full"], ["role", "dialog", "aria-modal", "true", "tabindex", "-1", "cdkTrapFocus", "", 1, "bg-base-100", "relative", "h-full", "w-80", "max-w-[100vw]", "overflow-auto", "pt-[calc(env(safe-area-inset-top)+1rem)]", "pr-[env(safe-area-inset-right)]", "pb-[env(safe-area-inset-bottom)]", "shadow-xl", "transition-transform", "duration-200", "ease-out", "focus:outline-hidden", "starting:translate-x-full"], [3, "sidebar"], ["icon", "", "default", "", "ripple", "", "type", "button", 1, "absolute", "top-[calc(env(safe-area-inset-top)+0.5rem)]", "right-[calc(env(safe-area-inset-right)+0.5rem)]", 3, "click"]], template: function UserControlsSidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "button", 2);
        \u0275\u0275pipe(1, "translate");
        \u0275\u0275listener("click", function UserControlsSidebarComponent_Template_button_click_0_listener() {
          return ctx.open();
        });
        \u0275\u0275projection(2, 0, null, UserControlsSidebarComponent_ProjectionFallback_2_Template, 2, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, UserControlsSidebarComponent_Conditional_4_Template, 12, 15, "div", 3);
      }
      if (rf & 2) {
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 3, "COMMON.USER_CONTROLS"))("aria-expanded", ctx.is_open());
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.is_rendered() ? 4 : -1);
      }
    }, dependencies: [
      CdkTrapFocus,
      IconComponent,
      UserControlsComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserControlsSidebarComponent, [{
    type: Component,
    args: [{
      selector: "user-controls-sidebar",
      template: `
        <button
            icon
            ripple
            avatar
            type="button"
            name="user-controls"
            aria-haspopup="dialog"
            class="bg-base-200 flex h-10 w-10 items-center justify-center rounded-full"
            [attr.aria-label]="'COMMON.USER_CONTROLS' | translate"
            [attr.aria-expanded]="is_open()"
            (click)="open()"
        >
            <ng-content>
                <icon class="text-2xl">person</icon>
            </ng-content>
        </button>
        @if (is_rendered()) {
            <!--
                A popover shows in the top layer, so stacking contexts of
                the host page (such as a view-transition-name) cannot hide
                it. Overlays that open from the panel show above it. The
                starting: classes animate the panel in when the popover shows.
            -->
            <div
                #layer
                popover="manual"
                class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-inherit"
            >
                <button
                    type="button"
                    aria-label="Close user controls"
                    class="absolute inset-0 bg-black transition-opacity duration-200 starting:opacity-0"
                    [class.opacity-50]="is_open()"
                    [class.opacity-0]="!is_open()"
                    (click)="close()"
                ></button>
                <div class="absolute inset-y-0 right-0 flex max-w-full">
                    <div
                        #panel
                        role="dialog"
                        aria-modal="true"
                        tabindex="-1"
                        cdkTrapFocus
                        class="bg-base-100 relative h-full w-80 max-w-[100vw] overflow-auto pt-[calc(env(safe-area-inset-top)+1rem)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] shadow-xl transition-transform duration-200 ease-out focus:outline-hidden starting:translate-x-full"
                        [attr.aria-label]="'COMMON.USER_CONTROLS' | translate"
                        [class.translate-x-0]="is_open()"
                        [class.translate-x-full]="!is_open()"
                    >
                        <user-controls [sidebar]="true"></user-controls>
                        <button
                            icon
                            default
                            ripple
                            type="button"
                            class="absolute top-[calc(env(safe-area-inset-top)+0.5rem)] right-[calc(env(safe-area-inset-right)+0.5rem)]"
                            [attr.aria-label]="'COMMON.CLOSE' | translate"
                            (click)="close()"
                        >
                            <icon class="text-2xl">close</icon>
                        </button>
                    </div>
                </div>
            </div>
        }
    `,
      imports: [
        CdkTrapFocus,
        IconComponent,
        TranslatePipe,
        UserControlsComponent
      ]
    }]
  }], null, { _panel: [{ type: ViewChild, args: ["panel", { isSignal: true }] }], _layer: [{ type: ViewChild, args: ["layer", { isSignal: true }] }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserControlsSidebarComponent, { className: "UserControlsSidebarComponent", filePath: "libs/components/src/lib/user-controls-sidebar.component.ts", lineNumber: 90 });
})();

// libs/payments/src/lib/payment-amount.pipe.ts
function currencyDigits(currency) {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency
    }).resolvedOptions().maximumFractionDigits ?? 2;
  } catch {
    return 2;
  }
}
function toMajorUnits(amount, currency) {
  return amount / 10 ** currencyDigits(currency);
}
function toMinorUnits(amount, currency) {
  return Math.round(amount * 10 ** currencyDigits(currency));
}
function formatAmount(amount, currency) {
  const code = currency?.toUpperCase() || "USD";
  try {
    return new Intl.NumberFormat(void 0, {
      style: "currency",
      currency: code
    }).format(toMajorUnits(amount || 0, code));
  } catch {
    return `${toMajorUnits(amount || 0, code).toFixed(2)} ${code}`;
  }
}
function unitKey(unit) {
  return `PAYMENTS.UNIT_${(unit || "item").toUpperCase()}`;
}
var PaymentAmountPipe = class _PaymentAmountPipe {
  transform(amount, currency) {
    return formatAmount(amount ?? 0, currency);
  }
  static {
    this.\u0275fac = function PaymentAmountPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentAmountPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "amount", type: _PaymentAmountPipe, pure: true });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentAmountPipe, [{
    type: Pipe,
    args: [{ name: "amount" }]
  }], null, null);
})();

// libs/payments/src/lib/payment-checkout-modal.component.ts
var _c04 = ["pay_button"];
var _c13 = ["reopen_button"];
var _c22 = ["stop_button"];
var _c3 = (a0) => ({ amount: a0 });
var _forTrack03 = ($index, $item) => $item.id;
function PaymentCheckoutModalComponent_Conditional_4_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 9)(1, "div", 18)(2, "div", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "amount");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "amount");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r2.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", item_r2.quantity, " \xD7 ", \u0275\u0275pipeBind2(6, 5, item_r2.unit_amount, ctx_r2.data.quote.currency), " ", \u0275\u0275pipeBind1(7, 8, ctx_r2.unit_key(item_r2.unit)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 10, item_r2.amount, ctx_r2.data.quote.currency), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "dt");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "amount");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 21)(8, "dt");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "dd");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "amount");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "PAYMENTS.SUBTOTAL"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 6, ctx_r2.data.quote.subtotal, ctx_r2.data.quote.currency), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, "PAYMENTS.TAX"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 11, ctx_r2.data.quote.tax, ctx_r2.data.quote.currency), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_4_Conditional_15_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 9)(1, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentCheckoutModalComponent_Conditional_4_Conditional_15_For_6_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.method_id, $event) || (ctx_r2.method_id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(2, "span")(3, "span", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "span", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const method_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("value", method_r6.id);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.method_id);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(method_r6.brand || method_r6.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2022\u2022\u2022\u2022 ", method_r6.last4, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", method_r6.exp_month, "/", method_r6.exp_year, " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_4_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "fieldset")(1, "legend", 22);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 23);
    \u0275\u0275repeaterCreate(5, PaymentCheckoutModalComponent_Conditional_4_Conditional_15_For_6_Template, 8, 6, "label", 9, _forTrack03);
    \u0275\u0275elementStart(7, "label", 9)(8, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentCheckoutModalComponent_Conditional_4_Conditional_15_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.method_id, $event) || (ctx_r2.method_id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "PAYMENTS.PAY_WITH"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.data.methods);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r2.new_method);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.method_id);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 6, "PAYMENTS.NEW_METHOD"), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_4_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 13)(1, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentCheckoutModalComponent_Conditional_4_Conditional_16_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.save_method, $event) || (ctx_r2.save_method = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.save_method);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "PAYMENTS.SAVE_METHOD"), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_4_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.error(), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 6)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 8);
    \u0275\u0275repeaterCreate(4, PaymentCheckoutModalComponent_Conditional_4_For_5_Template, 11, 13, "li", 9, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "dl", 10);
    \u0275\u0275conditionalCreate(7, PaymentCheckoutModalComponent_Conditional_4_Conditional_7_Template, 14, 14);
    \u0275\u0275elementStart(8, "div", 11)(9, "dt");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "dd", 12);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "amount");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(15, PaymentCheckoutModalComponent_Conditional_4_Conditional_15_Template, 11, 8, "fieldset");
    \u0275\u0275conditionalCreate(16, PaymentCheckoutModalComponent_Conditional_4_Conditional_16_Template, 4, 4, "label", 13);
    \u0275\u0275conditionalCreate(17, PaymentCheckoutModalComponent_Conditional_4_Conditional_17_Template, 2, 1, "p", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "footer", 15)(19, "button", 16);
    \u0275\u0275listener("click", function PaymentCheckoutModalComponent_Conditional_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.close());
    });
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 17, 0);
    \u0275\u0275listener("click", function PaymentCheckoutModalComponent_Conditional_4_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pay());
    });
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "amount");
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.data.description);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.data.quote.items);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.data.quote.tax > 0 ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 9, "PAYMENTS.TOTAL"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(14, 11, ctx_r2.data.quote.total, ctx_r2.data.quote.currency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.data.methods.length ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.data.can_save_method && ctx_r2.method_id() === ctx_r2.new_method ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.error() ? 17 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 14, "COMMON.CANCEL"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(26, 19, "PAYMENTS.PAY_AMOUNT", \u0275\u0275pureFunction1(22, _c3, \u0275\u0275pipeBind2(25, 16, ctx_r2.data.quote.total, ctx_r2.data.quote.currency))), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.error(), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 5)(1, "icon", 27);
    \u0275\u0275text(2, "tab_close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 28);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, PaymentCheckoutModalComponent_Conditional_5_Conditional_6_Template, 2, 1, "p", 14);
    \u0275\u0275elementStart(7, "button", 29, 1);
    \u0275\u0275listener("click", function PaymentCheckoutModalComponent_Conditional_5_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.reopen());
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementStart(11, "icon", 30);
    \u0275\u0275text(12, "open_in_new");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 31);
    \u0275\u0275listener("click", function PaymentCheckoutModalComponent_Conditional_5_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelPayment());
    });
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 10, "PAYMENTS.WINDOW_CLOSED"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.error() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("opacity-50", ctx_r2.cancelling());
    \u0275\u0275attribute("aria-disabled", ctx_r2.cancelling());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 12, "PAYMENTS.REOPEN_PAYMENT_PAGE"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("opacity-50", ctx_r2.cancelling());
    \u0275\u0275attribute("aria-disabled", ctx_r2.cancelling());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 14, "PAYMENTS.CANCEL_PAYMENT"), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 34);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementStart(6, "icon", 30);
    \u0275\u0275text(7, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "PAYMENTS.COMPLETE_IN_WINDOW"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", ctx_r2.hosted_url(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, "PAYMENTS.OPEN_PAYMENT_PAGE"), " ");
  }
}
function PaymentCheckoutModalComponent_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "PAYMENTS.PROCESSING"));
  }
}
function PaymentCheckoutModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 5);
    \u0275\u0275element(1, "app-spinner", 32);
    \u0275\u0275conditionalCreate(2, PaymentCheckoutModalComponent_Conditional_6_Conditional_2_Template, 8, 7)(3, PaymentCheckoutModalComponent_Conditional_6_Conditional_3_Template, 3, 3, "p", 28);
    \u0275\u0275elementStart(4, "button", 33, 2);
    \u0275\u0275listener("click", function PaymentCheckoutModalComponent_Conditional_6_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.stop());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.hosted_url() ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 2, "PAYMENTS.CANCEL_PAYMENT"), " ");
  }
}
var CheckoutCancelledError = class extends Error {
  constructor() {
    super("Payment cancelled");
  }
};
var PaymentWindowClosedError = class extends Error {
  constructor(payment_id, reason = "") {
    super("Payment window closed");
    this.payment_id = payment_id;
    this.reason = reason;
  }
};
var PaymentEndedError = class extends Error {
  constructor(message = "") {
    super(message || i18n("PAYMENTS.PAYMENT_FAILED"));
  }
};
var NEW_METHOD = "";
var PaymentCheckoutModalComponent = class _PaymentCheckoutModalComponent {
  constructor() {
    this._ref = inject(DialogRef);
    this._open_payment_id = "";
    this.data = inject(DIALOG_DATA);
    this.new_method = NEW_METHOD;
    this.unit_key = unitKey;
    this.method_id = signal(
      this.data.methods.find((_) => _.is_default)?.id ?? this.data.methods[0]?.id ?? NEW_METHOD,
      ...ngDevMode ? [{ debugName: "method_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.save_method = signal(
      false,
      ...ngDevMode ? [{ debugName: "save_method" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.view = signal(
      "review",
      ...ngDevMode ? [{ debugName: "view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hosted_url = signal(
      "",
      ...ngDevMode ? [{ debugName: "hosted_url" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      "",
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cancelling = signal(
      false,
      ...ngDevMode ? [{ debugName: "cancelling" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._pay_button = viewChild(
      "pay_button",
      ...ngDevMode ? [{ debugName: "_pay_button" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._reopen_button = viewChild(
      "reopen_button",
      ...ngDevMode ? [{ debugName: "_reopen_button" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._stop_button = viewChild(
      "stop_button",
      ...ngDevMode ? [{ debugName: "_stop_button" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => this._pay_button()?.nativeElement.focus());
    effect(() => this._reopen_button()?.nativeElement.focus());
    effect(() => this._stop_button()?.nativeElement.focus());
  }
  async pay() {
    const method_id = this.method_id() || void 0;
    const window_ref = method_id ? null : openPaymentWindow();
    if (!method_id && !window_ref)
      return this._popupBlocked();
    await this._run(window_ref, (options) => this.data.pay(__spreadProps(__spreadValues({}, options), {
      method_id,
      save_method: !method_id && this.save_method()
    })));
  }
  /** Open the hosted page again with a new link from the driver */
  async reopen() {
    const id = this._open_payment_id;
    if (!id || this.cancelling())
      return;
    const window_ref = openPaymentWindow();
    if (!window_ref)
      return this._popupBlocked();
    await this._run(window_ref, (options) => this.data.resume(id, options));
  }
  /**
   * Cancel the open payment and go back to the review. Stays on the open
   * payment when the cancel fails, so the user cannot pay twice.
   */
  async cancelPayment() {
    const id = this._open_payment_id;
    if (!id || this.cancelling())
      return;
    this.cancelling.set(true);
    this.error.set("");
    try {
      await this.data.cancel(id);
      this._open_payment_id = "";
      this.view.set("review");
    } catch (e) {
      this.error.set(errorMessage(e) || i18n("PAYMENTS.PAYMENT_FAILED"));
    } finally {
      this.cancelling.set(false);
    }
  }
  /** Stop waiting for the hosted page. The service cancels the payment */
  stop() {
    this._abort?.abort();
  }
  close() {
    this._ref.close();
  }
  ngOnDestroy() {
    if (this.view() === "processing")
      return this._abort?.abort();
    if (this._open_payment_id && !this.cancelling()) {
      this.data.cancel(this._open_payment_id).catch(() => null);
    }
  }
  /** Wait for a payment, then close with it or show what went wrong */
  async _run(window_ref, action) {
    this._abort = new AbortController();
    this.error.set("");
    this.hosted_url.set("");
    this.view.set("processing");
    try {
      const payment = await action({
        window: window_ref,
        signal: this._abort.signal,
        on_url: (url) => this.hosted_url.set(url)
      });
      this._open_payment_id = "";
      this._ref.close(payment);
    } catch (e) {
      window_ref?.close();
      if (e instanceof PaymentWindowClosedError) {
        this._open_payment_id = e.payment_id;
        this.view.set("closed");
        this.error.set(e.reason);
        return;
      }
      if (this._open_payment_id && !(e instanceof CheckoutCancelledError) && !(e instanceof PaymentEndedError)) {
        this.view.set("closed");
        this.error.set(errorMessage(e) || i18n("PAYMENTS.PAYMENT_FAILED"));
        return;
      }
      this._open_payment_id = "";
      this.view.set("review");
      if (!(e instanceof CheckoutCancelledError)) {
        this.error.set(errorMessage(e) || i18n("PAYMENTS.PAYMENT_FAILED"));
      }
    }
  }
  _popupBlocked() {
    this.error.set(i18n("PAYMENTS.POPUP_BLOCKED"));
  }
  static {
    this.\u0275fac = function PaymentCheckoutModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentCheckoutModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentCheckoutModalComponent, selectors: [["payment-checkout-modal"]], viewQuery: function PaymentCheckoutModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._pay_button, _c04, 5)(ctx._reopen_button, _c13, 5)(ctx._stop_button, _c22, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(3);
      }
    }, decls: 7, vars: 4, consts: [["pay_button", ""], ["reopen_button", ""], ["stop_button", ""], [1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "flex", "h-14", "w-[calc(100%-1rem)]", "min-w-[20rem]", "items-center", "rounded-sm", "p-2"], ["appDialogTitle", "", 1, "px-2", "text-xl", "font-medium"], [1, "flex", "w-md", "max-w-[85vw]", "flex-col", "items-center", "space-y-4", "p-8", "text-center"], [1, "w-md", "max-w-[85vw]", "space-y-4", "p-4"], [1, "text-sm", "opacity-70"], [1, "divide-base-200", "divide-y", "text-sm"], [1, "flex", "items-center", "gap-2", "py-2"], [1, "border-base-200", "space-y-1", "border-t", "pt-2", "text-sm"], [1, "flex", "justify-between", "text-base", "font-medium"], ["total", ""], [1, "flex", "items-center", "gap-2"], ["announce", "", 1, "bg-error/10", "text-error", "rounded-sm", "p-2", "text-sm"], [1, "bg-base-200", "sticky", "bottom-0", "m-2", "flex", "items-center", "gap-2", "rounded-sm", "p-2"], ["btn", "", "ripple", "", 1, "inverse", "bg-base-100", "flex-1", 3, "click"], ["btn", "", "ripple", "", "name", "pay", 1, "flex-1", 3, "click"], [1, "min-w-0", "flex-1"], [1, "truncate", "font-medium"], [1, "text-xs", "opacity-70"], [1, "flex", "justify-between"], [1, "mb-1", "text-sm", "font-medium"], [1, "flex", "flex-col", "gap-1"], ["type", "radio", "name", "payment-method", 3, "ngModelChange", "value", "ngModel"], [1, "capitalize"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "text-5xl", "opacity-60"], ["announce", ""], ["btn", "", "ripple", "", "name", "reopen", 3, "click"], [1, "ml-2", "text-xl"], ["btn", "", "ripple", "", "name", "cancel-payment", 1, "clear", 3, "click"], ["diameter", "32", "aria-hidden", "true"], ["btn", "", "ripple", "", 1, "clear", 3, "click"], ["btn", "", "ripple", "", "target", "_blank", "rel", "noopener", 1, "inverse", 3, "href"]], template: function PaymentCheckoutModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 3)(1, "h2", 4);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(4, PaymentCheckoutModalComponent_Conditional_4_Template, 27, 24)(5, PaymentCheckoutModalComponent_Conditional_5_Template, 16, 16, "main", 5)(6, PaymentCheckoutModalComponent_Conditional_6_Template, 8, 4, "main", 5);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "PAYMENTS.CHECKOUT_TITLE"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.view() === "review" ? 4 : ctx.view() === "closed" ? 5 : 6);
      }
    }, dependencies: [
      AnnounceDirective,
      FormsModule,
      DefaultValueAccessor,
      CheckboxControlValueAccessor,
      RadioControlValueAccessor,
      NgControlStatus,
      NgModel,
      IconComponent,
      DialogTitleDirective,
      SpinnerComponent,
      PaymentAmountPipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentCheckoutModalComponent, [{
    type: Component,
    args: [{
      selector: "payment-checkout-modal",
      template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 flex h-14 w-[calc(100%-1rem)] min-w-[20rem] items-center rounded-sm p-2"
        >
            <h2 appDialogTitle class="px-2 text-xl font-medium">
                {{ 'PAYMENTS.CHECKOUT_TITLE' | translate }}
            </h2>
        </header>
        @if (view() === 'review') {
            <main class="w-md max-w-[85vw] space-y-4 p-4">
                <p class="text-sm opacity-70">{{ data.description }}</p>
                <ul class="divide-base-200 divide-y text-sm">
                    @for (item of data.quote.items; track $index) {
                        <li class="flex items-center gap-2 py-2">
                            <div class="min-w-0 flex-1">
                                <div class="truncate font-medium">
                                    {{ item.name }}
                                </div>
                                <div class="text-xs opacity-70">
                                    {{ item.quantity }} \xD7
                                    {{
                                        item.unit_amount
                                            | amount: data.quote.currency
                                    }}
                                    {{ unit_key(item.unit) | translate }}
                                </div>
                            </div>
                            <div>
                                {{ item.amount | amount: data.quote.currency }}
                            </div>
                        </li>
                    }
                </ul>
                <dl class="border-base-200 space-y-1 border-t pt-2 text-sm">
                    @if (data.quote.tax > 0) {
                        <div class="flex justify-between">
                            <dt>{{ 'PAYMENTS.SUBTOTAL' | translate }}</dt>
                            <dd>
                                {{
                                    data.quote.subtotal
                                        | amount: data.quote.currency
                                }}
                            </dd>
                        </div>
                        <div class="flex justify-between">
                            <dt>{{ 'PAYMENTS.TAX' | translate }}</dt>
                            <dd>
                                {{
                                    data.quote.tax | amount: data.quote.currency
                                }}
                            </dd>
                        </div>
                    }
                    <div class="flex justify-between text-base font-medium">
                        <dt>{{ 'PAYMENTS.TOTAL' | translate }}</dt>
                        <dd total>
                            {{ data.quote.total | amount: data.quote.currency }}
                        </dd>
                    </div>
                </dl>
                @if (data.methods.length) {
                    <fieldset>
                        <legend class="mb-1 text-sm font-medium">
                            {{ 'PAYMENTS.PAY_WITH' | translate }}
                        </legend>
                        <div class="flex flex-col gap-1">
                            @for (method of data.methods; track method.id) {
                                <label class="flex items-center gap-2 py-2">
                                    <input
                                        type="radio"
                                        name="payment-method"
                                        [value]="method.id"
                                        [(ngModel)]="method_id"
                                    />
                                    <span>
                                        <span class="capitalize">{{
                                            method.brand || method.type
                                        }}</span>
                                        \u2022\u2022\u2022\u2022 {{ method.last4 }}
                                        <span class="text-xs opacity-70">
                                            {{ method.exp_month }}/{{
                                                method.exp_year
                                            }}
                                        </span>
                                    </span>
                                </label>
                            }
                            <label class="flex items-center gap-2 py-2">
                                <input
                                    type="radio"
                                    name="payment-method"
                                    [value]="new_method"
                                    [(ngModel)]="method_id"
                                />
                                {{ 'PAYMENTS.NEW_METHOD' | translate }}
                            </label>
                        </div>
                    </fieldset>
                }
                @if (data.can_save_method && method_id() === new_method) {
                    <label class="flex items-center gap-2">
                        <input type="checkbox" [(ngModel)]="save_method" />
                        {{ 'PAYMENTS.SAVE_METHOD' | translate }}
                    </label>
                }
                @if (error()) {
                    <p
                        announce
                        class="bg-error/10 text-error rounded-sm p-2 text-sm"
                    >
                        {{ error() }}
                    </p>
                }
            </main>
            <footer
                class="bg-base-200 sticky bottom-0 m-2 flex items-center gap-2 rounded-sm p-2"
            >
                <button
                    btn
                    ripple
                    class="inverse bg-base-100 flex-1"
                    (click)="close()"
                >
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button
                    #pay_button
                    btn
                    ripple
                    name="pay"
                    class="flex-1"
                    (click)="pay()"
                >
                    {{
                        'PAYMENTS.PAY_AMOUNT'
                            | translate
                                : {
                                      amount:
                                          data.quote.total
                                          | amount: data.quote.currency,
                                  }
                    }}
                </button>
            </footer>
        } @else if (view() === 'closed') {
            <main
                class="flex w-md max-w-[85vw] flex-col items-center space-y-4 p-8 text-center"
            >
                <icon class="text-5xl opacity-60">tab_close</icon>
                <p announce>{{ 'PAYMENTS.WINDOW_CLOSED' | translate }}</p>
                @if (error()) {
                    <p
                        announce
                        class="bg-error/10 text-error rounded-sm p-2 text-sm"
                    >
                        {{ error() }}
                    </p>
                }
                <button
                    #reopen_button
                    btn
                    ripple
                    name="reopen"
                    [class.opacity-50]="cancelling()"
                    [attr.aria-disabled]="cancelling()"
                    (click)="reopen()"
                >
                    {{ 'PAYMENTS.REOPEN_PAYMENT_PAGE' | translate }}
                    <icon class="ml-2 text-xl">open_in_new</icon>
                </button>
                <button
                    btn
                    ripple
                    name="cancel-payment"
                    class="clear"
                    [class.opacity-50]="cancelling()"
                    [attr.aria-disabled]="cancelling()"
                    (click)="cancelPayment()"
                >
                    {{ 'PAYMENTS.CANCEL_PAYMENT' | translate }}
                </button>
            </main>
        } @else {
            <main
                class="flex w-md max-w-[85vw] flex-col items-center space-y-4 p-8 text-center"
            >
                <app-spinner diameter="32" aria-hidden="true"></app-spinner>
                @if (hosted_url()) {
                    <p announce>
                        {{ 'PAYMENTS.COMPLETE_IN_WINDOW' | translate }}
                    </p>
                    <a
                        btn
                        ripple
                        class="inverse"
                        target="_blank"
                        rel="noopener"
                        [href]="hosted_url()"
                    >
                        {{ 'PAYMENTS.OPEN_PAYMENT_PAGE' | translate }}
                        <icon class="ml-2 text-xl">open_in_new</icon>
                    </a>
                } @else {
                    <p announce>{{ 'PAYMENTS.PROCESSING' | translate }}</p>
                }
                <button #stop_button btn ripple class="clear" (click)="stop()">
                    {{ 'PAYMENTS.CANCEL_PAYMENT' | translate }}
                </button>
            </main>
        }
    `,
      imports: [
        AnnounceDirective,
        FormsModule,
        IconComponent,
        DialogTitleDirective,
        SpinnerComponent,
        PaymentAmountPipe,
        TranslatePipe
      ]
    }]
  }], () => [], { _pay_button: [{ type: ViewChild, args: ["pay_button", { isSignal: true }] }], _reopen_button: [{ type: ViewChild, args: ["reopen_button", { isSignal: true }] }], _stop_button: [{ type: ViewChild, args: ["stop_button", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentCheckoutModalComponent, { className: "PaymentCheckoutModalComponent", filePath: "libs/payments/src/lib/payment-checkout-modal.component.ts", lineNumber: 305 });
})();
function openPaymentWindow() {
  const window_ref = window.open("", "placeos-payment", "popup,width=520,height=760");
  if (window_ref)
    window_ref.opener = null;
  return window_ref;
}

// libs/payments/src/lib/payment.types.ts
var FINAL_PAYMENT_STATES = [
  "succeeded",
  "partially_refunded",
  "refunded",
  "cancelled",
  "failed"
];

// libs/payments/src/lib/payments.service.ts
var PAYMENT_BINDING = "payments";
var PAYMENT_MODULE = "Payments";
var PAYMENT_CHECKOUT = new InjectionToken("PAYMENT_CHECKOUT", { factory: () => false });
var LOCAL_HOSTS = /* @__PURE__ */ new Set(["localhost", "127.0.0.1", "[::1]"]);
function isPaymentContext({ isSecureContext, location: location2 } = window) {
  return isSecureContext || LOCAL_HOSTS.has(location2.hostname);
}
var POLL_INTERVAL_MS = 2e3;
var MAX_POLLS = 450;
var MAX_FAILED_CHECKS = 3;
var CAPTURE_ATTEMPTS = 3;
var CAPTURE_RETRY_MS = 1e3;
var PaymentsService = class _PaymentsService {
  constructor() {
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._checkout = inject(PAYMENT_CHECKOUT);
    this._secure = isPaymentContext();
    this.is_enabled = computed(
      () => {
        this._org.active_building();
        return this._org.initialised() && this.enabled;
      },
      ...ngDevMode ? [{ debugName: "is_enabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._config = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_config" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => this.is_enabled() ? { building: this._org.active_building()?.id } : void 0,
      loader: () => this.call("get_config")
    }));
    this.config = computed(
      () => this._config.hasValue() ? this._config.value() : null,
      ...ngDevMode ? [{ debugName: "config" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.config_error = computed(
      () => {
        const error = this._config.error();
        return error ? errorMessage(error) || `${error}` : "";
      },
      ...ngDevMode ? [{ debugName: "config_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.privileged = computed(
      () => !!this.config()?.privileged,
      ...ngDevMode ? [{ debugName: "privileged" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currency = computed(
      () => this.config()?.currency || this._org.currency_code,
      ...ngDevMode ? [{ debugName: "currency" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /**
   * Whether the active building or the organisation has a payment driver,
   * and the page is in a secure context or on a local host
   */
  get enabled() {
    return !!this._module;
  }
  /** Whether new bookings and events in this app take a payment */
  get can_checkout() {
    return this._checkout && this.enabled;
  }
  /** Payment driver module. `null` without a driver or a secure context */
  get _module() {
    if (!this._secure)
      return null;
    return this._org.module?.(PAYMENT_BINDING, PAYMENT_MODULE) ?? null;
  }
  /** Whether the driver supports the optional feature */
  hasCapability(capability) {
    return !!this.config()?.capabilities?.includes(capability);
  }
  /** Call a method of the payment driver with type checked arguments */
  async call(method, ...args) {
    const mod = this._module;
    if (!mod)
      throw i18n("PAYMENTS.NOT_ENABLED");
    return mod.execute(method, args).catch((e) => {
      const msg = e?.msg;
      throw typeof msg === "string" && msg ? msg : e;
    });
  }
  /**
   * Show the price of the items and ask the user to pay. Resolves when the
   * payment is authorized, the user cancels or the items are free.
   * Rejects when the driver fails.
   */
  async checkout(details) {
    if (!details.items.length)
      return { status: "free" };
    const quote = await this.call("quote", details.items);
    if (quote.total <= 0)
      return { status: "free" };
    const methods = this.hasCapability("saved_methods") ? await this.call("list_payment_methods").catch(() => []) : [];
    const keys = checkoutKeys();
    const data = {
      quote,
      description: details.description,
      methods,
      can_save_method: this.hasCapability("saved_methods"),
      pay: (options) => this._pay(details, quote, options, keys),
      resume: (id, options) => this._resume(id, options),
      cancel: (id) => this.call("cancel_payment", id)
    };
    const ref = this._dialog.open(PaymentCheckoutModalComponent, { data, disableClose: true });
    const payment = await new Promise((resolve) => ref.closed.subscribe((result) => resolve(result)));
    return payment ? { status: "paid", payment } : { status: "cancelled" };
  }
  /**
   * Take an authorized payment and link it to the saved booking or event.
   * The items of `exclude_resource_ids` are not taken, e.g. rooms that
   * declined. Tries again after a failure, as a repeated capture is safe.
   */
  async capture(payment, reference, exclude_resource_ids = []) {
    for (let attempt = 1; ; attempt++) {
      try {
        return await this.call("capture_payment", payment.id, reference, exclude_resource_ids);
      } catch (e) {
        if (attempt >= CAPTURE_ATTEMPTS)
          throw e;
        await delay(CAPTURE_RETRY_MS * attempt);
      }
    }
  }
  /** Release or refund a payment, e.g. when the booking fails to save */
  cancel(payment) {
    return this.call("cancel_payment", payment.id);
  }
  /**
   * Release the payment of a booking that did not save. Resolves with the
   * error to show: `error`, or when the release also fails, a message with
   * the payment ID, so the user can ask support to release the payment
   */
  release(payment, error) {
    return this.cancel(payment).then(() => error, (e) => i18n("PAYMENTS.RELEASE_FAILED", {
      id: payment.id,
      error: errorMessage(e) || e
    }));
  }
  /**
   * Open the hosted page to add a payment method. Resolves when the user
   * closes the page. Throws when the browser blocks the window.
   */
  async addPaymentMethod(window_ref = this.openWindow()) {
    if (!window_ref)
      throw i18n("PAYMENTS.POPUP_BLOCKED");
    const session = await this.call("create_setup_session", completeUrl("setup")).catch((e) => {
      window_ref.close();
      throw e;
    });
    window_ref.location.href = session.url;
    await waitForClose(window_ref);
  }
  /**
   * Open an empty window for a hosted page. Call it in a click handler, so
   * the browser does not block it. `null` when the browser blocks it.
   */
  openWindow() {
    return openPaymentWindow();
  }
  /**
   * Complete an open payment of the user on a new link to the hosted page,
   * then take it for its reference. Only use it for a payment with a
   * `reference`, so that the user does not pay for nothing. Resolves with
   * the latest payment, also when the user closes the page first. Throws
   * when the browser blocks the window, as the user cannot see the page.
   */
  async completePayment(payment, window_ref = this.openWindow()) {
    const reference = payment.reference;
    if (!reference)
      throw i18n("PAYMENTS.NO_REFERENCE");
    if (!window_ref)
      throw i18n("PAYMENTS.POPUP_BLOCKED");
    const result = await this._resume(payment.id, {
      window: window_ref,
      cancel: false
    }).catch((e) => {
      if (e instanceof PaymentWindowClosedError || e instanceof PaymentEndedError || e instanceof CheckoutCancelledError) {
        return this.call("get_payment", payment.id);
      }
      throw e;
    });
    return result.status === "authorized" ? this.capture(result, reference) : result;
  }
  /**
   * Wait for a payment to reach a final or authorized state. Throws
   * `PaymentWindowClosedError` when the user closes the hosted page first,
   * and leaves the payment open. Throws `CheckoutCancelledError` and
   * cancels the payment when the signal aborts or the wait times out.
   * When that cancel fails, throws `PaymentWindowClosedError` with the
   * error, so the user can reopen or cancel the payment again.
   */
  async waitForPayment(id, { window: window_ref, signal: signal2, cancel = true } = {}) {
    const stop = () => this._release(id, cancel);
    let closed_checks = 0;
    let failed_checks = 0;
    for (let i = 0; i < MAX_POLLS; i++) {
      if (signal2?.aborted)
        break;
      const payment = await this.call("get_payment", id).catch(async (e) => {
        if (++failed_checks < MAX_FAILED_CHECKS)
          return null;
        await stop();
        if (cancel)
          throw new PaymentEndedError(errorMessage(e));
        throw e;
      });
      if (signal2?.aborted)
        break;
      if (payment)
        failed_checks = 0;
      if (payment && isComplete(payment))
        return payment;
      if (window_ref?.closed && ++closed_checks > 2) {
        throw new PaymentWindowClosedError(id);
      }
      await delay(POLL_INTERVAL_MS, signal2);
    }
    await stop();
    throw new CheckoutCancelledError();
  }
  async _pay(details, quote, options, keys) {
    const key = keys.next(`${options.method_id}:${!!options.save_method}`);
    const session = await this.call("create_checkout", {
      idempotency_key: key,
      items: details.items,
      expected_total: quote.total,
      description: details.description,
      payment_method_id: options.method_id,
      save_method: options.save_method,
      return_url: completeUrl("success"),
      cancel_url: completeUrl("cancel")
    }).catch((e) => {
      options.window?.close();
      throw e;
    });
    keys.done(key);
    return this._waitOnHostedPage(session.payment_id, session.url, options);
  }
  /**
   * Get a new link to the hosted page of an open payment and wait for it.
   * The provider can complete the payment after the user closes the page,
   * so a payment that is already complete resolves with no new link.
   */
  async _resume(id, options) {
    const close = (e) => {
      options.window?.close();
      throw e;
    };
    const settle = (request) => request.catch((e) => options.signal?.aborted ? null : close(e));
    const stopped = async () => {
      options.window?.close();
      await this._release(id, options.cancel !== false);
      throw new CheckoutCancelledError();
    };
    const current = await settle(this.call("get_payment", id));
    if (options.signal?.aborted || !current)
      return stopped();
    if (isComplete(current)) {
      options.window?.close();
      return paidOrThrow(current);
    }
    const session = await settle(this.call("get_payment_link", id, completeUrl("success")).catch((e) => this._completeOrThrow(id, e)));
    if (options.signal?.aborted || !session)
      return stopped();
    if ("status" in session) {
      options.window?.close();
      return paidOrThrow(session);
    }
    return this._waitOnHostedPage(id, session.url, options);
  }
  /**
   * The payment when it is complete, else throws `error`. The provider can
   * complete a payment after a check, and then refuses a new link to it.
   */
  async _completeOrThrow(id, error) {
    const payment = await this.call("get_payment", id).catch(() => null);
    if (payment && isComplete(payment))
      return payment;
    throw error;
  }
  /** Show the hosted page when there is one, then wait for the payment */
  async _waitOnHostedPage(id, url, options) {
    if (url) {
      if (options.window)
        options.window.location.href = url;
      options.on_url?.(url);
    } else
      options.window?.close();
    const payment = await this.waitForPayment(id, {
      window: options.window,
      signal: options.signal,
      cancel: options.cancel
    });
    return paidOrThrow(payment);
  }
  /**
   * Cancel a payment that the app stops waiting for. When the cancel
   * fails, throws `PaymentWindowClosedError`, as the payment is still open.
   */
  async _release(id, cancel) {
    if (!cancel)
      return;
    await this.call("cancel_payment", id).catch((e) => {
      throw new PaymentWindowClosedError(id, errorMessage(e) || i18n("PAYMENTS.PAYMENT_FAILED"));
    });
  }
  static {
    this.\u0275fac = function PaymentsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentsService, factory: _PaymentsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function checkoutKeys() {
  let last = null;
  return {
    next(options) {
      if (last?.options !== options) {
        last = { options, key: crypto.randomUUID() };
      }
      return last.key;
    },
    done(key) {
      if (last?.key === key)
        last = null;
    }
  };
}
function paidOrThrow(payment) {
  if (payment.status === "authorized" || payment.status === "succeeded") {
    return payment;
  }
  if (payment.status === "partially_refunded") {
    throw new PaymentWindowClosedError(payment.id, i18n("PAYMENTS.PAYMENT_FAILED"));
  }
  throw new PaymentEndedError();
}
function isComplete(payment) {
  return payment.status === "authorized" || FINAL_PAYMENT_STATES.includes(payment.status);
}
function completeUrl(state) {
  const url = new URL("assets/payment-complete.html", document.baseURI);
  url.searchParams.set("state", state);
  return url.href;
}
function delay(ms, signal2) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal2?.addEventListener("abort", () => {
      clearTimeout(timer);
      resolve();
    });
  });
}
async function waitForClose(window_ref) {
  if (!window_ref)
    return;
  for (let i = 0; i < 1800 && !window_ref.closed; i++) {
    await delay(1e3);
  }
}

// apps/concierge/src/app/ui/app-sidebar.component.ts
var _c05 = (a0) => ({ count: a0 });
var _c14 = () => ["/"];
var _c23 = (a0) => ({ paths: a0, queryParams: "subset", matrixParams: "ignored", fragment: "ignored" });
var _forTrack04 = ($index, $item) => $item.id;
function ApplicationSidebarComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 1);
    \u0275\u0275element(1, "img", 10);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(5, _c14));
    \u0275\u0275advance();
    \u0275\u0275property("source", ctx_r1.logo())("alt", \u0275\u0275pipeBind1(2, 3, "COMMON.HOME"));
  }
}
function ApplicationSidebarComponent_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "hr", 11);
  }
}
function ApplicationSidebarComponent_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function ApplicationSidebarComponent_For_3_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const group_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleGroup(group_r4.id));
    });
    \u0275\u0275elementStart(1, "div", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "icon", 17);
    \u0275\u0275text(5, " arrow_drop_down ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-expanded", !ctx_r1.collapsed()[group_r4.id])("aria-controls", "nav-group-" + group_r4.id);
    \u0275\u0275advance();
    \u0275\u0275styleProp("letter-spacing", "0.125rem");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 7, group_r4.name), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("-rotate-90", ctx_r1.collapsed()[group_r4.id]);
  }
}
function ApplicationSidebarComponent_For_3_For_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const link_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, link_r5.name));
  }
}
function ApplicationSidebarComponent_For_3_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "icon", 19);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, ApplicationSidebarComponent_For_3_For_4_Conditional_5_Template, 3, 3, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const link_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("rounded-r-full", !ctx_r1.rail())("pr-2", !ctx_r1.rail())("pl-3", !ctx_r1.rail())("justify-center", ctx_r1.rail());
    \u0275\u0275property("routerLink", link_r5.route)("routerLinkActiveOptions", \u0275\u0275pureFunction1(18, _c23, link_r5.exact ? "exact" : "subset"))("appTooltip", ctx_r1.rail() ? \u0275\u0275pipeBind1(1, 14, link_r5.name) : "");
    \u0275\u0275attribute("aria-label", ctx_r1.rail() ? \u0275\u0275pipeBind1(2, 16, link_r5.name) : null);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(link_r5.icon);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.rail() ? 5 : -1);
  }
}
function ApplicationSidebarComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ApplicationSidebarComponent_For_3_Conditional_0_Template, 1, 0, "hr", 11)(1, ApplicationSidebarComponent_For_3_Conditional_1_Template, 6, 9, "button", 12);
    \u0275\u0275elementStart(2, "section", 13);
    \u0275\u0275repeaterCreate(3, ApplicationSidebarComponent_For_3_For_4_Template, 6, 20, "a", 14, _forTrack04);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.rail() ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("contract-collapsed", !ctx_r1.rail() && ctx_r1.collapsed()[group_r4.id]);
    \u0275\u0275property("id", "nav-group-" + group_r4.id)("inert", !ctx_r1.rail() && ctx_r1.collapsed()[group_r4.id]);
    \u0275\u0275advance();
    \u0275\u0275repeater(group_r4.children);
  }
}
var REPORTS_GROUP = "reports";
var PAYMENTS_GROUP = "payments";
var ADMIN_GROUPS = ["placeos_admin", "placeos_support"];
var collapsed_groups = signal(
  {},
  ...ngDevMode ? [{ debugName: "collapsed_groups" }] : (
    /* istanbul ignore next */
    []
  )
);
var RAIL_KEY = "PLACEOS.concierge.sidebar_rail";
var rail_mode = signal(
  readRailMode(),
  ...ngDevMode ? [{ debugName: "rail_mode" }] : (
    /* istanbul ignore next */
    []
  )
);
function readRailMode() {
  try {
    return localStorage.getItem(RAIL_KEY) === "true";
  } catch {
    return false;
  }
}
var SIDEBAR_GROUPS = [
  {
    id: "bookings",
    name: "APP.CONCIERGE.MENU_BOOKINGS",
    children: [
      {
        id: "spaces",
        name: "APP.CONCIERGE.MENU_ROOM_BOOKINGS",
        route: ["/book/rooms"],
        icon: "meeting_room"
      },
      {
        id: "desks",
        name: "APP.CONCIERGE.MENU_DESK_BOOKINGS",
        route: ["/book/desks/events"],
        icon: "desk"
      },
      {
        id: "parking",
        alt_features: ["parking-bookings"],
        name: "APP.CONCIERGE.MENU_PARKING_BOOKINGS",
        route: ["/book/parking/events"],
        icon: "local_parking"
      },
      {
        id: "lockers",
        name: "APP.CONCIERGE.MENU_LOCKER_BOOKINGS",
        route: ["/book/lockers/events"],
        icon: "lock"
      },
      {
        id: "assets",
        name: "APP.CONCIERGE.MENU_ASSET_BOOKINGS",
        route: ["/book/assets/list/requests"],
        icon: "inventory_2"
      },
      {
        id: "catering",
        name: "APP.CONCIERGE.MENU_CATERING_BOOKINGS",
        route: ["/book/catering/orders"],
        icon: "restaurant"
      },
      {
        id: "visitors",
        name: "APP.CONCIERGE.MENU_VISITOR_BOOKINGS",
        route: ["/book/visitors"],
        icon: "badge"
      },
      {
        id: "visitor-rules",
        name: "APP.CONCIERGE.MENU_VISITOR_RULES",
        route: ["/book/visitors/rules"],
        icon: "rule"
      }
    ]
  },
  {
    id: "facilities",
    name: "APP.CONCIERGE.MENU_MANAGEMENT",
    admin_only: true,
    children: [
      {
        id: "zones",
        name: "APP.CONCIERGE.MENU_MANAGE_ZONES",
        route: ["/zone-management"],
        icon: "business"
      },
      {
        id: "maps",
        name: "APP.CONCIERGE.MENU_MANAGE_MAPS",
        route: ["/map-management"],
        icon: "map"
      },
      {
        id: "spaces",
        name: "APP.CONCIERGE.MENU_MANAGE_ROOMS",
        route: ["/room-management"],
        icon: "meeting_room"
      },
      {
        id: "desks",
        name: "APP.CONCIERGE.MENU_MANAGE_DESKS",
        route: ["/book/desks/manage"],
        icon: "desk"
      },
      {
        id: "parking",
        alt_features: ["parking-manage"],
        name: "APP.CONCIERGE.MENU_MANAGE_PARKING",
        route: ["/book/parking/manage"],
        icon: "local_parking"
      },
      {
        id: "lockers",
        name: "APP.CONCIERGE.MENU_MANAGE_LOCKERS",
        route: ["/book/lockers/manage"],
        icon: "lock"
      },
      {
        id: "catering",
        name: "APP.CONCIERGE.MENU_MANAGE_CATERING",
        route: ["/book/catering/menu"],
        icon: "menu_book"
      },
      {
        id: "points",
        name: "APP.CONCIERGE.MENU_MANAGE_POINTS",
        route: ["/points-management"],
        icon: "stars"
      },
      {
        id: "emergency-contacts",
        name: "APP.CONCIERGE.MENU_MANAGE_CONTACTS",
        route: ["/users/staff/emergency-contacts"],
        icon: "contact_emergency"
      },
      {
        id: "points-of-interest",
        name: "APP.CONCIERGE.MENU_MANAGE_MAP_FEATURES",
        route: ["/points-of-interest"],
        icon: "pin_drop"
      },
      {
        id: "url-management",
        name: "APP.CONCIERGE.MENU_MANAGE_URLS",
        route: ["/url-management"],
        icon: "link"
      },
      {
        id: "email-templates",
        name: "APP.CONCIERGE.MENU_MANAGE_EMAILS",
        route: ["/email-templates"],
        icon: "mail"
      },
      {
        id: "deals-n-offers",
        name: "APP.CONCIERGE.MENU_MANAGE_DEALS",
        route: ["/deals-n-offers"],
        icon: "local_offer"
      }
    ]
  },
  {
    id: "devices",
    name: "APP.CONCIERGE.MENU_DEVICES",
    admin_only: true,
    children: [
      {
        id: "remote-setup",
        name: "APP.CONCIERGE.MENU_MANAGE_REMOTE_SETUP",
        route: ["/remote-setup"],
        icon: "qr_code_scanner"
      },
      {
        id: "remote-debug",
        name: "APP.CONCIERGE.MENU_MANAGE_REMOTE_DEBUG",
        route: ["/remote-debug"],
        icon: "bug_report",
        // The page is for PlaceOS admin and support users only
        groups: ["placeos_admin", "placeos_support"]
      }
    ]
  },
  {
    id: "other",
    name: "APP.CONCIERGE.MENU_OTHER",
    children: [
      {
        id: "assets",
        name: "APP.CONCIERGE.MENU_ASSETS",
        route: ["/book/assets/list/items"],
        icon: "vibration"
      },
      {
        id: "internal-users",
        name: "APP.CONCIERGE.MENU_USER_LIST",
        route: ["/users/staff"],
        icon: "assignment_ind",
        exact: true
      },
      {
        id: "events",
        name: "APP.CONCIERGE.MENU_EVENTS",
        route: ["/entertainment/events"],
        icon: "confirmation_number"
      },
      {
        id: "surveys",
        name: "APP.CONCIERGE.MENU_SURVEYS",
        route: ["/surveys"],
        icon: "add_reaction"
      }
    ]
  },
  {
    id: PAYMENTS_GROUP,
    name: "APP.CONCIERGE.MENU_PAYMENTS",
    children: [
      {
        id: "payments",
        name: "APP.CONCIERGE.MENU_PAYMENT_LIST",
        route: ["/payments/list"],
        icon: "payments"
      },
      {
        id: "payment-invoices",
        alt_features: ["payments"],
        name: "APP.CONCIERGE.MENU_PAYMENT_INVOICES",
        route: ["/payments/invoices"],
        icon: "receipt_long"
      },
      {
        id: "payment-products",
        alt_features: ["payments"],
        name: "APP.CONCIERGE.MENU_PAYMENT_PRODUCTS",
        route: ["/payments/products"],
        icon: "sell"
      }
    ]
  },
  {
    id: REPORTS_GROUP,
    name: "APP.CONCIERGE.MENU_REPORTS",
    children: [
      {
        id: "attendance-report",
        name: "APP.CONCIERGE.MENU_REPORT_SITE_ATTENDANCE",
        route: ["/reports/attendance"],
        icon: "groups"
      },
      {
        id: "booking-report",
        name: "APP.CONCIERGE.MENU_REPORT_ROOMS",
        route: ["/reports/bookings"],
        icon: "meeting_room"
      },
      {
        id: "desk-report",
        name: "APP.CONCIERGE.MENU_REPORT_DESKS",
        route: ["/reports/desks"],
        icon: "desk"
      },
      {
        id: "parking-report",
        name: "APP.CONCIERGE.MENU_REPORT_PARKING",
        route: ["/reports/parking"],
        icon: "local_parking"
      },
      {
        id: "lockers-report",
        name: "APP.CONCIERGE.MENU_REPORT_LOCKERS",
        route: ["/reports/lockers"],
        icon: "lock"
      },
      {
        id: "catering-report",
        name: "APP.CONCIERGE.MENU_REPORT_CATERING",
        route: ["/reports/catering"],
        icon: "room_service"
      },
      {
        id: "contact-tracing-report",
        name: "APP.CONCIERGE.MENU_REPORT_CONTACT_TRACING",
        route: ["/reports/contact-tracing"],
        icon: "connect_without_contact"
      },
      {
        id: "assets-report",
        name: "APP.CONCIERGE.MENU_REPORT_ASSETS",
        route: ["/reports/assets"],
        icon: "inventory_2"
      },
      {
        id: "visitors-report",
        name: "APP.CONCIERGE.MENU_REPORT_VISITORS",
        route: ["/reports/visitors"],
        icon: "badge"
      },
      {
        id: "user-report",
        name: "APP.CONCIERGE.MENU_REPORT_USER",
        route: ["/reports/user"],
        icon: "person_search"
      }
    ]
  }
];
var ApplicationSidebarComponent = class _ApplicationSidebarComponent extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._settings = inject(SettingsService);
    this._org = inject(OrganisationService);
    this._element_ref = inject(ElementRef);
    this._shortcuts = inject(KeyboardShortcutsService);
    this._payments = inject(PaymentsService);
    this.collapsed = collapsed_groups;
    this.rail = rail_mode.asReadonly();
    this.user = userSignal();
    this.group_count = computed(
      () => this.user().groups?.length || 0,
      ...ngDevMode ? [{ debugName: "group_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logo = themedLogo();
    this._is_admin = computed(
      () => {
        const groups = user_group_names();
        const admin_group = this._settings.get("app.admin_group") || "admin";
        return [admin_group, ...ADMIN_GROUPS].some((_) => groups.includes(_));
      },
      ...ngDevMode ? [{ debugName: "_is_admin" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._custom_reports = computed(
      () => {
        const reports = this._settings.get("app.custom_reports") || [];
        return reports.map(({ id, name, icon }) => ({
          id: `custom-${id}`,
          name,
          route: ["/reports", id],
          icon: icon || "insert_chart"
        }));
      },
      ...ngDevMode ? [{ debugName: "_custom_reports" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.groups = computed(
      () => {
        if (!this._org.initialised())
          return [];
        return SIDEBAR_GROUPS.flatMap((group) => {
          if (group.admin_only && !this._is_admin())
            return [];
          if (group.id === PAYMENTS_GROUP && !this._payments.is_enabled()) {
            return [];
          }
          const children = group.children.filter((_) => this._canView(_));
          if (group.id === REPORTS_GROUP) {
            children.push(...this._custom_reports());
          }
          return children.length ? [__spreadProps(__spreadValues({}, group), { children })] : [];
        });
      },
      ...ngDevMode ? [{ debugName: "groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    await this._org.waitUntilInitialised();
    this.timeout("scroll", () => this._scrollToActiveLink(), 50);
  }
  openShortcuts() {
    this._shortcuts.openHelp();
  }
  /** Switch between the full sidebar and icons only, and save the choice */
  toggleRail() {
    rail_mode.update((rail) => !rail);
    try {
      localStorage.setItem(RAIL_KEY, `${rail_mode()}`);
    } catch {
    }
  }
  toggleGroup(id) {
    this.collapsed.update((state) => __spreadProps(__spreadValues({}, state), { [id]: !state[id] }));
  }
  /** Whether one of the features of the link is on for the current user */
  _canView(link) {
    const groups = link.groups;
    if (groups && !user_group_names().some((_) => groups.includes(_))) {
      return false;
    }
    return [link.id, ...link.alt_features || []].some((_) => this._hasFeature(_));
  }
  /**
   * Whether the feature is on and the user is in one of its groups.
   * Admin users and features without groups skip the group check.
   */
  _hasFeature(name) {
    const features = this._settings.get("app.features") || [];
    if (!features.includes(name))
      return false;
    const feature_groups = this._settings.get("app.feature_groups") || {};
    const allowed = feature_groups[name] || [];
    return !allowed.length || this._is_admin() || user_group_names().some((_) => allowed.includes(_));
  }
  _scrollToActiveLink() {
    this._element_ref.nativeElement.querySelector("a.active")?.scrollIntoView({ block: "center", behavior: "instant" });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275ApplicationSidebarComponent_BaseFactory;
      return function ApplicationSidebarComponent_Factory(__ngFactoryType__) {
        return (\u0275ApplicationSidebarComponent_BaseFactory || (\u0275ApplicationSidebarComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ApplicationSidebarComponent)))(__ngFactoryType__ || _ApplicationSidebarComponent);
      };
    })();
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ApplicationSidebarComponent, selectors: [["app-sidebar"]], hostVars: 2, hostBindings: function ApplicationSidebarComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("rail", ctx.rail());
      }
    }, features: [\u0275\u0275InheritDefinitionFeature], decls: 24, vars: 29, consts: [["user_controls", ""], [1, "block", "px-4", "pt-3", "pb-2", 3, "routerLink"], [1, "flex-1", "overflow-auto", "py-2"], [1, "border-base-200", "flex", "items-center", "gap-1", "border-t", "p-2"], [3, "user"], ["ripple", "", "type", "button", "tabindex", "-1", 1, "hover:bg-base-200", "min-w-0", "flex-1", "rounded-lg", "px-2", "py-1", "text-left", 3, "click"], [1, "truncate", "text-sm", "font-medium"], [1, "truncate", "text-xs", "opacity-70"], ["btn", "", "icon", "", "ripple", "", 3, "click", "appTooltip"], [1, "text-2xl"], ["auth", "", 1, "h-10", 3, "source", "alt"], [1, "border-base-200", "mx-3", "not-first:my-2"], ["ripple", "", 1, "hover:bg-base-200", "flex", "w-full", "items-center", "rounded-r-full", "py-1", "pr-1", "pl-3", "text-xs", "font-medium", "uppercase", "opacity-70", "not-first:mt-3"], [1, "contract-expand", "w-full", 3, "id", "inert"], ["ripple", "", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", "appTooltipPosition", "right", 1, "hover:bg-base-200", "my-0.5", "flex", "w-full", "items-center", "gap-2", "py-1", "text-sm", 3, "rounded-r-full", "pr-2", "pl-3", "justify-center", "routerLink", "routerLinkActiveOptions", "appTooltip"], ["ripple", "", 1, "hover:bg-base-200", "flex", "w-full", "items-center", "rounded-r-full", "py-1", "pr-1", "pl-3", "text-xs", "font-medium", "uppercase", "opacity-70", "not-first:mt-3", 3, "click"], [1, "flex-1", "text-left", "uppercase"], ["aria-hidden", "true", 1, "text-xl", "transition-transform"], ["ripple", "", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", "appTooltipPosition", "right", 1, "hover:bg-base-200", "my-0.5", "flex", "w-full", "items-center", "gap-2", "py-1", "text-sm", 3, "routerLink", "routerLinkActiveOptions", "appTooltip"], ["aria-hidden", "true", 1, "text-xl", "opacity-60"]], template: function ApplicationSidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275conditionalCreate(0, ApplicationSidebarComponent_Conditional_0_Template, 3, 6, "a", 1);
        \u0275\u0275elementStart(1, "nav", 2);
        \u0275\u0275repeaterCreate(2, ApplicationSidebarComponent_For_3_Template, 5, 5, null, null, _forTrack04);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3)(5, "user-controls-sidebar", null, 0);
        \u0275\u0275element(7, "a-user-avatar", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "button", 5);
        \u0275\u0275listener("click", function ApplicationSidebarComponent_Template_button_click_8_listener() {
          \u0275\u0275restoreView(_r1);
          const user_controls_r6 = \u0275\u0275reference(6);
          return \u0275\u0275resetView(user_controls_r6.open());
        });
        \u0275\u0275elementStart(9, "div", 6);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 7);
        \u0275\u0275text(12);
        \u0275\u0275pipe(13, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "button", 8);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275listener("click", function ApplicationSidebarComponent_Template_button_click_14_listener() {
          return ctx.openShortcuts();
        });
        \u0275\u0275elementStart(17, "icon", 9);
        \u0275\u0275text(18, "keyboard");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "button", 8);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275pipe(21, "translate");
        \u0275\u0275listener("click", function ApplicationSidebarComponent_Template_button_click_19_listener() {
          return ctx.toggleRail();
        });
        \u0275\u0275elementStart(22, "icon", 9);
        \u0275\u0275text(23);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275conditional(!ctx.rail() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("pr-3", !ctx.rail());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.groups());
        \u0275\u0275advance(2);
        \u0275\u0275classProp("flex-col", ctx.rail());
        \u0275\u0275advance(3);
        \u0275\u0275property("user", ctx.user());
        \u0275\u0275advance();
        \u0275\u0275classProp("hidden", ctx.rail());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.user().name, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(13, 15, "APP.CONCIERGE.USER_GROUP_COUNT", \u0275\u0275pureFunction1(27, _c05, ctx.group_count()), ctx.group_count()), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(15, 19, "APP.CONCIERGE.SHORTCUTS_TITLE"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(16, 21, "APP.CONCIERGE.SHORTCUTS_TITLE"));
        \u0275\u0275advance(5);
        \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(20, 23, ctx.rail() ? "APP.CONCIERGE.SIDEBAR_EXPAND" : "APP.CONCIERGE.SIDEBAR_COLLAPSE"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(21, 25, ctx.rail() ? "APP.CONCIERGE.SIDEBAR_EXPAND" : "APP.CONCIERGE.SIDEBAR_COLLAPSE"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.rail() ? "left_panel_open" : "left_panel_close");
      }
    }, dependencies: [
      RouterModule,
      RouterLink,
      RouterLinkActive,
      TooltipDirective,
      AuthenticatedImageDirective,
      IconComponent,
      UserAvatarComponent,
      UserControlsSidebarComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 16rem;\n  background-color: var(--%NS%base-100);\n  border-right: 1px solid var(--%NS%base-200);\n  view-transition-name: concierge-sidebar;\n}\n.rail[_nghost-%COMP%] {\n  width: 4rem;\n}\na.active[_ngcontent-%COMP%] {\n  background-color: var(--%NS%secondary);\n  color: var(--%NS%secondary-content);\n}\na.active[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%base-content);\n  opacity: 0.75;\n}\n/*# sourceMappingURL=app-sidebar.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ApplicationSidebarComponent, [{
    type: Component,
    args: [{ selector: "app-sidebar", host: { "[class.rail]": "rail()" }, template: `
        @if (!rail()) {
            <a class="block px-4 pt-3 pb-2" [routerLink]="['/']">
                <img
                    auth
                    class="h-10"
                    [source]="logo()"
                    [alt]="'COMMON.HOME' | translate"
                />
            </a>
        }
        <nav class="flex-1 overflow-auto py-2" [class.pr-3]="!rail()">
            @for (group of groups(); track group.id) {
                @if (rail()) {
                    <hr class="border-base-200 mx-3 not-first:my-2" />
                } @else {
                    <button
                        ripple
                        class="hover:bg-base-200 flex w-full items-center rounded-r-full py-1 pr-1 pl-3 text-xs font-medium uppercase opacity-70 not-first:mt-3"
                        [attr.aria-expanded]="!collapsed()[group.id]"
                        [attr.aria-controls]="'nav-group-' + group.id"
                        (click)="toggleGroup(group.id)"
                    >
                        <div
                            class="flex-1 text-left uppercase"
                            [style.letter-spacing]="'0.125rem'"
                        >
                            {{ group.name | translate }}
                        </div>
                        <icon
                            class="text-xl transition-transform"
                            [class.-rotate-90]="collapsed()[group.id]"
                            aria-hidden="true"
                        >
                            arrow_drop_down
                        </icon>
                    </button>
                }
                <!-- Inert keeps hidden links out of the tab order -->
                <section
                    class="contract-expand w-full"
                    [id]="'nav-group-' + group.id"
                    [class.contract-collapsed]="
                        !rail() && collapsed()[group.id]
                    "
                    [inert]="!rail() && collapsed()[group.id]"
                >
                    @for (link of group.children; track link.id) {
                        <a
                            ripple
                            class="hover:bg-base-200 my-0.5 flex w-full items-center gap-2 py-1 text-sm"
                            [class.rounded-r-full]="!rail()"
                            [class.pr-2]="!rail()"
                            [class.pl-3]="!rail()"
                            [class.justify-center]="rail()"
                            [routerLink]="link.route"
                            routerLinkActive="active"
                            ariaCurrentWhenActive="page"
                            [routerLinkActiveOptions]="{
                                paths: link.exact ? 'exact' : 'subset',
                                queryParams: 'subset',
                                matrixParams: 'ignored',
                                fragment: 'ignored',
                            }"
                            [attr.aria-label]="
                                rail() ? (link.name | translate) : null
                            "
                            [appTooltip]="rail() ? (link.name | translate) : ''"
                            appTooltipPosition="right"
                        >
                            <icon
                                class="text-xl opacity-60"
                                aria-hidden="true"
                                >{{ link.icon }}</icon
                            >
                            @if (!rail()) {
                                <span>{{ link.name | translate }}</span>
                            }
                        </a>
                    }
                </section>
            }
        </nav>
        <div
            class="border-base-200 flex items-center gap-1 border-t p-2"
            [class.flex-col]="rail()"
        >
            <user-controls-sidebar #user_controls>
                <a-user-avatar [user]="user()"></a-user-avatar>
            </user-controls-sidebar>
            <!-- Mouse shortcut to the user controls. Keyboard users use the avatar -->
            <button
                [class.hidden]="rail()"
                ripple
                type="button"
                tabindex="-1"
                class="hover:bg-base-200 min-w-0 flex-1 rounded-lg px-2 py-1 text-left"
                (click)="user_controls.open()"
            >
                <div class="truncate text-sm font-medium">
                    {{ user().name }}
                </div>
                <div class="truncate text-xs opacity-70">
                    {{
                        'APP.CONCIERGE.USER_GROUP_COUNT'
                            | translate
                                : { count: group_count() }
                                : group_count()
                    }}
                </div>
            </button>
            <button
                btn
                icon
                ripple
                [attr.aria-label]="'APP.CONCIERGE.SHORTCUTS_TITLE' | translate"
                [appTooltip]="'APP.CONCIERGE.SHORTCUTS_TITLE' | translate"
                (click)="openShortcuts()"
            >
                <icon class="text-2xl">keyboard</icon>
            </button>
            <button
                btn
                icon
                ripple
                [attr.aria-label]="
                    (rail()
                        ? 'APP.CONCIERGE.SIDEBAR_EXPAND'
                        : 'APP.CONCIERGE.SIDEBAR_COLLAPSE'
                    ) | translate
                "
                [appTooltip]="
                    (rail()
                        ? 'APP.CONCIERGE.SIDEBAR_EXPAND'
                        : 'APP.CONCIERGE.SIDEBAR_COLLAPSE'
                    ) | translate
                "
                (click)="toggleRail()"
            >
                <icon class="text-2xl">{{
                    rail() ? 'left_panel_open' : 'left_panel_close'
                }}</icon>
            </button>
        </div>
    `, imports: [
      RouterModule,
      TooltipDirective,
      AuthenticatedImageDirective,
      IconComponent,
      TranslatePipe,
      UserAvatarComponent,
      UserControlsSidebarComponent
    ], styles: ["/* angular:styles/component:css;96f1ef39e7145f08e372eb9f7b842004f8824375b6bc38b9faeec8d52d48cb5e;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/ui/app-sidebar.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 16rem;\n  background-color: var(--base-100);\n  border-right: 1px solid var(--base-200);\n  view-transition-name: concierge-sidebar;\n}\n:host.rail {\n  width: 4rem;\n}\na.active {\n  background-color: var(--secondary);\n  color: var(--secondary-content);\n}\na.active:hover {\n  color: var(--base-content);\n  opacity: 0.75;\n}\n/*# sourceMappingURL=app-sidebar.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ApplicationSidebarComponent, { className: "ApplicationSidebarComponent", filePath: "apps/concierge/src/app/ui/app-sidebar.component.ts", lineNumber: 576 });
})();

export {
  escapeHtml,
  ChipListComponent,
  checkFile,
  watchUpload,
  ImageListFieldComponent,
  RichTextInputComponent,
  toMajorUnits,
  toMinorUnits,
  unitKey,
  PaymentAmountPipe,
  PaymentsService,
  ApplicationSidebarComponent
};
//# debugId=6ccc6032-ae05-5589-b796-5329f3597804
//# sourceMappingURL=chunk-KFMROK3R.js.map
