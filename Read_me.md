# Practical lesson — SOLID Principles

## Аналіз original коду

Original OrderService порушував:

- SRP — кілька відповідальностей
- OCP — необхідність змінювати код для нових способів оплати
- LSP — відсутність абстракцій
- ISP — відсутність інтерфейсів
- DIP — залежність від конкретних реалізацій

---

## Після рефакторингу

Було створено окремі класи:

- OrderRepository
- CreditCardPayment
- EmailNotification

Та інтерфейси:

- IPaymentProcessor
- INotificationService
- IOrderRepository

---

## Реалізовані принципи

✔ SRP — кожен клас має одну відповідальність  
✔ OCP — можна додати новий тип оплати без зміни OrderService  
✔ LSP — будь-яка реалізація IPaymentProcessor може бути підставлена  
✔ ISP — інтерфейси маленькі та конкретні  
✔ DIP — залежності через абстракції  

---

## Запуск

npm install  
npm run build  
npm test  

---

## Висновок

SOLID принципи дозволяють створювати
гнучку, розширювану та легко тестовану архітектуру.
