//import { IPaymentProcessor } from "../interfaces/IPaymentProcessor.js";

export class OrderManager {
   
    private items: { name: string, price: number }[] = [];

    
    constructor(private paymentProcessor: any) {}

    
    addItem(name: string, price: number): void {
        this.items.push({ name, price });
    }
        

    
    private calculateTotal(): number {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
        

    /*
    checkout(): void {
        const total = this.calculateTotal();
        
        if (total === 0) {
            console.log("Кошик порожній!");
            return;
        }

        console.log(`Замовлення сформовано. Сума: ${total} грн.`);

        
        this.paymentProcessor.process(total);
    }
        */
    
}