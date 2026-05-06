import { INotificationSender } from '../interfaces/INotificationSender';

// ✅ SRP: відповідає тільки за надсилання email-сповіщень
export class EmailNotificationSender implements INotificationSender {
  send(recipient: string, message: string): void {
    console.log(`[Email] To: ${recipient} | ${message}`);
  }
}
