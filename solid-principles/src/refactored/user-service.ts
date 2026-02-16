// ✅ DIP: Залежить від абстракцій (інтерфейсів), а не конкретних класів
// ✅ SRP: Відповідає за бізнес-логіку роботи з користувачами

import {
  User,
  IUserService,
  IUserRepository,
  IValidator,
  ILogger,
  IEmailService,
} from "../interfaces/interfaces";

export class UserService implements IUserService {
  constructor(
    private repository: IUserRepository, // ✅ DIP: інтерфейс, а не клас
    private emailValidator: IValidator, // ✅ DIP: інтерфейс
    private nameValidator: IValidator, // ✅ DIP: інтерфейс
    private logger: ILogger, // ✅ DIP: інтерфейс
    private welcomeEmail: IEmailService // ✅ DIP: інтерфейс
  ) {}

  createUser(name: string, email: string, role: string): User {
    // Валідація
    if (!this.emailValidator.validate(email)) {
      throw new Error("Invalid email format");
    }

    if (!this.nameValidator.validate(name)) {
      throw new Error("Name must be at least 2 characters");
    }

    // Створення користувача
    const user: User = {
      id: this.generateId(),
      name,
      email,
      role,
      createdAt: new Date(),
    };

    // Збереження
    this.repository.add(user);

    // Логування
    this.logger.log(`User created: ${name} (${email})`);

    // Відправка welcome email
    this.welcomeEmail.sendWelcomeEmail(email, name);

    return user;
  }

  deleteUser(email: string): void {
    this.repository.delete(email);
    this.logger.log(`User deleted: ${email}`);
  }

  findUser(email: string): User | undefined {
    return this.repository.findByEmail(email);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}