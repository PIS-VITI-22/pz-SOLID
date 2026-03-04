export class Report {
    content: string = "";

    generateReport(): void {
        this.content = "Дані звіту...";
    }
}


export class ReportSaver {
    saveToFile(report: Report): void {
        console.log(`Збереження у файл: ${report.content}`);
    }
}