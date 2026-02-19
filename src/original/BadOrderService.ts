export class OrderService {
    public items: any[] = [];

    addItem(item: { name: string, price: number }) {
        this.items.push(item);
    }

    processOrder(paymentType: string) {
       
        const total = this.items.reduce((sum, item) => sum + item.price, 0);
        console.log(`Total price: ${total}`);

        
        if (paymentType === 'credit') {
            console.log("Processing Credit Card payment...");
        } else if (paymentType === 'paypal') {
            console.log("Processing PayPal payment...");
        }

        console.log("Order completed.");
    }
    
}
console.log("Слава ЗСУ!");