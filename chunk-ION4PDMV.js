import {
  GuestUser,
  placeFetchJson,
  toQueryString
} from "./chunk-PSYWJTTA.js";

// libs/users/src/lib/guests.fn.ts
var GUEST_ENDPOINT = "/api/staff/v1/guests";
var get = (path) => placeFetchJson(path);
async function searchGuests(q) {
  const query = toQueryString({ q });
  const list = await get(`${GUEST_ENDPOINT}${q ? "?" + query : ""}`);
  return list.map((item) => new GuestUser(item));
}
async function showGuest(id) {
  return new GuestUser(await get(`${GUEST_ENDPOINT}/${encodeURIComponent(id)}`));
}

export {
  searchGuests,
  showGuest
};
//# debugId=9ce3c883-330a-5be4-8cc0-4328d205712b
//# sourceMappingURL=chunk-ION4PDMV.js.map
