const productos = [
  { nombre: "Laptop", precio: 3500 },
  { nombre: "Mouse", precio: 80 },
  { nombre: "Teclado", precio: 120 }
];
const jsonProductos = JSON.stringify(productos);
const productosObjeto = JSON.parse(jsonProductos);
const lista = document.getElementById("lista16");
productosObjeto.forEach(prod => {
  const li = document.createElement("li");
  li.textContent = prod.nombre;
  lista.appendChild(li);
});
