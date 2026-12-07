import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-5A3ZIBTE.js";
import {
  installBindingDebugHooks
} from "./chunk-WUOTXBTG.js";
import {
  MENU_POSITIONS_ABOVE
} from "./chunk-GTFL6VP5.js";
import {
  ConsoleHistoryService
} from "./chunk-ZMPVACI6.js";
import "./chunk-APJTNHSU.js";
import "./chunk-3LSGXTOR.js";
import {
  AsyncHandler,
  HotkeysService,
  SettingsService,
  user_group_names
} from "./chunk-2SPFLVDL.js";
import "./chunk-WKFMMZPF.js";
import "./chunk-6EDGGAVK.js";
import {
  IconComponent
} from "./chunk-ESTQ5EHG.js";
import {
  Component,
  DOCUMENT,
  Injector,
  Input,
  ViewChild,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  setClassMetadata,
  setClassMetadataAsync,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefer,
  ɵɵdeferWhen,
  ɵɵdefineComponent,
  ɵɵdomTemplate,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate2,
  ɵɵviewQuerySignal
} from "./chunk-GSX54YLO.js";
import "./chunk-MRTC5IFT.js";

// libs/components/src/lib/settings-debug-panel-launcher.component.ts
var SettingsDebugPanelLauncherComponent_Conditional_0_Defer_6_DepsFn = () => [
  /* @ts-ignore */
  import("./settings-debug-panel.component-QZPOIJ5K.js").then((m) => m.SettingsDebugPanelComponent)
];
var SettingsDebugPanelLauncherComponent_Conditional_0_Defer_9_DepsFn = () => [
  /* @ts-ignore */
  import("./binding-debug-panel.component-A6EZTGXB.js").then((m) => m.BindingDebugPanelComponent)
];
var SettingsDebugPanelLauncherComponent_Conditional_0_Defer_12_DepsFn = () => [
  /* @ts-ignore */
  import("./debug-console.component-6A3FKBIW.js").then((m) => m.DebugConsoleComponent)
];
function SettingsDebugPanelLauncherComponent_Conditional_0_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5);
    \u0275\u0275text(2, " Debugging Panels ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 6);
    \u0275\u0275listener("click", function SettingsDebugPanelLauncherComponent_Conditional_0_ng_template_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openPanel("settings"));
    });
    \u0275\u0275elementStart(4, "div", 7)(5, "icon");
    \u0275\u0275text(6, "discover_tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div");
    \u0275\u0275text(8, "Settings");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "button", 6);
    \u0275\u0275listener("click", function SettingsDebugPanelLauncherComponent_Conditional_0_ng_template_2_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openPanel("bindings"));
    });
    \u0275\u0275elementStart(10, "div", 7)(11, "icon");
    \u0275\u0275text(12, "linked_services");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div");
    \u0275\u0275text(14, "Driver bindings");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 6);
    \u0275\u0275listener("click", function SettingsDebugPanelLauncherComponent_Conditional_0_ng_template_2_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openPanel("console"));
    });
    \u0275\u0275elementStart(16, "div", 7)(17, "icon");
    \u0275\u0275text(18, "terminal_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div");
    \u0275\u0275text(20, "Console");
    \u0275\u0275elementEnd()()()();
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function SettingsDebugPanelLauncherComponent_Conditional_0_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openPanel("settings"));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r2.override_count(), " setting ", ctx_r2.override_count() === 1 ? "override" : "overrides", " active ");
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-debug-panel", 10);
    \u0275\u0275listener("showChange", function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_5_Conditional_0_Template_settings_debug_panel_showChange_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.panel.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("show", true)("schema", ctx_r2.schema());
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_5_Conditional_0_Template, 1, 2, "settings-debug-panel", 9);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.panel() === "settings" ? 0 : -1);
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "binding-debug-panel", 12);
    \u0275\u0275listener("showChange", function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_8_Conditional_0_Template_binding_debug_panel_showChange_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.panel.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("show", true)("hotkeysEnabled", false);
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_8_Conditional_0_Template, 1, 2, "binding-debug-panel", 11);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.panel() === "bindings" ? 0 : -1);
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "debug-console", 12);
    \u0275\u0275listener("showChange", function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_11_Conditional_0_Template_debug_console_showChange_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.panel.set(null));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("show", true)("hotkeysEnabled", false);
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Defer_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_11_Conditional_0_Template, 1, 2, "debug-console", 11);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.panel() === "console" ? 0 : -1);
  }
}
function SettingsDebugPanelLauncherComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 2, 0);
    \u0275\u0275listener("contextmenu", function SettingsDebugPanelLauncherComponent_Conditional_0_Template_button_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const menu_trigger_r2 = \u0275\u0275reference(1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openMenu($event, menu_trigger_r2));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, SettingsDebugPanelLauncherComponent_Conditional_0_ng_template_2_Template, 21, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275conditionalCreate(4, SettingsDebugPanelLauncherComponent_Conditional_0_Conditional_4_Template, 2, 2, "button", 3);
    \u0275\u0275domTemplate(5, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_5_Template, 1, 1);
    \u0275\u0275defer(6, 5, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_6_DepsFn);
    \u0275\u0275domTemplate(8, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_8_Template, 1, 1);
    \u0275\u0275defer(9, 8, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_9_DepsFn);
    \u0275\u0275domTemplate(11, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_11_Template, 1, 1);
    \u0275\u0275defer(12, 11, SettingsDebugPanelLauncherComponent_Conditional_0_Defer_12_DepsFn);
  }
  if (rf & 2) {
    const debug_menu_r9 = \u0275\u0275reference(3);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("cdkMenuTriggerFor", debug_menu_r9)("cdkMenuPosition", ctx_r2.menu_positions);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.override_count() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275deferWhen(ctx_r2.panel() === "settings");
    \u0275\u0275advance(3);
    \u0275\u0275deferWhen(ctx_r2.panel() === "bindings");
    \u0275\u0275advance(3);
    \u0275\u0275deferWhen(ctx_r2.panel() === "console");
  }
}
var _SettingsDebugPanelLauncherComponent = class _SettingsDebugPanelLauncherComponent extends AsyncHandler {
  constructor() {
    super();
    this._hotkey = inject(HotkeysService);
    this._document = inject(DOCUMENT);
    this._injector = inject(Injector);
    this._menu_trigger = viewChild(
      CdkMenuTrigger,
      ...ngDevMode ? [{ debugName: "_menu_trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._settings = signal(
      null,
      ...ngDevMode ? [{ debugName: "_settings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadSchema = input(
      ...ngDevMode ? [void 0, { debugName: "loadSchema" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.schema = signal(
      null,
      ...ngDevMode ? [{ debugName: "schema" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.panel = signal(
      null,
      ...ngDevMode ? [{ debugName: "panel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.menu_positions = MENU_POSITIONS_ABOVE;
    this.allowed = computed(
      () => {
        const groups = user_group_names();
        return groups.includes("placeos_admin") || groups.includes("placeos_support");
      },
      ...ngDevMode ? [{ debugName: "allowed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.override_count = computed(
      () => {
        var _a;
        return Object.keys(((_a = this._settings()) == null ? void 0 : _a.debug_overrides()) ?? {}).length;
      },
      ...ngDevMode ? [{ debugName: "override_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      if (!this.allowed())
        return;
      untracked(() => {
        installBindingDebugHooks();
        this._injector.get(ConsoleHistoryService);
        this._settings.set(this._injector.get(SettingsService));
      });
    });
  }
  ngOnInit() {
    const shortcuts = [
      ["settings", ["Control", "Alt", "Shift", "KeyS"]],
      ["bindings", ["Control", "Alt", "Shift", "KeyB"]],
      ["console", ["Control", "Backquote"]]
    ];
    for (const [panel, keys] of shortcuts) {
      this.subscription(panel, this._hotkey.listen(keys, () => {
        if (!this.allowed())
          return;
        if (this.panel() === panel)
          this.panel.set(null);
        else
          this.openPanel(panel);
      }));
    }
  }
  /** Observe the corner without placing a pointer target over app controls. */
  onContextMenu(event) {
    if (!this.allowed())
      return;
    const height = this._document.documentElement.clientHeight;
    if (event.clientX < 0 || event.clientX > 32 || event.clientY < height - 32 || event.clientY > height)
      return;
    const trigger = this._menu_trigger();
    if (trigger)
      this.openMenu(event, trigger);
  }
  openMenu(event, trigger) {
    event.preventDefault();
    trigger.open();
  }
  openPanel(panel) {
    if (!this.allowed())
      return;
    this.panel.set(panel);
    if (panel === "settings") {
      this._schema_request ?? (this._schema_request = this.loadSettingsSchema());
    }
  }
  async loadSettingsSchema() {
    var _a;
    try {
      this.schema.set(await ((_a = this.loadSchema()) == null ? void 0 : _a()) ?? null);
    } catch {
      this.schema.set(null);
    }
  }
};
_SettingsDebugPanelLauncherComponent.\u0275fac = function SettingsDebugPanelLauncherComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SettingsDebugPanelLauncherComponent)();
};
_SettingsDebugPanelLauncherComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsDebugPanelLauncherComponent, selectors: [["settings-debug-panel-launcher"]], viewQuery: function SettingsDebugPanelLauncherComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuerySignal(ctx._menu_trigger, CdkMenuTrigger, 5);
  }
  if (rf & 2) {
    \u0275\u0275queryAdvance();
  }
}, hostBindings: function SettingsDebugPanelLauncherComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("contextmenu", function SettingsDebugPanelLauncherComponent_contextmenu_HostBindingHandler($event) {
      return ctx.onContextMenu($event);
    }, \u0275\u0275resolveDocument);
  }
}, inputs: { loadSchema: [1, "loadSchema"] }, features: [\u0275\u0275InheritDefinitionFeature], decls: 1, vars: 1, consts: [["menu_trigger", "cdkMenuTriggerFor"], ["debug_menu", ""], ["type", "button", "aria-label", "Open debugging tools", 1, "absolute", "bottom-0", "left-0", "z-999", "h-px", "w-px", 3, "contextmenu", "cdkMenuTriggerFor", "cdkMenuPosition"], ["type", "button", 1, "bg-warning", "fixed", "bottom-1", "left-1", "z-999", "rounded-sm", "px-2", "py-0.5", "text-xs", "text-black", "shadow"], ["cdkMenu", ""], [1, "flex", "w-64", "items-center", "justify-center", "pb-2", "text-sm", "opacity-60"], ["cdkMenuItem", "", 3, "click"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "bg-warning", "fixed", "bottom-1", "left-1", "z-999", "rounded-sm", "px-2", "py-0.5", "text-xs", "text-black", "shadow", 3, "click"], [3, "show", "schema"], [3, "showChange", "show", "schema"], [3, "show", "hotkeysEnabled"], [3, "showChange", "show", "hotkeysEnabled"]], template: function SettingsDebugPanelLauncherComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SettingsDebugPanelLauncherComponent_Conditional_0_Template, 14, 6);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.allowed() ? 0 : -1);
  }
}, dependencies: [
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger,
  IconComponent
], encapsulation: 2 });
var SettingsDebugPanelLauncherComponent = _SettingsDebugPanelLauncherComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadataAsync(SettingsDebugPanelLauncherComponent, () => [
    /* @ts-ignore */
    import("./settings-debug-panel.component-QZPOIJ5K.js").then((m) => m.SettingsDebugPanelComponent),
    /* @ts-ignore */
    import("./binding-debug-panel.component-A6EZTGXB.js").then((m) => m.BindingDebugPanelComponent),
    /* @ts-ignore */
    import("./debug-console.component-6A3FKBIW.js").then((m) => m.DebugConsoleComponent)
  ], (SettingsDebugPanelComponent, BindingDebugPanelComponent, DebugConsoleComponent) => {
    setClassMetadata(SettingsDebugPanelLauncherComponent, [{
      type: Component,
      args: [{ selector: "settings-debug-panel-launcher", host: { "(document:contextmenu)": "onContextMenu($event)" }, imports: [
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        SettingsDebugPanelComponent,
        BindingDebugPanelComponent,
        DebugConsoleComponent,
        IconComponent
      ], template: `
        @if (allowed()) {
            <button
                type="button"
                class="absolute bottom-0 left-0 z-999 h-px w-px"
                aria-label="Open debugging tools"
                [cdkMenuTriggerFor]="debug_menu"
                [cdkMenuPosition]="menu_positions"
                #menu_trigger="cdkMenuTriggerFor"
                (contextmenu)="openMenu($event, menu_trigger)"
            ></button>
            <ng-template #debug_menu
                ><div cdkMenu>
                    <div
                        class="flex w-64 items-center justify-center pb-2 text-sm opacity-60"
                    >
                        Debugging Panels
                    </div>
                    <button cdkMenuItem (click)="openPanel('settings')">
                        <div class="flex items-center gap-2">
                            <icon>discover_tune</icon>
                            <div>Settings</div>
                        </div>
                    </button>
                    <button cdkMenuItem (click)="openPanel('bindings')">
                        <div class="flex items-center gap-2">
                            <icon>linked_services</icon>
                            <div>Driver bindings</div>
                        </div>
                    </button>
                    <button cdkMenuItem (click)="openPanel('console')">
                        <div class="flex items-center gap-2">
                            <icon>terminal_2</icon>
                            <div>Console</div>
                        </div>
                    </button>
                </div></ng-template
            >
            @if (override_count()) {
                <button
                    type="button"
                    class="bg-warning fixed bottom-1 left-1 z-999 rounded-sm px-2 py-0.5 text-xs text-black shadow"
                    (click)="openPanel('settings')"
                >
                    {{ override_count() }} setting
                    {{ override_count() === 1 ? 'override' : 'overrides' }}
                    active
                </button>
            }
            @defer (when panel() === 'settings') {
                @if (panel() === 'settings') {
                    <settings-debug-panel
                        [show]="true"
                        (showChange)="panel.set(null)"
                        [schema]="schema()"
                    />
                }
            }
            @defer (when panel() === 'bindings') {
                @if (panel() === 'bindings') {
                    <binding-debug-panel
                        [show]="true"
                        (showChange)="panel.set(null)"
                        [hotkeysEnabled]="false"
                    />
                }
            }
            @defer (when panel() === 'console') {
                @if (panel() === 'console') {
                    <debug-console
                        [show]="true"
                        (showChange)="panel.set(null)"
                        [hotkeysEnabled]="false"
                    />
                }
            }
        }
    ` }]
    }], () => [], { _menu_trigger: [{ type: ViewChild, args: [forwardRef(() => CdkMenuTrigger), { isSignal: true }] }], loadSchema: [{ type: Input, args: [{ isSignal: true, alias: "loadSchema", required: false }] }] });
  });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsDebugPanelLauncherComponent, { className: "SettingsDebugPanelLauncherComponent", filePath: "libs/components/src/lib/settings-debug-panel-launcher.component.ts", lineNumber: 123 });
})();
export {
  SettingsDebugPanelLauncherComponent
};
//# debugId=cecc9ea3-b661-5e4b-96c4-09580617f89e
//# sourceMappingURL=settings-debug-panel-launcher.component-43C224IU.js.map
