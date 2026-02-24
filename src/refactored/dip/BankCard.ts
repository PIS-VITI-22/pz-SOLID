import { IPayment } from "../../interfaces/dip/InterfacePayment";
export class BankCard implements IPayment {
    doTransaction(amount: number): void {
        console.log(`Оплата картою: ${amount} грн. Транзакція через банк...`);
    }
}

