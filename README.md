# Practical lesson pz-SOLID  
# Практична реалізація SOLID принципів  

> У цьому занятті студенти отримують практичні навички застосування SOLID принципів під час рефакторингу існуючого коду.  
> Мета — створити гнучку, масштабовану та чисту архітектуру шляхом застосування SRP, OCP, LSP, ISP та DIP.

---

## What need to do:
* Провести аналіз вихідного «анти-SOLID» коду  
* Визначити порушення кожного SOLID принципу  
* Виконати рефакторинг згідно з:
  * SRP — Single Responsibility Principle  
  * OCP — Open/Closed Principle  
  * LSP — Liskov Substitution Principle  
  * ISP — Interface Segregation Principle  
  * DIP — Dependency Inversion Principle  
* Створити відповідні інтерфейси й абстракції  
* Усунути зайві або циклічні залежності  
* Додати мінімальний набір unit-тестів після рефакторингу  

---

## Acceptance criteria
* Реалізація на мові Typescript 
* Студент розуміє кожен SOLID принцип та пояснює його застосування  
* Увесь вихідний код проаналізовано  
* Усі порушення SOLID знайдено та описано  
* Після рефакторингу:
  * Кожен клас має одну відповідальність (SRP)  
  * Код розширюється через нові класи, а не редагування існуючих (OCP)  
  * Класи-нащадки повністю заміщають базові (LSP)  
  * Інтерфейси невеликі й специфічні (ISP)  
  * Залежності реалізовані через абстракції (DIP)  
* Код структурований, логічний та зрозумілий  
* Усі тести проходять успішно  
* Звіт оформлений у Markdown (README.md)

## Directory Structure
```
├── pz-SOLID
│   ├── src
│   │   ├── original          # код із навмисними порушеннями SOLID
│   │   ├── refactored        # код після рефакторингу
│   │   ├── interfaces        # абстракції та інтерфейси
│   ├── tests
│   │   ├── refactored.spec.ts
│   ├── .editorconfig
│   ├── .gitignore
│   ├── jest.config.js
│   ├── package.json
│   ├── tsconfig.json
│   ├── README.md
└──
```

## Аналіз порушень SOLID у вихідному коді

### Вихідний код: `src/original/Product.ts`

**SRP — порушення:**  
Клас `Product` відповідає за зберігання даних, розрахунок знижки, збереження в базу даних і надсилання email — це 4 різні відповідальності в одному класі.

**OCP — порушення:**  
Метод `calculateDiscount()` використовує `if/else` для категорій. Щоб додати нову категорію, треба змінювати існуючий клас.

**LSP — порушення:**  
`DigitalProduct` перевизначає `calculateDiscount()` і кидає виняток. Не можна замінити `Product` на `DigitalProduct` — поведінка порушена.

**ISP — порушення:**  
Інтерфейс `IProductAll` об'єднує методи для знижок, збереження та email. Класи змушені реалізовувати непотрібні їм методи.

**DIP — порушення:**  
Клас `Product` безпосередньо викликає `console.log` та `fetch` замість залежати від абстракцій.

---

## Рефакторинг

### SRP
- `Product` — тільки дані  
- `ProductRepository` — тільки збереження  
- `EmailNotifier` — тільки повідомлення  
- `DiscountCalculator` — тільки розрахунок знижки  
- `ProductService` — координація процесів  

### OCP
- `DiscountCalculator` — базовий розрахунок  
- `SaleDiscountCalculator` — розширення для розпродажу (новий клас, не змінює старий)  

### LSP
- `ElectronicsProduct` і `ClothingProduct` повністю замінюють `Product` без порушення поведінки  

### ISP
- `IProduct` — тільки поля продукту  
- `IDiscountCalculator` — тільки `calculate()`  
- `IProductRepository` — тільки `save()`, `findByName()`  
- `INotifier` — тільки `notify()`  

### DIP
- `ProductService` залежить від `IProductRepository`, `IDiscountCalculator`, `INotifier` — не від конкретних класів  

---

## Useful links

[SOLID Principles Explained](https://www.baeldung.com/solid-principles)

[SOLID: The First 5 Principles of Object-Oriented Design](https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/)

[JavaScript SOLID: Реалізація принципів](https://khalilstemmler.com/articles/solid-principles/)

[Clean Code Concepts Adapted for JavaScript](https://github.com/ryanmcdermott/clean-code-javascript)

[Dependency Injection in JavaScript](https://javascript.plainenglish.io/dependency-injection-in-javascript-1b82a8101c1a)
