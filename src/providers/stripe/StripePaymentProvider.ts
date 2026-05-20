import { PaymentProvider } from "../../core/PaymentProvider";

export class StripePaymentProvider implements PaymentProvider {
  public authorize(amount: number): void {
    console.log(`[Stripe] Authorizing $${amount}`);
  }

  public capture(transactionId: string): void {
    console.log(`[Stripe] Capturing transaction ${transactionId}`);
  }

  public refund(transactionId: string): void {
    console.log(`[Stripe] Refunding transaction ${transactionId}`);
  }
}