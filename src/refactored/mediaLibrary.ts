import { IPlayable, IReadable, IVideoSettings, IActivityLogger, IBillingService, IPricingStrategy } from '../interfaces';

// LSP: Базовий абстрактний клас для будь-якого цифрового контенту
export abstract class DigitalMedia {
    constructor(
        public id: string,
        public title: string,
        public pricing: IPricingStrategy
    ) {}

    // Кожен тип медіа має свій спосіб "споживання"
    abstract consume(): string;
}

// OCP & ISP: Кожен клас імплементує лише ті інтерфейси, які мають фізичний сенс
export class Movie extends DigitalMedia implements IPlayable, IVideoSettings {
    consume(): string {
        return `Streaming movie: ${this.title}`;
    }

    play(): string { return "Video playback started."; }
    setResolution(res: string): string { return `Resolution adjusted to ${res}.`; }
}

export class EBook extends DigitalMedia implements IReadable {
    consume(): string {
        return `Opening e-book reader for: ${this.title}`;
    }

    turnPage(): string { return "Flipped to the next page."; }
}

// SRP: Бібліотекар відповідає ВИКЛЮЧНО за процес видачі контенту (оркестрація)
export class LibraryOrchestrator {
    constructor(
        private logger: IActivityLogger,
        private billing: IBillingService
    ) {}

    public provideAccess(userId: string, media: DigitalMedia): void {
        const price = media.pricing.getPrice();

        // Виклик білінгу через абстракцію (DIP)
        if (price > 0 && !this.billing.charge(userId, price)) {
            throw new Error("Payment failed. Access denied.");
        }

        // Поліморфний виклик контенту (LSP/OCP)
        const action = media.consume();

        this.logger.log(`User ${userId} accessed media ${media.id} (${action})`);
    }
}