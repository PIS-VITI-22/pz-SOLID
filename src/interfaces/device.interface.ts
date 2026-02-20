export interface IPrinter {
    print(doc: string): void;
}

export interface IScanner {
    scan(doc: string): void;
}

export interface IFax {
    fax(doc: string): void;
}