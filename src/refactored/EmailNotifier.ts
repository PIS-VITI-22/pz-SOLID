import { INotifier } from "../interfaces/INotifier";

export class EmailNotifier implements INotifier {
    notify(message: string): void {
        console.log(`Email notification: ${message}`);
    }
}