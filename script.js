const campoNome = document.getElementById("nome");
const botaoMostrar = document.getElementById("mostrar");
const botaoLimpar = document.getElementById("limpar");
const resultado = document.getElementById("resultado");

function mostrarNome() {
    const nome = campoNome.value;
    resultado.textContent = "Aluno: " + nome;
}
function limpar() {
    campoNome.value = "";
    resultado.textContent = "";
}
botaoMostrar.addEventListener("click", mostrarNome);
botaoLimpar.addEventListener("click", limpar);