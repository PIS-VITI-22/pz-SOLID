// ВИПРАВЛЕННЯ OCP: кожен тип сповіщення — окремий клас.
// Щоб додати новий тип — просто створюємо новий клас, нічого не міняємо.
// NotificationService як концепція тепер закрита для змін, відкрита для розширення.

//  Інтерфейс — контракт для всіх типів сповіщень
export interface INotifier {
    send(message: string): void;
}
//  Новий тип = новий клас, жодних змін в існуючому коді
export class EmailNotifier implements INotifier {
    send(message: string) { console.log(message + " : Email sent"); }
}
export class SmsNotifier implements INotifier {
    send(message: string) { console.log(message + " : SMS sent"); }
}
export class PushNotifier implements INotifier {
    send(message: string) { console.log(message + " : Push sent"); }
}
const email = new EmailNotifier();
email.send("Hello");
const sms = new SmsNotifier();
sms.send("Hello!");
const push = new PushNotifier();
push.send("Hello!");