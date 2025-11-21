const cuadro = document.getElementById("cuadro");
const moverBtn = document.getElementById("moverBtn");
const reiniciarBtn = document.getElementById("reiniciarBtn");

moverBtn.addEventListener("click", () => {
  cuadro.classList.add("mover");
});

reiniciarBtn.addEventListener("click", () => {
  cuadro.classList.remove("mover");
});
