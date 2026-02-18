# Звіт: рефакторинг за принципами SOLID

## Предметна область

Система замовлень інтернет-магазину: клієнт замовляє товар, отримує знижку, замовлення зберігається та надсилається повідомлення.

---

## 1. Аналіз вихідного коду

Файл: `src/original/OrderService.ts`

Один клас `OrderService` робить все: рахує знижку, зберігає замовлення, відправляє email/sms. Підклас `FreeOrderService` ламає поведінку батьківського класу.

### Знайдені порушення

| Принцип | Що порушено |
|---------|-------------|
| **SRP** | `OrderService` має 3 відповідальності: знижки, збереження, нотифікація |
| **OCP** | Нова знижка = дописати `else if` в `getDiscount()` |
| **LSP** | `FreeOrderService.getDiscount()` кидає помилку замість повернення числа |
| **ISP** | Інтерфейс `IOrderService` змушує реалізовувати і `sendEmail`, і `sendSms` |
| **DIP** | Масив `orders[]` прямо в класі, `sendEmail` захардкоджено в `createOrder` |

---

## 2. Рефакторинг

### Інтерфейси (`src/interfaces/`)

| Файл | Опис |
|------|------|
| `IDiscount.ts` | `calculate(price): number` — стратегія знижки |
| `INotifier.ts` | `send(to, text): void` — відправка повідомлення |
| `IOrderRepo.ts` | `save(order)` / `getAll()` — збереження замовлень |

### Класи (`src/refactored/`)

| Файл | Опис |
|------|------|
| `RegularDiscount.ts` | Знижка 5% |
| `VIPDiscount.ts` | Знижка 20% |
| `EmailNotifier.ts` | Відправка email |
| `SmsNotifier.ts` | Відправка SMS |
| `InMemoryOrderRepo.ts` | Зберігає замовлення в масиві |
| `OrderService.ts` | Оркеструє процес, залежить тільки від інтерфейсів |

---

## 3. Як застосовано кожен принцип

### SRP — Single Responsibility

**Було:** один клас = знижки + збереження + email + sms.
**Стало:** кожен клас робить одну річ. `OrderService` лише з'єднує компоненти.

### OCP — Open/Closed

**Було:** додати знижку "student" = змінити `if/else` в `getDiscount()`.
**Стало:** створити `StudentDiscount implements IDiscount` — жоден існуючий файл не змінюється.

### LSP — Liskov Substitution

**Було:** `FreeOrderService` кидає помилку в `getDiscount()`, хоча батьківський клас повертає число.
**Стало:** всі знижки реалізують `IDiscount` і повертають число. `RegularDiscount` і `VIPDiscount` взаємозамінні.

### ISP — Interface Segregation

**Було:** один інтерфейс `IOrderService` з методами `sendEmail` та `sendSms` — клас змушений реалізовувати обидва.
**Стало:** інтерфейс `INotifier` має тільки метод `send()`. Кожен клас реалізує тільки те, що йому потрібно.

### DIP — Dependency Inversion

**Було:** `OrderService` створює масив `orders[]` та викликає `sendEmail` прямо всередині.
**Стало:** залежності (`IDiscount`, `INotifier`, `IOrderRepo`) передаються через конструктор. `OrderService` не знає про конкретні реалізації.

---

## 4. Тести

```bash
npm test
```

Файл: `tests/refactored.spec.ts` — 7 тестів, що перевіряють кожен компонент окремо та їх інтеграцію.
