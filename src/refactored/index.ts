import {
  IRepository,
  INotifier,
  IReportGenerator,
  IDiscountStrategy,
  IOrderProcessor,
  Order,
} from "../interfaces";

// ─────────────────────────────────────────────────────────────
// ✅ SRP — кожен клас має ОДНУ відповідальність
// ─────────────────────────────────────────────────────────────

export class InMemoryOrderRepository implements IRepository<Order> {
  private store: Map<number, Order> = new Map();

  save(order: Order): void {
    this.store.set(order.id, order);
    console.log(`  [DB] Збережено замовлення #${order.id}`);
  }

  findById(id: number): Order | undefined {
    return this.store.get(id);
  }
}

export class ConsoleNotifier implements INotifier {
  notify(to: string, message: string): void {
    console.log(`  [Email → ${to}] ${message}`);
  }
}

export class OrderReportGenerator implements IReportGenerator {
  generate(data: object): string {
    const report = `=== ЗВІТ ===\n${JSON.stringify(data, null, 2)}`;
    console.log(" ", report);
    return report;
  }
}

// ─────────────────────────────────────────────────────────────
// ✅ OCP — додаємо нові знижки через нові класи, не редагуємо старі
// ─────────────────────────────────────────────────────────────

export class NoDiscount implements IDiscountStrategy {
  calculate(_total: number): number { return 0; }
}

export class RegularDiscount implements IDiscountStrategy {
  calculate(total: number): number { return total * 0.1; }
}

export class VipDiscount implements IDiscountStrategy {
  calculate(total: number): number { return total * 0.2; }
}

// ✅ OCP: щоб додати StudentDiscount — просто новий клас, нічого не змінюємо
export class StudentDiscount implements IDiscountStrategy {
  calculate(total: number): number { return total * 0.15; }
}

export class DiscountFactory {
  static create(type: string): IDiscountStrategy {
    switch (type) {
      case "vip":     return new VipDiscount();
      case "regular": return new RegularDiscount();
      case "student": return new StudentDiscount();
      default:        return new NoDiscount();
    }
  }
}

// ─────────────────────────────────────────────────────────────
// ✅ DIP — OrderProcessor залежить від абстракцій, не від конкретних класів
// ─────────────────────────────────────────────────────────────

export class OrderProcessor implements IOrderProcessor {
  constructor(
    private repository: IRepository<Order>,   // ✅ абстракція
    private notifier: INotifier,              // ✅ абстракція
    private reporter: IReportGenerator,       // ✅ абстракція
  ) {}

  process(order: Order): void {
    const discount = DiscountFactory.create(order.type);
    const finalTotal = order.total - discount.calculate(order.total);

    this.repository.save({ ...order, total: finalTotal });
    this.notifier.notify(order.userEmail, `Замовлення #${order.id} на суму ${finalTotal}грн прийнято`);
    this.reporter.generate({ orderId: order.id, total: finalTotal, type: order.type });
  }
}

// ─────────────────────────────────────────────────────────────
// ✅ LSP — підклас PriorityOrderProcessor не порушує контракт базового
// ─────────────────────────────────────────────────────────────

export class PriorityOrderProcessor extends OrderProcessor {
  // ✅ LSP: не кидаємо виняток, просто додаємо поведінку
  process(order: Order): void {
    console.log(`  [Priority] Пріоритетна обробка замовлення #${order.id}`);
    super.process(order); // базова поведінка завжди виконується
  }
}

// ─────────────────────────────────────────────────────────────
// Альтернативні реалізації (для демонстрації DIP)
// ─────────────────────────────────────────────────────────────

export class SMSNotifier implements INotifier {
  notify(to: string, message: string): void {
    console.log(`  [SMS → ${to}] ${message}`);
  }
}

export class MySQLOrderRepository implements IRepository<Order> {
  private store: Map<number, Order> = new Map();

  save(order: Order): void {
    this.store.set(order.id, order);
    console.log(`  [MySQL] INSERT INTO orders VALUES (${order.id}, ${order.total})`);
  }

  findById(id: number): Order | undefined {
    return this.store.get(id);
  }
}
