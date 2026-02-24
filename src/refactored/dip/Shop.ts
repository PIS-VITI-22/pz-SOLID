import { IPayment } from "../../interfaces/dip/InterfacePayment";

export class Shop {
    
    private paymentMethod: IPayment;

    constructor(paymentMethod: IPayment) {
        this.paymentMethod = paymentMethod;
    }

    doPayment(amount: number): void {
        this.paymentMethod.doTransaction(amount);
    }
}