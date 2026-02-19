import { jest, describe, it, expect } from '@jest/globals';
import { OrderManager } from '../src/refactored/GoodOrderManager.js';
import { CreditCardPayment, PayPalPayment } from '../src/refactored/PaymentMethods.js';

describe('SOLID Order Management System', () => {
    
    it('має успішно оплатити замовлення через банківську карту', () => {
        const consoleSpy = jest.spyOn(console, 'log');
        const payment = new CreditCardPayment();
        const order = new OrderManager(payment);

        order.addItem('Ноутбук', 25000);
        order.checkout();

        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('25000'));
        consoleSpy.mockRestore();
    });

    it('має успішно оплатити замовлення через PayPal', () => {
        const consoleSpy = jest.spyOn(console, 'log');
        const payment = new PayPalPayment();
        const order = new OrderManager(payment);

        order.addItem('Мишка', 1000);
        order.checkout();

        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('1000'));
        consoleSpy.mockRestore();
    });
});