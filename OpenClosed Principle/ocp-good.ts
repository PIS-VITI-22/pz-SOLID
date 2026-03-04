interface IDiscount {
    apply(amount: number): number;
}

export class StudentDiscount implements IDiscount {
    apply(amount: number): number { return amount * 0.9; }
}

export class VIPDiscount implements IDiscount {
    apply(amount: number): number { return amount * 0.8; }
}

export class DiscountCalculator {
    // Метод не змінюється при додаванні нових знижок
    calculate(discount: IDiscount, amount: number): number {
        return discount.apply(amount);
    }
}