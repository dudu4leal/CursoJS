
function carregar(){
    
    var msg = window.document.querySelector('div#msg')
    
    var img = window.document.querySelector('img#imagem')

    var data = new Date()
    var hora = data.getHours()

    if(hora >= 0 && hora < 12){
        
        msg.innerHTML = `<p>Agora são ${hora} horas.</p>
        <p>Bom dia!</p>`
        img.src = 'fotomanha.png'
        document.body.style.background = '#008eec'
        
    }else if(hora >= 12 && hora < 18){
        
        msg.innerHTML = `<p>Agora são ${hora} horas.</p>
        <p>Boa tarde!</p>`
        img.src = 'fototarde.png'
        document.body.style.background = '#e67309'
        
    }else{
        
        msg.innerHTML = `<p>Agora são ${hora} horas.</p>
        <p>Boa noite!</p>`
        img.src = 'fotonoite.png'
        document.body.style.background = '#001b55'
    }

}

