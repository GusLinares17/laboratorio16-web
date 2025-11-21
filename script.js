const productos = [
  { nombre: "Laptop", precio: 3500 },
  { nombre: "Mouse", precio: 80 }
];
const btnTabla = document.getElementById("btnTabla");
const contenedor = document.getElementById("contenedorTabla");
btnTabla.addEventListener("click", () => {
  const tabla = document.createElement("table");
  const filaEncabezado = document.createElement("tr");
  const thNombre = document.createElement("th");
  const thPrecio = document.createElement("th");
  thNombre.textContent = "Nombre";
  thPrecio.textContent = "Precio";
  filaEncabezado.appendChild(thNombre);
  filaEncabezado.appendChild(thPrecio);
  tabla.appendChild(filaEncabezado);
  productos.forEach(prod => {
    const fila = document.createElement("tr");
    const tdNombre = document.createElement("td");
    const tdPrecio = document.createElement("td");
    tdNombre.textContent = prod.nombre;
    tdPrecio.textContent = prod.precio;
    fila.appendChild(tdNombre);
    fila.appendChild(tdPrecio);
    tabla.appendChild(fila);
  });
  contenedor.innerHTML = ""; 
  contenedor.appendChild(tabla);
});

