import { jest, describe, it, expect } from '@jest/globals';
import { OrderProcessor, EmailService, OrderRepository } from "../src/refactored/good-code.js";

describe("SOLID OrderProcessor", () => {
    it("має викликати збереження в БД та відправку Email", () => {
        // Створюємо реальні екземпляри
        const mailer = new EmailService();
        const repo = new OrderRepository();
        
        // Створюємо "шпигунів" (Spies), щоб перевірити виклики методів
        // mockImplementation(() => {}) дозволяє не виводити зайвий текст у консоль під час тестів
        const mailSpy = jest.spyOn(mailer, 'sendReceipt').mockImplementation(() => {});
        const repoSpy = jest.spyOn(repo, 'save').mockImplementation(() => {});
        
        // DIP: Передаємо залежності в конструктор
        const processor = new OrderProcessor(mailer, repo);
        const order = { id: "101", price: 50, quantity: 2, customerEmail: "andrii@test.com" };

        // Виконуємо дію
        processor.process(order);

        // Перевіряємо результат
        expect(repoSpy).toHaveBeenCalledWith(order);
        expect(mailSpy).toHaveBeenCalledWith("andrii@test.com", 100);
    });
});