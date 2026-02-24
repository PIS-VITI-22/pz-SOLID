export interface Payments {
    payWebMoney(amount: number): void;
    payBankCard(amount: number): void;
    payByPhone(amount: number): void;
}
