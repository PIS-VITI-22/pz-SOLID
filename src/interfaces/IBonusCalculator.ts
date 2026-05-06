import { IEmployee } from './IEmployee';

// ISP: окремий інтерфейс тільки для розрахунку бонусу
export interface IBonusCalculator {
  calculate(employee: IEmployee): number;
}
