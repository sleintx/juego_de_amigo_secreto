//aqui se guardan los nombres
let lista_de_amigos_secretos = [];
//funcion para agregar los nombres a la lista 
function agregarAmigo() {
    resultado.innerHTML ="";
    let input =
document.getElementById("amigo");
    let nombre =
input.value.trim();
//eliminamos los espacios en blanco 

if (nombre === "") {
    //validamos si el campo esta vacio o no 
    alert("porfavor, ingresa un nombre valido");
    return;
}

lista_de_amigos_secretos.push(nombre);
//se van agregan los nombres a la lista

input.value = "";
//se limpia la caja de texto

mostrarLista();
}

function mostrarLista(){
    //esta funcion muestra la la lista de amigos en el <ul>
    let lista =
    document.getElementById("listaAmigos");

lista.innerHTML = "";
//limpiamos el contenido que ya estaba antes

lista_de_amigos_secretos.forEach((amigo)=> {
    //recorremos nuestri array y lo mostramos en nuestra lista
    let li =
    document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
});
}

function sortearAmigo(){
    //en esta funcion se sortea un nombre al azar 
    let resultado =
    document.getElementById("resultado");


if (lista_de_amigos_secretos.length === 0){
    //revisamos si el usuario escribio algo o no 
    alert("por favor ingresa un nombre valido");
    return;
}

let indiceAleatorio =
//se elije un indice aleatorio
Math.floor(Math.random() * lista_de_amigos_secretos.length);
let amigoSorteado = lista_de_amigos_secretos[indiceAleatorio];
 
resultado.innerHTML = `<li> El amigo sorteado es: <strong>${amigoSorteado}</strong><li>`;

lista_de_amigos_secretos = [];

document.getElementById("listaAmigos").innerHTML = "";
}