import { Conta } from "./conta";

export class ContaCorrente extends Conta {

    public sacar(valor: number): boolean {

        if ((this.saldo + this.limite) < valor) {
            console.log("Saldo insuficiente!");
            return false;
        }

        this.saldo = this.saldo - valor;
        return true;
    }

}
