import {
  outputFromObservable
} from "./chunk-C4QPOJSI.js";
import {
  CustomTooltipComponent
} from "./chunk-F24SXBBF.js";
import {
  TranslatePipe
} from "./chunk-BWI54VB4.js";
import {
  IconComponent
} from "./chunk-SLQ3T2H6.js";
import {
  CommonModule,
  Component,
  ElementRef,
  Input,
  NgTemplateOutlet,
  Observable,
  Output,
  Subject,
  TemplateRef,
  ViewChild,
  ViewChildren,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  model,
  output,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵpureFunction7,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuerySignal
} from "./chunk-BKC3Q4R6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// libs/components/src/lib/load-error.component.ts
var LoadErrorComponent = class _LoadErrorComponent {
  constructor() {
    this.retry = output();
  }
  static {
    this.\u0275fac = function LoadErrorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LoadErrorComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoadErrorComponent, selectors: [["load-error"]], outputs: { retry: "retry" }, decls: 9, vars: 6, consts: [["role", "alert", 1, "flex", "flex-col", "items-center", "justify-center", "gap-2", "p-8", "text-center"], [1, "text-error", "text-3xl"], ["btn", "", "ripple", "", "type", "button", 1, "inverse", 3, "click"]], template: function LoadErrorComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "icon", 1);
        \u0275\u0275text(2, "error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4);
        \u0275\u0275pipe(5, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "button", 2);
        \u0275\u0275listener("click", function LoadErrorComponent_Template_button_click_6_listener() {
          return ctx.retry.emit();
        });
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "translate");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "COMMON.LOAD_ERROR"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "COMMON.RETRY"), " ");
      }
    }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoadErrorComponent, [{
    type: Component,
    args: [{
      selector: "load-error",
      template: `
        <div
            role="alert"
            class="flex flex-col items-center justify-center gap-2 p-8 text-center"
        >
            <icon class="text-error text-3xl">error</icon>
            <p>{{ 'COMMON.LOAD_ERROR' | translate }}</p>
            <!-- type="button": inside a form the default submits it -->
            <button
                btn
                ripple
                type="button"
                class="inverse"
                (click)="retry.emit()"
            >
                {{ 'COMMON.RETRY' | translate }}
            </button>
        </div>
    `,
      imports: [IconComponent, TranslatePipe]
    }]
  }], null, { retry: [{ type: Output, args: ["retry"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoadErrorComponent, { className: "LoadErrorComponent", filePath: "libs/components/src/lib/load-error.component.ts", lineNumber: 34 });
})();

// libs/components/src/lib/table-list.component.ts
var _c0 = (a0) => ({ count: a0 });
function TableListComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6)(1, "span", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const \u0275$index_1_r3 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext();
    const shown_r5 = ctx_r3.wrap() || $index_r2 < ctx_r3.visible();
    \u0275\u0275styleProp("--%NS%chip", "var(--info)");
    \u0275\u0275classProp("shrink-0", !(\u0275$index_1_r3 === 0 && ctx_r3.visible() === 1))("invisible", !shown_r5)("absolute", !shown_r5);
    \u0275\u0275attribute("title", \u0275$index_1_r3 === 0 && ctx_r3.visible() === 1 ? item_r1 : null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1);
  }
}
function TableListComponent_ng_template_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 11)(1, "span", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275styleProp("--%NS%chip", "var(--info)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6);
  }
}
function TableListComponent_ng_template_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "COMMON.HIDDEN_ITEMS", \u0275\u0275pureFunction1(4, _c0, ctx_r3.tooltip_rest())), " ");
  }
}
function TableListComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 8);
    \u0275\u0275repeaterCreate(1, TableListComponent_ng_template_10_For_2_Template, 3, 3, "li", 9, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275conditionalCreate(3, TableListComponent_ng_template_10_Conditional_3_Template, 3, 6, "li", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.hidden_items());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.tooltip_rest() ? 3 : -1);
  }
}
var MAX_ITEMS = 50;
function sameItems(a, b) {
  return a === b || a.length === b.length && a.every((_, i) => _ === b[i]);
}
function fitItems(widths, more, gap, space, rest = 0) {
  const total = widths.reduce((sum, w, i) => sum + w + (i ? gap : 0), 0);
  if (!rest && total <= space)
    return widths.length;
  let used = more;
  for (let i = 0; i < widths.length; i++) {
    used += widths[i] + gap;
    if (used > space)
      return Math.max(1, i);
  }
  return Math.max(1, widths.length);
}
var TableListComponent = class _TableListComponent {
  constructor() {
    this.items = input(
      [],
      ...ngDevMode ? [{ debugName: "items" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wrap = input(
      false,
      ...ngDevMode ? [{ debugName: "wrap" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._element = inject(ElementRef);
    this._space = signal(
      0,
      ...ngDevMode ? [{ debugName: "_space" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._widths = [];
    this._measured = null;
    this._list = computed(() => this.items(), __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_list" } : (
      /* istanbul ignore next */
      {}
    )), { equal: sameItems }));
    this.rendered = computed(
      () => this._list().slice(0, MAX_ITEMS),
      ...ngDevMode ? [{ debugName: "rendered" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.visible = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "visible" } : (
      /* istanbul ignore next */
      {}
    )), {
      source: this._list,
      computation: () => MAX_ITEMS
    }));
    this._shown = computed(
      () => Math.min(this.wrap() ? MAX_ITEMS : this.visible(), this.rendered().length),
      ...ngDevMode ? [{ debugName: "_shown" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hidden_count = computed(
      () => this._list().length - this._shown(),
      ...ngDevMode ? [{ debugName: "hidden_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rest = computed(
      () => this._list().length - this.rendered().length,
      ...ngDevMode ? [{ debugName: "rest" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hidden_items = computed(
      () => this._list().slice(this._shown(), this._shown() + MAX_ITEMS),
      ...ngDevMode ? [{ debugName: "hidden_items" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tooltip_rest = computed(
      () => this.hidden_count() - this.hidden_items().length,
      ...ngDevMode ? [{ debugName: "tooltip_rest" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hidden_text = computed(
      () => this.hidden_items().join(", "),
      ...ngDevMode ? [{ debugName: "hidden_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    afterRenderEffect((onCleanup) => {
      if (this.wrap() || typeof ResizeObserver === "undefined")
        return;
      const observer = new ResizeObserver(([entry]) => this._space.set(entry.contentRect.width));
      observer.observe(this._element.nativeElement);
      onCleanup(() => observer.disconnect());
    });
    afterRenderEffect({
      earlyRead: () => {
        const items = this._list();
        const space = this._space();
        if (this.wrap() || !space)
          return null;
        const host = this._element.nativeElement;
        if (this._measured !== items) {
          this._widths = Array.from(host.querySelectorAll("[list-item]"), (_) => _.offsetWidth);
          this._measured = items;
        }
        const more = host.querySelector("[list-more]")?.offsetWidth ?? 0;
        const gap = parseFloat(getComputedStyle(host).columnGap) || 0;
        return fitItems(this._widths, more, gap, space, items.length - this._widths.length);
      },
      write: (count) => {
        const value = count();
        if (value !== null)
          this.visible.set(value);
      }
    });
  }
  static {
    this.\u0275fac = function TableListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TableListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TableListComponent, selectors: [["table-list"]], hostAttrs: [1, "relative", "flex", "min-w-0", "flex-1", "gap-1", "px-3", "print:flex-wrap", "print:overflow-visible", "print:py-1"], hostVars: 6, hostBindings: function TableListComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("flex-wrap", ctx.wrap())("py-1", ctx.wrap())("overflow-hidden", !ctx.wrap());
      }
    }, inputs: { items: [1, "items"], wrap: [1, "wrap"] }, decls: 12, vars: 20, consts: [["hidden_list", ""], ["list-item", "", "status-chip", "", 1, "min-w-0", "px-2", "print:visible", "print:static", 3, "shrink-0", "invisible", "absolute", "--%NS%chip"], ["list-more", "", "status-chip", "", "type", "button", "customTooltip", "", "xPosition", "start", "yPosition", "top", 1, "min-w-9", "shrink-0", "justify-center", "px-2", 3, "hover", "tap", "content"], ["aria-hidden", "true", 1, "print:hidden"], ["aria-hidden", "true", 1, "hidden", "print:inline"], [1, "sr-only"], ["list-item", "", "status-chip", "", 1, "min-w-0", "px-2", "print:visible", "print:static"], [1, "truncate"], ["hidden-items", "", 1, "bg-base-100", "border-base-300", "m-0", "mt-1", "flex", "max-w-80", "list-none", "flex-wrap", "gap-1", "rounded-lg", "border", "p-2", "shadow-lg"], ["status-chip", "", 1, "min-w-0", "px-2", 3, "--%NS%chip"], ["hidden-rest", "", 1, "px-1", "text-xs", "opacity-60"], ["status-chip", "", 1, "min-w-0", "px-2"]], template: function TableListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275repeaterCreate(0, TableListComponent_For_1_Template, 3, 10, "span", 1, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementStart(2, "button", 2)(3, "span", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 4);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "span", 5);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "translate");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, TableListComponent_ng_template_10_Template, 4, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        const hidden_list_r7 = \u0275\u0275reference(11);
        \u0275\u0275repeater(ctx.rendered());
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("--%NS%chip", "var(--base-content)");
        \u0275\u0275classProp("invisible", !ctx.hidden_count())("absolute", !ctx.hidden_count())("print:hidden", !ctx.rest());
        \u0275\u0275property("hover", true)("tap", true)("content", hidden_list_r7);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" +", ctx.hidden_count(), " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" +", ctx.rest(), " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(9, 15, "COMMON.HIDDEN_ITEMS", \u0275\u0275pureFunction1(18, _c0, ctx.hidden_count())), ": ", ctx.hidden_text(), " ");
      }
    }, dependencies: [CustomTooltipComponent, TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableListComponent, [{
    type: Component,
    args: [{
      selector: "table-list",
      template: `
        @for (item of rendered(); track $index) {
            @let shown = wrap() || $index < visible();
            <span
                list-item
                status-chip
                class="min-w-0 px-2 print:visible print:static"
                [class.shrink-0]="!($first && visible() === 1)"
                [class.invisible]="!shown"
                [class.absolute]="!shown"
                [attr.title]="$first && visible() === 1 ? item : null"
                [style.--chip]="'var(--info)'"
            >
                <span class="truncate">{{ item }}</span>
            </span>
        }
        <button
            list-more
            status-chip
            type="button"
            customTooltip
            xPosition="start"
            yPosition="top"
            [hover]="true"
            [tap]="true"
            [content]="hidden_list"
            class="min-w-9 shrink-0 justify-center px-2"
            [class.invisible]="!hidden_count()"
            [class.absolute]="!hidden_count()"
            [class.print:hidden]="!rest()"
            [style.--chip]="'var(--base-content)'"
        >
            <span aria-hidden="true" class="print:hidden">
                +{{ hidden_count() }}
            </span>
            <span aria-hidden="true" class="hidden print:inline">
                +{{ rest() }}
            </span>
            <span class="sr-only">
                {{
                    'COMMON.HIDDEN_ITEMS'
                        | translate: { count: hidden_count() }
                }}:
                {{ hidden_text() }}
            </span>
        </button>
        <ng-template #hidden_list>
            <ul
                hidden-items
                class="bg-base-100 border-base-300 m-0 mt-1 flex max-w-80 list-none flex-wrap gap-1 rounded-lg border p-2 shadow-lg"
            >
                @for (item of hidden_items(); track $index) {
                    <li
                        status-chip
                        class="min-w-0 px-2"
                        [style.--chip]="'var(--info)'"
                    >
                        <span class="truncate">{{ item }}</span>
                    </li>
                }
                @if (tooltip_rest()) {
                    <li hidden-rest class="px-1 text-xs opacity-60">
                        {{
                            'COMMON.HIDDEN_ITEMS'
                                | translate: { count: tooltip_rest() }
                        }}
                    </li>
                }
            </ul>
        </ng-template>
    `,
      imports: [CustomTooltipComponent, TranslatePipe],
      host: {
        class: "relative flex min-w-0 flex-1 gap-1 px-3 print:flex-wrap print:overflow-visible print:py-1",
        "[class.flex-wrap]": "wrap()",
        "[class.py-1]": "wrap()",
        "[class.overflow-hidden]": "!wrap()"
      }
    }]
  }], () => [], { items: [{ type: Input, args: [{ isSignal: true, alias: "items", required: false }] }], wrap: [{ type: Input, args: [{ isSignal: true, alias: "wrap", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TableListComponent, { className: "TableListComponent", filePath: "libs/components/src/lib/table-list.component.ts", lineNumber: 142 });
})();

// libs/components/src/lib/simple-table.component.ts
var _c02 = ["table_row"];
var _c1 = ["table_header"];
var _c2 = ["*"];
var _c3 = (a0) => ({ count: a0 });
var _c4 = (a0, a1, a2) => ({ $implicit: a0, key: a1, rows: a2 });
var _c5 = (a0, a1, a2) => ({ column: a0, row: a1, i: a2 });
var _c6 = (a0, a1, a2) => ({ column: a0, row: a1, i: a2, details: true });
var _c7 = (a0, a1, a2, a3) => ({ first: a0, last: a1, index: a2, row: a3 });
var _c8 = (a0, a1, a2, a3, a4, a5, a6) => ({ first: a0, last: a1, index: a2, data: a3, row: a4, key: a5, name: a6 });
function _forTrack0($index, $item) {
  return this.rowKey($item) || $item;
}
var _forTrack1 = ($index, $item) => $item.key + $index;
function SimpleTableComponent_Conditional_1_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 17);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    const hidden_columns_popup_r2 = \u0275\u0275reference(12);
    \u0275\u0275property("content", hidden_columns_popup_r2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(2, 3, "COMMON.HIDDEN_COLUMNS", \u0275\u0275pureFunction1(6, _c3, ctx_r0.collapsed_columns().length)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" +", ctx_r0.collapsed_columns().length, " ");
  }
}
function SimpleTableComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275conditionalCreate(1, SimpleTableComponent_Conditional_1_Conditional_2_Conditional_1_Template, 4, 8, "div", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("left", ctx_r0.sticky().lead?.[0])("grid-column", "1 / 2");
    \u0275\u0275classProp("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.collapsed_columns().length ? 1 : -1);
  }
}
function SimpleTableComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "input", 19, 3);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("change", function SimpleTableComponent_Conditional_1_Conditional_3_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r3);
      const select_all_r4 = \u0275\u0275reference(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectAll(select_all_r4.checked));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("left", ctx_r0.sticky().lead?.[ctx_r0.expandable() ? 1 : 0])("grid-column", ctx_r0.gridColumn(ctx_r0.expandable() ? 1 : 0));
    \u0275\u0275classProp("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.all_selected())("indeterminate", ctx_r0.selected().length > 0 && !ctx_r0.all_selected())("disabled", !ctx_r0.selectable_keys().length);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 10, "COMMON.SELECT_ALL"));
  }
}
function SimpleTableComponent_Conditional_1_For_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function SimpleTableComponent_Conditional_1_For_5_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const column_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setSort(column_r6.key));
    });
    \u0275\u0275elementStart(1, "span", 24);
    \u0275\u0275listener("mouseenter", function SimpleTableComponent_Conditional_1_For_5_Conditional_1_Template_span_mouseenter_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.titleIfTruncated($event));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const column_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("flex-row-reverse", column_r6.align === "end");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", column_r6.name || column_r6.key, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.sort()?.key === column_r6.key && ctx_r0.sort()?.reverse ? "arrow_downward" : "arrow_upward", " ");
  }
}
function SimpleTableComponent_Conditional_1_For_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "span", 24);
    \u0275\u0275listener("mouseenter", function SimpleTableComponent_Conditional_1_For_5_Conditional_2_Template_span_mouseenter_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.titleIfTruncated($event));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const column_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("justify-end", column_r6.align === "end");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", column_r6.name || column_r6.key, " ");
  }
}
function SimpleTableComponent_Conditional_1_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275conditionalCreate(1, SimpleTableComponent_Conditional_1_For_5_Conditional_1_Template, 5, 4, "button", 21)(2, SimpleTableComponent_Conditional_1_For_5_Conditional_2_Template, 3, 3, "div", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r6 = ctx.$implicit;
    const \u0275$index_22_r8 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const pin_r9 = ctx_r0.sticky().columns[\u0275$index_22_r8];
    \u0275\u0275styleProp("grid-column", ctx_r0.gridColumn(ctx_r0.lead_count() + \u0275$index_22_r8))("left", pin_r9.side === "start" ? pin_r9.offset : null)("right", pin_r9.side === "end" ? pin_r9.offset : null);
    \u0275\u0275classProp("sticky-start", pin_r9.side === "start")("sticky-end", pin_r9.side === "end")("active", ctx_r0.sort()?.key === column_r6.key);
    \u0275\u0275property("id", "column-" + column_r6.key);
    \u0275\u0275attribute("data-align", column_r6.align || null)("sticky-edge", pin_r9.edge ? pin_r9.side : null)("aria-sort", !ctx_r0.sortable() || column_r6.sortable === false ? null : ctx_r0.sort()?.key !== column_r6.key ? "none" : ctx_r0.sort()?.reverse ? "descending" : "ascending");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.sortable() && column_r6.sortable !== false ? 1 : 2);
  }
}
function SimpleTableComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7, 2);
    \u0275\u0275conditionalCreate(2, SimpleTableComponent_Conditional_1_Conditional_2_Template, 2, 7, "div", 12);
    \u0275\u0275conditionalCreate(3, SimpleTableComponent_Conditional_1_Conditional_3_Template, 4, 12, "div", 13);
    \u0275\u0275repeaterCreate(4, SimpleTableComponent_Conditional_1_For_5_Template, 3, 17, "div", 14, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.expandable() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.selectable() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.visible_columns());
  }
}
function SimpleTableComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 27);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("height", ctx_r0.row_offsets()[ctx_r0.virtual_range().start], "px");
  }
}
function SimpleTableComponent_For_4_Conditional_3_Conditional_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_For_4_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SimpleTableComponent_For_4_Conditional_3_Conditional_2_ng_container_0_Template, 1, 0, "ng-container", 37);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const group_r11 = \u0275\u0275readContextLet(2);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.group_template())("ngTemplateOutletContext", \u0275\u0275pureFunction3(2, _c4, group_r11.key, group_r11.key, group_r11.rows));
  }
}
function SimpleTableComponent_For_4_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const group_r11 = \u0275\u0275readContextLet(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r11.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", group_r11.rows.length, " ");
  }
}
function SimpleTableComponent_For_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36);
    \u0275\u0275conditionalCreate(2, SimpleTableComponent_For_4_Conditional_3_Conditional_2_Template, 1, 6, "ng-container")(3, SimpleTableComponent_For_4_Conditional_3_Conditional_3_Template, 4, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const index_r12 = \u0275\u0275readContextLet(0);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("top", ctx_r0.show_header() ? "2rem" : "0");
    \u0275\u0275attribute("aria-rowindex", index_r12 + (ctx_r0.show_header() ? 1 : 0) + ctx_r0.groups().before[index_r12]);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-colspan", ctx_r0.column_count());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.group_template() ? 2 : 3);
  }
}
function SimpleTableComponent_For_4_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function SimpleTableComponent_For_4_Conditional_7_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const row_r13 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleDetails(row_r13));
    });
    \u0275\u0275elementStart(2, "icon", 43);
    \u0275\u0275text(3, " chevron_right ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const index_r12 = \u0275\u0275readContextLet(0);
    const open_r15 = \u0275\u0275readContextLet(4);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-expanded", open_r15)("aria-controls", ctx_r0.collapsed_columns().length ? "row-details-" + index_r12 : null)("aria-label", \u0275\u0275pipeBind1(1, 5, open_r15 ? "COMMON.HIDE_DETAILS" : "COMMON.SHOW_DETAILS"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("rotate-90", open_r15);
  }
}
function SimpleTableComponent_For_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275conditionalCreate(1, SimpleTableComponent_For_4_Conditional_7_Conditional_1_Template, 4, 7, "button", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r13 = \u0275\u0275nextContext().$implicit;
    const last_r16 = \u0275\u0275readContextLet(1);
    const open_r15 = \u0275\u0275readContextLet(4);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", ctx_r0.sticky().lead?.[0])("grid-column", "1 / 2");
    \u0275\u0275classProp("border-b", open_r15 ? !ctx_r0.collapsed_columns().length : !last_r16)("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.collapsed_columns().length || ctx_r0.hasChildren(row_r13) ? 1 : -1);
  }
}
function SimpleTableComponent_For_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 44);
    \u0275\u0275listener("click", function SimpleTableComponent_For_4_Conditional_8_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(2, "input", 45, 5);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("change", function SimpleTableComponent_For_4_Conditional_8_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r17);
      const select_row_r18 = \u0275\u0275reference(3);
      const key_r19 = \u0275\u0275readContextLet(0);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.select(key_r19, select_row_r18.checked));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r13 = \u0275\u0275nextContext().$implicit;
    const index_r12 = \u0275\u0275readContextLet(0);
    const last_r16 = \u0275\u0275readContextLet(1);
    const open_r15 = \u0275\u0275readContextLet(4);
    const ctx_r0 = \u0275\u0275nextContext();
    const key_r20 = \u0275\u0275storeLet(ctx_r0.rowKey(row_r13));
    \u0275\u0275advance();
    \u0275\u0275styleProp("left", ctx_r0.sticky().lead?.[ctx_r0.expandable() ? 1 : 0])("grid-column", ctx_r0.gridColumn(ctx_r0.expandable() ? 1 : 0));
    \u0275\u0275classProp("border-b", open_r15 ? !ctx_r0.collapsed_columns().length : !last_r16)("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.selected_keys().has(key_r20))("disabled", !ctx_r0.can_select()(row_r13));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 12, "COMMON.SELECT_ROW") + " " + ctx_r0.rowLabel(row_r13, index_r12));
  }
}
function SimpleTableComponent_For_4_For_10_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_For_4_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275template(1, SimpleTableComponent_For_4_For_10_ng_container_1_Template, 1, 0, "ng-container", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r21 = ctx.$implicit;
    const \u0275$index_85_r22 = ctx.$index;
    const ctx_r22 = \u0275\u0275nextContext();
    const row_r13 = ctx_r22.$implicit;
    const \u0275$index_44_r24 = ctx_r22.$index;
    const last_r16 = \u0275\u0275readContextLet(1);
    const open_r15 = \u0275\u0275readContextLet(4);
    const ctx_r0 = \u0275\u0275nextContext();
    const cell_content_r25 = \u0275\u0275reference(10);
    const pin_r26 = ctx_r0.sticky().columns[\u0275$index_85_r22];
    \u0275\u0275styleProp("grid-column", ctx_r0.gridColumn(ctx_r0.lead_count() + \u0275$index_85_r22))("left", pin_r26.side === "start" ? pin_r26.offset : null)("right", pin_r26.side === "end" ? pin_r26.offset : null);
    \u0275\u0275classProp("justify-between", column_r21.align !== "end")("justify-end", column_r21.align === "end")("tabular-nums", column_r21.align === "end")("border-b", open_r15 ? !ctx_r0.collapsed_columns().length : !last_r16)("sticky-start", pin_r26.side === "start")("sticky-end", pin_r26.side === "end");
    \u0275\u0275attribute("sticky-edge", pin_r26.edge ? pin_r26.side : null);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", cell_content_r25)("ngTemplateOutletContext", \u0275\u0275pureFunction3(21, _c5, column_r21, row_r13, \u0275$index_44_r24));
  }
}
function SimpleTableComponent_For_4_Conditional_11_For_2_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_For_4_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "dt", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 50);
    \u0275\u0275template(4, SimpleTableComponent_For_4_Conditional_11_For_2_ng_container_4_Template, 1, 0, "ng-container", 37);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const column_r27 = ctx.$implicit;
    const ctx_r22 = \u0275\u0275nextContext(2);
    const row_r13 = ctx_r22.$implicit;
    const \u0275$index_44_r24 = ctx_r22.$index;
    \u0275\u0275nextContext();
    const cell_content_r25 = \u0275\u0275reference(10);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", column_r27.name || column_r27.key, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", cell_content_r25)("ngTemplateOutletContext", \u0275\u0275pureFunction3(3, _c6, column_r27, row_r13, \u0275$index_44_r24));
  }
}
function SimpleTableComponent_For_4_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 47);
    \u0275\u0275repeaterCreate(1, SimpleTableComponent_For_4_Conditional_11_For_2_Template, 5, 7, "div", 48, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const index_r12 = \u0275\u0275readContextLet(0);
    const last_r16 = \u0275\u0275readContextLet(1);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("border-b", !last_r16);
    \u0275\u0275property("id", "row-details-" + index_r12);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.collapsed_columns());
  }
}
function SimpleTableComponent_For_4_Conditional_12_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_For_4_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275animateEnter(function SimpleTableComponent_For_4_Conditional_12_Template_animateenter_cb() {
      \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.virtual_scroll() ? "" : "motion-drop-in");
    });
    \u0275\u0275template(1, SimpleTableComponent_For_4_Conditional_12_ng_container_1_Template, 1, 0, "ng-container", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r22 = \u0275\u0275nextContext();
    const row_r13 = ctx_r22.$implicit;
    const \u0275$index_44_r24 = ctx_r22.$index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("grid-column", "span " + ctx_r0.column_count());
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.child_template())("ngTemplateOutletContext", \u0275\u0275pureFunction4(4, _c7, \u0275$index_44_r24 === 0 && (!ctx_r0.virtual_scroll() || ctx_r0.row_offset() === 0), \u0275$index_44_r24 === ctx_r0.rendered_data().length - 1 && (!ctx_r0.virtual_scroll() || \u0275$index_44_r24 + ctx_r0.row_offset() === ctx_r0.data_view().length - 1), \u0275$index_44_r24 + ctx_r0.row_offset(), row_r13));
  }
}
function SimpleTableComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275conditionalCreate(3, SimpleTableComponent_For_4_Conditional_3_Template, 4, 5, "div", 28);
    \u0275\u0275declareLet(4);
    \u0275\u0275elementStart(5, "div", 29, 4);
    \u0275\u0275listener("click", function SimpleTableComponent_For_4_Template_div_click_5_listener($event) {
      const row_r13 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateRow($event, row_r13));
    })("keydown.enter", function SimpleTableComponent_For_4_Template_div_keydown_enter_5_listener($event) {
      const row_r13 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateRow($event, row_r13));
    })("keydown.space", function SimpleTableComponent_For_4_Template_div_keydown_space_5_listener($event) {
      const row_r13 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activateRow($event, row_r13));
    });
    \u0275\u0275conditionalCreate(7, SimpleTableComponent_For_4_Conditional_7_Template, 2, 9, "div", 30);
    \u0275\u0275conditionalCreate(8, SimpleTableComponent_For_4_Conditional_8_Template, 5, 14, "div", 31);
    \u0275\u0275repeaterCreate(9, SimpleTableComponent_For_4_For_10_Template, 2, 25, "div", 32, _forTrack1);
    \u0275\u0275conditionalCreate(11, SimpleTableComponent_For_4_Conditional_11_Template, 3, 3, "dl", 33);
    \u0275\u0275conditionalCreate(12, SimpleTableComponent_For_4_Conditional_12_Template, 2, 9, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r13 = ctx.$implicit;
    const \u0275$index_44_r24 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext();
    const index_r29 = \u0275\u0275storeLet(ctx_r0.row_offset() + \u0275$index_44_r24);
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r0.virtual_scroll() ? index_r29 === ctx_r0.data_view().length - 1 : \u0275$index_44_r24 === ctx_r0.rendered_data().length - 1);
    \u0275\u0275advance();
    const group_r30 = \u0275\u0275storeLet(ctx_r0.groups().starts.get(index_r29));
    \u0275\u0275advance();
    \u0275\u0275conditional(group_r30 ? 3 : -1);
    \u0275\u0275advance();
    const open_r31 = \u0275\u0275storeLet(ctx_r0.expandable() && ctx_r0.isOpen(row_r13));
    \u0275\u0275advance();
    \u0275\u0275classProp("cursor-pointer", ctx_r0.clickable_rows || ctx_r0.canExpand(row_r13));
    \u0275\u0275attribute("data-row-index", index_r29)("data-open", open_r31 ? "" : null)("data-selected", ctx_r0.selectable() && ctx_r0.selected_keys().has(ctx_r0.rowKey(row_r13)) ? "" : null)("aria-rowindex", index_r29 + (ctx_r0.show_header() ? 2 : 1) + (ctx_r0.groups().before[index_r29] || 0))("tabindex", ctx_r0.clickable_rows ? 0 : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.expandable() ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.selectable() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.visible_columns());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(open_r31 && ctx_r0.collapsed_columns().length ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.show_children()[row_r13["id"]] && ctx_r0.child_template() && (!ctx_r0.expand_children() || ctx_r0.hasChildren(row_r13)) ? 12 : -1);
  }
}
function SimpleTableComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 27);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("height", ctx_r0.row_offsets()[ctx_r0.data_view().length] - ctx_r0.row_offsets()[ctx_r0.virtual_range().end], "px");
  }
}
function SimpleTableComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "load-error", 52);
    \u0275\u0275listener("retry", function SimpleTableComponent_Conditional_6_Template_load_error_retry_0_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.retry.emit());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("grid-column-start", "span " + ctx_r0.column_count());
  }
}
function SimpleTableComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275animateEnter("motion-fade-in");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("grid-column-start", "span " + ctx_r0.column_count());
    \u0275\u0275attribute("aria-busy", ctx_r0.loading() || null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.loading() ? \u0275\u0275pipeBind1(2, 4, "COMMON.LOADING") : ctx_r0.empty_message(), " ");
  }
}
function SimpleTableComponent_ng_template_9_Case_0_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const column_r33 = \u0275\u0275nextContext(3).column;
    \u0275\u0275textInterpolate1(" ", column_r33.empty, " ");
  }
}
function SimpleTableComponent_ng_template_9_Case_0_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 58);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 59);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "COMMON.EMPTY"), " ");
  }
}
function SimpleTableComponent_ng_template_9_Case_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275conditionalCreate(1, SimpleTableComponent_ng_template_9_Case_0_Conditional_1_Conditional_1_Template, 1, 1)(2, SimpleTableComponent_ng_template_9_Case_0_Conditional_1_Conditional_2_Template, 5, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r33 = \u0275\u0275nextContext(2).column;
    \u0275\u0275advance();
    \u0275\u0275conditional(column_r33.empty ? 1 : 2);
  }
}
function SimpleTableComponent_ng_template_9_Case_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "table-list", 55);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const value_r34 = \u0275\u0275readContextLet(0);
    const details_r35 = \u0275\u0275nextContext().details;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("items", value_r34)("wrap", !!details_r35 || ctx_r0.wrap());
  }
}
function SimpleTableComponent_ng_template_9_Case_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275listener("mouseenter", function SimpleTableComponent_ng_template_9_Case_0_Conditional_3_Template_span_mouseenter_0_listener($event) {
      \u0275\u0275restoreView(_r36);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.titleIfTruncated($event));
    });
    \u0275\u0275elementStart(1, "span", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 62);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const value_r34 = \u0275\u0275readContextLet(0);
    const parts_r37 = \u0275\u0275nextContext(2).splitMiddle(value_r34 + "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(parts_r37[0]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(parts_r37[1]);
  }
}
function SimpleTableComponent_ng_template_9_Case_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 63);
    \u0275\u0275listener("mouseenter", function SimpleTableComponent_ng_template_9_Case_0_Conditional_4_Template_span_mouseenter_0_listener($event) {
      \u0275\u0275restoreView(_r38);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.titleIfTruncated($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const value_r34 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", value_r34, " ");
  }
}
function SimpleTableComponent_ng_template_9_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, SimpleTableComponent_ng_template_9_Case_0_Conditional_1_Template, 3, 1, "span", 54)(2, SimpleTableComponent_ng_template_9_Case_0_Conditional_2_Template, 1, 2, "table-list", 55)(3, SimpleTableComponent_ng_template_9_Case_0_Conditional_3_Template, 5, 2, "span", 56)(4, SimpleTableComponent_ng_template_9_Case_0_Conditional_4_Template, 2, 1, "span", 57);
  }
  if (rf & 2) {
    const ctx_r38 = \u0275\u0275nextContext();
    const column_r33 = ctx_r38.column;
    const row_r40 = ctx_r38.row;
    const i_r41 = ctx_r38.i;
    const ctx_r0 = \u0275\u0275nextContext();
    const value_r42 = \u0275\u0275storeLet(column_r33.key === "_index" ? row_r40[column_r33.key] ?? i_r41 + 1 + ctx_r0.row_offset() : ctx_r0.cellValue(column_r33, row_r40));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isEmptyValue(value_r42) ? 1 : ctx_r0.isList(value_r42) ? 2 : column_r33.truncate === "middle" ? 3 : 4);
  }
}
function SimpleTableComponent_ng_template_9_Case_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_ng_template_9_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SimpleTableComponent_ng_template_9_Case_1_ng_container_0_Template, 1, 0, "ng-container", 37);
  }
  if (rf & 2) {
    const ctx_r38 = \u0275\u0275nextContext();
    const column_r33 = ctx_r38.column;
    const row_r40 = ctx_r38.row;
    const i_r41 = ctx_r38.i;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.template(column_r33))("ngTemplateOutletContext", \u0275\u0275pureFunction7(2, _c8, i_r41 === 0 && (!ctx_r0.virtual_scroll() || ctx_r0.row_offset() === 0), i_r41 === ctx_r0.rendered_data().length - 1 && (!ctx_r0.virtual_scroll() || i_r41 + ctx_r0.row_offset() === ctx_r0.data_view().length - 1), i_r41 + ctx_r0.row_offset(), ctx_r0.cellValue(column_r33, row_r40), row_r40, column_r33.key, column_r33.name || column_r33.key));
  }
}
function SimpleTableComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SimpleTableComponent_ng_template_9_Case_0_Template, 5, 2)(1, SimpleTableComponent_ng_template_9_Case_1_Template, 1, 10, "ng-container");
  }
  if (rf & 2) {
    let tmp_7_0;
    const column_r33 = ctx.column;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_7_0 = ctx_r0.columnType(column_r33)) === "template" ? 1 : 0);
  }
}
function SimpleTableComponent_ng_template_11_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r43 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", column_r43.name || column_r43.key, " ");
  }
}
function SimpleTableComponent_ng_template_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function SimpleTableComponent_ng_template_11_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r44);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleAllDetails());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r0.all_open() ? "COMMON.HIDE_ALL_DETAILS" : "COMMON.SHOW_ALL_DETAILS"), " ");
  }
}
function SimpleTableComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "p", 65);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 66);
    \u0275\u0275repeaterCreate(5, SimpleTableComponent_ng_template_11_For_6_Template, 2, 1, "li", 61, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, SimpleTableComponent_ng_template_11_Conditional_7_Template, 3, 3, "button", 67);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "COMMON.HIDDEN_COLUMNS_INFO"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.collapsed_columns());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.expand_children() ? 7 : -1);
  }
}
function SimpleTableComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69)(1, "div", 70);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 71);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("click", function SimpleTableComponent_Conditional_13_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setPage(0));
    });
    \u0275\u0275elementStart(5, "icon");
    \u0275\u0275text(6, "first_page");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 71);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function SimpleTableComponent_Conditional_13_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setPage(ctx_r0.page() - 1));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 71);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function SimpleTableComponent_Conditional_13_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setPage(ctx_r0.page() + 1));
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "chevron_right");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 71);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275listener("click", function SimpleTableComponent_Conditional_13_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setPage(ctx_r0.total_pages() - 1));
    });
    \u0275\u0275elementStart(17, "icon");
    \u0275\u0275text(18, "last_page");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r0.min_width() ? "100cqw" : null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", ctx_r0.total_count() ? ctx_r0.page() * (ctx_r0.page_size() || 9999) + 1 : 0, " \u2013 ", (ctx_r0.page() + 1) * (ctx_r0.page_size() || 9999) > ctx_r0.total_count() ? ctx_r0.total_count() : (ctx_r0.page() + 1) * (ctx_r0.page_size() || 9999), " of ", ctx_r0.total_count(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.page() === 0);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 13, "COMMON.FIRST_PAGE"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.page() === 0);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 15, "COMMON.PREVIOUS"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.page() >= ctx_r0.total_pages() - 1);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 17, "COMMON.NEXT"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.page() >= ctx_r0.total_pages() - 1);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(16, 19, "COMMON.LAST_PAGE"));
  }
}
var SELECT_WIDTH = "2.5rem";
var EXPAND_WIDTH = "2rem";
var DEFAULT_MIN_WIDTH_REM = 8;
var collator = new Intl.Collator();
function columnMinWidth(size, rem) {
  const min = size?.match(/^minmax\(\s*([^,]+),/)?.[1] ?? size ?? "";
  const length = min.trim().match(/^(\d*\.?\d+)(px|rem|em)$/);
  if (!length)
    return DEFAULT_MIN_WIDTH_REM * rem;
  return Number(length[1]) * (length[2] === "px" ? 1 : rem);
}
function sumLengths(lengths) {
  if (!lengths.length)
    return "0px";
  return lengths.length === 1 ? lengths[0] : `calc(${lengths.join(" + ")})`;
}
var MIDDLE_TAIL_MAX = 12;
var MIDDLE_TAIL = 6;
function splitMiddle(text) {
  const separator = Math.max(...["-", "_", ".", "/", ":", " "].map((_) => text.lastIndexOf(_)));
  const start = separator > 0 && text.length - separator <= MIDDLE_TAIL_MAX ? separator : text.length - MIDDLE_TAIL;
  if (start <= 0)
    return [text, ""];
  return [text.slice(0, start), text.slice(start)];
}
function isEmptyValue(value) {
  if (Array.isArray(value))
    return value.length === 0;
  return value === null || value === void 0 || value === "";
}
function cellValue(column, row) {
  if (column.value)
    return column.value(row);
  return row?.[column.key];
}
function isBlank(value) {
  return value == null || Array.isArray(value) && !value.length;
}
var ROW_EXTRAS = "[row-details], [child-node]";
var CELL_CONTROLS = 'a, button, input, select, textarea, label, [contenteditable], [role="button"], [tabindex]';
function compareValues(a, b) {
  if (isBlank(a) || isBlank(b)) {
    return isBlank(a) ? isBlank(b) ? 0 : 1 : -1;
  }
  if (typeof a === "number" && typeof b === "number")
    return a - b;
  const text = (v) => typeof v === "string" ? v : Array.isArray(v) ? v.join(", ") : JSON.stringify(v);
  return collator.compare(text(a), text(b));
}
function searchText(value, depth = 0) {
  if (value == null)
    return "";
  if (value instanceof Date)
    return value.toISOString();
  if (typeof value !== "object")
    return `${value}`;
  if (depth >= 4)
    return "";
  return Object.values(value).map((item) => searchText(item, depth + 1)).join(" ");
}
function rowSearchText(row, keys = Object.keys(row)) {
  return keys.map((key) => searchText(row[key])).join("\n").toLowerCase();
}
var SimpleTableComponent = class _SimpleTableComponent {
  constructor() {
    this.data = input(
      void 0,
      ...ngDevMode ? [{ debugName: "data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.columns = input(
      [],
      ...ngDevMode ? [{ debugName: "columns" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectable = input(
      false,
      ...ngDevMode ? [{ debugName: "selectable" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.row_key = input(
      (row) => row?.["id"],
      ...ngDevMode ? [{ debugName: "row_key" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_select = input(
      () => true,
      ...ngDevMode ? [{ debugName: "can_select" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filter = input(
      "",
      ...ngDevMode ? [{ debugName: "filter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sortable = input(
      false,
      ...ngDevMode ? [{ debugName: "sortable" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_header = input(
      true,
      ...ngDevMode ? [{ debugName: "show_header" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected = model(
      [],
      ...ngDevMode ? [{ debugName: "selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.page_size = input(
      0,
      ...ngDevMode ? [{ debugName: "page_size" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.virtual_scroll = input(
      false,
      ...ngDevMode ? [{ debugName: "virtual_scroll" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fill = input(
      false,
      ...ngDevMode ? [{ debugName: "fill" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wrap = input(
      false,
      ...ngDevMode ? [{ debugName: "wrap" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.min_width = input(
      "",
      ...ngDevMode ? [{ debugName: "min_width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.empty_message = input(
      "No data to list",
      ...ngDevMode ? [{ debugName: "empty_message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.child_template = input(
      null,
      ...ngDevMode ? [{ debugName: "child_template" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.show_children = model(
      {},
      ...ngDevMode ? [{ debugName: "show_children" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.expand_children = input(
      false,
      ...ngDevMode ? [{ debugName: "expand_children" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filter_on = input(
      [],
      ...ngDevMode ? [{ debugName: "filter_on" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = input(
      false,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = input(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.density = input(
      "compact",
      ...ngDevMode ? [{ debugName: "density" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bordered = input(
      true,
      ...ngDevMode ? [{ debugName: "bordered" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.group_by = input(
      null,
      ...ngDevMode ? [{ debugName: "group_by" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.group_template = input(
      null,
      ...ngDevMode ? [{ debugName: "group_template" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._row_clicked = new Subject();
    this.rowClicked = outputFromObservable(this._row_clicked);
    this.retry = output();
    this.page = signal(
      0,
      ...ngDevMode ? [{ debugName: "page" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.total_count = signal(
      0,
      ...ngDevMode ? [{ debugName: "total_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.total_pages = signal(
      0,
      ...ngDevMode ? [{ debugName: "total_pages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.active_columns = signal(
      [],
      ...ngDevMode ? [{ debugName: "active_columns" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sort = signal(
      null,
      ...ngDevMode ? [{ debugName: "sort" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._data_signal = signal(
      [],
      ...ngDevMode ? [{ debugName: "_data_signal" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._data_subscription = null;
    this._last_row_keys = "";
    this._last_page_size = 0;
    this._element = inject(ElementRef);
    this._rows = viewChildren(
      "table_row",
      ...ngDevMode ? [{ debugName: "_rows" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._header = viewChild(
      "table_header",
      ...ngDevMode ? [{ debugName: "_header" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._scroll_top = signal(
      0,
      ...ngDevMode ? [{ debugName: "_scroll_top" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._viewport_height = signal(
      600,
      ...ngDevMode ? [{ debugName: "_viewport_height" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._row_heights = signal(
      /* @__PURE__ */ new Map(),
      ...ngDevMode ? [{ debugName: "_row_heights" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._viewport_width = 0;
    this._pending_scroll_top = null;
    this._scroll_anchor = null;
    this._at_end = false;
    this._last_filter = "";
    this._last_sort = null;
    this._width = signal(
      0,
      ...ngDevMode ? [{ debugName: "_width" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    this.expanded = signal(
      /* @__PURE__ */ new Set(),
      ...ngDevMode ? [{ debugName: "expanded" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._search_text = computed(
      () => {
        const filter_on = this.filter_on();
        return this._data_signal().map((row) => rowSearchText(row, filter_on.length ? filter_on : void 0));
      },
      ...ngDevMode ? [{ debugName: "_search_text" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.data_view = computed(
      () => {
        let data = [...this._data_signal()];
        const filter_str = this.filter()?.toLowerCase();
        const current_sort = this.sort();
        if (filter_str) {
          const text = this._search_text();
          data = data.filter((_, index) => text[index].includes(filter_str));
        }
        if (current_sort && data.length) {
          const { key, reverse } = current_sort;
          const column = this.column(key);
          const sort_fn = column?.sort_fn;
          const value = (row) => column ? cellValue(column, row) : row[key];
          data = data.sort((a, b) => {
            const [a_value, b_value] = [value(a), value(b)];
            if (!sort_fn && (isBlank(a_value) || isBlank(b_value))) {
              return compareValues(a_value, b_value);
            }
            const result = (sort_fn || compareValues)(a_value, b_value);
            return reverse ? -result : result;
          });
        }
        return data;
      },
      ...ngDevMode ? [{ debugName: "data_view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.paginated_data = computed(
      () => {
        const data = this.data_view();
        const page_size_value = this.page_size();
        if (!page_size_value || this.virtual_scroll())
          return data;
        const start = this.page() * page_size_value;
        const end = (this.page() + 1) * page_size_value;
        return data.slice(start, end);
      },
      ...ngDevMode ? [{ debugName: "paginated_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._height_keys = computed(
      () => {
        const used = /* @__PURE__ */ new Set();
        return this.data_view().map((row) => {
          const key = this.rowKey(row) ?? row;
          const height_key = !used.has(key) ? key : !used.has(row) ? row : /* @__PURE__ */ Symbol();
          used.add(height_key);
          return height_key;
        });
      },
      ...ngDevMode ? [{ debugName: "_height_keys" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.row_offsets = computed(
      () => {
        const heights = this._row_heights();
        const offsets = [0];
        for (const key of this._height_keys()) {
          offsets.push(offsets[offsets.length - 1] + (heights.get(key) ?? 64));
        }
        return offsets;
      },
      ...ngDevMode ? [{ debugName: "row_offsets" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.virtual_range = computed(
      () => {
        const offsets = this.row_offsets();
        const height = this._viewport_height();
        const top = this._scroll_top();
        return {
          start: this._rowAtOffset(offsets, Math.max(0, top - height)),
          end: Math.min(this.data_view().length, this._rowAtOffset(offsets, top + height * 2) + 1)
        };
      },
      ...ngDevMode ? [{ debugName: "virtual_range" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.row_offset = computed(
      () => this.virtual_scroll() ? this.virtual_range().start : this.page() * this.page_size(),
      ...ngDevMode ? [{ debugName: "row_offset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rendered_data = computed(
      () => this.virtual_scroll() ? this.data_view().slice(this.virtual_range().start, this.virtual_range().end) : this.paginated_data(),
      ...ngDevMode ? [{ debugName: "rendered_data" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectable_keys = computed(
      () => {
        const can_select = this.can_select();
        return this.data_view().filter((row) => can_select(row)).map((row) => this.rowKey(row));
      },
      ...ngDevMode ? [{ debugName: "selectable_keys" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.all_selected = computed(
      () => {
        const keys = this.selectable_keys();
        const selected = new Set(this.selected());
        return keys.length > 0 && keys.every((_) => selected.has(_));
      },
      ...ngDevMode ? [{ debugName: "all_selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected_keys = computed(
      () => new Set(this.selected()),
      ...ngDevMode ? [{ debugName: "selected_keys" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.collapsed_columns = computed(() => {
      const width = this._width();
      const columns = this.active_columns();
      if (!width || !columns.some((_) => _.priority != null))
        return [];
      const rem = this._rem;
      const data = this.data_view();
      const expand = parseFloat(EXPAND_WIDTH) * rem;
      const children = data.some((_) => this.hasChildren(_));
      const lead = (this.selectable() ? parseFloat(SELECT_WIDTH) : 0) * rem + (children ? expand : 0);
      let required = columns.reduce((total, _) => total + columnMinWidth(_.size, rem), lead);
      const space = width - (this.bordered() ? 2 : 0);
      if (required <= space)
        return [];
      if (!children)
        required += expand;
      const empty = (column) => data.some((row) => row != null && (!!column.value || column.key in row)) && data.every((row) => isEmptyValue(cellValue(column, row)));
      const order = columns.map((column, index) => ({
        column,
        index,
        empty: column.priority != null && empty(column)
      })).filter((_) => _.column.priority != null).sort((a, b) => +b.empty - +a.empty || b.column.priority - a.column.priority || b.index - a.index);
      const hidden = /* @__PURE__ */ new Set();
      for (const { column } of order) {
        if (required <= space)
          break;
        hidden.add(column);
        required -= columnMinWidth(column.size, rem);
      }
      for (let i = order.length - 1; i >= 0; i--) {
        const { column } = order[i];
        const size = columnMinWidth(column.size, rem);
        if (!hidden.has(column) || required + size > space)
          continue;
        hidden.delete(column);
        required += size;
      }
      return columns.filter((_) => hidden.has(_));
    }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "collapsed_columns" } : (
      /* istanbul ignore next */
      {}
    )), { equal: (a, b) => a.length === b.length && a.every((_, i) => _ === b[i]) }));
    this.visible_columns = computed(
      () => {
        const hidden = new Set(this.collapsed_columns());
        return this.active_columns().filter((_) => !hidden.has(_));
      },
      ...ngDevMode ? [{ debugName: "visible_columns" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.expandable = computed(
      () => this.collapsed_columns().length > 0 || this.data_view().some((row) => this.hasChildren(row)),
      ...ngDevMode ? [{ debugName: "expandable" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lead_count = computed(
      () => (this.expandable() ? 1 : 0) + (this.selectable() ? 1 : 0),
      ...ngDevMode ? [{ debugName: "lead_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sticky = computed(
      () => {
        const columns = this.visible_columns();
        const lead = [
          ...this.expandable() ? [EXPAND_WIDTH] : [],
          ...this.selectable() ? [SELECT_WIDTH] : []
        ];
        const has_start = columns.some((_) => _.sticky === "start");
        const pins = columns.map((column) => ({
          side: column.sticky ?? null,
          offset: "",
          edge: false
        }));
        const start = has_start ? [...lead] : [];
        let last_start = -1;
        columns.forEach((column, index) => {
          if (column.sticky !== "start")
            return;
          pins[index].offset = sumLengths(start);
          start.push(column.size || "0px");
          last_start = index;
        });
        const end = [];
        let first_end = -1;
        for (let index = columns.length - 1; index >= 0; index--) {
          if (columns[index].sticky !== "end")
            continue;
          pins[index].offset = sumLengths(end);
          end.push(columns[index].size || "0px");
          first_end = index;
        }
        if (last_start >= 0)
          pins[last_start].edge = true;
        if (first_end >= 0)
          pins[first_end].edge = true;
        return {
          lead: has_start ? lead.map((_, index) => sumLengths(lead.slice(0, index))) : null,
          columns: pins
        };
      },
      ...ngDevMode ? [{ debugName: "sticky" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.groups = computed(
      () => {
        const group_by = this.group_by();
        const none = {
          starts: /* @__PURE__ */ new Map(),
          before: [],
          count: 0
        };
        if (!group_by || this.virtual_scroll())
          return none;
        const data = this.data_view();
        const starts = /* @__PURE__ */ new Map();
        const before = [];
        const seen = /* @__PURE__ */ new Set();
        let current = null;
        for (let index = 0; index < data.length; index++) {
          const key = group_by(data[index]);
          if (current?.key === key) {
            current.rows.push(data[index]);
          } else {
            if (seen.has(key))
              return none;
            seen.add(key);
            current = { key, rows: [data[index]] };
            starts.set(index, current);
          }
          before.push(starts.size);
        }
        return { starts, before, count: starts.size };
      },
      ...ngDevMode ? [{ debugName: "groups" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.column_template = computed(
      () => {
        const template = this.visible_columns().map((_) => _.size || (this.virtual_scroll() ? "minmax(0, 1fr)" : "auto"));
        return [
          ...this.expandable() ? [EXPAND_WIDTH] : [],
          ...this.selectable() ? [SELECT_WIDTH] : [],
          ...template
        ].join(" ");
      },
      ...ngDevMode ? [{ debugName: "column_template" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.column_count = computed(
      () => this.visible_columns().length + this.lead_count(),
      ...ngDevMode ? [{ debugName: "column_count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.splitMiddle = splitMiddle;
    this.isEmptyValue = isEmptyValue;
    this.cellValue = cellValue;
    this.all_open = computed(
      () => {
        const expanded = this.expanded();
        const data = this.data_view();
        return data.length > 0 && data.every((row) => expanded.has(this.rowKey(row) ?? row));
      },
      ...ngDevMode ? [{ debugName: "all_open" }] : (
        /* istanbul ignore next */
        []
      )
    );
    afterRenderEffect((onCleanup) => {
      const collapsible = this.active_columns().some((_) => _.priority != null);
      if (!collapsible || typeof ResizeObserver === "undefined")
        return;
      const element = this._element.nativeElement;
      const observer = new ResizeObserver(() => this._width.set(element.clientWidth));
      observer.observe(element);
      onCleanup(() => observer.disconnect());
    });
    afterRenderEffect((onCleanup) => {
      if (!this.virtual_scroll())
        return;
      const rows = this._rows();
      const header = this._header();
      this.data_view();
      this._row_heights();
      if (this._pending_scroll_top !== null) {
        this._element.nativeElement.scrollTop = this._pending_scroll_top;
        this._pending_scroll_top = null;
      }
      untracked(() => this._measureRows());
      if (typeof ResizeObserver === "undefined")
        return;
      const observer = new ResizeObserver(() => this._measureRows());
      observer.observe(this._element.nativeElement);
      if (header)
        observer.observe(header.nativeElement);
      for (const row of rows)
        observer.observe(row.nativeElement);
      onCleanup(() => observer.disconnect());
    });
    effect((onCleanup) => {
      const data = this.data();
      if (this._data_subscription) {
        this._data_subscription.unsubscribe();
        this._data_subscription = null;
      }
      if (data instanceof Observable) {
        this._data_subscription = data.subscribe((value) => {
          this._data_signal.set(value || []);
        });
        onCleanup(() => {
          this._data_subscription?.unsubscribe();
          this._data_subscription = null;
        });
      } else {
        this._data_signal.set(data || []);
      }
    });
    effect(() => {
      const keys = new Set(this._data_signal().map((row) => this.rowKey(row)));
      const selected = untracked(this.selected);
      const kept = selected.filter((_) => keys.has(_));
      if (kept.length !== selected.length)
        this.selected.set(kept);
    });
    effect(() => {
      this.active_columns.set(this.columns().filter((_) => _.show !== false));
    });
    effect(() => {
      const data = this.data_view();
      const page_size_value = this.page_size();
      const row_keys = data.map((row) => this.rowKey(row));
      const same_rows = page_size_value === this._last_page_size && row_keys.every((key) => key != null) && row_keys.join("\0") === this._last_row_keys;
      this._last_row_keys = row_keys.join("\0");
      this._last_page_size = page_size_value;
      const filter = this.filter();
      const sort = this.sort();
      const reset_virtual = filter !== this._last_filter || sort !== this._last_sort;
      this._last_filter = filter;
      this._last_sort = sort;
      if (!same_rows)
        this.page.set(0);
      if (this.virtual_scroll() && (reset_virtual || !same_rows)) {
        const anchor = this._scroll_anchor;
        const anchor_index = !reset_virtual && anchor ? data.findIndex((row) => (this.rowKey(row) ?? row) === anchor.key) : -1;
        const top = anchor_index >= 0 ? untracked(this.row_offsets)[anchor_index] + anchor.offset : 0;
        if (anchor_index < 0)
          this._scroll_anchor = null;
        this._pending_scroll_top = top;
        this._at_end = false;
        this._scroll_top.set(top);
      }
      if (this.virtual_scroll()) {
        const keys = new Set(this._height_keys());
        const heights = untracked(this._row_heights);
        if ([...heights.keys()].some((key) => !keys.has(key))) {
          this._row_heights.set(new Map([...heights].filter(([key]) => keys.has(key))));
        }
      }
      if (page_size_value) {
        this.total_count.set(data.length);
        this.total_pages.set(Math.ceil(data.length / page_size_value));
      }
    });
  }
  readViewport(from_scroll = false) {
    if (!this.virtual_scroll())
      return;
    const element = this._element.nativeElement;
    if (from_scroll) {
      this._at_end = element.scrollTop > 0 && element.scrollHeight > element.clientHeight && element.scrollTop >= element.scrollHeight - element.clientHeight - 2;
    }
    const header_height = this._header()?.nativeElement.getBoundingClientRect().height || 0;
    this._viewport_height.set(Math.max(1, element.clientHeight - header_height));
    this._scroll_top.set(element.scrollTop);
    if (this._pending_scroll_top === null) {
      const offsets = this.row_offsets();
      const index = this._rowAtOffset(offsets, element.scrollTop);
      const row = this.data_view()[index];
      this._scroll_anchor = row ? {
        key: this.rowKey(row) ?? row,
        offset: element.scrollTop - offsets[index]
      } : null;
    }
  }
  /** Find a row in logarithmic time, including large scrollbar jumps. */
  _rowAtOffset(offsets, offset) {
    let low = 0;
    let high = Math.max(0, offsets.length - 2);
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if (offsets[middle] <= offset)
        low = middle;
      else
        high = middle - 1;
    }
    return low;
  }
  /** Measure complete rows, including wrapped text and expanded children. */
  _measureRows() {
    const element = this._element.nativeElement;
    if (!element.clientHeight || !element.clientWidth || this._pending_scroll_top !== null)
      return;
    const offsets = this.row_offsets();
    const anchor = this._rowAtOffset(offsets, element.scrollTop);
    const anchor_offset = element.scrollTop - offsets[anchor];
    const resized = element.clientWidth !== this._viewport_width;
    this._viewport_width = element.clientWidth;
    const previous = this._row_heights();
    const heights = resized ? /* @__PURE__ */ new Map() : new Map(previous);
    const keys = this._height_keys();
    let changed = resized;
    for (const row of this._rows()) {
      const index = Number(row.nativeElement.dataset.rowIndex);
      const height = row.nativeElement.getBoundingClientRect().height;
      const key = keys[index];
      if (key === void 0 || !height)
        continue;
      if (Math.abs((heights.get(key) ?? 64) - height) < 0.5)
        continue;
      heights.set(key, height);
      changed = true;
    }
    if (changed) {
      this._row_heights.set(heights);
      this._pending_scroll_top = this._at_end ? Number.MAX_SAFE_INTEGER : this.row_offsets()[anchor] + anchor_offset;
    }
    this.readViewport();
  }
  /** Values that show as a list of chips */
  isList(value) {
    return Array.isArray(value);
  }
  template(column) {
    return column.content;
  }
  html(column) {
    return column.content;
  }
  column(key) {
    return this.active_columns().find((_) => _.key === key);
  }
  columnType(column) {
    return column.content instanceof TemplateRef ? "template" : "raw";
  }
  gridSquare(row, column) {
    return `${row} / ${column} / ${row + 1} / ${column + 1}`;
  }
  /** Grid column of the cell at a zero based column position */
  gridColumn(position) {
    return `${position + 1} / ${position + 2}`;
  }
  /** Whether the row expander of a row can show `child_template` */
  hasChildren(row) {
    const expand = this.expand_children();
    if (!expand || !this.child_template())
      return false;
    return typeof expand === "function" ? expand(row) : true;
  }
  /** Whether the expander of a row is open */
  isOpen(row) {
    if (this.expand_children()) {
      return !!this.show_children()[row.id];
    }
    return this.expanded().has(this.rowKey(row) ?? row);
  }
  /** Show or hide the collapsed columns (and children, if set) of a row */
  toggleDetails(row) {
    if (this.expand_children()) {
      const id = row.id;
      this.show_children.update((shown) => __spreadProps(__spreadValues({}, shown), {
        [id]: !shown[id]
      }));
      return;
    }
    const key = this.rowKey(row) ?? row;
    const expanded = new Set(this.expanded());
    if (!expanded.delete(key))
      expanded.add(key);
    this.expanded.set(expanded);
  }
  /** Whether the row has an expander */
  canExpand(row) {
    return this.collapsed_columns().length > 0 || this.hasChildren(row);
  }
  /** Show or hide the folded columns of every row in view */
  toggleAllDetails() {
    this.expanded.set(this.all_open() ? /* @__PURE__ */ new Set() : new Set(this.data_view().map((row) => this.rowKey(row) ?? row)));
  }
  /**
   * Show the full text of a cut-off cell as a native tooltip. The cut can
   * be on the element or on a `.truncate` part of it, e.g. a middle cut.
   */
  titleIfTruncated(event) {
    const element = event.currentTarget;
    const parts = [
      element,
      ...Array.from(element.querySelectorAll(".truncate"))
    ];
    const cut = parts.some((_) => _.scrollWidth > _.clientWidth);
    element.title = cut ? element.textContent.trim() : "";
  }
  rowKey(row) {
    return this.row_key()(row);
  }
  /** Rows take keyboard focus only when a parent listens to `rowClicked` */
  get clickable_rows() {
    return this._row_clicked.observed;
  }
  /**
   * Emit `rowClicked` for a click, Enter or Space on a row. Events from
   * controls in a cell, such as buttons, and from the row details or child
   * rows do not activate the row. When no parent listens to `rowClicked`,
   * a click on a row with an expander opens or closes it. Keys use the
   * expander button.
   */
  activateRow(event, row) {
    const row_el = event.currentTarget;
    const target = event.target;
    const control = target.closest(CELL_CONTROLS);
    if (control && control !== row_el && row_el.contains(control))
      return;
    const extra = target.closest(ROW_EXTRAS);
    if (extra && row_el.contains(extra))
      return;
    if (!this.clickable_rows) {
      const selecting = !!window.getSelection()?.toString();
      if (event instanceof KeyboardEvent || selecting)
        return;
      if (this.canExpand(row))
        this.toggleDetails(row);
      return;
    }
    if (event instanceof KeyboardEvent)
      event.preventDefault();
    this._row_clicked.next(row);
  }
  /**
   * Name of a row for assistive technology: its position, which is unique
   * in the view, and its first text cell if it has one
   */
  rowLabel(row, index) {
    for (const column of this.active_columns()) {
      const value = row[column.key];
      if (typeof value === "string" && value.trim()) {
        return `${index + 1}, ${value}`;
      }
    }
    return `${index + 1}`;
  }
  select(key, state) {
    const current = this.selected().filter((_) => _ !== key);
    this.selected.set(state ? [...current, key] : current);
  }
  selectAll(state) {
    if (!state)
      return this.selected.set([]);
    const current = this.selected();
    const current_set = new Set(current);
    const added = this.selectable_keys().filter((_) => !current_set.has(_));
    this.selected.set([...current, ...added]);
  }
  setSort(key) {
    const current_sort = this.sort();
    if (!current_sort || current_sort.key !== key) {
      this.sort.set({ key, reverse: false });
    } else if (!current_sort.reverse) {
      this.sort.set({ key, reverse: true });
    } else {
      this.sort.set(null);
    }
  }
  setPage(page_value) {
    this.page.set(page_value);
  }
  static {
    this.\u0275fac = function SimpleTableComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SimpleTableComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SimpleTableComponent, selectors: [["simple-table"]], viewQuery: function SimpleTableComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx._rows, _c02, 5)(ctx._header, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, hostVars: 8, hostBindings: function SimpleTableComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("scroll", function SimpleTableComponent_scroll_HostBindingHandler() {
          return ctx.readViewport(true);
        });
      }
      if (rf & 2) {
        \u0275\u0275styleProp("min-width", ctx.virtual_scroll() || ctx.fill() ? null : ctx.min_width() || null);
        \u0275\u0275classProp("virtual-scroll", ctx.virtual_scroll())("fill", ctx.fill() || ctx.virtual_scroll())("wrap", ctx.wrap());
      }
    }, inputs: { data: [1, "data"], columns: [1, "columns"], selectable: [1, "selectable"], row_key: [1, "row_key"], can_select: [1, "can_select"], filter: [1, "filter"], sortable: [1, "sortable"], show_header: [1, "show_header"], selected: [1, "selected"], page_size: [1, "page_size"], virtual_scroll: [1, "virtual_scroll"], fill: [1, "fill"], wrap: [1, "wrap"], min_width: [1, "min_width"], empty_message: [1, "empty_message"], child_template: [1, "child_template"], show_children: [1, "show_children"], expand_children: [1, "expand_children"], filter_on: [1, "filter_on"], error: [1, "error"], loading: [1, "loading"], density: [1, "density"], bordered: [1, "bordered"], group_by: [1, "group_by"], group_template: [1, "group_template"] }, outputs: { selected: "selectedChange", show_children: "show_childrenChange", rowClicked: "rowClicked", retry: "retry" }, ngContentSelectors: _c2, decls: 14, vars: 16, consts: [["cell_content", ""], ["hidden_columns_popup", ""], ["table_header", ""], ["select_all", ""], ["table_row", ""], ["select_row", ""], ["role", "table", 1, "grid", "min-w-min", "border-(--table-border)"], ["table-header", "", "role", "row"], ["aria-hidden", "true", 1, "col-span-full", 3, "height"], [3, "gridColumnStart"], [1, "flex", "items-center", "justify-center", "p-8", "opacity-70", 3, "gridColumnStart"], [1, "bg-base-100", "sticky", "bottom-0", "left-0", "z-30", "flex", "w-full", "max-w-full", "items-center", "justify-end", "gap-1", "px-2", "py-1", "text-sm", 3, "width"], ["row-expander", "", "role", "columnheader", 1, "border-base-300", "flex", "h-8", "items-center", "justify-center", "border-b", "text-xs", 3, "sticky-start", "left", "gridColumn"], ["row-selector", "", "role", "columnheader", 1, "border-base-300", "flex", "h-8", "items-center", "justify-center", "border-b", 3, "sticky-start", "left", "gridColumn"], ["header", "", "role", "columnheader", 1, "border-base-300", "flex", "h-8", "min-w-0", "border-b", "text-xs", "font-medium", 3, "id", "gridColumn", "sticky-start", "sticky-end", "left", "right", "active"], ["row-expander", "", "role", "columnheader", 1, "border-base-300", "flex", "h-8", "items-center", "justify-center", "border-b", "text-xs"], ["customTooltip", "", "xPosition", "start", "yPosition", "top", 3, "content"], ["hidden-columns", "", "type", "button", 1, "flex", "h-6", "min-w-7", "items-center", "justify-center", "rounded-md", "px-1", "text-xs", "font-medium", "tabular-nums"], ["row-selector", "", "role", "columnheader", 1, "border-base-300", "flex", "h-8", "items-center", "justify-center", "border-b"], ["type", "checkbox", 3, "change", "checked", "indeterminate", "disabled"], ["header", "", "role", "columnheader", 1, "border-base-300", "flex", "h-8", "min-w-0", "border-b", "text-xs", "font-medium", 3, "id"], ["type", "button", 1, "flex", "min-w-0", "flex-1", "items-center", "gap-1", "px-3", "text-left", 3, "flex-row-reverse"], [1, "flex", "min-w-0", "flex-1", "items-center", "px-3", 3, "justify-end"], ["type", "button", 1, "flex", "min-w-0", "flex-1", "items-center", "gap-1", "px-3", "text-left", 3, "click"], [1, "truncate", 3, "mouseenter"], ["aria-hidden", "true", 1, "text-[1.25em]"], [1, "flex", "min-w-0", "flex-1", "items-center", "px-3"], ["aria-hidden", "true", 1, "col-span-full"], ["table-group", "", "role", "row", 1, "border-base-300", "col-span-full", "border-b", "text-xs", 3, "top"], ["table-row", "", "role", "row", 3, "click", "keydown.enter", "keydown.space"], ["row-expander", "", "role", "cell", 1, "flex", "min-h-(--table-row-height)", "items-center", "justify-center", "border-(--table-border)", 3, "border-b", "sticky-start", "left", "gridColumn"], ["row-selector", "", "role", "cell", 1, "flex", "min-h-(--table-row-height)", "items-center", "justify-center", "border-(--table-border)", 3, "border-b", "sticky-start", "left", "gridColumn"], ["role", "cell", 1, "flex", "min-h-(--table-row-height)", "items-center", "border-(--table-border)", 3, "justify-between", "justify-end", "tabular-nums", "gridColumn", "border-b", "sticky-start", "sticky-end", "left", "right"], ["row-details", "", 1, "col-span-full", "m-0", "grid", "grid-cols-[repeat(auto-fill,minmax(12rem,1fr))]", "gap-x-6", "gap-y-1", "border-(--table-border)", "py-2", "pr-3", "pl-8", 3, "id", "border-b"], ["child-node", "", 1, "relative", "border-b", "border-(--table-border)", "last:border-t", "last:border-b-0", 3, "gridColumn"], ["table-group", "", "role", "row", 1, "border-base-300", "col-span-full", "border-b", "text-xs"], ["role", "rowheader", 1, "sticky", "left-0", "flex", "min-h-8", "w-fit", "items-center", "gap-2", "px-3"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "font-medium"], [1, "opacity-60"], ["row-expander", "", "role", "cell", 1, "flex", "min-h-(--table-row-height)", "items-center", "justify-center", "border-(--table-border)"], ["type", "button", 1, "hover:bg-base-200", "flex", "size-7", "items-center", "justify-center", "rounded-md"], ["type", "button", 1, "hover:bg-base-200", "flex", "size-7", "items-center", "justify-center", "rounded-md", 3, "click"], ["aria-hidden", "true", 1, "text-xl", "transition-transform", "duration-(--motion-fast)"], ["row-selector", "", "role", "cell", 1, "flex", "min-h-(--table-row-height)", "items-center", "justify-center", "border-(--table-border)", 3, "click"], ["type", "checkbox", 3, "change", "checked", "disabled"], ["role", "cell", 1, "flex", "min-h-(--table-row-height)", "items-center", "border-(--table-border)"], ["row-details", "", 1, "col-span-full", "m-0", "grid", "grid-cols-[repeat(auto-fill,minmax(12rem,1fr))]", "gap-x-6", "gap-y-1", "border-(--table-border)", "py-2", "pr-3", "pl-8", 3, "id"], [1, "min-w-0"], [1, "px-3", "text-xs", "opacity-60"], [1, "m-0", "flex", "min-h-8", "items-center"], ["child-node", "", 1, "relative", "border-b", "border-(--table-border)", "last:border-t", "last:border-b-0"], [3, "retry"], [1, "flex", "items-center", "justify-center", "p-8", "opacity-70"], [1, "px-3", "opacity-50"], [3, "items", "wrap"], [1, "flex", "min-w-0", "px-3", "py-1", "whitespace-nowrap"], [1, "min-w-0", "truncate", "px-3", "py-1"], ["aria-hidden", "true"], [1, "sr-only"], [1, "flex", "min-w-0", "px-3", "py-1", "whitespace-nowrap", 3, "mouseenter"], [1, "truncate"], [1, "shrink-0"], [1, "min-w-0", "truncate", "px-3", "py-1", 3, "mouseenter"], [1, "bg-base-100", "border-base-300", "mt-1", "flex", "w-64", "flex-col", "gap-2", "rounded-lg", "border", "p-3", "text-sm", "shadow-lg"], [1, "m-0", "text-xs", "opacity-70"], [1, "m-0", "flex", "list-none", "flex-col", "gap-1", "p-0"], ["btn", "", "type", "button", 1, "inverse", "min-h-9", "text-sm"], ["btn", "", "type", "button", 1, "inverse", "min-h-9", "text-sm", 3, "click"], [1, "bg-base-100", "sticky", "bottom-0", "left-0", "z-30", "flex", "w-full", "max-w-full", "items-center", "justify-end", "gap-1", "px-2", "py-1", "text-sm"], [1, "px-3", "tabular-nums", "opacity-70"], ["icon", "", "ripple", "", 3, "click", "disabled"]], template: function SimpleTableComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 6);
        \u0275\u0275conditionalCreate(1, SimpleTableComponent_Conditional_1_Template, 6, 2, "div", 7);
        \u0275\u0275conditionalCreate(2, SimpleTableComponent_Conditional_2_Template, 1, 2, "div", 8);
        \u0275\u0275repeaterCreate(3, SimpleTableComponent_For_4_Template, 13, 16, null, null, _forTrack0, true);
        \u0275\u0275conditionalCreate(5, SimpleTableComponent_Conditional_5_Template, 1, 2, "div", 8);
        \u0275\u0275conditionalCreate(6, SimpleTableComponent_Conditional_6_Template, 1, 2, "load-error", 9)(7, SimpleTableComponent_Conditional_7_Template, 3, 6, "div", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275projection(8);
        \u0275\u0275template(9, SimpleTableComponent_ng_template_9_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, SimpleTableComponent_ng_template_11_Template, 8, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275conditionalCreate(13, SimpleTableComponent_Conditional_13_Template, 19, 21, "div", 11);
      }
      if (rf & 2) {
        \u0275\u0275styleProp("grid-template-columns", ctx.column_template())("min-width", ctx.min_width() || null);
        \u0275\u0275classProp("rounded-lg", ctx.bordered())("border", ctx.bordered());
        \u0275\u0275attribute("data-bordered", ctx.bordered() ? "" : null)("data-density", ctx.density())("aria-rowcount", ctx.data_view().length + ctx.groups().count + (ctx.show_header() ? 1 : 0));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.show_header() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.virtual_scroll() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.rendered_data());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.virtual_scroll() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 6 : !ctx.data_view().length ? 7 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.page_size() && !ctx.virtual_scroll() ? 13 : -1);
      }
    }, dependencies: [
      CommonModule,
      NgTemplateOutlet,
      CustomTooltipComponent,
      IconComponent,
      LoadErrorComponent,
      TableListComponent,
      TranslatePipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  --%NS%table-background: var(--%NS%base-100);\n  --%NS%table-tint: color-mix( in srgb, var(--%NS%base-content) 4%, transparent );\n  --%NS%table-header: color-mix( in srgb, var(--%NS%base-content) 4%, var(--%NS%table-background) );\n  --%NS%table-border: color-mix( in srgb, var(--%NS%base-content) 14%, var(--%NS%table-background) );\n}\n[_nghost-%COMP%], \n[_nghost-%COMP%]    > button[_ngcontent-%COMP%] {\n  min-width: 100%;\n}\n[role=table][_ngcontent-%COMP%] {\n  --%NS%table-row-height: 2.5rem;\n}\n[role=table][data-density=comfortable][_ngcontent-%COMP%] {\n  --%NS%table-row-height: 3rem;\n}\n[table-header][_ngcontent-%COMP%], \n[table-row][_ngcontent-%COMP%] {\n  display: contents;\n}\n[role=columnheader][_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n  background-color: var(--%NS%table-header);\n  color: color-mix(in srgb, var(--%NS%base-content) 70%, transparent);\n}\n[data-bordered][_ngcontent-%COMP%]    > [table-header][_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:first-child {\n  border-top-left-radius: 0.5rem;\n}\n[data-bordered][_ngcontent-%COMP%]    > [table-header][_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:last-child {\n  border-top-right-radius: 0.5rem;\n}\n[role=columnheader].active[_ngcontent-%COMP%] {\n  color: var(--%NS%base-content);\n}\n[table-row][_ngcontent-%COMP%] {\n  --%NS%row-tint: transparent;\n}\n[table-row][_ngcontent-%COMP%]:hover {\n  --%NS%row-tint: var(--%NS%table-tint);\n}\n[table-row][data-open][_ngcontent-%COMP%] {\n  --%NS%row-tint: var(--%NS%table-tint);\n}\n[row-details][_ngcontent-%COMP%] {\n  background-image: linear-gradient(var(--%NS%row-tint), var(--%NS%row-tint));\n}\n[row-details][_ngcontent-%COMP%], \n[child-node][_ngcontent-%COMP%] {\n  cursor: auto;\n}\n[table-row][data-selected][_ngcontent-%COMP%] {\n  --%NS%row-tint: color-mix(in srgb, var(--%NS%primary) 9%, transparent);\n}\n[table-row][_ngcontent-%COMP%]    > [role=cell][_ngcontent-%COMP%] {\n  z-index: 10;\n  background-image: linear-gradient(var(--%NS%row-tint), var(--%NS%row-tint));\n}\n[table-group][_ngcontent-%COMP%] {\n  position: sticky;\n  z-index: 15;\n  background-color: color-mix(in srgb, var(--%NS%base-content) 7%, var(--%NS%table-background));\n}\n.sticky-start[_ngcontent-%COMP%], \n.sticky-end[_ngcontent-%COMP%] {\n  position: sticky;\n}\n[table-row][_ngcontent-%COMP%]    > .sticky-start[_ngcontent-%COMP%], \n[table-row][_ngcontent-%COMP%]    > .sticky-end[_ngcontent-%COMP%] {\n  z-index: 12;\n  background-color: var(--%NS%table-background);\n}\n[role=columnheader].sticky-start[_ngcontent-%COMP%], \n[role=columnheader].sticky-end[_ngcontent-%COMP%] {\n  z-index: 30;\n}\n@supports not (animation-timeline: scroll()) {\n  [sticky-edge=start][_ngcontent-%COMP%] {\n    border-right: 1px solid var(--%NS%table-border);\n  }\n  [sticky-edge=end][_ngcontent-%COMP%] {\n    border-left: 1px solid var(--%NS%table-border);\n  }\n}\n@supports (animation-timeline: scroll()) {\n  [sticky-edge=start][_ngcontent-%COMP%] {\n    animation: _ngcontent-%COMP%_table-edge-start linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n  [sticky-edge=end][_ngcontent-%COMP%] {\n    animation: _ngcontent-%COMP%_table-edge-end linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n}\n@keyframes _ngcontent-%COMP%_table-edge-start {\n  from {\n    box-shadow: none;\n  }\n  1%, to {\n    box-shadow: 6px 0 8px -6px color-mix(in srgb, black 30%, transparent);\n  }\n}\n@keyframes _ngcontent-%COMP%_table-edge-end {\n  from, 99% {\n    box-shadow: -6px 0 8px -6px color-mix(in srgb, black 30%, transparent);\n  }\n  to {\n    box-shadow: none;\n  }\n}\n.fill[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n  min-height: 0;\n  min-width: 0;\n  overflow: auto;\n}\n@media print {\n  .fill[_nghost-%COMP%] {\n    height: auto;\n    overflow: visible;\n  }\n}\n.virtual-scroll[_nghost-%COMP%] {\n  overflow-anchor: none;\n}\n.virtual-scroll[_nghost-%COMP%]   [table-header][_ngcontent-%COMP%], \n.virtual-scroll[_nghost-%COMP%]   [table-row][_ngcontent-%COMP%] {\n  display: grid;\n  grid-column: 1 / -1;\n  grid-template-columns: subgrid;\n}\n.virtual-scroll[_nghost-%COMP%]   [table-header][_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n}\n.virtual-scroll[_nghost-%COMP%]   [role=cell][_ngcontent-%COMP%] {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.virtual-scroll[_nghost-%COMP%]   [role=cell][_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  min-width: 0;\n  max-width: 100%;\n}\n[table-row][tabindex][_ngcontent-%COMP%] {\n  display: grid;\n  grid-column: 1 / -1;\n  grid-template-columns: subgrid;\n  outline-offset: -2px;\n}\n[hidden-columns][_ngcontent-%COMP%] {\n  color: var(--%NS%base-content);\n  background-color: color-mix(in srgb, var(--%NS%base-content) 8%, transparent);\n}\n[hidden-columns][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%base-content) 15%, transparent);\n}\n[header][_ngcontent-%COMP%]   icon[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n[header][_ngcontent-%COMP%]:hover   icon[_ngcontent-%COMP%] {\n  opacity: 0.4;\n}\n[header].active[_ngcontent-%COMP%]   icon[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n/*# sourceMappingURL=simple-table.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SimpleTableComponent, [{
    type: Component,
    args: [{ selector: "simple-table", template: `
        <div
            role="table"
            class="grid min-w-min border-(--table-border)"
            [class.rounded-lg]="bordered()"
            [class.border]="bordered()"
            [attr.data-bordered]="bordered() ? '' : null"
            [attr.data-density]="density()"
            [style.gridTemplateColumns]="column_template()"
            [style.minWidth]="min_width() || null"
            [attr.aria-rowcount]="
                data_view().length + groups().count + (show_header() ? 1 : 0)
            "
        >
            @if (show_header()) {
                <div #table_header table-header role="row">
                    @if (expandable()) {
                        <div
                            row-expander
                            role="columnheader"
                            class="border-base-300 flex h-8 items-center justify-center border-b text-xs"
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[0]"
                            [style.gridColumn]="'1 / 2'"
                        >
                            @if (collapsed_columns().length) {
                                <!-- Shows which columns folded, and opens them in every row -->
                                <div
                                    customTooltip
                                    xPosition="start"
                                    yPosition="top"
                                    [content]="hidden_columns_popup"
                                >
                                    <button
                                        hidden-columns
                                        type="button"
                                        class="flex h-6 min-w-7 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums"
                                        [attr.aria-label]="
                                            'COMMON.HIDDEN_COLUMNS'
                                                | translate
                                                    : {
                                                          count: collapsed_columns()
                                                              .length,
                                                      }
                                        "
                                    >
                                        +{{ collapsed_columns().length }}
                                    </button>
                                </div>
                            }
                        </div>
                    }
                    @if (selectable()) {
                        <div
                            row-selector
                            role="columnheader"
                            class="border-base-300 flex h-8 items-center justify-center border-b"
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[expandable() ? 1 : 0]"
                            [style.gridColumn]="
                                gridColumn(expandable() ? 1 : 0)
                            "
                        >
                            <input
                                #select_all
                                type="checkbox"
                                [checked]="all_selected()"
                                [indeterminate]="
                                    selected().length > 0 && !all_selected()
                                "
                                [disabled]="!selectable_keys().length"
                                [attr.aria-label]="
                                    'COMMON.SELECT_ALL' | translate
                                "
                                (change)="selectAll(select_all.checked)"
                            />
                        </div>
                    }
                    @for (
                        column of visible_columns();
                        track column.key + i;
                        let i = $index
                    ) {
                        @let pin = sticky().columns[i];
                        <div
                            header
                            role="columnheader"
                            [id]="'column-' + column.key"
                            class="border-base-300 flex h-8 min-w-0 border-b text-xs font-medium"
                            [style.gridColumn]="gridColumn(lead_count() + i)"
                            [attr.data-align]="column.align || null"
                            [class.sticky-start]="pin.side === 'start'"
                            [class.sticky-end]="pin.side === 'end'"
                            [style.left]="
                                pin.side === 'start' ? pin.offset : null
                            "
                            [style.right]="
                                pin.side === 'end' ? pin.offset : null
                            "
                            [attr.sticky-edge]="pin.edge ? pin.side : null"
                            [attr.aria-sort]="
                                !sortable() || column.sortable === false
                                    ? null
                                    : sort()?.key !== column.key
                                      ? 'none'
                                      : sort()?.reverse
                                        ? 'descending'
                                        : 'ascending'
                            "
                            [class.active]="sort()?.key === column.key"
                        >
                            @if (sortable() && column.sortable !== false) {
                                <button
                                    type="button"
                                    class="flex min-w-0 flex-1 items-center gap-1 px-3 text-left"
                                    [class.flex-row-reverse]="
                                        column.align === 'end'
                                    "
                                    (click)="setSort(column.key)"
                                >
                                    <span
                                        class="truncate"
                                        (mouseenter)="titleIfTruncated($event)"
                                    >
                                        {{ column.name || column.key }}
                                    </span>
                                    <icon
                                        class="text-[1.25em]"
                                        aria-hidden="true"
                                    >
                                        {{
                                            sort()?.key === column.key &&
                                            sort()?.reverse
                                                ? 'arrow_downward'
                                                : 'arrow_upward'
                                        }}
                                    </icon>
                                </button>
                            } @else {
                                <div
                                    class="flex min-w-0 flex-1 items-center px-3"
                                    [class.justify-end]="column.align === 'end'"
                                >
                                    <span
                                        class="truncate"
                                        (mouseenter)="titleIfTruncated($event)"
                                    >
                                        {{ column.name || column.key }}
                                    </span>
                                </div>
                            }
                        </div>
                    }
                </div>
            }
            @if (virtual_scroll()) {
                <div
                    aria-hidden="true"
                    class="col-span-full"
                    [style.height.px]="row_offsets()[virtual_range().start]"
                ></div>
            }
            @for (
                row of rendered_data();
                track rowKey(row) || row;
                let i = $index
            ) {
                @let index = row_offset() + i;
                @let last =
                    virtual_scroll()
                        ? index === data_view().length - 1
                        : i === rendered_data().length - 1;
                @let group = groups().starts.get(index);
                @if (group) {
                    <div
                        table-group
                        role="row"
                        class="border-base-300 col-span-full border-b text-xs"
                        [style.top]="show_header() ? '2rem' : '0'"
                        [attr.aria-rowindex]="
                            index +
                            (show_header() ? 1 : 0) +
                            groups().before[index]
                        "
                    >
                        <div
                            role="rowheader"
                            class="sticky left-0 flex min-h-8 w-fit items-center gap-2 px-3"
                            [attr.aria-colspan]="column_count()"
                        >
                            @if (group_template()) {
                                <ng-container
                                    *ngTemplateOutlet="
                                        group_template();
                                        context: {
                                            $implicit: group.key,
                                            key: group.key,
                                            rows: group.rows,
                                        }
                                    "
                                ></ng-container>
                            } @else {
                                <span class="font-medium">{{ group.key }}</span>
                                <span class="opacity-60">
                                    {{ group.rows.length }}
                                </span>
                            }
                        </div>
                    </div>
                }
                @let open = expandable() && isOpen(row);
                <div
                    #table_row
                    table-row
                    role="row"
                    [attr.data-row-index]="index"
                    [attr.data-open]="open ? '' : null"
                    [attr.data-selected]="
                        selectable() && selected_keys().has(rowKey(row))
                            ? ''
                            : null
                    "
                    [attr.aria-rowindex]="
                        index +
                        (show_header() ? 2 : 1) +
                        (groups().before[index] || 0)
                    "
                    [attr.tabindex]="clickable_rows ? 0 : null"
                    [class.cursor-pointer]="clickable_rows || canExpand(row)"
                    (click)="activateRow($event, row)"
                    (keydown.enter)="activateRow($event, row)"
                    (keydown.space)="activateRow($event, row)"
                >
                    @if (expandable()) {
                        <div
                            row-expander
                            role="cell"
                            class="flex min-h-(--table-row-height) items-center justify-center border-(--table-border)"
                            [class.border-b]="
                                open ? !collapsed_columns().length : !last
                            "
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[0]"
                            [style.gridColumn]="'1 / 2'"
                        >
                            @if (
                                collapsed_columns().length || hasChildren(row)
                            ) {
                                <button
                                    type="button"
                                    class="hover:bg-base-200 flex size-7 items-center justify-center rounded-md"
                                    [attr.aria-expanded]="open"
                                    [attr.aria-controls]="
                                        collapsed_columns().length
                                            ? 'row-details-' + index
                                            : null
                                    "
                                    [attr.aria-label]="
                                        (open
                                            ? 'COMMON.HIDE_DETAILS'
                                            : 'COMMON.SHOW_DETAILS'
                                        ) | translate
                                    "
                                    (click)="toggleDetails(row)"
                                >
                                    <icon
                                        class="text-xl transition-transform duration-(--motion-fast)"
                                        [class.rotate-90]="open"
                                        aria-hidden="true"
                                    >
                                        chevron_right
                                    </icon>
                                </button>
                            }
                        </div>
                    }
                    @if (selectable()) {
                        @let key = rowKey(row);
                        <div
                            row-selector
                            role="cell"
                            class="flex min-h-(--table-row-height) items-center justify-center border-(--table-border)"
                            [class.border-b]="
                                open ? !collapsed_columns().length : !last
                            "
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[expandable() ? 1 : 0]"
                            [style.gridColumn]="
                                gridColumn(expandable() ? 1 : 0)
                            "
                            (click)="$event.stopPropagation()"
                        >
                            <input
                                #select_row
                                type="checkbox"
                                [checked]="selected_keys().has(key)"
                                [disabled]="!can_select()(row)"
                                [attr.aria-label]="
                                    ('COMMON.SELECT_ROW' | translate) +
                                    ' ' +
                                    rowLabel(row, index)
                                "
                                (change)="select(key, select_row.checked)"
                            />
                        </div>
                    }
                    @for (
                        column of visible_columns();
                        track column.key + j;
                        let j = $index
                    ) {
                        @let pin = sticky().columns[j];
                        <div
                            role="cell"
                            class="flex min-h-(--table-row-height) items-center border-(--table-border)"
                            [class.justify-between]="column.align !== 'end'"
                            [class.justify-end]="column.align === 'end'"
                            [class.tabular-nums]="column.align === 'end'"
                            [style.gridColumn]="gridColumn(lead_count() + j)"
                            [class.border-b]="
                                open ? !collapsed_columns().length : !last
                            "
                            [class.sticky-start]="pin.side === 'start'"
                            [class.sticky-end]="pin.side === 'end'"
                            [style.left]="
                                pin.side === 'start' ? pin.offset : null
                            "
                            [style.right]="
                                pin.side === 'end' ? pin.offset : null
                            "
                            [attr.sticky-edge]="pin.edge ? pin.side : null"
                        >
                            <ng-container
                                *ngTemplateOutlet="
                                    cell_content;
                                    context: { column: column, row: row, i: i }
                                "
                            ></ng-container>
                        </div>
                    }
                    @if (open && collapsed_columns().length) {
                        <dl
                            row-details
                            [id]="'row-details-' + index"
                            class="col-span-full m-0 grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-6 gap-y-1 border-(--table-border) py-2 pr-3 pl-8"
                            [class.border-b]="!last"
                        >
                            @for (column of collapsed_columns(); track $index) {
                                <div class="min-w-0">
                                    <dt class="px-3 text-xs opacity-60">
                                        {{ column.name || column.key }}
                                    </dt>
                                    <dd class="m-0 flex min-h-8 items-center">
                                        <ng-container
                                            *ngTemplateOutlet="
                                                cell_content;
                                                context: {
                                                    column: column,
                                                    row: row,
                                                    i: i,
                                                    details: true,
                                                }
                                            "
                                        ></ng-container>
                                    </dd>
                                </div>
                            }
                        </dl>
                    }
                    @if (
                        show_children()[row['id']] &&
                        child_template() &&
                        (!expand_children() || hasChildren(row))
                    ) {
                        <!-- Virtual scroll makes rows again as they scroll into view -->
                        <div
                            child-node
                            [animate.enter]="
                                virtual_scroll() ? '' : 'motion-drop-in'
                            "
                            [style.gridColumn]="'span ' + column_count()"
                            class="relative border-b border-(--table-border) last:border-t last:border-b-0"
                        >
                            <ng-container
                                *ngTemplateOutlet="
                                    child_template();
                                    context: {
                                        first:
                                            i === 0 &&
                                            (!virtual_scroll() ||
                                                row_offset() === 0),
                                        last:
                                            i === rendered_data().length - 1 &&
                                            (!virtual_scroll() ||
                                                i + row_offset() ===
                                                    data_view().length - 1),
                                        index: i + row_offset(),
                                        row: row,
                                    }
                                "
                            ></ng-container>
                        </div>
                    }
                </div>
            }
            @if (virtual_scroll()) {
                <div
                    aria-hidden="true"
                    class="col-span-full"
                    [style.height.px]="
                        row_offsets()[data_view().length] -
                        row_offsets()[virtual_range().end]
                    "
                ></div>
            }
            @if (error()) {
                <load-error
                    [style.gridColumnStart]="'span ' + column_count()"
                    (retry)="retry.emit()"
                />
            } @else if (!data_view().length) {
                <div
                    [style.gridColumnStart]="'span ' + column_count()"
                    class="flex items-center justify-center p-8 opacity-70"
                    animate.enter="motion-fade-in"
                    [attr.aria-busy]="loading() || null"
                >
                    {{
                        loading()
                            ? ('COMMON.LOADING' | translate)
                            : empty_message()
                    }}
                </div>
            }
        </div>
        <!-- Content after the rows, e.g. a load-more sentinel. It scrolls with
             the rows when the table scrolls itself. -->
        <ng-content />
        <!-- Content of one cell. Rows and the row details use it. -->
        <ng-template
            #cell_content
            let-column="column"
            let-row="row"
            let-i="i"
            let-details="details"
        >
            @switch (columnType(column)) {
                @default {
                    @let value =
                        column.key === '_index'
                            ? (row[column.key] ?? i + 1 + row_offset())
                            : cellValue(column, row);
                    @if (isEmptyValue(value)) {
                        <span class="px-3 opacity-50">
                            @if (column.empty) {
                                {{ column.empty }}
                            } @else {
                                <span aria-hidden="true">&mdash;</span>
                                <span class="sr-only">
                                    {{ 'COMMON.EMPTY' | translate }}
                                </span>
                            }
                        </span>
                    } @else if (isList(value)) {
                        <table-list
                            [items]="value"
                            [wrap]="!!details || wrap()"
                        />
                    } @else if (column.truncate === 'middle') {
                        @let parts = splitMiddle(value + '');
                        <span
                            class="flex min-w-0 px-3 py-1 whitespace-nowrap"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            <span class="truncate">{{ parts[0] }}</span>
                            <span class="shrink-0">{{ parts[1] }}</span>
                        </span>
                    } @else {
                        <span
                            class="min-w-0 truncate px-3 py-1"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            {{ value }}
                        </span>
                    }
                }
                @case ('template') {
                    <ng-container
                        *ngTemplateOutlet="
                            template(column);
                            context: {
                                first:
                                    i === 0 &&
                                    (!virtual_scroll() || row_offset() === 0),
                                last:
                                    i === rendered_data().length - 1 &&
                                    (!virtual_scroll() ||
                                        i + row_offset() ===
                                            data_view().length - 1),
                                index: i + row_offset(),
                                data: cellValue(column, row),
                                row: row,
                                key: column.key,
                                name: column.name || column.key,
                            }
                        "
                    ></ng-container>
                }
            }
        </ng-template>
        <!-- Popup of the header "+N" button: the folded columns -->
        <ng-template #hidden_columns_popup>
            <div
                class="bg-base-100 border-base-300 mt-1 flex w-64 flex-col gap-2 rounded-lg border p-3 text-sm shadow-lg"
            >
                <p class="m-0 text-xs opacity-70">
                    {{ 'COMMON.HIDDEN_COLUMNS_INFO' | translate }}
                </p>
                <ul class="m-0 flex list-none flex-col gap-1 p-0">
                    @for (column of collapsed_columns(); track $index) {
                        <li class="truncate">
                            {{ column.name || column.key }}
                        </li>
                    }
                </ul>
                @if (!expand_children()) {
                    <button
                        btn
                        type="button"
                        class="inverse min-h-9 text-sm"
                        (click)="toggleAllDetails()"
                    >
                        {{
                            (all_open()
                                ? 'COMMON.HIDE_ALL_DETAILS'
                                : 'COMMON.SHOW_ALL_DETAILS'
                            ) | translate
                        }}
                    </button>
                }
            </div>
        </ng-template>
        @if (page_size() && !virtual_scroll()) {
            <div
                class="bg-base-100 sticky bottom-0 left-0 z-30 flex w-full max-w-full items-center justify-end gap-1 px-2 py-1 text-sm"
                [style.width]="min_width() ? '100cqw' : null"
            >
                <div class="px-3 tabular-nums opacity-70">
                    {{ total_count() ? page() * (page_size() || 9999) + 1 : 0 }}
                    &ndash;
                    {{
                        (page() + 1) * (page_size() || 9999) > total_count()
                            ? total_count()
                            : (page() + 1) * (page_size() || 9999)
                    }}
                    of {{ total_count() }}
                </div>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.FIRST_PAGE' | translate"
                    [disabled]="page() === 0"
                    (click)="setPage(0)"
                >
                    <icon>first_page</icon>
                </button>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.PREVIOUS' | translate"
                    [disabled]="page() === 0"
                    (click)="setPage(page() - 1)"
                >
                    <icon>chevron_left</icon>
                </button>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.NEXT' | translate"
                    [disabled]="page() >= total_pages() - 1"
                    (click)="setPage(page() + 1)"
                >
                    <icon>chevron_right</icon>
                </button>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.LAST_PAGE' | translate"
                    [disabled]="page() >= total_pages() - 1"
                    (click)="setPage(total_pages() - 1)"
                >
                    <icon>last_page</icon>
                </button>
            </div>
        }
    `, host: {
      "[style.min-width]": "virtual_scroll() || fill() ? null : min_width() || null",
      "[class.virtual-scroll]": "virtual_scroll()",
      "[class.fill]": "fill() || virtual_scroll()",
      "[class.wrap]": "wrap()",
      "(scroll)": "readViewport(true)"
    }, imports: [
      CommonModule,
      CustomTooltipComponent,
      TranslatePipe,
      IconComponent,
      LoadErrorComponent,
      TableListComponent
    ], styles: ["/* angular:styles/component:css;78351987e23423237203df371cece12a605965a23e0bd7b813f5b0acbba85f81;/home/runner/work/user-interfaces/user-interfaces/libs/components/src/lib/simple-table.component.ts */\n:host {\n  display: block;\n  --table-background: var(--base-100);\n  --table-tint: color-mix( in srgb, var(--base-content) 4%, transparent );\n  --table-header: color-mix( in srgb, var(--base-content) 4%, var(--table-background) );\n  --table-border: color-mix( in srgb, var(--base-content) 14%, var(--table-background) );\n}\n:host,\n:host > button {\n  min-width: 100%;\n}\n[role=table] {\n  --table-row-height: 2.5rem;\n}\n[role=table][data-density=comfortable] {\n  --table-row-height: 3rem;\n}\n[table-header],\n[table-row] {\n  display: contents;\n}\n[role=columnheader] {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n  background-color: var(--table-header);\n  color: color-mix(in srgb, var(--base-content) 70%, transparent);\n}\n[data-bordered] > [table-header] > :first-child {\n  border-top-left-radius: 0.5rem;\n}\n[data-bordered] > [table-header] > :last-child {\n  border-top-right-radius: 0.5rem;\n}\n[role=columnheader].active {\n  color: var(--base-content);\n}\n[table-row] {\n  --row-tint: transparent;\n}\n[table-row]:hover {\n  --row-tint: var(--table-tint);\n}\n[table-row][data-open] {\n  --row-tint: var(--table-tint);\n}\n[row-details] {\n  background-image: linear-gradient(var(--row-tint), var(--row-tint));\n}\n[row-details],\n[child-node] {\n  cursor: auto;\n}\n[table-row][data-selected] {\n  --row-tint: color-mix(in srgb, var(--primary) 9%, transparent);\n}\n[table-row] > [role=cell] {\n  z-index: 10;\n  background-image: linear-gradient(var(--row-tint), var(--row-tint));\n}\n[table-group] {\n  position: sticky;\n  z-index: 15;\n  background-color: color-mix(in srgb, var(--base-content) 7%, var(--table-background));\n}\n.sticky-start,\n.sticky-end {\n  position: sticky;\n}\n[table-row] > .sticky-start,\n[table-row] > .sticky-end {\n  z-index: 12;\n  background-color: var(--table-background);\n}\n[role=columnheader].sticky-start,\n[role=columnheader].sticky-end {\n  z-index: 30;\n}\n@supports not (animation-timeline: scroll()) {\n  [sticky-edge=start] {\n    border-right: 1px solid var(--table-border);\n  }\n  [sticky-edge=end] {\n    border-left: 1px solid var(--table-border);\n  }\n}\n@supports (animation-timeline: scroll()) {\n  [sticky-edge=start] {\n    animation: table-edge-start linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n  [sticky-edge=end] {\n    animation: table-edge-end linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n}\n@keyframes table-edge-start {\n  from {\n    box-shadow: none;\n  }\n  1%, to {\n    box-shadow: 6px 0 8px -6px color-mix(in srgb, black 30%, transparent);\n  }\n}\n@keyframes table-edge-end {\n  from, 99% {\n    box-shadow: -6px 0 8px -6px color-mix(in srgb, black 30%, transparent);\n  }\n  to {\n    box-shadow: none;\n  }\n}\n:host.fill {\n  display: block;\n  height: 100%;\n  min-height: 0;\n  min-width: 0;\n  overflow: auto;\n}\n@media print {\n  :host.fill {\n    height: auto;\n    overflow: visible;\n  }\n}\n:host.virtual-scroll {\n  overflow-anchor: none;\n}\n:host.virtual-scroll [table-header],\n:host.virtual-scroll [table-row] {\n  display: grid;\n  grid-column: 1 / -1;\n  grid-template-columns: subgrid;\n}\n:host.virtual-scroll [table-header] {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n}\n:host.virtual-scroll [role=cell] {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n:host.virtual-scroll [role=cell] > * {\n  min-width: 0;\n  max-width: 100%;\n}\n[table-row][tabindex] {\n  display: grid;\n  grid-column: 1 / -1;\n  grid-template-columns: subgrid;\n  outline-offset: -2px;\n}\n[hidden-columns] {\n  color: var(--base-content);\n  background-color: color-mix(in srgb, var(--base-content) 8%, transparent);\n}\n[hidden-columns]:hover {\n  background-color: color-mix(in srgb, var(--base-content) 15%, transparent);\n}\n[header] icon {\n  opacity: 0;\n}\n[header]:hover icon {\n  opacity: 0.4;\n}\n[header].active icon {\n  opacity: 1;\n}\n/*# sourceMappingURL=simple-table.component.css.map */\n"] }]
  }], () => [], { data: [{ type: Input, args: [{ isSignal: true, alias: "data", required: false }] }], columns: [{ type: Input, args: [{ isSignal: true, alias: "columns", required: false }] }], selectable: [{ type: Input, args: [{ isSignal: true, alias: "selectable", required: false }] }], row_key: [{ type: Input, args: [{ isSignal: true, alias: "row_key", required: false }] }], can_select: [{ type: Input, args: [{ isSignal: true, alias: "can_select", required: false }] }], filter: [{ type: Input, args: [{ isSignal: true, alias: "filter", required: false }] }], sortable: [{ type: Input, args: [{ isSignal: true, alias: "sortable", required: false }] }], show_header: [{ type: Input, args: [{ isSignal: true, alias: "show_header", required: false }] }], selected: [{ type: Input, args: [{ isSignal: true, alias: "selected", required: false }] }, { type: Output, args: ["selectedChange"] }], page_size: [{ type: Input, args: [{ isSignal: true, alias: "page_size", required: false }] }], virtual_scroll: [{ type: Input, args: [{ isSignal: true, alias: "virtual_scroll", required: false }] }], fill: [{ type: Input, args: [{ isSignal: true, alias: "fill", required: false }] }], wrap: [{ type: Input, args: [{ isSignal: true, alias: "wrap", required: false }] }], min_width: [{ type: Input, args: [{ isSignal: true, alias: "min_width", required: false }] }], empty_message: [{ type: Input, args: [{ isSignal: true, alias: "empty_message", required: false }] }], child_template: [{ type: Input, args: [{ isSignal: true, alias: "child_template", required: false }] }], show_children: [{ type: Input, args: [{ isSignal: true, alias: "show_children", required: false }] }, { type: Output, args: ["show_childrenChange"] }], expand_children: [{ type: Input, args: [{ isSignal: true, alias: "expand_children", required: false }] }], filter_on: [{ type: Input, args: [{ isSignal: true, alias: "filter_on", required: false }] }], error: [{ type: Input, args: [{ isSignal: true, alias: "error", required: false }] }], loading: [{ type: Input, args: [{ isSignal: true, alias: "loading", required: false }] }], density: [{ type: Input, args: [{ isSignal: true, alias: "density", required: false }] }], bordered: [{ type: Input, args: [{ isSignal: true, alias: "bordered", required: false }] }], group_by: [{ type: Input, args: [{ isSignal: true, alias: "group_by", required: false }] }], group_template: [{ type: Input, args: [{ isSignal: true, alias: "group_template", required: false }] }], rowClicked: [{ type: Output, args: ["rowClicked"] }], retry: [{ type: Output, args: ["retry"] }], _rows: [{ type: ViewChildren, args: ["table_row", { isSignal: true }] }], _header: [{ type: ViewChild, args: ["table_header", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SimpleTableComponent, { className: "SimpleTableComponent", filePath: "libs/components/src/lib/simple-table.component.ts", lineNumber: 1081 });
})();

export {
  LoadErrorComponent,
  rowSearchText,
  SimpleTableComponent
};
//# debugId=3f2da45a-0f13-5731-8a31-27dba8d92b0c
//# sourceMappingURL=chunk-S4T36BBQ.js.map
