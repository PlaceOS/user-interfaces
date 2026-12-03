import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/map-editor/src/lib/render-check.ts
var BrowserRenderCheck = class {
  constructor(_timeout_ms = 1e4) {
    this._timeout_ms = _timeout_ms;
  }
  check(markup) {
    const started = Date.now();
    const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
    return new Promise((resolve) => {
      const image = new Image();
      let settled = false;
      const finish = (result) => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        URL.revokeObjectURL(url);
        resolve(__spreadProps(__spreadValues({}, result), { duration_ms: Date.now() - started }));
      };
      const timer = setTimeout(() => finish({
        ok: false,
        error: "the map did not finish rendering in time"
      }), this._timeout_ms);
      image.onload = () => {
        if (!image.naturalWidth && !image.width) {
          finish({
            ok: false,
            error: "the map rendered with no size"
          });
          return;
        }
        finish({ ok: true });
      };
      image.onerror = () => finish({
        ok: false,
        error: "the browser could not draw the map"
      });
      image.src = url;
    });
  }
};
var FakeRenderCheck = class {
  constructor(_result = { ok: true }) {
    this._result = _result;
    this.calls = [];
  }
  async check(markup) {
    this.calls.push(markup);
    return __spreadValues({}, this._result);
  }
};

export {
  BrowserRenderCheck,
  FakeRenderCheck
};
//# debugId=e29a41eb-6ed4-5db4-a181-47afe47325b5
//# sourceMappingURL=chunk-HAFMORAD.js.map
