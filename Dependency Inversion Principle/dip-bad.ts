class YamahaEngine {
    start(): void { console.log("Двигун запущено"); }
}

export class Car {
    private engine: YamahaEngine;

    constructor() {
        // Порушення: Жорстка прив'язка до конкретного двигуна
        this.engine = new YamahaEngine();
    }

    startCar(): void { this.engine.start(); }
}