import { PaymentProcessor } from '../interfaces/order.interfaces';

export class CardPaymentProcessor implements PaymentProcessor {
  public pay(amount: number): string {
    return `Paid ${amount} by card`;
  }
}

export class CashPaymentProcessor implements PaymentProcessor {
  public pay(amount: number): string {
    return `Cash payment expected: ${amount}`;
  }
}
