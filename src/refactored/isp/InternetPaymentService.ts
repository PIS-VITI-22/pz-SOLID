import { WebMoneyPayment } from "../../interfaces/isp/WebMoneyPayment";
import { CreditCardPayment } from "../../interfaces/isp/CreditCardPayment";
import { PhoneNumberPayment } from "../../interfaces/isp/PhoneNumberPayment";

export class InternetPaymentService implements WebMoneyPayment, CreditCardPayment, PhoneNumberPayment {
    payWebMoney(amount: number): void {
        console.log(`WebMoney успішно: ${amount}`);
    }
    payCreditCard(amount: number): void {
        console.log(`Карта успішно: ${amount}`);
    }
    payPhoneNumber(amount: number): void {
        console.log(`Телефон успішно: ${amount}`);
    }
}