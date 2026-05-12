module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.spec.ts'],
  collectCoverageFrom: ['src/refactored/**/*.ts', 'src/interfaces/**/*.ts']
};
