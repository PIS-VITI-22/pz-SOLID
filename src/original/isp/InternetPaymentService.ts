import { Payments } from "./Payments";
export class InternetPaymentService implements Payments {
    payWebMoney(amount: number): void {
        console.log(`Оплата через WebMoney: ${amount} грн. Успішно.`);
    }

    payBankCard(amount: number): void {
        console.log(`Оплата картою: ${amount} грн. Транзакція через банк...`);
    }

    payByPhone(amount: number): void {
        console.log(`Оплата телефоном (NFC): ${amount} грн. Успішно.`);
    }
}