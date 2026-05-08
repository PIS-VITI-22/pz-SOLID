import { IProduct } from '../interfaces/IProduct';
import { IDiscountCalculator } from '../interfaces/IDiscountCalculator';
import { IProductRepository } from '../interfaces/IProductRepository';
import { INotifier } from '../interfaces/INotifier';

// ✅ DIP: залежить від інтерфейсів, а не від конкретних класів
// ✅ SRP: координує процес, не реалізує деталі
export class ProductService {
  constructor(
    private repository: IProductRepository,
    private calculator: IDiscountCalculator,
    private notifier: INotifier,
  ) {}

  addProduct(product: IProduct, managerEmail: string): void {
    this.repository.save(product);
    this.notifier.notify(managerEmail, `Новий продукт додано: ${product.name}`);
  }

  getDiscount(product: IProduct): number {
    const discount = this.calculator.calculate(product);
    this.notifier.notify('customer@shop.com', `Знижка на ${product.name}: $${discount}`);
    return discount;
  }
}
