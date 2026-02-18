interface IWorker {
  process(amount: number): number;
  notify(to: string, msg: string): void;
  log(msg: string): void;
}

class FreeOrder implements IWorker {
  process(): number {
    return 0;
  }

  notify(): void {
    throw new Error("Not needed");
  }

  log(): void {
    throw new Error("Not needed");
  }
}

export { FreeOrder };
export type { IWorker };
