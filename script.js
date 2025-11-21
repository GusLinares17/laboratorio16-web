const usuario = {
  nombre: "Gustavo",
  correo: "gustavo@example.com",
  rol: "Alumno"
};
const jsonUsuario = JSON.stringify(usuario);
localStorage.setItem("usuario", jsonUsuario);
const datosRecuperados = localStorage.getItem("usuario");
const usuarioObjeto = JSON.parse(datosRecuperados);
document.getElementById("mostrar").textContent =
  usuarioObjeto.nombre + " - " + usuarioObjeto.correo + " - " + usuarioObjeto.rol;
