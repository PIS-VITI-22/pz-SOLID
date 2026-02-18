import { INotifier } from "../interfaces";

export class SmsNotifier implements INotifier {
  send(to: string, message: string): void {
    console.log(`SMS to ${to}: ${message}`);
  }
}
