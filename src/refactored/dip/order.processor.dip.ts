import { Order } from "../srp/order";
import { IShippingStrategy } from "../../interfaces/shipping-strategy.interface";
import { IOrderRepository, INotificationService } from "../../interfaces/services.interface";

export class OrderProcessorDIP {
    // Залежимо від абстракцій (інтерфейсів), а не конкретних класів
    constructor(
        private repository: IOrderRepository,
        private notificationService: INotificationService
    ) {}

    process(order: Order, shippingStrategy: IShippingStrategy): void {
        const shippingCost = shippingStrategy.calculateCost(order);
        order.total = order.price + shippingCost;

        console.log(`[DIP] Processing order #${order.id}`);

        this.repository.save(order);
        this.notificationService.sendEmail(order.userEmail, "Order processed successfully");
    }
}