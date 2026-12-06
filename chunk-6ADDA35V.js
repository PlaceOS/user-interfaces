import {
  byDisplayName,
  decodeEntityNames
} from "./chunk-QIVTNG6H.js";

// apps/signage-manager/src/app/signage-service.util.ts
var PAGE_SIZE = 200;
function searchParam(search) {
  const term = search.trim();
  return term ? { q: term } : {};
}
async function queryAll(query, max_pages = 50) {
  const items = [];
  let page = await query;
  for (let count = 1; ; count++) {
    const data = page.data || [];
    items.push(...data);
    const next = data.length && count < max_pages ? page.next?.() : null;
    if (!next)
      break;
    page = await next;
  }
  return items.map(decodeEntityNames);
}
function mergeItems(list, overrides) {
  return (list || []).map((item) => overrides[item.id] || item).sort(byDisplayName);
}
function dialogClosed(ref) {
  return new Promise((resolve) => {
    const subscription = ref.closed.subscribe((value) => {
      subscription.unsubscribe();
      resolve(value);
    });
  });
}

export {
  PAGE_SIZE,
  searchParam,
  queryAll,
  mergeItems,
  dialogClosed
};
//# debugId=18f70cbe-a391-5240-8926-a30e8484e02f
//# sourceMappingURL=chunk-6ADDA35V.js.map
