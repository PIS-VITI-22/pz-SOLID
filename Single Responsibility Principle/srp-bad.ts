export class Report {
    content: string = "";

    generateReport(): void {
        this.content = "Дані звіту...";
    }

    saveToFile(): void {
        console.log(`Збереження у файл: ${this.content}`);
    }
}