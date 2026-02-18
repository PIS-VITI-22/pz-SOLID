import { IDiscount } from '../interfaces/IDiscount';
import { INotifier } from '../interfaces/INotifier';
import { IOrderRepo } from '../interfaces/IOrderRepo';

export class OrderService {
  
  constructor(
    private discount: IDiscount,
    private notifier: INotifier,
    private repo: IOrderRepo
  ) {}

  createOrder(product: string, price: number, contact: string): string {
    if (price <= 0) throw new Error('Bad price');

    const total = price - this.discount.calculate(price);
    const order = `${product} — ${total} грн`;

    this.repo.save(order);
    this.notifier.send(contact, order);

    return order;
  }

  getOrders(): string[] {
    return this.repo.getAll();
  }
}
