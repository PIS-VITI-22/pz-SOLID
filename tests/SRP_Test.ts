import { Order } from "../src/refactored/srp/Order";
import { OrderRepository } from "../src/refactored/srp/OrderRepository";
import { EmailService } from "../src/refactored/srp/EmailService";

describe('Single Responsibility Principle (SRP) - Тестування розділених модулів', () => {
    

    describe('Клас Order', () => {
        let order: Order;

        beforeEach(() => {
            order = new Order();
        });

        test(' має розрахувати суму кількох товарів', () => {
            order.addItem({ name: "Книга по SOLID", price: 500 });
            order.addItem({ name: "Курс TypeScript", price: 1500 });
            
            expect(order.calculateTotal()).toBe(2000);
        });

        test('має повертати 0 для порожнього кошика', () => {
            expect(order.calculateTotal()).toBe(0);
        });
    });

    describe('Клас OrderRepository', () => {
        let repository: OrderRepository;

        beforeEach(() => {
            repository = new OrderRepository();
        });

        test('метод save повинен виконуватися без помилок', () => {
            const mockOrder = { items: [], total: 0 };
            expect(() => {
                repository.save(mockOrder);
            }).not.toThrow();
        });
    });

    describe('Клас EmailService', () => {
        let emailService: EmailService;

        beforeEach(() => {
            emailService = new EmailService();
        });

        test('метод send повинен виконуватися без помилок', () => {
            expect(() => {
                emailService.send("test@example.com", "Привіт!");
            }).not.toThrow();
        });
    });
});