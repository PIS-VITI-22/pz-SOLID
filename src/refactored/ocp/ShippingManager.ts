import { IShipping } from "../../interfaces/ocp/IShipping";

export class ShippingManager {
    calculate(weight: number, shippingMethod: IShipping): number {
        return shippingMethod.getCost(weight);
    }
}