// tests/refactored.spec.ts
import { OrderProcessor } from '../src/refactored/OrderProcessor';
import { DigitalOrder, StandardDiscount, VipDiscount } from '../src/refactored/domain';
import { IDatabase, INotifier } from '../src/interfaces';

describe('OrderProcessor (SOLID Refactored)', () => {
    let mockDb: jest.Mocked<IDatabase>;
    let mockNotifier: jest.Mocked<INotifier>;
    let processor: OrderProcessor;

    beforeEach(() => {
        // Створюємо моки для абстракцій (DIP)
        mockDb = { save: jest.fn() };
        mockNotifier = { notify: jest.fn() };
        processor = new OrderProcessor(mockDb, mockNotifier);
    });

    it('повинен обробляти замовлення з VIP-знижкою (OCP)', () => {
        const order = new DigitalOrder('123', 100);
        const vipDiscount = new VipDiscount();

        processor.process(order, vipDiscount, 'test@test.com');

        // Перевіряємо SRP (збереження та відправку)
        expect(mockDb.save).toHaveBeenCalledWith({ id: '123', total: 80 });
        expect(mockNotifier.notify).toHaveBeenCalledWith('test@test.com', 'Your order 123 is processed. Total: $80');
    });

    it('повинен обробляти замовлення зі Стандартною знижкою (OCP)', () => {
        const order = new DigitalOrder('124', 100);
        const standardDiscount = new StandardDiscount();

        processor.process(order, standardDiscount, 'user@test.com');

        expect(mockDb.save).toHaveBeenCalledWith({ id: '124', total: 95 });
    });
});