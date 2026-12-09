import {
  openConfirmModal
} from "./chunk-TZRX5OZX.js";
import {
  i18n
} from "./chunk-J2RLNL3F.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-BQKC2AJI.js";

// libs/components/src/lib/bulk-actions.ts
var BULK_CONCURRENCY = 5;
async function runBulk(items, action, concurrency = BULK_CONCURRENCY) {
  const failed = [];
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const item = items[next++];
      try {
        await action(item);
      } catch {
        failed.push(item);
      }
    }
  };
  const workers = Math.max(1, Math.min(concurrency, items.length));
  await Promise.all(Array.from({ length: workers }, worker));
  return failed;
}
async function runBulkAction(items, action, options = {}) {
  if (!items.length)
    return [];
  const { confirm, dialog, concurrency } = options;
  const ref = confirm && dialog ? await openConfirmModal({
    title: confirm.title,
    content: confirm.content,
    icon: { content: confirm.icon }
  }, dialog) : null;
  if (ref && ref.reason !== "done") {
    ref.close();
    return null;
  }
  ref?.loading(i18n("COMMON.BULK_LOADING", { count: items.length }));
  const failed = await runBulk(items, action, concurrency);
  ref?.close();
  const done = items.length - failed.length;
  if (failed.length) {
    notifyError(i18n("COMMON.BULK_PARTIAL", {
      done,
      total: items.length,
      failed: failed.length
    }));
  } else {
    notifySuccess(i18n("COMMON.BULK_SUCCESS", { count: done }));
  }
  return failed;
}

export {
  runBulk,
  runBulkAction
};
//# debugId=9d6f0ba5-d0d7-5999-aee3-4933fabb382b
//# sourceMappingURL=chunk-6X2QLXJL.js.map
