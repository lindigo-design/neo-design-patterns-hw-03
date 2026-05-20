import { PaymentProvider } from "../../core/PaymentProvider";

export class PaypalPaymentProvider implements PaymentProvider {
  public authorize(amount: number): void {
    console.log(`[PayPal] Authorizing $${amount}`);
  }

  public capture(transactionId: string): void {
    console.log(`[PayPal] Capturing transaction ${transactionId}`);
  }

  public refund(transactionId: string): void {
    console.log(`[PayPal] Refunding transaction ${transactionId}`);
  }
}
