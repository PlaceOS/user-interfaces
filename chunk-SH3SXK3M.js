import {
  signal
} from "./chunk-YFFEOEXM.js";

// libs/common/src/lib/notifications.ts
var MAX_TOASTS = 3;
var TOAST_DURATION_MS = 5e3;
var next_id = 0;
var _logging = true;
var _filter = null;
var _toasts = signal(
  [],
  ...ngDevMode ? [{ debugName: "_toasts" }] : (
    /* istanbul ignore next */
    []
  )
);
var _timers = /* @__PURE__ */ new Map();
var toasts = _toasts.asReadonly();
function dismissToast(id) {
  clearTimeout(_timers.get(id));
  _timers.delete(id);
  _toasts.update((list) => list.filter((toast) => toast.id !== id));
}
function notify(type, message, action = "OK", on_action, config = {}) {
  if (_filter && !_filter(type, message)) {
    _logging && console.debug(`Suppressed ${type}: ${message}`);
    return;
  }
  const id = next_id++;
  const toast = {
    id,
    type,
    message,
    action: action || "",
    on_action: on_action || (() => dismissToast(id))
  };
  const list = [..._toasts(), toast];
  for (const old of list.slice(0, -MAX_TOASTS))
    dismissToast(old.id);
  _toasts.update((current) => [...current, toast]);
  const duration = config.duration ?? TOAST_DURATION_MS;
  if (duration > 0) {
    _timers.set(id, setTimeout(() => dismissToast(id), duration));
  }
}
function notifySuccess(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  if (typeof msg !== "string")
    msg = "Success";
  notify("success", msg, action, on_action, config);
}
function notifyError(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  if (typeof msg !== "string") {
    const error = msg;
    msg = (error == null ? void 0 : error.error) || (error == null ? void 0 : error.message) || "An error occurred";
  }
  notify("error", msg, action, on_action, config);
}
function notifyWarn(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  notify("warn", msg, action, on_action, config);
}
function notifyInfo(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  notify("info", msg, action, on_action, config);
}

export {
  toasts,
  dismissToast,
  notifySuccess,
  notifyError,
  notifyWarn,
  notifyInfo
};
//# debugId=72183fc8-19b5-57ad-af3b-dc7ea87b14ff
//# sourceMappingURL=chunk-SH3SXK3M.js.map
