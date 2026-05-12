export type OrderItem = {
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: number;
  customerEmail: string;
  customerPhone: string;
  deliveryType: 'courier' | 'pickup';
  paymentType: 'card' | 'cash';
  items: OrderItem[];
};

export class AntiSolidOrderService {
  public process(order: Order): string {
    if (!order.items.length) {
      throw new Error('Order cannot be empty');
    }

    let total = 0;
    for (const item of order.items) {
      total += item.price * item.quantity;
    }

    if (order.paymentType === 'card') {
      console.log(`Paid ${total} by card`);
    } else if (order.paymentType === 'cash') {
      console.log(`Cash payment expected: ${total}`);
    } else {
      throw new Error('Unsupported payment type');
    }

    if (order.deliveryType === 'courier') {
      console.log('Courier delivery created');
    } else if (order.deliveryType === 'pickup') {
      console.log('Pickup point reserved');
    } else {
      throw new Error('Unsupported delivery type');
    }

    console.log(`Email sent to ${order.customerEmail}`);
    console.log(`SMS sent to ${order.customerPhone}`);

    return `Order ${order.id} processed. Total: ${total}`;
  }
}

export class Bird {
  public fly(): string {
    return 'Bird is flying';
  }
}

export class Penguin extends Bird {
  public fly(): string {
    throw new Error('Penguin cannot fly');
  }
}

export interface Worker {
  work(): string;
  eat(): string;
  sleep(): string;
}

export class RobotWorker implements Worker {
  public work(): string {
    return 'Robot is working';
  }

  public eat(): string {
    throw new Error('Robot does not eat');
  }

  public sleep(): string {
    throw new Error('Robot does not sleep');
  }
}
