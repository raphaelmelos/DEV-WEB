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

let moeda = real;


switch(moeda) {
  case real: console.log('Seu saldo é ' + moeda);
  break;
  case dolar: console.log('Seu saldo é ' + moeda*6);
  break;
  case euro: console.log('Seu saldo é ' + moeda*7);
  break;
  default:console.log ('Nada em casa')
}







//"Usuário {usuario} tem R$ {contaCorrente} na sua conta".