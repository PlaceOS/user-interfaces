import {
  unsavedChangesGuard
} from "./chunk-LLZGYAXS.js";
import {
  jsonRecord,
  showMetadata
} from "./chunk-3WMHSTNE.js";
import {
  confirmAction,
  errorText
} from "./chunk-FMJTEFNF.js";
import {
  SimpleTableComponent
} from "./chunk-U766LKBZ.js";
import {
  UserListFieldComponent
} from "./chunk-5IUG7VGZ.js";
import "./chunk-4F7MOUVQ.js";
import "./chunk-TJ53G66B.js";
import "./chunk-DI7Z7XEU.js";
import {
  ApplicationSidebarComponent,
  RichTextInputComponent
} from "./chunk-5EFXG5IT.js";
import "./chunk-NJA5DSYV.js";
import "./chunk-TFTLLQ6A.js";
import {
  FullscreenModalShellComponent
} from "./chunk-5WT7AZWH.js";
import "./chunk-OLN7MVB6.js";
import {
  buildingDayEnd,
  buildingDayStart
} from "./chunk-4HQB5JZM.js";
import {
  BuildingPipe
} from "./chunk-C4ON5NBK.js";
import "./chunk-MSCJ4SKK.js";
import {
  queryAllEvents
} from "./chunk-Z4WZIJHQ.js";
import {
  toSignal
} from "./chunk-Y2GAJUC6.js";
import {
  queryAllBookings
} from "./chunk-BS7MAMOO.js";
import "./chunk-7M7LUVU7.js";
import "./chunk-73VBPUSL.js";
import {
  SelectComponent
} from "./chunk-YCJCJQ24.js";
import "./chunk-6ANSKEBS.js";
import "./chunk-RXI47NSM.js";
import "./chunk-HHWB3E6W.js";
import {
  OptionComponent
} from "./chunk-RWQCBTQO.js";
import "./chunk-MUJBSKB4.js";
import "./chunk-XH3TSDHQ.js";
import "./chunk-GLZKIWHY.js";
import {
  SpinnerComponent
} from "./chunk-G5RFRVEH.js";
import "./chunk-PR7VO35N.js";
import "./chunk-XOJSCLOA.js";
import "./chunk-FHAHU65C.js";
import {
  TooltipDirective
} from "./chunk-6AITLTUM.js";
import "./chunk-UXKOCYO5.js";
import "./chunk-TCXSSG3Z.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-SR5AZ22H.js";
import "./chunk-GTFL6VP5.js";
import {
  Dialog,
  DialogRef
} from "./chunk-JVHANWEQ.js";
import "./chunk-2VRYV3XD.js";
import "./chunk-DWCIQIE5.js";
import {
  FormFieldComponent
} from "./chunk-NLYVPEFE.js";
import {
  FormField,
  form,
  required,
  validate
} from "./chunk-7GXAYHT4.js";
import "./chunk-MAQGSQ4E.js";
import "./chunk-N6AUC65Y.js";
import "./chunk-TFCDEXQL.js";
import "./chunk-6PU2H4SP.js";
import "./chunk-7UHX37MW.js";
import "./chunk-TTB6AZFK.js";
import "./chunk-B3N2S332.js";
import {
  TranslatePipe
} from "./chunk-SEA5JNJK.js";
import {
  IconComponent
} from "./chunk-EI6ALASU.js";
import "./chunk-EEYHBZMB.js";
import {
  AsyncHandler,
  Clipboard,
  OrganisationService,
  SettingsService,
  currentUser,
  firstValueWhere,
  getUnixTime,
  jsonEqual,
  jsonList,
  toJsonValue
} from "./chunk-K4US7MPE.js";
import {
  extractTextFromHTML,
  i18n,
  metadata_exports,
  orThrow,
  randomString,
  unique
} from "./chunk-D4WGAXOH.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-4DOPOL5G.js";
import "./chunk-YRZDBVH7.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule,
  RouterOutlet
} from "./chunk-KUSGQA2R.js";
import {
  CommonModule,
  Component,
  DatePipe,
  DestroyRef,
  Injectable,
  Injector,
  NgTemplateOutlet,
  computed,
  effect,
  inject,
  resource,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainer,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction6,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-6ACOTTYN.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/email-templates/email-templates-state.service.ts
var EmailTemplatesStateService = class _EmailTemplatesStateService extends AsyncHandler {
  constructor() {
    super(...arguments);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._dialog = inject(Dialog);
    this._injector = inject(Injector);
    this._filters = signal(
      {},
      ...ngDevMode ? [{ debugName: "_filters" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._change = signal(
      0,
      ...ngDevMode ? [{ debugName: "_change" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._zone_ids = computed(() => ({
      building: this._org.active_building()?.id,
      region: this._org.active_region()?.id
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_zone_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._has_building = computed(
      () => !!this._zone_ids().building,
      ...ngDevMode ? [{ debugName: "_has_building" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._template_definitions = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_template_definitions" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({
        has_building: this._has_building(),
        change: this._change()
      }),
      defaultValue: [],
      loader: async ({ params, abortSignal }) => {
        if (!params.has_building)
          return [];
        const metadata = await showMetadata(this._org.organisation.id, "email_template_fields", { signal: abortSignal }).catch(() => null);
        const definitions = jsonRecord(metadata?.details);
        return Object.keys(definitions).map((key) => ({
          id: key,
          name: definitions[key].name,
          module_name: definitions[key].module_name,
          name_details: definitions[key].name.split(":"),
          description: definitions[key].description || "",
          fields: definitions[key].fields.map((field) => ({
            name: field.name,
            description: field.description || ""
          }))
        }));
      }
    }));
    this.template_definitions = this._template_definitions.value;
    this.template_groups = computed(
      () => {
        const defs = this.template_definitions();
        const groups = unique(defs.map((_) => _.module_name));
        if (!groups.length)
          return [{ name: "", items: defs }];
        return groups.map((name) => ({
          name,
          items: defs.filter((_) => _.module_name === name)
        }));
      },
      ...ngDevMode ? [{ debugName: "template_groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._templates = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_templates" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => __spreadProps(__spreadValues({}, this._zone_ids()), { change: this._change() }),
      defaultValue: [],
      loader: ({ params, abortSignal }) => this._queryTemplates(params.building, params.region, {
        signal: abortSignal
      })
    }));
    this.templates = this._templates.value;
    this.filters = this._filters.asReadonly();
    this.filtered_templates = computed(
      () => {
        const templates = this.templates();
        const category = this.filters().category || "";
        return templates.filter((_) => _.category === category || category === "");
      },
      ...ngDevMode ? [{ debugName: "filtered_templates" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  _processTemplates(metadata, zone_id) {
    return jsonList(metadata.details).map((template) => __spreadProps(__spreadValues({}, template), { zone_id }));
  }
  /**
   * Read a zone's stored templates, apply `update` and write the result.
   * Read errors are not caught, so a failed read never becomes an empty
   * list that is written back.
   */
  async _writeZoneTemplates(zone_id, update) {
    const metadata = await showMetadata(zone_id, "email_templates");
    const list = jsonList(metadata.details);
    await metadata_exports.update({
      id: zone_id,
      body: {
        name: "email_templates",
        details: toJsonValue(update(list)),
        description: metadata.description || "Email Templates for Zone"
      }
    }).then(orThrow);
  }
  /** Query the merged list of templates for the given building/region */
  async _queryTemplates(building, region, options = {}) {
    if (!building)
      return [];
    const [org_templates, bld_templates, region_templates] = await Promise.all([
      showMetadata(this._org.organisation.id, "email_templates", options).then((_) => this._processTemplates(_, this._org.organisation.id)).catch(() => []),
      showMetadata(building, "email_templates", options).then((_) => this._processTemplates(_, building)).catch(() => []),
      region ? showMetadata(region, "email_templates", options).then((_) => this._processTemplates(_, region)).catch(() => []) : Promise.resolve([])
    ]);
    return org_templates.concat(bld_templates).concat(region_templates);
  }
  /**
   * The template with `id`. When the templates list is loading, it waits
   * for that load, so it does not send the same requests again.
   */
  async loadTemplate(id) {
    if (untracked(this._templates.isLoading)) {
      const status = await firstValueWhere(this._templates.status, (status2) => status2 !== "loading" && status2 !== "reloading", this._injector);
      if (status === "resolved") {
        return this.templates().find((_) => _.id === id);
      }
    }
    const template_list = await this._queryTemplates(this._org.active_building()?.id, this._org.active_region()?.id);
    return template_list.find((_) => _.id === id);
  }
  async saveTemplate(template, old_zone = "") {
    if (!template.zone_id)
      throw new Error(i18n("COMMON.BUILDING_REQUIRED"));
    const moved = !!template.id && !!old_zone && old_zone !== template.zone_id;
    if (!template.id) {
      template.id = `template-${randomString(8)}`;
      template.created_at = getUnixTime(Date.now());
    }
    template.updated_at = getUnixTime(Date.now());
    try {
      await this._writeZoneTemplates(template.zone_id, (list) => [
        ...list.filter((_) => _.id !== template.id),
        template
      ]);
      if (moved) {
        await this._writeZoneTemplates(old_zone, (list) => list.filter((_) => _.id !== template.id));
      }
    } catch (e) {
      notifyError(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_SAVE_ERROR", {
        error: errorText(e)
      }));
      throw e;
    }
    notifySuccess(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_SAVE_SUCCESS"));
    this.timeout("changed", () => this._change.set(Date.now()));
  }
  async removeTemplate(template) {
    const removed = await confirmAction(this._dialog, {
      title: i18n("APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_TITLE"),
      content: i18n("APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_MSG", {
        name: template.subject
      }),
      icon: { content: "delete_forever" },
      confirm_text: i18n("COMMON.REMOVE")
    }, {
      loading: i18n("APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_LOADING"),
      action: () => this._writeZoneTemplates(template.zone_id, (list) => list.filter((_) => _.id !== template.id)),
      error: (e) => i18n("APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_ERROR", {
        error: errorText(e)
      })
    });
    if (!removed)
      return;
    notifySuccess(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE_SUCCESS"));
    this.timeout("changed", () => this._change.set(Date.now()));
  }
  setFilters(filters) {
    this._filters.set(__spreadValues(__spreadValues({}, this._filters()), filters));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275EmailTemplatesStateService_BaseFactory;
      return function EmailTemplatesStateService_Factory(__ngFactoryType__) {
        return (\u0275EmailTemplatesStateService_BaseFactory || (\u0275EmailTemplatesStateService_BaseFactory = \u0275\u0275getInheritedFactory(_EmailTemplatesStateService)))(__ngFactoryType__ || _EmailTemplatesStateService);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EmailTemplatesStateService, factory: _EmailTemplatesStateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailTemplatesStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// apps/concierge/src/app/email-templates/email-template-manage.component.ts
var _c0 = () => ["/email-templates"];
var _c1 = () => [];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.name;
function EmailTemplateManageComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(4, _c0));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "COMMON.CLOSE"));
  }
}
function EmailTemplateManageComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bld_r1 = ctx.$implicit;
    \u0275\u0275property("value", bld_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", bld_r1.display_name || bld_r1.name, " ");
  }
}
function EmailTemplateManageComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.TRIGGER_SELECT"), " ");
  }
}
function EmailTemplateManageComponent_ng_template_32_For_5_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 20);
    \u0275\u0275text(1, "done");
    \u0275\u0275elementEnd();
  }
}
function EmailTemplateManageComponent_ng_template_32_For_5_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function EmailTemplateManageComponent_ng_template_32_For_5_For_3_Template_button_click_0_listener() {
      const tmpl_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.model.update((m) => __spreadProps(__spreadValues({}, m), { trigger: tmpl_r5.id })));
    });
    \u0275\u0275elementStart(1, "div", 36)(2, "div", 37)(3, "div", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 39);
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "span", 40);
    \u0275\u0275text(8, ":");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(9, EmailTemplateManageComponent_ng_template_32_For_5_For_3_Conditional_9_Template, 2, 0, "icon", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tmpl_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", tmpl_r5.description, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", tmpl_r5.name || tmpl_r5.module_name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.model().trigger === tmpl_r5.id ? 9 : -1);
  }
}
function EmailTemplateManageComponent_ng_template_32_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, EmailTemplateManageComponent_ng_template_32_For_5_For_3_Template, 10, 3, "button", 35, _forTrack0);
  }
  if (rf & 2) {
    const group_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r6.name);
    \u0275\u0275advance();
    \u0275\u0275repeater(group_r6.items);
  }
}
function EmailTemplateManageComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "button", 33);
    \u0275\u0275listener("click", function EmailTemplateManageComponent_ng_template_32_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.model.update((m) => __spreadProps(__spreadValues({}, m), { trigger: "" })));
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, EmailTemplateManageComponent_ng_template_32_For_5_Template, 4, 1, null, null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "COMMON.NONE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.definitions());
  }
}
function EmailTemplateManageComponent_ng_template_37_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function EmailTemplateManageComponent_ng_template_37_For_2_Template_button_click_0_listener() {
      const field_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.copyField(field_r8.name));
    });
    \u0275\u0275elementStart(1, "div", 42)(2, "div", 43);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const field_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", field_r8.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", field_r8.description, " ");
  }
}
function EmailTemplateManageComponent_ng_template_37_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("disabled", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "APP.CONCIERGE.EMAIL_TEMPLATES_PLACEHOLDERS_EMPTY"), " ");
  }
}
function EmailTemplateManageComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275repeaterCreate(1, EmailTemplateManageComponent_ng_template_37_For_2_Template, 6, 2, "button", 35, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(3, EmailTemplateManageComponent_ng_template_37_Conditional_3_Template, 3, 4, "button", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.active_trigger()?.fields || \u0275\u0275pureFunction0(1, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!(ctx_r2.active_trigger()?.fields || \u0275\u0275pureFunction0(2, _c1)).length ? 3 : -1);
  }
}
function EmailTemplateManageComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 30)(1, "button", 44);
    \u0275\u0275listener("click", function EmailTemplateManageComponent_Conditional_74_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.save());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "APP.CONCIERGE.EMAIL_TEMPLATES_SAVE"), " ");
  }
}
function EmailTemplateManageComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275elementStart(1, "div", 45);
    \u0275\u0275element(2, "app-spinner", 46);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.loading());
  }
}
var EmailTemplateManageComponent = class _EmailTemplateManageComponent extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._state = inject(EmailTemplatesStateService);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._clipboard = inject(Clipboard);
    this._params = toSignal(this._route.paramMap, {
      initialValue: this._route.snapshot.paramMap
    });
    this.loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.template = signal(
      null,
      ...ngDevMode ? [{ debugName: "template" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.definitions = this._state.template_groups;
    this.buildings = this._org.building_list;
    this.model = signal(
      {
        id: "",
        reply_to: "",
        from: "",
        to: "",
        cc: "",
        bcc: "",
        subject: "",
        category: "internal",
        trigger: "",
        html: "",
        zone_id: ""
      },
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = form(this.model, (p) => {
      required(p.subject);
      required(p.html);
    });
    this.active_trigger = computed(
      () => {
        const trigger_id = this.model().trigger;
        return this.definitions().flatMap((group) => group.items).find((_) => _.id === trigger_id);
      },
      ...ngDevMode ? [{ debugName: "active_trigger" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const id = this._params().get("id");
      if (id)
        this._loadTemplate(id);
    });
  }
  hasUnsavedChanges() {
    return this.form().dirty();
  }
  copyField(field) {
    this._clipboard.copy(`%{${field}}`);
    notifySuccess(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_COPIED_FIELD", { field }));
  }
  async save() {
    const value = this.model();
    if (!value.zone_id)
      return notifyError(i18n("COMMON.BUILDING_REQUIRED"));
    this.loading.set(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_SAVING"));
    const zone = this.template()?.zone_id !== value.zone_id ? this.template()?.zone_id : "";
    try {
      await this._state.saveTemplate(__spreadProps(__spreadValues(__spreadValues({}, this.template() || {}), value), {
        text: extractTextFromHTML(value.html || "")
      }), zone);
    } catch {
      return;
    } finally {
      this.loading.set("");
    }
    this.form().reset();
    this._router.navigate(["/email-templates"]);
  }
  async _loadTemplate(id) {
    this.loading.set(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_LOADING"));
    const template = await this._state.loadTemplate(id);
    this.template.set(template || null);
    this.loading.set("");
    if (!template) {
      this._router.navigate(["/email-templates", "manage"]);
      return;
    }
    const tmpl = template;
    const body = document.createElement("div");
    body.textContent = tmpl.text || "";
    this.model.update((m) => __spreadProps(__spreadValues({}, m), {
      id: tmpl.id ?? m.id,
      reply_to: tmpl.reply_to ?? m.reply_to,
      from: tmpl.from ?? m.from,
      to: tmpl.to ?? m.to,
      cc: tmpl.cc ?? m.cc,
      bcc: tmpl.bcc ?? m.bcc,
      subject: tmpl.subject ?? m.subject,
      category: tmpl.category ?? m.category,
      trigger: tmpl.trigger ?? m.trigger,
      html: tmpl.html || body.innerHTML.replace(/\r\n?|\n/g, "<br>\n"),
      zone_id: tmpl.zone_id ?? m.zone_id
    }));
  }
  static {
    this.\u0275fac = function EmailTemplateManageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EmailTemplateManageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmailTemplateManageComponent, selectors: [["email-template-manage"]], hostBindings: function EmailTemplateManageComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("beforeunload", function EmailTemplateManageComponent_beforeunload_HostBindingHandler($event) {
          return ctx.hasUnsavedChanges() && $event.preventDefault();
        }, \u0275\u0275resolveWindow);
      }
    }, features: [\u0275\u0275InheritDefinitionFeature], decls: 76, vars: 66, consts: [["trigger_menu", ""], ["tracking_menu", ""], [1, "bg-base-200", "absolute", "inset-0", "overflow-auto", 3, "inert"], [1, "bg-base-100", "border-base-300", "mx-auto", "min-h-full", "w-164", "max-w-full", "border-x"], [1, "bg-base-200", "sticky", "top-2", "z-20", "mx-auto", "mb-2", "flex", "w-full", "max-w-160", "items-center", "justify-between", "rounded-sm", "border-none", "px-4", "py-2"], [1, "text-xl", "font-medium"], ["icon", "", "ripple", "", 3, "routerLink"], [1, "relative", "z-10", "mx-auto", "min-h-[calc(100vh-8.5rem)]", "w-full", "max-w-160", "overflow-visible", "p-2", 3, "submit"], [1, "mb-2", "flex", "items-center", "gap-2"], [1, "w-1/4", "flex-1", "gap-2"], ["for", "email-template-manage-zone", "id", "email-template-manage-zone-label"], [1, "no-subscript", "w-full"], ["aria-labelledby", "email-template-manage-zone-label", 3, "placeholder", "formField"], [3, "value"], ["error", ""], ["for", "email-template-manage-trigger", "id", "email-template-manage-trigger-label"], ["id", "email-template-manage-trigger", "aria-labelledby", "email-template-manage-trigger-label email-template-manage-trigger", "type", "button", "btn", "", "ripple", "", 1, "inverse", "border-base-300", "flex", "h-12", "w-full", "items-center", "justify-between", "rounded-sm", "border", "px-2", 3, "click", "cdkMenuTriggerFor"], [1, "flex", "w-1/2", "flex-1", "flex-col", "px-2", "text-left", "leading-tight"], [1, "truncate"], [1, "truncate", "opacity-70"], [1, "text-2xl"], ["btn", "", "type", "button", "ripple", "", "appTooltip", "Values that get replaced in the email template when sent", 1, "mt-5.5", "flex-1", 3, "disabled", "cdkMenuTriggerFor"], [1, "flex", "items-center", "space-x-2"], [1, "flex-1"], [3, "placeholder", "formField"], [1, "-mt-2", "mb-2", "text-xs", "opacity-70"], [1, "w-full"], ["prefix", "", 1, "relative", "-left-1", "text-2xl"], ["placeholder", "Template Subject", 3, "formField"], [1, "block", "min-h-[calc(100vh-32rem)]", 3, "formField", "placeholder", "images_allowed"], [1, "bg-base-200", "sticky", "bottom-2", "z-20", "mx-auto", "mt-2", "flex", "w-full", "max-w-160", "items-center", "justify-end", "rounded-sm", "border-none", "px-4", "py-2"], [1, "bg-base-100", "absolute", "inset-0", "z-30"], ["cdkMenu", "", 1, "max-h-96"], ["cdkMenuItem", "", 3, "click"], [1, "p-4"], ["cdkMenuItem", ""], [1, "flex", "items-center", "space-x-2", "pl-2"], [1, "my-2", "flex", "flex-1", "flex-col-reverse", "leading-tight"], [1, "text-xs", "opacity-70"], [1, "text-sm"], [1, "opacity-0"], ["cdkMenuItem", "", 3, "disabled"], [1, "flex", "flex-col", "leading-tight"], [1, "font-mono", "text-sm"], ["btn", "", "type", "button", "ripple", "", 1, "w-40", 3, "click"], [1, "flex", "h-full", "w-full", "flex-col", "items-center", "justify-center", "space-y-2"], [3, "diameter"]], template: function EmailTemplateManageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "header", 4)(3, "h2", 5);
        \u0275\u0275text(4);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, EmailTemplateManageComponent_Conditional_6_Template, 4, 5, "a", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "form", 7);
        \u0275\u0275listener("submit", function EmailTemplateManageComponent_Template_form_submit_7_listener($event) {
          return $event.preventDefault();
        });
        \u0275\u0275elementStart(8, "div", 8)(9, "div", 9)(10, "label", 10);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "app-form-field", 11)(14, "app-select", 12);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275repeaterCreate(16, EmailTemplateManageComponent_For_17_Template, 2, 2, "app-option", 13, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(18, "div", 14);
        \u0275\u0275text(19);
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(21, "div", 9)(22, "label", 15);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "button", 16);
        \u0275\u0275listener("click", function EmailTemplateManageComponent_Template_button_click_25_listener() {
          return ctx.form.trigger().markAsTouched();
        });
        \u0275\u0275elementStart(26, "div", 17)(27, "div", 18);
        \u0275\u0275text(28);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(29, EmailTemplateManageComponent_Conditional_29_Template, 3, 3, "div", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "icon", 20);
        \u0275\u0275text(31, " arrow_drop_down ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(32, EmailTemplateManageComponent_ng_template_32_Template, 6, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "button", 21);
        \u0275\u0275text(35);
        \u0275\u0275pipe(36, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275template(37, EmailTemplateManageComponent_ng_template_37_Template, 4, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "div", 22)(40, "app-form-field", 23);
        \u0275\u0275element(41, "input", 24);
        \u0275\u0275pipe(42, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(43, "div", 14);
        \u0275\u0275text(44);
        \u0275\u0275pipe(45, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(46, "app-form-field", 23);
        \u0275\u0275element(47, "input", 24);
        \u0275\u0275pipe(48, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(49, "div", 14);
        \u0275\u0275text(50);
        \u0275\u0275pipe(51, "translate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(52, "div", 22)(53, "app-form-field", 23);
        \u0275\u0275element(54, "input", 24);
        \u0275\u0275pipe(55, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "app-form-field", 23);
        \u0275\u0275element(57, "input", 24);
        \u0275\u0275pipe(58, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "app-form-field", 23);
        \u0275\u0275element(60, "input", 24);
        \u0275\u0275pipe(61, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(62, "p", 25);
        \u0275\u0275text(63);
        \u0275\u0275pipe(64, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(65, "app-form-field", 26)(66, "icon", 27);
        \u0275\u0275text(67, " description ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(68, "input", 28);
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(69, "div", 14);
        \u0275\u0275text(70);
        \u0275\u0275pipe(71, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(72, "rich-text-input", 29);
        \u0275\u0275pipe(73, "translate");
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(74, EmailTemplateManageComponent_Conditional_74_Template, 4, 3, "footer", 30);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(75, EmailTemplateManageComponent_Conditional_75_Template, 5, 2, "div", 31);
      }
      if (rf & 2) {
        const trigger_menu_r10 = \u0275\u0275reference(33);
        const tracking_menu_r11 = \u0275\u0275reference(38);
        \u0275\u0275property("inert", !!ctx.loading());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 34, ctx.template()?.id ? "APP.CONCIERGE.EMAIL_TEMPLATES_EDIT" : "APP.CONCIERGE.EMAIL_TEMPLATES_NEW"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 6 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 36, "RESOURCE.BUILDING"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(15, 38, "COMMON.BUILDING_SELECT"))("formField", ctx.form.zone_id);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.buildings());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 40, "COMMON.BUILDING_REQUIRED"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 42, "COMMON.TRIGGER"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("cdkMenuTriggerFor", trigger_menu_r10);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.active_trigger()?.name || ctx.active_trigger()?.module_name, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.active_trigger() ? 29 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", !ctx.model().trigger)("cdkMenuTriggerFor", tracking_menu_r11);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(36, 44, "APP.CONCIERGE.EMAIL_TEMPLATES_PLACEHOLDERS"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(42, 46, "APP.CONCIERGE.EMAIL_TEMPLATES_REPLY_TO"))("formField", ctx.form.reply_to);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(45, 48, "APP.CONCIERGE.EMAIL_TEMPLATES_REPLY_TO_REQUIRED"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(48, 50, "APP.CONCIERGE.EMAIL_TEMPLATES_FROM"))("formField", ctx.form.from);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 52, "APP.CONCIERGE.EMAIL_TEMPLATES_FROM_REQUIRED"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(55, 54, "APP.CONCIERGE.EMAIL_TEMPLATES_TO"))("formField", ctx.form.to);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(58, 56, "APP.CONCIERGE.EMAIL_TEMPLATES_CC"))("formField", ctx.form.cc);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(61, 58, "APP.CONCIERGE.EMAIL_TEMPLATES_BCC"))("formField", ctx.form.bcc);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(64, 60, "APP.CONCIERGE.EMAIL_TEMPLATES_RECIPIENTS_HINT"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275property("formField", ctx.form.subject);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(71, 62, "APP.CONCIERGE.EMAIL_TEMPLATES_SUBJECT_REQUIRED"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("formField", ctx.form.html)("placeholder", \u0275\u0275pipeBind1(73, 64, "APP.CONCIERGE.EMAIL_TEMPLATES_BODY"))("images_allowed", true);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 74 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 75 : -1);
      }
    }, dependencies: [
      RouterModule,
      RouterLink,
      SpinnerComponent,
      FormField,
      RichTextInputComponent,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      IconComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailTemplateManageComponent, [{
    type: Component,
    args: [{ selector: "email-template-manage", host: {
      "(window:beforeunload)": "hasUnsavedChanges() && $event.preventDefault()"
    }, template: `
        <!-- Inert while the loading overlay covers it -->
        <div
            class="bg-base-200 absolute inset-0 overflow-auto"
            [inert]="!!loading()"
        >
            <div
                class="bg-base-100 border-base-300 mx-auto min-h-full w-164 max-w-full border-x"
            >
                <header
                    class="bg-base-200 sticky top-2 z-20 mx-auto mb-2 flex w-full max-w-160 items-center justify-between rounded-sm border-none px-4 py-2"
                >
                    <h2 class="text-xl font-medium">
                        {{
                            (template()?.id
                                ? 'APP.CONCIERGE.EMAIL_TEMPLATES_EDIT'
                                : 'APP.CONCIERGE.EMAIL_TEMPLATES_NEW'
                            ) | translate
                        }}
                    </h2>
                    @if (!loading()) {
                        <a
                            icon
                            ripple
                            [routerLink]="['/email-templates']"
                            [attr.aria-label]="'COMMON.CLOSE' | translate"
                        >
                            <icon>close</icon>
                        </a>
                    }
                </header>
                <form
                    (submit)="$event.preventDefault()"
                    class="relative z-10 mx-auto min-h-[calc(100vh-8.5rem)] w-full max-w-160 overflow-visible p-2"
                >
                    <div class="mb-2 flex items-center gap-2">
                        <div class="w-1/4 flex-1 gap-2">
                            <label
                                for="email-template-manage-zone"
                                id="email-template-manage-zone-label"
                            >
                                {{ 'RESOURCE.BUILDING' | translate }}
                            </label>
                            <app-form-field class="no-subscript w-full">
                                <app-select
                                    aria-labelledby="email-template-manage-zone-label"
                                    [placeholder]="
                                        'COMMON.BUILDING_SELECT' | translate
                                    "
                                    [formField]="form.zone_id"
                                >
                                    @for (bld of buildings(); track bld.id) {
                                        <app-option [value]="bld.id">
                                            {{ bld.display_name || bld.name }}
                                        </app-option>
                                    }
                                </app-select>
                                <div error>
                                    {{ 'COMMON.BUILDING_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                        <div class="w-1/4 flex-1 gap-2">
                            <label
                                for="email-template-manage-trigger"
                                id="email-template-manage-trigger-label"
                            >
                                {{ 'COMMON.TRIGGER' | translate }}
                            </label>
                            <!-- Name is the label, then the selected trigger -->
                            <button
                                id="email-template-manage-trigger"
                                aria-labelledby="email-template-manage-trigger-label email-template-manage-trigger"
                                type="button"
                                class="inverse border-base-300 flex h-12 w-full items-center justify-between rounded-sm border px-2"
                                btn
                                ripple
                                [cdkMenuTriggerFor]="trigger_menu"
                                (click)="form.trigger().markAsTouched()"
                            >
                                <div
                                    class="flex w-1/2 flex-1 flex-col px-2 text-left leading-tight"
                                >
                                    <div class="truncate">
                                        {{
                                            active_trigger()?.name ||
                                                active_trigger()?.module_name
                                        }}
                                    </div>
                                    @if (!active_trigger()) {
                                        <div class="truncate opacity-70">
                                            {{
                                                'COMMON.TRIGGER_SELECT'
                                                    | translate
                                            }}
                                        </div>
                                    }
                                </div>
                                <icon class="text-2xl"> arrow_drop_down </icon>
                            </button>
                            <ng-template #trigger_menu
                                ><div cdkMenu class="max-h-96">
                                    <button
                                        cdkMenuItem
                                        (click)="
                                            model.update((m) => ({
                                                ...m,
                                                trigger: '',
                                            }))
                                        "
                                    >
                                        {{ 'COMMON.NONE' | translate }}
                                    </button>
                                    @for (
                                        group of definitions();
                                        track group.name
                                    ) {
                                        <label class="p-4">{{
                                            group.name
                                        }}</label>
                                        @for (
                                            tmpl of group.items;
                                            track tmpl.id
                                        ) {
                                            <button
                                                cdkMenuItem
                                                (click)="
                                                    model.update((m) => ({
                                                        ...m,
                                                        trigger: tmpl.id,
                                                    }))
                                                "
                                            >
                                                <div
                                                    class="flex items-center space-x-2 pl-2"
                                                >
                                                    <div
                                                        class="my-2 flex flex-1 flex-col-reverse leading-tight"
                                                    >
                                                        <div
                                                            class="text-xs opacity-70"
                                                        >
                                                            {{
                                                                tmpl.description
                                                            }}
                                                        </div>
                                                        <div class="text-sm">
                                                            {{
                                                                tmpl.name ||
                                                                    tmpl.module_name
                                                            }}
                                                            <span
                                                                class="opacity-0"
                                                                >:</span
                                                            >
                                                        </div>
                                                    </div>
                                                    @if (
                                                        model().trigger ===
                                                        tmpl.id
                                                    ) {
                                                        <icon class="text-2xl"
                                                            >done</icon
                                                        >
                                                    }
                                                </div>
                                            </button>
                                        }
                                    }
                                </div></ng-template
                            >
                        </div>
                        <button
                            btn
                            type="button"
                            ripple
                            class="mt-5.5 flex-1"
                            appTooltip="Values that get replaced in the email template when sent"
                            [disabled]="!model().trigger"
                            [cdkMenuTriggerFor]="tracking_menu"
                        >
                            {{
                                'APP.CONCIERGE.EMAIL_TEMPLATES_PLACEHOLDERS'
                                    | translate
                            }}
                        </button>
                        <ng-template #tracking_menu
                            ><div cdkMenu class="max-h-96">
                                @for (
                                    field of active_trigger()?.fields || [];
                                    track field
                                ) {
                                    <button
                                        cdkMenuItem
                                        (click)="copyField(field.name)"
                                    >
                                        <div
                                            class="flex flex-col leading-tight"
                                        >
                                            <div class="font-mono text-sm">
                                                {{ field.name }}
                                            </div>
                                            <div class="text-xs opacity-70">
                                                {{ field.description }}
                                            </div>
                                        </div>
                                    </button>
                                }
                                @if (!(active_trigger()?.fields || []).length) {
                                    <button cdkMenuItem [disabled]="true">
                                        {{
                                            'APP.CONCIERGE.EMAIL_TEMPLATES_PLACEHOLDERS_EMPTY'
                                                | translate
                                        }}
                                    </button>
                                }
                            </div></ng-template
                        >
                    </div>
                    <div class="flex items-center space-x-2">
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_REPLY_TO'
                                        | translate
                                "
                                [formField]="form.reply_to"
                            />
                            <div error>
                                {{
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_REPLY_TO_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_FROM'
                                        | translate
                                "
                                [formField]="form.from"
                            />
                            <div error>
                                {{
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_FROM_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex items-center space-x-2">
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_TO'
                                        | translate
                                "
                                [formField]="form.to"
                            />
                        </app-form-field>
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_CC'
                                        | translate
                                "
                                [formField]="form.cc"
                            />
                        </app-form-field>
                        <app-form-field class="flex-1">
                            <input
                                [placeholder]="
                                    'APP.CONCIERGE.EMAIL_TEMPLATES_BCC'
                                        | translate
                                "
                                [formField]="form.bcc"
                            />
                        </app-form-field>
                    </div>
                    <p class="-mt-2 mb-2 text-xs opacity-70">
                        {{
                            'APP.CONCIERGE.EMAIL_TEMPLATES_RECIPIENTS_HINT'
                                | translate
                        }}
                    </p>
                    <app-form-field class="w-full">
                        <icon prefix class="relative -left-1 text-2xl">
                            description
                        </icon>
                        <input
                            placeholder="Template Subject"
                            [formField]="form.subject"
                        />
                        <div error>
                            {{
                                'APP.CONCIERGE.EMAIL_TEMPLATES_SUBJECT_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                    <rich-text-input
                        [formField]="form.html"
                        [placeholder]="
                            'APP.CONCIERGE.EMAIL_TEMPLATES_BODY' | translate
                        "
                        [images_allowed]="true"
                        class="block min-h-[calc(100vh-32rem)]"
                    ></rich-text-input>
                </form>
                @if (!loading()) {
                    <footer
                        class="bg-base-200 sticky bottom-2 z-20 mx-auto mt-2 flex w-full max-w-160 items-center justify-end rounded-sm border-none px-4 py-2"
                    >
                        <button
                            btn
                            type="button"
                            ripple
                            class="w-40"
                            (click)="save()"
                        >
                            {{
                                'APP.CONCIERGE.EMAIL_TEMPLATES_SAVE' | translate
                            }}
                        </button>
                    </footer>
                }
            </div>
        </div>
        @if (loading()) {
            <!-- Above the sticky header (z-20) -->
            <div
                class="bg-base-100 absolute inset-0 z-30"
                animate.enter="motion-fade-in"
            >
                <div
                    class="flex h-full w-full flex-col items-center justify-center space-y-2"
                >
                    <app-spinner [diameter]="32"></app-spinner>
                    <p>{{ loading() }}</p>
                </div>
            </div>
        }
    `, imports: [
      RouterModule,
      SpinnerComponent,
      TranslatePipe,
      FormField,
      RichTextInputComponent,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TooltipDirective,
      IconComponent
    ] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmailTemplateManageComponent, { className: "EmailTemplateManageComponent", filePath: "apps/concierge/src/app/email-templates/email-template-manage.component.ts", lineNumber: 399 });
})();

// apps/concierge/src/app/email-templates/broadcast-email-modal.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function BroadcastEmailModalComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "A subject line is required");
    \u0275\u0275elementEnd();
  }
}
function BroadcastEmailModalComponent_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r1 = ctx.$implicit;
    \u0275\u0275property("value", option_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", option_r1.name, " ");
  }
}
function BroadcastEmailModalComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, " Recipients are resolved from today's bookings for the active building or region. ");
    \u0275\u0275elementEnd();
  }
}
function BroadcastEmailModalComponent_Conditional_18_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " At least one recipient is required ");
  }
}
function BroadcastEmailModalComponent_Conditional_18_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Some email addresses are invalid ");
  }
}
function BroadcastEmailModalComponent_Conditional_18_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275conditionalCreate(1, BroadcastEmailModalComponent_Conditional_18_Conditional_5_Conditional_1_Template, 1, 0)(2, BroadcastEmailModalComponent_Conditional_18_Conditional_5_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.recipientsHasError("required") ? 1 : ctx_r1.recipientsHasError("invalidEmails") ? 2 : -1);
  }
}
function BroadcastEmailModalComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label");
    \u0275\u0275text(1, " Recipients");
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(4, "a-user-list-field", 16);
    \u0275\u0275controlCreate();
    \u0275\u0275conditionalCreate(5, BroadcastEmailModalComponent_Conditional_18_Conditional_5_Template, 3, 1, "div", 17);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("error", ctx_r1.form.recipients().invalid() && ctx_r1.form.recipients().touched());
    \u0275\u0275advance(4);
    \u0275\u0275property("formField", ctx_r1.form.recipients)("hide_actions", true);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.recipients().invalid() && ctx_r1.form.recipients().touched() ? 5 : -1);
  }
}
function BroadcastEmailModalComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Loading...");
    \u0275\u0275elementEnd();
  }
}
function BroadcastEmailModalComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.recipient_count());
  }
}
function BroadcastEmailModalComponent_Conditional_25_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const email_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(email_r3);
  }
}
function BroadcastEmailModalComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 12);
    \u0275\u0275repeaterCreate(1, BroadcastEmailModalComponent_Conditional_25_For_2_Template, 2, 1, "li", 18, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.recipients());
  }
}
function BroadcastEmailModalComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, " No recipients found ");
    \u0275\u0275elementEnd();
  }
}
function BroadcastEmailModalComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1, "A plaintext body is required");
    \u0275\u0275elementEnd();
  }
}
var EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
var BroadcastEmailModalComponent = class _BroadcastEmailModalComponent {
  constructor() {
    this._dialog_ref = inject(DialogRef);
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this.loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resolving_recipients = signal(
      false,
      ...ngDevMode ? [{ debugName: "resolving_recipients" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.recipients = signal(
      [],
      ...ngDevMode ? [{ debugName: "recipients" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.recipient_count = computed(
      () => this.recipients().length,
      ...ngDevMode ? [{ debugName: "recipient_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._recipient_request = 0;
    this.recipient_options = [
      { id: "rooms", name: "All room hosts & attendees" },
      { id: "desks", name: "All desk hosts" },
      { id: "parking", name: "All parking hosts" },
      { id: "all", name: "All room, desk & parking users" },
      { id: "custom", name: "Custom list" }
    ];
    this.model = signal(
      {
        subject: "",
        recipient_group: "custom",
        recipients: [],
        message_plaintext: ""
      },
      ...ngDevMode ? [{ debugName: "model" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = form(this.model, (p) => {
      required(p.subject);
      required(p.recipient_group);
      required(p.message_plaintext);
      validate(p.recipients, ({ value }) => {
        const list = value() || [];
        if (!list.length)
          return { kind: "required" };
        if (list.some((user) => !EMAIL_REGEX.test(user.email)))
          return { kind: "invalidEmails" };
        return void 0;
      });
    });
    this.send_disabled = computed(
      () => {
        const is_custom = this.model().recipient_group === "custom";
        return !!this.loading() || this.resolving_recipients() || this.form.subject().invalid() || this.form.message_plaintext().invalid() || this.form.recipient_group().invalid() || is_custom && this.form.recipients().invalid() || !this.recipient_count();
      },
      ...ngDevMode ? [{ debugName: "send_disabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      this.form.recipient_group().value();
      this.form.recipients().value();
      untracked(() => this.updateRecipients());
    });
    inject(DestroyRef).onDestroy(() => this._recipient_controller?.abort());
  }
  recipientsHasError(kind) {
    return this.form.recipients().errors().some((error) => error.kind === kind);
  }
  async sendEmail() {
    this.form().markAsTouched();
    await this.updateRecipients();
    if (this.send_disabled())
      return;
    const mod = this._org.module("smtp", "Mailer");
    if (!mod) {
      return notifyError("Mailing system is not configured for this application");
    }
    const { subject, message_plaintext } = this.model();
    const recipient_list = this.recipients();
    if (!recipient_list.length) {
      notifyError("No matching recipients found.");
      return;
    }
    const sender = currentUser()?.email;
    if (!sender) {
      notifyError("Unable to determine the sender email address.");
      return;
    }
    this.loading.set("Sending email...");
    try {
      await mod.execute("send_mail", [
        sender,
        subject,
        message_plaintext,
        null,
        // message_html
        [],
        // resource attachments
        [],
        // attachments
        [],
        // cc
        recipient_list
        // bcc
      ]);
      notifySuccess("Broadcast email sent.");
      this._dialog_ref.close(true);
    } catch (error) {
      notifyError(`Failed to send broadcast email. Error: ${error}`);
    } finally {
      this.loading.set("");
    }
  }
  /** Find the recipients. A new call cancels the requests of the last call. */
  async updateRecipients() {
    const request_id = ++this._recipient_request;
    this._recipient_controller?.abort();
    const controller = new AbortController();
    this._recipient_controller = controller;
    const recipient_group = this.model().recipient_group;
    if (recipient_group === "custom") {
      this.resolving_recipients.set(false);
      this.recipients.set(this._validEmails(this.model().recipients.map((user) => user.email)));
      return;
    }
    this.resolving_recipients.set(true);
    try {
      const recipient_list = await this._recipientList(controller.signal);
      if (request_id === this._recipient_request) {
        this.recipients.set(recipient_list);
      }
    } finally {
      if (request_id === this._recipient_request) {
        this.resolving_recipients.set(false);
      }
    }
  }
  async _recipientList(signal2) {
    const recipient_group = this.model().recipient_group;
    if (recipient_group === "custom") {
      return this._validEmails(this.model().recipients.map((user) => user.email));
    }
    const period_start = buildingDayStart(Date.now(), this._timezone());
    const period_end = buildingDayEnd(Date.now(), this._timezone());
    const query = {
      period_start: getUnixTime(period_start),
      period_end: getUnixTime(period_end),
      limit: 200
    };
    const zone_ids = this._activeZoneIds().join(",");
    const rooms_request = recipient_group === "rooms" || recipient_group === "all" ? queryAllEvents(__spreadProps(__spreadValues({}, query), { zone_ids }), { signal: signal2 }).catch(() => []) : Promise.resolve([]);
    const desks_request = recipient_group === "desks" || recipient_group === "all" ? queryAllBookings(__spreadProps(__spreadValues({}, query), {
      zones: zone_ids,
      type: "desk",
      include_checked_out: true
    }), { signal: signal2 }).catch(() => []) : Promise.resolve([]);
    const parking_request = recipient_group === "parking" || recipient_group === "all" ? queryAllBookings(__spreadProps(__spreadValues({}, query), {
      zones: zone_ids,
      type: "parking",
      include_checked_out: true
    }), { signal: signal2 }).catch(() => []) : Promise.resolve([]);
    const [rooms, desks, parking] = await Promise.all([
      rooms_request,
      desks_request,
      parking_request
    ]);
    return this._validEmails([
      ...rooms.flatMap((event) => {
        const room_emails = new Set([event.system, ...event.resources || []].map((room) => room?.email?.trim().toLowerCase()).filter((email) => !!email));
        return [
          event.host,
          ...(event.attendees || []).filter((user) => !user.resource).map((user) => user.email)
        ].filter((email) => !room_emails.has(email.trim().toLowerCase()));
      }),
      ...desks.flatMap((booking) => [
        booking.user_email,
        booking.booked_by_email
      ]),
      ...parking.flatMap((booking) => [
        booking.user_email,
        booking.booked_by_email
      ])
    ]);
  }
  _validEmails(emails) {
    const email_set = /* @__PURE__ */ new Set();
    for (const email of emails) {
      const value = (email || "").trim().toLowerCase();
      if (EMAIL_REGEX.test(value))
        email_set.add(value);
    }
    return [...email_set];
  }
  _activeZoneIds() {
    const default_zones = this._settings.get("app.use_region") ? this._org.buildingsForRegion(this._org.region).map((_) => _.id) : [this._org.building?.id];
    return default_zones.filter((zone_id) => !!zone_id);
  }
  /** Timezone that booking times use, or '' for the browser timezone */
  _timezone() {
    return this._settings.get("app.bookings.use_building_timezone") ? this._org.building?.timezone || "" : "";
  }
  static {
    this.\u0275fac = function BroadcastEmailModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BroadcastEmailModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BroadcastEmailModalComponent, selectors: [["broadcast-email-modal"]], decls: 34, vars: 17, consts: [["heading", "Broadcast Email", "confirm_text", "Send Email", 3, "confirm", "loading", "confirm_disabled"], [1, "mx-auto", "flex", "max-w-3xl", "flex-col"], ["for", "broadcast-email-modal-subject"], ["id", "broadcast-email-modal-subject", "placeholder", "Email subject", 3, "formField"], ["error", ""], ["for", "broadcast-email-modal-recipient_group", "id", "broadcast-email-modal-recipient_group-label"], ["aria-labelledby", "broadcast-email-modal-recipient_group-label", 3, "formField"], [3, "value"], [1, "-mt-4", "mb-4", "text-sm", "opacity-70"], [1, "border-base-200", "bg-base-100", "mb-4", "rounded", "border"], [1, "flex", "items-center", "justify-between", "px-4", "py-3", "text-sm"], [1, "opacity-70"], [1, "border-base-200", "max-h-40", "overflow-y-auto", "border-t", "px-4", "py-2", "text-sm"], [1, "border-base-200", "border-t", "px-4", "py-3", "text-sm", "opacity-70"], ["for", "broadcast-email-modal-message_plaintext"], ["id", "broadcast-email-modal-message_plaintext", "rows", "12", "placeholder", "Plaintext email body", 3, "formField"], [3, "formField", "hide_actions"], [1, "text-error", "-mt-4", "mb-4", "text-sm"], [1, "truncate", "py-1"]], template: function BroadcastEmailModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
        \u0275\u0275listener("confirm", function BroadcastEmailModalComponent_Template_fullscreen_modal_shell_confirm_0_listener() {
          return ctx.sendEmail();
        });
        \u0275\u0275elementStart(1, "form", 1)(2, "label", 2);
        \u0275\u0275text(3, " Subject");
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "app-form-field");
        \u0275\u0275element(7, "input", 3);
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(8, BroadcastEmailModalComponent_Conditional_8_Template, 2, 0, "div", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "label", 5);
        \u0275\u0275text(10, " Send to");
        \u0275\u0275elementStart(11, "span");
        \u0275\u0275text(12, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "app-form-field")(14, "app-select", 6);
        \u0275\u0275repeaterCreate(15, BroadcastEmailModalComponent_For_16_Template, 2, 2, "app-option", 7, _forTrack02);
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, BroadcastEmailModalComponent_Conditional_17_Template, 2, 0, "div", 8);
        \u0275\u0275conditionalCreate(18, BroadcastEmailModalComponent_Conditional_18_Template, 6, 5);
        \u0275\u0275elementStart(19, "div", 9)(20, "div", 10)(21, "span", 11);
        \u0275\u0275text(22, "Recipients");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(23, BroadcastEmailModalComponent_Conditional_23_Template, 2, 0, "span")(24, BroadcastEmailModalComponent_Conditional_24_Template, 2, 1, "span");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(25, BroadcastEmailModalComponent_Conditional_25_Template, 3, 0, "ul", 12)(26, BroadcastEmailModalComponent_Conditional_26_Template, 2, 0, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "label", 14);
        \u0275\u0275text(28, " Plaintext body");
        \u0275\u0275elementStart(29, "span");
        \u0275\u0275text(30, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "app-form-field");
        \u0275\u0275element(32, "textarea", 15);
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(33, BroadcastEmailModalComponent_Conditional_33_Template, 2, 0, "div", 4);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275property("loading", ctx.loading())("confirm_disabled", ctx.send_disabled());
        \u0275\u0275advance(2);
        \u0275\u0275classProp("error", ctx.form.subject().invalid() && ctx.form.subject().touched());
        \u0275\u0275advance(5);
        \u0275\u0275property("formField", ctx.form.subject);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.subject().invalid() && ctx.form.subject().touched() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("error", ctx.form.recipient_group().invalid() && ctx.form.recipient_group().touched());
        \u0275\u0275advance(5);
        \u0275\u0275property("formField", ctx.form.recipient_group);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.recipient_options);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.model().recipient_group !== "custom" ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.model().recipient_group === "custom" ? 18 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.resolving_recipients() ? 23 : 24);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.resolving_recipients() && ctx.recipient_count() ? 25 : !ctx.resolving_recipients() ? 26 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("error", ctx.form.message_plaintext().invalid() && ctx.form.message_plaintext().touched());
        \u0275\u0275advance(5);
        \u0275\u0275property("formField", ctx.form.message_plaintext);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.message_plaintext().invalid() && ctx.form.message_plaintext().touched() ? 33 : -1);
      }
    }, dependencies: [
      FormField,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      FullscreenModalShellComponent,
      UserListFieldComponent
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BroadcastEmailModalComponent, [{
    type: Component,
    args: [{ selector: "broadcast-email-modal", template: `
        <fullscreen-modal-shell
            heading="Broadcast Email"
            [loading]="loading()"
            confirm_text="Send Email"
            [confirm_disabled]="send_disabled()"
            (confirm)="sendEmail()"
        >
            <form class="mx-auto flex max-w-3xl flex-col">
                <label
                    for="broadcast-email-modal-subject"
                    [class.error]="
                        form.subject().invalid() && form.subject().touched()
                    "
                >
                    Subject<span>*</span>
                </label>
                <app-form-field>
                    <input
                        id="broadcast-email-modal-subject"
                        [formField]="form.subject"
                        placeholder="Email subject"
                    />
                    @if (form.subject().invalid() && form.subject().touched()) {
                        <div error>A subject line is required</div>
                    }
                </app-form-field>

                <label
                    for="broadcast-email-modal-recipient_group"
                    [class.error]="
                        form.recipient_group().invalid() &&
                        form.recipient_group().touched()
                    "
                    id="broadcast-email-modal-recipient_group-label"
                >
                    Send to<span>*</span>
                </label>
                <app-form-field>
                    <app-select
                        aria-labelledby="broadcast-email-modal-recipient_group-label"
                        [formField]="form.recipient_group"
                    >
                        @for (option of recipient_options; track option.id) {
                            <app-option [value]="option.id">
                                {{ option.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
                @if (model().recipient_group !== 'custom') {
                    <div class="-mt-4 mb-4 text-sm opacity-70">
                        Recipients are resolved from today's bookings for the
                        active building or region.
                    </div>
                }

                @if (model().recipient_group === 'custom') {
                    <label
                        [class.error]="
                            form.recipients().invalid() &&
                            form.recipients().touched()
                        "
                    >
                        Recipients<span>*</span>
                    </label>
                    <a-user-list-field
                        [formField]="form.recipients"
                        [hide_actions]="true"
                    ></a-user-list-field>
                    @if (
                        form.recipients().invalid() &&
                        form.recipients().touched()
                    ) {
                        <div class="text-error -mt-4 mb-4 text-sm">
                            @if (recipientsHasError('required')) {
                                At least one recipient is required
                            } @else if (recipientsHasError('invalidEmails')) {
                                Some email addresses are invalid
                            }
                        </div>
                    }
                }

                <div class="border-base-200 bg-base-100 mb-4 rounded border">
                    <div
                        class="flex items-center justify-between px-4 py-3 text-sm"
                    >
                        <span class="opacity-70">Recipients</span>
                        @if (resolving_recipients()) {
                            <span>Loading...</span>
                        } @else {
                            <span>{{ recipient_count() }}</span>
                        }
                    </div>
                    @if (!resolving_recipients() && recipient_count()) {
                        <ul
                            class="border-base-200 max-h-40 overflow-y-auto border-t px-4 py-2 text-sm"
                        >
                            @for (email of recipients(); track email) {
                                <li class="truncate py-1">{{ email }}</li>
                            }
                        </ul>
                    } @else if (!resolving_recipients()) {
                        <div
                            class="border-base-200 border-t px-4 py-3 text-sm opacity-70"
                        >
                            No recipients found
                        </div>
                    }
                </div>

                <label
                    for="broadcast-email-modal-message_plaintext"
                    [class.error]="
                        form.message_plaintext().invalid() &&
                        form.message_plaintext().touched()
                    "
                >
                    Plaintext body<span>*</span>
                </label>
                <app-form-field>
                    <textarea
                        id="broadcast-email-modal-message_plaintext"
                        rows="12"
                        [formField]="form.message_plaintext"
                        placeholder="Plaintext email body"
                    ></textarea>
                    @if (
                        form.message_plaintext().invalid() &&
                        form.message_plaintext().touched()
                    ) {
                        <div error>A plaintext body is required</div>
                    }
                </app-form-field>
            </form>
        </fullscreen-modal-shell>
    `, imports: [
      FormField,
      FormFieldComponent,
      SelectComponent,
      OptionComponent,
      FullscreenModalShellComponent,
      UserListFieldComponent
    ] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BroadcastEmailModalComponent, { className: "BroadcastEmailModalComponent", filePath: "apps/concierge/src/app/email-templates/broadcast-email-modal.component.ts", lineNumber: 186 });
})();

// apps/concierge/src/app/email-templates/email-templates-list.component.ts
var _c02 = () => ["/email-templates", "manage"];
var _c12 = (a0) => ({ key: "subject", name: a0, size: "minmax(12rem, 2fr)", sticky: "start" });
var _c2 = (a0, a1) => ({ key: "category", name: a0, size: "minmax(8rem, 1fr)", priority: 4, show: a1 });
var _c3 = (a0, a1) => ({ key: "trigger", name: a0, content: a1, size: "minmax(12rem, 2fr)", priority: 1 });
var _c4 = (a0, a1) => ({ key: "zone_id", name: a0, content: a1, size: "minmax(8rem, 1fr)", priority: 2 });
var _c5 = (a0, a1) => ({ key: "created_at", name: a0, content: a1, size: "8rem", priority: 3 });
var _c6 = (a0) => ({ key: "actions", name: " ", content: a0, size: "3rem", sortable: false, sticky: "end" });
var _c7 = (a0, a1, a2, a3, a4, a5) => [a0, a1, a2, a3, a4, a5];
var _c8 = (a0) => ["/email-templates", "manage", a0];
function EmailTemplatesListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function EmailTemplatesListComponent_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openBroadcastModal());
    });
    \u0275\u0275elementStart(1, "div", 12);
    \u0275\u0275text(2, "Broadcast Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 13);
    \u0275\u0275text(4, "campaign");
    \u0275\u0275elementEnd()();
  }
}
function EmailTemplatesListComponent_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, data_r3 * 1e3, "mediumDate"), " ");
  }
}
function EmailTemplatesListComponent_ng_template_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const building_r4 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", building_r4.display_name || building_r4.name, " ");
  }
}
function EmailTemplatesListComponent_ng_template_23_Conditional_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function EmailTemplatesListComponent_ng_template_23_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, EmailTemplatesListComponent_ng_template_23_Conditional_3_ng_container_0_Template, 1, 0, "ng-container", 19);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const empty_template_r5 = \u0275\u0275reference(28);
    \u0275\u0275property("ngTemplateOutlet", empty_template_r5);
  }
}
function EmailTemplatesListComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "building");
    \u0275\u0275conditionalCreate(2, EmailTemplatesListComponent_ng_template_23_Conditional_2_Template, 2, 1, "span", 18)(3, EmailTemplatesListComponent_ng_template_23_Conditional_3_Template, 1, 1, "ng-container");
  }
  if (rf & 2) {
    const data_r6 = ctx.data;
    const building_r7 = \u0275\u0275storeLet(\u0275\u0275pipeBind1(1, 1, data_r6));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(building_r7 ? 2 : 3);
  }
}
function EmailTemplatesListComponent_ng_template_25_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const description_r8 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", description_r8, " ");
  }
}
function EmailTemplatesListComponent_ng_template_25_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "span", 20)(2, "span", 21);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, EmailTemplatesListComponent_ng_template_25_Conditional_0_Conditional_4_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r9 = \u0275\u0275nextContext().data;
    const ctx_r1 = \u0275\u0275nextContext();
    const description_r10 = \u0275\u0275storeLet(ctx_r1.triggerDescription(data_r9));
    \u0275\u0275advance();
    \u0275\u0275attribute("title", description_r10 || null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.triggerName(data_r9));
    \u0275\u0275advance();
    \u0275\u0275conditional(description_r10 ? 4 : -1);
  }
}
function EmailTemplatesListComponent_ng_template_25_Conditional_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function EmailTemplatesListComponent_ng_template_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, EmailTemplatesListComponent_ng_template_25_Conditional_1_ng_container_0_Template, 1, 0, "ng-container", 19);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const empty_template_r5 = \u0275\u0275reference(28);
    \u0275\u0275property("ngTemplateOutlet", empty_template_r5);
  }
}
function EmailTemplatesListComponent_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, EmailTemplatesListComponent_ng_template_25_Conditional_0_Template, 5, 4, "span", 20)(1, EmailTemplatesListComponent_ng_template_25_Conditional_1_Template, 1, 1, "ng-container");
  }
  if (rf & 2) {
    const data_r9 = ctx.data;
    \u0275\u0275conditional(data_r9 ? 0 : 1);
  }
}
function EmailTemplatesListComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23)(1, "span", 24);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 25);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"));
  }
}
function EmailTemplatesListComponent_ng_template_29_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "button", 30);
    \u0275\u0275listener("click", function EmailTemplatesListComponent_ng_template_29_ng_template_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const row_r12 = \u0275\u0275nextContext().row;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendTestEmail(row_r12));
    });
    \u0275\u0275elementStart(2, "div", 31)(3, "icon", 13);
    \u0275\u0275text(4, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "a", 32)(9, "div", 31)(10, "icon", 13);
    \u0275\u0275text(11, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 30);
    \u0275\u0275listener("click", function EmailTemplatesListComponent_ng_template_29_ng_template_5_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r11);
      const row_r12 = \u0275\u0275nextContext().row;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removeTemplate(row_r12));
    });
    \u0275\u0275elementStart(16, "div", 31)(17, "icon", 33);
    \u0275\u0275text(18, " delete ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().row;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "APP.CONCIERGE.EMAIL_TEMPLATES_SEND_TEST"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(10, _c8, row_r12.id));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 6, "APP.CONCIERGE.EMAIL_TEMPLATES_EDIT"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 8, "APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE"), " ");
  }
}
function EmailTemplatesListComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "button", 27);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "icon", 28);
    \u0275\u0275text(4, "more_vert");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(5, EmailTemplatesListComponent_ng_template_29_ng_template_5_Template, 22, 12, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const menu_r13 = \u0275\u0275reference(6);
    \u0275\u0275advance();
    \u0275\u0275property("cdkMenuTriggerFor", menu_r13);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 2, "COMMON.MORE_OPTIONS"));
  }
}
var EmailTemplatesListComponent = class _EmailTemplatesListComponent {
  constructor() {
    this._state = inject(EmailTemplatesStateService);
    this._org = inject(OrganisationService);
    this._dialog = inject(Dialog);
    this.filters = this._state.filters;
    this.templates = this._state.filtered_templates;
    this._triggers = computed(
      () => {
        const map = {};
        for (const def of this._state.template_definitions()) {
          map[def.id] = def;
        }
        return map;
      },
      ...ngDevMode ? [{ debugName: "_triggers" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.triggerName = (id) => {
      const def = this._triggers()[id];
      return def ? def.name || def.module_name : id;
    };
    this.triggerDescription = (id) => this._triggers()[id]?.description || "";
    this.removeTemplate = (t) => this._state.removeTemplate(t);
    this.openBroadcastModal = () => this._dialog.open(BroadcastEmailModalComponent, {});
  }
  get has_mailing_binding() {
    return !!this._org.binding("smtp");
  }
  setFilters(filters) {
    this._state.setFilters(filters);
  }
  async sendTestEmail(template) {
    this.sending_email = template.id;
    const mod = this._org.module("smtp", "Mailer");
    if (!mod) {
      return notifyError(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_CONFIG_ERROR"));
    }
    await mod.execute("send_mail", [
      currentUser()?.email,
      template.subject,
      template.text,
      template.html,
      [],
      // resource attachments
      [],
      // attachments
      [],
      // cc
      [],
      // bcc
      template.reply_to || null,
      // reply_to
      template.from || currentUser()?.email
      // from
    ]);
    notifySuccess(i18n("APP.CONCIERGE.EMAIL_TEMPLATES_SEND_TEST"));
    this.sending_email = null;
  }
  static {
    this.\u0275fac = function EmailTemplatesListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EmailTemplatesListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmailTemplatesListComponent, selectors: [["email-templates-list"]], decls: 31, vars: 49, consts: [["date_template", ""], ["bld_template", ""], ["trigger_template", ""], ["empty_template", ""], ["actions_template", ""], ["menu", ""], [1, "absolute", "inset-0", "flex", "flex-col"], [1, "flex", "items-center", "justify-between", "space-x-2", "p-8"], [1, "text-2xl", "font-medium"], [1, "flex-1"], ["btn", "", "ripple", ""], ["btn", "", "ripple", "", "data-shortcut", "new", 3, "routerLink"], [1, "ml-2"], [1, "text-2xl"], [1, "min-h-0", "min-w-0", "flex-1", "px-8"], [1, "text-sm", 3, "fill", "data", "empty_message", "columns", "sortable"], ["btn", "", "ripple", "", 3, "click"], [1, "min-w-0", "truncate", "px-3", "tabular-nums", "opacity-70"], [1, "min-w-0", "truncate", "px-3"], [4, "ngTemplateOutlet"], [1, "flex", "min-w-0", "items-baseline", "gap-2", "px-3"], [1, "truncate"], [1, "min-w-0", "flex-1", "truncate", "text-xs", "opacity-60"], [1, "px-3", "opacity-50"], ["aria-hidden", "true"], [1, "sr-only"], ["row-actions", ""], ["icon", "", "default", "", "ripple", "", 1, "text-[0.8rem]", 3, "cdkMenuTriggerFor"], [1, "text-[1.5em]"], ["cdkMenu", ""], ["cdkMenuItem", "", 3, "click"], [1, "flex", "items-center", "space-x-2"], ["cdkMenuItem", "", 3, "routerLink"], [1, "text-error", "text-2xl"]], template: function EmailTemplatesListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "h2", 8);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275element(5, "div", 9);
        \u0275\u0275conditionalCreate(6, EmailTemplatesListComponent_Conditional_6_Template, 5, 0, "button", 10);
        \u0275\u0275elementStart(7, "a", 11)(8, "div", 12);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "icon", 13);
        \u0275\u0275text(12, "add");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "div", 14);
        \u0275\u0275element(14, "simple-table", 15);
        \u0275\u0275pipe(15, "translate");
        \u0275\u0275pipe(16, "translate");
        \u0275\u0275pipe(17, "translate");
        \u0275\u0275pipe(18, "translate");
        \u0275\u0275pipe(19, "translate");
        \u0275\u0275pipe(20, "translate");
        \u0275\u0275template(21, EmailTemplatesListComponent_ng_template_21_Template, 3, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(23, EmailTemplatesListComponent_ng_template_23_Template, 4, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(25, EmailTemplatesListComponent_ng_template_25_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(27, EmailTemplatesListComponent_ng_template_27_Template, 6, 3, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(29, EmailTemplatesListComponent_ng_template_29_Template, 7, 4, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const date_template_r14 = \u0275\u0275reference(22);
        const bld_template_r15 = \u0275\u0275reference(24);
        const trigger_template_r16 = \u0275\u0275reference(26);
        const actions_template_r17 = \u0275\u0275reference(30);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 9, "APP.CONCIERGE.EMAIL_TEMPLATES_HEADER"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.has_mailing_binding ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(25, _c02));
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 11, "APP.CONCIERGE.EMAIL_TEMPLATES_ADD"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275property("fill", true)("data", ctx.templates())("empty_message", \u0275\u0275pipeBind1(15, 13, "APP.CONCIERGE.EMAIL_TEMPLATES_EMPTY"))("columns", \u0275\u0275pureFunction6(42, _c7, \u0275\u0275pureFunction1(26, _c12, \u0275\u0275pipeBind1(16, 15, "FORM.TITLE")), \u0275\u0275pureFunction2(28, _c2, \u0275\u0275pipeBind1(17, 17, "COMMON.CATEGORY"), !ctx.filters()?.category && false), \u0275\u0275pureFunction2(31, _c3, \u0275\u0275pipeBind1(18, 19, "COMMON.TRIGGER"), trigger_template_r16), \u0275\u0275pureFunction2(34, _c4, \u0275\u0275pipeBind1(19, 21, "RESOURCE.BUILDING"), bld_template_r15), \u0275\u0275pureFunction2(37, _c5, \u0275\u0275pipeBind1(20, 23, "COMMON.CREATED_AT"), date_template_r14), \u0275\u0275pureFunction1(40, _c6, actions_template_r17)))("sortable", true);
      }
    }, dependencies: [
      CommonModule,
      NgTemplateOutlet,
      IconComponent,
      SimpleTableComponent,
      RouterModule,
      RouterLink,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      DatePipe,
      TranslatePipe,
      BuildingPipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailTemplatesListComponent, [{
    type: Component,
    args: [{ selector: "email-templates-list", template: ` <div class="absolute inset-0 flex flex-col">
        <div class="flex items-center justify-between space-x-2 p-8">
            <h2 class="text-2xl font-medium">
                {{ 'APP.CONCIERGE.EMAIL_TEMPLATES_HEADER' | translate }}
            </h2>
            <div class="flex-1"></div>
            <!-- <app-form-field class="w-56 no-subscript">
            <app-select
              [ngModel]="(filters | async)?.category"
              [placeholder]="'COMMON.CATEGORY_ALL' | translate"
              (ngModelChange)="setFilters({ category: $event })"
              >
              <app-option value="">{{'COMMON.CATEGORY_ALL' | translate}}</app-option>
              <app-option value="internal">{{'COMMON.TYPE_INTERNAL' | translate}}</app-option>
              <app-option value="external">{{'COMMON.TYPE_EXTERNAL' | translate}}</app-option>
            </app-select>
          </app-form-field> -->
            @if (has_mailing_binding) {
                <button btn ripple (click)="openBroadcastModal()">
                    <div class="ml-2">Broadcast Email</div>
                    <icon class="text-2xl">campaign</icon>
                </button>
            }
            <a
                btn
                ripple
                data-shortcut="new"
                [routerLink]="['/email-templates', 'manage']"
            >
                <div class="ml-2">
                    {{ 'APP.CONCIERGE.EMAIL_TEMPLATES_ADD' | translate }}
                </div>
                <icon class="text-2xl">add</icon>
            </a>
        </div>
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="min-h-0 min-w-0 flex-1 px-8">
            <simple-table
                class="text-sm"
                [fill]="true"
                [data]="templates()"
                [empty_message]="
                    'APP.CONCIERGE.EMAIL_TEMPLATES_EMPTY' | translate
                "
                [columns]="[
                    {
                        key: 'subject',
                        name: 'FORM.TITLE' | translate,
                        size: 'minmax(12rem, 2fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'category',
                        name: 'COMMON.CATEGORY' | translate,
                        size: 'minmax(8rem, 1fr)',
                        priority: 4,
                        show: !filters()?.category && false,
                    },
                    {
                        key: 'trigger',
                        name: 'COMMON.TRIGGER' | translate,
                        content: trigger_template,
                        size: 'minmax(12rem, 2fr)',
                        priority: 1,
                    },
                    {
                        key: 'zone_id',
                        name: 'RESOURCE.BUILDING' | translate,
                        content: bld_template,
                        size: 'minmax(8rem, 1fr)',
                        priority: 2,
                    },
                    {
                        key: 'created_at',
                        name: 'COMMON.CREATED_AT' | translate,
                        content: date_template,
                        size: '8rem',
                        priority: 3,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: actions_template,
                        size: '3rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
            >
            </simple-table>
            <ng-template #date_template let-data="data">
                <span class="min-w-0 truncate px-3 tabular-nums opacity-70">
                    {{ data * 1000 | date: 'mediumDate' }}
                </span>
            </ng-template>
            <ng-template #bld_template let-data="data">
                @let building = data | building;
                @if (building) {
                    <span class="min-w-0 truncate px-3">
                        {{ building.display_name || building.name }}
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <!-- Trigger name, then its description in muted text on the same line -->
            <ng-template #trigger_template let-data="data">
                @if (data) {
                    @let description = triggerDescription(data);
                    <span
                        class="flex min-w-0 items-baseline gap-2 px-3"
                        [attr.title]="description || null"
                    >
                        <span class="truncate">{{ triggerName(data) }}</span>
                        @if (description) {
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60"
                            >
                                {{ description }}
                            </span>
                        }
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty_template" />
                }
            </ng-template>
            <!-- Matches the table's own empty cell -->
            <ng-template #empty_template>
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            </ng-template>
            <ng-template #actions_template let-row="row">
                <div row-actions>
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
                </div>
                <ng-template #menu
                    ><div cdkMenu>
                        <button cdkMenuItem (click)="sendTestEmail(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">send</icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.EMAIL_TEMPLATES_SEND_TEST'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <a
                            cdkMenuItem
                            [routerLink]="[
                                '/email-templates',
                                'manage',
                                row.id,
                            ]"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">edit</icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.EMAIL_TEMPLATES_EDIT'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </a>
                        <button cdkMenuItem (click)="removeTemplate(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-error text-2xl">
                                    delete
                                </icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.EMAIL_TEMPLATES_REMOVE'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    </div></ng-template
                >
            </ng-template>
        </div>
    </div>`, imports: [
      CommonModule,
      TranslatePipe,
      IconComponent,
      SimpleTableComponent,
      RouterModule,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      BuildingPipe
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmailTemplatesListComponent, { className: "EmailTemplatesListComponent", filePath: "apps/concierge/src/app/email-templates/email-templates-list.component.ts", lineNumber: 241 });
})();

// apps/concierge/src/app/email-templates/email-templates.component.ts
var EmailTemplatesComponent = class _EmailTemplatesComponent {
  static {
    this.\u0275fac = function EmailTemplatesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _EmailTemplatesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmailTemplatesComponent, selectors: [["", "app-email-templates", ""]], decls: 4, vars: 0, consts: [[1, "flex", "h-px", "flex-1"], [1, "relative", "flex", "h-full", "w-1/2", "flex-1", "flex-col"]], template: function EmailTemplatesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-sidebar");
        \u0275\u0275elementStart(2, "main", 1);
        \u0275\u0275element(3, "router-outlet");
        \u0275\u0275elementEnd()();
      }
    }, dependencies: [ApplicationSidebarComponent, RouterModule, RouterOutlet], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--%NS%base-100);\n}\n/*# sourceMappingURL=email-templates.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailTemplatesComponent, [{
    type: Component,
    args: [{ selector: "[app-email-templates]", template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="relative flex h-full w-1/2 flex-1 flex-col">
                <router-outlet></router-outlet>
            </main>
        </div>
    `, imports: [ApplicationSidebarComponent, RouterModule], styles: ["/* angular:styles/component:css;8c4a04aa555db379bf6f094c3ef1278e1f19da8fa9947c76cf85d1411aeb75c3;/home/runner/work/user-interfaces/user-interfaces/apps/concierge/src/app/email-templates/email-templates.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n  background-color: var(--base-100);\n}\n/*# sourceMappingURL=email-templates.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmailTemplatesComponent, { className: "EmailTemplatesComponent", filePath: "apps/concierge/src/app/email-templates/email-templates.component.ts", lineNumber: 28 });
})();

// apps/concierge/src/app/email-templates/email-templates.routes.ts
var ROUTES = [
  {
    path: "",
    component: EmailTemplatesComponent,
    children: [
      {
        path: "",
        component: EmailTemplatesListComponent,
        title: "Email Templates"
      }
    ]
  },
  {
    path: "manage",
    component: EmailTemplateManageComponent,
    title: "Manage Email Template",
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: "manage/:id",
    component: EmailTemplateManageComponent,
    title: "Manage Email Template",
    canDeactivate: [unsavedChangesGuard]
  },
  { path: "**", redirectTo: "" }
];
export {
  ROUTES
};
//# debugId=1294188c-4d85-5d76-8ae7-7f4de14e5514
//# sourceMappingURL=email-templates.routes-FRK3KPIY.js.map
