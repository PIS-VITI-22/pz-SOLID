export class EmailService {
    sendEmail(email: string, message: string): void {
        console.log(`[SRP] Email sent to ${email}: ${message}`);
    }
}