const  clique= document.getElementById("contador");
const botao = document.getElementById("adicionar");
const botaoZerar = document.getElementById("zerar");
let contador = 0;
function Contador(){
    contador++;
    clique.textContent = "contador :" + contador
}
function Zerar(){
    contador = 0;
    clique.textContent = "contador :" + contador
}
botao.addEventListener("click", Contador)
botaoZerar.addEventListener("click", Zerar)

