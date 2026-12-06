import {
  surveys_questions_exports
} from "./chunk-N3IT6IZH.js";
import {
  orThrow,
  orThrowPage,
  short_url_exports
} from "./chunk-IGONIOV7.js";

// apps/concierge/src/app/query-all-pages.ts
var MAX_QUERY_PAGES = 50;
async function queryAllPages(first_page) {
  let response = await first_page;
  let page_data = response?.data || [];
  const list = [...page_data];
  let page_count = 1;
  while (page_data.length > 0 && response.next && page_count < MAX_QUERY_PAGES && (!response.total || list.length < response.total)) {
    const next_page = response.next();
    if (!next_page)
      break;
    response = await next_page;
    page_data = response?.data || [];
    list.push(...page_data);
    page_count += 1;
  }
  return list;
}
async function queryAllSurveyQuestions(query_params = {}, options = {}) {
  return [
    ...await surveys_questions_exports.query(query_params, { signal: options.signal }).then(orThrow)
  ];
}
function queryAllShortURLs(query_params = {}, options = {}) {
  return queryAllPages(short_url_exports.query(query_params, { signal: options.signal }).then(orThrowPage));
}

export {
  queryAllPages,
  queryAllSurveyQuestions,
  queryAllShortURLs
};
//# debugId=c017e49e-5691-51f2-aaaf-59bb27cb3116
//# sourceMappingURL=chunk-C3Z3QRMP.js.map
