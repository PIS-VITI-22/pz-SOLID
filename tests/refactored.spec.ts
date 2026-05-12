import { DefaultPriceCalculator } from '../src/refactored/calculators';
import { BasicOrderValidator } from '../src/refactored/validators';
import { CardPaymentProcessor } from '../src/refactored/payments';
import { CourierDeliveryService } from '../src/refactored/deliveries';
import { EmailNotifier } from '../src/refactored/notifiers';
import { TextReportFormatter } from '../src/refactored/formatters';
import { OrderService } from '../src/refactored/orderService';
import { Order } from '../src/interfaces/order.interfaces';
import { Penguin, Sparrow } from '../src/refactored/birds';
import { RobotWorker } from '../src/refactored/workers';

const order: Order = {
  id: 10,
  customerEmail: 'test@example.com',
  customerPhone: '+380111111111',
  items: [
    { name: 'Product A', price: 100, quantity: 2 },
    { name: 'Product B', price: 50, quantity: 1 }
  ]
};

describe('Refactored SOLID implementation', () => {
  test('calculates order total', () => {
    const calculator = new DefaultPriceCalculator();

    expect(calculator.calculate(order)).toBe(250);
  });

  test('validates empty order', () => {
    const validator = new BasicOrderValidator();

    expect(() => validator.validate({ ...order, items: [] })).toThrow('Order cannot be empty');
  });

  test('processes order through abstractions', () => {
    const service = new OrderService(
      new BasicOrderValidator(),
      new DefaultPriceCalculator(),
      new CardPaymentProcessor(),
      new CourierDeliveryService(),
      [new EmailNotifier()],
      new TextReportFormatter()
    );

    expect(service.process(order)).toBe('Order 10 processed. Total: 250');
  });

  test('LSP is not violated: penguin is not forced to fly', () => {
    const sparrow = new Sparrow();
    const penguin = new Penguin();

    expect(sparrow.fly()).toBe('Sparrow is flying');
    expect(penguin.move()).toBe('Penguin swims and walks');
  });

  test('ISP is applied: robot implements only Workable interface', () => {
    const robot = new RobotWorker();

    expect(robot.work()).toBe('Robot is working');
  });
});
