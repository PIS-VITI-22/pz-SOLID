// src/refactored/OrderProcessor.ts
import { IOrder, IDatabase, INotifier, IDiscountStrategy } from '../interfaces';

export class OrderProcessor {
    // DIP: Залежності передаються через абстракції (інтерфейси) у конструктор
    constructor(
        private db: IDatabase,
        private notifier: INotifier
    ) {}

    // SRP: Цей клас лише координує процес обробки. Логіка знижок, збереження та сповіщення делегована.
    process(order: IOrder, discountStrategy: IDiscountStrategy, userEmail: string): void {
        const finalTotal = discountStrategy.applyDiscount(order.total);

        const processedOrder = { ...order, total: finalTotal };

        this.db.save(processedOrder);
        this.notifier.notify(userEmail, `Your order ${order.id} is processed. Total: $${finalTotal}`);
    }
}