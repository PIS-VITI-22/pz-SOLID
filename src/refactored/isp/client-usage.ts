import { IPrinter, IScanner } from "../../interfaces/device.interface";

// Ця функція хоче тільки сканувати. Їй байдуже, чи вміє пристрій варити каву.
// Це і є суть ISP.
export function startScanningProcess(scanner: IScanner, doc: string) {
    console.log("Starting scanning process...");
    scanner.scan(doc);
}

// Ця функція хоче тільки друкувати.
export function startPrintingProcess(printer: IPrinter, doc: string) {
    console.log("Starting printing process...");
    printer.print(doc);
}