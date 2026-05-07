// Порушення ISP: Інтерфейс вимагає методів, які не підходять для всіх пристроїв
export interface IEnergyDevice {
    supplyPower(): void;
    refuel(): void; // Акумуляторні станції та сонячні панелі не потребують палива
}

// Порушення DIP: Клас залежить від конкретних реалізацій, а не абстракцій
class ConsoleLogger {
    log(msg: string) { console.log(`[LOG]: ${msg}`); }
}

class TelegramNotifier {
    send(msg: string) { console.log(`[Telegram]: ${msg}`); }
}

// Порушення SRP: Клас займається комутацією живлення, логуванням та сповіщеннями
export class BadEnergyManager implements IEnergyDevice {
    private logger = new ConsoleLogger();
    private notifier = new TelegramNotifier();

    public switchPowerSource(deviceType: string, capacity: number) {
        // Порушення OCP: Щоб додати новий пристрій (наприклад, вітряк), треба міняти цей метод
        if (deviceType === "PowerStation") {
            this.logger.log(`Switching to Portable Power Station. Capacity: ${capacity}Wh`);
        } else if (deviceType === "InverterGenerator") {
            this.logger.log(`Starting Inverter Generator. Output: ${capacity}W`);
        } else {
            throw new Error("Unknown power source");
        }

        this.notifier.send(`Power source changed to ${deviceType}`);
    }

    public supplyPower(): void {
        console.log("Supplying electricity to the grid...");
    }

    public refuel(): void {
        console.log("Adding petrol...");
    }
}

// Порушення LSP: Нащадок ламає очікувану поведінку базового класу, викидаючи помилку
export class PortablePowerStation extends BadEnergyManager {
    public refuel(): void {
        throw new Error("Cannot refuel a battery power station with petrol!");
    }
}