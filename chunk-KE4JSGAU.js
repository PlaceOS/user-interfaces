import {
  queryTypeAssetsForZones,
  queryTypeAssetsInZone,
  resolveHiddenAssetTypeId,
  saveAsset
} from "./chunk-5TCVVLVB.js";
import {
  jsonRecord,
  jsonText
} from "./chunk-6XO5YIE2.js";
import {
  assets_exports,
  orThrow
} from "./chunk-J2RLNL3F.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/assets/src/lib/parking-assets.fn.ts
var PARKING_CATEGORY_NAME = "_PARKING_";
var PARKING_TYPE_NAME = "_PARKING_SPACES_";
function resolveParkingTypeId() {
  return resolveHiddenAssetTypeId(PARKING_CATEGORY_NAME, PARKING_TYPE_NAME);
}
async function queryParkingSpaces(zone_id, options = {}) {
  return queryTypeAssetsForZones(await resolveParkingTypeId(), [zone_id], options);
}
async function queryParkingSpacesForZones(zone_ids, options = {}) {
  if (!zone_ids?.length)
    return [];
  return queryTypeAssetsForZones(await resolveParkingTypeId(), zone_ids, options);
}
async function queryParkingSpacesInZone(zone_id, options = {}) {
  if (!zone_id)
    return [];
  return queryTypeAssetsInZone(await resolveParkingTypeId(), zone_id, options);
}
async function saveParkingSpace(space) {
  const type_id = await resolveParkingTypeId();
  return saveAsset(__spreadProps(__spreadValues({}, space), { asset_type_id: type_id }));
}
function deleteParkingSpace(id) {
  return assets_exports.destroy({ id }).then(orThrow);
}
var PARKING_USER_TYPE_NAME = "_PARKING_USERS_";
function resolveParkingUserTypeId() {
  return resolveHiddenAssetTypeId(PARKING_CATEGORY_NAME, PARKING_USER_TYPE_NAME);
}
function toParkingUser(asset) {
  const data = jsonRecord(asset.other_data);
  return {
    id: asset.id,
    name: asset.identifier || "",
    email: jsonText(data.email),
    car_model: jsonText(data.car_model),
    car_colour: jsonText(data.car_colour),
    plate_number: jsonText(data.plate_number),
    phone: jsonText(data.phone),
    notes: asset.notes || "",
    deny: String(data.deny) === "true",
    special_needs: String(data.special_needs) === "true"
  };
}
function fromParkingUser(user, zone_id) {
  return __spreadProps(__spreadValues({}, user.id ? { id: user.id } : {}), {
    identifier: user.name || "",
    notes: user.notes || "",
    zone_id,
    other_data: {
      name: user.name || "",
      email: user.email || "",
      car_model: user.car_model || "",
      car_colour: user.car_colour || "",
      plate_number: user.plate_number || "",
      phone: user.phone || "",
      deny: user.deny ? "true" : "false",
      special_needs: user.special_needs ? "true" : "false"
    }
  });
}
async function queryParkingUsers(zone_id, options = {}) {
  const assets = await queryTypeAssetsForZones(await resolveParkingUserTypeId(), [zone_id], options);
  return assets.map(toParkingUser);
}
async function saveParkingUser(user, zone_id) {
  const asset = fromParkingUser(user, zone_id);
  const type_id = await resolveParkingUserTypeId();
  return saveAsset(__spreadProps(__spreadValues({}, asset), { asset_type_id: type_id }));
}
function deleteParkingUser(id) {
  return assets_exports.destroy({ id }).then(orThrow);
}
var PARKING_FLEET_TYPE_NAME = "_PARKING_FLEET_VEHICLES_";
function resolveParkingFleetTypeId() {
  return resolveHiddenAssetTypeId(PARKING_CATEGORY_NAME, PARKING_FLEET_TYPE_NAME);
}
function toParkingFleetVehicle(asset) {
  const data = jsonRecord(asset.other_data);
  return {
    id: asset.id,
    name: asset.identifier || "",
    car_model: jsonText(data.car_model),
    car_colour: jsonText(data.car_colour),
    plate_number: jsonText(data.plate_number),
    notes: asset.notes || ""
  };
}
function fromParkingFleetVehicle(vehicle, zone_id) {
  return __spreadProps(__spreadValues({}, vehicle.id ? { id: vehicle.id } : {}), {
    identifier: vehicle.name || "",
    notes: vehicle.notes || "",
    zone_id,
    other_data: {
      name: vehicle.name || "",
      car_model: vehicle.car_model || "",
      car_colour: vehicle.car_colour || "",
      plate_number: vehicle.plate_number || ""
    }
  });
}
async function queryParkingFleetVehicles(zone_id, options = {}) {
  const assets = await queryTypeAssetsForZones(await resolveParkingFleetTypeId(), [zone_id], options);
  return assets.map(toParkingFleetVehicle);
}
async function saveParkingFleetVehicle(vehicle, zone_id) {
  const asset = fromParkingFleetVehicle(vehicle, zone_id);
  const type_id = await resolveParkingFleetTypeId();
  return saveAsset(__spreadProps(__spreadValues({}, asset), { asset_type_id: type_id }));
}
function deleteParkingFleetVehicle(id) {
  return assets_exports.destroy({ id }).then(orThrow);
}

export {
  queryParkingSpaces,
  queryParkingSpacesForZones,
  queryParkingSpacesInZone,
  saveParkingSpace,
  deleteParkingSpace,
  toParkingUser,
  queryParkingUsers,
  saveParkingUser,
  deleteParkingUser,
  toParkingFleetVehicle,
  queryParkingFleetVehicles,
  saveParkingFleetVehicle,
  deleteParkingFleetVehicle
};
//# debugId=0be02bdf-72a6-51fb-bd40-94772f22b1d5
//# sourceMappingURL=chunk-KE4JSGAU.js.map
