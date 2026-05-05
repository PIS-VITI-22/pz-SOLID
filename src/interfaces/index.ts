// ISP: Розділені інтерфейси для різних зон доступу
export interface IPhysicalAccess {
    enterFacility(): string;
}

export interface ISpaAccess {
    enterSpa(): string;
}

export interface IDigitalAccess {
    streamWorkouts(): string;
}

// DIP: Абстракції для інфраструктури
export interface IVisitRepository {
    recordVisit(memberId: string): void;
}

export interface INotificationService {
    sendNotification(contact: string, message: string): void;
}

// OCP: Інтерфейс для правил доступу за абонементом
export interface IMembershipPlan {
    getAccessLevel(): string;
}