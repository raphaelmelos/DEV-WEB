let totalCompras =100;


function calcularValorCompra(valorCompra, convenio, cartao){
     valorCompra = totalCompras;

     if(convenio == true && cartao == true){
        console.log('Você recebeu 15% de desconto  R$' + valorCompra.toFixed(2) /0.15.toFixed(2) )
     }
     else if (convenio == true || cartao == true){
        console.log('Você recebeu 10% de desconto R$' + valorCompra.toFixed(2) / 0.10.toFixed(2))
    } else {
        console.log('Nenhum desconto, valor de compra R$' + valorCompra)
    }
    
    }

    calcularValorCompra(totalCompras );
        
    
