// ПОРУШЕННЯ DIP: Cart сам створює CreditCardPayment всередині конструктора.
// Хочеш платити PayPal або Bitcoin — мусиш лізти і міняти клас Cart.
// Високорівневий модуль (Cart) залежить від низькорівневого (CreditCardPayment).

class CreditCardPayment {
    public pay(): void {
        console.log('Paying with credit card');
    }
}
class Cart {
    // Жорстка залежність — Cart сам вирішує чим платити
    private payment: CreditCardPayment;
    public constructor() {
        this.payment = new CreditCardPayment(); // не можна замінити ззовні
    }
    public checkout(): void {
        this.payment.pay();
    }
}
const cart = new Cart();
cart.checkout();