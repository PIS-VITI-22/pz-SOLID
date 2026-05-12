import { Eatable, Sleepable, Workable } from '../interfaces/worker.interfaces';

export class HumanWorker implements Workable, Eatable, Sleepable {
  public work(): string {
    return 'Human is working';
  }

  public eat(): string {
    return 'Human is eating';
  }

  public sleep(): string {
    return 'Human is sleeping';
  }
}

export class RobotWorker implements Workable {
  public work(): string {
    return 'Robot is working';
  }
}
