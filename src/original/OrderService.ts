
interface IOrderService {
  createOrder(customer: string, product: string, price: number): string;
  sendEmail(to: string, text: string): void;
  sendSms(to: string, text: string): void;
}

class OrderService implements IOrderService {

  private orders: string[] = [];

  getDiscount(customer: string, price: number): number {
    if (customer === 'regular') return price * 0.05;
    else if (customer === 'vip') return price * 0.2;
    return 0;
  }

  sendEmail(to: string, text: string): void {
    console.log(`EMAIL [${to}]: ${text}`);
  }

  sendSms(to: string, text: string): void {
    console.log(`SMS [${to}]: ${text}`);
  }

  createOrder(customer: string, product: string, price: number): string {
    if (price <= 0) throw new Error('Bad price');

    const discount = this.getDiscount(customer, price);
    const total = price - discount;
    const order = `${product} — ${total} грн`;

    this.orders.push(order);
    this.sendEmail(customer, order); // DIP: жоско прив'язано до email

    return order;
  }

  getOrders(): string[] {
    return this.orders;
  }
}





class FreeOrderService extends OrderService {
  getDiscount(): number {
    throw new Error('Free orders have no discounts!');
  }
}

export { OrderService, FreeOrderService, IOrderService };
