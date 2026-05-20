"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppleFactory = void 0;
const ApplePaymentProvider_1 = require("./ApplePaymentProvider");
class AppleFactory {
    createPaymentProvider() {
        return new ApplePaymentProvider_1.ApplePaymentProvider();
    }
}
exports.AppleFactory = AppleFactory;
//# sourceMappingURL=AppleFactory.js.map