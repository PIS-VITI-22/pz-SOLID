// ВИПРАВЛЕННЯ LSP: ієрархія розбита правильно.
// SoundAnimal — тільки для тварин що вміють видавати звук.
// Fish успадковує Animal але НЕ SoundAnimal — жодних брехливих методів.
// Тепер SoundAnimal[] гарантовано безпечний для виклику makeSound().

export class Animal {
    id!: number;
    name!: string;
}
// Окремий підклас для тварин що вміють видавати звук
export class SoundAnimal extends Animal {
    makeSound(): void {
        console.log("Some sound");
    }
}
export class Dog extends SoundAnimal {
    makeSound(): void {
        console.log("Woof!");
    }
}
export class Cat extends SoundAnimal {
    makeSound(): void {
        console.log("Meow!");
    }
}
// Fish не обіцяє makeSound() — успадковує тільки Animal
export class Fish extends Animal {
    swim(): void {
        console.log("Fish is swimming");
    }
}
// В масиві тільки SoundAnimal — Fish туди фізично не потрапить
const animals: SoundAnimal[] = [new Dog(), new Cat()];
animals.forEach(a => { a.makeSound(); console.log("OK"); });
const fish = new Fish();
fish.swim();