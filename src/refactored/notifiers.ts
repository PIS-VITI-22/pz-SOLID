import { Notifier, Order } from '../interfaces/order.interfaces';

export class EmailNotifier implements Notifier {
  public notify(order: Order, message: string): string {
    return `Email to ${order.customerEmail}: ${message}`;
  }
}

export class SmsNotifier implements Notifier {
  public notify(order: Order, message: string): string {
    return `SMS to ${order.customerPhone}: ${message}`;
  }
}
