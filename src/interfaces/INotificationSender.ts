// ISP: окремий інтерфейс тільки для сповіщень
export interface INotificationSender {
  send(recipient: string, message: string): void;
}
