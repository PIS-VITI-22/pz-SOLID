import { IRepository } from "../interfaces/IRepository";

export class DatabaseRepository implements IRepository {
    save(data: any): void {
        console.log("Saving order to database properly...");
    }
}