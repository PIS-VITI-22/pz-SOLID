// ISP: Спеціалізовані інтерфейси для різних типів контенту
export interface IPlayable {
    play(): string;
}

export interface IReadable {
    turnPage(): string;
}

export interface IVideoSettings {
    setResolution(res: string): string;
}

// DIP: Абстракції для інфраструктури (білінг та логування)
export interface IActivityLogger {
    log(message: string): void;
}

export interface IBillingService {
    charge(userId: string, amount: number): boolean;
}

// OCP: Абстракція для стратегії ціноутворення
export interface IPricingStrategy {
    getPrice(): number;
}