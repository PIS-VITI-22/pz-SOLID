module.exports = {
  // Вказуємо використовувати ts-jest для обробки .ts файлів
  preset: 'ts-jest',
  
  // Тестове середовище
  testEnvironment: 'node',
  
  // ВИПРАВЛЕНО: оскільки ти вже в папці pz-SOLID, корінь тестів — це просто /tests
  roots: ['<rootDir>/tests'],
  
  // Паттерн для назв файлів тестів
  testMatch: ['**/tests/**/*.ts', '**/?(*.)+(spec|test).ts'],
  
  // Очищати моки автоматично перед кожним тестом
  clearMocks: true,
};