// libs/map-editor/src/lib/protected-ids.ts
var ProtectedIdSet = class _ProtectedIdSet {
  constructor(ids = [], complete = true, failed_sources = []) {
    this.complete = complete;
    this.failed_sources = failed_sources;
    this._ids = /* @__PURE__ */ new Map();
    for (const entry of ids) {
      if (!entry.id)
        continue;
      const existing = this._ids.get(entry.id);
      if (!existing)
        this._ids.set(entry.id, entry);
      else if (!existing.label && entry.label)
        this._ids.set(entry.id, entry);
    }
  }
  static empty() {
    return new _ProtectedIdSet();
  }
  get size() {
    return this._ids.size;
  }
  has(id) {
    return !!id && this._ids.has(id);
  }
  get(id) {
    return this._ids.get(id);
  }
  ids() {
    return [...this._ids.values()];
  }
  labelOf(id) {
    const entry = this._ids.get(id);
    return entry?.label || id;
  }
};
function mergeProtectedIds(outcomes) {
  const ids = [];
  const failed = [];
  for (const outcome of outcomes) {
    if (outcome.error !== void 0 || !outcome.ids)
      failed.push(outcome.source);
    else
      ids.push(...outcome.ids);
  }
  return new ProtectedIdSet(ids, failed.length === 0, failed);
}
async function collectProtectedIds(sources) {
  const names = Object.keys(sources);
  const settled = await Promise.allSettled(names.map((name) => sources[name]()));
  return mergeProtectedIds(settled.map((result, i) => result.status === "fulfilled" ? { source: names[i], ids: result.value } : {
    source: names[i],
    error: result.reason ?? new Error("failed")
  }));
}

export {
  ProtectedIdSet,
  collectProtectedIds
};
//# debugId=d23057e2-e92b-5f58-9128-1c28e21e5919
//# sourceMappingURL=chunk-YWRUPVCO.js.map
