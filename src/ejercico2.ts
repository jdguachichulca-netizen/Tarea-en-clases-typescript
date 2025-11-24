class Animal {

    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    sonar(): void {
        console.log(this.nombre + " hace un sonido genérico.");
    }
}

class Perro extends Animal {

    sonar(): void {
        console.log(this.nombre + " dice: ¡Guau guau!");
    }
}

class Gato extends Animal {

    sonar(): void {
        console.log(this.nombre + " dice: ¡Miau miau!");
    }
}

let miPerro = new Perro("Perro");
let miGato = new Gato("Gato");
let animalDesconocido = new Animal("Extraño");

console.log("--- Resultados ---");
miPerro.sonar();         
miGato.sonar();          
animalDesconocido.sonar();