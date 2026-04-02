export interface IPayment {
  pay(amount: number): void;
}

export interface IStorage {
  save(data: any): void;
}

export interface INotifier {
  send(message: string, to: string): void;
}