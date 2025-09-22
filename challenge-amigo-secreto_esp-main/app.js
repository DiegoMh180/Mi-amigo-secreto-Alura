const inputAmigo = document.getElementById("amigo");
const listaAmigos =[];
const ulListaamigos = document.getElementById("listaAmigos")
const ulresultado = document.getElementById("resultado")

function agregarAmigo() {
    if(!inputAmigo.value){
        alert("Debes de ingresar un nombre")
    }

    listaAmigos.push(inputAmigo.value);
    ulListaamigos.innerHTML += `<li>${inputAmigo.value}</li>`;
};

function sortearAmigo(){
    const random = Math.floor(Math.random()*listaAmigos.length);
    const amigoSecreto = listaAmigos[random];

    ulresultado.innerHTML += `<p>Tu amigo secreto es ${amigoSecreto}</p>`


};


