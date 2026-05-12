export type OrderItem = {
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: number;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
};

export interface OrderValidator {
  validate(order: Order): void;
}

export interface PriceCalculator {
  calculate(order: Order): number;
}

export interface PaymentProcessor {
  pay(amount: number): string;
}

export interface DeliveryService {
  deliver(order: Order): string;
}

export interface Notifier {
  notify(order: Order, message: string): string;
}

export interface ReportFormatter {
  format(order: Order, total: number): string;
}
