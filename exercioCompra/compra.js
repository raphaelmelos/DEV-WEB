let totalCompras =100;


function calcularValorCompra(valorCompra, convenio, cartao){
     valorCompra = totalCompras;

     if(convenio == true && cartao == true){
        console.log('Você recebeu 15% de desconto  R$' + (valorCompra * 0.15 - valorCompra ) )
     }
     else if (convenio == true || cartao == true){
        console.log('Você recebeu 10% de desconto R$' + (valorCompra * 0.10 - valorCompra ))
    } else {
        console.log('Nenhum desconto, valor de compra R$' + valorCompra)
    }
    
    }

    calcularValorCompra(totalCompras );

    const anos = ['2012', '2010', '2020', '2022', '2035', '2045'];
    let anoParameter = 2030;
    /*
    anos.forEach(function(anos){
        console.log (anos);
        
    });
  */  
    for (let i = 0; i < anos.length; i++){
        //anos = anosmenores[i];
        console.log(anos[i]);
    
    }

    
