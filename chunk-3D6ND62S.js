import {
  isJsonRecord
} from "./chunk-BSW4SSLV.js";
import {
  metadata_exports,
  orThrow
} from "./chunk-IGONIOV7.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/metadata.ts
async function showMetadata(id, name, options = {}) {
  const item = (await metadata_exports.show({ id, name }, { signal: options.signal }).then(orThrow))[name];
  return __spreadProps(__spreadValues({
    name,
    description: "",
    parent_id: id,
    schema_id: null,
    editors: [],
    modified_by_id: null,
    updated_at: 0,
    created_at: 0
  }, item), {
    details: parseDetails(item?.details)
  });
}
function parseDetails(details) {
  if (typeof details !== "string")
    return details ?? {};
  try {
    const parsed = JSON.parse(details);
    return parsed ?? {};
  } catch {
    return details || {};
  }
}
function jsonRecord(details) {
  if (!isJsonRecord(details))
    return {};
  const record = details;
  return __spreadValues({}, record);
}

export {
  showMetadata,
  jsonRecord
};
//# debugId=7ab655b7-c49d-5c1c-8bc8-cb8205554840
//# sourceMappingURL=chunk-3D6ND62S.js.map
