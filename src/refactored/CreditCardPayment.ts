import { IPaymentProcessor } from "../interfaces/IPaymentProcessor";

export class CreditCardPayment implements IPaymentProcessor {
  pay(amount: number): boolean {
    console.log("Paid with credit card:", amount);
    return true;
  }
}
