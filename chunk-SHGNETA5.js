import {
  querySignageDisplays
} from "./chunk-EHDCFWW7.js";
import {
  SignageContextService
} from "./chunk-EC64LNAO.js";
import {
  searchParam
} from "./chunk-6ADDA35V.js";
import {
  decodeEntityNames
} from "./chunk-QIVTNG6H.js";
import {
  Dialog
} from "./chunk-BI5DQZ6H.js";
import {
  createGlobalPositionStrategy
} from "./chunk-VXSE7T3N.js";
import {
  i18n,
  orThrowPage,
  playlist_exports,
  playlist_media_exports,
  signage_templates_exports,
  zones_exports
} from "./chunk-YKURET2A.js";
import {
  Injectable,
  Injector,
  computed,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-AJK4Y3T6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/shared/nav-items.ts
var NAV_ITEMS = [
  {
    route: "/media",
    icon: "stock_media",
    label: "SIGNAGE_MANAGER.NAV_MEDIA"
  },
  {
    route: "/playlists",
    icon: "playlist_play",
    label: "SIGNAGE_MANAGER.NAV_PLAYLISTS"
  },
  {
    route: "/templates",
    icon: "dashboard_customize",
    label: "SIGNAGE_MANAGER.NAV_TEMPLATES"
  },
  { route: "/zones", icon: "layers", label: "SIGNAGE_MANAGER.NAV_ZONES" },
  {
    route: "/schedules",
    icon: "calendar_view_day",
    label: "SIGNAGE_MANAGER.NAV_SCHEDULES"
  },
  {
    route: "/displays",
    icon: "display_settings",
    label: "SIGNAGE_MANAGER.NAV_DISPLAYS"
  },
  {
    route: "/manage",
    icon: "tune",
    label: "SIGNAGE_MANAGER.NAV_MANAGE"
  },
  { route: "/groups", icon: "groups", label: "COMMON.GROUPS" }
];
function filterManageNavItems(can_manage_groups, templates_enabled = false) {
  return NAV_ITEMS.filter((item) => {
    if (item.route === "/groups")
      return can_manage_groups;
    if (item.route === "/templates")
      return templates_enabled;
    return true;
  });
}
function injectNavItems() {
  const context = inject(SignageContextService);
  return computed(() => filterManageNavItems(context.can_manage_groups(), context.templates_enabled()));
}

// apps/signage-manager/src/app/shared/command-palette.service.ts
var EMPTY_SEARCH_RESULTS = {
  displays: [],
  playlists: [],
  templates: [],
  zones: [],
  media: []
};
var CommandPaletteService = class _CommandPaletteService {
  constructor() {
    this._dialog = inject(Dialog);
    this._context = inject(SignageContextService);
    this._injector = inject(Injector);
    this._ref = null;
    this._opening = false;
  }
  /** Open the palette, or close it when it is already open */
  async toggle() {
    if (this._ref) {
      this._ref.close();
      return;
    }
    if (this._opening || this._dialog.openDialogs.length)
      return;
    this._opening = true;
    try {
      const { CommandPaletteComponent } = await import("./command-palette.component-WT4FDIZC.js");
      this._ref = this._dialog.open(CommandPaletteComponent, {
        positionStrategy: createGlobalPositionStrategy(this._injector).top("12vh").centerHorizontally(),
        width: "36rem",
        maxWidth: "95vw",
        ariaLabel: i18n("SIGNAGE_MANAGER.PALETTE_OPEN")
      });
      this._ref.closed.subscribe(() => this._ref = null);
    } finally {
      this._opening = false;
    }
  }
  /**
   * First matches of each signage type for a search, for the command
   * palette. A type is empty when its query fails or is not available.
   * @param search Text to search for
   * @param limit Most results to return for each type
   */
  async searchAll(search, limit = 5, options = {}) {
    const term = search.trim();
    if (!term || !this._context.canQueryLists()) {
      return EMPTY_SEARCH_RESULTS;
    }
    const display_params = __spreadValues(__spreadValues({}, this._context.orgZoneQueryParams({ limit })), searchParam(term));
    const group_params = this._context.groupQueryParams(__spreadValues({
      limit
    }, searchParam(term)));
    const settle = async (query) => {
      try {
        const data = (await query).data || [];
        return data.slice(0, limit).map(decodeEntityNames);
      } catch {
        return [];
      }
    };
    const [displays, playlists, templates, zones, media] = await Promise.all([
      settle(querySignageDisplays(__spreadProps(__spreadValues({}, display_params), { signage: true }), options)),
      settle(playlist_exports.query(group_params, options).then(orThrowPage)),
      this._context.templates_enabled() ? settle(signage_templates_exports.query(group_params, options).then(orThrowPage)) : Promise.resolve([]),
      settle(zones_exports.query(__spreadProps(__spreadValues({}, group_params), { tags: ["signage"] }), options).then(orThrowPage)),
      settle(playlist_media_exports.query(group_params, options).then(orThrowPage))
    ]);
    return { displays, playlists, templates, zones, media };
  }
  static {
    this.\u0275fac = function CommandPaletteService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CommandPaletteService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CommandPaletteService, factory: _CommandPaletteService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CommandPaletteService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  injectNavItems,
  CommandPaletteService
};
//# debugId=8e7b2b6b-81d9-55c2-b720-083fa8ca6a17
//# sourceMappingURL=chunk-SHGNETA5.js.map
