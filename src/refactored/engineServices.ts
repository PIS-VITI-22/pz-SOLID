import { IRenderer, ISaveSystem } from '../interfaces';

// Реалізації DIP (Модулі нижнього рівня)
export class VulkanRenderer implements IRenderer {
    draw(modelName: string, x: number, y: number): void {
        console.log(`[Vulkan API] Rendered <${modelName}> at (${x}, ${y})`);
    }
}

export class CloudSaveSystem implements ISaveSystem {
    save(gameState: any): void {
        console.log(`[Cloud Sync] Game state saved successfully.`, gameState);
    }
}