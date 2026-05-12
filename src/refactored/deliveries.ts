import { DeliveryService, Order } from '../interfaces/order.interfaces';

export class CourierDeliveryService implements DeliveryService {
  public deliver(order: Order): string {
    return `Courier delivery created for order ${order.id}`;
  }
}

export class PickupDeliveryService implements DeliveryService {
  public deliver(order: Order): string {
    return `Pickup point reserved for order ${order.id}`;
  }
}
