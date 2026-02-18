const { OrderService } = require("../dist/src/refactored/OrderService");
const { CreditCardPayment } = require("../dist/src/refactored/CreditCardPayment");
const { EmailNotification } = require("../dist/src/refactored/EmailNotification");
const { OrderRepository } = require("../dist/src/refactored/OrderRepository");

test("Order should be created successfully", () => {
  const service = new OrderService(
    new CreditCardPayment(),
    new EmailNotification(),
    new OrderRepository()
  );

  const result = service.createOrder({ id: 1 }, 100);

  expect(result).toBe(true);
});
