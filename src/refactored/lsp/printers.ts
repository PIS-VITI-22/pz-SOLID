import { IPrinter, IScanner, IFax } from "../../interfaces/device.interface";

// Базовий принтер вміє ТІЛЬКИ друкувати. 
// Це дотримується LSP: він повністю реалізує IPrinter і не ламає очікування.
export class BasicPrinter implements IPrinter {
    print(doc: string): void {
        console.log(`[LSP] Printing document: ${doc}`);
    }
}

// Просунутий пристрій вміє все.
export class SuperMultiDevice implements IPrinter, IScanner, IFax {
    print(doc: string): void {
        console.log(`[LSP] Super Printing: ${doc}`);
    }

    scan(doc: string): void {
        console.log(`[LSP] Scanning document: ${doc}`);
    }

    fax(doc: string): void {
        console.log(`[LSP] Sending fax: ${doc}`);
    }
}