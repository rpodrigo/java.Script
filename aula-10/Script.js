//Function = utilizada para executar um bloco de codigo e ações determinadas, agindo literalmente com uma "função" pre-determinada.

let meuElemento = document.getElementById("meuElemento");
//Aqui estamos criado uma variavel para recuperar a id da div declarada no html.

function tornaCirculo(){
    meuElemento.classList.add("circle");
    meuElemento.classList.remove("square");
}

function tornaQuadrado(){
    meuElemento.classList.add("square");
    meuElemento.classList.remove("circle");
}