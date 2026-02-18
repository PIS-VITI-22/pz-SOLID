import { IOrderRepository } from "../interfaces/IOrderRepository";

export class OrderRepository implements IOrderRepository {
  save(order: any): void {
    console.log("Order saved:", order);
  }
}
