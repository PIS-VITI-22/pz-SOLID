// ПОРУШЕННЯ ISP: один великий інтерфейс ISmartDevice змушує BasicPrinter
// реалізовувати scan() і fax() які йому не потрібні.
// Клас змушений кидати Error — це ознака що інтерфейс завеликий.

// Один інтерфейс на все — змушує реалізовувати непотрібне
interface ISmartDevice {
    print(message: string): void;
    scan(message: string): void;
    fax(message: string): void;
}
class BasicPrinter implements ISmartDevice {
    print(message: string) { console.log(`Printing - ${message}`); }
    //BasicPrinter не вміє сканувати — але інтерфейс вимагає
    scan(message: string) { throw new Error("Not supported"); }
    //BasicPrinter не вміє факсувати — але інтерфейс вимагає
    fax(message: string) { throw new Error("Not supported"); }
}
const printer = new BasicPrinter();
printer.print("Hello!");
printer.scan("Hello!"); //  CRASH