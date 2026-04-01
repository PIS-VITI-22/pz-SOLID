// ВИПРАВЛЕННЯ SRP: кожен клас має рівно одну відповідальність.
// User — тільки дані. UserRepository — тільки БД. UserView — тільки HTML.
// Тепер зміна БД не торкнеться User, а зміна HTML не торкнеться UserRepository.

export class User {
    constructor(public name: string, public email: string) {}
}
// Окремий клас — окрема відповідальність: робота з БД
export class UserRepository {
    save(user: User) {
        console.log(`Saving ${user.name} to DB...`);
    }
}
// Окремий клас — окрема відповідальність: форматування виводу
export class UserView {
    toHtml(user: User) { return `<div>${user.name}</div>`; }
}
const user = new User("Alice", "alice@gmail.com");
const userRepository = new UserRepository();
userRepository.save(user);
const userView = new UserView();
console.log(userView.toHtml(user));