// ❌ ПОРУШЕННЯ ВСІХ SOLID ПРИНЦИПІВ
// Це "поганий" код для демонстрації проблем

// ❌ Порушує SRP - клас робить ВСЕ
// ❌ Порушує OCP - важко розширювати без змін
// ❌ Порушує LSP - неправильна ієрархія
// ❌ Порушує ISP - величезний інтерфейс
// ❌ Порушує DIP - залежить від конкретних класів

class UserManager {
  private users: any[] = [];

  // ❌ SRP: відповідальність за створення користувача
  createUser(name: string, email: string, role: string): void {
    // ❌ DIP: пряма залежність від конкретної структури даних
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      role: role,
      createdAt: new Date(),
    };

    // ❌ SRP: валідація тут же
    if (!email.includes("@")) {
      throw new Error("Invalid email");
    }

    if (name.length < 2) {
      throw new Error("Name too short");
    }

    this.users.push(user);

    // ❌ SRP: логування тут же
    console.log(`[LOG] User created: ${name}`);

    // ❌ SRP: відправка email тут же
    this.sendWelcomeEmail(email, name);
  }

  // ❌ SRP: відповідальність за email
  private sendWelcomeEmail(email: string, name: string): void {
    console.log(`Sending email to ${email}...`);
    console.log(`Welcome ${name}!`);
  }

  // ❌ SRP: відповідальність за пошук
  findUserByEmail(email: string): any {
    return this.users.find((u) => u.email === email);
  }

  // ❌ SRP: відповідальність за видалення
  deleteUser(email: string): void {
    const index = this.users.findIndex((u) => u.email === email);
    if (index !== -1) {
      this.users.splice(index, 1);
      console.log(`[LOG] User deleted: ${email}`);
    }
  }

  // ❌ SRP: відповідальність за збереження в базу даних
  saveToDatabase(): void {
    console.log("Saving to database...");
    // Уявімо, що тут складна логіка роботи з БД
    console.log(`Saved ${this.users.length} users`);
  }

  // ❌ SRP: відповідальність за експорт
  exportToJSON(): string {
    return JSON.stringify(this.users, null, 2);
  }

  // ❌ SRP: відповідальність за генерацію звітів
  generateReport(): void {
    console.log("\n=== USER REPORT ===");
    console.log(`Total users: ${this.users.length}`);

    const admins = this.users.filter((u) => u.role === "admin").length;
    const regular = this.users.filter((u) => u.role === "user").length;

    console.log(`Admins: ${admins}`);
    console.log(`Regular users: ${regular}`);
    console.log("===================\n");
  }

  // ❌ OCP: для кожної нової ролі треба змінювати цей метод
  getUserPermissions(role: string): string[] {
    if (role === "admin") {
      return ["read", "write", "delete", "manage_users"];
    } else if (role === "moderator") {
      return ["read", "write", "delete"];
    } else if (role === "user") {
      return ["read", "write"];
    } else {
      return ["read"];
    }
  }

  // ❌ OCP: для нової платформи треба змінювати цей метод
  sendNotification(
    email: string,
    message: string,
    platform: string
  ): void {
    if (platform === "email") {
      console.log(`📧 Email to ${email}: ${message}`);
    } else if (platform === "sms") {
      console.log(`📱 SMS to ${email}: ${message}`);
    } else if (platform === "push") {
      console.log(`🔔 Push to ${email}: ${message}`);
    }
  }

  // ❌ ISP: не всі користувачі потребують премиум функції
  upgradeToPremium(email: string): void {
    const user = this.findUserByEmail(email);
    if (user) {
      user.isPremium = true;
      console.log(`${user.name} upgraded to premium`);
    }
  }

  // ❌ ISP: не всі користувачі можуть створювати пости
  createPost(userEmail: string, content: string): void {
    const user = this.findUserByEmail(userEmail);
    if (user && user.role !== "guest") {
      console.log(`Post created by ${user.name}: ${content}`);
    } else {
      throw new Error("Guest users cannot create posts");
    }
  }
}

// ❌ LSP: порушення принципу підстановки
class AdminUser extends UserManager {
  // ❌ Змінює поведінку батьківського класу
  deleteUser(email: string): void {
    console.log("Admin is deleting user...");
    // Видаляє без перевірок
    super.deleteUser(email);
  }

  // ❌ Додає обмеження, яких немає в батьківському класі
  createUser(name: string, email: string, role: string): void {
    if (role === "admin") {
      throw new Error("Cannot create another admin");
    }
    super.createUser(name, email, role);
  }
}

// Демонстрація
export function runBadExample() {
  console.log("\n🔴 === BAD CODE (SOLID VIOLATIONS) ===\n");

  const manager = new UserManager();

  // Створення користувачів
  manager.createUser("Alice", "alice@example.com", "admin");
  manager.createUser("Bob", "bob@example.com", "user");
  manager.createUser("Charlie", "charlie@example.com", "moderator");

  // Генерація звіту
  manager.generateReport();

  // Відправка нотифікацій
  manager.sendNotification(
    "alice@example.com",
    "You have a new message",
    "email"
  );

  // Експорт
  console.log("\nExported data:");
  console.log(manager.exportToJSON());

  console.log("\n❌ ПРОБЛЕМИ:");
  console.log("1. UserManager робить занадто багато речей (SRP)");
  console.log("2. Важко додати нові ролі або платформи (OCP)");
  console.log("3. AdminUser порушує очікування від батьківського класу (LSP)");
  console.log("4. Великий інтерфейс з непотрібними методами (ISP)");
  console.log("5. Пряма залежність від конкретних реалізацій (DIP)\n");
}