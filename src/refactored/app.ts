import { OrderService } from './orderService';
import { BasicOrderValidator } from './validators';
import { DefaultPriceCalculator } from './calculators';
import { CardPaymentProcessor } from './payments';
import { CourierDeliveryService } from './deliveries';
import { EmailNotifier, SmsNotifier } from './notifiers';
import { TextReportFormatter } from './formatters';
import { Order } from '../interfaces/order.interfaces';

const order: Order = {
  id: 1,
  customerEmail: 'student@example.com',
  customerPhone: '+380000000000',
  items: [
    { name: 'Notebook', price: 1000, quantity: 1 },
    { name: 'Mouse', price: 300, quantity: 2 }
  ]
};

const service = new OrderService(
  new BasicOrderValidator(),
  new DefaultPriceCalculator(),
  new CardPaymentProcessor(),
  new CourierDeliveryService(),
  [new EmailNotifier(), new SmsNotifier()],
  new TextReportFormatter()
);

console.log(service.process(order));
