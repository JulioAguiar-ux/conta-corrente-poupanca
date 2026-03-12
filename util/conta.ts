export class Conta {     
    //  ! - cria um valor vazio para preencher depois
    private _numero!: number; 
    private _agencia!: number;
    private _tipo!: number;
    private _titular!: string;
    private _saldo!: number;
    private _limite!: number;
 
constructor() {

}
      

//get pega o valor da classe
//set atualiza o valor (pega nome do usuário e altera/atualiza pelo nome já registrado. )


 public get numero(): number {

           return this._numero;
    }

public set numero(valor: number) {
    this._numero = valor
}

    

    public get agencia(): number {
        return this._agencia;
    }

        public set agencia(valor: number)
        {
        this._agencia = valor
    }

    public get tipo(): number {
        return this._tipo;
    }

    public set tipo(valor: number){
        this._tipo = valor;
    }

    public get titular(): string{
        return this._titular;
    }

    public set titular(valor: string){
        this._titular = valor;
    }


    public get saldo(): number {
        return this._saldo;

    }


    public set saldo(valor: number) {
           this._saldo = valor
    }

    public get limite(): number {
        return this._limite;
    }

    public set limite(valor: number) {
        this._limite = valor
    }
    
    public depositar(valor: number): void {
    this._saldo = this._saldo + valor;
}

    public visualizar(): void{
        console.log("informações da conta da pessoa cadastrada")
        console.log(`Numero: ${this._numero}`);
        console.log(`agencia: ${this._agencia}`);
        console.log(`tipo: ${this._tipo}`);
        console.log(`titular: ${this._titular}`);
        console.log(`limite: ${this._limite}`)
    }
 


    }




