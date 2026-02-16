// ✅ REFACTORED CODE - FOLLOWS ALL SOLID PRINCIPLES

import { UserRepository } from "./user-repository";
import { EmailValidator, NameValidator } from "./validators";
import { ConsoleLogger } from "./logger";
import { WelcomeEmailService, EmailNotificationService } from "./notification-services";
import { UserService } from "./user-service";
import { UserReportGenerator } from "./report-generator";
import { JSONDataExporter, CSVDataExporter } from "./data-exporter";
import { RoleBasedPermissionProvider } from "./permission-provider";

export function runGoodExample() {
  console.log("\n🟢 === REFACTORED CODE (SOLID PRINCIPLES) ===\n");

  // ✅ DIP: Dependency Injection - передаємо залежності через конструктор
  const repository = new UserRepository();
  const emailValidator = new EmailValidator();
  const nameValidator = new NameValidator();
  const logger = new ConsoleLogger();
  const welcomeEmail = new WelcomeEmailService();

  // ✅ SRP + DIP: UserService отримує всі залежності
  const userService = new UserService(
    repository,
    emailValidator,
    nameValidator,
    logger,
    welcomeEmail
  );

  // Створення користувачів
  console.log("📝 Creating users...\n");
  userService.createUser("Alice", "alice@example.com", "admin");
  userService.createUser("Bob", "bob@example.com", "user");
  userService.createUser("Charlie", "charlie@example.com", "moderator");

  // ✅ SRP: Генерація звітів - окремий клас
  console.log("\n📊 Generating report...");
  const reportGenerator = new UserReportGenerator(repository);
  console.log(reportGenerator.generate());

  // ✅ OCP: Нотифікації - легко додати нові типи
  console.log("📬 Sending notifications...\n");
  const emailNotification = new EmailNotificationService();
  emailNotification.send("alice@example.com", "You have a new message");

  // ✅ SRP: Експорт даних - окремі класи
  console.log("\n💾 Exporting data...\n");
  const jsonExporter = new JSONDataExporter(repository);
  console.log("JSON Export:");
  console.log(jsonExporter.export());

  console.log("\nCSV Export:");
  const csvExporter = new CSVDataExporter(repository);
  console.log(csvExporter.export());

  // ✅ OCP: Права доступу - легко розширювати
  console.log("🔐 Checking permissions...\n");
  const permissionProvider = new RoleBasedPermissionProvider();
  console.log("Admin permissions:", permissionProvider.getPermissions("admin"));
  console.log("User permissions:", permissionProvider.getPermissions("user"));

  console.log("\n✅ ПЕРЕВАГИ REFACTORED CODE:");
  console.log("1. ✅ SRP: Кожен клас має одну відповідальність");
  console.log("2. ✅ OCP: Легко розширювати без зміни існуючого коду");
  console.log("3. ✅ LSP: Всі класи можна підміняти через інтерфейси");
  console.log("4. ✅ ISP: Маленькі, специфічні інтерфейси");
  console.log("5. ✅ DIP: Залежності від абстракцій, а не конкретних класів");
  console.log("\n💡 Код тепер легко тестувати, підтримувати та розширювати!\n");
}