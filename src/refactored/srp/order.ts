export class Order {
    constructor(
        public id: number,
        public price: number,
        public shippingType: string,
        public userEmail: string,
        public total: number = 0
    ) {}
}