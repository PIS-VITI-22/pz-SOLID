import { OrderProcessor } from "../src/refactored/OrderProcessor";

describe("OrderProcessor SOLID test", () => {
    it("should process order using injected dependencies", () => {
        // Створюємо "фейкові" версії (Mocks) для тесту
        const mockRepo = { save: jest.fn() };
        const mockNotifier = { notify: jest.fn() };

        const processor = new OrderProcessor(mockRepo, mockNotifier);
        const order = { item: "Laptop", price: 1000, quantity: 1 };

        processor.process(order);

        expect(mockRepo.save).toHaveBeenCalled();
        expect(mockNotifier.notify).toHaveBeenCalledWith(expect.stringContaining("1000"));
    });
});