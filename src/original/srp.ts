class OrderService {
  process(amount: number): number {
    const total = amount * 0.9;
    this.log(`Total: ${total}`);
    this.sendEmail("user@mail.com", `Your total: ${total}`);
    return total;
  }

  sendEmail(to: string, msg: string): void {
    console.log(`Email to ${to}: ${msg}`);
  }

  log(msg: string): void {
    console.log(`[LOG] ${msg}`);
  }
}

export { OrderService };
