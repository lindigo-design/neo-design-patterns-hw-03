"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripePaymentProvider = void 0;
class StripePaymentProvider {
    authorize(amount) {
        console.log(`[Stripe] Authorizing $${amount}`);
    }
    capture(transactionId) {
        console.log(`[Stripe] Capturing transaction ${transactionId}`);
    }
    refund(transactionId) {
        console.log(`[Stripe] Refunding transaction ${transactionId}`);
    }
}
exports.StripePaymentProvider = StripePaymentProvider;
//# sourceMappingURL=StripePaymentProvider.js.map