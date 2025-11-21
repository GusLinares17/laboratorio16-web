const lista11 = document.getElementById("lista11");

lista11.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    event.target.remove();
  }
});

