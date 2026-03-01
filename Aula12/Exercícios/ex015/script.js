
function verificar() {
    
    var data = new Date()
    var ano = data.getFullYear()

    var formularioAno = document.querySelector('input#txtano')

    var resultado = document.querySelector('div#resultado')

    

    if(formularioAno.value.length == 0 || formularioAno.value > ano){
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    }
    else{
        
        var formularioSexo = document.getElementsByName('radsex')

        var idade = ano - Number(formularioAno.value)
        
        
        var sexo = ''

        //var img = document.createElement('img')
        //img.setAttribute('id', 'foto')
        
        if(formularioSexo[0].checked){
            sexo = 'Homem'
        }
        else if(formularioSexo[1].checked){
            sexo = 'Mulher'
        }
        
        
        if(idade >= 0 && idade < 18){
            
            resultado.innerHTML = `<p>Detectamos ${sexo} com ${idade} anos</p>`
            
            if(sexo == 'Homem'){
                var imgSrc = 'homemcrianca.png'
            }else{
                var imgSrc = 'mulhercrianca.png'
            }
            
        }
        else if(idade >= 18 && idade <= 65){
            
            if(sexo == 'Homem'){
                var imgSrc = 'homemadulto.png'
            }else{
                var imgSrc = 'mulheradulta.png'
            }
            
        }
        else{
            
            if(sexo == 'Homem'){
                var imgSrc = 'homemidoso.png'
            }else{
                var imgSrc = 'mulheridosa.png'
            }
            
        }


        var img = document.getElementById('foto')
        if(!img){
            img = document.createElement('img')
            img.setAttribute('id', 'foto')
            resultado.appendChild(img)
        }

        img.setAttribute('src', imgSrc )


    }

}
