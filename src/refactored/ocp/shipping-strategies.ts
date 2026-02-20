import { IShippingStrategy } from "../../interfaces/shipping-strategy.interface";
import { Order } from "../srp/order";

// Обов'язково має бути слово export!
export class StandardShipping implements IShippingStrategy {
    calculateCost(order: Order): number {
        return 10;
    }
}

export class ExpressShipping implements IShippingStrategy {
    calculateCost(order: Order): number {
        return 25;
    }
}

export class PickupShipping implements IShippingStrategy {
    calculateCost(order: Order): number {
        return 0;
    }
}