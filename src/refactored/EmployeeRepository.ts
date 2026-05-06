import { IEmployeeRepository } from '../interfaces/IEmployeeRepository';
import { IEmployee } from '../interfaces/IEmployee';

// ✅ SRP: відповідає тільки за збереження і пошук співробітників
export class EmployeeRepository implements IEmployeeRepository {
  private storage: IEmployee[] = [];

  save(employee: IEmployee): void {
    this.storage.push(employee);
    console.log(`[DB] Збережено: ${employee.name}`);
  }

  findByName(name: string): IEmployee | undefined {
    return this.storage.find(e => e.name === name);
  }

  getAll(): IEmployee[] {
    return [...this.storage];
  }
}
