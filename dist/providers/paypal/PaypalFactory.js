"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaypalFactory = void 0;
const PaypalPaymentProvider_1 = require("./PaypalPaymentProvider");
class PaypalFactory {
    createPaymentProvider() {
        return new PaypalPaymentProvider_1.PaypalPaymentProvider();
    }
}
exports.PaypalFactory = PaypalFactory;
//# sourceMappingURL=PaypalFactory.js.map