import { INotificationService } from "../../interfaces/srp/INotificationService";

export class EmailService implements INotificationService {
    send(to: string, message: string): void {
        console.log(`Email відправлено на ${to}: ${message}`);
    }
}