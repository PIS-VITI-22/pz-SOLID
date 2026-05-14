import { IUserRepository } from "../interfaces/IUserRepository";

export class UserRepository implements IUserRepository {
  save(user: any): void {
    console.log("Saving user:", user);
  }
}