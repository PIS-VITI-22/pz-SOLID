// Порушення ISP: Інтерфейс змушує реалізовувати всі можливі послуги клубу
export interface IClubServices {
    enterGym(): void;
    accessSpaZone(): void;
    watchOnlineWorkouts(): void;
}

// Порушення DIP: Клас залежить від конкретних інструментів, а не від абстракцій
class SqlDatabase {
    saveVisit(data: any) { console.log("Visit saved to SQL DB:", data); }
}

class SmsService {
    sendSms(phone: string, msg: string) { console.log(`SMS to ${phone}: ${msg}`); }
}

// Порушення SRP: Клас відповідає за бізнес-логіку доступу, збереження даних та сповіщення
export class BadFitnessManager implements IClubServices {
    private db = new SqlDatabase();
    private sms = new SmsService();

    public checkIn(memberType: string, phone: string) {
        // Порушення OCP: Додавання нового типу абонемента вимагає зміни цього методу
        if (memberType === "basic") {
            console.log("Access granted to Gym only.");
        } else if (memberType === "premium") {
            console.log("Access granted to Gym and SPA.");
        } else if (memberType === "online") {
            console.log("Access granted to Online Platform.");
        } else {
            throw new Error("Unknown membership type");
        }

        this.db.saveVisit({ type: memberType, time: new Date() });
        this.sms.sendSms(phone, "Thank you for visiting!");
    }

    public enterGym(): void { console.log("Entering physical gym..."); }
    public accessSpaZone(): void { console.log("Entering SPA..."); }
    public watchOnlineWorkouts(): void { console.log("Streaming video..."); }
}

// Порушення LSP: Нащадок ламає логіку базового класу (онлайн-користувач не може фізично увійти в зал)
export class OnlineOnlyMember extends BadFitnessManager {
    public enterGym(): void {
        throw new Error("Online members cannot physically enter the gym!");
    }
}