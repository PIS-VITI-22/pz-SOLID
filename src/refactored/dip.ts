import { INotifier } from "../interfaces";

export class OrderProcessor {
  constructor(private notifier: INotifier) {}

  process(amount: number): void {
    this.notifier.send("user@mail.com", `Total: ${amount}`);
  }
}

export class EmailSender implements INotifier {
  send(to: string, message: string): void {
    console.log(`Email to ${to}: ${message}`);
  }
}
