import { RegularDiscount, PremiumDiscount, VipDiscount } from "../src/refactored/ocp";
import { EmailNotifier, ConsoleLogger } from "../src/refactored/srp";
import { SmsNotifier } from "../src/refactored/lsp";
import { FreeOrder } from "../src/refactored/isp";
import { OrderProcessor, EmailSender } from "../src/refactored/dip";
import { INotifier } from "../src/interfaces";

describe("OCP — Discounts", () => {
  it("RegularDiscount — 5%", () => {
    expect(new RegularDiscount().calculate(100)).toBe(5);
  });

  it("PremiumDiscount — 15%", () => {
    expect(new PremiumDiscount().calculate(200)).toBe(30);
  });

  it("VipDiscount — 25%", () => {
    expect(new VipDiscount().calculate(200)).toBe(50);
  });
});

describe("SRP — Services", () => {
  it("EmailNotifier sends without error", () => {
    expect(() => new EmailNotifier().send("a@b.com", "hi")).not.toThrow();
  });

  it("ConsoleLogger logs correctly", () => {
    const spy = jest.spyOn(console, "log").mockImplementation();
    new ConsoleLogger().log("test");
    expect(spy).toHaveBeenCalledWith("[LOG] test");
    spy.mockRestore();
  });
});

describe("LSP — Notifiers are interchangeable", () => {
  it("SmsNotifier працює як INotifier без помилок", () => {
    expect(() => new SmsNotifier().send("+380991234567", "hi")).not.toThrow();
  });
});

describe("ISP — FreeOrder implements only IDiscount", () => {
  it("FreeOrder повертає 100% знижку", () => {
    expect(new FreeOrder().calculate(500)).toBe(500);
  });
});

describe("DIP — OrderProcessor", () => {
  it("працює з EmailSender через INotifier", () => {
    const spy = jest.spyOn(console, "log").mockImplementation();
    const proc = new OrderProcessor(new EmailSender());
    proc.process(500);
    expect(spy).toHaveBeenCalledWith("Email to user@mail.com: Total: 500");
    spy.mockRestore();
  });

  it("працює з будь-якою реалізацією INotifier (мок)", () => {
    const mockSender: INotifier = { send: jest.fn() };
    const proc = new OrderProcessor(mockSender);
    proc.process(200);
    expect(mockSender.send).toHaveBeenCalledWith("user@mail.com", "Total: 200");
  });
});
