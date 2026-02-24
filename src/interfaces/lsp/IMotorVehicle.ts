import { IBaseVehicle } from "./IBaseVehicle";
export interface IMotorVehicle extends IBaseVehicle {
    turnOnEngine(): void;
}