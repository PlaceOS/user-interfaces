// libs/form-fields/src/lib/escape-html.ts
function escapeHtml(text) {
  return `${text ?? ""}`.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

export {
  escapeHtml
};
//# debugId=660caac7-7b28-50ab-bc04-0f0d8a5a09eb
//# sourceMappingURL=chunk-DQTHW53B.js.map
