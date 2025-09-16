// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

function agregarAmigo(){
    const name = document.getElementById("amigo")
    const lista = document.getElementById("listaAmigos")
    const li = document.createElement("li")

    if (name.value === ""){
        alert("El campo no puede estar vacío")
        return
    }

    li.innerText = name.value
    lista.appendChild(li)
    name.value = ""
}

function sortearAmigo(){
    const lista = document.getElementById("listaAmigos")
    const amigos = lista.getElementsByTagName("li")
    const resultado = document.getElementById("resultado")

    if (amigos.length < 2){
        alert("Debe haber al menos 2 amigos en la lista para sortear")
        return
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length)
    const amigoSorteado = amigos[indiceAleatorio].innerText

    resultado.innerText = `El amigo sorteado es: ${amigoSorteado}`
}