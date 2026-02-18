export interface IOrderRepo {
  save(order: string): void;
  getAll(): string[];
}
