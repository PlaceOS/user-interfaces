import {
  i18n
} from "./chunk-65UQMLW5.js";
import {
  InjectionToken
} from "./chunk-KJTKPT5M.js";

// libs/payments/src/lib/payment-checkout.ts
var PAYMENT_CHECKOUT = new InjectionToken("PAYMENT_CHECKOUT", { factory: () => false });
var CheckoutCancelledError = class extends Error {
  constructor() {
    super("Payment cancelled");
  }
};
var PaymentWindowClosedError = class extends Error {
  constructor(payment_id, reason = "") {
    super("Payment window closed");
    this.payment_id = payment_id;
    this.reason = reason;
  }
};
var PaymentEndedError = class extends Error {
  constructor(message = "") {
    super(message || i18n("PAYMENTS.PAYMENT_FAILED"));
  }
};
function openPaymentWindow() {
  const window_ref = window.open("", "placeos-payment", "popup,width=520,height=760");
  if (window_ref)
    window_ref.opener = null;
  return window_ref;
}

export {
  PAYMENT_CHECKOUT,
  CheckoutCancelledError,
  PaymentWindowClosedError,
  PaymentEndedError,
  openPaymentWindow
};
//# debugId=a0bd7a65-1faf-5298-a171-ea67aeaa8356
//# sourceMappingURL=chunk-ZDHLZ7IT.js.map
