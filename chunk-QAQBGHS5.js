import {
  PaymentAmountPipe,
  toMajorUnits,
  toMinorUnits,
  unitKey
} from "./chunk-MBCCEADV.js";
import {
  PaymentsService
} from "./chunk-LC6BQT6L.js";
import {
  SpinnerComponent
} from "./chunk-FC7223TD.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-KWEZX3IX.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-AZJ7RNJD.js";
import {
  FormFieldComponent
} from "./chunk-EHC7T2Y5.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor,
  RequiredValidator
} from "./chunk-MQYKH4JQ.js";
import {
  TranslatePipe
} from "./chunk-BWI54VB4.js";
import {
  IconComponent
} from "./chunk-SLQ3T2H6.js";
import {
  currentUser
} from "./chunk-CBRW5ADZ.js";
import {
  errorMessage,
  i18n
} from "./chunk-NWTPQOKH.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-ICWHD4I6.js";
import {
  Component,
  DatePipe,
  Input,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-BKC3Q4R6.js";

// libs/payments/src/lib/payment-status.component.ts
var INFO = "bg-info/15 border-info";
var SUCCESS = "bg-success/15 border-success";
var WARNING = "bg-warning/20 border-warning";
var ERROR = "bg-error/15 border-error";
var NEUTRAL = "bg-base-200 border-base-300";
var STATUS_CLASSES = {
  pending: NEUTRAL,
  requires_action: WARNING,
  authorized: INFO,
  succeeded: SUCCESS,
  partially_refunded: WARNING,
  refunded: NEUTRAL,
  cancelled: NEUTRAL,
  failed: ERROR,
  requested: WARNING,
  draft: NEUTRAL,
  open: INFO,
  paid: SUCCESS,
  void: NEUTRAL
};
var PaymentStatusComponent = class _PaymentStatusComponent {
  constructor() {
    this.status = input.required(
      ...ngDevMode ? [{ debugName: "status" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.label = computed(
      () => `PAYMENTS.STATUS_${this.status().toUpperCase()}`,
      ...ngDevMode ? [{ debugName: "label" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.classes = computed(
      () => STATUS_CLASSES[this.status()] || NEUTRAL,
      ...ngDevMode ? [{ debugName: "classes" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function PaymentStatusComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentStatusComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentStatusComponent, selectors: [["payment-status"]], inputs: { status: [1, "status"] }, decls: 3, vars: 5, consts: [[1, "text-base-content", "inline-block", "rounded-full", "border", "px-2", "py-0.5", "text-xs", "whitespace-nowrap"]], template: function PaymentStatusComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "span", 0);
        \u0275\u0275text(1);
        \u0275\u0275pipe(2, "translate");
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.classes());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, ctx.label()), " ");
      }
    }, dependencies: [TranslatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentStatusComponent, [{
    type: Component,
    args: [{
      selector: "payment-status",
      template: `
        <span
            class="text-base-content inline-block rounded-full border px-2 py-0.5 text-xs whitespace-nowrap"
            [class]="classes()"
        >
            {{ label() | translate }}
        </span>
    `,
      imports: [TranslatePipe]
    }]
  }], null, { status: [{ type: Input, args: [{ isSignal: true, alias: "status", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentStatusComponent, { className: "PaymentStatusComponent", filePath: "libs/payments/src/lib/payment-status.component.ts", lineNumber: 46 });
})();

// libs/payments/src/lib/payment-details-modal.component.ts
var _c0 = (a0) => ({ amount: a0 });
function PaymentDetailsModalComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 4);
    \u0275\u0275element(1, "app-spinner", 5);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.loading());
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 6)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "label", 8);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-form-field", 9)(9, "input", 10);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentDetailsModalComponent_Conditional_10_Case_0_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.billing_name, $event) || (ctx_r0.billing_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div")(11, "label", 11);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "app-form-field", 9)(15, "input", 12);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentDetailsModalComponent_Conditional_10_Case_0_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.billing_email, $event) || (ctx_r0.billing_email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div")(17, "label", 13);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "app-form-field", 9)(21, "input", 14);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentDetailsModalComponent_Conditional_10_Case_0_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.billing_company, $event) || (ctx_r0.billing_company = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div")(23, "label", 15);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "app-form-field", 9)(27, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentDetailsModalComponent_Conditional_10_Case_0_Template_input_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.billing_tax_id, $event) || (ctx_r0.billing_tax_id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div")(29, "label", 17);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "app-form-field", 9)(33, "textarea", 18);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentDetailsModalComponent_Conditional_10_Case_0_Template_textarea_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.billing_address, $event) || (ctx_r0.billing_address = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "footer", 19)(35, "button", 20);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_0_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.view.set("details"));
    });
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 21);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_0_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.requestInvoice());
    });
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 14, "PAYMENTS.INVOICE_DETAILS_INFO"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 16, "FORM.NAME"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.billing_name);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 18, "FORM.EMAIL"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.billing_email);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 20, "PAYMENTS.COMPANY"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.billing_company);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 22, "PAYMENTS.TAX_ID"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.billing_tax_id);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 24, "PAYMENTS.BILLING_ADDRESS"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.billing_address);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 26, "COMMON.BACK"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.billing_name() || !ctx_r0.billing_email());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 28, ctx_r0.privileged() ? "PAYMENTS.SEND_INVOICE" : "PAYMENTS.REQUEST_INVOICE"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 6)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "amount");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "label", 22);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-form-field", 9)(10, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentDetailsModalComponent_Conditional_10_Case_1_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.refund_amount, $event) || (ctx_r0.refund_amount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div")(12, "label", 24);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "app-form-field", 9)(16, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function PaymentDetailsModalComponent_Conditional_10_Case_1_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.refund_reason, $event) || (ctx_r0.refund_reason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "footer", 19)(18, "button", 20);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.view.set("details"));
    });
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 26);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_1_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.refund());
    });
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 14, "PAYMENTS.REFUND_INFO", \u0275\u0275pureFunction1(25, _c0, \u0275\u0275pipeBind2(3, 11, ctx_r0.refundable(), ctx_r0.payment().currency))), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 17, "PAYMENTS.REFUND_AMOUNT"));
    \u0275\u0275advance(3);
    \u0275\u0275property("max", ctx_r0.refundable_major())("disabled", ctx_r0.refund_unsettled());
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.refund_amount);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 19, "PAYMENTS.REFUND_REASON"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.refund_unsettled());
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.refund_reason);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 21, "COMMON.BACK"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.valid_refund());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 23, "PAYMENTS.REFUND"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dt", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "amount");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "PAYMENTS.REFUNDED"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 4, ctx_r0.payment().amount_refunded, ctx_r0.payment().currency), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dt", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 41);
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "span", 29);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "PAYMENTS.USER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.payment().user_name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.payment().user_email);
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dt", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 42);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const method_r4 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "PAYMENTS.METHOD"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", method_r4.brand || method_r4.type, " \u2022\u2022\u2022\u2022 ", method_r4.last4, " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dt", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ref_r5 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "PAYMENTS.REFERENCE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ref_r5.type, " ", ref_r5.id, " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 43)(1, "div", 44)(2, "div", 41);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 45);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "amount");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "amount");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r6.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", item_r6.quantity, " \xD7 ", \u0275\u0275pipeBind2(6, 5, item_r6.unit_amount, ctx_r0.payment().currency), " ", \u0275\u0275pipeBind1(7, 8, ctx_r0.unit_key(item_r6.unit)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 10, item_r6.amount, ctx_r0.payment().currency), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 32);
    \u0275\u0275repeaterCreate(1, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_22_For_2_Template, 11, 13, "li", 43, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.payment().items);
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_23_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 47);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const inv_r7 = \u0275\u0275nextContext();
    \u0275\u0275property("href", inv_r7.pdf_url || inv_r7.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "PAYMENTS.VIEW_INVOICE"));
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "icon", 46);
    \u0275\u0275text(2, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44)(4, "div", 30);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 45);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(10, "payment-status", 2);
    \u0275\u0275conditionalCreate(11, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_23_Conditional_11_Template, 4, 4, "a", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const inv_r7 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(6, 5, "PAYMENTS.INVOICE"), " ", inv_r7.number, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 7, inv_r7.created_at * 1e3, "mediumDate"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("status", inv_r7.status);
    \u0275\u0275advance();
    \u0275\u0275conditional(inv_r7.pdf_url || inv_r7.url ? 11 : -1);
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.capture());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "PAYMENTS.CAPTURE_PAYMENT"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.complete());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "PAYMENTS.COMPLETE_PAYMENT"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 37);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("href", ctx_r0.payment().receipt_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "PAYMENTS.VIEW_RECEIPT"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.sendInvoice());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "PAYMENTS.SEND_INVOICE"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 51);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.view.set("invoice"));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r0.privileged() ? "PAYMENTS.SEND_INVOICE" : "PAYMENTS.REQUEST_INVOICE"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_30_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openRefund());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "PAYMENTS.REFUND"), " ");
  }
}
function PaymentDetailsModalComponent_Conditional_10_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 27)(1, "dl", 28)(2, "dt", 29);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "dd", 30);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "amount");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_8_Template, 6, 7);
    \u0275\u0275elementStart(9, "dt", 29);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "dd");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_15_Template, 7, 5);
    \u0275\u0275conditionalCreate(16, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_16_Template, 5, 5);
    \u0275\u0275conditionalCreate(17, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_17_Template, 5, 5);
    \u0275\u0275elementStart(18, "dt", 29);
    \u0275\u0275text(19, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "dd", 31);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(22, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_22_Template, 3, 0, "ul", 32);
    \u0275\u0275conditionalCreate(23, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_23_Template, 12, 10, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "footer", 34);
    \u0275\u0275conditionalCreate(25, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_25_Template, 3, 3, "button", 35);
    \u0275\u0275conditionalCreate(26, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_26_Template, 3, 3, "button", 36);
    \u0275\u0275conditionalCreate(27, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_27_Template, 3, 4, "a", 37);
    \u0275\u0275conditionalCreate(28, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_28_Template, 3, 3, "button", 38)(29, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_29_Template, 3, 3, "button", 39);
    \u0275\u0275conditionalCreate(30, PaymentDetailsModalComponent_Conditional_10_Case_2_Conditional_30_Template, 3, 3, "button", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    let tmp_12_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 16, "PAYMENTS.AMOUNT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 18, ctx_r0.payment().amount, ctx_r0.payment().currency), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.payment().amount_refunded > 0 ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 21, "PAYMENTS.DATE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(14, 23, ctx_r0.payment().created_at * 1e3, "medium"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.privileged() ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r0.payment().payment_method) ? 16 : -1, tmp_8_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r0.payment().reference) ? 17 : -1, tmp_9_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.payment().id, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.payment().items.length ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = ctx_r0.invoice()) ? 23 : -1, tmp_12_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.can_capture() ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.can_complete() ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.payment().receipt_url ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.can_send_invoice() ? 28 : ctx_r0.can_request_invoice() ? 29 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.can_refund() ? 30 : -1);
  }
}
function PaymentDetailsModalComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PaymentDetailsModalComponent_Conditional_10_Case_0_Template, 41, 30)(1, PaymentDetailsModalComponent_Conditional_10_Case_1_Template, 24, 27)(2, PaymentDetailsModalComponent_Conditional_10_Case_2_Template, 31, 26);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.view()) === "invoice" ? 0 : tmp_1_0 === "refund" ? 1 : 2);
  }
}
var PaymentDetailsModalComponent = class _PaymentDetailsModalComponent {
  constructor() {
    this._payments = inject(PaymentsService);
    this._ref = inject(DialogRef);
    this._data = inject(DIALOG_DATA);
    this.unit_key = unitKey;
    this.payment = signal(
      this._data.payment,
      ...ngDevMode ? [{ debugName: "payment" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.invoice = signal(
      null,
      ...ngDevMode ? [{ debugName: "invoice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.view = signal(
      "details",
      ...ngDevMode ? [{ debugName: "view" }] : (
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
    this.privileged = this._payments.privileged;
    this.billing_name = signal(
      "",
      ...ngDevMode ? [{ debugName: "billing_name" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.billing_email = signal(
      "",
      ...ngDevMode ? [{ debugName: "billing_email" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.billing_company = signal(
      "",
      ...ngDevMode ? [{ debugName: "billing_company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.billing_tax_id = signal(
      "",
      ...ngDevMode ? [{ debugName: "billing_tax_id" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.billing_address = signal(
      "",
      ...ngDevMode ? [{ debugName: "billing_address" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.refund_amount = signal(
      null,
      ...ngDevMode ? [{ debugName: "refund_amount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.refund_reason = signal(
      "",
      ...ngDevMode ? [{ debugName: "refund_reason" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.refund_unsettled = signal(
      false,
      ...ngDevMode ? [{ debugName: "refund_unsettled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._refund_id = "";
    this.refundable = computed(
      () => this.payment().amount - this.payment().amount_refunded,
      ...ngDevMode ? [{ debugName: "refundable" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.refundable_major = computed(
      () => toMajorUnits(this.refundable(), this.payment().currency),
      ...ngDevMode ? [{ debugName: "refundable_major" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.valid_refund = computed(
      () => {
        const amount = this.refund_amount();
        return amount === null || amount > 0 && amount <= this.refundable_major();
      },
      ...ngDevMode ? [{ debugName: "valid_refund" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_request_invoice = computed(
      () => this._payments.hasCapability("invoices") && !this.invoice() && ["succeeded", "partially_refunded"].includes(this.payment().status),
      ...ngDevMode ? [{ debugName: "can_request_invoice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_send_invoice = computed(
      () => {
        const status = this.invoice()?.status;
        return this.privileged() && (status === "requested" || status === "draft");
      },
      ...ngDevMode ? [{ debugName: "can_send_invoice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_complete = computed(
      () => {
        const payment = this.payment();
        return payment.user_email === currentUser()?.email && !!payment.reference && (payment.status === "pending" || payment.status === "requires_action");
      },
      ...ngDevMode ? [{ debugName: "can_complete" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_capture = computed(
      () => {
        const payment = this.payment();
        return this.privileged() && !!this._data.reference && !payment.reference && payment.status === "authorized";
      },
      ...ngDevMode ? [{ debugName: "can_capture" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.can_refund = computed(
      () => this.privileged() && this._payments.hasCapability("refunds") && this.refundable() > 0 && ["succeeded", "partially_refunded"].includes(this.payment().status),
      ...ngDevMode ? [{ debugName: "can_refund" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  async ngOnInit() {
    const payment = this.payment();
    const is_self = payment.user_email === currentUser()?.email;
    this.billing_name.set(is_self ? currentUser().name : payment.user_name);
    this.billing_email.set(payment.user_email);
    if (!this._payments.hasCapability("invoices"))
      return;
    const page = await this._payments.call("list_invoices", { payment_id: payment.id, limit: 1 }).catch(() => null);
    if (!this.invoice())
      this.invoice.set(page?.items[0] ?? null);
  }
  /** Request an invoice. Privileged users also send it */
  async requestInvoice() {
    const billing = {
      name: this.billing_name(),
      email: this.billing_email(),
      company: this.billing_company() || void 0,
      tax_id: this.billing_tax_id() || void 0,
      address: this.billing_address() || void 0
    };
    await this._run("PAYMENTS.REQUESTING_INVOICE", async () => {
      let invoice = await this._payments.call("request_invoice", this.payment().id, billing);
      this.invoice.set(invoice);
      this.view.set("details");
      const unsent = invoice.status === "requested" || invoice.status === "draft";
      if (this.privileged() && unsent) {
        invoice = await this._payments.call("send_invoice", invoice.id, billing.email);
        this.invoice.set(invoice);
      }
      notifySuccess(i18n(this.privileged() ? "PAYMENTS.INVOICE_SENT" : "PAYMENTS.INVOICE_REQUESTED"));
    });
  }
  async sendInvoice() {
    const invoice = this.invoice();
    if (!invoice)
      return;
    await this._run("PAYMENTS.SENDING_INVOICE", async () => {
      this.invoice.set(
        // `null` keeps the recipient that the invoice has
        await this._payments.call("send_invoice", invoice.id, null)
      );
      notifySuccess(i18n("PAYMENTS.INVOICE_SENT"));
    });
  }
  /** Pay an open payment on a new link to the hosted page */
  async complete() {
    const window_ref = this._payments.openWindow();
    await this._run("PAYMENTS.COMPLETING_PAYMENT", async () => {
      this.payment.set(await this._payments.completePayment(this.payment(), window_ref));
    });
  }
  /** Take the authorized payment for the booking of the list row */
  async capture() {
    const reference = this._data.reference;
    if (!reference)
      return;
    await this._run("PAYMENTS.CAPTURING", async () => {
      this.payment.set(await this._payments.capture(this.payment(), reference, this._data.exclude_resource_ids));
      notifySuccess(i18n("PAYMENTS.CAPTURE_SUCCESS"));
    });
  }
  /**
   * Show the refund view, for a new refund. After a failed request, loads
   * the payment first, as that request can still have refunded it
   */
  async openRefund() {
    if (this.loading())
      return;
    if (this.refund_unsettled()) {
      this.loading.set(i18n("COMMON.LOADING"));
      const latest = await this._payments.call("get_payment", this.payment().id).catch((e) => {
        notifyError(i18n("PAYMENTS.LOAD_ERROR", {
          error: errorMessage(e) || e
        }));
        return null;
      }).finally(() => this.loading.set(""));
      if (!latest)
        return;
      this.payment.set(latest);
      this.refund_unsettled.set(false);
      if (!this.can_refund())
        return;
    }
    this._refund_id = crypto.randomUUID();
    this.view.set("refund");
  }
  async refund() {
    if (!this.valid_refund())
      return;
    const amount = this.refund_amount();
    this.refund_unsettled.set(true);
    await this._run("PAYMENTS.REFUNDING", async () => {
      this.payment.set(await this._payments.call("refund_payment", this.payment().id, amount === null ? null : toMinorUnits(amount, this.payment().currency), this.refund_reason(), this._refund_id));
      this.refund_unsettled.set(false);
      notifySuccess(i18n("PAYMENTS.REFUND_SUCCESS"));
    });
  }
  /** Run an action with a loading message, then go back to the details */
  async _run(message, action) {
    this.loading.set(i18n(message));
    this._ref.disableClose = true;
    try {
      await action();
      this.view.set("details");
    } catch (e) {
      notifyError(errorMessage(e) || i18n("PAYMENTS.ACTION_FAILED"));
    } finally {
      this.loading.set("");
      this._ref.disableClose = false;
    }
  }
  static {
    this.\u0275fac = function PaymentDetailsModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentDetailsModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentDetailsModalComponent, selectors: [["payment-details-modal"]], decls: 11, vars: 8, consts: [[1, "bg-base-200", "sticky", "top-0", "z-10", "m-2", "flex", "h-14", "w-[calc(100%-1rem)]", "min-w-[20rem]", "items-center", "gap-2", "rounded-sm", "p-2"], ["appDialogTitle", "", 1, "flex-1", "truncate", "px-2", "text-xl", "font-medium"], [3, "status"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "flex", "h-48", "w-md", "max-w-[85vw]", "flex-col", "items-center", "justify-center", "space-y-4"], ["diameter", "32", "aria-hidden", "true"], [1, "w-md", "max-w-[85vw]", "space-y-2", "p-4"], [1, "text-sm"], ["for", "payment-billing-name"], [1, "w-full"], ["id", "payment-billing-name", "required", "", 3, "ngModelChange", "ngModel"], ["for", "payment-billing-email"], ["id", "payment-billing-email", "required", "", "type", "email", 3, "ngModelChange", "ngModel"], ["for", "payment-billing-company"], ["id", "payment-billing-company", 3, "ngModelChange", "ngModel"], ["for", "payment-billing-tax-id"], ["id", "payment-billing-tax-id", 3, "ngModelChange", "ngModel"], ["for", "payment-billing-address"], ["id", "payment-billing-address", "rows", "3", 3, "ngModelChange", "ngModel"], [1, "bg-base-200", "sticky", "bottom-0", "m-2", "flex", "gap-2", "rounded-sm", "p-2"], ["btn", "", "ripple", "", 1, "inverse", "bg-base-100", "flex-1", 3, "click"], ["btn", "", "ripple", "", "name", "submit-invoice", 1, "flex-1", 3, "click", "disabled"], ["for", "payment-refund-amount"], ["id", "payment-refund-amount", "type", "number", "min", "0", 3, "ngModelChange", "max", "disabled", "ngModel"], ["for", "payment-refund-reason"], ["id", "payment-refund-reason", 3, "ngModelChange", "disabled", "ngModel"], ["btn", "", "ripple", "", "name", "submit-refund", 1, "error", "flex-1", 3, "click", "disabled"], [1, "w-md", "max-w-[85vw]", "space-y-4", "p-4", "text-sm"], [1, "grid", "grid-cols-[auto_1fr]", "gap-x-4", "gap-y-1"], [1, "opacity-70"], [1, "font-medium"], [1, "truncate", "font-mono", "text-xs"], [1, "border-base-200", "divide-base-200", "divide-y", "border-y"], [1, "bg-base-200", "flex", "items-center", "gap-2", "rounded-sm", "p-2"], [1, "bg-base-200", "sticky", "bottom-0", "m-2", "flex", "flex-wrap", "gap-2", "rounded-sm", "p-2"], ["btn", "", "ripple", "", "name", "capture-payment", 1, "flex-1"], ["btn", "", "ripple", "", "name", "complete-payment", 1, "flex-1"], ["btn", "", "ripple", "", "target", "_blank", "rel", "noopener", 1, "inverse", "bg-base-100", "flex-1", 3, "href"], ["btn", "", "ripple", "", "name", "send-invoice", 1, "flex-1"], ["btn", "", "ripple", "", "name", "request-invoice", 1, "flex-1"], ["btn", "", "ripple", "", "name", "refund", 1, "error", "flex-1"], [1, "truncate"], [1, "capitalize"], [1, "flex", "gap-2", "py-2"], [1, "min-w-0", "flex-1"], [1, "text-xs", "opacity-70"], [1, "text-2xl"], ["icon", "", "ripple", "", "target", "_blank", "rel", "noopener", 3, "href"], ["btn", "", "ripple", "", "name", "capture-payment", 1, "flex-1", 3, "click"], ["btn", "", "ripple", "", "name", "complete-payment", 1, "flex-1", 3, "click"], ["btn", "", "ripple", "", "name", "send-invoice", 1, "flex-1", 3, "click"], ["btn", "", "ripple", "", "name", "request-invoice", 1, "flex-1", 3, "click"], ["btn", "", "ripple", "", "name", "refund", 1, "error", "flex-1", 3, "click"]], template: function PaymentDetailsModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275pipe(3, "translate");
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "payment-status", 2);
        \u0275\u0275elementStart(5, "button", 3);
        \u0275\u0275pipe(6, "translate");
        \u0275\u0275elementStart(7, "icon");
        \u0275\u0275text(8, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(9, PaymentDetailsModalComponent_Conditional_9_Template, 4, 1, "main", 4)(10, PaymentDetailsModalComponent_Conditional_10_Template, 3, 1);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.payment().description || \u0275\u0275pipeBind1(3, 4, "PAYMENTS.PAYMENT"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("status", ctx.payment().status);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 6, "COMMON.CLOSE"));
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.loading() ? 9 : 10);
      }
    }, dependencies: [
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      RequiredValidator,
      MinValidator,
      MaxValidator,
      NgModel,
      IconComponent,
      DialogCloseDirective,
      DialogTitleDirective,
      FormFieldComponent,
      SpinnerComponent,
      PaymentStatusComponent,
      DatePipe,
      PaymentAmountPipe,
      TranslatePipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentDetailsModalComponent, [{
    type: Component,
    args: [{
      selector: "payment-details-modal",
      template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 flex h-14 w-[calc(100%-1rem)] min-w-[20rem] items-center gap-2 rounded-sm p-2"
        >
            <h2 appDialogTitle class="flex-1 truncate px-2 text-xl font-medium">
                {{ payment().description || ('PAYMENTS.PAYMENT' | translate) }}
            </h2>
            <payment-status [status]="payment().status" />
            <button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        @if (loading()) {
            <main
                class="flex h-48 w-md max-w-[85vw] flex-col items-center justify-center space-y-4"
            >
                <app-spinner diameter="32" aria-hidden="true"></app-spinner>
                <p>{{ loading() }}</p>
            </main>
        } @else {
            @switch (view()) {
                @case ('invoice') {
                    <main class="w-md max-w-[85vw] space-y-2 p-4">
                        <p class="text-sm">
                            {{ 'PAYMENTS.INVOICE_DETAILS_INFO' | translate }}
                        </p>
                        <div>
                            <label for="payment-billing-name">{{
                                'FORM.NAME' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="payment-billing-name"
                                    required
                                    [(ngModel)]="billing_name"
                                />
                            </app-form-field>
                        </div>
                        <div>
                            <label for="payment-billing-email">{{
                                'FORM.EMAIL' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="payment-billing-email"
                                    required
                                    type="email"
                                    [(ngModel)]="billing_email"
                                />
                            </app-form-field>
                        </div>
                        <div>
                            <label for="payment-billing-company">{{
                                'PAYMENTS.COMPANY' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="payment-billing-company"
                                    [(ngModel)]="billing_company"
                                />
                            </app-form-field>
                        </div>
                        <div>
                            <label for="payment-billing-tax-id">{{
                                'PAYMENTS.TAX_ID' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="payment-billing-tax-id"
                                    [(ngModel)]="billing_tax_id"
                                />
                            </app-form-field>
                        </div>
                        <div>
                            <label for="payment-billing-address">{{
                                'PAYMENTS.BILLING_ADDRESS' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <textarea
                                    id="payment-billing-address"
                                    rows="3"
                                    [(ngModel)]="billing_address"
                                ></textarea>
                            </app-form-field>
                        </div>
                    </main>
                    <footer
                        class="bg-base-200 sticky bottom-0 m-2 flex gap-2 rounded-sm p-2"
                    >
                        <button
                            btn
                            ripple
                            class="inverse bg-base-100 flex-1"
                            (click)="view.set('details')"
                        >
                            {{ 'COMMON.BACK' | translate }}
                        </button>
                        <button
                            btn
                            ripple
                            name="submit-invoice"
                            class="flex-1"
                            [disabled]="!billing_name() || !billing_email()"
                            (click)="requestInvoice()"
                        >
                            {{
                                (privileged()
                                    ? 'PAYMENTS.SEND_INVOICE'
                                    : 'PAYMENTS.REQUEST_INVOICE'
                                ) | translate
                            }}
                        </button>
                    </footer>
                }
                @case ('refund') {
                    <main class="w-md max-w-[85vw] space-y-2 p-4">
                        <p class="text-sm">
                            {{
                                'PAYMENTS.REFUND_INFO'
                                    | translate
                                        : {
                                              amount:
                                                  refundable()
                                                  | amount: payment().currency,
                                          }
                            }}
                        </p>
                        <div>
                            <label for="payment-refund-amount">{{
                                'PAYMENTS.REFUND_AMOUNT' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="payment-refund-amount"
                                    type="number"
                                    min="0"
                                    [max]="refundable_major()"
                                    [disabled]="refund_unsettled()"
                                    [(ngModel)]="refund_amount"
                                />
                            </app-form-field>
                        </div>
                        <div>
                            <label for="payment-refund-reason">{{
                                'PAYMENTS.REFUND_REASON' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="payment-refund-reason"
                                    [disabled]="refund_unsettled()"
                                    [(ngModel)]="refund_reason"
                                />
                            </app-form-field>
                        </div>
                    </main>
                    <footer
                        class="bg-base-200 sticky bottom-0 m-2 flex gap-2 rounded-sm p-2"
                    >
                        <button
                            btn
                            ripple
                            class="inverse bg-base-100 flex-1"
                            (click)="view.set('details')"
                        >
                            {{ 'COMMON.BACK' | translate }}
                        </button>
                        <button
                            btn
                            ripple
                            name="submit-refund"
                            class="error flex-1"
                            [disabled]="!valid_refund()"
                            (click)="refund()"
                        >
                            {{ 'PAYMENTS.REFUND' | translate }}
                        </button>
                    </footer>
                }
                @default {
                    <main class="w-md max-w-[85vw] space-y-4 p-4 text-sm">
                        <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                            <dt class="opacity-70">
                                {{ 'PAYMENTS.AMOUNT' | translate }}
                            </dt>
                            <dd class="font-medium">
                                {{
                                    payment().amount
                                        | amount: payment().currency
                                }}
                            </dd>
                            @if (payment().amount_refunded > 0) {
                                <dt class="opacity-70">
                                    {{ 'PAYMENTS.REFUNDED' | translate }}
                                </dt>
                                <dd>
                                    {{
                                        payment().amount_refunded
                                            | amount: payment().currency
                                    }}
                                </dd>
                            }
                            <dt class="opacity-70">
                                {{ 'PAYMENTS.DATE' | translate }}
                            </dt>
                            <dd>
                                {{
                                    payment().created_at * 1000 | date: 'medium'
                                }}
                            </dd>
                            @if (privileged()) {
                                <dt class="opacity-70">
                                    {{ 'PAYMENTS.USER' | translate }}
                                </dt>
                                <dd class="truncate">
                                    {{ payment().user_name }}
                                    <span class="opacity-70">{{
                                        payment().user_email
                                    }}</span>
                                </dd>
                            }
                            @if (payment().payment_method; as method) {
                                <dt class="opacity-70">
                                    {{ 'PAYMENTS.METHOD' | translate }}
                                </dt>
                                <dd class="capitalize">
                                    {{ method.brand || method.type }} \u2022\u2022\u2022\u2022
                                    {{ method.last4 }}
                                </dd>
                            }
                            @if (payment().reference; as ref) {
                                <dt class="opacity-70">
                                    {{ 'PAYMENTS.REFERENCE' | translate }}
                                </dt>
                                <dd class="truncate font-mono text-xs">
                                    {{ ref.type }} {{ ref.id }}
                                </dd>
                            }
                            <dt class="opacity-70">ID</dt>
                            <dd class="truncate font-mono text-xs">
                                {{ payment().id }}
                            </dd>
                        </dl>
                        @if (payment().items.length) {
                            <ul
                                class="border-base-200 divide-base-200 divide-y border-y"
                            >
                                @for (item of payment().items; track $index) {
                                    <li class="flex gap-2 py-2">
                                        <div class="min-w-0 flex-1">
                                            <div class="truncate">
                                                {{ item.name }}
                                            </div>
                                            <div class="text-xs opacity-70">
                                                {{ item.quantity }} \xD7
                                                {{
                                                    item.unit_amount
                                                        | amount
                                                            : payment().currency
                                                }}
                                                {{
                                                    unit_key(item.unit)
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                        <div>
                                            {{
                                                item.amount
                                                    | amount: payment().currency
                                            }}
                                        </div>
                                    </li>
                                }
                            </ul>
                        }
                        @if (invoice(); as inv) {
                            <div
                                class="bg-base-200 flex items-center gap-2 rounded-sm p-2"
                            >
                                <icon class="text-2xl">receipt_long</icon>
                                <div class="min-w-0 flex-1">
                                    <div class="font-medium">
                                        {{ 'PAYMENTS.INVOICE' | translate }}
                                        {{ inv.number }}
                                    </div>
                                    <div class="text-xs opacity-70">
                                        {{
                                            inv.created_at * 1000
                                                | date: 'mediumDate'
                                        }}
                                    </div>
                                </div>
                                <payment-status [status]="inv.status" />
                                @if (inv.pdf_url || inv.url) {
                                    <a
                                        icon
                                        ripple
                                        target="_blank"
                                        rel="noopener"
                                        [href]="inv.pdf_url || inv.url"
                                        [attr.aria-label]="
                                            'PAYMENTS.VIEW_INVOICE' | translate
                                        "
                                    >
                                        <icon>open_in_new</icon>
                                    </a>
                                }
                            </div>
                        }
                    </main>
                    <footer
                        class="bg-base-200 sticky bottom-0 m-2 flex flex-wrap gap-2 rounded-sm p-2"
                    >
                        @if (can_capture()) {
                            <button
                                btn
                                ripple
                                name="capture-payment"
                                class="flex-1"
                                (click)="capture()"
                            >
                                {{ 'PAYMENTS.CAPTURE_PAYMENT' | translate }}
                            </button>
                        }
                        @if (can_complete()) {
                            <button
                                btn
                                ripple
                                name="complete-payment"
                                class="flex-1"
                                (click)="complete()"
                            >
                                {{ 'PAYMENTS.COMPLETE_PAYMENT' | translate }}
                            </button>
                        }
                        @if (payment().receipt_url) {
                            <a
                                btn
                                ripple
                                class="inverse bg-base-100 flex-1"
                                target="_blank"
                                rel="noopener"
                                [href]="payment().receipt_url"
                            >
                                {{ 'PAYMENTS.VIEW_RECEIPT' | translate }}
                            </a>
                        }
                        @if (can_send_invoice()) {
                            <button
                                btn
                                ripple
                                name="send-invoice"
                                class="flex-1"
                                (click)="sendInvoice()"
                            >
                                {{ 'PAYMENTS.SEND_INVOICE' | translate }}
                            </button>
                        } @else if (can_request_invoice()) {
                            <button
                                btn
                                ripple
                                name="request-invoice"
                                class="flex-1"
                                (click)="view.set('invoice')"
                            >
                                {{
                                    (privileged()
                                        ? 'PAYMENTS.SEND_INVOICE'
                                        : 'PAYMENTS.REQUEST_INVOICE'
                                    ) | translate
                                }}
                            </button>
                        }
                        @if (can_refund()) {
                            <button
                                btn
                                ripple
                                name="refund"
                                class="error flex-1"
                                (click)="openRefund()"
                            >
                                {{ 'PAYMENTS.REFUND' | translate }}
                            </button>
                        }
                    </footer>
                }
            }
        }
    `,
      imports: [
        DatePipe,
        FormsModule,
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        SpinnerComponent,
        PaymentAmountPipe,
        PaymentStatusComponent,
        TranslatePipe
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentDetailsModalComponent, { className: "PaymentDetailsModalComponent", filePath: "libs/payments/src/lib/payment-details-modal.component.ts", lineNumber: 464 });
})();

export {
  PaymentStatusComponent,
  PaymentDetailsModalComponent
};
//# debugId=8f8964cd-abf5-5aba-86db-ae59ef3ab246
//# sourceMappingURL=chunk-QAQBGHS5.js.map
