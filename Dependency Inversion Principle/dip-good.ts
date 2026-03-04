interface IEngine {
    start(): void;
}

class YamahaEngine implements IEngine {
    start(): void { console.log("Двигун Yamaha запущено"); }
}

export class Car {
    // Залежимо від абстракції
    constructor(private engine: IEngine) {}

    startCar(): void { this.engine.start(); }
}

// Ін'єкція залежності (можна легко підставити інший двигун)
const myCar = new Car(new YamahaEngine());