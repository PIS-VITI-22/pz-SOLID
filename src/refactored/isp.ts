import { IDiscount } from "../interfaces";

export class FreeOrder implements IDiscount {
  calculate(amount: number): number {
    return amount;
  }
}
