//Open/Closed Principle

import type {IDiscountStrategy} from "./interfaces/IPayment";

export class PercentageDiscount implements IDiscountStrategy {
    apply(price: number): number { return price * 0.9; }
}

export class NoDiscount implements IDiscountStrategy {
    apply(price: number): number { return price; }
}