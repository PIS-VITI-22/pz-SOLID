import { IDataStorage } from "../../interfaces/srp/IDataStorage";

export class OrderRepository implements IDataStorage {
    save(order: any): void {
        console.log("Збереження замовлення у базу даних...");
    }
}