import { IBaseVehicle } from "../../interfaces/lsp/IBaseVehicle";

export class ElectricCar implements IBaseVehicle {
    // Електрокар не має методу turnOnEngine, і це ПРАВИЛЬНО за LSP.
    // Він не змушений "брехати" або кидати помилки.
    accelerate(): void {
        console.log("Електромобіль безшумно прискорюється.");
    }
}