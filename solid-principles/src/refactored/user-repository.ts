// ✅ SRP: Відповідає ТІЛЬКИ за зберігання користувачів

import { User, IUserRepository } from "../interfaces/interfaces";

export class UserRepository implements IUserRepository {
  private users: User[] = [];

  add(user: User): void {
    this.users.push(user);
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }

  delete(email: string): void {
    const index = this.users.findIndex((u) => u.email === email);
    if (index !== -1) {
      this.users.splice(index, 1);
    }
  }

  getAll(): User[] {
    return [...this.users];
  }
}