export interface IPayment {
    doTransaction(amount: number): void;
}