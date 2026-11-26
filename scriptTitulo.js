const titulo = document.getElementById("titulo")
const botao = document.getElementById("alterar")
let invertido = false;
function alterarTitulo() {
    if (invertido === false) {
        titulo.textContent = "Estou Aprendendo DOM"
        invertido = true;
    } else {
        titulo.textContent = "Minha Primeira Pagina"
        invertido = false;
    }
}
botao.addEventListener("click", alterarTitulo)
