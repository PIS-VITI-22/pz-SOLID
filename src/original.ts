// SRP: Клас відповідає за бізнес-логіку, БД та Email.
// OCP: Щоб додати новий тип знижки, треба змінювати метод calculateTotal.
// LSP: Якщо ми захочемо створити "Безкоштовне замовлення", метод pay() видасть помилку.
// ISP: Великий інтерфейс змушує реалізовувати методи, які не потрібні.
// DIP: Клас напряму залежить від конкретних реалізацій MySQL та EmailService.

class OrderManager {
    public items: any[] = [];

    addItem(item: any) {
        this.items.push(item);
    }

    calculateTotal(type: string) {
        let total = this.items.reduce((sum, item) => sum + item.price, 0);
        if (type === 'FIXED') total -= 10;
        else if (type === 'PERCENT') total *= 0.9; // Складно розширювати (OCP)
        return total;
    }

    saveToDatabase() {
        console.log("Saving to MySQL..."); // Жорстка залежність (DIP)
    }

    sendConfirmationEmail() {
        console.log("Sending Email..."); // Жорстка залежність (DIP)
    }
}