import { Shop } from "../src/refactored/dip/Shop";
import { BankCard } from "../src/refactored/dip/BankCard";
import { PayByPhone } from "../src/refactored/dip/PayByPhone";

describe('Dependency Inversion Principle (DIP) - Тестування інверсії залежностей', () => {
    
    test('Магазин має успішно проводити оплату через BankCard', () => {
        
        const card = new BankCard();
        
        const shop = new Shop(card);
        
        expect(() => {
            shop.doPayment(1000);
        }).not.toThrow();
    });

    test('Магазин має успішно проводити оплату через PayByPhone', () => {
        const phone = new PayByPhone();
        
        const shop = new Shop(phone);
        
        expect(() => {
            shop.doPayment(500);
        }).not.toThrow();
    });
});