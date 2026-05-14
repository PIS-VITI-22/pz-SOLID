import { IEmailService } from "../interfaces/IEmailService";

export class EmailService implements IEmailService {
  send(user: any): void {
    console.log("Email sent to:", user.name);
  }
}