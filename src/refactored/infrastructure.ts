// src/refactored/infrastructure.ts
import { IDatabase, INotifier } from '../interfaces';

export class PostgresDatabase implements IDatabase {
    save(data: any): void {
        console.log("Saving to DB securely", data);
    }
}

export class EmailNotifier implements INotifier {
    notify(recipient: string, message: string): void {
        console.log(`Sending Email to ${recipient}: ${message}`);
    }
}