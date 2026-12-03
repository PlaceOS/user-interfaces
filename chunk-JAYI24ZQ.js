import {
  isJsonRecord
} from "./chunk-JH7TAX3Y.js";
import {
  metadata_exports,
  orThrow
} from "./chunk-GCC47TJI.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// apps/concierge/src/app/metadata.ts
async function showMetadata(id, name) {
  const item = (await metadata_exports.show({ id, name }).then(orThrow))[name];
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
//# debugId=ba134415-8e62-5b60-af6c-15f0f9c7cb21
//# sourceMappingURL=chunk-JAYI24ZQ.js.map
