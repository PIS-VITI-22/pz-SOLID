// ✅ SOLID INTERFACES

// User entity
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
}

// ✅ ISP: Маленькі, специфічні інтерфейси
export interface IUserRepository {
  add(user: User): void;
  findByEmail(email: string): User | undefined;
  delete(email: string): void;
  getAll(): User[];
}

export interface IValidator {
  validate(data: any): boolean;
}

export interface ILogger {
  log(message: string): void;
}

export interface INotificationService {
  send(recipient: string, message: string): void;
}

export interface IEmailService {
  sendWelcomeEmail(email: string, name: string): void;
}

export interface IUserService {
  createUser(name: string, email: string, role: string): User;
  deleteUser(email: string): void;
  findUser(email: string): User | undefined;
}

export interface IReportGenerator {
  generate(): string;
}

export interface IDataExporter {
  export(): string;
}

// ✅ OCP: Легко розширювати через інтерфейс
export interface IPermissionProvider {
  getPermissions(role: string): string[];
}

// ✅ DIP: Залежність від абстракції, а не конкретики
export interface IStorage {
  save(data: any): void;
  load(): any;
}