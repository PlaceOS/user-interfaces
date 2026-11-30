import {
  SignagePluginService
} from "./chunk-GAQGLNS6.js";
import {
  SignageContextService
} from "./chunk-PESRDSTQ.js";
import {
  Dialog
} from "./chunk-BI5DQZ6H.js";
import {
  loadLazyChunk
} from "./chunk-AD5LIN4Z.js";
import {
  Injectable,
  Injector,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-AJK4Y3T6.js";

// apps/signage-manager/src/app/media/media-preview.service.ts
var MediaPreviewService = class _MediaPreviewService {
  constructor() {
    this._dialog = inject(Dialog);
    this._context = inject(SignageContextService);
    this._injector = inject(Injector);
  }
  async previewMedia(item) {
    const plugin = item.media_type === "plugin" && item.plugin_id ? await this._injector.get(SignagePluginService).resolvePlugin(item.plugin_id) : void 0;
    const chunk = await loadLazyChunk(() => import("./media-preview-modal.component-IE76GPIY.js"));
    if (!chunk)
      return;
    this._dialog.open(chunk.MediaPreviewModalComponent, {
      data: {
        media: item,
        plugin,
        group_id: this._context.api_group_id()
      },
      panelClass: "fullscreen-dialog"
    });
  }
  static {
    this.\u0275fac = function MediaPreviewService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MediaPreviewService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MediaPreviewService, factory: _MediaPreviewService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MediaPreviewService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  MediaPreviewService
};
//# debugId=2f37523d-b3cc-50b7-a2a7-91757dedd4ab
//# sourceMappingURL=chunk-VL5U46B5.js.map
