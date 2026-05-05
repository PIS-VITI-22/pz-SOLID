import { IPowerProvider, IChargeable, IFuelable, ISystemLogger, ISystemNotifier } from '../interfaces';

// LSP: Базовий абстрактний клас гарантує, що всі джерела енергії вміють подавати струм
export abstract class EnergySource implements IPowerProvider {
    constructor(public name: string, public maxOutputWatts: number) {}
    abstract supplyPower(): string;
}

// OCP: Нові типи пристроїв створюються як окремі класи.
// Вони імплементують лише ті інтерфейси (ISP), які підтримують фізично.
export class SmartPowerStation extends EnergySource implements IChargeable {
    supplyPower(): string {
        return `${this.name} is supplying clean battery power up to ${this.maxOutputWatts}W.`;
    }

    charge(watts: number): string {
        return `${this.name} is charging at ${watts}W via solar/grid.`;
    }
}

export class PetrolInverterGenerator extends EnergySource implements IFuelable {
    supplyPower(): string {
        return `${this.name} engine started. Supplying up to ${this.maxOutputWatts}W.`;
    }

    addFuel(liters: number): string {
        return `Added ${liters}L of petrol to ${this.name}.`;
    }
}

// SRP: Цей клас відповідає виключно за координацію процесу перемикання джерел живлення.
// DIP: Використовує абстракції логера та нотифікатора.
export class EnergyOrchestrator {
    constructor(
        private logger: ISystemLogger,
        private notifier: ISystemNotifier
    ) {}

    public activateSource(source: EnergySource): void {
        if (!source || source.maxOutputWatts <= 0) {
            throw new Error("Invalid energy source configuration");
        }

        try {
            const status = source.supplyPower(); // Поліморфний виклик (OCP/LSP)

            this.logger.writeLog(`Activated: ${status}`);
            this.notifier.notify(`Grid is now powered by ${source.name}. Output limit: ${source.maxOutputWatts}W.`);
        } catch (error: any) {
            this.logger.writeLog(`Failed to activate ${source.name}: ${error.message}`);
            throw error;
        }
    }
}