import { INotifier } from "../interfaces";
import { ILogger } from "../interfaces";
export class EmailNotifier implements INotifier {
  send(to: string, message: string): void {
    console.log(`Email to ${to}: ${message}`);
  }
}

export class ConsoleLogger implements ILogger {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}
