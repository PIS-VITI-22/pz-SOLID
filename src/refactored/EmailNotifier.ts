import { INotifier } from '../interfaces/INotifier';

// ✅ SRP: тільки надсилання email
export class EmailNotifier implements INotifier {
  notify(to: string, message: string): void {
    console.log(`[Email] To: ${to} | ${message}`);
  }
}
