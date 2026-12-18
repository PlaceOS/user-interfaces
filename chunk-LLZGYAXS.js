import {
  openConfirmModal
} from "./chunk-DI7Z7XEU.js";
import {
  Dialog
} from "./chunk-JVHANWEQ.js";
import {
  i18n
} from "./chunk-D4WGAXOH.js";
import {
  inject
} from "./chunk-6ACOTTYN.js";

// apps/concierge/src/app/ui/unsaved-changes.guard.ts
var unsavedChangesGuard = async (component) => {
  if (!component?.hasUnsavedChanges())
    return true;
  return confirmDiscard(inject(Dialog));
};
async function confirmDiscard(dialog) {
  const ref = await openConfirmModal({
    title: i18n("APP.CONCIERGE.UNSAVED_CHANGES_TITLE"),
    content: i18n("APP.CONCIERGE.UNSAVED_CHANGES_MSG"),
    icon: { content: "warning" },
    confirm_text: i18n("APP.CONCIERGE.UNSAVED_CHANGES_DISCARD")
  }, dialog);
  ref.close();
  return ref.reason === "done";
}

export {
  unsavedChangesGuard,
  confirmDiscard
};
//# debugId=2fa6aa76-ac29-5cb1-90f4-0d6f6e6f3032
//# sourceMappingURL=chunk-LLZGYAXS.js.map
