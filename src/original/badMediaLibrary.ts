// Порушення ISP: Універсальний інтерфейс змушує всі медіа реалізовувати невластиві їм функції
export interface IMediaOperations {
    play(): void;
    turnPage(): void; // Відео не має сторінок
    changeResolution(res: string): void; // Аудіо та книги не мають роздільної здатності
}

// Порушення DIP: Жорстка прив'язка до конкретних сервісів
class LocalFileLogger {
    logActivity(msg: string) { console.log(`[FILE LOG]: ${msg}`); }
}

class StripeBilling {
    chargeUser(userId: string, amount: number) { console.log(`Charged ${userId} $${amount} via Stripe.`); }
}

// Порушення SRP: Клас керує доступом, білінгом та логуванням
export class BadMediaManager implements IMediaOperations {
    private logger = new LocalFileLogger();
    private billing = new StripeBilling();

    public accessMedia(mediaType: string, userId: string, title: string) {
        // Порушення OCP: Для додавання подкастів доведеться змінювати цей метод
        if (mediaType === "movie") {
            console.log(`Starting video stream for: ${title}`);
            this.billing.chargeUser(userId, 5);
        } else if (mediaType === "ebook") {
            console.log(`Opening e-book: ${title}`);
            this.billing.chargeUser(userId, 2);
        } else {
            throw new Error("Unknown media type");
        }

        this.logger.logActivity(`User ${userId} accessed ${title}`);
    }

    public play(): void { console.log("Playing media..."); }
    public turnPage(): void { console.log("Next page..."); }
    public changeResolution(res: string): void { console.log(`Resolution set to ${res}`); }
}

// Порушення LSP: Нащадок ламає логіку. Текстова книга не може змінити роздільну здатність відео.
export class EBookMedia extends BadMediaManager {
    public changeResolution(res: string): void {
        throw new Error("Cannot change resolution on a text E-Book!");
    }
}