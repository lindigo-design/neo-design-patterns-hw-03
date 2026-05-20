"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeFactory = void 0;
const StripePaymentProvider_1 = require("./StripePaymentProvider");
class StripeFactory {
    createPaymentProvider() {
        return new StripePaymentProvider_1.StripePaymentProvider();
    }
}
exports.StripeFactory = StripeFactory;
//# sourceMappingURL=StripeFactory.js.map