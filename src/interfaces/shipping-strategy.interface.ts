import { Order } from "../refactored/srp/order";

export interface IShippingStrategy {
    calculateCost(order: Order): number;
}