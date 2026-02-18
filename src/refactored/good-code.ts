import { Order, IMailer, IRepository } from "../interfaces/types.js";

export class EmailService implements IMailer {
    sendReceipt(email: string, amount: number) {
        console.log(`Email sent to ${email}: ${amount}$`);
    }
}

export class OrderRepository implements IRepository {
    save(order: Order) {
        console.log(`Order ${order.id} saved to Database.`);
    }
}

export class OrderProcessor {
    constructor(private mailer: IMailer, private repo: IRepository) {}

    process(order: Order) {
        const total = order.price * order.quantity;
        this.repo.save(order);
        this.mailer.sendReceipt(order.customerEmail, total);
    }
}