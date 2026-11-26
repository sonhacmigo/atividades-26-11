const butaovermelho = document.querySelector("#vermelho");
const butaoverde = document.querySelector("#verde");

let vermelhoinvertido = false;
let verdeinvertido = false;

function invertervermelho() {
  if (vermelhoinvertido === false) {
    butaovermelho.style.backgroundColor = "white";
    butaovermelho.style.color = "red";
    vermelhoinvertido = true;
  }
   else {
    butaovermelho.style.backgroundColor = "red";
    butaovermelho.style.color = "white";
    vermelhoinvertido = false;
  }
}

function inverterverde() {
  if (verdeinvertido === false) {
    butaoverde.style.backgroundColor = "white";
    butaoverde.style.color = "green";
    verdeinvertido = true;
  } 
  else {
    butaoverde.style.backgroundColor = "green";
    butaoverde.style.color = "white";
    verdeinvertido = false;
  }
}
butaovermelho.addEventListener("click", invertervermelho);
butaoverde.addEventListener("click", inverterverde);