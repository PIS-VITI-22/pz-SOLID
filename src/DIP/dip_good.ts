// ВИПРАВЛЕННЯ DIP: Cart залежить від інтерфейсу PaymentMethod, а не від конкретного класу.
// Спосіб оплати передається ззовні — Cart не знає і не вирішує чим платити.
// Замінити оплату можна без жодних змін у класі Cart.

// Абстракція — контракт між Cart і будь-яким способом оплати
export interface PaymentMethod {
    pay(): void;
}
export class CreditCardPayment implements PaymentMethod {
    public pay(): void {
        console.log('Paying with credit card');
    }
}
export class PayPalPayment implements PaymentMethod {
    public pay(): void {
        console.log('Paying with PayPal');
    }
}
export class BitcoinPayment implements PaymentMethod {
    public pay(): void {
        console.log('Paying with Bitcoin');
    }
}
// Cart не знає що всередині — отримує будь-який PaymentMethod ззовні
export class Cart {
    public pay(payment: PaymentMethod): void {
        payment.pay();
    }
}
const cart = new Cart();
cart.pay(new CreditCardPayment());
cart.pay(new PayPalPayment());
cart.pay(new BitcoinPayment());