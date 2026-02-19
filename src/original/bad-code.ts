/**
 * ORIGINAL — КОД З ПОРУШЕННЯМИ ВСІХ SOLID ПРИНЦИПІВ
 * Цей файл навмисно написаний "погано" для демонстрації проблем.
 */

// ❌ SRP: клас робить все одразу — зберігає дані, відправляє email, генерує звіт
// ❌ OCP: щоб додати новий тип знижки треба редагувати цей клас
// ❌ LSP: підклас PremiumOrder змінює поведінку методу так що порушує контракт
// ❌ ISP: один величезний інтерфейс змушує реалізовувати непотрібні методи
// ❌ DIP: клас напряму залежить від конкретних реалізацій (MySQLDatabase, GmailSender)

class MySQLDatabase {
  save(data: object): void {
    console.log("Saving to MySQL:", data);
  }
}

class GmailSender {
  send(to: string, message: string): void {
    console.log(`Gmail → ${to}: ${message}`);
  }
}

// ❌ Порушення SRP, OCP, DIP одночасно
class OrderManager {
  private db = new MySQLDatabase();   // ❌ DIP: пряма залежність
  private email = new GmailSender();  // ❌ DIP: пряма залежність

  processOrder(order: { id: number; total: number; userEmail: string; type: string }) {
    // ❌ SRP: зберігає в БД
    this.db.save(order);

    // ❌ OCP: щоб додати новий тип знижки — редагуємо цей метод
    let discount = 0;
    if (order.type === "vip") discount = 0.2;
    else if (order.type === "regular") discount = 0.1;
    // треба додати "student"? Редагуємо клас!

    const finalTotal = order.total * (1 - discount);

    // ❌ SRP: відправляє email
    this.email.send(order.userEmail, `Замовлення #${order.id} на суму ${finalTotal}грн прийнято`);

    // ❌ SRP: генерує звіт тут же
    console.log(`=== ЗВІТ ===\nЗамовлення: ${order.id}\nСума: ${finalTotal}\nТип: ${order.type}`);
  }
}

// ❌ ISP: один великий інтерфейс — всі методи в одному місці
interface IEverything {
  save(data: object): void;
  send(to: string, msg: string): void;
  generateReport(id: number): void;
  calculateDiscount(total: number): number;
  authenticate(user: string): boolean;
}

// ❌ LSP: підклас змінює поведінку — processOrder кидає помилку замість обробки
class PremiumOrder extends OrderManager {
  processOrder(order: { id: number; total: number; userEmail: string; type: string }) {
    if (order.total < 1000) {
      throw new Error("Premium замовлення мінімум 1000грн!"); // ❌ порушує контракт базового класу
    }
    super.processOrder(order);
  }
}
