// ✅ SRP: Відповідає ТІЛЬКИ за експорт даних

import { IUserRepository, IDataExporter } from "../interfaces/interfaces";

export class JSONDataExporter implements IDataExporter {
  constructor(private repository: IUserRepository) {}

  export(): string {
    const users = this.repository.getAll();
    return JSON.stringify(users, null, 2);
  }
}

// ✅ OCP: Легко додати новий формат експорту
export class CSVDataExporter implements IDataExporter {
  constructor(private repository: IUserRepository) {}

  export(): string {
    const users = this.repository.getAll();

    if (users.length === 0) return "";

    // Header
    const headers = ["id", "name", "email", "role", "createdAt"];
    let csv = headers.join(",") + "\n";

    // Data
    for (const user of users) {
      const row = [
        user.id,
        user.name,
        user.email,
        user.role,
        user.createdAt.toISOString(),
      ];
      csv += row.join(",") + "\n";
    }

    return csv;
  }
}