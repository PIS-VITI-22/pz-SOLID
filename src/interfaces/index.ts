// src/interfaces/index.ts

export interface IDatabase {
    save(data: any): void;
}

export interface INotifier {
    notify(recipient: string, message: string): void;
}

export interface IDiscountStrategy {
    applyDiscount(total: number): number;
}

export interface IOrder {
    id: string;
    total: number;
}

export interface IShippable {
    calculateShipping(): number;
    getShippingLabel(): string;
}