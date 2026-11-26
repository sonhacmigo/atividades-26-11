const botaoVerde = document.getElementById ("verde");
const botaoAzul = document.getElementById  ("azul");
const botaoVermelho = document.getElementById  ("vermelho");
const botaoRestaurar = document.getElementById  ("restaurar");
const caixa = document.getElementById  ("caixa")
const estado = document.getElementById ("status")

let trocaVermelho = false
let trocaAzul = false
let trocaVerde = false
let trocaRestaurar = false 

function trocarVermelho (){
    if (trocaVermelho === false){
    caixa.style.backgroundColor = "red"
    estado.textContent = "Agora está pintado de vermelho"
    trocaVermelho = false
    }
}
function trocarAzul(){
    if (trocaAzul === false){
        caixa.style.backgroundColor = "cyan"
        estado.textContent = "Agora está pintado de azul"
        trocaAzul = false}
}
function trocarVerde(){
    if (trocaVerde === false){
        caixa.style.backgroundColor = "green"
        estado.textContent = "Agora está pintado de verde"
        trocaVerde = false}
}
function trocarRestaurar(){
    if (trocaRestaurar === false){
        caixa.style.backgroundColor = "gray"
        estado.textContent = "Nenhuma cor selecionada"
        trocaRestaurar = false}
}
botaoVermelho.addEventListener("click", trocarVermelho)
botaoAzul.addEventListener("click", trocarAzul)
botaoVerde.addEventListener("click", trocarVerde)
botaoRestaurar.addEventListener("click", trocarRestaurar)