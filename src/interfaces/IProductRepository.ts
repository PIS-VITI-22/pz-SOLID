import { IProduct } from './IProduct';

export interface IProductRepository {
  save(product: IProduct): void;
  findByName(name: string): IProduct | undefined;
}
