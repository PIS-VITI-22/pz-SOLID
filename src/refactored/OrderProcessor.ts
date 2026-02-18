import { IRepository } from "../interfaces/IRepository";
import { INotifier } from "../interfaces/INotifier";

export class OrderProcessor {
    constructor(
        private repository: IRepository,
        private notifier: INotifier
    ) {}

    process(order: any): void {
        const total = order.price * order.quantity;

        this.repository.save({ ...order, total });
        this.notifier.notify(`Order for ${order.item} processed. Total: ${total}`);
    }
}