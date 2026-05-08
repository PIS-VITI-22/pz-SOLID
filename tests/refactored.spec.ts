import { Product } from '../src/refactored/Product';
import { ElectronicsProduct } from '../src/refactored/ElectronicsProduct';
import { ClothingProduct } from '../src/refactored/ClothingProduct';
import { DiscountCalculator, SaleDiscountCalculator } from '../src/refactored/DiscountCalculator';
import { ProductRepository } from '../src/refactored/ProductRepository';
import { EmailNotifier } from '../src/refactored/EmailNotifier';
import { ProductService } from '../src/refactored/ProductService';

describe('Product', () => {
  test('creates product with correct fields', () => {
    const p = new Product('Shirt', 100, 'clothing');
    expect(p.name).toBe('Shirt');
    expect(p.price).toBe(100);
    expect(p.category).toBe('clothing');
  });
});

describe('ElectronicsProduct', () => {
  test('has category electronics', () => {
    const p = new ElectronicsProduct('Laptop', 500);
    expect(p.category).toBe('electronics');
  });
});

describe('ClothingProduct', () => {
  test('has category clothing', () => {
    const p = new ClothingProduct('Jeans', 80);
    expect(p.category).toBe('clothing');
  });
});

describe('DiscountCalculator', () => {
  const calc = new DiscountCalculator();

  test('calculates 10% for electronics', () => {
    const p = new ElectronicsProduct('Phone', 200);
    expect(calc.calculate(p)).toBe(20);
  });

  test('calculates 20% for clothing', () => {
    const p = new ClothingProduct('Hat', 50);
    expect(calc.calculate(p)).toBe(10);
  });

  test('returns 0 for unknown category', () => {
    const p = new Product('Unknown', 100, 'food');
    expect(calc.calculate(p)).toBe(0);
  });
});

describe('SaleDiscountCalculator', () => {
  const calc = new SaleDiscountCalculator();

  test('calculates 25% for electronics on sale', () => {
    const p = new ElectronicsProduct('TV', 400);
    expect(calc.calculate(p)).toBe(100);
  });

  test('calculates 40% for clothing on sale', () => {
    const p = new ClothingProduct('Jacket', 200);
    expect(calc.calculate(p)).toBe(80);
  });
});

describe('ProductRepository', () => {
  test('saves and finds product by name', () => {
    const repo = new ProductRepository();
    const p = new Product('Cup', 10, 'kitchen');
    repo.save(p);
    const found = repo.findByName('Cup');
    expect(found).toBeDefined();
    expect(found?.name).toBe('Cup');
  });

  test('returns undefined for missing product', () => {
    const repo = new ProductRepository();
    expect(repo.findByName('NotExist')).toBeUndefined();
  });

  test('getAll returns all saved products', () => {
    const repo = new ProductRepository();
    repo.save(new Product('A', 1, 'x'));
    repo.save(new Product('B', 2, 'y'));
    expect(repo.getAll()).toHaveLength(2);
  });
});

describe('ProductService', () => {
  test('addProduct saves product and sends notification', () => {
    const repo = new ProductRepository();
    const calc = new DiscountCalculator();
    const notifier = new EmailNotifier();
    const service = new ProductService(repo, calc, notifier);

    const p = new ElectronicsProduct('Tablet', 300);
    service.addProduct(p, 'manager@shop.com');

    expect(repo.findByName('Tablet')).toBeDefined();
  });

  test('getDiscount returns correct value', () => {
    const repo = new ProductRepository();
    const calc = new DiscountCalculator();
    const notifier = new EmailNotifier();
    const service = new ProductService(repo, calc, notifier);

    const p = new ElectronicsProduct('Camera', 1000);
    const discount = service.getDiscount(p);
    expect(discount).toBe(100);
  });

  test('works with SaleDiscountCalculator without changing service', () => {
    const repo = new ProductRepository();
    const calc = new SaleDiscountCalculator();
    const notifier = new EmailNotifier();
    const service = new ProductService(repo, calc, notifier);

    const p = new ClothingProduct('Coat', 100);
    const discount = service.getDiscount(p);
    expect(discount).toBe(40);
  });
});
