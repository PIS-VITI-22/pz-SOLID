import { WebMoneyPayment } from "../../interfaces/isp/WebMoneyPayment";
import { CreditCardPayment } from "../../interfaces/isp/CreditCardPayment";

export class TerminalPaymentService implements WebMoneyPayment, CreditCardPayment {
    payWebMoney(amount: number): void {
        console.log(`Термінал: Оплата через WebMoney: ${amount} грн. Успішно.`);
    }
    payCreditCard(amount: number): void {
        console.log(`Термінал: Оплата через кредитну карту: ${amount} грн. Успішно.`);
    }
}