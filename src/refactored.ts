import { IPayment, IStorage, INotifier } from './interfaces';

export class CardPayment implements IPayment {
    pay(amount: number) { console.log(`Paid ${amount} via Card`); }
}

export class OrderService {
    constructor(
        private payment: IPayment,
        private storage: IStorage,
        private notifier: INotifier
    ) {}

    process(order: any) {
        const total = order.items.reduce((sum: number, item: any) => sum + item.price, 0);
        this.payment.pay(total);
        this.storage.save(order);
        this.notifier.send("Success", order.email);
    }
}

export class DbStorage implements IStorage {
    save(data: any) { console.log("Saved to DB"); }
}

export class EmailNotifier implements INotifier {
    send(msg: string, to: string) { console.log(`Email to ${to}: ${msg}`); }
}