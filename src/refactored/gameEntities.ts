import { IMovable, IAttackCapable, IUpdatable, IRenderer, ISaveSystem } from '../interfaces';

// LSP: Базовий абстрактний клас для всіх об'єктів на карті
export abstract class GameEntity implements IUpdatable {
    constructor(
        public id: string,
        public modelName: string,
        public x: number,
        public y: number
    ) {}

    // Кожен об'єкт має свою логіку оновлення за кадр
    abstract update(): string;
}

// OCP & ISP: Кожен клас імплементує ЛИШЕ ті інтерфейси, які мають сенс у грі
export class HeroEntity extends GameEntity implements IMovable, IAttackCapable {
    update(): string {
        return `${this.modelName} is looking for artifacts.`;
    }

    move(nx: number, ny: number): string {
        this.x = nx;
        this.y = ny;
        return `Dashed to (${nx}, ${ny})`;
    }

    attack(target: string): string {
        return `Used Force Push on ${target}!`;
    }
}

export class StaticSceneryEntity extends GameEntity {
    update(): string {
        return `${this.modelName} sits silently in the environment.`;
    }
    // Статичний об'єкт не реалізує IMovable та IAttackCapable, тому не потрібно викидати винятки (LSP дотримано)
}

// SRP: Цей клас — це ігровий цикл (Game Loop). Він не малює сам графіку і не пише файли.
// Він лише координує (оркеструє) процеси.
export class GameWorldManager {
    constructor(
        private renderer: IRenderer,
        private saveSystem: ISaveSystem
    ) {}

    public processFrame(entities: GameEntity[]): void {
        const stateSnapshot: any[] = [];

        for (const entity of entities) {
            // 1. Оновлення логіки (OCP - поліморфізм)
            const actionLog = entity.update();
            console.log(`[Logic]: ${actionLog}`);

            // 2. Рендеринг (DIP)
            this.renderer.draw(entity.modelName, entity.x, entity.y);

            // Формуємо стан для збереження
            stateSnapshot.push({ id: entity.id, x: entity.x, y: entity.y });
        }

        // 3. Збереження стану (DIP)
        this.saveSystem.save(stateSnapshot);
    }
}