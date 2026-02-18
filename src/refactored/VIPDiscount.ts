import { IDiscount } from '../interfaces/IDiscount';

export class VIPDiscount implements IDiscount {
  calculate(price: number): number {
    return price * 0.2;
  }
}
