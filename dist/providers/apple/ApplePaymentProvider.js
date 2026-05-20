"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplePaymentProvider = void 0;
class ApplePaymentProvider {
    authorize(amount) {
        console.log(`[ApplePay] Authorizing $${amount}`);
    }
    capture(transactionId) {
        console.log(`[ApplePay] Capturing transaction ${transactionId}`);
    }
    refund(transactionId) {
        console.log(`[ApplePay] Refunding transaction ${transactionId}`);
    }
}
exports.ApplePaymentProvider = ApplePaymentProvider;
//# sourceMappingURL=ApplePaymentProvider.js.map