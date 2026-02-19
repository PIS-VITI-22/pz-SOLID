# Practical lesson pz-SOLID
# Практична реалізація SOLID принципів

> Рефакторинг «анти-SOLID» коду з демонстрацією кожного принципу на TypeScript.  
> Усі порушення зафіксовані у `src/original/bad-code.ts`, виправлення — у `src/refactored/`.

---

## Структура проєкту

```
├── pz-SOLID
│   ├── src
│   │   ├── original/bad-code.ts     # навмисно "поганий" код з порушеннями
│   │   ├── refactored/index.ts      # код після рефакторингу
│   │   └── interfaces/index.ts      # абстракції та інтерфейси
│   ├── tests
│   │   └── refactored.spec.js       # unit-тести
│   ├── jest.config.js
│   ├── tsconfig.json
│   ├── package.json
│   ├── .editorconfig
│   ├── .gitignore
│   └── README.md
```

---

## Запуск

```bash
npm install
npm test        # збирає TypeScript + запускає Jest тести
```

---

## SOLID принципи — аналіз та рефакторинг

### S — Single Responsibility Principle (SRP)

**Порушення в оригіналі:**  
Клас `OrderManager` виконує одразу три речі: зберігає в БД, відправляє email і генерує звіт.

```typescript
// ❌ ПОГАНО — один клас робить все
class OrderManager {
  processOrder(order) {
    this.db.save(order);           // зберігає
    this.email.send(...);          // відправляє
    console.log("=== ЗВІТ ===");  // генерує звіт
  }
}
```

**Після рефакторингу:**  
Кожен клас має рівно одну відповідальність.

```typescript
// ✅ ДОБРЕ — окремі класи
class InMemoryOrderRepository { save() { ... } }   // тільки зберігає
class ConsoleNotifier          { notify() { ... } } // тільки сповіщає
class OrderReportGenerator     { generate() { ... }}// тільки звіти
```

---

### O — Open/Closed Principle (OCP)

**Порушення в оригіналі:**  
Щоб додати нову знижку треба редагувати `OrderManager` — `if/else` розростається.

```typescript
// ❌ ПОГАНО — редагуємо існуючий клас
if (order.type === "vip") discount = 0.2;
else if (order.type === "regular") discount = 0.1;
// треба "student"? Відкриваємо клас і редагуємо!
```

**Після рефакторингу:**  
Кожна знижка — окремий клас. Новий тип = новий клас, нічого не змінюємо.

```typescript
// ✅ ДОБРЕ — новий клас для нового типу
class VipDiscount     { calculate(t) { return t * 0.20 } }
class RegularDiscount { calculate(t) { return t * 0.10 } }
class StudentDiscount { calculate(t) { return t * 0.15 } } // додали, нічого не чіпали
```

---

### L — Liskov Substitution Principle (LSP)

**Порушення в оригіналі:**  
`PremiumOrder` кидає виняток для малих замовлень — порушує контракт базового класу.

```typescript
// ❌ ПОГАНО — підклас змінює поведінку
class PremiumOrder extends OrderManager {
  processOrder(order) {
    if (order.total < 1000) throw new Error("..."); // ❌ базовий клас так не робить
    super.processOrder(order);
  }
}
```

**Після рефакторингу:**  
`PriorityOrderProcessor` лише додає поведінку, не порушуючи контракт.

```typescript
// ✅ ДОБРЕ — підклас не змінює контракт
class PriorityOrderProcessor extends OrderProcessor {
  process(order) {
    console.log(`[Priority] Пріоритетна обробка #${order.id}`);
    super.process(order); // базова поведінка завжди виконується
  }
}
```

---

### I — Interface Segregation Principle (ISP)

**Порушення в оригіналі:**  
Один великий інтерфейс `IEverything` змушує реалізовувати непотрібні методи.

```typescript
// ❌ ПОГАНО — один жирний інтерфейс
interface IEverything {
  save(); send(); generateReport(); calculateDiscount(); authenticate();
}
```

**Після рефакторингу:**  
Маленькі специфічні інтерфейси — кожен клас реалізує тільки потрібне.

```typescript
// ✅ ДОБРЕ — окремі інтерфейси
interface IRepository  { save(); findById(); }
interface INotifier    { notify(); }
interface IReportGenerator { generate(); }
interface IDiscountStrategy { calculate(); }
```

---

### D — Dependency Inversion Principle (DIP)

**Порушення в оригіналі:**  
`OrderManager` напряму створює `MySQLDatabase` та `GmailSender`.

```typescript
// ❌ ПОГАНО — залежність від конкретних класів
class OrderManager {
  private db    = new MySQLDatabase(); // жорстка залежність
  private email = new GmailSender();  // жорстка залежність
}
```

**Після рефакторингу:**  
`OrderProcessor` залежить від абстракцій, конкретні реалізації передаються ззовні.

```typescript
// ✅ ДОБРЕ — залежність через абстракції (Dependency Injection)
class OrderProcessor {
  constructor(
    private repository: IRepository<Order>,  // абстракція
    private notifier:   INotifier,           // абстракція
    private reporter:   IReportGenerator,    // абстракція
  ) {}
}

// Можна підставити будь-яку реалізацію
new OrderProcessor(new InMemoryOrderRepository(), new SMSNotifier(), new OrderReportGenerator());
new OrderProcessor(new MySQLOrderRepository(),    new ConsoleNotifier(), new OrderReportGenerator());
```

---

## Результати тестів

```
PASS tests/refactored.spec.js
  SRP — Single Responsibility Principle
    ✓ InMemoryOrderRepository зберігає та знаходить замовлення
    ✓ ConsoleNotifier надсилає повідомлення
    ✓ OrderReportGenerator генерує звіт
  OCP — Open/Closed Principle
    ✓ VipDiscount розраховує 20% знижку
    ✓ RegularDiscount розраховує 10% знижку
    ✓ StudentDiscount розраховує 15% знижку
    ✓ NoDiscount повертає 0
    ✓ DiscountFactory створює правильну стратегію
  LSP — Liskov Substitution Principle
    ✓ OrderProcessor обробляє будь-яке замовлення
    ✓ PriorityOrderProcessor замінює OrderProcessor без помилок
  ISP — Interface Segregation Principle
    ✓ SMSNotifier реалізує тільки INotifier
    ✓ InMemoryOrderRepository реалізує тільки IRepository
  DIP — Dependency Inversion Principle
    ✓ OrderProcessor працює з будь-яким INotifier

Tests: 13 passed, 13 total
```

---

## Висновки

| Принцип | Проблема до | Рішення після |
|---------|-------------|---------------|
| **SRP** | 1 клас = 3 обов'язки | 3 окремі класи |
| **OCP** | `if/else` для нових типів | новий тип = новий клас |
| **LSP** | підклас кидає виняток | підклас лише розширює поведінку |
| **ISP** | 1 великий інтерфейс | 4 маленькі специфічні інтерфейси |
| **DIP** | залежність від конкретних класів | залежність від абстракцій (DI) |

SOLID дозволяє писати код, який легко розширювати, тестувати та підтримувати без страху зламати існуючу логіку.

---

## Корисні посилання

- [SOLID Principles Explained](https://www.baeldung.com/solid-principles)
- [SOLID: The First 5 Principles](https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/)
- [Clean Code JavaScript](https://github.com/ryanmcdermott/clean-code-javascript)
