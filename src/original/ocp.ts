class DiscountCalculator {
  calculate(amount: number, type: string): number {
    if (type === "regular") return amount * 0.05;
    if (type === "premium") return amount * 0.15;
    if (type === "vip") return amount * 0.25;
    return 0;
  }
}

export { DiscountCalculator };
