import { IUserRepository } from "../interfaces/IUserRepository";
import { IEmailService } from "../interfaces/IEmailService";

export class UserService {
  constructor(
    private repo: IUserRepository,
    private email: IEmailService
  ) {}

  processUser(user: any) {
    this.repo.save(user);
    this.email.send(user);
  }
}