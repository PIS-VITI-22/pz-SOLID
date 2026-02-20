import { Order } from "../src/refactored/srp/order";
import { OrderProcessorDIP } from "../src/refactored/dip/order.processor.dip";
import { StandardShipping, ExpressShipping } from "../src/refactored/ocp/shipping-strategies";
import { IOrderRepository, INotificationService } from "../src/interfaces/services.interface";

// 1. Створюємо фейкові (mock) сервіси для тесту
const mockRepo: IOrderRepository = {
    save: jest.fn() // Це шпигун, який запам'ятає, чи викликали його
};

const mockNotifier: INotificationService = {
    sendEmail: jest.fn()
};

describe("SOLID Order Processor", () => {
    // Перед кожним тестом очищуємо шпигунів
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should calculate standard shipping correctly", () => {
        const order = new Order(1, 100, "standard", "test@test.com");
        const processor = new OrderProcessorDIP(mockRepo, mockNotifier);
        
        processor.process(order, new StandardShipping());

        // 100 (ціна) + 10 (стандартна доставка) = 110
        expect(order.total).toBe(110);
        
        // Перевіряємо, чи викликався метод збереження
        expect(mockRepo.save).toHaveBeenCalledWith(order);
        expect(mockNotifier.sendEmail).toHaveBeenCalled();
    });

    test("should calculate express shipping correctly", () => {
        const order = new Order(2, 100, "express", "test@test.com");
        const processor = new OrderProcessorDIP(mockRepo, mockNotifier);
        
        processor.process(order, new ExpressShipping());

        // 100 (ціна) + 25 (експрес) = 125
        expect(order.total).toBe(125);
    });
});