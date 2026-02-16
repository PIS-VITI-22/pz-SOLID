// ✅ OCP: Легко додавати нові ролі без зміни коду

import { IPermissionProvider } from "../interfaces/interfaces";

export class RoleBasedPermissionProvider implements IPermissionProvider {
  private permissions: Map<string, string[]> = new Map();

  constructor() {
    // ✅ OCP: Ролі конфігуруються, а не хардкодяться в if-else
    this.permissions.set("admin", [
      "read",
      "write",
      "delete",
      "manage_users",
    ]);
    this.permissions.set("moderator", ["read", "write", "delete"]);
    this.permissions.set("user", ["read", "write"]);
    this.permissions.set("guest", ["read"]);
  }

  getPermissions(role: string): string[] {
    return this.permissions.get(role) || ["read"];
  }

  // ✅ OCP: Можна динамічно додавати нові ролі
  addRole(role: string, permissions: string[]): void {
    this.permissions.set(role, permissions);
  }
}