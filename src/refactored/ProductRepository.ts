import { IProductRepository } from '../interfaces/IProductRepository';
import { IProduct } from '../interfaces/IProduct';

// ✅ SRP: тільки збереження і пошук продуктів
export class ProductRepository implements IProductRepository {
  private storage: IProduct[] = [];

  save(product: IProduct): void {
    this.storage.push(product);
    console.log(`[DB] Збережено: ${product.name}`);
  }

  findByName(name: string): IProduct | undefined {
    return this.storage.find(p => p.name === name);
  }

  getAll(): IProduct[] {
    return [...this.storage];
  }
}
