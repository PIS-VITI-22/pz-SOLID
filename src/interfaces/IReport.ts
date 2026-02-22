export interface IReportGenerator {
    generate(data: any): void;
}

export interface IDataSaver {
    save(content: any): void;
}