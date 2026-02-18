export interface Order { id: string; price: number; quantity: number; customerEmail: string; }
export interface IMailer { sendReceipt(email: string, amount: number): void; }
export interface IRepository { save(order: Order): void; }