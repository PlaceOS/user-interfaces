import {
  MapPinComponent
} from "./chunk-2UM3ISBF.js";
import {
  InteractiveMapComponent
} from "./chunk-O6BNWXRR.js";
import {
  AuthenticatedImageDirective,
  UserAvatarComponent
} from "./chunk-Y3OVKIHX.js";
import {
  UserPipe
} from "./chunk-72QJXDNZ.js";
import {
  addEventGuest,
  checkinEventGuest,
  removeEventGuest
} from "./chunk-WQ5J32XL.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-PMKFXG7U.js";
import {
  SpacePipe
} from "./chunk-S5JAFZYZ.js";
import {
  TooltipDirective
} from "./chunk-ZMPKRKVT.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-CJUZRNDK.js";
import {
  DIALOG_DATA,
  Dialog
} from "./chunk-GBNN3BLG.js";
import {
  TranslatePipe
} from "./chunk-2FK2HKE7.js";
import {
  CdkTrapFocus
} from "./chunk-BZH26VLA.js";
import {
  IconComponent
} from "./chunk-JJ7C52QO.js";
import {
  Clipboard,
  OrganisationService
} from "./chunk-GSE6D365.js";
import {
  AsyncHandler,
  Building,
  BuildingLevel,
  CalendarEvent,
  GuestUser,
  Space,
  User,
  currentUser,
  settingSignal
} from "./chunk-ILZ2II6U.js";
import {
  i18n,
  unique
} from "./chunk-VRYUQ4CR.js";
import {
  notifyInfo
} from "./chunk-O2T62OYL.js";
import {
  AsyncPipe,
  CommonModule,
  Component,
  DatePipe,
  Input,
  Output,
  computed,
  inject,
  input,
  model,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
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
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-RFJCPNEX.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/map-locate-modal.component.ts
var _c0 = () => ({ disable_pan: true, disable_zoom: true });
function MapLocateModalComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "interactive-map", 8);
    \u0275\u0275elementStart(2, "div", 9);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.level().map_id)("focus", ctx_r0.item().map_id)("features", ctx_r0.features())("styles", ctx_r0.style_map())("options", \u0275\u0275pureFunction0(6, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.level().display_name || ctx_r0.level().name, " ");
  }
}
var MapLocateModalComponent = class _MapLocateModalComponent extends AsyncHandler {
  constructor() {
    super();
    this._data = inject(DIALOG_DATA);
    this._org = inject(OrganisationService);
    this.event = output();
    this.item = signal(
      this._data.item,
      ...ngDevMode ? [{ debugName: "item" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = signal(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.style_map = signal(
      {},
      ...ngDevMode ? [{ debugName: "style_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level = computed(
      () => this.item().level || this._org.levelWithID(this.item().zones || []),
      ...ngDevMode ? [{ debugName: "level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    if (!this.item().level?.id) {
      this.item.update((item) => {
        delete item.level;
        return item;
      });
    }
  }
  ngOnInit() {
    this.timeout("init", () => {
      this.processFeature();
      this.processStyles();
    }, 1e3);
  }
  processStyles() {
    const styles = {};
    if (this.item()?.map_id) {
      styles[`#zones`] = { display: "none" };
      styles[`#Zones`] = { display: "none" };
    }
    this.style_map.set(styles);
  }
  /** Point on map to focus on */
  processFeature() {
    const item = this.item();
    if (!item)
      return null;
    const focus = {
      location: item.map_id,
      track_id: `focus_item`,
      content: MapPinComponent,
      data: {
        message: item.name
      },
      z_index: 99,
      zoom: 100
    };
    this.features.set([focus]);
  }
  static {
    this.\u0275fac = function MapLocateModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MapLocateModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapLocateModalComponent, selectors: [["map-locate-modal"]], outputs: { event: "event" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 13, vars: 5, consts: [[1, "h-[calc(100vh-4rem)]", "w-screen", "sm:h-auto", "sm:w-auto"], [1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "flex", "h-14", "w-[calc(100%-1rem)]", "min-w-[20rem]", "items-center", "space-x-2", "rounded", "border-none", "p-2"], [1, "text-2xl"], ["appDialogTitle", "", 1, "text-xl", "font-medium"], [1, "flex-1"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "px-2", "pb-2"], ["body", "", 1, "border-base-300", "relative", "h-[65vh]", "w-full", "overflow-hidden", "rounded-lg", "border", "sm:max-h-[65vh]"], [1, "pointer-events-none", 3, "src", "focus", "features", "styles", "options"], [1, "border-base-300", "bg-base-200", "absolute", "top-2", "right-2", "rounded-xl", "border", "px-4", "py-2", "font-medium"]], template: function MapLocateModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "icon", 2);
        \u0275\u0275text(3, "place");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "h2", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "div", 4);
        \u0275\u0275elementStart(7, "button", 5);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementStart(9, "icon");
        \u0275\u0275text(10, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 6);
        \u0275\u0275conditionalCreate(12, MapLocateModalComponent_Conditional_12_Template, 4, 7, "div", 7);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", ctx.item().display_name || ctx.item().name, " ");
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 3, "COMMON.CLOSE"));
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.level() ? 12 : -1);
      }
    }, dependencies: [
      DialogCloseDirective,
      DialogTitleDirective,
      IconComponent,
      InteractiveMapComponent,
      TranslatePipe
    ], styles: ["\n[body][_ngcontent-%COMP%] {\n  min-width: 80vw !important;\n}\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=map-locate-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapLocateModalComponent, [{
    type: Component,
    args: [{ selector: "map-locate-modal", template: `
        <div class="h-[calc(100vh-4rem)] w-screen sm:h-auto sm:w-auto">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 flex h-14 w-[calc(100%-1rem)] min-w-[20rem] items-center space-x-2 rounded border-none p-2"
            >
                <icon class="text-2xl">place</icon>
                <h2 appDialogTitle class="text-xl font-medium">
                    {{ item().display_name || item().name }}
                </h2>
                <div class="flex-1"></div>
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            </header>
            <div class="px-2 pb-2">
                @if (level()) {
                    <div
                        body
                        class="border-base-300 relative h-[65vh] w-full overflow-hidden rounded-lg border sm:max-h-[65vh]"
                    >
                        <interactive-map
                            class="pointer-events-none"
                            [src]="level().map_id"
                            [focus]="item().map_id"
                            [features]="features()"
                            [styles]="style_map()"
                            [options]="{
                                disable_pan: true,
                                disable_zoom: true,
                            }"
                        ></interactive-map>
                        <div
                            class="border-base-300 bg-base-200 absolute top-2 right-2 rounded-xl border px-4 py-2 font-medium"
                        >
                            {{ level().display_name || level().name }}
                        </div>
                    </div>
                }
            </div>
        </div>
    `, imports: [
      DialogCloseDirective,
      DialogTitleDirective,
      IconComponent,
      InteractiveMapComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;2baa1fda6ea3b96c7a4270190aaa6f907bbb8cb2cac1deb4c0fa4faa4357c97c;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/map-locate-modal.component.ts */\n[body] {\n  min-width: 80vw !important;\n}\n:host {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=map-locate-modal.component.css.map */\n"] }]
  }], () => [], { event: [{ type: Output, args: ["event"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapLocateModalComponent, { className: "MapLocateModalComponent", filePath: "libs/components/src/lib/map-locate-modal.component.ts", lineNumber: 100 });
})();

// libs/events/src/lib/attendee-list.component.ts
var _c02 = (a0) => ({ count: a0 });
function AttendeeListComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function AttendeeListComponent_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close.emit());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "arrow_back");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.BACK"));
  }
}
function AttendeeListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 4);
  }
}
function AttendeeListComponent_For_9_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "FORM.HOST"), " ");
  }
}
function AttendeeListComponent_For_9_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.TYPE_EXTERNAL"), " ");
  }
}
function AttendeeListComponent_For_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275declareLet(1);
    \u0275\u0275pipe(2, "user");
    \u0275\u0275pipe(3, "async");
    \u0275\u0275element(4, "a-user-avatar", 8);
    \u0275\u0275elementStart(5, "div", 9)(6, "div", 10);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 11);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, AttendeeListComponent_For_9_Conditional_0_Conditional_10_Template, 3, 3, "div", 12);
    \u0275\u0275conditionalCreate(11, AttendeeListComponent_For_9_Conditional_0_Conditional_11_Template, 3, 3, "div", 13);
    \u0275\u0275elementStart(12, "div", 14);
    \u0275\u0275element(13, "div", 15);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const user_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    const resolved_host_r4 = ctx_r1.host() === user_r3.email && !user_r3.name ? \u0275\u0275pipeBind1(3, 13, \u0275\u0275pipeBind2(2, 10, ctx_r1.host(), "email-prefix")) : null;
    const usr_r5 = resolved_host_r4?.email ? resolved_host_r4 : user_r3;
    \u0275\u0275advance(4);
    \u0275\u0275property("user", usr_r5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(usr_r5?.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", usr_r5?.email, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.host() === user_r3.email ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mark_external() && user_r3.is_external ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-success", user_r3.checked_in)("bg-pending", !user_r3.checked_in);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(14, 15, user_r3.checked_in ? "COMMON.CHECKED_IN" : "COMMON.CHECKED_IN_NOT"));
  }
}
function AttendeeListComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AttendeeListComponent_For_9_Conditional_0_Template, 15, 17, "div", 7);
  }
  if (rf & 2) {
    const user_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!user_r3.resource && (ctx_r1.host() !== user_r3.email || ctx_r1.show_host()) ? 0 : -1);
  }
}
var AttendeeListComponent = class _AttendeeListComponent {
  constructor() {
    this.host = input(
      "",
      ...ngDevMode ? [{ debugName: "host" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_host = input(
      true,
      ...ngDevMode ? [{ debugName: "show_host" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.list = input(
      [],
      ...ngDevMode ? [{ debugName: "list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.final_list = computed(
      () => {
        const attendee_list = this.list();
        const host = this.host();
        if (!this.show_host()) {
          return attendee_list.filter((user) => user.email !== host);
        }
        if (!host || attendee_list.some((user) => user.email === host)) {
          return attendee_list;
        }
        return [new User({ email: host }), ...attendee_list];
      },
      ...ngDevMode ? [{ debugName: "final_list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hide_close = input(
      false,
      ...ngDevMode ? [{ debugName: "hide_close" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mark_external = input(
      false,
      ...ngDevMode ? [{ debugName: "mark_external" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.custom_title = input(
      "",
      ...ngDevMode ? [{ debugName: "custom_title" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.close = output();
  }
  static {
    this.\u0275fac = function AttendeeListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttendeeListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AttendeeListComponent, selectors: [["attendee-list"]], inputs: { host: [1, "host"], show_host: [1, "show_host"], list: [1, "list"], hide_close: [1, "hide_close"], mark_external: [1, "mark_external"], custom_title: [1, "custom_title"] }, outputs: { close: "close" }, decls: 10, vars: 9, consts: [[1, "bg-base-100", "flex", "h-full", "w-full", "flex-col", "overflow-hidden"], [1, "border-base-200", "flex", "min-h-12", "items-center", "border-b", "p-2"], ["close", "", "icon", "", "ripple", ""], [1, "flex-1", "text-center", "font-medium"], [1, "w-12"], [1, "w-full", "flex-1", "overflow-auto"], ["close", "", "icon", "", "ripple", "", 3, "click"], ["attendee", "", 1, "even:bg-base-200/40", "hover:bg-base-200", "flex", "items-center", "space-x-2", "p-2"], [3, "user"], [1, "w-1/2", "flex-1"], [1, "truncate"], [1, "text-xs", "opacity-60"], [1, "bg-info-light", "rounded", "px-2", "py-1", "font-mono", "text-xs", "shadow"], ["external", "", 1, "bg-warning-light", "rounded", "px-2", "py-1", "font-mono", "text-xs", "shadow"], [1, "p-2"], [1, "h-3", "w-3", "rounded-full", 3, "appTooltip"]], template: function AttendeeListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275conditionalCreate(2, AttendeeListComponent_Conditional_2_Template, 4, 3, "button", 2);
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275text(4);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, AttendeeListComponent_Conditional_6_Template, 1, 0, "div", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 5);
        \u0275\u0275repeaterCreate(8, AttendeeListComponent_For_9_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.hide_close() ? 2 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.custom_title() ? ctx.custom_title() : \u0275\u0275pipeBind3(5, 3, "CALENDAR_EVENT.ATTENDEES_COUNT", \u0275\u0275pureFunction1(7, _c02, ctx.final_list().length), ctx.final_list().length), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.hide_close() ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.final_list());
      }
    }, dependencies: [
      IconComponent,
      UserAvatarComponent,
      TooltipDirective,
      TranslatePipe,
      AsyncPipe,
      UserPipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttendeeListComponent, [{
    type: Component,
    args: [{ selector: "attendee-list", template: `
        <div class="bg-base-100 flex h-full w-full flex-col overflow-hidden">
            <div
                class="border-base-200 flex min-h-12 items-center border-b p-2"
            >
                @if (!hide_close()) {
                    <button
                        [attr.aria-label]="'COMMON.BACK' | translate"
                        close
                        icon
                        ripple
                        (click)="close.emit()"
                    >
                        <icon>arrow_back</icon>
                    </button>
                }
                <div class="flex-1 text-center font-medium">
                    {{
                        custom_title()
                            ? custom_title()
                            : ('CALENDAR_EVENT.ATTENDEES_COUNT'
                              | translate
                                  : { count: final_list().length }
                                  : final_list().length)
                    }}
                </div>
                @if (!hide_close()) {
                    <div class="w-12"></div>
                }
            </div>
            <div class="w-full flex-1 overflow-auto">
                @for (user of final_list(); track user) {
                    @if (
                        !user.resource && (host() !== user.email || show_host())
                    ) {
                        <div
                            attendee
                            class="even:bg-base-200/40 hover:bg-base-200 flex items-center space-x-2 p-2"
                        >
                            @let resolved_host =
                                host() === user.email && !user.name
                                    ? (host() | user: 'email-prefix' | async)
                                    : null;
                            @let usr =
                                resolved_host?.email ? resolved_host : user;
                            <a-user-avatar [user]="usr"></a-user-avatar>
                            <div class="w-1/2 flex-1">
                                <div class="truncate">{{ usr?.name }}</div>
                                <div class="text-xs opacity-60">
                                    {{ usr?.email }}
                                </div>
                            </div>

                            @if (host() === user.email) {
                                <div
                                    class="bg-info-light rounded px-2 py-1 font-mono text-xs shadow"
                                >
                                    {{ 'FORM.HOST' | translate }}
                                </div>
                            }
                            @if (mark_external() && user.is_external) {
                                <div
                                    external
                                    class="bg-warning-light rounded px-2 py-1 font-mono text-xs shadow"
                                >
                                    {{ 'COMMON.TYPE_EXTERNAL' | translate }}
                                </div>
                            }
                            <div class="p-2">
                                <div
                                    class="h-3 w-3 rounded-full"
                                    [class.bg-success]="user.checked_in"
                                    [class.bg-pending]="!user.checked_in"
                                    [appTooltip]="
                                        (user.checked_in
                                            ? 'COMMON.CHECKED_IN'
                                            : 'COMMON.CHECKED_IN_NOT'
                                        ) | translate
                                    "
                                ></div>
                            </div>
                        </div>
                    }
                }
            </div>
        </div>
    `, imports: [
      TranslatePipe,
      IconComponent,
      UserAvatarComponent,
      TooltipDirective,
      AsyncPipe,
      UserPipe
    ] }]
  }], null, { host: [{ type: Input, args: [{ isSignal: true, alias: "host", required: false }] }], show_host: [{ type: Input, args: [{ isSignal: true, alias: "show_host", required: false }] }], list: [{ type: Input, args: [{ isSignal: true, alias: "list", required: false }] }], hide_close: [{ type: Input, args: [{ isSignal: true, alias: "hide_close", required: false }] }], mark_external: [{ type: Input, args: [{ isSignal: true, alias: "mark_external", required: false }] }], custom_title: [{ type: Input, args: [{ isSignal: true, alias: "custom_title", required: false }] }], close: [{ type: Output, args: ["close"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AttendeeListComponent, { className: "AttendeeListComponent", filePath: "libs/events/src/lib/attendee-list.component.ts", lineNumber: 110 });
})();

// libs/events/src/lib/group-event-details-modal.component.ts
var _c03 = (a0) => ({ name: a0 });
var _c1 = (a0, a1) => ({ going: a0, interested: a1 });
function GroupEventDetailsModalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 4);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("source", ctx_r0.event().extension_data?.images[0]);
  }
}
function GroupEventDetailsModalComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "icon", 27);
    \u0275\u0275text(2, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 28);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "CALENDAR_EVENT.GROUP_FEATURED"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275element(2, "div", 29);
    \u0275\u0275elementStart(3, "icon", 30);
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function GroupEventDetailsModalComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "icon");
    \u0275\u0275text(2, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 32);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 31)(7, "icon");
    \u0275\u0275text(8, "help");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 32);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bg-base-200", !ctx_r0.is_interested())("text-base-content", !ctx_r0.is_interested())("opacity-30", !ctx_r0.is_interested())("bg-success", ctx_r0.is_interested())("text-success-content", ctx_r0.is_interested())("opacity-100", ctx_r0.is_interested());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 26, ctx_r0.is_interested() ? "CALENDAR_EVENT.GROUP_INTERESTED" : "CALENDAR_EVENT.GROUP_NOT_INTERESTED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-base-200", !ctx_r0.is_going())("text-base-content", !ctx_r0.is_going())("opacity-30", !ctx_r0.is_going())("bg-success", ctx_r0.is_going())("text-success-content", ctx_r0.is_going())("opacity-100", ctx_r0.is_going());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 28, ctx_r0.is_going() ? "CALENDAR_EVENT.GROUP_GOING" : "CALENDAR_EVENT.GROUP_NOT_GOING"), " ");
  }
}
function GroupEventDetailsModalComponent_ng_template_14_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_ng_template_14_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.remove(ctx_r0.event(), false));
    });
    \u0275\u0275elementStart(1, "div", 9)(2, "icon", 40);
    \u0275\u0275text(3, " delete ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 35);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 1, "CALENDAR_EVENT.GROUP_DELETE"), " ");
  }
}
function GroupEventDetailsModalComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "button", 34)(2, "div", 9)(3, "icon", 11);
    \u0275\u0275text(4, " confirmation_number ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 35);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 36);
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_ng_template_14_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.edit ? ctx_r0.edit(ctx_r0.event()) : "");
    });
    \u0275\u0275elementStart(9, "div", 9)(10, "icon", 11);
    \u0275\u0275text(11, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 35);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 37);
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_ng_template_14_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyPublicEventLink());
    });
    \u0275\u0275elementStart(16, "div", 9)(17, "icon", 11);
    \u0275\u0275text(18, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 35);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(22, GroupEventDetailsModalComponent_ng_template_14_Conditional_22_Template, 7, 3, "button", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", true);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 6, "CALENDAR_EVENT.GROUP_PROMOTE"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 8, "CALENDAR_EVENT.ACTION_EDIT"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.public_event_link());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 10, "CALENDAR_EVENT.GROUP_COPY_URL"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.event().state !== "done" ? 22 : -1);
  }
}
function GroupEventDetailsModalComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "button", 41);
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_ng_template_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleInterest());
    });
    \u0275\u0275elementStart(2, "div", 9)(3, "icon");
    \u0275\u0275text(4, " star ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 39);
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_ng_template_16_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleAttendance());
    });
    \u0275\u0275elementStart(9, "div", 9)(10, "icon");
    \u0275\u0275text(11, " help ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classProp("text-error", ctx_r0.is_interested());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 6, ctx_r0.is_interested() ? "CALENDAR_EVENT.GROUP_INTEREST_REMOVE" : "CALENDAR_EVENT.GROUP_INTEREST_ADD"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("text-error", ctx_r0.is_going());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 8, ctx_r0.is_going() ? "CALENDAR_EVENT.GROUP_GOING_REMOVE" : "CALENDAR_EVENT.GROUP_GOING_ADD"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.space().display_name, " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "CALENDAR_EVENT.GROUP_UNCONFIRMED"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r0.is_onsite() ? "CALENDAR_EVENT.GROUP_BOTH_LOCATIONS" : "CALENDAR_EVENT.GROUP_REMOTE"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.NO_DESCRIPTION"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_65_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "interactive-map", 44);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.level().map_id)("features", ctx_r0.features())("styles", ctx_r0.styles());
  }
}
function GroupEventDetailsModalComponent_Conditional_65_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.space().display_name, " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_65_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "CALENDAR_EVENT.GROUP_UNCONFIRMED"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_65_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.building().display_name || ctx_r0.building().name, ", ", ctx_r0.level().display_name || ctx_r0.level().name, " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_65_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "CALENDAR_EVENT.GROUP_NO_LOCATION"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_65_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 48);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("underline", ctx_r0.event().meeting_url);
    \u0275\u0275property("href", ctx_r0.event().meeting_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, ctx_r0.is_onsite() ? "CALENDAR_EVENT.GROUP_BOTH_LOCATIONS" : "CALENDAR_EVENT.GROUP_REMOTE"), " ");
  }
}
function GroupEventDetailsModalComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 42)(2, "button", 43);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_Conditional_65_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.viewLocation());
    });
    \u0275\u0275conditionalCreate(4, GroupEventDetailsModalComponent_Conditional_65_Conditional_4_Template, 1, 3, "interactive-map", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 45);
    \u0275\u0275conditionalCreate(6, GroupEventDetailsModalComponent_Conditional_65_Conditional_6_Template, 2, 1, "div");
    \u0275\u0275conditionalCreate(7, GroupEventDetailsModalComponent_Conditional_65_Conditional_7_Template, 3, 3, "div", 21);
    \u0275\u0275elementStart(8, "div", 46);
    \u0275\u0275conditionalCreate(9, GroupEventDetailsModalComponent_Conditional_65_Conditional_9_Template, 2, 2, "span");
    \u0275\u0275conditionalCreate(10, GroupEventDetailsModalComponent_Conditional_65_Conditional_10_Template, 3, 3, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, GroupEventDetailsModalComponent_Conditional_65_Conditional_11_Template, 3, 6, "a", 47);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 7, "COMMON.MAP"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.showing_map() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.is_onsite() && ctx_r0.has_space() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.is_onsite() && !ctx_r0.has_space() ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.building() && ctx_r0.level() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.building() || !ctx_r0.level() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.is_online() ? 11 : -1);
  }
}
function GroupEventDetailsModalComponent_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "button", 49);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_Conditional_66_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.show_attendees.set(false));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 50)(4, "attendee-list", 51);
    \u0275\u0275listener("click", function GroupEventDetailsModalComponent_Conditional_66_Template_attendee_list_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.show_attendees.set(false));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("cdkTrapFocusAutoCapture", true);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 7, "COMMON.CLOSE"));
    \u0275\u0275advance(3);
    \u0275\u0275property("show_host", false)("list", ctx_r0.event().attendees)("host", ctx_r0.event().host)("show_host", false)("mark_external", !!ctx_r0.concierge());
  }
}
function publicEventLink(event, system_id, url_path) {
  if (!system_id || !event?.id || event.view_access !== "PUBLIC")
    return "";
  const setting = `${url_path || ""}`;
  const path = (setting.startsWith("/") ? setting : "/public").replace(/\/$/, "");
  return `${window.location.origin}${path}/#/event/${encodeURIComponent(system_id)}/${encodeURIComponent(event.id)}`;
}
var GroupEventDetailsModalComponent = class _GroupEventDetailsModalComponent {
  constructor() {
    this._data = inject(DIALOG_DATA, { optional: true });
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this._clipboard = inject(Clipboard);
    this.edit = this._data?.edit_fn;
    this.space = signal(
      new Space(),
      ...ngDevMode ? [{ debugName: "space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.event = model(
      this._data?.event,
      ...ngDevMode ? [{ debugName: "event" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_limited = signal(
      !this._data,
      ...ngDevMode ? [{ debugName: "is_limited" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.concierge = signal(
      this._data?.concierge,
      ...ngDevMode ? [{ debugName: "concierge" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.building = signal(
      new Building(),
      ...ngDevMode ? [{ debugName: "building" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.level = signal(
      new BuildingLevel(),
      ...ngDevMode ? [{ debugName: "level" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = signal(
      [],
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.locate = signal(
      "",
      ...ngDevMode ? [{ debugName: "locate" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showing_map = signal(
      false,
      ...ngDevMode ? [{ debugName: "showing_map" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_attendees = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_attendees" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.styles = signal(
      {},
      ...ngDevMode ? [{ debugName: "styles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.raw_description = signal(
      "",
      ...ngDevMode ? [{ debugName: "raw_description" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.calendar_space = signal(
      new Space(),
      ...ngDevMode ? [{ debugName: "calendar_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.featured = computed(
      () => this.event().featured || this.event().extension_data?.featured,
      ...ngDevMode ? [{ debugName: "featured" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_space = computed(
      () => !!this.space().id,
      ...ngDevMode ? [{ debugName: "has_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_onsite = computed(
      () => this.event().extension_data.attendance_type !== "ONLINE",
      ...ngDevMode ? [{ debugName: "is_onsite" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_online = computed(
      () => !this.is_onsite() || this.event().extension_data.attendance_type === "ANY",
      ...ngDevMode ? [{ debugName: "is_online" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.body = computed(
      () => {
        if (this.is_online())
          return this.event().body;
        let body = this.event().body;
        const remove_blocks = [
          `<div style="margin-bottom:24px; overflow:hidden; white-space:nowrap">________________________________________________________________________________</div>`,
          `<p>________________________________________________________________________________</p>`
        ];
        for (const block of remove_blocks) {
          const first = body.indexOf(block);
          const last = body.lastIndexOf(block);
          body = body.substring(0, first) + body.substring(last);
        }
        for (const block of remove_blocks) {
          body = body.replace(block, "");
        }
        return body;
      },
      ...ngDevMode ? [{ debugName: "body" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.attendance = computed(
      () => this.event().attendees?.filter((_) => _.checked_in)?.length || 0,
      ...ngDevMode ? [{ debugName: "attendance" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.attendees = computed(
      () => this.event().attendees?.filter((user) => user.email !== this.group_event_calendar())?.length || 0,
      ...ngDevMode ? [{ debugName: "attendees" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.guest_details = computed(
      () => {
        const user = currentUser();
        return this.event().attendees?.find((_) => _.email === user.email);
      },
      ...ngDevMode ? [{ debugName: "guest_details" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_interested = computed(
      () => !!this.guest_details(),
      ...ngDevMode ? [{ debugName: "is_interested" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.is_going = computed(
      () => this.guest_details()?.checked_in,
      ...ngDevMode ? [{ debugName: "is_going" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.system_id = computed(
      () => this.space().id,
      ...ngDevMode ? [{ debugName: "system_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.public_event_link = computed(
      () => publicEventLink(this.event(), this.calendar_space().id, this.public_url_path()),
      ...ngDevMode ? [{ debugName: "public_event_link" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.group_event_calendar = settingSignal("group_events_calendar", "");
    this.public_url_path = settingSignal("public_url_path", "/public");
    this._use_24_hour = settingSignal("use_24_hour_time", false);
    this.time_format = computed(
      () => this._use_24_hour() ? "HH:mm" : "h:mm a",
      ...ngDevMode ? [{ debugName: "time_format" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  remove(event, remove_series) {
    if (event?.state === "done")
      return;
    this._data?.remove_fn(event, remove_series);
  }
  async ngOnInit() {
    const space_pipe = new SpacePipe();
    space_pipe.org = this._org;
    const resource = this.event().resources.find((_) => _.email !== this.group_event_calendar());
    this.space.set(await space_pipe.transform(resource?.id || resource?.email));
    this.calendar_space.set(await space_pipe.transform(this.group_event_calendar()));
    const map_id = this.event().extension_data?.map_id;
    const id = this.space()?.map_id || map_id;
    if (id) {
      this.styles.set({ [`#${id}`]: { fill: "green" } });
      this.features.set([
        {
          location: id,
          content: MapPinComponent,
          data: {}
        }
      ]);
    }
    const zones = this.space().zones || [];
    this.level.set(this._org.levelWithID(zones) || this.level());
    this.building.set(this._org.buildings.find((_) => zones.includes(_.id)) || this._org.building);
    this.locate.set(map_id || "");
    this.raw_description.set(this.removeHtmlTags(this.event().body).trim());
  }
  removeHtmlTags(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return (doc.body.textContent || "").trim();
  }
  viewLocation() {
    if (!this.space().map_id) {
      return notifyInfo("Unable to locate space on map.");
    }
    this.showing_map.set(true);
    const ref = this._dialog.open(MapLocateModalComponent, {
      width: "100vw",
      height: "100vh",
      maxWidth: "100vw",
      maxHeight: "100vh",
      panelClass: "fullscreen-dialog",
      data: { item: this.space }
    });
    ref.closed.subscribe(() => this.showing_map.set(false));
  }
  async toggleInterest() {
    let user = this.guest_details();
    const _user = new GuestUser(currentUser());
    if (this.is_interested() && user) {
      await removeEventGuest(this.event().id, _user, {
        system_id: this.calendar_space().id,
        calendar: this.group_event_calendar()
      });
      this.event.update((event) => new CalendarEvent(__spreadProps(__spreadValues({}, event), {
        attendees: (event.attendees || []).filter((_) => _.email !== user.email)
      })));
    } else {
      user = await addEventGuest(this.event().id, _user, {
        system_id: this.calendar_space().id,
        calendar: this.group_event_calendar()
      });
      this.event.update((event) => new CalendarEvent(__spreadProps(__spreadValues({}, event), {
        attendees: unique([...event.attendees || [], user], "email")
      })));
    }
  }
  copyPublicEventLink() {
    const link = this.public_event_link();
    if (!link)
      return;
    if (this._clipboard.copy(link)) {
      notifyInfo(i18n("CALENDAR_EVENT.GROUP_COPY_URL_SUCCESS"));
    }
  }
  async toggleAttendance() {
    let user = this.guest_details();
    const _user = new GuestUser(currentUser());
    if (!user) {
      user = await addEventGuest(this.event().id, _user, {
        system_id: this.event().system?.id,
        calendar: this.group_event_calendar()
      });
      this.event.update((event) => new CalendarEvent(__spreadProps(__spreadValues({}, event), {
        attendees: unique([...event.attendees || [], user], "email")
      })));
    }
    user = __spreadValues(__spreadValues({}, currentUser()), user || {});
    if (!user.email)
      return;
    await checkinEventGuest(this.event().id, user.email, !this.is_going(), {
      system_id: this.event().system?.id
    });
    const guest = this.event().attendees.find((_) => _.email === user.email);
    if (!guest)
      return;
    this.event.update((event) => new CalendarEvent(__spreadProps(__spreadValues({}, event), {
      attendees: event.attendees.map((attendee) => attendee.email === user.email ? __spreadProps(__spreadValues({}, attendee), { checked_in: !this.is_going() }) : attendee)
    })));
  }
  static {
    this.\u0275fac = function GroupEventDetailsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GroupEventDetailsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GroupEventDetailsModalComponent, selectors: [["group-event-details-modal"]], inputs: { event: [1, "event"] }, outputs: { event: "eventChange" }, decls: 67, vars: 51, consts: [["concierge_menu", ""], ["menu", ""], [1, "relative", "max-h-[80vh]", "w-3xl", "max-w-[calc(100vw-1rem)]", "overflow-hidden"], [1, "bg-base-200", "relative", "flex", "h-52", "w-full", "items-center", "justify-between", "overflow-hidden"], ["alt", "", "auth", "", 1, "absolute", "top-1/2", "left-1/2", "min-h-full", "min-w-full", "-translate-x-1/2", "-translate-y-1/2", "object-cover", 3, "source"], [1, "bg-info", "text-info-content", "absolute", "top-0", "left-0", "flex", "items-center", "space-x-2", "rounded-br", "py-2", "pr-4", "pl-2", "text-sm"], ["icon", "", "appDialogClose", "", 1, "absolute", "top-1", "right-1", "overflow-hidden"], [1, "border-base-200", "flex", "items-center", "justify-between", "border-b", "px-8", "py-4"], [1, "text-left", "text-xl"], [1, "flex", "items-center", "space-x-2"], ["btn", "", "ripple", "", 1, "clear", "bg-base-200", "text-base-content", "w-11", 3, "disabled", "cdkMenuTriggerFor"], [1, "text-2xl"], [1, "flex", "max-h-[calc(80vh-18rem)]", "flex-1", "space-x-6", "overflow-x-hidden", "overflow-y-auto", "p-8"], [1, "flex", "w-1/3", "flex-1", "flex-col", "space-y-2"], [1, "flex", "items-center", "space-x-4"], [1, "bg-base-200", "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-full"], [1, "pt-4", "font-medium"], [1, "flex", "flex-col"], [1, "text-sm"], [1, "text-sm", "opacity-70"], [1, "flex", "flex-col", "text-sm"], [1, "opacity-70"], ["ripple", "", 1, "flex", "min-h-12", "items-center", "space-x-4", "rounded-sm", 3, "click"], [1, "pb-4", "text-sm"], ["event-details", "", 3, "innerHTML"], [1, "flex", "w-[20rem]"], ["cdkTrapFocus", "", 1, "absolute", "inset-0", "z-50", 3, "cdkTrapFocusAutoCapture"], [1, "text-base"], [1, "uppercase"], [1, "bg-base-100", "absolute", "inset-0", "z-0", "opacity-30"], [1, "z-10"], ["btn", "", 1, "flex", "h-10", "items-center", "space-x-2", "rounded-sm", "px-4"], [1, "pr-2"], ["cdkMenu", ""], ["cdkMenuItem", "", 3, "disabled"], [1, "mr-2"], ["cdkMenuItem", "", "appDialogClose", "", 3, "click"], ["cdkMenuItem", "", 3, "click", "disabled"], ["cdkMenuItem", ""], ["cdkMenuItem", "", 3, "click"], [1, "text-error", "text-2xl"], ["cdkMenuItem", "", 1, "flex", "items-center", "space-x-2", 3, "click"], [1, "border-base-300", "w-full", "border"], ["ripple", "", 1, "bg-base-200", "relative", "h-40", "w-full", 3, "click"], [3, "src", "features", "styles"], [1, "space-y-2", "p-4"], [1, "mt-0!", "text-sm", "opacity-70"], ["target", "_blank", "rel", "noopener noreferrer", 1, "mt-4", "opacity-70", 3, "underline", "href"], ["target", "_blank", "rel", "noopener noreferrer", 1, "mt-4", "opacity-70", 3, "href"], [1, "bg-base-content", "absolute", "inset-0", "opacity-60", 3, "click"], [1, "absolute", "inset-y-8", "left-1/2", "w-[24rem]", "-translate-x-1/2", "overflow-hidden", "rounded-sm", "shadow-sm"], [3, "click", "show_host", "list", "host", "mark_external"]], template: function GroupEventDetailsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
        \u0275\u0275conditionalCreate(2, GroupEventDetailsModalComponent_Conditional_2_Template, 1, 1, "img", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, GroupEventDetailsModalComponent_Conditional_3_Template, 6, 3, "div", 5);
        \u0275\u0275conditionalCreate(4, GroupEventDetailsModalComponent_Conditional_4_Template, 5, 3, "button", 6);
        \u0275\u0275elementStart(5, "div", 7)(6, "h3", 8);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 9);
        \u0275\u0275conditionalCreate(9, GroupEventDetailsModalComponent_Conditional_9_Template, 12, 30);
        \u0275\u0275elementStart(10, "button", 10);
        \u0275\u0275pipe(11, "translate");
        \u0275\u0275elementStart(12, "icon", 11);
        \u0275\u0275text(13, "more_horiz");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(14, GroupEventDetailsModalComponent_ng_template_14_Template, 23, 12, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(16, GroupEventDetailsModalComponent_ng_template_16_Template, 15, 10, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 12)(19, "div", 13)(20, "div", 14)(21, "div", 15)(22, "icon");
        \u0275\u0275text(23, "person");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div");
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "h3", 16);
        \u0275\u0275text(28);
        \u0275\u0275pipe(29, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div", 14)(31, "div", 15)(32, "icon");
        \u0275\u0275text(33, "calendar_today");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(34, "div", 17)(35, "div", 18);
        \u0275\u0275text(36);
        \u0275\u0275pipe(37, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "div", 19);
        \u0275\u0275text(39);
        \u0275\u0275pipe(40, "date");
        \u0275\u0275pipe(41, "date");
        \u0275\u0275pipe(42, "date");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(43, "div", 14)(44, "div", 15)(45, "icon");
        \u0275\u0275text(46, "place");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "div", 20);
        \u0275\u0275conditionalCreate(48, GroupEventDetailsModalComponent_Conditional_48_Template, 2, 1, "div");
        \u0275\u0275conditionalCreate(49, GroupEventDetailsModalComponent_Conditional_49_Template, 3, 3, "div", 21);
        \u0275\u0275conditionalCreate(50, GroupEventDetailsModalComponent_Conditional_50_Template, 3, 3, "div", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "button", 22);
        \u0275\u0275listener("click", function GroupEventDetailsModalComponent_Template_button_click_51_listener() {
          return ctx.show_attendees.set(!ctx.is_limited() && true);
        });
        \u0275\u0275elementStart(52, "div", 15)(53, "icon");
        \u0275\u0275text(54, "person");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(55, "div");
        \u0275\u0275text(56);
        \u0275\u0275pipe(57, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(58, "h3", 16);
        \u0275\u0275text(59);
        \u0275\u0275pipe(60, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "div", 23);
        \u0275\u0275element(62, "span", 24);
        \u0275\u0275conditionalCreate(63, GroupEventDetailsModalComponent_Conditional_63_Template, 3, 3, "span", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(64, "div");
        \u0275\u0275conditionalCreate(65, GroupEventDetailsModalComponent_Conditional_65_Template, 12, 9, "div", 25);
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(66, GroupEventDetailsModalComponent_Conditional_66_Template, 5, 9, "div", 26);
      }
      if (rf & 2) {
        const concierge_menu_r7 = \u0275\u0275reference(15);
        const menu_r8 = \u0275\u0275reference(17);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.event().extension_data?.images?.length ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.featured() ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.is_limited() ? 4 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.event().title, " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.concierge() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.event().state === "done")("cdkMenuTriggerFor", ctx.concierge() ? concierge_menu_r7 : menu_r8);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(11, 23, "COMMON.MORE_OPTIONS"));
        \u0275\u0275advance(15);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(26, 25, "CALENDAR_EVENT.GROUP_HOST", \u0275\u0275pureFunction1(46, _c03, ctx.event().organiser?.name || ctx.event().host)), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 28, "CALENDAR_EVENT.GROUP_WHEN_WHERE"), " ");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 30, "CALENDAR_EVENT.GROUP_DATE_TIME"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind2(40, 32, ctx.event().date, "EEEE, d MMMM, yyyy"), " . ", \u0275\u0275pipeBind2(41, 35, ctx.event().date, ctx.time_format()), " - ", \u0275\u0275pipeBind2(42, 38, ctx.event().date + ctx.event().duration * 60 * 1e3, ctx.time_format()), " ");
        \u0275\u0275advance(9);
        \u0275\u0275conditional(ctx.is_onsite() && ctx.has_space() ? 48 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.is_onsite() && !ctx.has_space() ? 49 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.is_online() ? 50 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(57, 41, "CALENDAR_EVENT.GROUP_ATTENDEES", \u0275\u0275pureFunction2(48, _c1, ctx.attendance(), ctx.attendees())), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(60, 44, "CALENDAR_EVENT.GROUP_ABOUT"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("innerHTML", ctx.body(), \u0275\u0275sanitizeHtml);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.raw_description() ? 63 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.level() ? 65 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_attendees() ? 66 : -1);
      }
    }, dependencies: [
      CommonModule,
      IconComponent,
      AttendeeListComponent,
      InteractiveMapComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      DialogCloseDirective,
      AuthenticatedImageDirective,
      CdkTrapFocus,
      DatePipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GroupEventDetailsModalComponent, [{
    type: Component,
    args: [{ selector: `group-event-details-modal`, template: `
        <div
            class="relative max-h-[80vh] w-3xl max-w-[calc(100vw-1rem)] overflow-hidden"
        >
            <div
                class="bg-base-200 relative flex h-52 w-full items-center justify-between overflow-hidden"
            >
                @if (event().extension_data?.images?.length) {
                    <img
                        alt=""
                        auth
                        [source]="event().extension_data?.images[0]"
                        class="absolute top-1/2 left-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
                    />
                }
            </div>

            @if (featured()) {
                <div
                    class="bg-info text-info-content absolute top-0 left-0 flex items-center space-x-2 rounded-br py-2 pr-4 pl-2 text-sm"
                >
                    <icon class="text-base">star</icon>
                    <div class="uppercase">
                        {{ 'CALENDAR_EVENT.GROUP_FEATURED' | translate }}
                    </div>
                </div>
            }
            @if (!is_limited()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    appDialogClose
                    class="absolute top-1 right-1 overflow-hidden"
                >
                    <div
                        class="bg-base-100 absolute inset-0 z-0 opacity-30"
                    ></div>
                    <icon class="z-10">close</icon>
                </button>
            }
            <div
                class="border-base-200 flex items-center justify-between border-b px-8 py-4"
            >
                <h3 class="text-left text-xl">
                    {{ event().title }}
                </h3>
                <div class="flex items-center space-x-2">
                    @if (!concierge()) {
                        <div
                            btn
                            class="flex h-10 items-center space-x-2 rounded-sm px-4"
                            [class.bg-base-200]="!is_interested()"
                            [class.text-base-content]="!is_interested()"
                            [class.opacity-30]="!is_interested()"
                            [class.bg-success]="is_interested()"
                            [class.text-success-content]="is_interested()"
                            [class.opacity-100]="is_interested()"
                        >
                            <icon>star</icon>
                            <div class="pr-2">
                                {{
                                    (is_interested()
                                        ? 'CALENDAR_EVENT.GROUP_INTERESTED'
                                        : 'CALENDAR_EVENT.GROUP_NOT_INTERESTED'
                                    ) | translate
                                }}
                            </div>
                        </div>
                        <div
                            btn
                            class="flex h-10 items-center space-x-2 rounded-sm px-4"
                            [class.bg-base-200]="!is_going()"
                            [class.text-base-content]="!is_going()"
                            [class.opacity-30]="!is_going()"
                            [class.bg-success]="is_going()"
                            [class.text-success-content]="is_going()"
                            [class.opacity-100]="is_going()"
                        >
                            <icon>help</icon>
                            <div class="pr-2">
                                {{
                                    (is_going()
                                        ? 'CALENDAR_EVENT.GROUP_GOING'
                                        : 'CALENDAR_EVENT.GROUP_NOT_GOING'
                                    ) | translate
                                }}
                            </div>
                        </div>
                    }
                    <button
                        [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                        btn
                        ripple
                        class="clear bg-base-200 text-base-content w-11"
                        [disabled]="event().state === 'done'"
                        [cdkMenuTriggerFor]="
                            concierge() ? concierge_menu : menu
                        "
                    >
                        <icon class="text-2xl">more_horiz</icon>
                    </button>
                    <ng-template #concierge_menu
                        ><div cdkMenu>
                            <button cdkMenuItem [disabled]="true">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">
                                        confirmation_number
                                    </icon>
                                    <div class="mr-2">
                                        {{
                                            'CALENDAR_EVENT.GROUP_PROMOTE'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                            <button
                                cdkMenuItem
                                (click)="edit ? edit(event()) : ''"
                                appDialogClose
                            >
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">edit</icon>
                                    <div class="mr-2">
                                        {{
                                            'CALENDAR_EVENT.ACTION_EDIT'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                            <button
                                cdkMenuItem
                                [disabled]="!public_event_link()"
                                (click)="copyPublicEventLink()"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon class="text-2xl">content_copy</icon>
                                    <div class="mr-2">
                                        {{
                                            'CALENDAR_EVENT.GROUP_COPY_URL'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                            @if (event().state !== 'done') {
                                <button
                                    cdkMenuItem
                                    (click)="remove(event(), false)"
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-error text-2xl">
                                            delete
                                        </icon>
                                        <div class="mr-2">
                                            {{
                                                'CALENDAR_EVENT.GROUP_DELETE'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                            }
                        </div></ng-template
                    >
                    <ng-template #menu
                        ><div cdkMenu>
                            <button
                                cdkMenuItem
                                class="flex items-center space-x-2"
                                (click)="toggleInterest()"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon [class.text-error]="is_interested()">
                                        star
                                    </icon>
                                    <span>
                                        {{
                                            (is_interested()
                                                ? 'CALENDAR_EVENT.GROUP_INTEREST_REMOVE'
                                                : 'CALENDAR_EVENT.GROUP_INTEREST_ADD'
                                            ) | translate
                                        }}
                                    </span>
                                </div>
                            </button>
                            <button cdkMenuItem (click)="toggleAttendance()">
                                <div class="flex items-center space-x-2">
                                    <icon [class.text-error]="is_going()">
                                        help
                                    </icon>
                                    <span>
                                        {{
                                            (is_going()
                                                ? 'CALENDAR_EVENT.GROUP_GOING_REMOVE'
                                                : 'CALENDAR_EVENT.GROUP_GOING_ADD'
                                            ) | translate
                                        }}
                                    </span>
                                </div>
                            </button>
                        </div></ng-template
                    >
                </div>
            </div>
            <div
                class="flex max-h-[calc(80vh-18rem)] flex-1 space-x-6 overflow-x-hidden overflow-y-auto p-8"
            >
                <div class="flex w-1/3 flex-1 flex-col space-y-2">
                    <div class="flex items-center space-x-4">
                        <div
                            class="bg-base-200 flex h-10 w-10 items-center justify-center rounded-full"
                        >
                            <icon>person</icon>
                        </div>
                        <div>
                            {{
                                'CALENDAR_EVENT.GROUP_HOST'
                                    | translate
                                        : {
                                              name:
                                                  event().organiser?.name ||
                                                  event().host,
                                          }
                            }}
                        </div>
                    </div>
                    <h3 class="pt-4 font-medium">
                        {{ 'CALENDAR_EVENT.GROUP_WHEN_WHERE' | translate }}
                    </h3>
                    <div class="flex items-center space-x-4">
                        <div
                            class="bg-base-200 flex h-10 w-10 items-center justify-center rounded-full"
                        >
                            <icon>calendar_today</icon>
                        </div>
                        <div class="flex flex-col">
                            <div class="text-sm">
                                {{
                                    'CALENDAR_EVENT.GROUP_DATE_TIME' | translate
                                }}
                            </div>
                            <div class="text-sm opacity-70">
                                {{ event().date | date: 'EEEE, d MMMM, yyyy' }}
                                . {{ event().date | date: time_format() }} -
                                {{
                                    event().date + event().duration * 60 * 1000
                                        | date: time_format()
                                }}
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div
                            class="bg-base-200 flex h-10 w-10 items-center justify-center rounded-full"
                        >
                            <icon>place</icon>
                        </div>
                        <div class="flex flex-col text-sm">
                            @if (is_onsite() && has_space()) {
                                <div>
                                    {{ space().display_name }}
                                </div>
                            }
                            @if (is_onsite() && !has_space()) {
                                <div class="opacity-70">
                                    {{
                                        'CALENDAR_EVENT.GROUP_UNCONFIRMED'
                                            | translate
                                    }}
                                </div>
                            }
                            @if (is_online()) {
                                <div class="opacity-70">
                                    {{
                                        (is_onsite()
                                            ? 'CALENDAR_EVENT.GROUP_BOTH_LOCATIONS'
                                            : 'CALENDAR_EVENT.GROUP_REMOTE'
                                        ) | translate
                                    }}
                                </div>
                            }
                        </div>
                    </div>
                    <button
                        ripple
                        (click)="show_attendees.set(!is_limited() && true)"
                        class="flex min-h-12 items-center space-x-4 rounded-sm"
                    >
                        <div
                            class="bg-base-200 flex h-10 w-10 items-center justify-center rounded-full"
                        >
                            <icon>person</icon>
                        </div>
                        <div>
                            {{
                                'CALENDAR_EVENT.GROUP_ATTENDEES'
                                    | translate
                                        : {
                                              going: attendance(),
                                              interested: attendees(),
                                          }
                            }}
                        </div>
                    </button>
                    <h3 class="pt-4 font-medium">
                        {{ 'CALENDAR_EVENT.GROUP_ABOUT' | translate }}
                    </h3>
                    <div class="pb-4 text-sm">
                        <span event-details [innerHTML]="body()"></span>
                        @if (!raw_description()) {
                            <span class="opacity-70">
                                {{ 'COMMON.NO_DESCRIPTION' | translate }}
                            </span>
                        }
                    </div>
                </div>
                <div>
                    @if (level()) {
                        <div class="flex w-[20rem]">
                            <div class="border-base-300 w-full border">
                                <button
                                    ripple
                                    class="bg-base-200 relative h-40 w-full"
                                    [attr.aria-label]="'COMMON.MAP' | translate"
                                    (click)="viewLocation()"
                                >
                                    @if (!showing_map()) {
                                        <interactive-map
                                            [src]="level().map_id"
                                            [features]="features()"
                                            [styles]="styles()"
                                        ></interactive-map>
                                    }
                                </button>
                                <div class="space-y-2 p-4">
                                    @if (is_onsite() && has_space()) {
                                        <div>
                                            {{ space().display_name }}
                                        </div>
                                    }
                                    @if (is_onsite() && !has_space()) {
                                        <div class="opacity-70">
                                            {{
                                                'CALENDAR_EVENT.GROUP_UNCONFIRMED'
                                                    | translate
                                            }}
                                        </div>
                                    }
                                    <div class="mt-0! text-sm opacity-70">
                                        @if (building() && level()) {
                                            <span>
                                                {{
                                                    building().display_name ||
                                                        building().name
                                                }},
                                                {{
                                                    level().display_name ||
                                                        level().name
                                                }}
                                            </span>
                                        }
                                        @if (!building() || !level()) {
                                            <span>
                                                {{
                                                    'CALENDAR_EVENT.GROUP_NO_LOCATION'
                                                        | translate
                                                }}
                                            </span>
                                        }
                                    </div>
                                    @if (is_online()) {
                                        <a
                                            class="mt-4 opacity-70"
                                            [class.underline]="
                                                event().meeting_url
                                            "
                                            [href]="event().meeting_url"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {{
                                                (is_onsite()
                                                    ? 'CALENDAR_EVENT.GROUP_BOTH_LOCATIONS'
                                                    : 'CALENDAR_EVENT.GROUP_REMOTE'
                                                ) | translate
                                            }}
                                        </a>
                                    }
                                </div>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>
        @if (show_attendees()) {
            <div
                class="absolute inset-0 z-50"
                cdkTrapFocus
                [cdkTrapFocusAutoCapture]="true"
            >
                <button
                    class="bg-base-content absolute inset-0 opacity-60"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    (click)="show_attendees.set(false)"
                ></button>
                <div
                    class="absolute inset-y-8 left-1/2 w-[24rem] -translate-x-1/2 overflow-hidden rounded-sm shadow-sm"
                >
                    <attendee-list
                        [show_host]="false"
                        [list]="event().attendees"
                        [host]="event().host"
                        [show_host]="false"
                        [mark_external]="!!concierge()"
                        (click)="show_attendees.set(false)"
                    ></attendee-list>
                </div>
            </div>
        }
    `, imports: [
      CommonModule,
      TranslatePipe,
      IconComponent,
      AttendeeListComponent,
      InteractiveMapComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      DialogCloseDirective,
      AuthenticatedImageDirective,
      CdkTrapFocus
    ] }]
  }], null, { event: [{ type: Input, args: [{ isSignal: true, alias: "event", required: false }] }, { type: Output, args: ["eventChange"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GroupEventDetailsModalComponent, { className: "GroupEventDetailsModalComponent", filePath: "libs/events/src/lib/group-event-details-modal.component.ts", lineNumber: 504 });
})();

export {
  MapLocateModalComponent,
  AttendeeListComponent,
  GroupEventDetailsModalComponent
};
//# debugId=e07c8768-3a30-5223-8d7a-79de18280b12
//# sourceMappingURL=chunk-FPPUP4DG.js.map
