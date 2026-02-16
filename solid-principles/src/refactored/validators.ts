// ✅ SRP: Кожен валідатор відповідає за одну перевірку

import { IValidator } from "../interfaces/interfaces";

export class EmailValidator implements IValidator {
  validate(email: string): boolean {
    return email.includes("@") && email.includes(".");
  }
}

export class NameValidator implements IValidator {
  validate(name: string): boolean {
    return name.length >= 2;
  }
}

// ✅ OCP: Легко додати новий валідатор без зміни існуючих
export class PasswordValidator implements IValidator {
  validate(password: string): boolean {
    return password.length >= 8;
  }
}