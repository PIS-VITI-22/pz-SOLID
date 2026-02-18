class EmailSender {
  send(to: string, msg: string): void {
    console.log(`Email to ${to}: ${msg}`);
  }
}

class OrderProcessor {
  private sender = new EmailSender();

  process(amount: number): void {
    this.sender.send("user@mail.com", `Total: ${amount}`);
  }
}

export { EmailSender, OrderProcessor };
