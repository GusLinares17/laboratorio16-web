/*const btn3 = document.getElementById("btn3");
const p3 = document.getElementById("p3");

btn3.addEventListener("click", () => {
  p3.textContent = "Texto cambiado";
});*/
const btn4 = document.getElementById("btn4");
const p4 = document.getElementById("p4");

let alternar = false;

btn4.addEventListener("click", () => {
  if (alternar) {
    p4.textContent = "Texto original";
  } else {
    p4.textContent = "Texto cambiado";
  }
  alternar = !alternar;
});

