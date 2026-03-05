
var numeros = []


function adicionar() {

    var num = window.document.querySelector('input#txtnum')
    
    if(num.value == ''){

        window.alert('Por favor, digite um número!')

    }else{

        var numero = Number(num.value)
    
        if(numero < 1 || numero > 100){

            window.alert('O número deve estar entre 1 e 100')

        }else{

            if(numeros.indexOf(numero) != -1){
        
                window.alert(`O número ${numero} já está na lista`)
        
            }else{
        
                numeros.push(numero)
            
                var array = window.document.querySelector('select#array')
            
                array.innerHTML += `<option>Valor ${numero} adicionado</option>`
                
            }
            
        }
        
    }
    
}


function finalizar(){
    
    var divAntiga = document.querySelector('div#resultado')
    if(divAntiga){
        divAntiga.remove()
    }
    
    var finalizado = document.createElement('div')
    finalizado.id = 'resultado'
    
    finalizado.innerHTML = ''

    document.querySelector('section#main').appendChild(finalizado)
    
    
    for(numero in numeros){
        
        if(numero == 0 ){
            
            var maiorNumero = numeros[numero]
            var menorNumero = numeros[numero]
            
        }else{
            
            if(numeros[numero] > maiorNumero){
                maiorNumero = numeros[numero]
                
            }else if(numeros[numero] < menorNumero){
                menorNumero = numeros[numero]
                
            }
            
        }
        
    }
    
    
    var soma = 0
    
    for(numero in numeros){
        
        soma+=numeros[numero]
        
    }
    
    media = soma / numeros.length
    
    
    
    finalizado.innerHTML += `Ao todo temos ${numeros.length} números cadastrados<br>` 
    
    finalizado.innerHTML += `O maior número informado foi ${maiorNumero}<br>`
    
    finalizado.innerHTML += `O menor número informado foi ${menorNumero}<br>`
    
    finalizado.innerHTML += `Somando todos os valores, temos: ${soma}<br>`
    
    finalizado.innerHTML += `A média dos valores informados é: ${media}<br>`
    
    numeros.length = 0

    document.querySelector('select#array').innerHTML = ''


}
