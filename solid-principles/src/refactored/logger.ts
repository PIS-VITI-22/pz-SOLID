// ✅ SRP: Відповідає ТІЛЬКИ за логування

import { ILogger } from "../interfaces/interfaces";

export class ConsoleLogger implements ILogger {
  log(message: string): void {
    console.log(`[LOG] ${new Date().toISOString()} - ${message}`);
  }
}

// ✅ OCP: Можна легко додати новий тип логера
export class FileLogger implements ILogger {
  log(message: string): void {
    // У реальному застосунку тут була б запис у файл
    console.log(`[FILE] ${message}`);
  }
}