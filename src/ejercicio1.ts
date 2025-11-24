class CuentaBancaria {

    #saldo: number; 

    constructor() {
        this.#saldo = 0;
    }
    depositar(cantidad: number): void {
        if (cantidad > 0) {
            this.#saldo = this.#saldo + cantidad;
            console.log("Has depositado: $" + cantidad);
        } else {
            console.log("Error: La cantidad debe ser mayor a 0");
        }
    }

    mostrarSaldo(): void {
        console.log("Tu saldo actual es: $" + this.#saldo);
    }
}

let miCuenta = new CuentaBancaria();

miCuenta.depositar(50);     
miCuenta.depositar(20);      
miCuenta.mostrarSaldo();