/**
 * UNIT TESTS — перевірка SOLID-рефакторингу
 * Запуск: npm test
 */

const {
  InMemoryOrderRepository,
  ConsoleNotifier,
  OrderReportGenerator,
  OrderProcessor,
  PriorityOrderProcessor,
  VipDiscount,
  RegularDiscount,
  StudentDiscount,
  NoDiscount,
  DiscountFactory,
  SMSNotifier,
} = require("../dist/src/refactored");

// ─── SRP ────────────────────────────────────────────────────
describe("SRP — Single Responsibility Principle", () => {
  test("InMemoryOrderRepository зберігає та знаходить замовлення", () => {
    const repo = new InMemoryOrderRepository();
    const order = { id: 1, total: 500, userEmail: "test@test.com", type: "regular" };
    repo.save(order);
    expect(repo.findById(1)).toEqual(order);
  });

  test("ConsoleNotifier надсилає повідомлення", () => {
    const notifier = new ConsoleNotifier();
    const spy = jest.spyOn(console, "log").mockImplementation(() => {});
    notifier.notify("user@test.com", "Тест повідомлення");
    expect(spy).toHaveBeenCalledWith(expect.stringContaining("user@test.com"));
    spy.mockRestore();
  });

  test("OrderReportGenerator генерує звіт", () => {
    const reporter = new OrderReportGenerator();
    jest.spyOn(console, "log").mockImplementation(() => {});
    const report = reporter.generate({ id: 1, total: 500 });
    expect(report).toContain("ЗВІТ");
    jest.restoreAllMocks();
  });
});

// ─── OCP ────────────────────────────────────────────────────
describe("OCP — Open/Closed Principle", () => {
  test("VipDiscount розраховує 20% знижку", () => {
    const d = new VipDiscount();
    expect(d.calculate(1000)).toBe(200);
  });

  test("RegularDiscount розраховує 10% знижку", () => {
    const d = new RegularDiscount();
    expect(d.calculate(1000)).toBe(100);
  });

  test("StudentDiscount розраховує 15% знижку", () => {
    const d = new StudentDiscount();
    expect(d.calculate(1000)).toBe(150);
  });

  test("NoDiscount повертає 0", () => {
    const d = new NoDiscount();
    expect(d.calculate(1000)).toBe(0);
  });

  test("DiscountFactory створює правильну стратегію", () => {
    expect(DiscountFactory.create("vip")).toBeInstanceOf(VipDiscount);
    expect(DiscountFactory.create("regular")).toBeInstanceOf(RegularDiscount);
    expect(DiscountFactory.create("student")).toBeInstanceOf(StudentDiscount);
    expect(DiscountFactory.create("unknown")).toBeInstanceOf(NoDiscount);
  });
});

// ─── LSP ────────────────────────────────────────────────────
describe("LSP — Liskov Substitution Principle", () => {
  const makeProcessor = (Cls) => new Cls(
    new InMemoryOrderRepository(),
    new ConsoleNotifier(),
    new OrderReportGenerator()
  );

  test("OrderProcessor обробляє будь-яке замовлення", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    const processor = makeProcessor(OrderProcessor);
    expect(() => processor.process({ id: 1, total: 100, userEmail: "a@a.com", type: "regular" }))
      .not.toThrow();
    jest.restoreAllMocks();
  });

  test("PriorityOrderProcessor замінює OrderProcessor без помилок", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    const processor = makeProcessor(PriorityOrderProcessor);
    // ✅ LSP: підклас приймає ті самі аргументи і не кидає виняток
    expect(() => processor.process({ id: 2, total: 50, userEmail: "b@b.com", type: "vip" }))
      .not.toThrow();
    jest.restoreAllMocks();
  });
});

// ─── ISP ────────────────────────────────────────────────────
describe("ISP — Interface Segregation Principle", () => {
  test("SMSNotifier реалізує тільки INotifier (метод notify)", () => {
    const sms = new SMSNotifier();
    expect(typeof sms.notify).toBe("function");
    // ✅ ISP: клас не зобов'язаний реалізовувати save, generate тощо
    expect(sms.save).toBeUndefined();
    expect(sms.generate).toBeUndefined();
  });

  test("InMemoryOrderRepository реалізує тільки IRepository", () => {
    const repo = new InMemoryOrderRepository();
    expect(typeof repo.save).toBe("function");
    expect(typeof repo.findById).toBe("function");
    expect(repo.notify).toBeUndefined();
  });
});

// ─── DIP ────────────────────────────────────────────────────
describe("DIP — Dependency Inversion Principle", () => {
  test("OrderProcessor працює з будь-яким INotifier", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});

    const emailProcessor = new OrderProcessor(
      new InMemoryOrderRepository(),
      new ConsoleNotifier(),   // email
      new OrderReportGenerator()
    );

    const smsProcessor = new OrderProcessor(
      new InMemoryOrderRepository(),
      new SMSNotifier(),       // sms — та сама абстракція, інша реалізація
      new OrderReportGenerator()
    );

    const order = { id: 10, total: 300, userEmail: "x@x.com", type: "student" };
    expect(() => emailProcessor.process(order)).not.toThrow();
    expect(() => smsProcessor.process(order)).not.toThrow();

    jest.restoreAllMocks();
  });
});
