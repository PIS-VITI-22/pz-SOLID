export interface Bird {
  move(): string;
}

export interface FlyingBird extends Bird {
  fly(): string;
}
