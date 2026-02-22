// Порушення SRP: клас і генерує звіт, і зберігає його
// Порушення OCP: для нового формату треба змінювати цей код
class ReportManager {
    createAndSaveReport(data: any, format: string) {
        if (format === 'PDF') {
            console.log("Generating PDF...");
        } else if (format === 'Excel') {
            console.log("Generating Excel...");
        }

        // Порушення DIP: пряма залежність від консолі/БД
        console.log("Saving report to Database...");
    }
}