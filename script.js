let contador = 0;

const btnMas = document.getElementById("mas");
const btnMenos = document.getElementById("menos");
const valor = document.getElementById("valor");
const mensaje = document.getElementById("mensaje");

btnMas.addEventListener("click", () => {
  contador++;
  valor.textContent = contador;
  mensaje.textContent = "";
});

btnMenos.addEventListener("click", () => {
  if (contador > 0) {
    contador--;
    valor.textContent = contador;
    mensaje.textContent = "";
  } else {
    mensaje.textContent = "No puede bajar de 0";
  }
});
