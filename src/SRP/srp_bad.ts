// ПОРУШЕННЯ SRP: клас UserProfile робить три речі одночасно —
// зберігає дані користувача, записує в БД і форматує HTML.
// Якщо зміниться БД або дизайн HTML — доведеться міняти один і той же клас.

class UserProfile {
    constructor(public name: string, public email: string) {}
    // Збереження в БД — це не відповідальність моделі даних
    saveToDatabase() {
        console.log(`Saving ${this.name} to DB...`);
    }
    // Форматування HTML — це не відповідальність моделі даних
    formatAsHtml() {
        return `<div>${this.name}</div>`;
    }
}
const user = new UserProfile("Alice", "alice@gmail.com");
user.saveToDatabase();
console.log(user.formatAsHtml());