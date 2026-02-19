import { IPaymentProcessor } from "../interfaces/IPaymentProcessor.js";


export class CreditCardPayment implements IPaymentProcessor {
    process(amount: number): void {
        console.log(`[💳 Card] Оплата пройшла успішно: ${amount} грн.`);
    }
}


export class PayPalPayment implements IPaymentProcessor {
    process(amount: number): void {
        console.log(`[🅿️ PayPal] Переказ завершено: ${amount} грн.`);
    }
}