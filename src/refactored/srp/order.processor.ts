import { Order } from "./order";
import { OrderRepository } from "./order.repository";
import { EmailService } from "./email.service";

export class OrderProcessor {
    private repository: OrderRepository;
    private emailService: EmailService;

    constructor() {
        this.repository = new OrderRepository();
        this.emailService = new EmailService();
    }

    process(order: Order): void {
        // 1. Логіка розрахунку (поки що лишаємо тут)
        order.total = order.price; 
        console.log(`[SRP] Processing order #${order.id}...`);

        // 2. Збереження
        this.repository.save(order);

        // 3. Відправка листа
        this.emailService.sendEmail(order.userEmail, "Your order is processed!");
    }
}