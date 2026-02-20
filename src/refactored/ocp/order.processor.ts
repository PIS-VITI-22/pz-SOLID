import { Order } from "../srp/order";
import { OrderRepository } from "../srp/order.repository";
import { EmailService } from "../srp/email.service";
import { IShippingStrategy } from "../../interfaces/shipping-strategy.interface";

export class OrderProcessorOCP {
    private repository: OrderRepository;
    private emailService: EmailService;

    constructor() {
        this.repository = new OrderRepository();
        this.emailService = new EmailService();
    }

    // Метод тепер приймає конкретну стратегію доставки
    process(order: Order, shippingStrategy: IShippingStrategy): void {
        // OCP в дії: ми використовуємо поліморфізм замість if-else
        const shippingCost = shippingStrategy.calculateCost(order);
        order.total = order.price + shippingCost;
        
        console.log(`[OCP] Calculated shipping: ${shippingCost}, Total: ${order.total}`);

        this.repository.save(order);
        this.emailService.sendEmail(order.userEmail, "Order processed with flexible shipping");
    }
}