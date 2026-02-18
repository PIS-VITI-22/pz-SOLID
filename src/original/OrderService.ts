
export class OrderService {
    processOrder(order: any) {
        // Порушення SRP
        const total = order.price * order.quantity;
        console.log(`Processing order for ${order.item}...`);

        // Порушення DIP
        const database = new MySqlDatabase();
        database.save({ ...order, total });

        console.log("Email sent to customer!");
    }
}

class MySqlDatabase {
    save(data: any) {
        console.log("Saving to MySQL database...");
    }
}