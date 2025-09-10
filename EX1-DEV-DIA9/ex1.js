console.log("Olá, Bruce Wayne!");

const usuario = 'Bruce Wayne';

const saques = [200, 200, 100];

let saldoInicial = 0;

const depositos = [100, 200, 200, 400];
for(let i= 0; i < depositos.length; i++) {
   saldoInicial =  depositos[i] + saldoInicial;
  console.log(depositos + ' Depositos ' + saldoInicial);
}


//saques
for(let i = 0; i < saques.length; i--) {
    saldoInicial = saldoInicial - saques[i]
  console.log(saques[i] + ' Saques');
}

contaCorrente = saldoInicial;
console.log(contaCorrente)





//"Usuário {usuario} tem R$ {contaCorrente} na sua conta".