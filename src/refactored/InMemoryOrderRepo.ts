import { IOrderRepo } from '../interfaces/IOrderRepo';

export class InMemoryOrderRepo implements IOrderRepo {
  
  private orders: string[] = [];

  save(order: string): void {
    this.orders.push(order);
  }

  getAll(): string[] {
    return this.orders;
  }
}
