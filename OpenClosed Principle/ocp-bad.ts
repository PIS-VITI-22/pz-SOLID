export class DiscountCalculator {
    // Порушення: При додаванні нового типу клієнта доведеться змінювати цей код
    calculateDiscount(clientType: string, amount: number): number {
        if (clientType === "Student") return amount * 0.9;
        if (clientType === "VIP") return amount * 0.8;
        return amount;
    }
}