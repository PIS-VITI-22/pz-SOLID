interface IWorkable { work(): void; }
interface IEatable { eat(): void; }

export class Human implements IWorkable, IEatable {
    work(): void { console.log("Працює"); }
    eat(): void { console.log("Їсть"); }
}

export class Robot implements IWorkable {
    work(): void { console.log("Працює"); }
    // Тільки те, що дійсно потрібно
}