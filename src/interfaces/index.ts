// ISP: Спеціалізовані інтерфейси для здібностей ігрових об'єктів
export interface IMovable {
    move(x: number, y: number): string;
}

export interface IAttackCapable {
    attack(target: string): string;
}

// DIP: Абстракції для підсистем рушія (Рендеринг, Збереження)
export interface IRenderer {
    draw(modelName: string, x: number, y: number): void;
}

export interface ISaveSystem {
    save(gameState: any): void;
}

// OCP: Загальний контракт для оновлення логіки сутності (Tick)
export interface IUpdatable {
    update(): string;
}