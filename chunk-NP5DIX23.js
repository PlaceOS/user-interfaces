import {
  TranslatePipe
} from "./chunk-2FK2HKE7.js";
import {
  A11yModule,
  FocusTrapFactory,
  InteractivityChecker,
  LiveAnnouncer
} from "./chunk-BZH26VLA.js";
import {
  BasePortalOutlet,
  CdkPortalOutlet,
  ComponentPortal,
  Directionality,
  ESCAPE,
  FocusMonitor,
  OverlayConfig,
  OverlayContainer,
  OverlayModule,
  OverlayRef,
  Platform,
  PortalModule,
  TemplatePortal,
  _IdGenerator,
  _getFocusedElementPierceShadowDom,
  createBlockScrollStrategy,
  createGlobalPositionStrategy,
  createOverlayRef,
  hasModifierKey
} from "./chunk-ZQ6EOFK7.js";
import {
  IconComponent
} from "./chunk-JJ7C52QO.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  OrganisationService,
  RadioControlValueAccessor
} from "./chunk-KXFLXRPN.js";
import {
  LocaleService,
  errorMessage,
  i18n
} from "./chunk-VRYUQ4CR.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  EventEmitter,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Pipe,
  Renderer2,
  Service,
  Subject,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
  afterNextRender,
  computed,
  defer,
  effect,
  inject,
  input,
  numberAttribute,
  resource,
  setClassMetadata,
  signal,
  startWith,
  take,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefinePipe,
  ɵɵdefineService,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery,
  ɵɵviewQuerySignal
} from "./chunk-RFJCPNEX.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/controls/spinner.component.ts
var CIRCUMFERENCE = 2 * Math.PI * 45;
var SpinnerComponent = class _SpinnerComponent {
  constructor() {
    this.label = input(
      void 0,
      ...ngDevMode ? [{ debugName: "label" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.diameter = input(48, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "diameter" } : (
      /* istanbul ignore next */
      {}
    )), { transform: numberAttribute }));
    this.value = input(
      void 0,
      ...ngDevMode ? [{ debugName: "value" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.circumference = CIRCUMFERENCE;
    this.offset = computed(
      () => {
        const value = this.value();
        if (value === void 0)
          return null;
        const clamped = Math.min(100, Math.max(0, value));
        return CIRCUMFERENCE * (1 - clamped / 100);
      },
      ...ngDevMode ? [{ debugName: "offset" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Read on each check, as translations can load after the first render */
  get default_label() {
    return i18n("COMMON.LOADING");
  }
  static {
    this.\u0275fac = function SpinnerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SpinnerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpinnerComponent, selectors: [["app-spinner"]], hostAttrs: ["role", "progressbar"], hostVars: 8, hostBindings: function SpinnerComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-label", ctx.label() || ctx.default_label)("aria-valuemin", ctx.value() === void 0 ? null : 0)("aria-valuemax", ctx.value() === void 0 ? null : 100)("aria-valuenow", ctx.value() ?? null);
        \u0275\u0275styleProp("width", ctx.diameter(), "px")("height", ctx.diameter(), "px");
      }
    }, inputs: { label: [1, "label"], diameter: [1, "diameter"], value: [1, "value"] }, decls: 2, vars: 6, consts: [["viewBox", "0 0 100 100"], ["cx", "50", "cy", "50", "r", "45"]], template: function SpinnerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElementStart(0, "svg", 0);
        \u0275\u0275domElement(1, "circle", 1);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("spin", ctx.value() === void 0);
        \u0275\u0275advance();
        \u0275\u0275styleProp("stroke-dasharray", ctx.circumference)("stroke-dashoffset", ctx.offset());
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpinnerComponent, [{
    type: Component,
    args: [{
      selector: "app-spinner",
      template: `
        <svg viewBox="0 0 100 100" [class.spin]="value() === undefined">
            <circle
                cx="50"
                cy="50"
                r="45"
                [style.stroke-dasharray]="circumference"
                [style.stroke-dashoffset]="offset()"
            />
        </svg>
    `,
      host: {
        role: "progressbar",
        "[attr.aria-label]": "label() || default_label",
        "[style.width.px]": "diameter()",
        "[style.height.px]": "diameter()",
        "[attr.aria-valuemin]": "value() === undefined ? null : 0",
        "[attr.aria-valuemax]": "value() === undefined ? null : 100",
        "[attr.aria-valuenow]": "value() ?? null"
      }
    }]
  }], null, { label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }], diameter: [{ type: Input, args: [{ isSignal: true, alias: "diameter", required: false }] }], value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SpinnerComponent, { className: "SpinnerComponent", filePath: "libs/components/src/lib/controls/spinner.component.ts", lineNumber: 34 });
})();

// node_modules/@angular/cdk/fesm2022/dialog.mjs
function CdkDialogContainer_ng_template_0_Template(rf, ctx) {
}
var DialogConfig = class {
  viewContainerRef;
  injector;
  id;
  role = "dialog";
  panelClass = "";
  hasBackdrop = true;
  backdropClass = "";
  disableClose = false;
  closePredicate;
  width = "";
  height = "";
  minWidth;
  minHeight;
  maxWidth;
  maxHeight;
  positionStrategy;
  data = null;
  direction;
  ariaDescribedBy = null;
  ariaLabelledBy = null;
  ariaLabel = null;
  ariaModal = false;
  autoFocus = "first-tabbable";
  restoreFocus = true;
  scrollStrategy;
  closeOnNavigation = true;
  closeOnDestroy = true;
  closeOnOverlayDetachments = true;
  disableAnimations = false;
  providers;
  container;
  templateContext;
  bindings;
};
function throwDialogContentAlreadyAttachedError() {
  throw Error("Attempting to attach dialog content after content is already attached");
}
var CdkDialogContainer = class _CdkDialogContainer extends BasePortalOutlet {
  _elementRef = inject(ElementRef);
  _focusTrapFactory = inject(FocusTrapFactory);
  _config;
  _interactivityChecker = inject(InteractivityChecker);
  _ngZone = inject(NgZone);
  _focusMonitor = inject(FocusMonitor);
  _renderer = inject(Renderer2);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _injector = inject(Injector);
  _platform = inject(Platform);
  _document = inject(DOCUMENT);
  _portalOutlet;
  _focusTrapped = new Subject();
  _focusTrap = null;
  _elementFocusedBeforeDialogWasOpened = null;
  _closeInteractionType = null;
  _ariaLabelledByQueue = [];
  _isDestroyed = false;
  constructor() {
    super();
    this._config = inject(DialogConfig, {
      optional: true
    }) || new DialogConfig();
    if (this._config.ariaLabelledBy) {
      this._ariaLabelledByQueue.push(this._config.ariaLabelledBy);
    }
  }
  _addAriaLabelledBy(id) {
    this._ariaLabelledByQueue.push(id);
    this._changeDetectorRef.markForCheck();
  }
  _removeAriaLabelledBy(id) {
    const index = this._ariaLabelledByQueue.indexOf(id);
    if (index > -1) {
      this._ariaLabelledByQueue.splice(index, 1);
      this._changeDetectorRef.markForCheck();
    }
  }
  _contentAttached() {
    this._initializeFocusTrap();
    this._captureInitialFocus();
  }
  _captureInitialFocus() {
    this._trapFocus();
  }
  ngOnDestroy() {
    this._focusTrapped.complete();
    this._isDestroyed = true;
    this._restoreFocus();
  }
  attachComponentPortal(portal) {
    if (this._portalOutlet.hasAttached() && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwDialogContentAlreadyAttachedError();
    }
    const result = this._portalOutlet.attachComponentPortal(portal);
    this._contentAttached();
    return result;
  }
  attachTemplatePortal(portal) {
    if (this._portalOutlet.hasAttached() && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwDialogContentAlreadyAttachedError();
    }
    const result = this._portalOutlet.attachTemplatePortal(portal);
    this._contentAttached();
    return result;
  }
  attachDomPortal = (portal) => {
    if (this._portalOutlet.hasAttached() && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwDialogContentAlreadyAttachedError();
    }
    const result = this._portalOutlet.attachDomPortal(portal);
    this._contentAttached();
    return result;
  };
  _recaptureFocus() {
    if (!this._containsFocus()) {
      this._trapFocus();
    }
  }
  _forceFocus(element, options) {
    if (!this._interactivityChecker.isFocusable(element)) {
      element.tabIndex = -1;
      this._ngZone.runOutsideAngular(() => {
        const callback = () => {
          deregisterBlur();
          deregisterMousedown();
          element.removeAttribute("tabindex");
        };
        const deregisterBlur = this._renderer.listen(element, "blur", callback);
        const deregisterMousedown = this._renderer.listen(element, "mousedown", callback);
      });
    }
    element.focus(options);
  }
  _focusByCssSelector(selector, options) {
    let elementToFocus = this._elementRef.nativeElement.querySelector(selector);
    if (elementToFocus) {
      this._forceFocus(elementToFocus, options);
    }
  }
  _trapFocus(options) {
    if (this._isDestroyed) {
      return;
    }
    afterNextRender(() => {
      const element = this._elementRef.nativeElement;
      switch (this._config.autoFocus) {
        case false:
        case "dialog":
          if (!this._containsFocus()) {
            element.focus(options);
          }
          break;
        case true:
        case "first-tabbable":
          const focusedSuccessfully = this._focusTrap?.focusInitialElement(options);
          if (!focusedSuccessfully) {
            this._focusDialogContainer(options);
          }
          break;
        case "first-heading":
          this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]', options);
          break;
        default:
          this._focusByCssSelector(this._config.autoFocus, options);
          break;
      }
      this._focusTrapped.next();
    }, {
      injector: this._injector
    });
  }
  _restoreFocus() {
    const focusConfig = this._config.restoreFocus;
    let focusTargetElement = null;
    if (typeof focusConfig === "string") {
      focusTargetElement = this._document.querySelector(focusConfig);
    } else if (typeof focusConfig === "boolean") {
      focusTargetElement = focusConfig ? this._elementFocusedBeforeDialogWasOpened : null;
    } else if (focusConfig) {
      focusTargetElement = focusConfig;
    }
    if (this._config.restoreFocus && focusTargetElement && typeof focusTargetElement.focus === "function") {
      const activeElement = _getFocusedElementPierceShadowDom();
      const element = this._elementRef.nativeElement;
      if (!activeElement || activeElement === this._document.body || activeElement === element || element.contains(activeElement)) {
        if (this._focusMonitor) {
          this._focusMonitor.focusVia(focusTargetElement, this._closeInteractionType);
          this._closeInteractionType = null;
        } else {
          focusTargetElement.focus();
        }
      }
    }
    if (this._focusTrap) {
      this._focusTrap.destroy();
    }
  }
  _focusDialogContainer(options) {
    this._elementRef.nativeElement.focus?.(options);
  }
  _containsFocus() {
    const element = this._elementRef.nativeElement;
    const activeElement = _getFocusedElementPierceShadowDom();
    return element === activeElement || element.contains(activeElement);
  }
  _initializeFocusTrap() {
    if (this._platform.isBrowser) {
      this._focusTrap = this._focusTrapFactory.create(this._elementRef.nativeElement);
      if (this._document) {
        this._elementFocusedBeforeDialogWasOpened = _getFocusedElementPierceShadowDom();
      }
    }
  }
  static \u0275fac = function CdkDialogContainer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDialogContainer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _CdkDialogContainer,
    selectors: [["cdk-dialog-container"]],
    viewQuery: function CdkDialogContainer_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(CdkPortalOutlet, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._portalOutlet = _t.first);
      }
    },
    hostAttrs: ["tabindex", "-1", 1, "cdk-dialog-container"],
    hostVars: 6,
    hostBindings: function CdkDialogContainer_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx._config.id || null)("role", ctx._config.role)("aria-modal", ctx._config.ariaModal)("aria-labelledby", ctx._config.ariaLabel ? null : ctx._ariaLabelledByQueue[0])("aria-label", ctx._config.ariaLabel)("aria-describedby", ctx._config.ariaDescribedBy || null);
      }
    },
    features: [\u0275\u0275InheritDefinitionFeature],
    decls: 1,
    vars: 0,
    consts: [["cdkPortalOutlet", ""]],
    template: function CdkDialogContainer_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, CdkDialogContainer_ng_template_0_Template, 0, 0, "ng-template", 0);
      }
    },
    dependencies: [CdkPortalOutlet],
    styles: [".cdk-dialog-container {\n  display: block;\n  width: 100%;\n  height: 100%;\n  min-height: inherit;\n  max-height: inherit;\n}\n"],
    encapsulation: 2,
    changeDetection: 1
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDialogContainer, [{
    type: Component,
    args: [{
      selector: "cdk-dialog-container",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.Eager,
      imports: [CdkPortalOutlet],
      host: {
        "class": "cdk-dialog-container",
        "tabindex": "-1",
        "[attr.id]": "_config.id || null",
        "[attr.role]": "_config.role",
        "[attr.aria-modal]": "_config.ariaModal",
        "[attr.aria-labelledby]": "_config.ariaLabel ? null : _ariaLabelledByQueue[0]",
        "[attr.aria-label]": "_config.ariaLabel",
        "[attr.aria-describedby]": "_config.ariaDescribedBy || null"
      },
      template: "<ng-template cdkPortalOutlet />\n",
      styles: [".cdk-dialog-container {\n  display: block;\n  width: 100%;\n  height: 100%;\n  min-height: inherit;\n  max-height: inherit;\n}\n"]
    }]
  }], () => [], {
    _portalOutlet: [{
      type: ViewChild,
      args: [CdkPortalOutlet, {
        static: true
      }]
    }]
  });
})();
var DialogRef = class {
  overlayRef;
  config;
  componentInstance = null;
  componentRef = null;
  containerInstance;
  disableClose;
  closed = new Subject();
  backdropClick;
  keydownEvents;
  outsidePointerEvents;
  id;
  _detachSubscription;
  constructor(overlayRef, config) {
    this.overlayRef = overlayRef;
    this.config = config;
    this.disableClose = config.disableClose;
    this.backdropClick = overlayRef.backdropClick();
    this.keydownEvents = overlayRef.keydownEvents();
    this.outsidePointerEvents = overlayRef.outsidePointerEvents();
    this.id = config.id;
    this.keydownEvents.subscribe((event) => {
      if (event.keyCode === ESCAPE && !this.disableClose && !hasModifierKey(event)) {
        event.preventDefault();
        this.close(void 0, {
          focusOrigin: "keyboard"
        });
      }
    });
    this.backdropClick.subscribe(() => {
      if (!this.disableClose && this._canClose()) {
        this.close(void 0, {
          focusOrigin: "mouse"
        });
      } else {
        this.containerInstance._recaptureFocus?.();
      }
    });
    this._detachSubscription = overlayRef.detachments().subscribe(() => {
      if (config.closeOnOverlayDetachments !== false) {
        this.close();
      }
    });
  }
  close(result, options) {
    if (this._canClose(result)) {
      const closedSubject = this.closed;
      this.containerInstance._closeInteractionType = options?.focusOrigin || "program";
      this._detachSubscription.unsubscribe();
      this.overlayRef.dispose();
      closedSubject.next(result);
      closedSubject.complete();
      this.componentInstance = this.containerInstance = null;
    }
  }
  updatePosition() {
    this.overlayRef.updatePosition();
    return this;
  }
  updateSize(width = "", height = "") {
    this.overlayRef.updateSize({
      width,
      height
    });
    return this;
  }
  addPanelClass(classes) {
    this.overlayRef.addPanelClass(classes);
    return this;
  }
  removePanelClass(classes) {
    this.overlayRef.removePanelClass(classes);
    return this;
  }
  _canClose(result) {
    const config = this.config;
    return !!this.containerInstance && (!config.closePredicate || config.closePredicate(result, config, this.componentInstance));
  }
};
var DIALOG_SCROLL_STRATEGY = new InjectionToken("DialogScrollStrategy", {
  providedIn: "root",
  factory: () => {
    const injector = inject(Injector);
    return () => createBlockScrollStrategy(injector);
  }
});
var DIALOG_DATA = new InjectionToken("DialogData");
var DEFAULT_DIALOG_CONFIG = new InjectionToken("DefaultDialogConfig");
function getDirectionality(value) {
  const valueSignal = signal(value, ...ngDevMode ? [{
    debugName: "valueSignal"
  }] : []);
  const change = new EventEmitter();
  return {
    valueSignal,
    get value() {
      return valueSignal();
    },
    change,
    ngOnDestroy() {
      change.complete();
    }
  };
}
var Dialog = class _Dialog {
  _injector = inject(Injector);
  _defaultOptions = inject(DEFAULT_DIALOG_CONFIG, {
    optional: true
  });
  _parentDialog = inject(_Dialog, {
    optional: true,
    skipSelf: true
  });
  _overlayContainer = inject(OverlayContainer);
  _idGenerator = inject(_IdGenerator);
  _openDialogsAtThisLevel = [];
  _afterAllClosedAtThisLevel = new Subject();
  _afterOpenedAtThisLevel = new Subject();
  _ariaHiddenElements = /* @__PURE__ */ new Map();
  _scrollStrategy = inject(DIALOG_SCROLL_STRATEGY);
  get openDialogs() {
    return this._parentDialog ? this._parentDialog.openDialogs : this._openDialogsAtThisLevel;
  }
  get afterOpened() {
    return this._parentDialog ? this._parentDialog.afterOpened : this._afterOpenedAtThisLevel;
  }
  afterAllClosed = defer(() => this.openDialogs.length ? this._getAfterAllClosed() : this._getAfterAllClosed().pipe(startWith(void 0)));
  open(componentOrTemplateRef, config) {
    const defaults = this._defaultOptions || new DialogConfig();
    config = __spreadValues(__spreadValues({}, defaults), config);
    config.id = config.id || this._idGenerator.getId("cdk-dialog-");
    if (config.id && this.getDialogById(config.id) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw Error(`Dialog with id "${config.id}" exists already. The dialog id must be unique.`);
    }
    const overlayConfig = this._getOverlayConfig(config);
    const overlayRef = createOverlayRef(this._injector, overlayConfig);
    const dialogRef = new DialogRef(overlayRef, config);
    const dialogContainer = this._attachContainer(overlayRef, dialogRef, config);
    dialogRef.containerInstance = dialogContainer;
    if (!this.openDialogs.length) {
      const overlayContainer = this._overlayContainer.getContainerElement();
      if (dialogContainer._focusTrapped) {
        dialogContainer._focusTrapped.pipe(take(1)).subscribe(() => {
          this._hideNonDialogContentFromAssistiveTechnology(overlayContainer);
        });
      } else {
        this._hideNonDialogContentFromAssistiveTechnology(overlayContainer);
      }
    }
    this._attachDialogContent(componentOrTemplateRef, dialogRef, dialogContainer, config);
    this.openDialogs.push(dialogRef);
    dialogRef.closed.subscribe(() => this._removeOpenDialog(dialogRef, true));
    this.afterOpened.next(dialogRef);
    return dialogRef;
  }
  closeAll() {
    reverseForEach(this.openDialogs, (dialog) => dialog.close());
  }
  getDialogById(id) {
    return this.openDialogs.find((dialog) => dialog.id === id);
  }
  ngOnDestroy() {
    reverseForEach(this._openDialogsAtThisLevel, (dialog) => {
      if (dialog.config.closeOnDestroy === false) {
        this._removeOpenDialog(dialog, false);
      }
    });
    reverseForEach(this._openDialogsAtThisLevel, (dialog) => dialog.close());
    this._afterAllClosedAtThisLevel.complete();
    this._afterOpenedAtThisLevel.complete();
    this._openDialogsAtThisLevel = [];
  }
  _getOverlayConfig(config) {
    const state = new OverlayConfig({
      positionStrategy: config.positionStrategy || createGlobalPositionStrategy().centerHorizontally().centerVertically(),
      scrollStrategy: config.scrollStrategy || this._scrollStrategy(),
      panelClass: config.panelClass,
      hasBackdrop: config.hasBackdrop,
      direction: config.direction,
      minWidth: config.minWidth,
      minHeight: config.minHeight,
      maxWidth: config.maxWidth,
      maxHeight: config.maxHeight,
      width: config.width,
      height: config.height,
      disposeOnNavigation: config.closeOnNavigation,
      disableAnimations: config.disableAnimations
    });
    if (config.backdropClass) {
      state.backdropClass = config.backdropClass;
    }
    return state;
  }
  _attachContainer(overlay, dialogRef, config) {
    const userInjector = config.injector || config.viewContainerRef?.injector;
    const providers = [{
      provide: DialogConfig,
      useValue: config
    }, {
      provide: DialogRef,
      useValue: dialogRef
    }, {
      provide: OverlayRef,
      useValue: overlay
    }];
    let containerType;
    if (config.container) {
      if (typeof config.container === "function") {
        containerType = config.container;
      } else {
        containerType = config.container.type;
        providers.push(...config.container.providers(config));
      }
    } else {
      containerType = CdkDialogContainer;
    }
    const containerPortal = new ComponentPortal(containerType, config.viewContainerRef, Injector.create({
      parent: userInjector || this._injector,
      providers
    }));
    const containerRef = overlay.attach(containerPortal);
    return containerRef.instance;
  }
  _attachDialogContent(componentOrTemplateRef, dialogRef, dialogContainer, config) {
    if (componentOrTemplateRef instanceof TemplateRef) {
      const injector = this._createInjector(config, dialogRef, dialogContainer, void 0);
      let context = {
        $implicit: config.data,
        dialogRef
      };
      if (config.templateContext) {
        context = __spreadValues(__spreadValues({}, context), typeof config.templateContext === "function" ? config.templateContext() : config.templateContext);
      }
      dialogContainer.attachTemplatePortal(new TemplatePortal(componentOrTemplateRef, null, context, injector));
    } else {
      const injector = this._createInjector(config, dialogRef, dialogContainer, this._injector);
      const contentRef = dialogContainer.attachComponentPortal(new ComponentPortal(componentOrTemplateRef, config.viewContainerRef, injector, null, config.bindings));
      dialogRef.componentRef = contentRef;
      dialogRef.componentInstance = contentRef.instance;
    }
  }
  _createInjector(config, dialogRef, dialogContainer, fallbackInjector) {
    const userInjector = config.injector || config.viewContainerRef?.injector;
    const providers = [{
      provide: DIALOG_DATA,
      useValue: config.data
    }, {
      provide: DialogRef,
      useValue: dialogRef
    }];
    if (config.providers) {
      if (typeof config.providers === "function") {
        providers.push(...config.providers(dialogRef, config, dialogContainer));
      } else {
        providers.push(...config.providers);
      }
    }
    if (config.direction && (!userInjector || !userInjector.get(Directionality, null, {
      optional: true
    }))) {
      providers.push({
        provide: Directionality,
        useValue: getDirectionality(config.direction)
      });
    }
    return Injector.create({
      parent: userInjector || fallbackInjector,
      providers
    });
  }
  _removeOpenDialog(dialogRef, emitEvent) {
    const index = this.openDialogs.indexOf(dialogRef);
    if (index > -1) {
      this.openDialogs.splice(index, 1);
      if (!this.openDialogs.length) {
        this._ariaHiddenElements.forEach((previousValue, element) => {
          if (previousValue) {
            element.setAttribute("aria-hidden", previousValue);
          } else {
            element.removeAttribute("aria-hidden");
          }
        });
        this._ariaHiddenElements.clear();
        if (emitEvent) {
          this._getAfterAllClosed().next();
        }
      }
    }
  }
  _hideNonDialogContentFromAssistiveTechnology(overlayContainer) {
    if (overlayContainer.parentElement) {
      const siblings = overlayContainer.parentElement.children;
      for (let i = siblings.length - 1; i > -1; i--) {
        const sibling = siblings[i];
        if (sibling !== overlayContainer && sibling.nodeName !== "SCRIPT" && sibling.nodeName !== "STYLE" && !sibling.hasAttribute("aria-live") && !sibling.hasAttribute("popover")) {
          this._ariaHiddenElements.set(sibling, sibling.getAttribute("aria-hidden"));
          sibling.setAttribute("aria-hidden", "true");
        }
      }
    }
  }
  _getAfterAllClosed() {
    const parent = this._parentDialog;
    return parent ? parent._getAfterAllClosed() : this._afterAllClosedAtThisLevel;
  }
  static \u0275fac = function Dialog_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Dialog)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _Dialog,
    factory: _Dialog.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Dialog, [{
    type: Service
  }], null, null);
})();
function reverseForEach(items, callback) {
  let i = items.length;
  while (i--) {
    callback(items[i]);
  }
}
var DialogModule = class _DialogModule {
  static \u0275fac = function DialogModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DialogModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _DialogModule,
    imports: [OverlayModule, PortalModule, A11yModule, CdkDialogContainer],
    exports: [PortalModule, CdkDialogContainer]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [Dialog],
    imports: [OverlayModule, PortalModule, A11yModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogModule, [{
    type: NgModule,
    args: [{
      imports: [OverlayModule, PortalModule, A11yModule, CdkDialogContainer],
      exports: [PortalModule, CdkDialogContainer],
      providers: [Dialog]
    }]
  }], null, null);
})();

