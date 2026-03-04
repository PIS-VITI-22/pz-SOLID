class Bird {
    eat(): void { console.log("Птах їсть"); }
}

class FlyingBird extends Bird {
    fly(): void { console.log("Птах летить"); }
}

class Penguin extends Bird {
    swim(): void { console.log("Пінгвін пливе"); }
    // Більше немає неробочого методу fly()
}