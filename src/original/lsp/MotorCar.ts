import { Car } from "./Car";
export class MotorCar implements Car {
    turnOnEngine(): void {
        console.log("Двигун внутрішнього згоряння запущено.");
    }

    accelerate(): void {
        console.log("Машина розганяється на паливі.");
    }
}