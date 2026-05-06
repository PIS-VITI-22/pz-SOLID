# Practical lesson pz-SOLID  
# Практична реалізація SOLID принципів  

> У цьому занятті студенти отримують практичні навички застосування SOLID принципів під час рефакторингу існуючого коду.  
> Мета — створити гнучку, масштабовану та чисту архітектуру шляхом застосування SRP, OCP, LSP, ISP та DIP.

---

## Directory Structure
```
├── pz-SOLID
│   ├── src
│   │   ├── original          # код із навмисними порушеннями SOLID
│   │   │   └── Employee.ts
│   │   ├── refactored        # код після рефакторингу
│   │   │   ├── Employee.ts
│   │   │   ├── Manager.ts
│   │   │   ├── Developer.ts
│   │   │   ├── BonusCalculator.ts
│   │   │   ├── EmailNotificationSender.ts
│   │   │   ├── EmployeeRepository.ts
│   │   │   └── EmployeeService.ts
│   │   ├── interfaces        # абстракції та інтерфейси
│   │   │   ├── IEmployee.ts
│   │   │   ├── IBonusCalculator.ts
│   │   │   ├── INotificationSender.ts
│   │   │   └── IEmployeeRepository.ts
│   ├── tests
│   │   └── refactored.spec.js
│   ├── .editorconfig
│   ├── .gitignore
│   ├── jest.config.js
│   ├── package.json
│   └── README.md
```

---

## Аналіз порушень у оригінальному коді

### src/original/Employee.ts
| Принцип | Порушення |
|---|---|
| **SRP** | Один клас: зберігає дані, рахує бонус, надсилає email, генерує звіт |
| **OCP** | Метод `calculateBonus()` треба редагувати для кожної нової ролі |
| **LSP** | `PartTimeEmployee` кидає виняток у `calculateBonus()` — порушує контракт |
| **ISP** | Один великий інтерфейс `IEmployeeAll` з усіма методами |
| **DIP** | Клас сам реалізує деталі (DB, email) замість залежати від абстракцій |

---

## Рефакторинг — застосування SOLID

### ✅ SRP — Single Responsibility Principle
Кожен клас має одну відповідальність:
- `Employee` — тільки дані співробітника
- `BonusCalculator` — тільки розрахунок бонусу
- `EmployeeRepository` — тільки збереження даних
- `EmailNotificationSender` — тільки надсилання сповіщень
- `EmployeeService` — координує процеси

### ✅ OCP — Open/Closed Principle
`BonusCalculator` та `SeniorBonusCalculator` — обидва реалізують `IBonusCalculator`.
Щоб додати новий тип бонусу — створюємо новий клас, не змінюємо існуючий.

### ✅ LSP — Liskov Substitution Principle
`Manager` та `Developer` розширюють `Employee` без порушення контракту.
Обидва можна використовувати скрізь де очікується `Employee`.

### ✅ ISP — Interface Segregation Principle
Замість одного великого інтерфейсу — чотири маленькі:
- `IEmployee`, `IBonusCalculator`, `INotificationSender`, `IEmployeeRepository`

### ✅ DIP — Dependency Inversion Principle
`EmployeeService` отримує залежності через конструктор у вигляді інтерфейсів.
Не залежить від конкретних класів — можна підмінити будь-яку реалізацію.

---

## Як запустити тести

```bash
npm install
npm test
```

### Очікуваний результат
```
PASS tests/refactored.spec.js
  Employee ✓
  LSP: Manager та Developer замінюють Employee ✓
  BonusCalculator ✓
  SeniorBonusCalculator ✓
  EmployeeRepository ✓
  EmployeeService ✓

Test Suites: 1 passed
Tests:       10 passed
```

---

## Useful links

[SOLID Principles Explained](https://www.baeldung.com/solid-principles)  
[SOLID: The First 5 Principles of Object-Oriented Design](https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/)
