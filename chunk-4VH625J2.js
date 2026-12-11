import {
  bulkItemName,
  loadBulkItemFile
} from "./chunk-4OEZILW5.js";
import {
  removeSignageUpload
} from "./chunk-3LBQXMRI.js";
import {
  SIGNAGE_MEDIA_PICKER_ACCEPT,
  getVideoContainer,
  isHeifFile,
  isImageSourceFile,
  isPagedFile,
  isPptxFile,
  isSupportedImageFile,
  validateSignageMediaDimensions,
  validateSignageMediaFile
} from "./chunk-XULIE7ML.js";
import {
  SignagePlaylistService
} from "./chunk-P3XFJ2V5.js";
import {
  MediaPreviewService
} from "./chunk-5EITPZPQ.js";
import {
  SignagePluginService
} from "./chunk-N6MGEQXZ.js";
import {
  uploadUrl
} from "./chunk-XGJNIVVG.js";
import {
  confirmThenRun
} from "./chunk-NFZVNBOW.js";
import {
  SignageContextService,
  storedSignal
} from "./chunk-54B6IDKY.js";
import {
  PAGE_SIZE,
  dialogClosed,
  searchParam
} from "./chunk-6ADDA35V.js";
import {
  PagedList,
  decodeEntityNames
} from "./chunk-QIVTNG6H.js";
import {
  signageMedia
} from "./chunk-IWXUBAJP.js";
import {
  loadAuthenticatedImage
} from "./chunk-PYZDGJ2W.js";
import {
  Dialog
} from "./chunk-BI5DQZ6H.js";
import {
  OrganisationService,
  SettingsService,
  UploadsService
} from "./chunk-TX5ZYKFS.js";
import {
  cleanObject,
  i18n,
  mapWithLimit,
  orThrow,
  orThrowPage,
  parseWebUrl,
  playlist_media_exports,
  responseErrorMessage,
  uploads_exports
} from "./chunk-DPZK3TSQ.js";
import {
  notifyError,
  notifyInfo,
  notifySuccess,
  notifyWarn
} from "./chunk-K32YRTJR.js";
import {
  Injectable,
  computed,
  debounced,
  effect,
  inject,
  resource,
  setClassMetadata,
  signal,
  untracked,
  ɵɵdefineInjectable
} from "./chunk-AJK4Y3T6.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/signage-media-tags.util.ts
function sortTagNames(tags) {
  return [...tags].sort((a, b) => a.localeCompare(b));
}
async function listSignageMediaTagCounts(query_params = {}, options = {}) {
  const params = query_params.group_id ? __spreadValues({
    group_id: query_params.group_id
  }, query_params.include_child_data ? { include_child_data: true } : {}) : {};
  try {
    const response = await playlist_media_exports.tagCounts(params, options).then(orThrow);
    const counts = {};
    for (const [tag, count] of Object.entries(response || {})) {
      counts[tag] = Number(count) || 0;
    }
    return { tags: sortTagNames(Object.keys(counts)), counts };
  } catch {
    const tags = await playlist_media_exports.tags(params, options).then(orThrow);
    return { tags: sortTagNames(tags), counts: {} };
  }
}

// apps/signage-manager/src/app/media/media-file.util.ts
var VIDEO_THUMBNAIL_OFFSET = 0.1;
var VIDEO_THUMBNAIL_TIMEOUT = 15 * 1e3;
var MEDIA_METADATA_TIMEOUT = 15 * 1e3;
var HEIF_CONVERSION_TIMEOUT = 60 * 1e3;
function dataURLtoFile(data_url, filename) {
  const [prefix, data] = data_url.split(",");
  const mime_type = prefix.split(":")[1].split(";")[0];
  const byte_string = atob(data);
  const array_buffer = new ArrayBuffer(byte_string.length);
  const uint8_array = new Uint8Array(array_buffer);
  for (let i = 0; i < byte_string.length; i++) {
    uint8_array[i] = byte_string.charCodeAt(i);
  }
  return new File([uint8_array], filename, { type: mime_type });
}
function getMediaMetadata(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    let settled = false;
    const settle = (metadata) => {
      if (settled)
        return;
      settled = true;
      clearTimeout(timer);
      URL.revokeObjectURL(url);
      if (metadata)
        resolve(metadata);
      else
        reject(new Error(i18n("SIGNAGE_MANAGER.SVC_ERR_LOAD_IMAGE")));
    };
    const timer = setTimeout(() => settle(null), MEDIA_METADATA_TIMEOUT);
    if (getVideoContainer(file)) {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => settle({
        is_landscape: video.videoWidth > video.videoHeight,
        duration: video.duration,
        width: video.videoWidth,
        height: video.videoHeight
      });
      video.onerror = () => settle(null);
      video.src = url;
    } else {
      const img = new Image();
      img.onload = () => settle({
        is_landscape: img.width > img.height,
        duration: 0,
        width: img.width,
        height: img.height
      });
      img.onerror = () => settle(null);
      img.src = url;
    }
  });
}
async function generateThumbnail(file, max_width, max_height) {
  if (getVideoContainer(file)) {
    return generateVideoThumbnail(file, max_width, max_height);
  } else if (isSupportedImageFile(file)) {
    return generateImageThumbnail(file, max_width, max_height);
  }
  return "";
}
async function generateImageThumbnail(file, max_width, max_height) {
  const source = await decodeImageSource(file);
  const { width, height } = imageSourceSize(source, max_width, max_height);
  try {
    return generateThumbnailFromResource(source, width, height, max_width, max_height);
  } finally {
    if (source instanceof ImageBitmap)
      source.close();
  }
}
async function decodeImageSource(file) {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      if (bitmap.width > 0 && bitmap.height > 0)
        return bitmap;
      bitmap.close();
    } catch {
    }
  }
  const image = await loadImage(file);
  if (typeof image.decode === "function") {
    await image.decode().catch(() => void 0);
  }
  return image;
}
function imageSourceSize(source, max_width, max_height) {
  const width = source.naturalWidth || source.width || 0;
  const height = source.naturalHeight || source.height || 0;
  if (width > 0 && height > 0)
    return { width, height };
  return { width: max_width, height: max_height };
}
async function convertImageToWebp(file) {
  const image = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d");
  if (!ctx)
    throw new Error(i18n("SIGNAGE_MANAGER.SVC_ERR_CONVERT_IMAGE"));
  ctx.drawImage(image, 0, 0);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.92));
  if (!blob)
    throw new Error(i18n("SIGNAGE_MANAGER.SVC_ERR_CONVERT_IMAGE"));
  return new File([blob], replaceFileExtension(file.name, "webp"), {
    type: "image/webp",
    lastModified: file.lastModified
  });
}
async function convertHeifImage(file) {
  const worker = new Worker(new URL("assets/heif/heif-conversion.worker.mjs", document.baseURI), { type: "module" });
  let timer;
  try {
    const blob = await new Promise((resolve, reject) => {
      const fail = () => reject(new Error(i18n("SIGNAGE_MANAGER.SVC_ERR_CONVERT_IMAGE")));
      timer = setTimeout(fail, HEIF_CONVERSION_TIMEOUT);
      worker.onmessage = ({ data }) => {
        if (data?.type === "image/webp" || data?.type === "image/jpeg") {
          resolve(data);
        } else {
          fail();
        }
      };
      worker.onerror = fail;
      worker.onmessageerror = fail;
      worker.postMessage(file);
    });
    const extension = blob.type === "image/webp" ? "webp" : "jpg";
    return new File([blob], replaceFileExtension(file.name, extension), {
      type: blob.type,
      lastModified: file.lastModified
    });
  } finally {
    clearTimeout(timer);
    worker.terminate();
  }
}
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const url = URL.createObjectURL(file);
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(i18n("SIGNAGE_MANAGER.SVC_ERR_LOAD_IMAGE")));
    };
    image.src = url;
  });
}
function replaceFileExtension(file_name, next_extension) {
  return file_name.replace(/\.[^.]+$/, "") + `.${next_extension}`;
}
function generateVideoThumbnail(file, max_width, max_height) {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    const url = URL.createObjectURL(file);
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    let settled = false;
    const cleanup = () => {
      clearTimeout(timer);
      URL.revokeObjectURL(url);
      video.removeAttribute("src");
      video.load();
    };
    const capture = () => {
      if (settled)
        return;
      settled = true;
      const image = generateThumbnailFromResource(video, video.videoWidth, video.videoHeight, max_width, max_height);
      cleanup();
      resolve(image);
    };
    const fail = (error) => {
      if (settled)
        return;
      settled = true;
      cleanup();
      reject(error);
    };
    const timer = setTimeout(() => fail(new Error("Timed out generating video thumbnail")), VIDEO_THUMBNAIL_TIMEOUT);
    video.onseeked = capture;
    video.onloadeddata = () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const target = duration ? Math.min(VIDEO_THUMBNAIL_OFFSET, duration / 2) : VIDEO_THUMBNAIL_OFFSET;
      if (video.currentTime === target) {
        capture();
        return;
      }
      video.currentTime = target;
    };
    video.onerror = () => fail(new Error(i18n("SIGNAGE_MANAGER.SVC_ERR_LOAD_IMAGE")));
    video.src = url;
  });
}
function generateThumbnailFromResource(data, source_width, source_height, max_width, max_height) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  let thumbnail_width = source_width;
  let thumbnail_height = source_height;
  const aspect_ratio = thumbnail_width / thumbnail_height;
  if (thumbnail_width > max_width) {
    thumbnail_width = max_width;
    thumbnail_height = thumbnail_width / aspect_ratio;
  }
  if (thumbnail_height > max_height) {
    thumbnail_height = max_height;
    thumbnail_width = thumbnail_height * aspect_ratio;
  }
  const width = Math.max(1, Math.round(thumbnail_width));
  const height = Math.max(1, Math.round(thumbnail_height));
  canvas.width = width;
  canvas.height = height;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(data, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg");
}

