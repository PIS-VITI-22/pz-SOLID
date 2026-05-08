// ❌ ORIGINAL CODE - всі порушення SOLID в одному класі

// ❌ ISP: один великий інтерфейс замість кількох маленьких
interface IProductAll {
  name: string;
  price: number;
  category: string;
  calculateDiscount(): number;
  saveToDatabase(): void;
  sendEmail(): void;
  generateLabel(): string;
}

class Product implements IProductAll {
  name: string;
  price: number;
  category: string;

  constructor(name: string, price: number, category: string) {
    this.name = name;
    this.price = price;
    this.category = category;
  }

  // ❌ OCP: щоб додати нову категорію треба змінювати цей метод
  calculateDiscount(): number {
    if (this.category === 'electronics') {
      return this.price * 0.1;
    } else if (this.category === 'clothing') {
      return this.price * 0.2;
    }
    return 0;
  }

  // ❌ SRP: Product не повинен знати про базу даних
  saveToDatabase(): void {
    console.log(`Saving ${this.name} to DB...`);
  }

  // ❌ SRP: Product не повинен надсилати email
  sendEmail(): void {
    console.log(`Sending email about ${this.name}...`);
  }

  // ❌ SRP: генерація етикетки — окрема відповідальність
  generateLabel(): string {
    return `${this.name} - $${this.price}`;
  }
}

// ❌ LSP: підклас порушує контракт — кидає виняток замість повернення числа
class DigitalProduct extends Product {
  calculateDiscount(): number {
    throw new Error('Digital products have no discount!'); // порушує LSP
  }
}

export { Product, DigitalProduct };
