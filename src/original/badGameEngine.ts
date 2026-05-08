// Порушення ISP: Інтерфейс вимагає реалізації методів, які суперечать природі деяких об'єктів
export interface IGameEntityOperations {
    renderGraphic(): void;
    move(x: number, y: number): void;
    attack(target: string): void; // Декорації не можуть атакувати
}

// Порушення DIP: Жорстка залежність від конкретних систем рендерингу та збереження
class DirectXRenderer {
    draw(model: string, x: number, y: number) { console.log(`Drawing ${model} at ${x},${y} via DX12`); }
}

class LocalDiskSaveSystem {
    saveState(data: any) { console.log("Game saved to C:/gamesaves/", data); }
}

// Порушення SRP: Рушій займається графікою, логікою поведінки та збереженням гри
export class BadGameEngine implements IGameEntityOperations {
    private renderer = new DirectXRenderer();
    private saveSystem = new LocalDiskSaveSystem();

    public processEntity(entityType: string, x: number, y: number) {
        // Порушення OCP: Щоб додати нового ворога, треба міняти цей метод
        if (entityType === "JediKnight") {
            console.log("Jedi swings lightsaber.");
            this.renderer.draw("JediModel", x, y);
        } else if (entityType === "TombExplorer") {
            console.log("Explorer jumps over a trap.");
            this.renderer.draw("ExplorerModel", x, y);
        } else if (entityType === "DirtBlock") {
            console.log("Just a static dirt block.");
            this.renderer.draw("BlockModel", x, y);
        } else {
            throw new Error("Unknown entity type");
        }

        this.saveSystem.saveState({ entityType, x, y });
    }

    public renderGraphic(): void { console.log("Rendering..."); }
    public move(x: number, y: number): void { console.log(`Moving to ${x},${y}`); }
    public attack(target: string): void { console.log(`Attacking ${target}`); }
}

// Порушення LSP: Нащадок ламає логіку базового класу. Блок землі не може рухатись або атакувати.
export class StaticBlockEntity extends BadGameEngine {
    public move(x: number, y: number): void {
        throw new Error("Static blocks cannot move!");
    }
    public attack(target: string): void {
        throw new Error("Static blocks cannot attack!");
    }
}