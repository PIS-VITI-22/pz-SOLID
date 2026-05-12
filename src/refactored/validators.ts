import { Order, OrderValidator } from '../interfaces/order.interfaces';

export class BasicOrderValidator implements OrderValidator {
  public validate(order: Order): void {
    if (!order.items.length) {
      throw new Error('Order cannot be empty');
    }

    for (const item of order.items) {
      if (item.price <= 0 || item.quantity <= 0) {
        throw new Error('Item price and quantity must be positive');
      }
    }
  }
}
