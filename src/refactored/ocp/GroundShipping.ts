import { IShipping } from "../../interfaces/ocp/IShipping";

export class GroundShipping implements IShipping {
    getCost(weight: number): number {
        return weight * 1.5;
    }
}