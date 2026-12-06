import {
  NG_VALUE_ACCESSOR
} from "./chunk-RQXZIDM6.js";
import {
  forwardRef
} from "./chunk-AJK4Y3T6.js";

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
//# sourceMappingURL=chunk-4QZ6UVAG.js.map
