import {
  MAX,
  MAX_NUMBER,
  MIN,
  MIN_NUMBER,
  metadata
} from "./chunk-Z4Q54TWZ.js";

// apps/signage-manager/src/app/shared/range-limits.util.ts
function rangeLimits(path, min, max) {
  metadata(path, MIN_NUMBER, min);
  metadata(path, MIN, () => MIN_NUMBER);
  metadata(path, MAX_NUMBER, max);
  metadata(path, MAX, () => MAX_NUMBER);
}

export {
  rangeLimits
};
//# debugId=fba9fbe1-c19d-5c31-a09b-b58d34e0fc8e
//# sourceMappingURL=chunk-BZZUIFY4.js.map
