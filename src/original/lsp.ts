class Notifier {
  send(to: string, msg: string): void {
    console.log(`Notify ${to}: ${msg}`);
  }
}

class BrokenNotifier extends Notifier {
  send(_to: string, _msg: string): void {
    throw new Error();
  }
}

export { Notifier, BrokenNotifier };
