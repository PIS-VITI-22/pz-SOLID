import { Cash } from "./Cash";
export class Shop {
    private cash: Cash;

    constructor() {
    
        this.cash = new Cash(); 
    }

    doPayment(amount: number): void {
        this.cash.doTransaction(amount);
    }
}