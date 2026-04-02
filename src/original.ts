export class OrderManager {
    process(order: any) {
        const total = order.items.reduce((sum: number, item: any) => sum + item.price, 0);

       // 2. Оплата (Жорстка прив'язка до карти)
       console.log(`Paying ${total} via Credit Card...`); 

       // 3. База даних (Жорстка прив'язка до SQL)
       console.log("Saving to MySQL Database...");

       // 4. Повідомлення (Жорстка прив'язка до Email)
       console.log(`Sending Email to ${order.email}...`);
    }
}