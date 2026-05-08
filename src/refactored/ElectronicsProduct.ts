import { Product } from './Product';

// ✅ LSP: розширює Product без порушення контракту
export class ElectronicsProduct extends Product {
  constructor(name: string, price: number) {
    super(name, price, 'electronics');
  }
}
