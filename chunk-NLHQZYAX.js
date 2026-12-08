import {
  SpacePipe
} from "./chunk-AA4F2PWY.js";
import {
  OrganisationService,
  SettingsService,
  Space
} from "./chunk-HB4CRKCH.js";
import {
  flatten,
  loggableError,
  orThrow,
  orThrowPage,
  systems_exports,
  unique
} from "./chunk-IGONIOV7.js";
import {
  Injectable,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  untracked,
  ɵɵdefineInjectable
} from "./chunk-D4LE3FS5.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/events/src/lib/spaces.service.ts
var SPACE_PIPE;
var SpacesService = class _SpacesService {
  /** List of available spaces */
  get space_list() {
    return this.list();
  }
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._all_spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_all_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._initialised = signal(
      false,
      ...ngDevMode ? [{ debugName: "_initialised" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.initialised = this._initialised.asReadonly();
    this.all_spaces = this._all_spaces.asReadonly();
    this.list = computed(
      () => this._all_spaces().filter((space) => space.map_id),
      ...ngDevMode ? [{ debugName: "list" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_by_id = computed(
      () => new Map(this.list().map((space) => [space.id, space])),
      ...ngDevMode ? [{ debugName: "_spaces_by_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces_by_email = computed(
      () => new Map(this.list().filter(({ email }) => !!email).map((space) => [space.email, space])),
      ...ngDevMode ? [{ debugName: "_spaces_by_email" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = computed(
      () => unique(flatten(this.list().map((i) => i.features.filter((_) => _.trim())))),
      ...ngDevMode ? [{ debugName: "features" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._compare = (space) => space.zones.includes(this._org.building.id);
    this._org_zone = computed(
      () => this._org.initialised() ? this._org.organisation?.id || "" : void 0,
      ...ngDevMode ? [{ debugName: "_org_zone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    SPACE_PIPE = new SpacePipe();
    if (!SPACE_PIPE.org)
      SPACE_PIPE.org = this._org;
    effect((onCleanup) => {
      const zone_id = this._org_zone();
      if (zone_id === void 0)
        return;
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      untracked(() => this._init(zone_id, controller.signal));
    });
  }
  _init(zone_id, signal2) {
    if (!this._settings.get("app.prevent_space_init")) {
      this.loadSpaces(zone_id, signal2);
    } else
      this._initialised.set(true);
  }
  /**
   * Get a filtered list of the available spaces
   * @param predicate Predicate for filtering spaces
   */
  filter(predicate = this._compare) {
    return this.space_list.filter((_) => predicate(_));
  }
  async loadSpace(space_id) {
    const system = await systems_exports.show({ sys_id: space_id }).then(orThrow);
    const space = new Space(__spreadProps(__spreadValues({}, system), {
      level: this._org.levelWithID([...system.zones])
    }));
    SPACE_PIPE.updateSpaceList([space]);
  }
  /**
   * Find space with given id/email
   * @param space_id ID/Email address associated with the space
   */
  find(space_id) {
    return this._spaces_by_id().get(space_id) || this._spaces_by_email().get(space_id);
  }
  /**
   * Load all spaces in the organisation zone `zone_id`. Runs from an
   * effect, so a failed request is logged here. The previous space list
   * stays in use. An aborted load changes nothing.
   */
  async loadSpaces(zone_id, signal2) {
    const response = await systems_exports.query({ zone_id: zone_id ? [zone_id] : void 0, limit: 5e3 }, { signal: signal2 }).then(orThrowPage).catch((error) => {
      if (!signal2.aborted) {
        console.warn("Failed to load spaces.", loggableError(error));
      }
      return null;
    });
    if (!response || signal2.aborted)
      return;
    const systems = response.data;
    const space_list = systems.map((sys) => new Space(__spreadProps(__spreadValues({}, sys), {
      level: this._org.levelWithID([...sys.zones])
    })));
    this._all_spaces.set(space_list);
    SPACE_PIPE.updateSpaceList(this.space_list);
    this._initialised.set(true);
  }
  static {
    this.\u0275fac = function SpacesService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SpacesService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SpacesService, factory: _SpacesService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacesService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  SpacesService
};
//# debugId=c4bdb214-4e67-54c9-a3fc-185ec291df66
//# sourceMappingURL=chunk-NLHQZYAX.js.map
