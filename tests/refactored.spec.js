const { Employee } = require('../src/refactored/Employee');
const { Manager } = require('../src/refactored/Manager');
const { Developer } = require('../src/refactored/Developer');
const { BonusCalculator, SeniorBonusCalculator } = require('../src/refactored/BonusCalculator');
const { EmployeeRepository } = require('../src/refactored/EmployeeRepository');
const { EmployeeService } = require('../src/refactored/EmployeeService');

// --- Employee ---
describe('Employee', () => {
  test('створює співробітника з правильними даними', () => {
    const emp = new Employee('Олег', 'developer', 3000);
    expect(emp.name).toBe('Олег');
    expect(emp.role).toBe('developer');
    expect(emp.salary).toBe(3000);
  });
});

// --- Manager / Developer (LSP) ---
describe('LSP: Manager та Developer замінюють Employee', () => {
  test('Manager — є Employee', () => {
    const manager = new Manager('Аня', 5000);
    expect(manager instanceof Employee).toBe(true);
    expect(manager.role).toBe('manager');
  });

  test('Developer — є Employee', () => {
    const dev = new Developer('Максим', 4000);
    expect(dev instanceof Employee).toBe(true);
    expect(dev.role).toBe('developer');
  });
});

// --- BonusCalculator (SRP, OCP) ---
describe('BonusCalculator', () => {
  const calc = new BonusCalculator();

  test('розраховує бонус для manager (20%)', () => {
    const manager = new Manager('Тест', 1000);
    expect(calc.calculate(manager)).toBe(200);
  });

  test('розраховує бонус для developer (10%)', () => {
    const dev = new Developer('Тест', 1000);
    expect(calc.calculate(dev)).toBe(100);
  });

  test('повертає 0 для невідомої ролі', () => {
    const emp = new Employee('Тест', 'intern', 1000);
    expect(calc.calculate(emp)).toBe(0);
  });
});

describe('SeniorBonusCalculator (OCP — новий клас, не змінює старий)', () => {
  const calc = new SeniorBonusCalculator();

  test('розраховує підвищений бонус для manager (35%)', () => {
    const manager = new Manager('Тест', 1000);
    expect(calc.calculate(manager)).toBe(350);
  });

  test('розраховує підвищений бонус для developer (25%)', () => {
    const dev = new Developer('Тест', 1000);
    expect(calc.calculate(dev)).toBe(250);
  });
});

// --- EmployeeRepository (SRP) ---
describe('EmployeeRepository', () => {
  test('зберігає та знаходить співробітника', () => {
    const repo = new EmployeeRepository();
    const emp = new Employee('Іван', 'developer', 2000);
    repo.save(emp);
    const found = repo.findByName('Іван');
    expect(found).toBeDefined();
    expect(found.name).toBe('Іван');
  });

  test('повертає undefined якщо не знайдено', () => {
    const repo = new EmployeeRepository();
    expect(repo.findByName('Невідомий')).toBeUndefined();
  });
});

// --- EmployeeService (DIP) ---
describe('EmployeeService (DIP — залежить від інтерфейсів)', () => {
  test('hire: зберігає та надсилає сповіщення', () => {
    const mockRepo = { save: jest.fn(), findByName: jest.fn() };
    const mockNotif = { send: jest.fn() };
    const mockCalc = { calculate: jest.fn().mockReturnValue(500) };

    const service = new EmployeeService(mockRepo, mockCalc, mockNotif);
    const emp = new Developer('Соня', 5000);

    service.hire(emp);

    expect(mockRepo.save).toHaveBeenCalledWith(emp);
    expect(mockNotif.send).toHaveBeenCalledWith('Соня', 'Ласкаво просимо до команди!');
  });

  test('getBonus: рахує бонус та надсилає сповіщення', () => {
    const mockRepo = { save: jest.fn(), findByName: jest.fn() };
    const mockNotif = { send: jest.fn() };
    const mockCalc = { calculate: jest.fn().mockReturnValue(400) };

    const service = new EmployeeService(mockRepo, mockCalc, mockNotif);
    const emp = new Manager('Петро', 2000);

    const bonus = service.getBonus(emp);

    expect(bonus).toBe(400);
    expect(mockNotif.send).toHaveBeenCalledWith('Петро', 'Ваш бонус: $400');
  });
});
