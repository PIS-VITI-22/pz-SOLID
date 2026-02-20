import { Order } from "../refactored/srp/order";

export interface IOrderRepository {
    save(order: Order): void;
}

export interface INotificationService {
    sendEmail(email: string, message: string): void;
}