// apps/signage-manager/src/app/media/media-view.util.ts
var MEDIA_SORTS = ["newest", "oldest", "name", "expiry"];
var MEDIA_TYPE_FILTERS = [
  "image",
  "video",
  "webpage",
  "plugin"
];
var MEDIA_EXPIRY_FILTERS = ["expiring", "expired"];
var DEFAULT_MEDIA_VIEW = {
  sort: "newest",
  type: null,
  expiry: null
};
var MEDIA_EXPIRING_DAYS = 7;
function mediaTypeGroup(item) {
  switch (item.media_type) {
    case "image":
    case "webpage":
    case "plugin":
      return item.media_type;
    default:
      return "video";
  }
}
function isMediaViewActive(options) {
  return options.sort !== DEFAULT_MEDIA_VIEW.sort || !!options.type || !!options.expiry;
}
function matchesExpiry(item, expiry, now) {
  if (!item.valid_until)
    return false;
  const valid_until = item.valid_until * 1e3;
  if (expiry === "expired")
    return valid_until < now;
  return valid_until >= now && valid_until <= now + MEDIA_EXPIRING_DAYS * 24 * 60 * 60 * 1e3;
}
function compareMedia(sort) {
  const newest = (a, b) => b.created_at - a.created_at;
  switch (sort) {
    case "oldest":
      return (a, b) => -newest(a, b);
    case "name":
      return (a, b) => a.name.localeCompare(b.name) || newest(a, b);
    case "expiry":
      return (a, b) => (a.valid_until || Infinity) - (b.valid_until || Infinity) || newest(a, b);
    default:
      return newest;
  }
}
var MASONRY_MIN_COLUMN_WIDTH = 200;
var MASONRY_GAP = 16;
var MASONRY_MAX_COLUMNS = 8;
function masonryColumnCount(width) {
  const count = Math.floor((width + MASONRY_GAP) / (MASONRY_MIN_COLUMN_WIDTH + MASONRY_GAP));
  return Math.max(1, Math.min(MASONRY_MAX_COLUMNS, count));
}
var MASONRY_MIN_ASPECT_RATIO = 1 / 2;
var MASONRY_MAX_ASPECT_RATIO = 2;
function clampMasonryAspectRatio(ratio) {
  return Math.max(MASONRY_MIN_ASPECT_RATIO, Math.min(MASONRY_MAX_ASPECT_RATIO, ratio));
}
function masonryAspectRatio(item) {
  switch (item.orientation) {
    case "portrait":
      return 9 / 16;
    case "square":
      return 1;
    default:
      return 16 / 9;
  }
}
function masonryColumns(items, width) {
  const count = masonryColumnCount(width);
  const column_width = Math.max(1, (width - MASONRY_GAP * (count - 1)) / count);
  const gap = MASONRY_GAP / column_width;
  const columns = Array.from({ length: count }, () => []);
  const heights = columns.map(() => 0);
  for (const item of items) {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(item);
    heights[shortest] += 1 / masonryAspectRatio(item) + gap;
  }
  return columns;
}
function applyMediaView(items, options, now = Date.now()) {
  return items.filter((item) => (!options.type || mediaTypeGroup(item) === options.type) && (!options.expiry || matchesExpiry(item, options.expiry, now))).sort(compareMedia(options.sort));
}

