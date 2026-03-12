import { ContaCorrente } from "./ContaCorrente";

const conta = new ContaCorrente();

conta.numero = 1;
conta.agencia = 123;
conta.tipo = 1;
conta.titular = "Julio";
conta.saldo = 1000;
conta.limite = 500;

conta.visualizar();

console.log("\nSacando 200...");
conta.sacar(200);

conta.visualizar();

console.log("\nDepositando 300...");
conta.depositar(300);

conta.visualizar();