import { Employee } from './Employee';

// ✅ LSP: Developer розширює Employee без порушення контракту
export class Developer extends Employee {
  constructor(name: string, salary: number) {
    super(name, 'developer', salary);
  }
}
