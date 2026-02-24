import { TerminalPaymentService } from "../src/refactored/isp/TerminalPaymentService";
import { InternetPaymentService } from "../src/refactored/isp/InternetPaymentService";

describe('Interface Segregation Principle (ISP) - Тестування розділених інтерфейсів', () => {
    
    describe('TerminalPaymentService (Обмежений сервіс)', () => {
        let terminal: TerminalPaymentService;

        beforeEach(() => {
            terminal = new TerminalPaymentService();
        });

        test('має успішно оплачувати картою та WebMoney', () => {
            // Перевіряємо, що існуючі методи працюють без помилок
            expect(() => {
                terminal.payCreditCard(300);
                terminal.payWebMoney(300);
            }).not.toThrow();
        });

        test('не повинен мати методу оплати телефоном (перевірка на рівні типів)', () => {
            // Оскільки в TS ми розділили інтерфейси, методу payByPhone просто не існує.
            // Ми перевіряємо це через "any", щоб переконатися, що метод справді відсутній.
            expect((terminal as any).payByPhone).toBeUndefined();
        });
    });

    describe('InternetPaymentService (Повний сервіс)', () => {
        let internet: InternetPaymentService;

        beforeEach(() => {
            internet = new InternetPaymentService();
        });

        test('має підтримувати всі три види оплати, включаючи телефон', () => {
            expect(() => {
                internet.payCreditCard(500);
                internet.payWebMoney(500);
                internet.payPhoneNumber(500);
            }).not.toThrow();
        });
    });
});