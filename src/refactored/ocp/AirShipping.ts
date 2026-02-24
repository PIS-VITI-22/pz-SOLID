import { IShipping } from "../../interfaces/ocp/IShipping";

export class AirShipping implements IShipping {
    getCost(weight: number): number {
        return weight * 5.0;
    }
}