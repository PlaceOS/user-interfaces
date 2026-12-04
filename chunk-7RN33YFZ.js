import {
  NG_VALUE_ACCESSOR
} from "./chunk-MQYKH4JQ.js";
import {
  forwardRef
} from "./chunk-BKC3Q4R6.js";

// libs/common/src/lib/value-accessor.ts
function provideValueAccessor(component) {
  return {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(component),
    multi: true
  };
}

export {
  provideValueAccessor
};
//# debugId=1e14838c-5abf-559d-bd4d-73d081fd5fe1
//# sourceMappingURL=chunk-7RN33YFZ.js.map
