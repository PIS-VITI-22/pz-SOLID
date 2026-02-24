import { IPayment } from "../../interfaces/dip/InterfacePayment";
export class PayByPhone implements IPayment {
    doTransaction(amount: number): void {
        console.log(`Оплата телефоном (NFC): ${amount} грн. Успішно.`);
    }
}