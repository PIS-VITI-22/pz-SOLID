import { IBonusCalculator } from '../interfaces/IBonusCalculator';
import { IEmployee } from '../interfaces/IEmployee';

// ✅ SRP: відповідає тільки за розрахунок бонусу
// ✅ OCP: щоб додати нову роль — створюємо новий клас, а не змінюємо цей
export class BonusCalculator implements IBonusCalculator {
  private rates: Record<string, number> = {
    manager: 0.2,
    developer: 0.1,
  };

  calculate(employee: IEmployee): number {
    const rate = this.rates[employee.role] ?? 0;
    return employee.salary * rate;
  }
}

// ✅ OCP: новий тип бонусу — новий клас, існуючий не змінюється
export class SeniorBonusCalculator implements IBonusCalculator {
  private rates: Record<string, number> = {
    manager: 0.35,
    developer: 0.25,
  };

  calculate(employee: IEmployee): number {
    const rate = this.rates[employee.role] ?? 0;
    return employee.salary * rate;
  }
}
