import { IReportGenerator, IDataSaver } from '../interfaces/IReport';

export class ReportService {
    // DIP: залежимо від інтерфейсів, а не від класів
    constructor(
        private generator: IReportGenerator,
        private saver: IDataSaver
    ) {}

    process(data: any) {
        this.generator.generate(data);
        this.saver.save(data);
    }
}

// OCP: додаємо нові формати не змінюючи ReportService
export class PdfGenerator implements IReportGenerator {
    generate(data: any) { console.log("PDF generated cleanly"); }
}

export class DbSaver implements IDataSaver {
    save(content: any) { console.log("Saved to DB cleanly"); }
}