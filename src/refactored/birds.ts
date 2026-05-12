import { Bird, FlyingBird } from '../interfaces/bird.interfaces';

export class Sparrow implements FlyingBird {
  public move(): string {
    return 'Sparrow moves on the ground';
  }

  public fly(): string {
    return 'Sparrow is flying';
  }
}

export class Penguin implements Bird {
  public move(): string {
    return 'Penguin swims and walks';
  }
}
