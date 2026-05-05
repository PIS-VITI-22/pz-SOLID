import { EnergyOrchestrator, SmartPowerStation, PetrolInverterGenerator } from '../src/refactored/energyDevices';
import { ISystemLogger, ISystemNotifier } from '../src/interfaces';

describe('EnergyOrchestrator (SOLID Refactored)', () => {
    let mockLogger: ISystemLogger;
    let mockNotifier: ISystemNotifier;
    let orchestrator: EnergyOrchestrator;

    beforeEach(() => {
        // DIP: Мокаємо залежності
        mockLogger = { writeLog: jest.fn() };
        mockNotifier = { notify: jest.fn() };
        orchestrator = new EnergyOrchestrator(mockLogger, mockNotifier);
    });

    it('should correctly activate a smart power station (battery)', () => {
        const station = new SmartPowerStation('Delta Power Station', 1500);

        orchestrator.activateSource(station);

        expect(mockLogger.writeLog).toHaveBeenCalledWith(expect.stringContaining('supplying clean battery power'));
        expect(mockNotifier.notify).toHaveBeenCalledWith(expect.stringContaining('Output limit: 1500W'));
    });

    it('should correctly activate a petrol inverter generator (OCP & LSP compliance)', () => {
        const generator = new PetrolInverterGenerator('3kW Inverter Gen', 3000);

        orchestrator.activateSource(generator);

        expect(mockLogger.writeLog).toHaveBeenCalledWith(expect.stringContaining('engine started'));
        expect(mockNotifier.notify).toHaveBeenCalledWith(expect.stringContaining('Output limit: 3000W'));
    });

    it('should allow fueling the generator independently of the orchestrator (ISP)', () => {
        const generator = new PetrolInverterGenerator('2.8kW Gen', 2800);
        const fuelStatus = generator.addFuel(5);

        expect(fuelStatus).toBe('Added 5L of petrol to 2.8kW Gen.');
        // Станція SmartPowerStation взагалі не має методу addFuel, що підтверджує дотримання ISP
    });
});