// libs/components/src/lib/announce.directive.ts
var AnnounceDirective = class _AnnounceDirective {
  constructor() {
    const el = inject(ElementRef).nativeElement;
    const announcer = inject(LiveAnnouncer);
    const locale = inject(LocaleService);
    const injector = inject(Injector);
    const destroy_ref = inject(DestroyRef);
    let last_text = "";
    const announceText = () => {
      const text = el.textContent?.trim() ?? "";
      if (!text || text === last_text)
        return;
      last_text = text;
      announcer.announce(text, "polite");
    };
    afterNextRender(async () => {
      await locale.loaded();
      if (destroy_ref.destroyed)
        return;
      afterNextRender(announceText, { injector });
      const observer = new MutationObserver(announceText);
      observer.observe(el, {
        characterData: true,
        childList: true,
        subtree: true
      });
      destroy_ref.onDestroy(() => observer.disconnect());
    });
  }
  static {
    this.\u0275fac = function AnnounceDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnnounceDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AnnounceDirective, selectors: [["", "announce", ""]] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnounceDirective, [{
    type: Directive,
    args: [{ selector: "[announce]" }]
  }], () => [], null);
})();

// libs/components/src/lib/controls/dialog.ts
var DialogCloseDirective = class _DialogCloseDirective {
  constructor() {
    this._ref = inject(DialogRef, {
      optional: true
    });
    this.result = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "result" } : (
      /* istanbul ignore next */
      {}
    )), { alias: "appDialogClose" }));
    this.type = input(
      "button",
      ...ngDevMode ? [{ debugName: "type" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  close() {
    this._ref?.close(this.result());
  }
  static {
    this.\u0275fac = function DialogCloseDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DialogCloseDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _DialogCloseDirective, selectors: [["", "appDialogClose", ""]], hostVars: 1, hostBindings: function DialogCloseDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function DialogCloseDirective_click_HostBindingHandler() {
          return ctx.close();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("type", ctx.type());
      }
    }, inputs: { result: [1, "appDialogClose", "result"], type: [1, "type"] } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogCloseDirective, [{
    type: Directive,
    args: [{
      selector: "[appDialogClose]",
      host: {
        "[attr.type]": "type()",
        "(click)": "close()"
      }
    }]
  }], null, { result: [{ type: Input, args: [{ isSignal: true, alias: "appDialogClose", required: false }] }], type: [{ type: Input, args: [{ isSignal: true, alias: "type", required: false }] }] });
})();
var next_title_id = 0;
var DialogTitleDirective = class _DialogTitleDirective {
  constructor() {
    this.id = `app-dialog-title-${next_title_id++}`;
    this._container = inject(DialogRef, { optional: true })?.containerInstance;
  }
  // Deferred so the dialog's host binding does not change while it is
  // being checked
  ngOnInit() {
    Promise.resolve().then(() => this._container?._addAriaLabelledBy(this.id));
  }
  ngOnDestroy() {
    Promise.resolve().then(() => this._container?._removeAriaLabelledBy(this.id));
  }
  static {
    this.\u0275fac = function DialogTitleDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DialogTitleDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _DialogTitleDirective, selectors: [["", "appDialogTitle", ""]], hostVars: 1, hostBindings: function DialogTitleDirective_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx.id);
      }
    } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogTitleDirective, [{
    type: Directive,
    args: [{
      selector: "[appDialogTitle]",
      host: { "[id]": "id" }
    }]
  }], null, null);
})();
var BottomSheet = class _BottomSheet {
  constructor() {
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
  }
  open(component, config = {}) {
    const extra = config.panelClass ?? [];
    return this._dialog.open(component, __spreadProps(__spreadValues({
      positionStrategy: createGlobalPositionStrategy(this._injector).bottom("0").centerHorizontally()
    }, config), {
      panelClass: [
        "bottom-sheet",
        ...Array.isArray(extra) ? extra : [extra]
      ]
    }));
  }
  static {
    this.\u0275fac = function BottomSheet_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BottomSheet)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BottomSheet, factory: _BottomSheet.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BottomSheet, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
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
var _c0 = ["pay_button"];
var _c1 = ["reopen_button"];
var _c2 = ["stop_button"];
var _c3 = (a0) => ({ amount: a0 });
var _forTrack0 = ($index, $item) => $item.id;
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
    \u0275\u0275repeaterCreate(5, PaymentCheckoutModalComponent_Conditional_4_Conditional_15_For_6_Template, 8, 6, "label", 9, _forTrack0);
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
        \u0275\u0275viewQuerySignal(ctx._pay_button, _c0, 5)(ctx._reopen_button, _c1, 5)(ctx._stop_button, _c2, 5);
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
function isPaymentContext({ isSecureContext, location } = window) {
  return isSecureContext || LOCAL_HOSTS.has(location.hostname);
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

export {
  SpinnerComponent,
  AnnounceDirective,
  DialogRef,
  DIALOG_DATA,
  Dialog,
  DialogCloseDirective,
  DialogTitleDirective,
  BottomSheet,
  toMajorUnits,
  toMinorUnits,
  unitKey,
  PaymentAmountPipe,
  PAYMENT_CHECKOUT,
  PaymentsService
};
//# debugId=8ae8c9d3-5301-5530-8c3b-3f5667dc2d93
//# sourceMappingURL=chunk-NP5DIX23.js.map
