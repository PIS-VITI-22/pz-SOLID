import { INotifier } from '../interfaces/INotifier';

export class SmsNotifier implements INotifier {
  send(to: string, text: string): void {
    console.log(`SMS [${to}]: ${text}`);
  }
}
