import { IPaymentProcessor } from "../interfaces/IPaymentProcessor";
import { INotificationService } from "../interfaces/INotificationService";
import { IOrderRepository } from "../interfaces/IOrderRepository";

export class OrderService {
  constructor(
    private paymentProcessor: IPaymentProcessor,
    private notificationService: INotificationService,
    private orderRepository: IOrderRepository
  ) {}

  createOrder(order: any, amount: number): boolean {
    this.orderRepository.save(order);

    const isPaid = this.paymentProcessor.pay(amount);

    if (isPaid) {
      this.notificationService.send("Order created successfully");
    }

    return isPaid;
  }
}
