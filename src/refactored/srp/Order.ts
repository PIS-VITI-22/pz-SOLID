import { IOrder } from "../../interfaces/srp/IOrder";

export class Order implements IOrder {
    private items: any[] = [];

    addItem(item: any) {
        this.items.push(item);  
    }

    calculateTotal(): number {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
}