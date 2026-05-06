import { IEmployee } from './IEmployee';

// ISP: окремий інтерфейс тільки для збереження даних
export interface IEmployeeRepository {
  save(employee: IEmployee): void;
  findByName(name: string): IEmployee | undefined;
}
