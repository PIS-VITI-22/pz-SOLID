import { IMotorVehicle } from "../../interfaces/lsp/IMotorVehicle";

export class MotorCar implements IMotorVehicle {
    turnOnEngine(): void {
        console.log("Бензиновий двигун запущено.");
    }

    accelerate(): void {
        console.log("Машина розганяється на паливі.");
    }
}