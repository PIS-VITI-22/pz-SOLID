import { GameWorldManager, HeroEntity, StaticSceneryEntity } from '../src/refactored/gameEntities';
import { IRenderer, ISaveSystem } from '../src/interfaces';

describe('GameWorldManager (SOLID)', () => {
    let mockRenderer: IRenderer;
    let mockSaveSystem: ISaveSystem;
    let worldManager: GameWorldManager;

    beforeEach(() => {
        // DIP: Ін'єкція залежностей через моки для ізольованого тестування ігрового циклу
        mockRenderer = { draw: jest.fn() };
        mockSaveSystem = { save: jest.fn() };
        worldManager = new GameWorldManager(mockRenderer, mockSaveSystem);
    });

    it('should correctly process a mixed array of entities without breaking LSP', () => {
        const jedi = new HeroEntity('H-1', 'JediKnight', 10, 20);
        const block = new StaticSceneryEntity('S-1', 'DirtBlock', 15, 25);

        // Раніше цикл міг впасти, якби викликав move() у блока. Тепер архітектура безпечна.
        expect(() => worldManager.processFrame([jedi, block])).not.toThrow();

        // Перевіряємо, чи викликався рендер для обох
        expect(mockRenderer.draw).toHaveBeenCalledWith('JediKnight', 10, 20);
        expect(mockRenderer.draw).toHaveBeenCalledWith('DirtBlock', 15, 25);

        // Перевіряємо збереження стану
        expect(mockSaveSystem.save).toHaveBeenCalledWith([
            { id: 'H-1', x: 10, y: 20 },
            { id: 'S-1', x: 15, y: 25 }
        ]);
    });

    it('should allow capabilities only on supported entities (ISP check)', () => {
        const explorer = new HeroEntity('H-2', 'TombExplorer', 0, 0);
        const rock = new StaticSceneryEntity('S-2', 'CaveRock', 5, 5);

        expect(explorer.move(5, 0)).toBe('Dashed to (5, 0)');
        expect(explorer.attack('Wolf')).toBe('Used Force Push on Wolf!');

        // TypeScript перевіряє ISP: rock.move() чи rock.attack() підкреслюється як помилка компіляції.
        expect((rock as any).move).toBeUndefined();
    });
});