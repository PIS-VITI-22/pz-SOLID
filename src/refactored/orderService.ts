import {
  DeliveryService,
  Notifier,
  Order,
  OrderValidator,
  PaymentProcessor,
  PriceCalculator,
  ReportFormatter
} from '../interfaces/order.interfaces';

export class OrderService {
  public constructor(
    private readonly validator: OrderValidator,
    private readonly calculator: PriceCalculator,
    private readonly paymentProcessor: PaymentProcessor,
    private readonly deliveryService: DeliveryService,
    private readonly notifiers: Notifier[],
    private readonly formatter: ReportFormatter
  ) {}

  public process(order: Order): string {
    this.validator.validate(order);

    const total = this.calculator.calculate(order);
    const paymentMessage = this.paymentProcessor.pay(total);
    const deliveryMessage = this.deliveryService.deliver(order);
    const result = this.formatter.format(order, total);

    for (const notifier of this.notifiers) {
      notifier.notify(order, `${paymentMessage}. ${deliveryMessage}. ${result}`);
    }

    return result;
  }
}
