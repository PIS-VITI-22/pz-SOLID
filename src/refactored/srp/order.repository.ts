import { Order } from "./order";

export class OrderRepository {
    save(order: Order): void {
        console.log(`[SRP] Order #${order.id} saved to database.`);
    }
}