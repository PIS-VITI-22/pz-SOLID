export interface INotifier {
  send(to: string, text: string): void;
}
