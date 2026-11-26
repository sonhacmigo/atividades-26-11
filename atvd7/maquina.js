const botaoVerm = document.getElementById("desligar");
const botaoVerd = document.getElementById("ligar");
const botaoAlt = document.getElementById("alterar");
const texto = document.getElementById("status");
const indicador = document.getElementById("indicador");

let ligada = false;

function ligar() {
  texto.textContent = "MÁQUINA LIGADA";
  indicador.style.backgroundColor = "green";
  ligada = true;
}

function desligar() {
  texto.textContent = "MÁQUINA DESLIGADA";
  indicador.style.backgroundColor = "red";
  ligada = false;
}

function alternar() {
  if (ligada === true) {
    desligar();
  } else {
    ligar();
  }
}

botaoAlt.addEventListener("click", alternar);
botaoVerm.addEventListener("click", desligar);
botaoVerd.addEventListener("click", ligar);