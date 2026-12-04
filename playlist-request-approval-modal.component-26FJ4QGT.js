import {
  PlaylistApprovalPreviewComponent,
  loadPlaylistApprovalVersions
} from "./chunk-ZKJZKKX2.js";
import {
  SelectComponent
} from "./chunk-B2Z3ZGXB.js";
import {
  OptionComponent
} from "./chunk-2STEBBTZ.js";
import {
  SignagePlaylistService
} from "./chunk-AVMMIVGK.js";
import "./chunk-P2C265GO.js";
import {
  MediaPreviewService
} from "./chunk-Q7KKSIBS.js";
import "./chunk-NIUTH2AQ.js";
import "./chunk-G2S6DCPW.js";
import "./chunk-ECUVCX3O.js";
import {
  playlistMediaItems
} from "./chunk-QCT33JOS.js";
import "./chunk-Q66IVK73.js";
import {
  FormFieldComponent
} from "./chunk-3SGH3FY2.js";
import "./chunk-FXZWOY7O.js";
import "./chunk-DY6VH7BY.js";
import "./chunk-2MVLRGJZ.js";
import {
  SignageContextService
} from "./chunk-T4ZSWRRR.js";
import "./chunk-6ADDA35V.js";
import "./chunk-QIVTNG6H.js";
import "./chunk-ZITSXVLV.js";
import "./chunk-5U43KFZC.js";
import "./chunk-V7WV6L5Q.js";
import "./chunk-GTFL6VP5.js";
import {
  AnnounceDirective
} from "./chunk-MUE6TP4I.js";
import {
  SpinnerComponent
} from "./chunk-YQO64FY5.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-45ZLNGQB.js";
import {
  TranslatePipe
} from "./chunk-R4OF5N5D.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-BI5DQZ6H.js";
import "./chunk-GPAU5KPE.js";
import "./chunk-MFZODCF3.js";
import "./chunk-IFYNPNJK.js";
import "./chunk-3DR3G2UD.js";
import "./chunk-VXSE7T3N.js";
import "./chunk-Z4Q54TWZ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-RQXZIDM6.js";
import "./chunk-YPJADMQA.js";
import {
  i18n
} from "./chunk-3X6WSOPK.js";
import {
  IconComponent
} from "./chunk-E3VFKPL4.js";
import {
  notifyError
} from "./chunk-K32YRTJR.js";
import "./chunk-YRZDBVH7.js";
import "./chunk-CLJ7BHKV.js";
import {
  CommonModule,
  Component,
  NgClass,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AJK4Y3T6.js";
import "./chunk-QQY67O5D.js";

// apps/signage-manager/src/app/shared/playlist-request-approval-modal.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function PlaylistRequestApprovalModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "SIGNAGE_MANAGER.CLOSE_REQUEST_APPROVAL"));
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_1_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275property("value", item_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.name || item_r4.id, " ");
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 6);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 5);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "label", 12);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "app-form-field", 13)(11, "app-select", 14);
    \u0275\u0275twoWayListener("ngModelChange", function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_1_Template_app_select_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.selected_approver_id, $event) || (ctx_r2.selected_approver_id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(12, "app-option", 15);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(15, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_1_For_16_Template, 2, 2, "app-option", 16, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div")(18, "label", 17);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "app-form-field", 13)(22, "textarea", 18);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_1_Template_textarea_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.message, $event) || (ctx_r2.message = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 8, "SIGNAGE_MANAGER.PLAYLIST_LABEL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.data.playlist.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 10, "SIGNAGE_MANAGER.APPROVER"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.selected_approver_id);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 12, "SIGNAGE_MANAGER.ANYONE"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.data.approvers);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 14, "SIGNAGE_MANAGER.MESSAGE"));
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(23, 16, "SIGNAGE_MANAGER.APPROVERS_NOTE_PLACEHOLDER"));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.message);
    \u0275\u0275control();
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "icon", 21);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "SIGNAGE_MANAGER.PLAYLIST_VERSIONS_LOAD_ERROR"), " ");
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "playlist-approval-preview", 23);
    \u0275\u0275listener("preview", function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_12_Conditional_1_Template_playlist_approval_preview_preview_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.previewItem($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("versions", ctx_r2.playlist_versions())("media", ctx_r2.playlist_media());
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_12_Conditional_0_Template, 6, 3, "div", 19)(1, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_12_Conditional_1_Template, 1, 2, "playlist-approval-preview", 20);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.versions_error() ? 0 : 1);
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.CANCEL"), " ");
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.undoChanges());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r2.has_previous_version());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "SIGNAGE_MANAGER.UNDO_CHANGES"), " ");
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.submit());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "SIGNAGE_MANAGER.REQUEST_APPROVAL"), " ");
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_1_Template, 24, 18);
    \u0275\u0275elementStart(2, "button", 4);
    \u0275\u0275listener("click", function PlaylistRequestApprovalModalComponent_Conditional_5_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.togglePreview());
    });
    \u0275\u0275elementStart(3, "div")(4, "div", 5);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 6);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "icon", 7);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(12, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_12_Template, 2, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "footer", 8);
    \u0275\u0275conditionalCreate(14, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_14_Template, 3, 3, "button", 9);
    \u0275\u0275conditionalCreate(15, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_15_Template, 3, 4, "button", 10);
    \u0275\u0275conditionalCreate(16, PlaylistRequestApprovalModalComponent_Conditional_5_Conditional_16_Template, 3, 3, "button", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.show_preview() ? "w-[50rem]" : "w-[28rem]");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.show_preview() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-base-200", ctx_r2.show_preview());
    \u0275\u0275attribute("aria-pressed", ctx_r2.show_preview());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 12, "SIGNAGE_MANAGER.PREVIEW_CHANGES"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 14, "SIGNAGE_MANAGER.PREVIEW_CHANGES_HINT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.show_preview() ? "visibility_off" : "visibility");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.show_preview() ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.show_preview() ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.show_preview() && ctx_r2.can_update() && !ctx_r2.versions_error() ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.show_preview() ? 16 : -1);
  }
}
function PlaylistRequestApprovalModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 26);
    \u0275\u0275element(2, "app-spinner", 27);
    \u0275\u0275elementStart(3, "p", 28);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.loading());
  }
}
var PlaylistRequestApprovalModalComponent = class _PlaylistRequestApprovalModalComponent {
  constructor() {
    this._context = inject(SignageContextService);
    this._media_preview = inject(MediaPreviewService);
    this._playlist_service = inject(SignagePlaylistService);
    this.data = inject(DIALOG_DATA);
    this._dialog_ref = inject(DialogRef);
    this.selected_approver_id = signal(
      this.data.selected_approver_id || "",
      ...ngDevMode ? [{ debugName: "selected_approver_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.message = signal(
      "",
      ...ngDevMode ? [{ debugName: "message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_preview = signal(
      false,
      ...ngDevMode ? [{ debugName: "show_preview" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      "",
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.has_previous_version = signal(
      false,
      ...ngDevMode ? [{ debugName: "has_previous_version" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.versions_error = signal(
      false,
      ...ngDevMode ? [{ debugName: "versions_error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_update = this._context.can_update;
    this.playlist_versions = signal(
      [],
      ...ngDevMode ? [{ debugName: "playlist_versions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.playlist_media = () => this.playlist_versions().map((playlist) => playlistMediaItems(playlist));
  }
  togglePreview() {
    const show_preview = !this.show_preview();
    this.show_preview.set(show_preview);
    if (show_preview)
      void this._loadPlaylistVersions();
  }
  async _loadPlaylistVersions() {
    if (this.playlist_versions().length)
      return this.playlist_versions();
    const playlist_id = this.data?.playlist?.id || "";
    if (!playlist_id)
      return [];
    this.loading.set(i18n("SIGNAGE_MANAGER.LOADING_VERSIONS"));
    this.versions_error.set(false);
    try {
      const versions = await loadPlaylistApprovalVersions(playlist_id);
      this.playlist_versions.set(versions);
      this.has_previous_version.set(versions.length > 1);
      return versions;
    } catch {
      this.versions_error.set(true);
      notifyError(i18n("SIGNAGE_MANAGER.PLAYLIST_VERSIONS_LOAD_ERROR"));
      return [];
    } finally {
      this.loading.set("");
    }
  }
  submit() {
    this._dialog_ref.close({
      approver_id: this.selected_approver_id(),
      message: this.message().trim()
    });
  }
  /** Restore the last approved version. The service asks the user to confirm. */
  async undoChanges() {
    const [, previous_version] = await this._loadPlaylistVersions();
    if (!previous_version)
      return;
    const undone = await this._playlist_service.undoPlaylistChanges(this.data.playlist, previous_version);
    if (undone)
      this._dialog_ref.close();
  }
  previewItem(item) {
    this._media_preview.previewMedia(item);
  }
  static {
    this.\u0275fac = function PlaylistRequestApprovalModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PlaylistRequestApprovalModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaylistRequestApprovalModalComponent, selectors: [["playlist-request-approval-modal"]], decls: 7, vars: 5, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "w-[calc(100%-1rem)]", "rounded-sm", "border-none", "p-2"], ["appDialogTitle", "", 1, "px-2", "text-xl", "font-medium"], ["icon", "", "type", "button", "ripple", "", "appDialogClose", ""], [1, "flex", "max-h-[70vh]", "max-w-[calc(100vw-2rem)]", "flex-col", "gap-4", "overflow-auto", "px-4", "pt-2", "pb-4", "max-md:w-auto", "max-md:flex-1", 3, "ngClass"], ["type", "button", "ripple", "", 1, "border-base-300", "bg-base-100", "flex", "w-full", "items-center", "justify-between", "rounded-sm", "border", "p-2", "text-left", 3, "click"], [1, "font-medium"], [1, "text-base-content/70", "text-sm"], [1, "px-2", "text-2xl"], [1, "border-base-300", "bg-base-100", "sticky", "bottom-0", "flex", "justify-end", "gap-2", "border-t", "p-4"], ["btn", "", "type", "button", "ripple", "", "appDialogClose", "", 1, "inverse", "w-36"], ["btn", "", "type", "button", "ripple", "", 1, "inverse", "w-40", 3, "disabled"], ["btn", "", "type", "button", "ripple", "", 1, "w-44"], ["id", "approval-approver-label", "for", "approval-approver"], [1, "no-subscript", "w-full"], ["id", "approval-approver", "aria-labelledby", "approval-approver-label", "name", "approval-approver", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], ["for", "message"], ["id", "message", "name", "message", 1, "min-h-28", "resize-y", 3, "ngModelChange", "placeholder", "ngModel"], ["role", "alert", 1, "text-base-content/70", "flex", "flex-col", "items-center", "justify-center", "space-y-2", "p-8"], [3, "versions", "media"], [1, "text-error", "text-4xl"], [1, "text-sm"], [3, "preview", "versions", "media"], ["btn", "", "type", "button", "ripple", "", 1, "inverse", "w-40", 3, "click", "disabled"], ["btn", "", "type", "button", "ripple", "", 1, "w-44", 3, "click"], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-4", "px-32", "py-16"], ["diameter", "32", "aria-hidden", "true"], ["announce", ""]], template: function PlaylistRequestApprovalModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, PlaylistRequestApprovalModalComponent_Conditional_4_Template, 4, 3, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, PlaylistRequestApprovalModalComponent_Conditional_5_Template, 17, 16)(6, PlaylistRequestApprovalModalComponent_Conditional_6_Template, 5, 1, "div");
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "SIGNAGE_MANAGER.REQUEST_APPROVAL"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.loading() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() ? 5 : 6);
      }
    }, dependencies: [
      AnnounceDirective,
      CommonModule,
      NgClass,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      DialogCloseDirective,
      DialogTitleDirective,
      FormFieldComponent,
      SpinnerComponent,
      SelectComponent,
      OptionComponent,
      IconComponent,
      PlaylistApprovalPreviewComponent,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlaylistRequestApprovalModalComponent, [{
    type: Component,
    args: [{
      selector: "playlist-request-approval-modal",
      template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 appDialogTitle class="px-2 text-xl font-medium">
                {{ 'SIGNAGE_MANAGER.REQUEST_APPROVAL' | translate }}
            </h2>
            @if (!loading()) {
                <button
                    icon
                    type="button"
                    ripple
                    appDialogClose
                    [attr.aria-label]="
                        'SIGNAGE_MANAGER.CLOSE_REQUEST_APPROVAL' | translate
                    "
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <div
                class="flex max-h-[70vh] max-w-[calc(100vw-2rem)] flex-col gap-4 overflow-auto px-4 pt-2 pb-4 max-md:w-auto max-md:flex-1"
                [ngClass]="show_preview() ? 'w-[50rem]' : 'w-[28rem]'"
            >
                @if (!show_preview()) {
                    <div>
                        <div class="text-base-content/70 text-sm">
                            {{ 'SIGNAGE_MANAGER.PLAYLIST_LABEL' | translate }}
                        </div>
                        <div class="font-medium">{{ data.playlist.name }}</div>
                    </div>
                    <div>
                        <label
                            id="approval-approver-label"
                            for="approval-approver"
                            >{{ 'SIGNAGE_MANAGER.APPROVER' | translate }}</label
                        >
                        <app-form-field class="no-subscript w-full">
                            <app-select
                                id="approval-approver"
                                aria-labelledby="approval-approver-label"
                                name="approval-approver"
                                [(ngModel)]="selected_approver_id"
                            >
                                <app-option value="">{{
                                    'SIGNAGE_MANAGER.ANYONE' | translate
                                }}</app-option>
                                @for (item of data.approvers; track item.id) {
                                    <app-option [value]="item.id">
                                        {{ item.name || item.id }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                    <div>
                        <label for="message">{{
                            'SIGNAGE_MANAGER.MESSAGE' | translate
                        }}</label>
                        <app-form-field class="no-subscript w-full">
                            <textarea
                                id="message"
                                name="message"
                                class="min-h-28 resize-y"
                                [placeholder]="
                                    'SIGNAGE_MANAGER.APPROVERS_NOTE_PLACEHOLDER'
                                        | translate
                                "
                                [(ngModel)]="message"
                            ></textarea>
                        </app-form-field>
                    </div>
                }
                <button
                    type="button"
                    ripple
                    class="border-base-300 bg-base-100 flex w-full items-center justify-between rounded-sm border p-2 text-left"
                    [class.bg-base-200]="show_preview()"
                    [attr.aria-pressed]="show_preview()"
                    (click)="togglePreview()"
                >
                    <div>
                        <div class="font-medium">
                            {{ 'SIGNAGE_MANAGER.PREVIEW_CHANGES' | translate }}
                        </div>
                        <div class="text-base-content/70 text-sm">
                            {{
                                'SIGNAGE_MANAGER.PREVIEW_CHANGES_HINT'
                                    | translate
                            }}
                        </div>
                    </div>
                    <icon class="px-2 text-2xl">{{
                        show_preview() ? 'visibility_off' : 'visibility'
                    }}</icon>
                </button>
                @if (show_preview()) {
                    @if (versions_error()) {
                        <div
                            class="text-base-content/70 flex flex-col items-center justify-center space-y-2 p-8"
                            role="alert"
                        >
                            <icon class="text-error text-4xl">error</icon>
                            <p class="text-sm">
                                {{
                                    'SIGNAGE_MANAGER.PLAYLIST_VERSIONS_LOAD_ERROR'
                                        | translate
                                }}
                            </p>
                        </div>
                    } @else {
                        <playlist-approval-preview
                            [versions]="playlist_versions()"
                            [media]="playlist_media()"
                            (preview)="previewItem($event)"
                        />
                    }
                }
            </div>
            <footer
                class="border-base-300 bg-base-100 sticky bottom-0 flex justify-end gap-2 border-t p-4"
            >
                @if (!show_preview()) {
                    <button
                        btn
                        type="button"
                        ripple
                        class="inverse w-36"
                        appDialogClose
                    >
                        {{ 'COMMON.CANCEL' | translate }}
                    </button>
                }
                @if (show_preview() && can_update() && !versions_error()) {
                    <button
                        btn
                        type="button"
                        ripple
                        class="inverse w-40"
                        [disabled]="!has_previous_version()"
                        (click)="undoChanges()"
                    >
                        {{ 'SIGNAGE_MANAGER.UNDO_CHANGES' | translate }}
                    </button>
                }
                @if (!show_preview()) {
                    <button
                        btn
                        type="button"
                        ripple
                        class="w-44"
                        (click)="submit()"
                    >
                        {{ 'SIGNAGE_MANAGER.REQUEST_APPROVAL' | translate }}
                    </button>
                }
            </footer>
        } @else {
            <div>
                <div
                    class="flex flex-col items-center justify-center space-y-4 px-32 py-16"
                >
                    <app-spinner diameter="32" aria-hidden="true" />
                    <p announce>{{ loading() }}</p>
                </div>
            </div>
        }
    `,
      imports: [
        AnnounceDirective,
        CommonModule,
        FormsModule,
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        SpinnerComponent,
        SelectComponent,
        OptionComponent,
        IconComponent,
        PlaylistApprovalPreviewComponent,
        TranslatePipe
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaylistRequestApprovalModalComponent, { className: "PlaylistRequestApprovalModalComponent", filePath: "apps/signage-manager/src/app/shared/playlist-request-approval-modal.component.ts", lineNumber: 228 });
})();
export {
  PlaylistRequestApprovalModalComponent
};
//# debugId=c1989b03-b209-5be6-a97c-1b1e711db151
//# sourceMappingURL=playlist-request-approval-modal.component-26FJ4QGT.js.map
