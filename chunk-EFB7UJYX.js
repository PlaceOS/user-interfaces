import {
  signal
} from "./chunk-XVZYYKCE.js";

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
function setNotifyFilter(filter) {
  _filter = filter;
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
    msg = error?.error || error?.message || "An error occurred";
  }
  notify("error", msg, action, on_action, config);
}
function notifyInfo(msg, action, on_action, config = {}) {
  _logging && console.debug(msg);
  notify("info", msg, action, on_action, config);
}

export {
  toasts,
  dismissToast,
  setNotifyFilter,
  notifySuccess,
  notifyError,
  notifyInfo
};
//# debugId=0d9cb348-b59b-5605-85cc-0b3c89f349fb
//# sourceMappingURL=chunk-EFB7UJYX.js.map
