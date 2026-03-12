import { Conta } from "./conta";

export class ContaPoupanca extends Conta {

    private _aniversario!: number;

    public get aniversario(): number {
        return this._aniversario;
    }

    public set aniversario(valor: number){
        this._aniversario = valor;
    }

    public visualizar(): void {

        super.visualizar();
        console.log(`Aniversario da conta: ${this._aniversario}`);

    }

}