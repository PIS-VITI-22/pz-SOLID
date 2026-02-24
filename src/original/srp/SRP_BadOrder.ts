export class BadOrder {
    private items: any[] = [];

    addItem(item: any) {
        this.items.push(item);
    }

    calculateTotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }

    saveToDatabase() {
        console.log("Connecting to Database...");
        console.log("Saving order to MySQL...");
    }

    sendEmailNotification() {
        console.log("Connecting to SMTP server...");
        console.log("Sending email: Your order is ready!");
    }
}