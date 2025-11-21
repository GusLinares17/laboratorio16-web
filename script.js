const nombre20 = document.getElementById("nombre20");
const guardar20 = document.getElementById("guardar20");
guardar20.addEventListener("click", () => {
  const usuario = {
    nombre: nombre20.value
  };
  const jsonUsuario = JSON.stringify(usuario);
  console.log(jsonUsuario);
});
