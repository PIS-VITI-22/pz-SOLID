import { IProduct } from './IProduct';

export interface IDiscountCalculator {
  calculate(product: IProduct): number;
}
