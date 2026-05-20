"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const StripeFactory_1 = require("./providers/stripe/StripeFactory");
const PaypalFactory_1 = require("./providers/paypal/PaypalFactory");
const AppleFactory_1 = require("./providers/apple/AppleFactory");
const PaymentContext_1 = require("./app/PaymentContext");
const providerType = process.argv[2];
let factory;
switch (providerType) {
    case "stripe":
        factory = new StripeFactory_1.StripeFactory();
        break;
    case "paypal":
        factory = new PaypalFactory_1.PaypalFactory();
        break;
    case "apple":
        factory = new AppleFactory_1.AppleFactory();
        break;
    default:
        throw new Error("Unsupported payment provider");
}
const context = new PaymentContext_1.PaymentContext(factory);
context.processPayment(100);
//# sourceMappingURL=main.js.map