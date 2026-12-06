import {
  queryTypeAssetsForZones,
  queryTypeAssetsInZone,
  resolveHiddenAssetTypeId,
  saveAsset
} from "./chunk-LXXSDY4P.js";
import {
  assets_exports,
  orThrow
} from "./chunk-IGONIOV7.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/assets/src/lib/locker-assets.fn.ts
var LOCKER_CATEGORY_NAME = "_LOCKERS_";
var LOCKER_BANK_TYPE_NAME = "_LOCKER_BANKS_";
var LOCKER_TYPE_NAME = "_LOCKERS_";
function resolveLockerBankTypeId() {
  return resolveHiddenAssetTypeId(LOCKER_CATEGORY_NAME, LOCKER_BANK_TYPE_NAME);
}
function resolveLockerTypeId() {
  return resolveHiddenAssetTypeId(LOCKER_CATEGORY_NAME, LOCKER_TYPE_NAME);
}
async function queryLockerBankAssetsForZones(zone_ids, options = {}) {
  if (!zone_ids?.length)
    return [];
  return queryTypeAssetsForZones(await resolveLockerBankTypeId(), zone_ids, options);
}
async function queryLockerBankAssetsInZone(zone_id, options = {}) {
  if (!zone_id)
    return [];
  return queryTypeAssetsInZone(await resolveLockerBankTypeId(), zone_id, options);
}
async function saveLockerBankAsset(bank) {
  const type_id = await resolveLockerBankTypeId();
  return saveAsset(__spreadProps(__spreadValues({}, bank), { asset_type_id: type_id }));
}
function deleteLockerBankAsset(id) {
  return assets_exports.destroy({ id }).then(orThrow);
}
async function queryLockerAssets(zone_id, options = {}) {
  return queryTypeAssetsForZones(await resolveLockerTypeId(), [zone_id], options);
}
async function queryLockerAssetsForZones(zone_ids, options = {}) {
  if (!zone_ids?.length)
    return [];
  return queryTypeAssetsForZones(await resolveLockerTypeId(), zone_ids, options);
}
async function queryLockerAssetsInZone(zone_id, options = {}) {
  if (!zone_id)
    return [];
  return queryTypeAssetsInZone(await resolveLockerTypeId(), zone_id, options);
}
async function saveLockerAsset(locker) {
  const type_id = await resolveLockerTypeId();
  return saveAsset(__spreadProps(__spreadValues({}, locker), { asset_type_id: type_id }));
}
function deleteLockerAsset(id) {
  return assets_exports.destroy({ id }).then(orThrow);
}

export {
  queryLockerBankAssetsForZones,
  queryLockerBankAssetsInZone,
  saveLockerBankAsset,
  deleteLockerBankAsset,
  queryLockerAssets,
  queryLockerAssetsForZones,
  queryLockerAssetsInZone,
  saveLockerAsset,
  deleteLockerAsset
};
//# debugId=13c47796-cb0e-5cb2-9a58-2f37553e7766
//# sourceMappingURL=chunk-HJ52V5UO.js.map
