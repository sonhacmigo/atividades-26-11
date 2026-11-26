const mensagem = document.getElementById("mensagem");
const botao = document.getElementById("alternar")

let visivel = true;


function Esconder() {
    if (visivel) {
        mensagem.style.display = "none";
        botao.textContent = "Mostrar";
        visivel = false;
    } else {
        mensagem.style.display = "block";
        botao.textContent = "Esconder";
        visivel = true;
    }
};
botao.addEventListener("click", Esconder); 