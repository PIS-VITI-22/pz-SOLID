import { IDiscountCalculator } from '../interfaces/IDiscountCalculator';
import { IProduct } from '../interfaces/IProduct';

// ✅ SRP: тільки розрахунок знижки
// ✅ OCP: нова категорія — новий клас, цей не змінюється
export class DiscountCalculator implements IDiscountCalculator {
  private rates: Record<string, number> = {
    electronics: 0.1,
    clothing: 0.2,
  };

  calculate(product: IProduct): number {
    const rate = this.rates[product.category] ?? 0;
    return product.price * rate;
  }
}

// ✅ OCP: розширюємо через новий клас
export class SaleDiscountCalculator implements IDiscountCalculator {
  private rates: Record<string, number> = {
    electronics: 0.25,
    clothing: 0.4,
  };

  calculate(product: IProduct): number {
    const rate = this.rates[product.category] ?? 0;
    return product.price * rate;
  }
}
