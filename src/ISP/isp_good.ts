// ВИПРАВЛЕННЯ ISP: один великий інтерфейс розбитий на три маленьких.
// Кожен клас реалізує тільки те що справді вміє — жодних throw new Error.

// Маленькі специфічні інтерфейси замість одного великого
export interface IPrinter { print(message: string): void; }
export interface IScanner { scan(message: string): void; }
export interface IFax { fax(message: string): void; }

// Реалізує тільки IPrinter — більше нічого зайвого
export class BasicPrinter implements IPrinter {
    print(message: string) { console.log(`Printing - ${message}`); }
}
// Реалізує тільки IScanner — більше нічого зайвого
export class BasicScanner implements IScanner {
    scan(message: string) { console.log(`Scanning - ${message}`); }
}
// МФУ вміє все — реалізує всі три інтерфейси чесно
export class AllInOne implements IPrinter, IScanner, IFax {
    print(message: string) { console.log(`AllInOne printing - ${message}`); }
    scan(message: string) { console.log(`AllInOne scanning - ${message}`); }
    fax(message: string) { console.log(`AllInOne faxing - ${message}`); }
}
const basicPrinter = new BasicPrinter();
basicPrinter.print("Hello!");
const scanner = new BasicScanner();
scanner.scan("Hello!");
const allInOne = new AllInOne();
allInOne.print("Hello!");
allInOne.scan("Hello!");
allInOne.fax("Hello!");