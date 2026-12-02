import {
  Dialog
} from "./chunk-BI5DQZ6H.js";
import {
  HotkeysService
} from "./chunk-EHUATLQH.js";
import {
  DestroyRef,
  inject
} from "./chunk-AJK4Y3T6.js";

// apps/signage-manager/src/app/shared/save-hotkey.ts
var HOTKEY_BLOCKING_FOCUS = 'select, app-select, [role="combobox"], [role="listbox"], [role="option"], [role="menu"], [role="menuitem"]';
function saveHotkey(dialog_ref, save) {
  const dialog = inject(Dialog);
  const listener = inject(HotkeysService).listen(["KeyS"], () => {
    if (dialog.openDialogs.at(-1) !== dialog_ref)
      return;
    if (document.activeElement?.closest(HOTKEY_BLOCKING_FOCUS))
      return;
    save();
  });
  inject(DestroyRef).onDestroy(() => listener?.unsubscribe());
}

export {
  saveHotkey
};
//# debugId=49a1a7e3-fae3-5b17-b1b3-2052201ff6f6
//# sourceMappingURL=chunk-LLJQPQR5.js.map
