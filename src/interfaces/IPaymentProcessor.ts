export interface IPaymentProcessor {
  pay(amount: number): boolean;
}
