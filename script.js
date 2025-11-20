const input7 = document.getElementById("input7");
const agregar = document.getElementById("agregar");
const borrar = document.getElementById("borrar");
const lista7 = document.getElementById("lista7");

agregar.addEventListener("click", () => {
  const texto = input7.value.trim();

  if (texto !== "") {
    const li = document.createElement("li");
    li.textContent = texto;
    lista7.appendChild(li);
    input7.value = "";
  }
});

borrar.addEventListener("click", () => {
  const ultimo = lista7.lastElementChild;
  if (ultimo) {
    lista7.removeChild(ultimo);
  }
});
