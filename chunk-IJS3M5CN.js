import {
  ConfirmModalComponent,
  openConfirmModal
} from "./chunk-XNHDLJ4H.js";
import {
  i18n
} from "./chunk-3X6WSOPK.js";
import {
  notifyError
} from "./chunk-K32YRTJR.js";

// apps/signage-manager/src/app/shared/confirm-then-run.ts
async function confirmThenRun(dialog, confirm, options) {
  const result = await openConfirmModal(confirm, dialog);
  if (result.reason !== "done")
    return false;
  result.loading(i18n(options.loading_key));
  const confirm_ref = dialog.openDialogs?.at(-1);
  if (confirm_ref?.componentInstance instanceof ConfirmModalComponent) {
    confirm_ref.disableClose = true;
  }
  try {
    await options.action();
    return true;
  } catch {
    notifyError(i18n(options.error_key));
    return false;
  } finally {
    result.close();
  }
}

export {
  confirmThenRun
};
//# debugId=fea08be3-0d1b-5ded-ad89-43d5ad099e78
//# sourceMappingURL=chunk-IJS3M5CN.js.map
