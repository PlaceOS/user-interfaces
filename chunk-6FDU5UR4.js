import {
  DOCUMENT,
  EnvironmentInjector,
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-KJTKPT5M.js";

// apps/concierge/src/app/ui/keyboard-shortcuts.service.ts
var KEYBOARD_SHORTCUTS = [
  {
    key: "/",
    label: "/",
    target: "search",
    action: "focus",
    description: "APP.CONCIERGE.SHORTCUTS_SEARCH"
  },
  {
    key: "n",
    label: "N",
    target: "new",
    action: "click",
    description: "APP.CONCIERGE.SHORTCUTS_NEW"
  },
  {
    key: "r",
    label: "R",
    target: "refresh",
    action: "click",
    description: "APP.CONCIERGE.SHORTCUTS_REFRESH"
  },
  {
    // The date label in `date-options` resets to today on click
    key: "t",
    label: "T",
    target: "today",
    action: "click",
    description: "APP.CONCIERGE.SHORTCUTS_TODAY"
  },
  {
    key: "arrowleft",
    label: "\u2190",
    target: "previous",
    action: "click",
    description: "APP.CONCIERGE.SHORTCUTS_PREVIOUS"
  },
  {
    key: "arrowright",
    label: "\u2192",
    target: "next",
    action: "click",
    description: "APP.CONCIERGE.SHORTCUTS_NEXT"
  }
];
var SHORTCUTS_HELP_KEY = "?";
var ENABLED_KEY = "PLACEOS.concierge.shortcuts_enabled";
function readEnabled() {
  try {
    return localStorage.getItem(ENABLED_KEY) !== "false";
  } catch {
    return true;
  }
}
var KEY_CONSUMERS = [
  "input",
  "textarea",
  "select",
  '[contenteditable]:not([contenteditable="false"])',
  '[role="textbox"]',
  '[role="combobox"]',
  '[role="listbox"]',
  '[role="menu"]',
  '[role="radiogroup"]',
  '[role="slider"]',
  '[role="spinbutton"]',
  '[role="tablist"]'
].join(", ");
function findShortcutTarget(document, target) {
  const elements = document.querySelectorAll(`[data-shortcut="${target}"]`);
  for (const element of Array.from(elements)) {
    const visible = element.checkVisibility?.() ?? true;
    const disabled = element.matches(':disabled, [aria-disabled="true"], .pointer-events-none');
    if (visible && !disabled)
      return element;
  }
  return null;
}
var KeyboardShortcutsService = class _KeyboardShortcutsService {
  constructor() {
    this._document = inject(DOCUMENT);
    this._injector = inject(EnvironmentInjector);
    this.enabled = signal(
      readEnabled(),
      ...ngDevMode ? [{ debugName: "enabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Turn the shortcuts on or off, and remember the choice on this device */
  setEnabled(state) {
    this.enabled.set(state);
    try {
      localStorage.setItem(ENABLED_KEY, `${state}`);
    } catch {
    }
  }
  /**
   * Open the modal that lists the shortcuts. The dialog service is loaded on
   * demand to keep it out of the initial bundle.
   */
  async openHelp() {
    const [{ Dialog }, { KeyboardShortcutsModalComponent }] = await Promise.all([
      import("./dialog-RO6CK7JZ.js"),
      import("./keyboard-shortcuts-modal.component-DARLDGP5.js")
    ]);
    this._injector.get(Dialog).open(KeyboardShortcutsModalComponent);
  }
  /** Run the shortcut for a window `keydown` event, if one matches */
  handleKeydown(event) {
    if (!this.enabled() || event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey || !event.key || event.target?.closest?.(KEY_CONSUMERS) || this._isOverlayOpen()) {
      return;
    }
    const key = event.key.toLowerCase();
    if (key === SHORTCUTS_HELP_KEY) {
      event.preventDefault();
      this.openHelp();
      return;
    }
    const shortcut = KEYBOARD_SHORTCUTS.find((_) => _.key === key);
    if (!shortcut)
      return;
    const element = findShortcutTarget(this._document, shortcut.target);
    if (!element)
      return;
    event.preventDefault();
    if (shortcut.action === "focus" && element instanceof HTMLInputElement) {
      element.focus();
      element.select();
    } else {
      element.click();
    }
  }
  /**
   * Dialogs show a CDK overlay backdrop or a dialog container. Popup menus
   * and the panels of selects and autocompletes have no backdrop, so they
   * are found by their own elements, which exist only while they are open.
   */
  _isOverlayOpen() {
    return !!this._document.querySelector([
      ".cdk-overlay-backdrop",
      ".cdk-dialog-container",
      ".cdk-menu:not(.cdk-menu-bar, .cdk-menu-inline)",
      ".select-panel"
    ].join(", "));
  }
  static {
    this.\u0275fac = function KeyboardShortcutsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _KeyboardShortcutsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _KeyboardShortcutsService, factory: _KeyboardShortcutsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(KeyboardShortcutsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  KEYBOARD_SHORTCUTS,
  SHORTCUTS_HELP_KEY,
  findShortcutTarget,
  KeyboardShortcutsService
};
//# debugId=0a38a929-b626-5431-bd7d-06afa00e5bfb
//# sourceMappingURL=chunk-6FDU5UR4.js.map
