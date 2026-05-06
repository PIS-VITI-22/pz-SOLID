import { IEmployee } from '../interfaces/IEmployee';
import { IBonusCalculator } from '../interfaces/IBonusCalculator';
import { INotificationSender } from '../interfaces/INotificationSender';
import { IEmployeeRepository } from '../interfaces/IEmployeeRepository';

// ✅ DIP: залежить від абстракцій (інтерфейсів), а не від конкретних класів
// ✅ SRP: координує процес — не реалізує деталі сам
export class EmployeeService {
  constructor(
    private repository: IEmployeeRepository,
    private bonusCalculator: IBonusCalculator,
    private notificationSender: INotificationSender,
  ) {}

  hire(employee: IEmployee): void {
    this.repository.save(employee);
    this.notificationSender.send(employee.name, `Ласкаво просимо до команди!`);
  }

  getBonus(employee: IEmployee): number {
    const bonus = this.bonusCalculator.calculate(employee);
    this.notificationSender.send(employee.name, `Ваш бонус: $${bonus}`);
    return bonus;
  }
}
