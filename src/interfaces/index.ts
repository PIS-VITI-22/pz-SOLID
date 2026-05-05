// ISP: Розділені інтерфейси. Не кожен пристрій можна заправити або зарядити.
export interface IPowerProvider {
    supplyPower(): string;
}

export interface IFuelable {
    addFuel(liters: number): string;
}

export interface IChargeable {
    charge(watts: number): string;
}

// DIP: Інтерфейси для інфраструктурних сервісів
export interface ISystemLogger {
    writeLog(message: string): void;
}

export interface ISystemNotifier {
    notify(message: string): void;
}