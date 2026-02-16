// ✅ OCP: Легко додавати нові типи нотифікацій без зміни існуючого коду
// ✅ SRP: Кожен сервіс відповідає за один тип нотифікацій

import { INotificationService, IEmailService } from "../interfaces/interfaces";

export class EmailNotificationService implements INotificationService {
  send(recipient: string, message: string): void {
    console.log(`📧 Email to ${recipient}: ${message}`);
  }
}

export class SMSNotificationService implements INotificationService {
  send(recipient: string, message: string): void {
    console.log(`📱 SMS to ${recipient}: ${message}`);
  }
}

export class PushNotificationService implements INotificationService {
  send(recipient: string, message: string): void {
    console.log(`🔔 Push notification to ${recipient}: ${message}`);
  }
}

// ✅ OCP: Новий тип нотифікації додається без зміни існуючих
export class SlackNotificationService implements INotificationService {
  send(recipient: string, message: string): void {
    console.log(`💬 Slack message to ${recipient}: ${message}`);
  }
}

// ✅ SRP: Відповідає тільки за welcome email
export class WelcomeEmailService implements IEmailService {
  sendWelcomeEmail(email: string, name: string): void {
    console.log(`📧 Welcome email sent to ${email}`);
    console.log(`   Hi ${name}, welcome to our platform!`);
  }
}