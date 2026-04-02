const Refactored = require('../src/refactored');

describe('SOLID Refactoring Test', () => {
  it('should process order without errors', () => {

    const payment = new Refactored.CardPayment();
    const storage = new Refactored.DbStorage();
    const notifier = new Refactored.EmailNotifier();
    
    const service = new Refactored.OrderService(payment, storage, notifier);
    
    const order = { 
      id: 1, 
      email: 'user@test.com', 
      items: [{ price: 50 }, { price: 50 }] 
    };
    
    expect(() => service.process(order)).not.toThrow();
  });
});