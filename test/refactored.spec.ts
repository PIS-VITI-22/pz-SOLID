import { OrderService } from "../src/refactored/OrderService";
import { StripePaymentProcessor } from "../src/refactored/StripePaymentProcessor";
import { EmailService } from "../src/refactored/EmailService";
import { OrderRepository } from "../src/refactored/OrderRepository";

describe("Refactored OrderService integration", () => {
  it("creates an order without throwing", () => {
    const service = new OrderService(
      new StripePaymentProcessor(),
      new EmailService(),
      new OrderRepository()
    );

    expect(() => service.createOrder("test@example.com", 100)).not.toThrow();
  });
});