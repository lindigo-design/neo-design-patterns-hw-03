"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentContext = void 0;
class PaymentContext {
    constructor(factory) {
        this.factory = factory;
    }
    processPayment(amount) {
        const provider = this.factory.createPaymentProvider();
        const transactionId = Math.random()
            .toString(36)
            .substring(2, 8);
        provider.authorize(amount);
        provider.capture(transactionId);
        provider.refund(transactionId);
    }
}
exports.PaymentContext = PaymentContext;
//# sourceMappingURL=PaymentContext.js.map