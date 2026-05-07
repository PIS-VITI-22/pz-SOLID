import { IVisitRepository, INotificationService, IMembershipPlan } from '../interfaces';

// Реалізації DIP
export class MongoVisitRepository implements IVisitRepository {
    recordVisit(memberId: string): void {
        console.log(`Visit for member ${memberId} recorded in MongoDB.`);
    }
}

export class PushNotificationService implements INotificationService {
    sendNotification(contact: string, message: string): void {
        console.log(`[Push to ${contact}]: ${message}`);
    }
}

// Реалізації OCP: Легко додати новий план без зміни системи чекіну
export class BasicPlan implements IMembershipPlan {
    getAccessLevel(): string { return "Gym Area"; }
}

export class PremiumPlan implements IMembershipPlan {
    getAccessLevel(): string { return "Gym + SPA Area"; }
}

export class DigitalPlan implements IMembershipPlan {
    getAccessLevel(): string { return "Online Platform"; }
}