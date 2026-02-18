import { RegularDiscount } from '../src/refactored/RegularDiscount';
import { VIPDiscount } from '../src/refactored/VIPDiscount';
import { EmailNotifier } from '../src/refactored/EmailNotifier';
import { SmsNotifier } from '../src/refactored/SmsNotifier';
import { InMemoryOrderRepo } from '../src/refactored/InMemoryOrderRepo';
import { OrderService } from '../src/refactored/OrderService';

describe('Знижки: ', () => {
  test('Regular: 5%', () => {
    expect(new RegularDiscount().calculate(1000)).toBe(50);
  });

  test('VIP: 20%', () => {
    expect(new VIPDiscount().calculate(1000)).toBe(200);
  });
});

describe('Нотифікатори: ', () => {
  test('Email', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation();
    new EmailNotifier().send('user@mail.com', 'test');
    expect(spy).toHaveBeenCalledWith('EMAIL [user@mail.com]: test');
    spy.mockRestore();
  });

  test('SMS', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation();
    new SmsNotifier().send('+380991234567', 'test');
    expect(spy).toHaveBeenCalledWith('SMS [+380991234567]: test');
    spy.mockRestore();
  });
});

describe('OrderService: ', () => {
  test('створює замовлення зі знижкою', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation();
    const repo = new InMemoryOrderRepo();
    const service = new OrderService(new RegularDiscount(), new EmailNotifier(), repo);

    const result = service.createOrder('Pizza', 1000, 'user@mail.com');

    expect(result).toBe('Pizza — 950 грн');
    expect(repo.getAll()).toHaveLength(1);
    spy.mockRestore();
  });

  test('помилка при ціні <= 0', () => {
    const service = new OrderService(new RegularDiscount(), new EmailNotifier(), new InMemoryOrderRepo());
    expect(() => service.createOrder('Pizza', -5, 'a@b.com')).toThrow('Bad price');
  });
});
