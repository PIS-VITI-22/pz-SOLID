class Bird {
    fly(): void { console.log("Птах летить"); }
}

class Penguin extends Bird {
    // Порушення: Пінгвіни не літають. Підстановка Penguin замість Bird викличе помилку.
    fly(): void {
        throw new Error("Пінгвіни не вміють літати!");
    }
}