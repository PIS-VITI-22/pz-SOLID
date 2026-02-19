/**
 * INTERFACES — абстракції для DIP та ISP
 */

// ✅ ISP: маленькі специфічні інтерфейси
export interface IRepository<T> {
  save(entity: T): void;
  findById(id: number): T | undefined;
}

export interface INotifier {
  notify(to: string, message: string): void;
}

export interface IReportGenerator {
  generate(data: object): string;
}

export interface IDiscountStrategy {
  calculate(total: number): number;
}

export interface IOrderProcessor {
  process(order: Order): void;
}

// Типи
export interface Order {
  id: number;
  total: number;
  userEmail: string;
  type: string;
}
