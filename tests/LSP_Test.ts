import { MotorCar } from "../src/refactored/lsp/MotorCar";
import { ElectricCar } from "../src/refactored/lsp/ElectricCar";
import { IBaseVehicle } from "../src/interfaces/lsp/IBaseVehicle";

describe('Liskov Substitution Principle (LSP) - Тестування підстановки', () => {
    
    test('Функція руху має працювати з бензиновим авто', () => {
        const gasCar = new MotorCar();
        
        // Перевіряємо, що ми можемо запустити двигун і прискоритись
        expect(() => {
            gasCar.turnOnEngine();
            gasCar.accelerate();
        }).not.toThrow();
    });

    test('Функція руху має працювати з електрокаром через базовий інтерфейс', () => {
        // Ми використовуємо базовий тип IBaseVehicle для обох авто
        const myCar: IBaseVehicle = new ElectricCar();
        
        // ПЕРЕВІРКА LSP: Програма очікує, що будь-який IBaseVehicle вміє прискорюватись.
        // Електрокар робить це безшумно, але він НЕ ламає логіку базового типу.
        expect(() => {
            myCar.accelerate();
        }).not.toThrow();
    });

    test('Електрокар не повинен мати методів, які йому не властиві', () => {
        const tesla = new ElectricCar();
        
        // TypeScript навіть не дозволить викликати turnOnEngine, 
        // що підтверджує правильне розділення за LSP.
        expect((tesla as any).turnOnEngine).toBeUndefined();
    });
});