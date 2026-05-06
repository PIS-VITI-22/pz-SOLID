// ❌ ОРИГІНАЛЬНИЙ КОД — навмисні порушення SOLID

// ❌ SRP: клас робить все одразу — зберігає дані, рахує бонус, надсилає email, генерує звіт
// ❌ OCP: щоб додати нову роль — треба редагувати цей клас
// ❌ ISP: один величезний інтерфейс з усіма методами
// ❌ DIP: клас сам створює залежності всередині методів

interface IEmployeeAll {
  name: string;
  role: string;
  salary: number;
  calculateBonus(): number;
  saveToDatabase(): void;
  sendEmail(): void;
  generateReport(): string;
}

class Employee implements IEmployeeAll {
  name: string;
  role: string;
  salary: number;

  constructor(name: string, role: string, salary: number) {
    this.name = name;
    this.role = role;
    this.salary = salary;
  }

  // ❌ OCP: додаємо нову роль — змінюємо цей метод
  calculateBonus(): number {
    if (this.role === 'manager') {
      return this.salary * 0.2;
    } else if (this.role === 'developer') {
      return this.salary * 0.1;
    }
    return 0;
  }

  // ❌ SRP: Employee не повинен знати про базу даних
  saveToDatabase(): void {
    console.log(`[DB] Збереження ${this.name} в базу даних...`);
  }

  // ❌ SRP: Employee не повинен надсилати email
  sendEmail(): void {
    console.log(`[Email] Надсилання листа для ${this.name}...`);
  }

  // ❌ SRP: генерація звіту — окрема відповідальність
  generateReport(): string {
    return `Звіт: ${this.name}, роль: ${this.role}, зарплата: ${this.salary}`;
  }
}

// ❌ LSP: підклас порушує контракт батьківського класу
class PartTimeEmployee extends Employee {
  calculateBonus(): number {
    throw new Error('Часткові співробітники не отримують бонусів!'); // ❌ порушує LSP
  }
}

export { Employee, PartTimeEmployee };
