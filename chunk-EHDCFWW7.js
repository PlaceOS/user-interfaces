import {
  decodeEntityNames
} from "./chunk-QIVTNG6H.js";
import {
  signageSystem
} from "./chunk-XOLZBWE2.js";
import {
  orThrow,
  orThrowPage,
  systems_exports
} from "./chunk-YKURET2A.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/displays/signage-display.ts
function signageDisplay(raw) {
  return decodeEntityNames(signageSystem(__spreadProps(__spreadValues({}, raw), {
    signage_last_seen: raw.signage_last_seen || 0
  })));
}
function displayPage(page) {
  return __spreadProps(__spreadValues({}, page), {
    data: page.data.map(signageDisplay),
    next: page.next ? () => page.next()?.then(displayPage) ?? null : null
  });
}
function querySignageDisplays(query_params, options = {}) {
  return systems_exports.query(query_params, options).then(orThrowPage).then(displayPage);
}
function showSignageDisplay(id) {
  return systems_exports.show({ sys_id: id }).then(orThrow).then(signageDisplay);
}
function updateSignageDisplay(id, form_data) {
  return systems_exports.update({
    sys_id: id,
    version: form_data.version || 0,
    body: form_data
  }).then(orThrow).then(signageDisplay);
}
function addSignageDisplay(form_data) {
  return systems_exports.create({ body: form_data }).then(orThrow).then(signageDisplay);
}

export {
  querySignageDisplays,
  showSignageDisplay,
  updateSignageDisplay,
  addSignageDisplay
};
//# debugId=3862971f-a64c-5f1a-89d6-2927bb0a0f30
//# sourceMappingURL=chunk-EHDCFWW7.js.map
