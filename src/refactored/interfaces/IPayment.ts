 interface IPaymentProcessor {
    processPayment(amount: number): void;
}

export interface IStorage {
    save(data: any): void;
}

export interface INotifier {
    notify(message: string): void;
}

export interface IDiscountStrategy {
    apply(price: number): number;
}

