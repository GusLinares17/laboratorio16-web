const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const agregar = document.getElementById("agregar");
const tbody = document.getElementById("tbody");
agregar.addEventListener("click", () => {
  if (nombre.value !== "" && edad.value !== "") {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${nombre.value}</td>
      <td>${edad.value}</td>
      <td>
        <button class="editar">Editar</button>
        <button class="eliminar">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
    nombre.value = "";
    edad.value = "";
  }
});
tbody.addEventListener("click", (event) => {
  const fila = event.target.parentElement.parentElement;
  if (event.target.classList.contains("eliminar")) {
    fila.remove();
  }
  if (event.target.classList.contains("editar")) {
    const celdas = fila.querySelectorAll("td");
    const nuevoNombre = prompt("Nuevo nombre:", celdas[0].textContent);
    const nuevaEdad = prompt("Nueva edad:", celdas[1].textContent);
    if (nuevoNombre !== null && nuevaEdad !== null) {
      celdas[0].textContent = nuevoNombre;
      celdas[1].textContent = nuevaEdad; }}});
