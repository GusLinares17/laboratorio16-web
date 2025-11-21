const imgGrande = document.getElementById("imgGrande");
const minis = document.querySelectorAll(".mini");

minis.forEach((mini) => {
  mini.addEventListener("click", () => {
    imgGrande.src = mini.src;
  });
});


