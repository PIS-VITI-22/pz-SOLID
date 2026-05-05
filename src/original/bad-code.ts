// src/original/bad-code.ts

class MySQLDatabase {
    save(order: Order) { console.log("Saving to MySQL", order); }
}

class SMTPEmailSender {
    send(email: string, msg: string) { console.log("Sending email", email, msg); }
}

interface IOrderHandler {
    processOrder(order: Order): void;
    printShippingLabel(order: Order): void; // ISP Violation
}

class Order {
    constructor(public type: string, public total: number) {}
    calculateShipping() { return this.total * 0.1; }
}

class DigitalOrder extends Order {
    calculateShipping(): number {
        // LSP Violation
        throw new Error("Digital orders don't have shipping!");
    }
}

class OrderProcessor implements IOrderHandler {
    db = new MySQLDatabase();           // DIP Violation
    emailSender = new SMTPEmailSender(); // DIP Violation

    processOrder(order: Order) {
        // OCP Violation
        if (order.type === 'VIP') {
            order.total -= order.total * 0.2;
        } else if (order.type === 'Standard') {
            order.total -= order.total * 0.05;
        }

        // SRP Violation
        this.db.save(order);
        this.emailSender.send("user@test.com", "Order processed");
    }

    printShippingLabel(order: Order) {
        console.log("Printing label for order");
    }
}