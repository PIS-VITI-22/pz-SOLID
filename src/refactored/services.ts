import { IActivityLogger, IBillingService } from '../interfaces';

// Реалізації DIP (Модулі нижнього рівня)
export class CloudActivityLogger implements IActivityLogger {
    log(message: string): void {
        console.log(`[CloudTelemetry] ${message}`);
    }
}

export class PayPalBillingService implements IBillingService {
    charge(userId: string, amount: number): boolean {
        console.log(`[PayPal] Successfully charged ${userId} $${amount}`);
        return true;
    }
}