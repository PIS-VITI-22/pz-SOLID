// src/refactored/domain.ts
import { IDiscountStrategy, IOrder, IShippable } from '../interfaces';

// OCP: Нові знижки додаються створенням нових класів, а не зміною існуючих
export class VipDiscount implements IDiscountStrategy {
    applyDiscount(total: number): number { return total * 0.8; } // 20% discount
}

export class StandardDiscount implements IDiscountStrategy {
    applyDiscount(total: number): number { return total * 0.95; } // 5% discount
}

export class NoDiscount implements IDiscountStrategy {
    applyDiscount(total: number): number { return total; }
}

// LSP & ISP: Поділ на цифрові та фізичні замовлення. Без зайвих методів доставки для цифрових.
export class PhysicalOrder implements IOrder, IShippable {
    constructor(public id: string, public total: number) {}

    calculateShipping(): number {
        return this.total * 0.1;
    }

    getShippingLabel(): string {
        return `Label for Physical Order ${this.id}`;
    }
}

export class DigitalOrder implements IOrder {
    constructor(public id: string, public total: number) {}
    // Цифрові замовлення не імплементують IShippable, тому LSP не порушується
}