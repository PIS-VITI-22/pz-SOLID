import { INotificationService } from "../interfaces/INotificationService";

export class EmailNotification implements INotificationService {
  send(message: string): void {
    console.log("Email sent:", message);
  }
}
