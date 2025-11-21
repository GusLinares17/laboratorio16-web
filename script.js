const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const pais = document.getElementById("pais");
const guardar = document.getElementById("guardar");
const perfil = document.getElementById("perfil");
const perfilGuardado = localStorage.getItem("perfil");
if (perfilGuardado) {
  const obj = JSON.parse(perfilGuardado);
  perfil.textContent = obj.nombre + " - " + obj.edad + " - " + obj.pais;
}
guardar.addEventListener("click", () => {
  const usuario = {
    nombre: nombre.value,
    edad: edad.value,
    pais: pais.value
  };
  const json = JSON.stringify(usuario);
  localStorage.setItem("perfil", json);

  perfil.textContent = usuario.nombre + " - " + usuario.edad + " - " + 
  usuario.pais;
});
