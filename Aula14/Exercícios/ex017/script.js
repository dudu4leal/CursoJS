
function calcular() {
    
    var txtnum = window.document.querySelector('input#txtnum')
    
    var tabuada = window.document.querySelector('select#seltab')
    
    if(txtnum.value == ''){

        window.alert('Por favor, digite um número!')

    }else{

        var num = Number(txtnum.value)

        tabuada.innerHTML = ''

        for (var i = 1; i <= 10; i++) {
            
            var item = document.createElement('option')
            item.text = `${num} X ${i} = ${num*i}`
            item.value = `tab${i}`

            tabuada.appendChild(item)

        }

    }

}
