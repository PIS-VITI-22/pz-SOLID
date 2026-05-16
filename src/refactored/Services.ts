//Liskov Substitution & Interface Segregation
// src/refactored/Services.ts
import type {INotifier, IStorage} from "./interfaces/IPayment";

export class MySQLStorage implements IStorage {
    save(data: any) { console.log("Збережено в MySQL"); }
}

export class EmailNotifier implements INotifier {
    notify(message: string) { console.log(`Email: ${message}`); }
}