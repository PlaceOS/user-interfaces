import {
  assignedDeskBuilding,
  queryParkingSpacesForZones,
  queryParkingUsers
} from "./chunk-BWGZCDKV.js";
import {
  queryBookings
} from "./chunk-7E6HI2SH.js";
import {
  AsyncHandler,
  OrganisationService,
  SettingsService,
  getUnixTime,
  jsonEqual,
  userSignal
} from "./chunk-ZV7TZHPY.js";
import {
  endOfDay,
  startOfDay
} from "./chunk-UVIAY6XA.js";
import {
  Injectable,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  untracked,
  ɵɵdefineInjectable
} from "./chunk-NZQEE6TC.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/bookings/src/lib/parking.service.ts
var ParkingService = class _ParkingService extends AsyncHandler {
  constructor() {
    super();
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._loading = signal(
      [],
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._spaces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_spaces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._users = signal(
      [],
      ...ngDevMode ? [{ debugName: "_users" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._has_booking = signal(
      false,
      ...ngDevMode ? [{ debugName: "_has_booking" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._booked_space = signal(
      null,
      ...ngDevMode ? [{ debugName: "_booked_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._home_building_id = signal(
      null,
      ...ngDevMode ? [{ debugName: "_home_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load_bookings = signal(
      false,
      ...ngDevMode ? [{ debugName: "_load_bookings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = computed(
      () => this._loading().length > 0,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.levels = computed(
      () => {
        const levels = this._org.level_list();
        if (this._settings.get("app.use_region")) {
          const blds = this._org.buildingsForRegion();
          const bld_ids = blds.map((bld) => bld.id);
          return levels.filter((lvl) => bld_ids.includes(lvl.parent_id) && lvl.tags.includes("parking")).map((lvl) => __spreadProps(__spreadValues({}, lvl), {
            display_name: `${blds.find((_) => _.id === lvl.parent_id)?.display_name} - ${lvl.display_name}`
          }));
        }
        return levels.filter((lvl) => lvl.parent_id === this._org.building.id && lvl.tags.includes("parking"));
      },
      ...ngDevMode ? [{ debugName: "levels" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._level_ids = computed(() => this.levels().map((lvl) => lvl.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_level_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._building_id = computed(
      () => this._org.active_building()?.id || "",
      ...ngDevMode ? [{ debugName: "_building_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._space_ids = computed(() => this._spaces().map((space) => space.id), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_space_ids" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this._home_params = computed(() => ({
      restrict: !!this._settings.get("app.parking.restrict_home_location"),
      use_assets: !!this._settings.get("app.desks.use_assets"),
      // Read the user here, so the scan runs again when the user loads
      email: userSignal()().email,
      building_ids: this._org.building_list().map((bld) => bld.id),
      building_id: this._building_id()
    }), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_home_params" } : (
      /* istanbul ignore next */
      {}
    )), { equal: jsonEqual }));
    this.spaces = this._spaces.asReadonly();
    this.users = this._users.asReadonly();
    this.has_booking = this._has_booking.asReadonly();
    this.assigned_space = computed(
      () => {
        const email = userSignal()()?.email?.toLowerCase();
        if (!email)
          return void 0;
        return this._spaces().find((_) => _.assigned_to?.toLowerCase() === email);
      },
      ...ngDevMode ? [{ debugName: "assigned_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.user_details = computed(
      () => {
        const email = userSignal()()?.email?.toLowerCase();
        if (!email)
          return void 0;
        return this._users().find((_) => _.email?.toLowerCase() === email);
      },
      ...ngDevMode ? [{ debugName: "user_details" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deny_parking_access = computed(
      () => !!this.user_details()?.deny,
      ...ngDevMode ? [{ debugName: "deny_parking_access" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.booked_space = this._booked_space.asReadonly();
    this.home_building_id = this._home_building_id.asReadonly();
    this.is_home_location = computed(
      () => {
        if (!this._settings.get("app.parking.restrict_home_location"))
          return false;
        const home_id = this._home_building_id();
        const bld = this._org.active_building();
        return !!home_id && bld?.id === home_id;
      },
      ...ngDevMode ? [{ debugName: "is_home_location" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect((onCleanup) => {
      const level_ids = this._level_ids();
      if (!level_ids.length)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadSpaces(level_ids, signal2));
    });
    effect((onCleanup) => {
      const building_id = this._building_id();
      if (!building_id)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadUsers(building_id, signal2));
    });
    effect((onCleanup) => {
      const { restrict, use_assets, email } = this._home_params();
      if (!restrict)
        return this._home_building_id.set(null);
      let active = true;
      onCleanup(() => active = false);
      untracked(() => assignedDeskBuilding(this._org, email, use_assets).then((id) => active && this._home_building_id.set(id)));
    });
    effect((onCleanup) => {
      const space_ids = this._space_ids();
      if (!this._load_bookings() || !space_ids.length)
        return;
      const signal2 = this._abortOnCleanup(onCleanup);
      untracked(() => this._loadBookings(this._spaces(), signal2));
    });
  }
  loadBookings() {
    this._load_bookings.set(true);
  }
  /** Signal that aborts when the effect runs again or is destroyed */
  _abortOnCleanup(onCleanup) {
    const controller = new AbortController();
    onCleanup(() => controller.abort());
    return controller.signal;
  }
  async _loadSpaces(level_ids, signal2) {
    this._loading.set([...this._loading(), "spaces"]);
    const spaces = await queryParkingSpacesForZones(level_ids, {
      signal: signal2
    }).catch(() => null).finally(() => this._loading.set(this._loading().filter((_) => _ !== "spaces")));
    if (spaces && !signal2.aborted)
      this._spaces.set(spaces);
  }
  async _loadUsers(building_id, signal2) {
    this._loading.set([...this._loading(), "users"]);
    const users = await queryParkingUsers(building_id, {
      signal: signal2
    }).catch(() => null).finally(() => this._loading.set(this._loading().filter((_) => _ !== "users")));
    if (users && !signal2.aborted)
      this._users.set(users);
  }
  async _loadBookings(spaces, signal2) {
    const bookings = await queryBookings({
      period_start: getUnixTime(startOfDay(Date.now())),
      period_end: getUnixTime(endOfDay(Date.now())),
      type: "parking"
    }, { signal: signal2 });
    if (signal2.aborted)
      return;
    this._has_booking.set(bookings.length > 0);
    const booked_spaces = bookings.map((booking) => spaces.find((space) => space.id === booking.asset_id)).filter((space) => !!space);
    this._booked_space.set(booked_spaces[0] || null);
  }
  static {
    this.\u0275fac = function ParkingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParkingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ParkingService, factory: _ParkingService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParkingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  ParkingService
};
//# debugId=7fd7712b-2469-593f-82a1-09b1642e2f9d
//# sourceMappingURL=chunk-EDAONVPJ.js.map
