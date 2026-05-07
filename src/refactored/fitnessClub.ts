import { IMembershipPlan, IVisitRepository, INotificationService, IPhysicalAccess, IDigitalAccess } from '../interfaces';

// LSP: Базовий абстрактний клас, що визначає загальний контракт користувача
export abstract class ClubMember {
    constructor(
        public id: string,
        public contactInfo: string,
        public plan: IMembershipPlan
    ) {}

    abstract getPrimaryActivity(): string;
}

// Специфічні класи реалізують лише ті інтерфейси (ISP), які їм потрібні
export class PhysicalMember extends ClubMember implements IPhysicalAccess {
    getPrimaryActivity(): string {
        return `Working out in ${this.plan.getAccessLevel()}`;
    }

    enterFacility(): string {
        return "Turnstile unlocked.";
    }
}

export class VirtualMember extends ClubMember implements IDigitalAccess {
    getPrimaryActivity(): string {
        return `Browsing ${this.plan.getAccessLevel()}`;
    }

    streamWorkouts(): string {
        return "Video stream started.";
    }
}

// SRP: Цей клас відповідає виключно за реєстрацію активності.
export class AccessControlSystem {
    constructor(
        private repository: IVisitRepository,
        private notifier: INotificationService
    ) {}

    public registerActivity(member: ClubMember): void {
        if (!member) throw new Error("Invalid member profile");

        const activity = member.getPrimaryActivity(); // Поліморфний виклик (OCP/LSP)

        this.repository.recordVisit(member.id);
        this.notifier.sendNotification(
            member.contactInfo,
            `Activity started: ${activity}`
        );
    }
}