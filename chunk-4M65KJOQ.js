import {
  openConfirmModal
} from "./chunk-EMUADDU6.js";
import {
  Dialog
} from "./chunk-WWUH2QOJ.js";
import {
  i18n
} from "./chunk-YGTZBFG7.js";
import {
  inject
} from "./chunk-DADP5DOX.js";

// apps/concierge/src/app/ui/unsaved-changes.guard.ts
var unsavedChangesGuard = async (component) => {
  if (!component?.hasUnsavedChanges())
    return true;
  const ref = await openConfirmModal({
    title: i18n("APP.CONCIERGE.UNSAVED_CHANGES_TITLE"),
    content: i18n("APP.CONCIERGE.UNSAVED_CHANGES_MSG"),
    icon: { content: "warning" },
    confirm_text: i18n("APP.CONCIERGE.UNSAVED_CHANGES_DISCARD")
  }, inject(Dialog));
  ref.close();
  return ref.reason === "done";
};

export {
  unsavedChangesGuard
};
//# debugId=9d02614c-9445-588d-bfe2-b6d4e0fadbf6
//# sourceMappingURL=chunk-4M65KJOQ.js.map
