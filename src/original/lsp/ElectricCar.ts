import { Car } from "./Car";
export class ElectricCar implements Car {
    turnOnEngine(): void {
        throw new Error("Упс! У електромобіля немає двигуна для запуску!");
    }

    accelerate(): void {
        console.log("Електромобіль миттєво розганяється на електриці.");
    }
}