import { Payments } from "./Payments";
export class TerminalPaymentService implements Payments{
    payWebMoney(amount: number): void {
        console.log(`Оплата через WebMoney: ${amount} грн. Успішно.`);
    }
    payBankCard(amount: number): void {
        console.log(`Оплата картою: ${amount} грн. Транзакція через банк...`);
    }
    payByPhone(amount: number): void {
        throw new Error("Термінал не підтримує оплату за номером телефону!");
    }
}