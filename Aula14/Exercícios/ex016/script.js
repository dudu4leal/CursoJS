
function contar() {
    
    var txtinicio = window.document.querySelector('input#txtini').value

    var txtfim = window.document.querySelector('input#txtfim').value

    var txtpasso = window.document.querySelector('input#txtpas').value

    var resultado = window.document.querySelector('div#contando')


    if(txtinicio == "" || txtfim == "" || txtpasso == ""){

        resultado.innerHTML = '<br>Impossível contar!<br>'
        return

    }

    var inicio = Number(txtinicio)
    var fim = Number(txtfim)
    var passo = Number(txtpasso)
    
    if(passo <= 0){

        window.alert('Passo inválido. Considerando passo 1')
    
        passo = 1

    }

    resultado.innerHTML = '<br>Preparando contagem...<br>'
    
    if(inicio < fim){
        
        for (var i = inicio; i <= fim; i+=passo){
            
            resultado.innerHTML += ` ${i} 👉`
            
        }
        
    }
    else{
        
        for (var i = inicio; i >= fim; i-=passo) {
            
            resultado.innerHTML += ` ${i} 👉`
            
        }
    }
    
    resultado.innerHTML += '🚩'
    
    resultado.innerHTML += '<br>Contagem concluída!<br>'

}