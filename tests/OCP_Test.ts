import { ShippingManager } from "../src/refactored/ocp/ShippingManager";
import { GroundShipping } from "../src/refactored/ocp/GroundShipping";
import { AirShipping } from "../src/refactored/ocp/AirShipping";

describe('Open/Closed Principle (OCP) - Тестування гнучкої доставки', () => {
    let manager: ShippingManager;

    beforeEach(() => {
        manager = new ShippingManager();
    });

    test('Має правильно розраховувати НАЗЕМНУ доставку (коефіцієнт 1.5)', () => {
        const ground = new GroundShipping();
        const weight = 10;
        
        const result = manager.calculate(weight, ground);
        
        expect(result).toBe(15);
    });

    test('Має правильно розраховувати АВІА доставку (коефіцієнт 5.0)', () => {
        const air = new AirShipping();
        const weight = 10;
        
        const result = manager.calculate(weight, air);
        
        expect(result).toBe(50);
    });
});