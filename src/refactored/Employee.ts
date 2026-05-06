import { IEmployee } from '../interfaces/IEmployee';

// ✅ SRP: клас відповідає тільки за дані співробітника
export class Employee implements IEmployee {
  constructor(
    public name: string,
    public role: string,
    public salary: number,
  ) {}
}
