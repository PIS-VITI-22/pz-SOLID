// src/original/bad-code.ts

// ❌ ПОРУШЕННЯ УСІХ ПРИНЦИПІВ SOLID В ОДНОМУ ФАЙЛІ

export class OrderService {
    // ❌ SRP: Клас робить все: обробляє замовлення, рахує доставку, зберігає в БД, шле імейли.
    // ❌ DIP: Жорстка залежність від конкретних класів (MySQLDatabase, EmailSender).
    
    processOrder(order: any) {
        console.log("Processing order...");

        // ❌ OCP: Якщо з'явиться новий тип доставки, доведеться змінювати цей 'if-else'.
        if (order.shippingType === 'standard') {
            order.shippingCost = 10;
        } else if (order.shippingType === 'express') {
            order.shippingCost = 25;
        } else {
            order.shippingCost = 5;
        }

        order.total = order.price + order.shippingCost;

        // Збереження в БД
        const db = new MySQLDatabase();
        db.save(order);

        // Відправка листа
        const emailer = new EmailSender();
        emailer.sendEmail(order.userEmail, "Order processed");
    }
}

class MySQLDatabase {
    save(order: any) {
        console.log("Saving order to MySQL database...");
    }
}

class EmailSender {
    sendEmail(email: string, message: string) {
        console.log(`Sending email to ${email}: ${message}`);
    }
}

// ❌ ISP: Інтерфейс занадто "жирний". Не всім девайсам потрібен факс.
interface MultiFunctionDevice {
    print(doc: string): void;
    scan(doc: string): void;
    fax(doc: string): void;
}

export class OldPrinter implements MultiFunctionDevice {
    print(doc: string) {
        console.log("Printing:", doc);
    }

    // ❌ LSP: Метод викидає помилку, порушуючи очікування від базового інтерфейсу.
    scan(doc: string) {
        throw new Error("I cannot scan!");
    }

    fax(doc: string) {
        throw new Error("I cannot fax!");
    }
}