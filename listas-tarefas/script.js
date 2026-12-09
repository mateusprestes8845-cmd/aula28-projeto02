let txt = document.getElementById('txt')
let lista = document.getElementById('lista')

function addTarefa() {
     if (txt.value.trim() == '') {
        return
     }

     let item = document.createElement('li')
     let texto = document.createElement('span')
     texto.innerText = txt.value

     let btnV = document.createElement('button')
     btnV.innerText = '✔'
     btnV.classList.add('concluir')
     btnV.addEventListener('click', function() {
        item.classList.toggle('concluida')
     })

     let btnX = document.createElement('button')
     btnX.innerText = '✖'
      btnX.classList.add('excluir')
    btnX.addEventListener('click', function() {
        item.remove()
    })

    item.appendChild(texto)
    item.appendChild(btnV)
    item.appendChild(btnX)
    lista.appendChild(item)

    txt.value = ''
 }

 txt.addEventListener('keydown', function(e) {
    if (e.key == 'Enter') {
        addTarefa()
    }

})