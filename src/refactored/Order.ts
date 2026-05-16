//Single Responsibility & Dependency Inversion
import { IStorage, INotifier, IDiscountStrategy } from "./interfaces/IPayment.ts";

export class Order {
    private items: { name: string, price: number }[] = [];

    constructor(
        private storage: IStorage,
        private notifier: INotifier,
        private discountStrategy: IDiscountStrategy
    ) {}

    addItem(name: string, price: number) {
        this.items.push({ name, price });
    }

    getTotal(): number {
        const baseTotal = this.items.reduce((sum, item) => sum + item.price, 0);
        return this.discountStrategy.apply(baseTotal);
    }

    completeOrder() {
        const total = this.getTotal();
        this.storage.save(this.items);
        this.notifier.notify(`Замовлення на суму ${total} підтверджено!`);
    }
}