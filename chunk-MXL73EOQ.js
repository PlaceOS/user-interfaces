import {
  GuestUser,
  placeFetchJson,
  toQueryString
} from "./chunk-XMAPRXRN.js";

// libs/users/src/lib/guests.fn.ts
var GUEST_ENDPOINT = "/api/staff/v1/guests";
var get = (path) => placeFetchJson(path);
async function searchGuests(q, options = {}) {
  const query = toQueryString({ q });
  const list = await placeFetchJson(`${GUEST_ENDPOINT}${q ? "?" + query : ""}`, { signal: options.signal });
  return list.map((item) => new GuestUser(item));
}
async function showGuest(id) {
  return new GuestUser(await get(`${GUEST_ENDPOINT}/${encodeURIComponent(id)}`));
}

export {
  searchGuests,
  showGuest
};
//# debugId=adb23304-5536-5cd1-815c-ce6d2f1bfda0
//# sourceMappingURL=chunk-MXL73EOQ.js.map
