import {
  SignageContextService
} from "./chunk-T4ZSWRRR.js";
import {
  byName,
  decodeEntityNames
} from "./chunk-QIVTNG6H.js";
import {
  orThrowPage,
  signage_plugins_exports
} from "./chunk-3X6WSOPK.js";
import {
  Injectable,
  computed,
  inject,
  resource,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-AJK4Y3T6.js";

// apps/signage-manager/src/app/signage-plugin.service.ts
var SignagePluginService = class _SignagePluginService {
  constructor() {
    this._context = inject(SignageContextService);
    this._plugins = this._pluginResource("plugin");
    this._widgets = this._pluginResource("widget");
    this.all_plugins = computed(
      () => this._plugins.value() || [],
      ...ngDevMode ? [{ debugName: "all_plugins" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.plugins = computed(
      () => {
        const allowed = this._context.group_features().available_plugins;
        const plugins = this.all_plugins();
        return allowed ? plugins.filter((plugin) => allowed.includes(plugin.id)) : plugins;
      },
      ...ngDevMode ? [{ debugName: "plugins" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.widgets = computed(
      () => this._widgets.value() || [],
      ...ngDevMode ? [{ debugName: "widgets" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  // Every enabled plugin. The plugin index takes no group or zone, and
  // signage edits never change plugins, so these lists load once when the
  // lists can be queried. They do not follow the group or `changed()`.
  _pluginResource(plugin_type) {
    return resource({
      // Idle, with no plugins, until the lists can be queried
      params: () => this._context.canQueryLists() || void 0,
      loader: async ({ abortSignal }) => {
        try {
          const result = await signage_plugins_exports.query({ limit: 500, plugin_type }, { signal: abortSignal }).then(orThrowPage);
          return (result.data || []).filter((plugin) => plugin.enabled).map(decodeEntityNames).sort(byName);
        } catch {
          return [];
        }
      }
    });
  }
  /**
   * Find a plugin by ID, from every plugin and not only the group's.
   * Uses the loaded plugins first and only queries on a miss.
   */
  async resolvePlugin(plugin_id) {
    if (!plugin_id)
      return void 0;
    const loaded = this.all_plugins().find(({ id }) => id === plugin_id);
    if (loaded)
      return loaded;
    const result = await signage_plugins_exports.query({ limit: 500, plugin_type: "plugin" }).then(orThrowPage).catch(() => ({ data: [] }));
    return (result.data || []).find(({ id }) => id === plugin_id);
  }
  static {
    this.\u0275fac = function SignagePluginService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SignagePluginService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SignagePluginService, factory: _SignagePluginService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignagePluginService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  SignagePluginService
};
//# debugId=6199cca8-e2c9-510f-bbaa-6c675b806cf7
//# sourceMappingURL=chunk-NIUTH2AQ.js.map
