"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaypalPaymentProvider = void 0;
class PaypalPaymentProvider {
    authorize(amount) {
        console.log(`[PayPal] Authorizing $${amount}`);
    }
    capture(transactionId) {
        console.log(`[PayPal] Capturing transaction ${transactionId}`);
    }
    refund(transactionId) {
        console.log(`[PayPal] Refunding transaction ${transactionId}`);
    }
}
exports.PaypalPaymentProvider = PaypalPaymentProvider;
//# sourceMappingURL=PaypalPaymentProvider.js.map