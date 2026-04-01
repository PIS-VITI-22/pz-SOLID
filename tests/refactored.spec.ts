import { User, UserRepository, UserView } from '../src/SRP/srp_good';
import { EmailNotifier, SmsNotifier, PushNotifier } from '../src/OCP/ocp_good';
import { Dog, Cat, Fish, SoundAnimal } from '../src/LSP/lsp_good';
import { BasicPrinter, BasicScanner, AllInOne } from '../src/ISP/isp_good';
import { Cart, CreditCardPayment, PayPalPayment, BitcoinPayment } from '../src/DIP/dip_good';

// ─── SRP ─────────────────────────────────────────────────────────────────────

describe('SRP — Single Responsibility Principle', () => {
    const user = new User("Alice", "alice@gmail.com");

    test('UserRepository.save() logs user name', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        new UserRepository().save(user);
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('Alice'));
        spy.mockRestore();
    });

    test('UserView.toHtml() returns html with user name', () => {
        const result = new UserView().toHtml(user);
        expect(result).toBe('<div>Alice</div>');
    });

    test('User does not have save() or toHtml()', () => {
        expect((user as any).save).toBeUndefined();
        expect((user as any).toHtml).toBeUndefined();
    });
});

// ─── OCP ─────────────────────────────────────────────────────────────────────

describe('OCP — Open/Closed Principle', () => {
    test('EmailNotifier logs email sent', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        new EmailNotifier().send("Hello");
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('Email'));
        spy.mockRestore();
    });

    test('SmsNotifier logs sms sent', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        new SmsNotifier().send("Hello");
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('SMS'));
        spy.mockRestore();
    });

    test('PushNotifier logs push sent', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        new PushNotifier().send("Hello");
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('Push'));
        spy.mockRestore();
    });

    test('All notifiers implement send() without throwing', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        expect(() => new EmailNotifier().send("test")).not.toThrow();
        expect(() => new SmsNotifier().send("test")).not.toThrow();
        expect(() => new PushNotifier().send("test")).not.toThrow();
        spy.mockRestore();
    });
});

// ─── LSP ─────────────────────────────────────────────────────────────────────

describe('LSP — Liskov Substitution Principle', () => {
    test('Dog.makeSound() does not throw', () => {
        expect(() => new Dog().makeSound()).not.toThrow();
    });

    test('Cat.makeSound() does not throw', () => {
        expect(() => new Cat().makeSound()).not.toThrow();
    });

    test('Any SoundAnimal can substitute another without error', () => {
        const animals: SoundAnimal[] = [new Dog(), new Cat()];
        animals.forEach(a => { expect(() => a.makeSound()).not.toThrow(); });
    });

    test('Fish does NOT have makeSound() — no LSP violation', () => {
        const fish = new Fish();
        expect(typeof fish.swim).toBe('function');
        expect((fish as any).makeSound).toBeUndefined();
    });
});

// ─── ISP ─────────────────────────────────────────────────────────────────────

describe('ISP — Interface Segregation Principle', () => {
    test('BasicPrinter has print() but NOT scan() or fax()', () => {
        const printer = new BasicPrinter();
        expect(typeof printer.print).toBe('function');
        expect((printer as any).scan).toBeUndefined();
        expect((printer as any).fax).toBeUndefined();
    });

    test('BasicScanner has scan() but NOT print() or fax()', () => {
        const scanner = new BasicScanner();
        expect(typeof scanner.scan).toBe('function');
        expect((scanner as any).print).toBeUndefined();
        expect((scanner as any).fax).toBeUndefined();
    });

    test('AllInOne has print(), scan() and fax()', () => {
        const all = new AllInOne();
        expect(typeof all.print).toBe('function');
        expect(typeof all.scan).toBe('function');
        expect(typeof all.fax).toBe('function');
    });

    test('AllInOne methods do not throw', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        const all = new AllInOne();
        expect(() => all.print("doc")).not.toThrow();
        expect(() => all.scan("doc")).not.toThrow();
        expect(() => all.fax("doc")).not.toThrow();
        spy.mockRestore();
    });
});

// ─── DIP ─────────────────────────────────────────────────────────────────────

describe('DIP — Dependency Inversion Principle', () => {
    test('Cart.pay() works with CreditCardPayment', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        new Cart().pay(new CreditCardPayment());
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('credit card'));
        spy.mockRestore();
    });

    test('Cart.pay() works with PayPalPayment', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        new Cart().pay(new PayPalPayment());
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('PayPal'));
        spy.mockRestore();
    });

    test('Cart.pay() works with BitcoinPayment', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        new Cart().pay(new BitcoinPayment());
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('Bitcoin'));
        spy.mockRestore();
    });

    test('Cart.pay() works with any custom payment method', () => {
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        const customPayment = { pay: jest.fn() };
        new Cart().pay(customPayment);
        expect(customPayment.pay).toHaveBeenCalled();
        spy.mockRestore();
    });
});