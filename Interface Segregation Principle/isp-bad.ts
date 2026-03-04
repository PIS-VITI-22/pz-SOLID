interface IWorker {
    work(): void;
    eat(): void;
}

export class Human implements IWorker {
    work(): void { console.log("Працює"); }
    eat(): void { console.log("Їсть"); }
}

export class Robot implements IWorker {
    work(): void { console.log("Працює"); }
    // Порушення: Роботу не потрібен цей метод
    eat(): void { throw new Error("Роботи не їдять!"); }
}