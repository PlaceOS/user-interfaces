import {
  i18n
} from "./chunk-IGONIOV7.js";
import {
  InjectionToken
} from "./chunk-D4LE3FS5.js";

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
//# sourceMappingURL=chunk-QZ4PCS3Y.js.map
