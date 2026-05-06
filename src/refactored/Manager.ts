import { Employee } from './Employee';

// ✅ LSP: Manager розширює Employee без порушення контракту
export class Manager extends Employee {
  constructor(name: string, salary: number) {
    super(name, 'manager', salary);
  }
}
