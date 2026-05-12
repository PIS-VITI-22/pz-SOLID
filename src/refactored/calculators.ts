import { Order, PriceCalculator } from '../interfaces/order.interfaces';

export class DefaultPriceCalculator implements PriceCalculator {
  public calculate(order: Order): number {
    return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}
