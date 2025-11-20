const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const validar = document.getElementById("validar");

validar.addEventListener("click", () => {

  document.querySelectorAll(".error").forEach(e => e.remove());

  if (nombre.value.trim() === "") {
    const span = document.createElement("span");
    span.textContent = "El nombre no puede estar vacío";
    span.classList.add("error");
    nombre.insertAdjacentElement("afterend", span);
  }

  if (correo.value.trim() === "") {
    const span = document.createElement("span");
    span.textContent = "El correo no puede estar vacío";
    span.classList.add("error");
    correo.insertAdjacentElement("afterend", span);
  }

});

