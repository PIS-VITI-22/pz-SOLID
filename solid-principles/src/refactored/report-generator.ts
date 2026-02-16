// ✅ SRP: Відповідає ТІЛЬКИ за генерацію звітів

import { IUserRepository, IReportGenerator } from "../interfaces/interfaces";

export class UserReportGenerator implements IReportGenerator {
  constructor(private repository: IUserRepository) {}

  generate(): string {
    const users = this.repository.getAll();
    const report: string[] = [];

    report.push("\n=== USER REPORT ===");
    report.push(`Total users: ${users.length}`);

    const roleCount = this.countByRole(users);
    for (const [role, count] of roleCount.entries()) {
      report.push(`${role}: ${count}`);
    }

    report.push("===================\n");

    return report.join("\n");
  }

  private countByRole(users: any[]): Map<string, number> {
    const count = new Map<string, number>();

    for (const user of users) {
      const current = count.get(user.role) || 0;
      count.set(user.role, current + 1);
    }

    return count;
  }
}