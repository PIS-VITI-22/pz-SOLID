// ПОРУШЕННЯ OCP: щоб додати новий тип сповіщення —
// треба лізти всередину існуючого методу send() і дописувати новий else if.
// Клас не закритий для змін — кожне розширення ламає існуючий код.

class NotificationService {
    send(message: string, type: 'email' | 'sms' | 'push') {
        // Кожен новий тип = новий else if тут же
        if (type === 'email') {
            console.log("Email sent");
        } else if (type === 'sms') {
            console.log("SMS sent");
        } else if (type === 'push') {
            console.log("Push sent");
        }
    }
}
const notificator = new NotificationService();
notificator.send("Hello!", 'sms');