// ПОРУШЕННЯ LSP: Fish успадковує Animal, але кидає Error.
// Код, що очікує Animal - падає, якщо отримає Fish.
// Підклас не може повністю замінити батьківський клас.

class Animal {
    id!: number;
    name!: string;
    
    makeSound(): void {
        console.log("Some sound");
    }
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Woof!");
    }
}

// Fish не вміє видавати звук, але успадкував цей метод
class Fish extends Animal {
    makeSound(): void {
        throw new Error("Fish can't make sound");
    }
}

const dog = new Dog();
const fish = new Fish();

// Демонстрація проблеми:
function makeAnimalSpeak(animal: Animal) {
    animal.makeSound(); 
}

makeAnimalSpeak(dog);  // Виведе: Woof!
makeAnimalSpeak(fish); // Програма впаде з помилкою: Fish can't make sound