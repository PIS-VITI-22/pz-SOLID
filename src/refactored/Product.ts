import { IProduct } from '../interfaces/IProduct';

// ✅ SRP: тільки дані продукту
export class Product implements IProduct {
  constructor(
    public name: string,
    public price: number,
    public category: string,
  ) {}
}
