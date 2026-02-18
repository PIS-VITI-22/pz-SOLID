import { IDiscount } from "../interfaces";

export class RegularDiscount implements IDiscount {
  calculate(amount: number): number {
    return amount * 0.05;
  }
}

export class PremiumDiscount implements IDiscount {
  calculate(amount: number): number {
    return amount * 0.15;
  }
}

export class VipDiscount implements IDiscount {
  calculate(amount: number): number {
    return amount * 0.25;
  }
}
