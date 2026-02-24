export class ShippingCalculator {
    calculateCost(weight: number, type: string): number {
        if (type === 'Ground') {
            return weight * 1.5;
        } else if (type === 'Air') {
            return weight * 5.0;
        }
        
        return 0;
    }
}