// apps/signage-manager/src/app/media/signage-media.service.ts
var MEDIA_RETRY_DELAYS = [500, 1500, 4500];
var MEDIA_CONCURRENCY = 4;
function settleEach(items, task) {
  return mapWithLimit(items, MEDIA_CONCURRENCY, async (item) => {
    try {
      return { status: "fulfilled", value: await task(item) };
    } catch (reason) {
      return { status: "rejected", reason };
    }
  });
}
function shortList(names) {
  const hidden_count = names.length - 3;
  return names.slice(0, 3).join(", ") + (hidden_count > 0 ? ` +${hidden_count}` : "");
}
function videoLength(metadata) {
  return Number.isFinite(metadata.duration) ? Math.floor(metadata.duration * 1e3) : 0;
}
function screenshotPageURL(url) {
  const page = url ? parseWebUrl(url, document.baseURI) : null;
  return page?.protocol === "https:" ? page.href : "";
}
function absoluteUploadUrl(upload_id) {
  return `${location.origin}${uploadUrl(upload_id)}`;
}
function isRetryableMediaError(error) {
  const status = error?.status;
  return status === 408 || status === 429 || status === 503;
}
async function retryMediaRequest(request) {
  for (const delay of MEDIA_RETRY_DELAYS) {
    try {
      return await request();
    } catch (error) {
      if (!isRetryableMediaError(error))
        throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  return request();
}
var SIGNAGE_VIEW_MODE_STORAGE_KEY = "PlaceOS.SIGNAGE:media-view-mode:v1";
var SignageMediaService = class _SignageMediaService {
  constructor() {
    this._org = inject(OrganisationService);
    this._settings = inject(SettingsService);
    this._uploads = inject(UploadsService);
    this._dialog = inject(Dialog);
    this._context = inject(SignageContextService);
    this._playlist_service = inject(SignagePlaylistService);
    this._plugin_service = inject(SignagePluginService);
    this._preview = inject(MediaPreviewService);
    this._generateThumbnail = generateThumbnail;
    this._getMediaMetadata = getMediaMetadata;
    this._openDocument = (file) => isPptxFile(file) ? import("./pptx-document-W26UXGUN.js").then(({ openPptxDocument }) => openPptxDocument(file)) : import("./pdf-document-TBK3DFK5.js").then(({ openPdfDocument }) => openPdfDocument(file));
    this.media_upload_accept = SIGNAGE_MEDIA_PICKER_ACCEPT;
    this.show_media_group_tabs = this._settings.signal("show_media_group_tabs", true);
    this.search_term = signal(
      "",
      ...ngDevMode ? [{ debugName: "search_term" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.media_view_mode = storedSignal(SIGNAGE_VIEW_MODE_STORAGE_KEY, (stored) => stored === "masonry" || stored === "list" || stored === "folder" ? stored : "grid");
    this._media_search_debounced = debounced(this.search_term, 400);
    this._media_list = new PagedList({
      sort: (a, b) => b.created_at - a.created_at
    });
    this._media_reload = signal(
      0,
      ...ngDevMode ? [{ debugName: "_media_reload" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.media_view = signal(
      DEFAULT_MEDIA_VIEW,
      ...ngDevMode ? [{ debugName: "media_view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.media_view_active = computed(
      () => isMediaViewActive(this.media_view()),
      ...ngDevMode ? [{ debugName: "media_view_active" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.media = computed(
      () => applyMediaView(this._media_list.items(), this.media_view()),
      ...ngDevMode ? [{ debugName: "media" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.media_loading = this._media_list.loading;
    this.media_has_more = this._media_list.has_more;
    this.media_error = this._media_list.error;
    this.media_total = this._media_list.total;
    this._reload_media = effect(
      () => {
        const initialised = this._org.initialised();
        const can_query = this._context.can_query_group_data();
        const group_id = this._context.api_group_id_debounced.value();
        const search = this._media_search_debounced.value().trim();
        const query_params = this._context.contentQueryParams(__spreadValues({ limit: PAGE_SIZE }, searchParam(search)), group_id);
        this._context.data_change();
        this._media_reload();
        untracked(() => this._media_list.reset(initialised && can_query ? (signal2) => playlist_media_exports.query(query_params, { signal: signal2 }).then(orThrowPage) : null));
      },
      ...ngDevMode ? [{ debugName: "_reload_media" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load_all_media = effect(
      () => {
        if (!this.media_view_active() || this.folder_tag())
          return;
        if (!this.media_has_more() || this.media_loading())
          return;
        untracked(() => this.loadMoreMedia());
      },
      ...ngDevMode ? [{ debugName: "_load_all_media" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.folder_tag = signal(
      null,
      ...ngDevMode ? [{ debugName: "folder_tag" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._folder_list = new PagedList({
      sort: (a, b) => b.created_at - a.created_at
    });
    this._folder_reload = signal(
      0,
      ...ngDevMode ? [{ debugName: "_folder_reload" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.folder_media = computed(
      () => applyMediaView(this._folder_list.items(), this.media_view()),
      ...ngDevMode ? [{ debugName: "folder_media" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.folder_loading = this._folder_list.loading;
    this.folder_has_more = this._folder_list.has_more;
    this.folder_error = this._folder_list.error;
    this.folder_total = this._folder_list.total;
    this._reload_folder = effect(
      () => {
        const tag = this.folder_tag();
        const initialised = this._org.initialised();
        const can_query = this._context.can_query_group_data();
        const group_id = this._context.api_group_id_debounced.value();
        const search = this._media_search_debounced.value().trim();
        const query_params = this._context.contentQueryParams(__spreadValues({
          limit: PAGE_SIZE,
          tags: tag ? [tag] : []
        }, searchParam(search)), group_id);
        this._context.data_change();
        this._folder_reload();
        untracked(() => this._folder_list.reset(tag && initialised && can_query ? (signal2) => playlist_media_exports.query(query_params, { signal: signal2 }).then(orThrowPage) : null));
      },
      ...ngDevMode ? [{ debugName: "_reload_folder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._load_all_folder_media = effect(
      () => {
        if (!this.folder_tag() || !this.media_view_active())
          return;
        if (!this.folder_has_more() || this.folder_loading())
          return;
        untracked(() => this.loadMoreFolderMedia());
      },
      ...ngDevMode ? [{ debugName: "_load_all_folder_media" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._media_tags = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_media_tags" } : (
      /* istanbul ignore next */
      {}
    )), {
      params: () => ({
        initialised: this._org.initialised(),
        can_query: this._context.can_query_group_data(),
        query_params: this._context.contentQueryParams({}, this._context.api_group_id_debounced.value()),
        change: this._context.data_change()
      }),
      loader: async ({ params, abortSignal }) => {
        const empty = { tags: [], counts: {} };
        if (!params.initialised || !params.can_query)
          return empty;
        try {
          return await listSignageMediaTagCounts(params.query_params, {
            signal: abortSignal
          });
        } catch {
          return empty;
        }
      }
    }));
    this.media_tags = computed(
      () => this._media_tags.value()?.tags || [],
      ...ngDevMode ? [{ debugName: "media_tags" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.media_tag_counts = computed(
      () => this._media_tags.value()?.counts || {},
      ...ngDevMode ? [{ debugName: "media_tag_counts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._image_gen_modal_open = false;
  }
  loadMoreMedia() {
    this._media_list.loadMore();
  }
  /** Load the media page that failed again: the next page when some pages
   * are loaded, otherwise the first page. */
  retryMedia() {
    if (!this._media_list.retry()) {
      this._media_reload.update((count) => count + 1);
    }
  }
  loadMoreFolderMedia() {
    this._folder_list.loadMore();
  }
  /** Load the folder page that failed again */
  retryFolderMedia() {
    if (!this._folder_list.retry()) {
      this._folder_reload.update((count) => count + 1);
    }
  }
  queryMedia(search = "", options = {}) {
    if (!this._context.canQueryLists())
      return null;
    return playlist_media_exports.query(__spreadValues(__spreadValues({}, this._context.groupQueryParams({ limit: PAGE_SIZE })), searchParam(search)), options).then(orThrowPage);
  }
  /**
   * Create a media record and add it to the loaded list. Empty fields are
   * left out, so the backend applies its defaults. With `reload_tags`
   * false, the caller reloads the tag counts.
   */
  async _createMedia(fields, reload_tags = true) {
    const data = cleanObject(__spreadValues({}, signageMedia(fields)), [
      void 0,
      null,
      "",
      0,
      false
    ]);
    const query_params = this._context.groupQueryParams({});
    const result = await retryMediaRequest(() => playlist_media_exports.create(__spreadProps(__spreadValues({}, query_params), { body: data })).then(orThrow));
    this._addMediaToList(result, reload_tags);
    return result;
  }
  /**
   * Fold a newly created item into the loaded media list. Refetching instead
   * loses the item whenever the backend index lags the write, which reads as
   * a failed upload.
   */
  _addMediaToList(media, reload_tags = true) {
    if (!media?.id)
      return;
    const item = decodeEntityNames(media);
    if (!this._media_list.items().some(({ id }) => id === item.id)) {
      this._media_list.adjustTotal(1);
    }
    this._media_list.update((items) => [item, ...items.filter((existing) => existing.id !== item.id)].sort((a, b) => b.created_at - a.created_at));
    this._syncFolderList([item]);
    if (reload_tags && item.tags?.length)
      this._media_tags.reload();
  }
  /** Take deleted media out of the loaded list and its total, in place, as
   * the search index can still return it for a short time. */
  _removeMediaFromList(media_ids) {
    const removed = new Set(media_ids);
    this._media_list.update((items) => items.filter((item) => !removed.has(item.id)));
    this._media_list.adjustTotal(-removed.size);
    this._syncFolderList([], media_ids);
    this._media_tags.reload();
  }
  /**
   * Apply saved media changes to the open tag folder, in place, as the
   * search index can lag the write. Items without the folder tag leave it.
   * @param changed Created or updated media
   * @param removed_ids IDs of deleted media
   */
  _syncFolderList(changed, removed_ids = []) {
    const tag = this.folder_tag();
    if (!tag)
      return;
    const removed = new Set(removed_ids);
    const by_id = new Map(changed.map((item) => [item.id, item]));
    const items = this._folder_list.items();
    const kept = items.filter((item) => {
      if (removed.has(item.id))
        return false;
      const update = by_id.get(item.id);
      return !update || (update.tags || []).includes(tag);
    }).map((item) => by_id.get(item.id) || item);
    const added = changed.filter((item) => (item.tags || []).includes(tag) && !items.some(({ id }) => id === item.id));
    const next = [...added, ...kept].sort((a, b) => b.created_at - a.created_at);
    this._folder_list.update(() => next);
    this._folder_list.adjustTotal(next.length - items.length);
  }
  /**
   * Playlists that include any of the media items, read from the media
   * show route. A failed lookup only leaves out the playlists of that item.
   */
  async _playlistsUsingMedia(media_ids) {
    const results = await settleEach(media_ids, (id) => playlist_media_exports.show({ id }).then(orThrow));
    const by_id = /* @__PURE__ */ new Map();
    for (const result of results) {
      if (result.status !== "fulfilled")
        continue;
      for (const playlist of result.value?.playlists || []) {
        if (playlist?.id)
          by_id.set(playlist.id, playlist);
      }
    }
    return [...by_id.values()];
  }
  /**
   * Add the playlists that use the media to a delete confirmation message
   * @param item_count Number of media items to delete
   */
  _withMediaUsage(content, playlists, item_count = 1) {
    if (!playlists.length)
      return content;
    const names = shortList(playlists.map(({ name }) => name));
    const usage = i18n(item_count > 1 ? "SIGNAGE_MANAGER.SVC_MEDIA_ITEMS_USED_IN" : "SIGNAGE_MANAGER.SVC_MEDIA_USED_IN", { count: playlists.length, names }, playlists.length);
    return `${content} ${usage}`;
  }
  /** Warn about bulk upload files larger than 4K, by name. A single file
   * shows the warning in its edit modal instead. */
  _warnLargeMedia(items) {
    const large = items.filter(({ metadata }) => !validateSignageMediaDimensions(metadata).valid);
    if (!large.length)
      return;
    const { error } = validateSignageMediaDimensions(large[0].metadata);
    notifyWarn(`${shortList(large.map(bulkItemName))}: ${error}`);
  }
  previewMedia(item) {
    return this._preview.previewMedia(item);
  }
  async previewFileFromInput(event) {
    const element = event.target;
    if (!element?.files?.length)
      return;
    try {
      await this.previewFiles(element.files);
    } finally {
      element.value = "";
    }
  }
  async previewFiles(files) {
    await this._uploadFiles(files);
  }
  /**
   * Upload files to the selected group, then add the new media to the end
   * of a playlist, as the "Add to playlist" action does. Uploads go through
   * the same dialogs as a drop onto the media library.
   */
  async uploadFilesToPlaylist(playlist_id, files) {
    if (!playlist_id || !this._context.requirePermission(this._context.can_update(), "SIGNAGE_MANAGER.SVC_NO_UPDATE_PLAYLISTS"))
      return false;
    const media = await this._uploadFiles(files);
    if (!media.length)
      return false;
    return this._playlist_service.addMediaItemsToPlaylist(playlist_id, media.map(({ id }) => id), media);
  }
  /**
   * Upload files to the selected group. One file opens the edit modal,
   * several open the bulk upload modal, and PDFs and PowerPoint files open
   * the import modal.
   * @returns The media created, in upload order
   */
  async _uploadFiles(files) {
    if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA"))
      return [];
    const upload_files = Array.from(files || []);
    if (!upload_files.length)
      return [];
    if (upload_files.some((file2) => isPagedFile(file2))) {
      return this._uploadWithDocuments(upload_files);
    }
    if (upload_files.length > 1) {
      return this.bulkUploadMedia(upload_files);
    }
    const [file] = upload_files;
    const prepared = await this._prepareUploadMedia(file);
    if (!prepared)
      return [];
    const created = await this.editMedia(signageMedia({ video_length: videoLength(prepared.metadata) }), prepared.file, prepared.metadata);
    return created ? [created] : [];
  }
  /**
   * Upload several files through the bulk upload modal. Each created item is
   * added to the loaded media list, so the list is not fetched again: the
   * search index can lag the new records and would drop them.
   * @returns The media created
   */
  async bulkUploadMedia(files) {
    if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA"))
      return [];
    return this._openBulkUpload(await this._prepareBulkItems(files));
  }
  /** Prepare files for the bulk upload modal, leaving out those that fail */
  async _prepareBulkItems(files) {
    const prepared = await settleEach(files, (file) => this._prepareUploadMedia(file));
    return prepared.flatMap((result) => result.status === "fulfilled" && result.value ? [result.value] : []);
  }
  /**
   * Upload files that include documents: PDFs or PowerPoint files. Each
   * document opens the import modal in turn, to pick and set up its pages,
   * and the pages then upload in one bulk upload with the other files.
   * @returns The media created
   */
  async _uploadWithDocuments(files) {
    const other_items = this._prepareBulkItems(files.filter((file) => !isPagedFile(file)));
    const { importDocumentPages } = await import("./document-upload-4ESXMJPC.js");
    const document_import = await importDocumentPages(this._dialog, files.filter((file) => isPagedFile(file)), this._openDocument);
    try {
      return await this._openBulkUpload([...document_import.items, ...await other_items], { auto_start: true });
    } finally {
      await document_import.close();
    }
  }
  /**
   * Open the bulk upload modal for prepared items. With `auto_start`, the
   * upload starts as the modal opens.
   * @returns The media created, in the order of the items
   */
  async _openBulkUpload(items, { auto_start = false } = {}) {
    if (!items.length)
      return [];
    this._warnLargeMedia(items);
    const stored = /* @__PURE__ */ new Map();
    const created = /* @__PURE__ */ new Map();
    const data = {
      items,
      auto_start,
      onUpload: async (item, on_progress) => {
        const media_item = signageMedia({
          name: bulkItemName(item),
          tags: item.tags
        });
        const upload = stored.get(item);
        const media2 = upload ? (
          // A retry after the file is stored only creates the
          // record, so a document page does not render again
          await this._createStoredMedia(media_item, upload, item.media_type, item.metadata.is_landscape, false)
        ) : await this._addMedia(
          // A file made at upload time is let go once it is
          // stored
          await loadBulkItemFile(item),
          media_item,
          item.metadata,
          void 0,
          {
            on_progress,
            on_stored: (result) => stored.set(item, result),
            reload_tags: false
          }
        );
        created.set(item, media2);
        return media2;
      }
    };
    const { BulkMediaUploadModalComponent } = await import("./bulk-media-upload-modal.component-NOQRXARB.js");
    const ref = this._dialog.open(BulkMediaUploadModalComponent, {
      data,
      panelClass: "mobile-fullscreen"
    });
    await dialogClosed(ref);
    const media = items.flatMap((item) => created.get(item) ?? []);
    if (media.some((item) => item.tags?.length))
      this._media_tags.reload();
    return media;
  }
  async addMediaFromLink(url) {
    if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA"))
      return;
    const url_obj = new URL(url);
    const media = signageMedia({
      name: url_obj.hostname,
      media_uri: url,
      media_type: "webpage",
      orientation: "landscape"
    });
    await this.editMedia(media);
  }
  /**
   * Create a media item from an image the backend already stored, without
   * sending the bytes up a second time. The caller adds it to a playlist, so
   * a failure there leaves the created row in its hands to retry.
   */
  async addMediaFromUpload(upload_id, media_item = {}) {
    if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA")) {
      throw new Error(i18n("SIGNAGE_MANAGER.SVC_PERMISSION_DENIED"));
    }
    let thumbnail_id = "";
    try {
      const blob = await this._fetchUpload(upload_id);
      const file = new File([blob], `${media_item.name || "image"}.${blob.type.includes("png") ? "png" : "jpg"}`, { type: blob.type || "image/jpeg" });
      const thumbnail = await this._generateThumbnailImage(file);
      if (thumbnail) {
        thumbnail_id = await this._uploadThumbnailImage(thumbnail, media_item.name || "image");
      }
    } catch {
      notifyWarn(i18n("SIGNAGE_MANAGER.SVC_THUMBNAIL_FAILED"));
    }
    return this._createMedia(__spreadProps(__spreadValues({
      orientation: "landscape"
    }, media_item), {
      media_id: upload_id,
      media_uri: absoluteUploadUrl(upload_id),
      media_type: "image",
      thumbnail_id
    }));
  }
  /** Remove a media row when the generated upload could not be claimed. */
  async discardCreatedMedia(id) {
    await playlist_media_exports.destroy({ id }).then(orThrow);
    this._removeMediaFromList([id]);
  }
  /** Open the image generation modal, to create artwork or to change some. */
  async generateMediaWithImageGen(options = {}) {
    if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA"))
      return;
    if (!this._context.requirePermission(this._context.hasFeature(options.source_upload_id ? "ai-editing" : "ai-generation"), "SIGNAGE_MANAGER.SVC_IMAGE_GEN_DISABLED"))
      return;
    if (this._image_gen_modal_open)
      return;
    this._image_gen_modal_open = true;
    try {
      const { ImageGenModalComponent } = await import("./image-gen-modal.component-RWRRGBBH.js");
      const ref = this._dialog.open(ImageGenModalComponent, {
        data: options,
        panelClass: "fullscreen-dialog",
        autoFocus: false,
        ariaLabelledBy: "image-gen-modal-title"
      });
      const result = await dialogClosed(ref);
      if (result)
        this._context.changed();
      return result;
    } finally {
      this._image_gen_modal_open = false;
    }
  }
  async editMediaWithImageGen(media) {
    if (!media?.media_id)
      return;
    return this.generateMediaWithImageGen({
      source_upload_id: media.media_id,
      source_item_id: media.id,
      source_name: media.name,
      aspect_ratio: media.orientation === "portrait" ? "9:16" : "16:9"
    });
  }
  async addMediaFromPlugin(plugin) {
    if (plugin.plugin_type !== "plugin")
      return;
    if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA"))
      return;
    const media = signageMedia({
      name: "",
      media_uri: plugin.uri,
      media_type: "plugin",
      plugin_id: plugin.id,
      orientation: "landscape"
    });
    await this.editMedia(media, void 0, void 0, plugin);
  }
  /**
   * Open the edit modal for media, or for new media from a file or plugin.
   * A new file must come from `_prepareUploadMedia` with its metadata, as
   * it is not validated again.
   * @returns The media created, when the modal adds new media
   */
  async editMedia(media = signageMedia({}), file, prepared_file_metadata, plugin) {
    if (media.id) {
      if (!this._context.requirePermission(this._context.can_update(), "SIGNAGE_MANAGER.SVC_NO_UPDATE_MEDIA"))
        return;
    } else if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA"))
      return;
    const file_metadata = file ? prepared_file_metadata || await this._getMediaMetadata(file) : {
      is_landscape: media.orientation === "landscape",
      duration: 0,
      width: 0,
      height: 0
    };
    const load_plugin = media.plugin_id ? () => this._plugin_service.resolvePlugin(media.plugin_id) : void 0;
    const file_thumbnail = file ? this._generateThumbnail(file, 1280, 720).catch(() => "") : void 0;
    let created;
    const { MediaEditModalComponent } = await import("./media-edit-modal.component-YVJDLIU5.js");
    const ref = this._dialog.open(MediaEditModalComponent, {
      data: {
        media,
        file,
        file_metadata,
        file_thumbnail,
        group_id: this._context.api_group_id(),
        plugin,
        tag_options: this.media_tags(),
        loadPlugin: load_plugin,
        generateThumbnail: (f) => this._generateThumbnailImage(f),
        onAdd: (f, m, file_metadata2, thumbnail, fallback_thumbnail) => this._addMedia(f, m, file_metadata2, thumbnail, { thumbnail: file_thumbnail }, fallback_thumbnail).then((added) => created = added),
        onEdit: async (id, data) => {
          const updated_media = await this._editMedia(id, data);
          Object.assign(media, updated_media);
        },
        preview: (item) => this.previewMedia(item)
      }
    });
    await dialogClosed(ref);
    return created;
  }
  async _editMedia(id, data) {
    if (!this._context.requirePermission(this._context.can_update(), "SIGNAGE_MANAGER.SVC_NO_UPDATE_MEDIA"))
      return;
    const _a = data, { thumbnail_image } = _a, update = __objRest(_a, ["thumbnail_image"]);
    if (thumbnail_image) {
      const thumbnail_id = await this._uploadThumbnailImage(thumbnail_image, update.name);
      if (thumbnail_id)
        update.thumbnail_id = thumbnail_id;
    }
    const updated_media = decodeEntityNames(await playlist_media_exports.update({ id, body: update }).then(orThrow));
    this._media_list.update((items) => items.map((item) => item.id === id ? updated_media : item));
    this._syncFolderList([updated_media]);
    this._media_tags.reload();
    if (this._playlist_service.playlist_media_items().some((item) => item.id === id)) {
      this._playlist_service.reloadPlaylistMedia();
    }
    return updated_media;
  }
  /**
   * Add a media item, optionally to a playlist. Webpages and plugins without
   * a supplied thumbnail get a server screenshot. When the screenshot fails,
   * `fallback_thumbnail` can supply an image instead, such as the one a
   * plugin renders of itself.
   */
  async _addMedia(file, media_item, file_metadata, url_thumbnail, upload_options, fallback_thumbnail) {
    if (file) {
      return this.addMedia(file, media_item, file_metadata, upload_options);
    }
    let thumbnail_id = "";
    if (url_thumbnail) {
      thumbnail_id = await this._uploadThumbnailImage(url_thumbnail, media_item.name);
    } else if (media_item.media_type === "webpage" || media_item.media_type === "plugin") {
      thumbnail_id = await this._screenshotThumbnail(media_item.media_uri, media_item.name);
      const fallback = !thumbnail_id && fallback_thumbnail ? await fallback_thumbnail().catch(() => "") : "";
      if (fallback) {
        thumbnail_id = await this._uploadThumbnailImage(fallback, media_item.name);
      }
    }
    return this._createMedia(__spreadProps(__spreadValues({}, media_item), {
      thumbnail_id: thumbnail_id || void 0
    }));
  }
  /**
   * Upload a file and create its media record. A file passed with
   * `file_metadata` must come from `_prepareUploadMedia`, so it is not read
   * and validated a second time.
   */
  async addMedia(file, media_item = signageMedia({}), file_metadata, upload_options) {
    if (!this._context.requirePermission(this._context.can_create(), "SIGNAGE_MANAGER.SVC_NO_CREATE_MEDIA")) {
      throw new Error(i18n("SIGNAGE_MANAGER.SVC_PERMISSION_DENIED"));
    }
    const prepared = file_metadata ? {
      file,
      media_type: getVideoContainer(file) ? "video" : "image",
      metadata: file_metadata
    } : await this._prepareUploadMedia(file);
    if (!prepared) {
      throw new Error(i18n("SIGNAGE_MANAGER.SVC_SELECT_MEDIA_FILE"));
    }
    const { file: upload_file, media_type, metadata } = prepared;
    const { is_landscape } = metadata;
    const stored = await this._storeMediaUpload(upload_file, upload_options);
    upload_options?.on_stored?.(stored);
    return this._createStoredMedia(__spreadProps(__spreadValues({}, media_item), { name: media_item.name || upload_file.name }), stored, media_type, is_landscape, upload_options?.reload_tags);
  }
  /** Create the media record of a file and thumbnail that are stored */
  _createStoredMedia(media_item, { media_id, thumbnail_id }, media_type, is_landscape, reload_tags) {
    return this._createMedia(__spreadProps(__spreadValues({}, media_item), {
      media_id,
      media_uri: absoluteUploadUrl(media_id),
      media_type,
      orientation: is_landscape ? "landscape" : "portrait",
      thumbnail_id
    }), reload_tags);
  }
  /** Upload a media file and its generated thumbnail. */
  async _storeMediaUpload(file, upload_options) {
    const thumbnail_request = upload_options?.thumbnail ?? this._generateThumbnail(file, 1280, 720).catch(() => null);
    const media_id = await this._uploads.uploadFileToCompletion(
      file,
      false,
      // Signage manager does not offer file access permissions
      "none",
      upload_options?.on_progress
    );
    const thumbnail_image = await thumbnail_request;
    let thumbnail_id = "";
    if (thumbnail_image) {
      const name_parts = file.name.split(".");
      name_parts.pop();
      thumbnail_id = await this._uploadThumbnailImage(thumbnail_image, name_parts.join("."));
    }
    return { media_id, thumbnail_id };
  }
  /**
   * Normalise, validate and measure a picked file, once per upload. Null,
   * with an error shown, when the file cannot be used.
   */
  async _prepareUploadMedia(file) {
    if (!file) {
      notifyError(i18n("SIGNAGE_MANAGER.SVC_SELECT_MEDIA_FILE"));
      return null;
    }
    try {
      const normalized_file = await this._normalizeImageUpload(file);
      const validation = await validateSignageMediaFile(normalized_file, this._mediaValidationOptions());
      if (!validation.valid) {
        notifyError(validation.error);
        return null;
      }
      const metadata = await this._getMediaMetadata(normalized_file);
      return {
        file: normalized_file,
        media_type: validation.media_type,
        metadata
      };
    } catch {
      notifyError(i18n("SIGNAGE_MANAGER.SVC_ERR_READ_MEDIA", {
        name: file.name
      }));
      return null;
    }
  }
  async _normalizeImageUpload(file) {
    const is_heif = isHeifFile(file);
    if (!is_heif && (isSupportedImageFile(file) || getVideoContainer(file) || !isImageSourceFile(file))) {
      return file;
    }
    try {
      const converted_file = is_heif ? await convertHeifImage(file) : await convertImageToWebp(file);
      notifyInfo(i18n("SIGNAGE_MANAGER.SVC_CONVERTED_MEDIA", {
        from: file.name,
        to: converted_file.name
      }));
      return converted_file;
    } catch (error) {
      if (is_heif)
        throw error;
      return file;
    }
  }
  /**
   * Take deleted media out of the playlists that held it. The media is
   * already gone, so a failure here only warns.
   */
  async _removeDeletedMediaFromPlaylists(media_ids, playlist_ids) {
    try {
      await this._playlist_service.removeMediaFromPlaylists(media_ids, playlist_ids);
    } catch {
      notifyWarn(i18n("SIGNAGE_MANAGER.SVC_MEDIA_PLAYLISTS_NOT_UPDATED"));
    }
  }
  async removeMedia(item) {
    if (!item?.id)
      return false;
    return this._removeMediaItems([item], i18n("SIGNAGE_MANAGER.SVC_DELETE_NAMED_PLAIN", { name: item.name }));
  }
  async removeMediaItems(items) {
    const media_items = items.filter((item) => !!item?.id);
    if (!media_items.length)
      return false;
    return this._removeMediaItems(media_items, i18n("SIGNAGE_MANAGER.SVC_DELETE_SELECTED_MEDIA", { count: media_items.length }, media_items.length));
  }
  /**
   * Delete media after the user confirms, and take it out of the
   * playlists that held it.
   * @param content Text of the confirm modal, before the playlist usage
   * @returns Whether every item was deleted
   */
  async _removeMediaItems(media_items, content) {
    if (!this._context.requirePermission(this._context.can_delete(), "SIGNAGE_MANAGER.SVC_NO_DELETE_MEDIA"))
      return false;
    const media_ids = media_items.map((item) => item.id);
    const playlists = await this._playlistsUsingMedia(media_ids);
    const removed = await confirmThenRun(this._dialog, {
      title: i18n("SIGNAGE_MANAGER.SVC_REMOVE_MEDIA_TITLE"),
      content: this._withMediaUsage(content, playlists, media_items.length),
      icon: { content: "delete" }
    }, {
      loading_key: "SIGNAGE_MANAGER.SVC_MEDIA_REMOVING",
      error_key: "SIGNAGE_MANAGER.SVC_ERR_REMOVE_MEDIA",
      action: async () => {
        const results = await settleEach(media_ids, (id) => playlist_media_exports.destroy(__spreadValues({
          id
        }, this._context.groupQueryParams({}))).then(orThrow));
        const removed_ids = media_ids.filter((_, index) => results[index].status === "fulfilled");
        if (removed_ids.length) {
          this._removeMediaFromList(removed_ids);
          await this._removeDeletedMediaFromPlaylists(removed_ids, playlists.map(({ id }) => id));
        }
        if (removed_ids.length < media_ids.length) {
          throw new Error("Some media was not deleted");
        }
      }
    });
    if (!removed)
      return false;
    notifySuccess(i18n("SIGNAGE_MANAGER.SVC_MEDIA_REMOVED"));
    return true;
  }
  async shareMediaItems(items) {
    const media_ids = items.map((item) => item.id).filter(Boolean);
    if (!media_ids.length)
      return false;
    return this._context.shareItems("media", media_ids);
  }
  async addMediaTags(items) {
    const media_items = items.filter((item) => !!item?.id);
    if (!media_items.length)
      return false;
    if (!this._context.requirePermission(this._context.can_update(), "SIGNAGE_MANAGER.SVC_NO_UPDATE_MEDIA"))
      return false;
    const { MediaTagsModalComponent } = await import("./media-tags-modal.component-EPW63GVR.js");
    const ref = this._dialog.open(MediaTagsModalComponent, {
      data: { tags: this.media_tags() },
      width: "min(28rem, calc(100vw - 2rem))"
    });
    const tags = await dialogClosed(ref);
    if (!tags?.length)
      return false;
    const changes = media_items.map((item) => ({
      id: item.id,
      tags: [.../* @__PURE__ */ new Set([...item.tags || [], ...tags])]
    }));
    const results = await settleEach(changes, ({ id, tags: tags2 }) => playlist_media_exports.update({ id, body: { tags: tags2 } }).then(orThrow));
    const saved = new Map(changes.filter((_, index) => results[index].status === "fulfilled").map(({ id, tags: tags2 }) => [id, tags2]));
    if (saved.size) {
      const withTags = (item) => saved.has(item.id) ? __spreadProps(__spreadValues({}, item), { tags: saved.get(item.id) }) : item;
      this._media_list.update((items2) => items2.map(withTags));
      this._syncFolderList(media_items.filter(({ id }) => saved.has(id)).map(withTags));
      this._media_tags.reload();
    }
    const failed = media_items.length - saved.size;
    if (failed) {
      notifyError(i18n("SIGNAGE_MANAGER.SVC_ERR_MEDIA_TAGS", { count: failed }, failed));
      return false;
    }
    notifySuccess(i18n("SIGNAGE_MANAGER.MEDIA_SAVE_SUCCESS"));
    return true;
  }
  async renameMediaTag(tag, count) {
    const scope = this._context.contentQueryParams({});
    const result = await this._openMediaTagModal({
      action: "rename",
      tag,
      count,
      can_delete_media: false
    });
    if (result?.action !== "rename")
      return false;
    return this._saveMediaTagChange(() => playlist_media_exports.renameTag(__spreadValues({
      current_tag: tag,
      new_tag: result.new_tag
    }, scope)).then(orThrow), "SIGNAGE_MANAGER.SVC_MEDIA_TAG_RENAMED");
  }
  async removeMediaTag(tag, count) {
    const scope = this._context.contentQueryParams({});
    const can_delete_media = this._context.can_delete_tagged_media();
    const result = await this._openMediaTagModal(__spreadValues({
      action: "remove",
      tag,
      count,
      can_delete_media
    }, scope.include_child_data ? { include_child_data: true } : {}));
    if (result?.action !== "remove")
      return false;
    if (result.remove_media && !this._context.requirePermission(can_delete_media, "SIGNAGE_MANAGER.SVC_NO_DELETE_MEDIA"))
      return false;
    return this._saveMediaTagChange(() => playlist_media_exports.removeTag(__spreadValues(__spreadValues({
      tag
    }, result.remove_media ? { remove_media: true } : {}), scope)).then(orThrow), "SIGNAGE_MANAGER.SVC_MEDIA_TAG_REMOVED");
  }
  /**
   * Ask how to change a media tag. Warns and gives undefined when the user
   * cannot change tags.
   */
  async _openMediaTagModal(data) {
    if (!data.tag)
      return void 0;
    if (!this._context.requirePermission(this._context.can_update_media_tags(), "SIGNAGE_MANAGER.SVC_NO_UPDATE_MEDIA"))
      return void 0;
    const { MediaTagModalComponent } = await import("./media-tag-modal.component-GSFS5R65.js");
    const ref = this._dialog.open(MediaTagModalComponent, {
      data,
      width: "min(28rem, calc(100vw - 2rem))"
    });
    return dialogClosed(ref);
  }
  /**
   * Save a media tag change and reload the lists. Shows the error of the
   * request when it fails.
   * @returns Whether the change was saved
   */
  async _saveMediaTagChange(request, success_key) {
    try {
      await request();
    } catch (error) {
      notifyError(i18n("SIGNAGE_MANAGER.SVC_MEDIA_TAG_ERROR", {
        error: await responseErrorMessage(error) || String(error)
      }));
      return false;
    }
    this._context.changed();
    notifySuccess(i18n(success_key));
    return true;
  }
  async openPlaylistSelectModal(media_id) {
    const { PlaylistSelectModalComponent } = await import("./playlist-select-modal.component-IBWKWJZS.js");
    const ref = this._dialog.open(PlaylistSelectModalComponent, {
      panelClass: "mobile-fullscreen"
    });
    const playlist_id = await dialogClosed(ref);
    if (!playlist_id)
      return;
    await this._playlist_service.addMediaToPlaylist(playlist_id, media_id, this._loadedMedia().find(({ id }) => id === media_id));
  }
  async openBulkPlaylistSelectModal(media_ids) {
    const { PlaylistSelectModalComponent } = await import("./playlist-select-modal.component-IBWKWJZS.js");
    const ref = this._dialog.open(PlaylistSelectModalComponent, {
      panelClass: "mobile-fullscreen"
    });
    const playlist_id = await dialogClosed(ref);
    if (!playlist_id)
      return false;
    return this._playlist_service.addMediaItemsToPlaylist(playlist_id, media_ids, this._loadedMedia().filter(({ id }) => media_ids.includes(id)));
  }
  /** Media in the library list and the open tag folder */
  _loadedMedia() {
    return [...this._media_list.items(), ...this._folder_list.items()];
  }
  _uploadThumbnailImage(data_url, name) {
    const file_name = `thumb+${(name || "media").replace(/[^a-zA-Z0-9_-]/g, "_")}.jpg`;
    return this._uploads.uploadFileToCompletion(dataURLtoFile(data_url, file_name)).catch(() => {
      notifyWarn(i18n("SIGNAGE_MANAGER.SVC_THUMBNAIL_UPLOAD_FAILED"));
      return "";
    });
  }
  /** Read an upload, with the auth the uploads route needs */
  async _fetchUpload(upload_id) {
    const source = await loadAuthenticatedImage(absoluteUploadUrl(upload_id), "/api/engine/v2/uploads");
    return (await fetch(source)).blob();
  }
  /**
   * Make a thumbnail for a webpage or plugin from a server side screenshot
   * of its URL. The full size screenshot is only the source of the
   * thumbnail, so it is deleted again after use. Returns the thumbnail
   * upload ID, or an empty string when the page cannot be captured. The
   * server only renders https pages.
   */
  async _screenshotThumbnail(url, name) {
    const page = screenshotPageURL(url);
    if (!page)
      return "";
    let screenshot_id = "";
    try {
      const upload = await uploads_exports.screenshot({
        body: {
          url: page,
          width: 1920,
          height: 1080,
          format: "jpeg"
        }
      }).then(orThrow);
      screenshot_id = `${upload?.id || ""}`;
      if (!screenshot_id)
        return "";
      const blob = await this._fetchUpload(screenshot_id);
      const thumbnail = await this._generateThumbnail(new File([blob], "screenshot.jpg", {
        type: blob.type || "image/jpeg"
      }), 1280, 720);
      if (!thumbnail)
        return "";
      return await this._uploadThumbnailImage(thumbnail, name);
    } catch {
      return "";
    } finally {
      if (screenshot_id) {
        removeSignageUpload(screenshot_id).catch(() => void 0);
      }
    }
  }
  /**
   * Scale an image the user picked down to a thumbnail data URL. Webpages
   * and plugins have no file to capture a frame from, so the user can
   * supply an image instead of the automatic screenshot.
   */
  async _generateThumbnailImage(file) {
    if (!file || !isImageSourceFile(file)) {
      notifyError(i18n("SIGNAGE_MANAGER.SVC_THUMBNAIL_NOT_IMAGE"));
      return "";
    }
    const thumbnail = await this._normalizeImageUpload(file).then((image) => this._generateThumbnail(image, 1280, 720)).catch(() => "");
    if (!thumbnail) {
      notifyError(i18n("SIGNAGE_MANAGER.SVC_THUMBNAIL_FAILED"));
    }
    return thumbnail;
  }
  _mediaValidationOptions() {
    return {
      allow_extended_video_codecs: !!this._settings.get("app.media_allow_extended_video_codecs")
    };
  }
  static {
    this.\u0275fac = function SignageMediaService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SignageMediaService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SignageMediaService, factory: _SignageMediaService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignageMediaService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  MEDIA_SORTS,
  MEDIA_TYPE_FILTERS,
  MEDIA_EXPIRY_FILTERS,
  DEFAULT_MEDIA_VIEW,
  clampMasonryAspectRatio,
  masonryAspectRatio,
  masonryColumns,
  SignageMediaService
};
//# debugId=9bdcf28e-5542-5911-9745-58508a53e6a8
//# sourceMappingURL=chunk-4VH625J2.js.map
