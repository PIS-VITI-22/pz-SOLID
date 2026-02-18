import { INotifier } from '../interfaces/INotifier';

export class EmailNotifier implements INotifier {
  send(to: string, text: string): void {
    console.log(`EMAIL [${to}]: ${text}`);
  }
}
